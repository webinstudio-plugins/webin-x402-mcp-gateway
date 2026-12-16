#!/usr/bin/env node
/**
 * Official US Treasury OFAC SDN + Consolidated Non-SDN Sharded Index Builder
 *
 * Downloads the live official Treasury CSV exports (no API key, $0/mo):
 *   - sdn.csv, alt.csv, add.csv, sdn_comments.csv
 *   - cons_prim.csv, cons_alt.csv, cons_add.csv, cons_comments.csv
 *
 * Emits compact prefix-sharded JSON files (a.json..z.json, 0.json),
 * wallets.json (all sanctioned digital currency addresses), and meta.json.
 *
 * Usage:
 *   node scripts/build_ofac_index.mjs [--out <dir>]
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const SOURCES = {
  sdn: 'https://www.treasury.gov/ofac/downloads/sdn.csv',
  alt: 'https://www.treasury.gov/ofac/downloads/alt.csv',
  add: 'https://www.treasury.gov/ofac/downloads/add.csv',
  sdnComments: 'https://www.treasury.gov/ofac/downloads/sdn_comments.csv',
  consPrim: 'https://www.treasury.gov/ofac/downloads/consolidated/cons_prim.csv',
  consAlt: 'https://www.treasury.gov/ofac/downloads/consolidated/cons_alt.csv',
  consAdd: 'https://www.treasury.gov/ofac/downloads/consolidated/cons_add.csv',
  consComments: 'https://www.treasury.gov/ofac/downloads/consolidated/cons_comments.csv',
};

const LEADING_NOISE_RE =
  /^(?:the|public joint stock company|open joint stock company|joint stock company|closed joint stock company|limited liability company|private joint stock company|commercial bank|state corporation|federal state unitary enterprise|pjsc|ojsc|cjsc|jsc|ooo|zao|pao|ao|llc|ltd|inc|corp|company|bank)\s+/i;

function parseArgs(argv) {
  let outDir = path.resolve(__dirname, '..', 'data', 'ofac-index');
  for (let i = 2; i < argv.length; i++) {
    if (argv[i] === '--out' && argv[i + 1]) {
      outDir = path.resolve(argv[i + 1]);
      i++;
    }
  }
  return { outDir };
}

/**
 * RFC 4180 CSV parser (handles quoted fields, escaped quotes "", embedded commas/newlines).
 */
export function parseCsv(text) {
  const rows = [];
  let row = [];
  let field = '';
  let inQuotes = false;

  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (inQuotes) {
      if (ch === '"') {
        if (text[i + 1] === '"') {
          field += '"';
          i++;
        } else {
          inQuotes = false;
        }
      } else {
        field += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ',') {
      row.push(field);
      field = '';
    } else if (ch === '\r') {
      if (text[i + 1] === '\n') i++;
      row.push(field);
      if (row.length > 1 || row[0].trim() !== '') rows.push(row);
      row = [];
      field = '';
    } else if (ch === '\n') {
      row.push(field);
      if (row.length > 1 || row[0].trim() !== '') rows.push(row);
      row = [];
      field = '';
    } else {
      field += ch;
    }
  }
  if (field.length > 0 || row.length > 0) {
    row.push(field);
    if (row.length > 1 || row[0].trim() !== '') rows.push(row);
  }
  return rows;
}

function cleanSentinel(val) {
  if (val == null) return '';
  const trimmed = String(val).trim();
  if (!trimmed || trimmed === '-0-' || trimmed === '\x1a') return '';
  return trimmed;
}

function normalizeType(rawType) {
  const t = cleanSentinel(rawType).toLowerCase();
  if (t === 'individual') return 'i';
  if (t === 'vessel') return 'v';
  if (t === 'aircraft') return 'a';
  return 'e';
}

function parsePrograms(rawProg) {
  const s = cleanSentinel(rawProg);
  if (!s) return [];
  return Array.from(
    new Set(
      s
        .split(/\]\s*\[|;/)
        .map((p) => p.replace(/^\[+|\]+$/g, '').trim())
        .filter(Boolean)
    )
  );
}

function stripDiacritics(str) {
  return String(str || '')
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '');
}

function normalizeKeyText(str) {
  return stripDiacritics(str)
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function shardForNormalized(norm) {
  if (!norm) return '0';
  const c = norm[0];
  return c >= 'a' && c <= 'z' ? c : '0';
}

function stripLeadingNoise(norm) {
  let curr = norm;
  for (let i = 0; i < 3; i++) {
    const next = curr.replace(LEADING_NOISE_RE, '').trim();
    if (!next || next === curr) break;
    curr = next;
  }
  return curr;
}

function collectShardKeys(entry, compactAliases) {
  const shards = new Set();
  const addNameShards = (rawName, includeGiven) => {
    const norm = normalizeKeyText(rawName);
    if (!norm) return;
    shards.add(shardForNormalized(norm));
    const stripped = stripLeadingNoise(norm);
    if (stripped) shards.add(shardForNormalized(stripped));
    // Handle "SURNAME, Given Middle" individual format -> also index under Given initial
    if (includeGiven && String(rawName).includes(',')) {
      const parts = String(rawName).split(',');
      const afterComma = normalizeKeyText(parts.slice(1).join(' '));
      if (afterComma) shards.add(shardForNormalized(afterComma));
    }
  };

  addNameShards(entry.name, true);
  for (const alias of compactAliases) {
    addNameShards(alias, true);
  }

  if (shards.size === 0) shards.add('0');
  return Array.from(shards);
}

const DCA_REGEX = /Digital Currency Address\s*-\s*([A-Za-z0-9]+)\s+([A-Za-z0-9:_\-]{16,128})/gi;

// Official US Treasury OFAC SDN/Consolidated remarks embed aliases as:
//   a.k.a. 'HIDDEN COBRA'; a.k.a. 'OFFICE 91'; f.k.a. 'ANA I'; n.k.a. 'NEW NAME'.
// Uses lookahead before closing quote so internal apostrophes (e.g. AL-QA'IDA) are preserved intact!
const REMARKS_AKA_QUOTED_RE =
  /(?:^|[;.,\s])(?:a\.k\.a\.|f\.k\.a\.|n\.k\.a\.)\s+(?:'([^;\r\n]+?)'(?=\s*(?:[;.,)]|$))|"([^;\r\n]+?)"(?=\s*(?:[;.,)]|$)))/gi;
const REMARKS_AKA_UNQUOTED_RE =
  /(?:^|[;\s])(?:a\.k\.a\.|f\.k\.a\.|n\.k\.a\.)\s+(?!['"])([^;\r\n.]{2,120})/gi;

export function extractRemarksAliases(remarks) {
  if (!remarks) return [];
  const text = String(remarks);
  const found = [];
  const seen = new Set();
  const pushAlias = (raw) => {
    const cleaned = String(raw || '')
      .replace(/^['"\s]+|['"\s.;,]+$/g, '')
      .replace(/\s+/g, ' ')
      .trim();
    if (!cleaned || cleaned.length < 2 || cleaned.length > 140) return;
    const key = cleaned.toLowerCase();
    if (seen.has(key)) return;
    seen.add(key);
    found.push(cleaned);
  };
  for (const m of text.matchAll(REMARKS_AKA_QUOTED_RE)) {
    pushAlias(m[1] ?? m[2]);
  }
  for (const m of text.matchAll(REMARKS_AKA_UNQUOTED_RE)) {
    pushAlias(m[1]);
  }
  return found;
}

function extractWallets(remarks) {
  const out = [];
  if (!remarks) return out;
  for (const m of remarks.matchAll(DCA_REGEX)) {
    const currency = m[1].toUpperCase();
    const address = m[2].replace(/[.;,\s]+$/, '').trim();
    if (address.length >= 16) {
      out.push({ currency, address });
    }
  }
  return out;
}

function compactRemarks(rawRemarks) {
  if (!rawRemarks) return '';
  // Remove repetitive Digital Currency Address clauses (already indexed in wallets.json)
  // and repetitive boilerplate legal directive URLs so shards stay fast (<400KB) for Cloudflare edge CPU limits
  let cleaned = rawRemarks
    .replace(/Digital Currency Address\s*-\s*[A-Za-z0-9]+\s+[A-Za-z0-9:_\-]+;?\s*/gi, '')
    .replace(/For more information on directives[^;.]*[;.]?\s*/gi, '')
    .replace(/Secondary sanctions risk:[^;.]*[;.]?\s*/gi, 'Secondary sanctions risk; ')
    .replace(/;\s*;/g, ';')
    .replace(/\s+/g, ' ')
    .replace(/^;\s*|;\s*$/g, '')
    .trim();
  if (cleaned.length > 140) {
    cleaned = cleaned.slice(0, 137).trimEnd() + '...';
  }
  return cleaned;
}

function compactAddress(addr) {
  const s = String(addr || '').replace(/\s+/g, ' ').trim();
  return s.length > 90 ? s.slice(0, 87).trimEnd() + '...' : s;
}

function selectCompactAliases(aliasesSet, primaryName) {
  const seenNorm = new Set([normalizeKeyText(primaryName)]);
  const unique = [];
  for (const a of aliasesSet) {
    const norm = normalizeKeyText(a);
    if (!norm || seenNorm.has(norm)) continue;
    seenNorm.add(norm);
    unique.push(a);
  }
  // Prefer shorter, cleaner canonical aliases first (e.g. "SBERBANK" before 90-char transliterations)
  unique.sort((x, y) => x.length - y.length || x.localeCompare(y));
  return unique.slice(0, 16);
}

async function downloadText(name, url) {
  const res = await fetch(url, {
    redirect: 'follow',
    headers: { 'User-Agent': 'WebinStudio-KYB-OFAC-Indexer/1.0 (support@webinstudio.co.kr)' },
  });
  if (!res.ok) {
    throw new Error(`Failed to fetch ${name} (${url}): HTTP ${res.status}`);
  }
  const text = await res.text();
  // Extract Treasury publish date from redirect URL if present (e.g. /2026-12-09/)
  const dateMatch = String(res.url || '').match(/\/(\d{4}-\d{2}-\d{2})\//);
  return { text, finalUrl: res.url, publishDate: dateMatch ? dateMatch[1] : null };
}

async function main() {
  const { outDir } = parseArgs(process.argv);
  console.log('Downloading official US Treasury OFAC SDN & Consolidated CSV files...');

  const entries = Object.entries(SOURCES);
  const fetched = {};
  let publishDate = null;

  await Promise.all(
    entries.map(async ([key, url]) => {
      const res = await downloadText(key, url);
      fetched[key] = res.text;
      if (res.publishDate && (!publishDate || res.publishDate > publishDate)) {
        publishDate = res.publishDate;
      }
      console.log(`  - ${key}: ${(res.text.length / 1024).toFixed(1)} KB`);
    })
  );

  const entityMap = new Map();

  function upsertPrimary(rows, listTag) {
    let count = 0;
    for (const r of rows) {
      const id = cleanSentinel(r[0]);
      const name = cleanSentinel(r[1]);
      if (!id || !name || !/^\d+$/.test(id)) continue;
      count++;
      const type = normalizeType(r[2]);
      const programs = parsePrograms(r[3]);
      const remarks = cleanSentinel(r[11]);

      const existing = entityMap.get(id);
      if (existing) {
        existing.lists.add(listTag);
        for (const p of programs) existing.programs.add(p);
        if (remarks && !existing.remarks.includes(remarks)) {
          existing.remarks = existing.remarks ? `${existing.remarks}; ${remarks}` : remarks;
        }
      } else {
        entityMap.set(id, {
          id,
          name,
          type,
          programs: new Set(programs),
          lists: new Set([listTag]),
          aliases: new Set(),
          addresses: new Set(),
          remarks,
        });
      }
    }
    return count;
  }

  function applyComments(rows) {
    let count = 0;
    for (const r of rows) {
      const id = cleanSentinel(r[0]);
      const ext = cleanSentinel(r[1]);
      if (!id || !ext) continue;
      const entry = entityMap.get(id);
      if (entry) {
        // Treasury splits long remarks directly across sdn.csv + sdn_comments.csv
        entry.remarks = entry.remarks ? `${entry.remarks}${ext}` : ext;
        count++;
      }
    }
    return count;
  }

  function applyAliases(rows) {
    let count = 0;
    for (const r of rows) {
      const id = cleanSentinel(r[0]);
      const altName = cleanSentinel(r[3]);
      if (!id || !altName) continue;
      const entry = entityMap.get(id);
      if (entry && altName.toLowerCase() !== entry.name.toLowerCase()) {
        entry.aliases.add(altName);
        count++;
      }
    }
    return count;
  }

  function applyAddresses(rows) {
    let count = 0;
    for (const r of rows) {
      const id = cleanSentinel(r[0]);
      if (!id) continue;
      const entry = entityMap.get(id);
      if (!entry) continue;
      const parts = [cleanSentinel(r[2]), cleanSentinel(r[3]), cleanSentinel(r[4])].filter(Boolean);
      if (parts.length > 0) {
        entry.addresses.add(parts.join(', '));
        count++;
      }
    }
    return count;
  }

  const sdnCount = upsertPrimary(parseCsv(fetched.sdn), 'SDN');
  const consCount = upsertPrimary(parseCsv(fetched.consPrim), 'CONS');
  applyComments(parseCsv(fetched.sdnComments));
  applyComments(parseCsv(fetched.consComments));
  const csvAltCount = applyAliases(parseCsv(fetched.alt)) + applyAliases(parseCsv(fetched.consAlt));
  let remarksAltCount = 0;
  for (const entry of entityMap.values()) {
    const rAliases = extractRemarksAliases(entry.remarks);
    for (const a of rAliases) {
      if (a.toLowerCase() !== entry.name.toLowerCase() && !entry.aliases.has(a)) {
        entry.aliases.add(a);
        remarksAltCount++;
      }
    }
  }
  const altCount = csvAltCount + remarksAltCount;
  const addCount = applyAddresses(parseCsv(fetched.add)) + applyAddresses(parseCsv(fetched.consAdd));

  // Build shards a..z + 0 and wallets index
  const shardNames = ['0', ...'abcdefghijklmnopqrstuvwxyz'.split('')];
  const shards = Object.fromEntries(shardNames.map((s) => [s, []]));
  const walletsMap = {};
  const walletsByCurrency = {};
  let totalWallets = 0;
  let entitiesWithWallets = 0;
  const programCounts = {};
  const typeCounts = { entity: 0, individual: 0, vessel: 0, aircraft: 0 };

  for (const entry of entityMap.values()) {
    const programs = Array.from(entry.programs);
    const listLabel =
      entry.lists.has('SDN') && entry.lists.has('CONS')
        ? 'BOTH'
        : entry.lists.has('SDN')
          ? 'SDN'
          : 'CONS';

    if (entry.type === 'i') typeCounts.individual++;
    else if (entry.type === 'v') typeCounts.vessel++;
    else if (entry.type === 'a') typeCounts.aircraft++;
    else typeCounts.entity++;

    for (const p of programs) {
      programCounts[p] = (programCounts[p] || 0) + 1;
    }

    const wallets = extractWallets(entry.remarks);
    const uniqueWallets = new Map();
    for (const w of wallets) {
      const key = w.address.toLowerCase();
      if (!uniqueWallets.has(key)) uniqueWallets.set(key, w);
    }

    if (uniqueWallets.size > 0) {
      entitiesWithWallets++;
      for (const [key, w] of uniqueWallets.entries()) {
        if (!walletsMap[key]) {
          totalWallets++;
          walletsByCurrency[w.currency] = (walletsByCurrency[w.currency] || 0) + 1;
          walletsMap[key] = {
            a: w.address,
            c: w.currency,
            i: entry.id,
            n: entry.name,
            t: entry.type,
            p: programs,
            l: listLabel,
          };
        }
      }
    }

    const aliasesArr = selectCompactAliases(entry.aliases, entry.name);
    const addressesArr = Array.from(entry.addresses).slice(0, 2).map(compactAddress);
    const remarksCompact = compactRemarks(entry.remarks);

    const record = {
      i: entry.id,
      n: entry.name,
      t: entry.type,
      p: programs,
      l: listLabel,
    };
    if (aliasesArr.length > 0) record.a = aliasesArr;
    if (addressesArr.length > 0) record.d = addressesArr;
    if (remarksCompact) record.r = remarksCompact;
    if (uniqueWallets.size > 0) record.w = uniqueWallets.size;

    const targetShards = collectShardKeys(entry, aliasesArr);
    for (const s of targetShards) {
      shards[s].push(record);
    }
  }

  fs.mkdirSync(outDir, { recursive: true });

  const shardStats = {};
  let maxShardBytes = 0;
  let totalShardBytes = 0;
  for (const s of shardNames) {
    // Stable sort by numeric entity ID for deterministic Git diffs
    shards[s].sort((x, y) => Number(x.i) - Number(y.i));
    const json = JSON.stringify(shards[s]);
    const filePath = path.join(outDir, `${s}.json`);
    fs.writeFileSync(filePath, json, 'utf8');
    const bytes = Buffer.byteLength(json, 'utf8');
    shardStats[s] = { records: shards[s].length, bytes };
    totalShardBytes += bytes;
    if (bytes > maxShardBytes) maxShardBytes = bytes;
  }

  // Deterministic sorted wallet keys
  const sortedWalletKeys = Object.keys(walletsMap).sort();
  const sortedWallets = {};
  for (const k of sortedWalletKeys) sortedWallets[k] = walletsMap[k];

  const generatedAt = new Date().toISOString();
  const walletsPayload = {
    generatedAt,
    treasuryPublishDate: publishDate,
    count: totalWallets,
    entitiesWithWallets,
    byCurrency: Object.fromEntries(
      Object.entries(walletsByCurrency).sort((a, b) => b[1] - a[1])
    ),
    w: sortedWallets,
  };
  const walletsJson = JSON.stringify(walletsPayload);
  fs.writeFileSync(path.join(outDir, 'wallets.json'), walletsJson, 'utf8');

  const topPrograms = Object.entries(programCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 20)
    .map(([program, count]) => ({ program, count }));

  const meta = {
    schemaVersion: 1,
    generatedAt,
    treasuryPublishDate: publishDate,
    sources: [
      'US Treasury OFAC Specially Designated Nationals (SDN) List',
      'US Treasury OFAC Consolidated Sanctions List (Non-SDN)',
    ],
    totalUniqueEntries: entityMap.size,
    sdnPrimaryCount: sdnCount,
    consolidatedPrimaryCount: consCount,
    totalAliasesIndexed: altCount,
    totalAddressesIndexed: addCount,
    totalSanctionedWallets: totalWallets,
    entitiesWithWallets,
    walletsByCurrency: walletsPayload.byCurrency,
    typeCounts,
    topPrograms,
    shardsCount: shardNames.length,
    totalShardBytes,
    maxShardBytes,
    walletsBytes: Buffer.byteLength(walletsJson, 'utf8'),
    shards: shardStats,
  };
  fs.writeFileSync(path.join(outDir, 'meta.json'), JSON.stringify(meta, null, 2) + '\n', 'utf8');

  console.log('\nOFAC Pre-Indexed Shards Summary:');
  console.log(`  Output dir:            ${outDir}`);
  console.log(`  Treasury publish date: ${publishDate || 'unknown'}`);
  console.log(`  Unique OFAC entries:   ${entityMap.size} (SDN: ${sdnCount}, Consolidated: ${consCount})`);
  console.log(`  Aliases indexed:       ${altCount}`);
  console.log(`  Addresses indexed:     ${addCount}`);
  console.log(`  Sanctioned wallets:    ${totalWallets} across ${entitiesWithWallets} entities`);
  console.log(`  Top wallet currencies: ${JSON.stringify(walletsPayload.byCurrency)}`);
  console.log(`  Shard size total/max:  ${(totalShardBytes / 1024).toFixed(1)} KB total, max ${(maxShardBytes / 1024).toFixed(1)} KB`);
  console.log(`  wallets.json size:     ${(meta.walletsBytes / 1024).toFixed(1)} KB`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main().catch((err) => {
    console.error('ERROR:', err);
    process.exit(1);
  });
}

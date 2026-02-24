import fs from 'fs/promises';
import path from 'path';

const DB_PATH = path.join(process.cwd(), 'data', 'bins.json');

export interface BinRecord {
  bin: string;
  scheme: string;
  type: string;
  brand: string;
  country: string;
  bank: string;
  prepaid: boolean;
  live?: boolean;
  source: string;
  timestamp: number;
}

/**
 * Ensures the data directory and bins.json file exist
 */
async function ensureDb(): Promise<void> {
  const dir = path.dirname(DB_PATH);
  try {
    await fs.access(dir);
  } catch {
    await fs.mkdir(dir, { recursive: true });
  }

  try {
    await fs.access(DB_PATH);
  } catch {
    await fs.writeFile(DB_PATH, JSON.stringify([], null, 2), 'utf-8');
  }
}

/**
 * Reads all BIN records from the database
 */
export async function readBins(): Promise<BinRecord[]> {
  await ensureDb();
  try {
    const content = await fs.readFile(DB_PATH, 'utf-8');
    const parsed = JSON.parse(content);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

/**
 * Writes all BIN records to the database
 */
export async function writeBins(bins: BinRecord[]): Promise<void> {
  await ensureDb();
  await fs.writeFile(DB_PATH, JSON.stringify(bins, null, 2), 'utf-8');
}

/**
 * Looks up a BIN in the local database
 */
export async function lookupBin(bin: string): Promise<BinRecord | null> {
  const bins = await readBins();
  return bins.find((b) => b.bin === bin) ?? null;
}

/**
 * Saves a BIN record to the database (upsert)
 */
export async function saveBin(record: BinRecord): Promise<void> {
  const bins = await readBins();
  const index = bins.findIndex((b) => b.bin === record.bin);
  if (index >= 0) {
    bins[index] = record;
  } else {
    bins.push(record);
  }
  await writeBins(bins);
}

/**
 * Gets BINs by scheme from the database
 */
export async function getBinsByScheme(scheme: string): Promise<BinRecord[]> {
  const bins = await readBins();
  return bins.filter((b) => b.scheme.toLowerCase() === scheme.toLowerCase());
}

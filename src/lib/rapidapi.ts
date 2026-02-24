/**
 * RapidAPI BIN checker integration
 */

export interface RapidApiResult {
  scheme: string;
  type: string;
  brand: string;
  country: string;
  bank: string;
  prepaid: boolean;
}

type BinDataRecord = Record<string, unknown>;

function getString(obj: BinDataRecord, ...keys: string[]): string {
  for (const key of keys) {
    const val = obj[key];
    if (typeof val === 'string' && val) return val;
  }
  return 'unknown';
}

function getBoolean(obj: BinDataRecord, ...keys: string[]): boolean {
  for (const key of keys) {
    const val = obj[key];
    if (typeof val === 'boolean') return val;
  }
  return false;
}

function getNestedString(obj: BinDataRecord, key: string, nestedKey: string): string {
  const nested = obj[key];
  if (nested && typeof nested === 'object' && !Array.isArray(nested)) {
    const val = (nested as BinDataRecord)[nestedKey];
    if (typeof val === 'string' && val) return val;
  }
  return '';
}

/**
 * Looks up a BIN using the RapidAPI bin-ip-checker service
 * Returns null if API key is not configured or request fails
 */
export async function lookupBinFromRapidApi(bin: string): Promise<RapidApiResult | null> {
  const apiKey = process.env.RAPIDAPI_KEY;
  const apiHost = process.env.RAPIDAPI_HOST ?? 'bin-ip-checker.p.rapidapi.com';

  if (!apiKey) {
    console.warn('[rapidapi] RAPIDAPI_KEY not configured');
    return null;
  }

  try {
    const response = await fetch(`https://${apiHost}/?bin=${bin}`, {
      method: 'GET',
      headers: {
        'x-rapidapi-key': apiKey,
        'x-rapidapi-host': apiHost,
      },
      signal: AbortSignal.timeout(8000),
    });

    if (!response.ok) {
      console.warn(`[rapidapi] Request failed: ${response.status}`);
      return null;
    }

    const raw = await response.json() as BinDataRecord;

    // Handle different response formats from RapidAPI
    const binData: BinDataRecord =
      (raw?.BIN as BinDataRecord) ??
      (raw?.bin as BinDataRecord) ??
      raw ??
      {};

    const countryNested = getNestedString(binData, 'country', 'name');
    const bankNested = getNestedString(binData, 'bank', 'name');

    return {
      scheme: getString(binData, 'issuing_network', 'scheme', 'brand'),
      type: getString(binData, 'card_type', 'type'),
      brand: getString(binData, 'issuing_network', 'brand'),
      country: countryNested || getString(binData, 'issuing_country', 'country'),
      bank: bankNested || getString(binData, 'issuing_bank', 'bank'),
      prepaid: getBoolean(binData, 'is_prepaid', 'prepaid'),
    };
  } catch (error) {
    console.error('[rapidapi] Error:', error);
    return null;
  }
}

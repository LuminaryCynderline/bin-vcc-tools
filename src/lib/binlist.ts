/**
 * BINList.net API integration with rate limiting (5 requests/hour)
 */

interface BinlistResponse {
  number?: {
    length?: number;
    luhn?: boolean;
  };
  scheme?: string;
  type?: string;
  brand?: string;
  prepaid?: boolean;
  country?: {
    numeric?: string;
    alpha2?: string;
    name?: string;
    emoji?: string;
    currency?: string;
    latitude?: number;
    longitude?: number;
  };
  bank?: {
    name?: string;
    url?: string;
    phone?: string;
    city?: string;
  };
}

// In-memory rate limiter: max 5 requests per hour
const rateLimiter = {
  requests: [] as number[],
  maxRequests: 5,
  windowMs: 60 * 60 * 1000, // 1 hour

  canMakeRequest(): boolean {
    const now = Date.now();
    // Remove requests older than 1 hour
    this.requests = this.requests.filter((t) => now - t < this.windowMs);
    return this.requests.length < this.maxRequests;
  },

  recordRequest(): void {
    this.requests.push(Date.now());
  },
};

export interface BinlistResult {
  scheme: string;
  type: string;
  brand: string;
  country: string;
  bank: string;
  prepaid: boolean;
}

/**
 * Looks up a BIN using the binlist.net API
 * Returns null if rate limited or request fails
 */
export async function lookupBinFromBinlist(bin: string): Promise<BinlistResult | null> {
  if (!rateLimiter.canMakeRequest()) {
    console.warn('[binlist] Rate limit reached (5 req/hour)');
    return null;
  }

  try {
    rateLimiter.recordRequest();

    const response = await fetch(`https://lookup.binlist.net/${bin}`, {
      headers: {
        'Accept-Version': '3',
        'User-Agent': 'BIN-VCC-Tools/1.0',
      },
      signal: AbortSignal.timeout(5000),
    });

    if (!response.ok) {
      console.warn(`[binlist] Request failed: ${response.status}`);
      return null;
    }

    const data: BinlistResponse = await response.json();

    return {
      scheme: data.scheme ?? 'unknown',
      type: data.type ?? 'unknown',
      brand: data.brand ?? 'unknown',
      country: data.country?.name ?? 'unknown',
      bank: data.bank?.name ?? 'unknown',
      prepaid: data.prepaid ?? false,
    };
  } catch (error) {
    console.error('[binlist] Error:', error);
    return null;
  }
}

/**
 * Returns remaining requests in the current window
 */
export function getBinlistRemainingRequests(): number {
  const now = Date.now();
  rateLimiter.requests = rateLimiter.requests.filter(
    (t) => now - t < rateLimiter.windowMs
  );
  return Math.max(0, rateLimiter.maxRequests - rateLimiter.requests.length);
}

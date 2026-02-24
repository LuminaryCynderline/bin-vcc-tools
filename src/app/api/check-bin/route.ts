import { NextRequest, NextResponse } from 'next/server';
import { lookupBin, saveBin } from '@/lib/fileDb';
import { lookupBinFromBinlist } from '@/lib/binlist';
import { lookupBinFromRapidApi } from '@/lib/rapidapi';

interface CheckBinRequest {
  bins: string[];
}

interface BinResult {
  bin: string;
  source: 'local' | 'binlist' | 'rapidapi' | 'unknown';
  data: {
    scheme: string;
    type: string;
    brand: string;
    country: string;
    bank: string;
    prepaid: boolean;
    live?: boolean;
  };
  error?: string;
}

export async function POST(request: NextRequest) {
  try {
    const body: CheckBinRequest = await request.json();

    if (!body.bins || !Array.isArray(body.bins)) {
      return NextResponse.json(
        { error: 'bins must be an array of strings' },
        { status: 400 }
      );
    }

    // Limit to 20 BINs per request
    const binsToCheck = body.bins.slice(0, 20).map((b) => b.trim().slice(0, 6));

    const results: BinResult[] = await Promise.all(
      binsToCheck.map(async (bin): Promise<BinResult> => {
        // Validate BIN format
        if (!/^\d{6}$/.test(bin)) {
          return {
            bin,
            source: 'unknown',
            data: {
              scheme: 'unknown',
              type: 'unknown',
              brand: 'unknown',
              country: 'unknown',
              bank: 'unknown',
              prepaid: false,
            },
            error: 'Invalid BIN format (must be 6 digits)',
          };
        }

        // Priority 1: Check local database
        const localRecord = await lookupBin(bin);
        if (localRecord) {
          return {
            bin,
            source: 'local',
            data: {
              scheme: localRecord.scheme,
              type: localRecord.type,
              brand: localRecord.brand,
              country: localRecord.country,
              bank: localRecord.bank,
              prepaid: localRecord.prepaid,
              live: localRecord.live,
            },
          };
        }

        // Priority 2: Try binlist.net
        const binlistResult = await lookupBinFromBinlist(bin);
        if (binlistResult) {
          // Save to local DB
          await saveBin({
            bin,
            scheme: binlistResult.scheme,
            type: binlistResult.type,
            brand: binlistResult.brand,
            country: binlistResult.country,
            bank: binlistResult.bank,
            prepaid: binlistResult.prepaid,
            source: 'binlist',
            timestamp: Date.now(),
          });

          return {
            bin,
            source: 'binlist',
            data: {
              scheme: binlistResult.scheme,
              type: binlistResult.type,
              brand: binlistResult.brand,
              country: binlistResult.country,
              bank: binlistResult.bank,
              prepaid: binlistResult.prepaid,
            },
          };
        }

        // Priority 3: Try RapidAPI if key is available
        const rapidApiResult = await lookupBinFromRapidApi(bin);
        if (rapidApiResult) {
          // Save to local DB
          await saveBin({
            bin,
            scheme: rapidApiResult.scheme,
            type: rapidApiResult.type,
            brand: rapidApiResult.brand,
            country: rapidApiResult.country,
            bank: rapidApiResult.bank,
            prepaid: rapidApiResult.prepaid,
            source: 'rapidapi',
            timestamp: Date.now(),
          });

          return {
            bin,
            source: 'rapidapi',
            data: {
              scheme: rapidApiResult.scheme,
              type: rapidApiResult.type,
              brand: rapidApiResult.brand,
              country: rapidApiResult.country,
              bank: rapidApiResult.bank,
              prepaid: rapidApiResult.prepaid,
            },
          };
        }

        // All sources failed
        return {
          bin,
          source: 'unknown',
          data: {
            scheme: 'unknown',
            type: 'unknown',
            brand: 'unknown',
            country: 'unknown',
            bank: 'unknown',
            prepaid: false,
          },
          error: 'Could not retrieve BIN information from any source',
        };
      })
    );

    return NextResponse.json(results);
  } catch (error) {
    console.error('[check-bin] Error:', error);
    return NextResponse.json(
      { error: 'Failed to check BINs' },
      { status: 500 }
    );
  }
}

import { NextRequest, NextResponse } from 'next/server';
import { generateRandomBin } from '@/lib/luhn';
import { getBinsByScheme } from '@/lib/fileDb';

type CardScheme = 'visa' | 'mastercard' | 'amex' | 'discover';

interface GenerateBinsRequest {
  type: CardScheme;
  count: number;
  mode: 'random' | 'db';
}

export async function POST(request: NextRequest) {
  try {
    const body: GenerateBinsRequest = await request.json();

    const { type, count, mode } = body;

    // Validate inputs
    const validTypes: CardScheme[] = ['visa', 'mastercard', 'amex', 'discover'];
    if (!validTypes.includes(type)) {
      return NextResponse.json(
        { error: 'Invalid card type. Must be visa, mastercard, amex, or discover' },
        { status: 400 }
      );
    }

    const binCount = Math.min(Math.max(1, count ?? 10), 100);

    let bins: string[] = [];

    if (mode === 'db') {
      // Fetch from local database
      const dbBins = await getBinsByScheme(type);

      if (dbBins.length === 0) {
        // Fall back to random if no DB entries
        bins = Array.from({ length: binCount }, () => generateRandomBin(type));
      } else {
        // Sample from DB (with repetition if needed)
        for (let i = 0; i < binCount; i++) {
          const randomIndex = Math.floor(Math.random() * dbBins.length);
          bins.push(dbBins[randomIndex].bin);
        }
        // Remove duplicates
        bins = [...new Set(bins)];
        // If we need more after dedup, generate random ones
        while (bins.length < binCount) {
          bins.push(generateRandomBin(type));
        }
        bins = bins.slice(0, binCount);
      }
    } else {
      // Random mode
      bins = Array.from({ length: binCount }, () => generateRandomBin(type));
    }

    return NextResponse.json({ bins });
  } catch (error) {
    console.error('[generate-bins] Error:', error);
    return NextResponse.json(
      { error: 'Failed to generate BINs' },
      { status: 500 }
    );
  }
}

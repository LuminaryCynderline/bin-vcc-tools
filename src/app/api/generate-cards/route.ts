import { NextRequest, NextResponse } from 'next/server';
import {
  generateCardNumber,
  generateRandomBin,
  generateRandomMonth,
  generateRandomYear,
  generateRandomCvv,
} from '@/lib/luhn';

interface GenerateCardsRequest {
  bin?: string;
  count: number;
  month?: string;
  year?: string;
  cvv?: string;
}

export async function POST(request: NextRequest) {
  try {
    const body: GenerateCardsRequest = await request.json();

    const { bin, count, month, year, cvv } = body;

    // Validate count
    const cardCount = Math.min(Math.max(1, count ?? 1), 100);

    // Determine BIN
    const binPrefix = bin && bin.length >= 6 ? bin.slice(0, 6) : generateRandomBin('visa');

    const cards: string[] = [];

    for (let i = 0; i < cardCount; i++) {
      // Generate card number
      const cardNumber = generateCardNumber(binPrefix);

      // Determine expiry
      const mm = month && /^\d{2}$/.test(month) ? month : generateRandomMonth();
      const yy = year && /^\d{2}$/.test(year) ? year : generateRandomYear();

      // Determine CVV
      const cardCvv = cvv && /^\d{3,4}$/.test(cvv) ? cvv : generateRandomCvv();

      cards.push(`${cardNumber}|${mm}|${yy}|${cardCvv}`);
    }

    return NextResponse.json({ cards });
  } catch (error) {
    console.error('[generate-cards] Error:', error);
    return NextResponse.json(
      { error: 'Failed to generate cards' },
      { status: 500 }
    );
  }
}

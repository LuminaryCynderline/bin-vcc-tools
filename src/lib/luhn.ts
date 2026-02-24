/**
 * Luhn algorithm implementation for credit card number generation and validation
 */

/**
 * Validates a card number using the Luhn algorithm
 */
export function luhnCheck(cardNumber: string): boolean {
  const digits = cardNumber.replace(/\D/g, '');
  if (digits.length < 2) return false;

  let sum = 0;
  let isEven = false;

  for (let i = digits.length - 1; i >= 0; i--) {
    let digit = parseInt(digits[i], 10);

    if (isEven) {
      digit *= 2;
      if (digit > 9) {
        digit -= 9;
      }
    }

    sum += digit;
    isEven = !isEven;
  }

  return sum % 10 === 0;
}

/**
 * Generates a valid card number using the Luhn algorithm
 * @param bin - 6-digit BIN prefix
 * @param length - Total card number length (default: 16)
 */
export function generateCardNumber(bin: string, length: number = 16): string {
  // Pad or trim BIN to 6 digits
  const normalizedBin = bin.padEnd(6, '0').slice(0, 6);

  // Generate random digits to fill up to (length - 1) digits
  let partial = normalizedBin;
  while (partial.length < length - 1) {
    partial += Math.floor(Math.random() * 10).toString();
  }

  // Calculate check digit using Luhn
  const checkDigit = calculateLuhnCheckDigit(partial);
  return partial + checkDigit;
}

/**
 * Calculates the Luhn check digit for a partial card number
 */
function calculateLuhnCheckDigit(partial: string): string {
  const digits = partial.replace(/\D/g, '');
  let sum = 0;
  let isEven = true; // The check digit position makes the next one even

  for (let i = digits.length - 1; i >= 0; i--) {
    let digit = parseInt(digits[i], 10);

    if (isEven) {
      digit *= 2;
      if (digit > 9) {
        digit -= 9;
      }
    }

    sum += digit;
    isEven = !isEven;
  }

  const checkDigit = (10 - (sum % 10)) % 10;
  return checkDigit.toString();
}

/**
 * Generates a random BIN based on card scheme
 */
export function generateRandomBin(scheme: 'visa' | 'mastercard' | 'amex' | 'discover'): string {
  switch (scheme) {
    case 'visa': {
      // Visa starts with 4
      const rest = Array.from({ length: 5 }, () => Math.floor(Math.random() * 10)).join('');
      return '4' + rest;
    }
    case 'mastercard': {
      // Mastercard: 51-55 or 2221-2720
      const useOldRange = Math.random() > 0.5;
      if (useOldRange) {
        const firstTwo = (51 + Math.floor(Math.random() * 5)).toString();
        const rest = Array.from({ length: 4 }, () => Math.floor(Math.random() * 10)).join('');
        return firstTwo + rest;
      } else {
        const firstFour = (2221 + Math.floor(Math.random() * 500)).toString();
        const rest = Array.from({ length: 2 }, () => Math.floor(Math.random() * 10)).join('');
        return firstFour + rest;
      }
    }
    case 'amex': {
      // Amex: 34 or 37
      const prefix = Math.random() > 0.5 ? '34' : '37';
      const rest = Array.from({ length: 4 }, () => Math.floor(Math.random() * 10)).join('');
      return prefix + rest;
    }
    case 'discover': {
      // Discover: 6011, 622126-622925, 644-649, 65
      const prefixes = ['6011', '644', '645', '646', '647', '648', '649', '65'];
      const prefix = prefixes[Math.floor(Math.random() * prefixes.length)];
      const rest = Array.from({ length: 6 - prefix.length }, () => Math.floor(Math.random() * 10)).join('');
      return prefix + rest;
    }
    default:
      return Array.from({ length: 6 }, () => Math.floor(Math.random() * 10)).join('');
  }
}

/**
 * Generates a random expiry month (01-12)
 */
export function generateRandomMonth(): string {
  return (1 + Math.floor(Math.random() * 12)).toString().padStart(2, '0');
}

/**
 * Generates a random expiry year (current year to current year + 5)
 */
export function generateRandomYear(): string {
  const currentYear = new Date().getFullYear();
  const year = currentYear + Math.floor(Math.random() * 6);
  return year.toString().slice(-2);
}

/**
 * Generates a random CVV (100-999)
 */
export function generateRandomCvv(): string {
  return (100 + Math.floor(Math.random() * 900)).toString();
}

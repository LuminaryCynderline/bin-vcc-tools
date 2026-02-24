import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About — BIN VCC Tools',
  description: 'Learn about BIN VCC Tools, an educational platform for understanding credit card BIN structures.',
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
      {/* Header */}
      <header className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
              </svg>
            </div>
            <span className="font-bold text-gray-900 dark:text-white">BIN VCC Tools</span>
          </Link>
          <Link href="/" className="text-sm text-blue-600 dark:text-blue-400 hover:underline">
            ← Back to Tools
          </Link>
        </div>
      </header>

      {/* Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 p-8 shadow-sm">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">About BIN VCC Tools</h1>

          <div className="prose prose-gray dark:prose-invert max-w-none space-y-6 text-gray-700 dark:text-gray-300">
            <section>
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">What is BIN VCC Tools?</h2>
              <p>
                BIN VCC Tools is an educational web application designed to help developers, security researchers,
                and students understand how Bank Identification Numbers (BINs) and Virtual Credit Cards (VCCs) work.
                The platform provides three core tools: a Card Generator, a BIN Generator, and a BIN Checker.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">Our Tools</h2>
              <div className="grid gap-4">
                <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
                  <h3 className="font-semibold text-blue-900 dark:text-blue-300 mb-1">💳 Card Generator</h3>
                  <p className="text-sm text-blue-800 dark:text-blue-400">
                    Generates syntactically valid credit card numbers using the Luhn algorithm. These numbers pass
                    format validation but are not real cards and cannot be used for transactions.
                  </p>
                </div>
                <div className="p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg border border-purple-200 dark:border-purple-800">
                  <h3 className="font-semibold text-purple-900 dark:text-purple-300 mb-1">🔢 BIN Generator</h3>
                  <p className="text-sm text-purple-800 dark:text-purple-400">
                    Generates Bank Identification Numbers based on card scheme rules (Visa, Mastercard, Amex, Discover).
                    Useful for testing payment form validation logic.
                  </p>
                </div>
                <div className="p-4 bg-teal-50 dark:bg-teal-900/20 rounded-lg border border-teal-200 dark:border-teal-800">
                  <h3 className="font-semibold text-teal-900 dark:text-teal-300 mb-1">🔍 BIN Checker</h3>
                  <p className="text-sm text-teal-800 dark:text-teal-400">
                    Looks up BIN information including card scheme, type, issuing bank, and country. Results are
                    cached locally to reduce API calls and improve performance.
                  </p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">Technology</h2>
              <p>
                BIN VCC Tools is built with modern web technologies:
              </p>
              <ul className="list-disc list-inside space-y-1 mt-2 text-sm">
                <li><strong>Next.js 16</strong> with App Router for server-side rendering</li>
                <li><strong>TypeScript</strong> for type safety</li>
                <li><strong>Tailwind CSS</strong> for responsive styling</li>
                <li><strong>Luhn Algorithm</strong> for card number validation</li>
                <li><strong>BINList.net</strong> and <strong>RapidAPI</strong> for BIN lookups</li>
                <li><strong>Local JSON database</strong> for caching BIN data</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">The Luhn Algorithm</h2>
              <p>
                The Luhn algorithm (also known as the &quot;modulus 10&quot; algorithm) is a simple checksum formula used to
                validate credit card numbers. It was created by IBM scientist Hans Peter Luhn in 1954. The algorithm
                works by doubling every second digit from the right, summing all digits, and checking if the total
                is divisible by 10.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">Important Notice</h2>
              <div className="p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg border border-yellow-200 dark:border-yellow-800">
                <p className="text-sm text-yellow-800 dark:text-yellow-300">
                  ⚠️ All tools on this platform are strictly for <strong>educational and testing purposes</strong>.
                  Generated card numbers are not real and cannot be used for actual financial transactions.
                  Please read our <Link href="/disclaimer" className="underline">Disclaimer</Link> for full details.
                </p>
              </div>
            </section>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 mt-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <nav className="flex items-center justify-center gap-6 text-sm text-gray-600 dark:text-gray-400">
            <Link href="/" className="hover:text-gray-900 dark:hover:text-gray-100">Home</Link>
            <Link href="/disclaimer" className="hover:text-gray-900 dark:hover:text-gray-100">Disclaimer</Link>
            <Link href="/privacy" className="hover:text-gray-900 dark:hover:text-gray-100">Privacy</Link>
            <Link href="/support" className="hover:text-gray-900 dark:hover:text-gray-100">Support</Link>
          </nav>
        </div>
      </footer>
    </div>
  );
}

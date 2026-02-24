import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy Policy — BIN VCC Tools',
  description: 'Privacy policy for BIN VCC Tools.',
};

export default function PrivacyPage() {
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
          <div className="flex items-center gap-3 mb-6">
            <span className="text-3xl">🔒</span>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Privacy Policy</h1>
          </div>

          <div className="space-y-6 text-gray-700 dark:text-gray-300">
            <section>
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">1. Information We Collect</h2>
              <p className="mb-2">BIN VCC Tools collects minimal information:</p>
              <ul className="list-disc list-inside space-y-1 text-sm">
                <li><strong>BIN Lookup Data:</strong> When you use the BIN Checker, the BIN numbers you enter are sent to our server for lookup. Results are cached in a local JSON file on the server.</li>
                <li><strong>Theme Preference:</strong> Your dark/light mode preference is stored in your browser&apos;s localStorage.</li>
                <li><strong>No Personal Data:</strong> We do not collect names, email addresses, IP addresses, or any personally identifiable information.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">2. How We Use Information</h2>
              <ul className="list-disc list-inside space-y-1 text-sm">
                <li>BIN data is cached server-side to reduce external API calls and improve response times</li>
                <li>No data is sold, shared, or used for advertising purposes</li>
                <li>No analytics or tracking scripts are used</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">3. Third-Party Services</h2>
              <p className="mb-2">When looking up BIN information, we may use:</p>
              <ul className="list-disc list-inside space-y-1 text-sm">
                <li>
                  <strong>BINList.net</strong> — A free BIN lookup service. BIN numbers are sent to their API.
                  Subject to their own privacy policy.
                </li>
                <li>
                  <strong>RapidAPI (bin-ip-checker)</strong> — Used as a fallback when configured. BIN numbers
                  are sent to their API. Subject to RapidAPI&apos;s privacy policy.
                </li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">4. Cookies & Local Storage</h2>
              <p>
                We use browser localStorage only to store your theme preference (dark/light mode). No cookies
                are set by this application. You can clear localStorage at any time through your browser settings.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">5. Data Security</h2>
              <p>
                All communication between your browser and our server uses HTTPS encryption. The server-side
                BIN cache is stored in a JSON file and contains only BIN metadata (no personal data).
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">6. Children&apos;s Privacy</h2>
              <p>
                This service is not directed at children under 13 years of age. We do not knowingly collect
                information from children.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">7. Changes to This Policy</h2>
              <p>
                We may update this privacy policy from time to time. Changes will be reflected on this page
                with an updated date.
              </p>
            </section>

            <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 text-sm text-gray-600 dark:text-gray-400">
              <p>Last updated: {new Date().getFullYear()}</p>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 mt-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <nav className="flex items-center justify-center gap-6 text-sm text-gray-600 dark:text-gray-400">
            <Link href="/" className="hover:text-gray-900 dark:hover:text-gray-100">Home</Link>
            <Link href="/about" className="hover:text-gray-900 dark:hover:text-gray-100">About</Link>
            <Link href="/disclaimer" className="hover:text-gray-900 dark:hover:text-gray-100">Disclaimer</Link>
            <Link href="/support" className="hover:text-gray-900 dark:hover:text-gray-100">Support</Link>
          </nav>
        </div>
      </footer>
    </div>
  );
}

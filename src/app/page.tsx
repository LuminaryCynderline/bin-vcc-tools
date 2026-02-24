'use client';

import { useState } from 'react';
import Link from 'next/link';
import Tabs from '@/components/Tabs';
import CardGenerator from '@/components/CardGenerator';
import BinGenerator from '@/components/BinGenerator';
import BinChecker from '@/components/BinChecker';
import ThemeToggle from '@/components/ThemeToggle';

type TabId = 'card-generator' | 'bin-generator' | 'bin-checker';

const TABS = [
  {
    id: 'card-generator' as TabId,
    label: 'Card Generator',
    icon: (
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
      </svg>
    ),
  },
  {
    id: 'bin-generator' as TabId,
    label: 'BIN Generator',
    icon: (
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
      </svg>
    ),
  },
  {
    id: 'bin-checker' as TabId,
    label: 'BIN Checker',
    icon: (
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
      </svg>
    ),
  },
];

const TAB_DESCRIPTIONS: Record<TabId, string> = {
  'card-generator': 'Generate test credit card numbers using the Luhn algorithm. Specify BIN, expiry, and CVV or leave blank for random values.',
  'bin-generator': 'Generate Bank Identification Numbers (BINs) by card scheme. Use random mode or pull from the local database.',
  'bin-checker': 'Look up BIN information including scheme, type, bank, and country. Results are cached locally for faster future lookups.',
};

export default function HomePage() {
  const [activeTab, setActiveTab] = useState<TabId>('card-generator');

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm border-b border-gray-200 dark:border-gray-800">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
              </svg>
            </div>
            <div>
              <h1 className="text-lg font-bold text-gray-900 dark:text-white leading-none">
                BIN VCC Tools
              </h1>
              <p className="text-xs text-gray-500 dark:text-gray-400">Educational Tools</p>
            </div>
          </div>
          <ThemeToggle />
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-6xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8">
        {/* Hero */}
        <div className="mb-8 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-2">
            BIN & VCC Educational Tools
          </h2>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto text-sm sm:text-base">
            Generate test card numbers, BIN codes, and look up BIN information.
            All tools are for <strong>educational and testing purposes only</strong>.
          </p>
        </div>

        {/* Tabs */}
        <div className="mb-6">
          <Tabs tabs={TABS} activeTab={activeTab} onTabChange={(id) => setActiveTab(id as TabId)} />
        </div>

        {/* Tab Description */}
        <div className="mb-6 p-3 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg">
          <p className="text-sm text-blue-700 dark:text-blue-300">
            ℹ️ {TAB_DESCRIPTIONS[activeTab]}
          </p>
        </div>

        {/* Tab Content */}
        <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 p-6 shadow-sm">
          {activeTab === 'card-generator' && <CardGenerator />}
          {activeTab === 'bin-generator' && <BinGenerator />}
          {activeTab === 'bin-checker' && <BinChecker />}
        </div>

        {/* Disclaimer Banner */}
        <div className="mt-6 p-4 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg">
          <div className="flex gap-3">
            <span className="text-yellow-600 dark:text-yellow-400 text-lg flex-shrink-0">⚠️</span>
            <div>
              <p className="text-sm font-medium text-yellow-800 dark:text-yellow-300">Educational Use Only</p>
              <p className="text-xs text-yellow-700 dark:text-yellow-400 mt-0.5">
                These tools are strictly for educational, research, and testing purposes. Generated card numbers are not real and cannot be used for actual transactions. Misuse is strictly prohibited.{' '}
                <Link href="/disclaimer" className="underline hover:no-underline">
                  Read full disclaimer
                </Link>
              </p>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-gradient-to-br from-blue-500 to-purple-600 rounded flex items-center justify-center">
                <svg className="w-3.5 h-3.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                </svg>
              </div>
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">BIN VCC Tools</span>
            </div>

            <nav className="flex items-center gap-6 text-sm text-gray-600 dark:text-gray-400">
              <Link href="/about" className="hover:text-gray-900 dark:hover:text-gray-100 transition-colors">
                About
              </Link>
              <Link href="/disclaimer" className="hover:text-gray-900 dark:hover:text-gray-100 transition-colors">
                Disclaimer
              </Link>
              <Link href="/privacy" className="hover:text-gray-900 dark:hover:text-gray-100 transition-colors">
                Privacy
              </Link>
              <Link href="/support" className="hover:text-gray-900 dark:hover:text-gray-100 transition-colors flex items-center gap-1">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>
                </svg>
                Support
              </Link>
            </nav>

            <p className="text-xs text-gray-500 dark:text-gray-500">
              © {new Date().getFullYear()} BIN VCC Tools. Educational use only.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

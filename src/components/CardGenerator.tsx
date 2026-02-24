'use client';

import { useState } from 'react';

interface CardGeneratorState {
  bin: string;
  count: number;
  month: string;
  year: string;
  cvv: string;
  cards: string[];
  loading: boolean;
  error: string | null;
  copied: boolean;
}

export default function CardGenerator() {
  const [state, setState] = useState<CardGeneratorState>({
    bin: '',
    count: 10,
    month: '',
    year: '',
    cvv: '',
    cards: [],
    loading: false,
    error: null,
    copied: false,
  });

  const generate = async () => {
    setState((s) => ({ ...s, loading: true, error: null }));

    try {
      const response = await fetch('/api/generate-cards', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          bin: state.bin || undefined,
          count: state.count,
          month: state.month || undefined,
          year: state.year || undefined,
          cvv: state.cvv || undefined,
        }),
      });

      if (!response.ok) {
        const err = await response.json();
        throw new Error(err.error ?? 'Failed to generate cards');
      }

      const data = await response.json();
      setState((s) => ({ ...s, cards: data.cards, loading: false }));
    } catch (err) {
      setState((s) => ({
        ...s,
        loading: false,
        error: err instanceof Error ? err.message : 'Unknown error',
      }));
    }
  };

  const copyAll = async () => {
    if (state.cards.length === 0) return;
    await navigator.clipboard.writeText(state.cards.join('\n'));
    setState((s) => ({ ...s, copied: true }));
    setTimeout(() => setState((s) => ({ ...s, copied: false })), 2000);
  };

  const clear = () => {
    setState((s) => ({ ...s, cards: [], error: null }));
  };

  return (
    <div className="space-y-6">
      {/* Input Form */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            BIN (6 digits, optional)
          </label>
          <input
            type="text"
            maxLength={6}
            placeholder="e.g. 411111"
            value={state.bin}
            onChange={(e) => setState((s) => ({ ...s, bin: e.target.value.replace(/\D/g, '') }))}
            className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 font-mono"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Count (1–100)
          </label>
          <input
            type="number"
            min={1}
            max={100}
            value={state.count}
            onChange={(e) =>
              setState((s) => ({ ...s, count: Math.min(100, Math.max(1, parseInt(e.target.value) || 1)) }))
            }
            className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Month (MM, optional)
          </label>
          <input
            type="text"
            maxLength={2}
            placeholder="e.g. 12"
            value={state.month}
            onChange={(e) => setState((s) => ({ ...s, month: e.target.value.replace(/\D/g, '') }))}
            className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 font-mono"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Year (YY, optional)
          </label>
          <input
            type="text"
            maxLength={2}
            placeholder="e.g. 28"
            value={state.year}
            onChange={(e) => setState((s) => ({ ...s, year: e.target.value.replace(/\D/g, '') }))}
            className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 font-mono"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            CVV (optional)
          </label>
          <input
            type="text"
            maxLength={4}
            placeholder="e.g. 123"
            value={state.cvv}
            onChange={(e) => setState((s) => ({ ...s, cvv: e.target.value.replace(/\D/g, '') }))}
            className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 font-mono"
          />
        </div>
      </div>

      {/* Generate Button */}
      <button
        onClick={generate}
        disabled={state.loading}
        className="w-full sm:w-auto px-6 py-2.5 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-medium rounded-lg transition-colors flex items-center gap-2"
      >
        {state.loading ? (
          <>
            <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
            </svg>
            Generating...
          </>
        ) : (
          <>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
            Generate Cards
          </>
        )}
      </button>

      {/* Error */}
      {state.error && (
        <div className="p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg text-red-700 dark:text-red-400 text-sm">
          {state.error}
        </div>
      )}

      {/* Results */}
      {state.cards.length > 0 && (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
              Generated {state.cards.length} card{state.cards.length !== 1 ? 's' : ''}
            </span>
            <div className="flex gap-2">
              <button
                onClick={copyAll}
                className="px-3 py-1.5 text-sm bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors flex items-center gap-1.5"
              >
                {state.copied ? (
                  <>
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    Copied!
                  </>
                ) : (
                  <>
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                    </svg>
                    Copy All
                  </>
                )}
              </button>
              <button
                onClick={clear}
                className="px-3 py-1.5 text-sm bg-gray-500 hover:bg-gray-600 text-white rounded-lg transition-colors"
              >
                Clear
              </button>
            </div>
          </div>

          <div className="bg-gray-900 dark:bg-gray-950 rounded-lg p-4 max-h-96 overflow-y-auto">
            <pre className="text-sm text-green-400 font-mono leading-relaxed">
              {state.cards.join('\n')}
            </pre>
          </div>

          <p className="text-xs text-gray-500 dark:text-gray-400">
            Format: CARD_NUMBER|MM|YY|CVV
          </p>
        </div>
      )}
    </div>
  );
}

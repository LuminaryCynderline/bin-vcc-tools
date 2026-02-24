'use client';

import { useState } from 'react';

type CardScheme = 'visa' | 'mastercard' | 'amex' | 'discover';
type GenerateMode = 'random' | 'db';

interface BinGeneratorState {
  type: CardScheme;
  count: number;
  mode: GenerateMode;
  bins: string[];
  loading: boolean;
  error: string | null;
  copied: boolean;
}

const SCHEME_COLORS: Record<CardScheme, string> = {
  visa: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300',
  mastercard: 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300',
  amex: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300',
  discover: 'bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-300',
};

export default function BinGenerator() {
  const [state, setState] = useState<BinGeneratorState>({
    type: 'visa',
    count: 10,
    mode: 'random',
    bins: [],
    loading: false,
    error: null,
    copied: false,
  });

  const generate = async () => {
    setState((s) => ({ ...s, loading: true, error: null }));

    try {
      const response = await fetch('/api/generate-bins', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: state.type,
          count: state.count,
          mode: state.mode,
        }),
      });

      if (!response.ok) {
        const err = await response.json();
        throw new Error(err.error ?? 'Failed to generate BINs');
      }

      const data = await response.json();
      setState((s) => ({ ...s, bins: data.bins, loading: false }));
    } catch (err) {
      setState((s) => ({
        ...s,
        loading: false,
        error: err instanceof Error ? err.message : 'Unknown error',
      }));
    }
  };

  const copyAll = async () => {
    if (state.bins.length === 0) return;
    await navigator.clipboard.writeText(state.bins.join('\n'));
    setState((s) => ({ ...s, copied: true }));
    setTimeout(() => setState((s) => ({ ...s, copied: false })), 2000);
  };

  const clear = () => {
    setState((s) => ({ ...s, bins: [], error: null }));
  };

  return (
    <div className="space-y-6">
      {/* Input Form */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Card Scheme
          </label>
          <select
            value={state.type}
            onChange={(e) => setState((s) => ({ ...s, type: e.target.value as CardScheme }))}
            className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="visa">Visa</option>
            <option value="mastercard">Mastercard</option>
            <option value="amex">American Express</option>
            <option value="discover">Discover</option>
          </select>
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
            Mode
          </label>
          <select
            value={state.mode}
            onChange={(e) => setState((s) => ({ ...s, mode: e.target.value as GenerateMode }))}
            className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="random">Random</option>
            <option value="db">From Database</option>
          </select>
        </div>
      </div>

      {/* Mode description */}
      <p className="text-xs text-gray-500 dark:text-gray-400">
        {state.mode === 'random'
          ? '🎲 Random mode generates BINs based on scheme prefix rules'
          : '🗄️ DB mode fetches BINs from local database (falls back to random if empty)'}
      </p>

      {/* Generate Button */}
      <button
        onClick={generate}
        disabled={state.loading}
        className="w-full sm:w-auto px-6 py-2.5 bg-purple-600 hover:bg-purple-700 disabled:bg-purple-400 text-white font-medium rounded-lg transition-colors flex items-center gap-2"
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
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
            Generate BINs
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
      {state.bins.length > 0 && (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                Generated {state.bins.length} BIN{state.bins.length !== 1 ? 's' : ''}
              </span>
              <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${SCHEME_COLORS[state.type]}`}>
                {state.type.toUpperCase()}
              </span>
            </div>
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

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2">
            {state.bins.map((bin, i) => (
              <div
                key={i}
                className="bg-gray-100 dark:bg-gray-800 rounded-lg px-3 py-2 text-center font-mono text-sm text-gray-900 dark:text-gray-100 hover:bg-gray-200 dark:hover:bg-gray-700 cursor-pointer transition-colors"
                onClick={() => navigator.clipboard.writeText(bin)}
                title="Click to copy"
              >
                {bin}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

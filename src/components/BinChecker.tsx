'use client';

import { useState } from 'react';

interface BinData {
  scheme: string;
  type: string;
  brand: string;
  country: string;
  bank: string;
  prepaid: boolean;
  live?: boolean;
}

interface BinResult {
  bin: string;
  source: 'local' | 'binlist' | 'rapidapi' | 'unknown';
  data: BinData;
  error?: string;
}

interface BinCheckerState {
  input: string;
  results: BinResult[];
  loading: boolean;
  error: string | null;
}

const SOURCE_BADGE: Record<string, string> = {
  local: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300',
  binlist: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300',
  rapidapi: 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300',
  unknown: 'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300',
};

const SCHEME_ICON: Record<string, string> = {
  visa: '💳',
  mastercard: '💳',
  amex: '💳',
  discover: '💳',
  unknown: '❓',
};

export default function BinChecker() {
  const [state, setState] = useState<BinCheckerState>({
    input: '',
    results: [],
    loading: false,
    error: null,
  });

  const check = async () => {
    const bins = state.input
      .split(/[\n,\s]+/)
      .map((b) => b.trim().replace(/\D/g, '').slice(0, 6))
      .filter((b) => b.length === 6);

    if (bins.length === 0) {
      setState((s) => ({ ...s, error: 'Please enter at least one valid 6-digit BIN' }));
      return;
    }

    setState((s) => ({ ...s, loading: true, error: null }));

    try {
      const response = await fetch('/api/check-bin', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ bins }),
      });

      if (!response.ok) {
        const err = await response.json();
        throw new Error(err.error ?? 'Failed to check BINs');
      }

      const data: BinResult[] = await response.json();
      setState((s) => ({ ...s, results: data, loading: false }));
    } catch (err) {
      setState((s) => ({
        ...s,
        loading: false,
        error: err instanceof Error ? err.message : 'Unknown error',
      }));
    }
  };

  const clear = () => {
    setState((s) => ({ ...s, results: [], error: null, input: '' }));
  };

  return (
    <div className="space-y-6">
      {/* Input */}
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
          Enter BINs (one per line, comma or space separated, max 20)
        </label>
        <textarea
          value={state.input}
          onChange={(e) => setState((s) => ({ ...s, input: e.target.value }))}
          placeholder="411111&#10;520000&#10;378282"
          rows={5}
          className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 font-mono text-sm resize-none"
        />
        <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
          Supports: newline, comma, or space separated BINs
        </p>
      </div>

      {/* Buttons */}
      <div className="flex gap-3">
        <button
          onClick={check}
          disabled={state.loading || !state.input.trim()}
          className="px-6 py-2.5 bg-teal-600 hover:bg-teal-700 disabled:bg-teal-400 text-white font-medium rounded-lg transition-colors flex items-center gap-2"
        >
          {state.loading ? (
            <>
              <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
              Checking...
            </>
          ) : (
            <>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              Check BINs
            </>
          )}
        </button>

        {state.results.length > 0 && (
          <button
            onClick={clear}
            className="px-4 py-2.5 bg-gray-500 hover:bg-gray-600 text-white font-medium rounded-lg transition-colors"
          >
            Clear
          </button>
        )}
      </div>

      {/* Error */}
      {state.error && (
        <div className="p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg text-red-700 dark:text-red-400 text-sm">
          {state.error}
        </div>
      )}

      {/* Results Table */}
      {state.results.length > 0 && (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
              Results for {state.results.length} BIN{state.results.length !== 1 ? 's' : ''}
            </span>
          </div>

          {/* Desktop Table */}
          <div className="hidden md:block overflow-x-auto rounded-lg border border-gray-200 dark:border-gray-700">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-50 dark:bg-gray-800 text-left">
                  <th className="px-4 py-3 font-medium text-gray-700 dark:text-gray-300">BIN</th>
                  <th className="px-4 py-3 font-medium text-gray-700 dark:text-gray-300">Scheme</th>
                  <th className="px-4 py-3 font-medium text-gray-700 dark:text-gray-300">Type</th>
                  <th className="px-4 py-3 font-medium text-gray-700 dark:text-gray-300">Brand</th>
                  <th className="px-4 py-3 font-medium text-gray-700 dark:text-gray-300">Country</th>
                  <th className="px-4 py-3 font-medium text-gray-700 dark:text-gray-300">Bank</th>
                  <th className="px-4 py-3 font-medium text-gray-700 dark:text-gray-300">Prepaid</th>
                  <th className="px-4 py-3 font-medium text-gray-700 dark:text-gray-300">Status</th>
                  <th className="px-4 py-3 font-medium text-gray-700 dark:text-gray-300">Source</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                {state.results.map((result, i) => (
                  <tr
                    key={i}
                    className={`bg-white dark:bg-gray-900 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors ${
                      result.error ? 'opacity-60' : ''
                    }`}
                  >
                    <td className="px-4 py-3 font-mono font-bold text-gray-900 dark:text-gray-100">
                      {result.bin}
                    </td>
                    <td className="px-4 py-3 text-gray-700 dark:text-gray-300 capitalize">
                      {SCHEME_ICON[result.data.scheme] ?? '💳'} {result.data.scheme}
                    </td>
                    <td className="px-4 py-3 text-gray-700 dark:text-gray-300 capitalize">
                      {result.data.type}
                    </td>
                    <td className="px-4 py-3 text-gray-700 dark:text-gray-300">
                      {result.data.brand}
                    </td>
                    <td className="px-4 py-3 text-gray-700 dark:text-gray-300">
                      {result.data.country}
                    </td>
                    <td className="px-4 py-3 text-gray-700 dark:text-gray-300 max-w-[150px] truncate" title={result.data.bank}>
                      {result.data.bank}
                    </td>
                    <td className="px-4 py-3">
                      {result.data.prepaid ? (
                        <span className="text-yellow-600 dark:text-yellow-400 font-medium">Yes</span>
                      ) : (
                        <span className="text-gray-500 dark:text-gray-400">No</span>
                      )}
                    </td>
                    <td className="px-4 py-3">
                      {result.error ? (
                        <span className="text-red-500 dark:text-red-400 text-xs">Error</span>
                      ) : result.data.live === true ? (
                        <span className="inline-flex items-center gap-1 text-green-600 dark:text-green-400 font-medium">
                          <span className="w-2 h-2 rounded-full bg-green-500 inline-block animate-pulse" />
                          Live
                        </span>
                      ) : result.data.live === false ? (
                        <span className="inline-flex items-center gap-1 text-red-500 dark:text-red-400 font-medium">
                          <span className="w-2 h-2 rounded-full bg-red-500 inline-block" />
                          Die
                        </span>
                      ) : (
                        <span className="text-gray-400 dark:text-gray-500 text-xs">Unknown</span>
                      )}
                    </td>
                    <td className="px-4 py-3">
                      <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${SOURCE_BADGE[result.source]}`}>
                        {result.source}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Cards */}
          <div className="md:hidden space-y-3">
            {state.results.map((result, i) => (
              <div
                key={i}
                className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-4 space-y-2"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono font-bold text-lg text-gray-900 dark:text-gray-100">
                    {result.bin}
                  </span>
                  <div className="flex items-center gap-2">
                    {result.data.live === true && (
                      <span className="inline-flex items-center gap-1 text-green-600 dark:text-green-400 text-sm font-medium">
                        <span className="w-2 h-2 rounded-full bg-green-500 inline-block animate-pulse" />
                        Live
                      </span>
                    )}
                    {result.data.live === false && (
                      <span className="inline-flex items-center gap-1 text-red-500 dark:text-red-400 text-sm font-medium">
                        <span className="w-2 h-2 rounded-full bg-red-500 inline-block" />
                        Die
                      </span>
                    )}
                    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${SOURCE_BADGE[result.source]}`}>
                      {result.source}
                    </span>
                  </div>
                </div>

                {result.error ? (
                  <p className="text-red-500 dark:text-red-400 text-sm">{result.error}</p>
                ) : (
                  <div className="grid grid-cols-2 gap-1 text-sm">
                    <div>
                      <span className="text-gray-500 dark:text-gray-400">Scheme: </span>
                      <span className="text-gray-900 dark:text-gray-100 capitalize">{result.data.scheme}</span>
                    </div>
                    <div>
                      <span className="text-gray-500 dark:text-gray-400">Type: </span>
                      <span className="text-gray-900 dark:text-gray-100 capitalize">{result.data.type}</span>
                    </div>
                    <div>
                      <span className="text-gray-500 dark:text-gray-400">Brand: </span>
                      <span className="text-gray-900 dark:text-gray-100">{result.data.brand}</span>
                    </div>
                    <div>
                      <span className="text-gray-500 dark:text-gray-400">Country: </span>
                      <span className="text-gray-900 dark:text-gray-100">{result.data.country}</span>
                    </div>
                    <div className="col-span-2">
                      <span className="text-gray-500 dark:text-gray-400">Bank: </span>
                      <span className="text-gray-900 dark:text-gray-100">{result.data.bank}</span>
                    </div>
                    <div>
                      <span className="text-gray-500 dark:text-gray-400">Prepaid: </span>
                      <span className={result.data.prepaid ? 'text-yellow-600 dark:text-yellow-400' : 'text-gray-500'}>
                        {result.data.prepaid ? 'Yes' : 'No'}
                      </span>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

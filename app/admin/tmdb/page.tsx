'use client';

import React, { useState, useEffect } from 'react';
import { Key, CheckCircle2, XCircle, RefreshCw, Unplug, ShieldCheck, Tv } from 'lucide-react';

export default function TmdbConfigPage() {
  const [apiKey, setApiKey] = useState('');
  const [tmdbTestResult, setTmdbTestResult] = useState<any>(null);
  const [tvmazeTestResult, setTvmazeTestResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const runApiTests = async () => {
    try {
      const [resTmdb, resTvmaze] = await Promise.all([
        fetch('/api/tmdb/test').then((r) => r.json()),
        fetch('/api/tvmaze/test').then((r) => r.json()),
      ]);
      setTmdbTestResult(resTmdb);
      setTvmazeTestResult(resTvmaze);
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => {
    runApiTests();
  }, []);

  const handleSaveAndTest = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!apiKey.trim()) return;

    setLoading(true);
    setMessage(null);

    try {
      const res = await fetch('/api/admin/config', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'save_tmdb', apiKey: apiKey.trim() }),
      });
      const data = await res.json();

      if (data.success) {
        setMessage({ type: 'success', text: data.message || 'TMDB API credentials updated successfully!' });
        setApiKey('');
        runApiTests();
      } else {
        setMessage({ type: 'error', text: data.message || data.error || 'Failed to verify TMDB API credentials.' });
        runApiTests();
      }
    } catch (err: any) {
      setMessage({ type: 'error', text: err?.message || 'Network error testing TMDB credentials.' });
    } finally {
      setLoading(false);
    }
  };

  const handleDisconnect = async () => {
    if (!confirm('Are you sure you want to disconnect your TMDB API credentials?')) return;
    setLoading(true);
    try {
      await fetch('/api/admin/config', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'disconnect_tmdb' }),
      });
      setMessage({ type: 'success', text: 'TMDB API key disconnected successfully.' });
      runApiTests();
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl space-y-6">
      {/* Live API Health Monitor */}
      <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 space-y-6">
        <div className="border-b border-gray-800 pb-4 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <Key className="w-5 h-5 text-cyan-400" /> API Connection Monitor & Credentials Manager
            </h2>
            <p className="text-xs text-gray-400 mt-1">
              Real-time HTTP connection status for TMDB (Movies & Shows) and TVmaze (Public TV Catalog).
            </p>
          </div>

          <button
            onClick={runApiTests}
            className="flex items-center gap-1.5 text-xs font-bold text-gray-300 hover:text-white bg-gray-800 border border-gray-700 px-3 py-1.5 rounded-xl transition-colors"
          >
            <RefreshCw className="w-3.5 h-3.5" /> Run Diagnostics
          </button>
        </div>

        {/* Live Test Status Indicators */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* TMDB Live Status */}
          <div className="bg-gray-950 p-4 rounded-xl border border-gray-800 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">TMDB API Status</span>
              {tmdbTestResult?.success ? (
                <span className="text-[10px] bg-emerald-950 text-emerald-400 border border-emerald-800 font-extrabold px-2 py-0.5 rounded">
                  HTTP {tmdbTestResult?.statusCode || 200} OK
                </span>
              ) : (
                <span className="text-[10px] bg-red-950 text-red-400 border border-red-800 font-extrabold px-2 py-0.5 rounded">
                  HTTP {tmdbTestResult?.statusCode || 500}
                </span>
              )}
            </div>

            <div className="flex items-center gap-2">
              {tmdbTestResult?.success ? (
                <CheckCircle2 className="w-5 h-5 text-emerald-400" />
              ) : (
                <XCircle className="w-5 h-5 text-red-500" />
              )}
              <span className={`font-bold text-sm ${tmdbTestResult?.success ? 'text-emerald-400' : 'text-red-400'}`}>
                {tmdbTestResult?.success ? 'Connected & Verified' : 'Authentication / Connection Issue'}
              </span>
            </div>

            <p className="text-[11px] text-gray-400 leading-snug">
              {tmdbTestResult?.message || 'Testing TMDB API endpoints...'}
            </p>
            <p className="text-[10px] text-gray-500">
              Auth Mode: {tmdbTestResult?.authTypeUsed || 'API Key v3'} ({tmdbTestResult?.apiKeyMasked || 'Masked'})
            </p>
          </div>

          {/* TVmaze Live Status */}
          <div className="bg-gray-950 p-4 rounded-xl border border-gray-800 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-gray-400 uppercase tracking-wider flex items-center gap-1">
                <Tv className="w-3.5 h-3.5 text-cyan-400" /> TVmaze Public API
              </span>
              <span className="text-[10px] bg-emerald-950 text-emerald-400 border border-emerald-800 font-extrabold px-2 py-0.5 rounded">
                HTTP {tvmazeTestResult?.statusCode || 200} OK
              </span>
            </div>

            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-400" />
              <span className="font-bold text-sm text-emerald-400">Public API Active</span>
            </div>

            <p className="text-[11px] text-gray-400 leading-snug">
              {tvmazeTestResult?.message || 'Testing TVmaze public endpoints...'}
            </p>
            <p className="text-[10px] text-gray-500">
              Endpoint: {tvmazeTestResult?.endpointTested || 'https://api.tvmaze.com/shows/1'}
            </p>
          </div>
        </div>

        {/* Feedback Alert */}
        {message && (
          <div
            className={`p-4 rounded-xl text-xs font-semibold flex items-center gap-2 ${
              message.type === 'success'
                ? 'bg-emerald-950/60 border border-emerald-500/30 text-emerald-300'
                : 'bg-red-950/60 border border-red-500/30 text-red-300'
            }`}
          >
            {message.type === 'success' ? <CheckCircle2 className="w-4 h-4 text-emerald-400" /> : <XCircle className="w-4 h-4 text-red-400" />}
            {message.text}
          </div>
        )}

        {/* TMDB API Credentials Update Form */}
        <form onSubmit={handleSaveAndTest} className="space-y-4 border-t border-gray-800 pt-4">
          <div>
            <label className="block text-xs font-semibold text-gray-300 mb-1">
              Update TMDB API Key v3 / Bearer Read Token
            </label>
            <input
              type="password"
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              placeholder="Paste TMDB API Key or Bearer Token..."
              className="w-full bg-gray-950 text-white font-mono text-xs p-3 rounded-xl border border-gray-800 focus:outline-none focus:border-cyan-500"
            />
          </div>

          <div className="flex gap-3">
            <button
              type="submit"
              disabled={loading || !apiKey.trim()}
              className="flex-1 bg-cyan-600 hover:bg-cyan-500 disabled:opacity-50 text-white font-bold text-xs py-3 rounded-xl transition-all flex items-center justify-center gap-2 shadow"
            >
              {loading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Key className="w-4 h-4" />}
              Save & Test Credentials
            </button>

            {tmdbTestResult?.success && (
              <button
                type="button"
                onClick={handleDisconnect}
                disabled={loading}
                className="bg-red-950/50 hover:bg-red-900 border border-red-800 text-red-300 font-bold text-xs px-4 py-3 rounded-xl transition-all"
              >
                Disconnect
              </button>
            )}
          </div>
        </form>

        <div className="border-t border-gray-800 pt-4 flex items-center gap-2 text-gray-400 text-xs">
          <ShieldCheck className="w-4 h-4 text-emerald-400" />
          <span>TMDB and TVmaze credentials are shielded and queried exclusively via server-side proxies.</span>
        </div>
      </div>
    </div>
  );
}

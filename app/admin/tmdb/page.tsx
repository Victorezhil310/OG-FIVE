'use client';

import React, { useState, useEffect } from 'react';
import { Key, CheckCircle2, XCircle, RefreshCw, Unplug, ShieldCheck } from 'lucide-react';

export default function TmdbConfigPage() {
  const [apiKey, setApiKey] = useState('');
  const [status, setStatus] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const loadConfig = async () => {
    try {
      const res = await fetch('/api/admin/config');
      const data = await res.json();
      if (data.config) {
        setStatus(data.config);
      }
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => {
    loadConfig();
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
        setMessage({ type: 'success', text: data.message || 'TMDB API Key connected successfully!' });
        setApiKey('');
        loadConfig();
      } else {
        setMessage({ type: 'error', text: data.message || data.error || 'Failed to connect TMDB API.' });
        loadConfig();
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
      loadConfig();
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl space-y-6">
      <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 space-y-6">
        <div className="border-b border-gray-800 pb-4">
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <Key className="w-5 h-5 text-cyan-400" /> TMDB API Credentials Setup
          </h2>
          <p className="text-xs text-gray-400 mt-1">
            Paste your official TMDB API credentials below. The key is saved securely on the server and tested automatically.
          </p>
        </div>

        {/* Status Indicator */}
        <div className="bg-gray-950 p-4 rounded-xl border border-gray-800 flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">Current Connection Status</span>
            <div className="flex items-center gap-2">
              {status?.isConnected ? (
                <>
                  <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                  <span className="font-bold text-sm text-emerald-400">Connected & Verified</span>
                  <span className="text-xs text-gray-400">({status.maskedKey})</span>
                </>
              ) : status?.hasKey ? (
                <>
                  <XCircle className="w-5 h-5 text-amber-400" />
                  <span className="font-bold text-sm text-amber-400">Key Saved (Verification Failed)</span>
                </>
              ) : (
                <>
                  <XCircle className="w-5 h-5 text-red-500" />
                  <span className="font-bold text-sm text-red-400">Not Configured</span>
                </>
              )}
            </div>
          </div>

          {status?.hasKey && (
            <button
              onClick={handleDisconnect}
              disabled={loading}
              className="flex items-center gap-1.5 text-xs text-red-400 hover:text-white bg-red-950/50 border border-red-800 px-3 py-1.5 rounded-lg transition-colors"
            >
              <Unplug className="w-3.5 h-3.5" /> Disconnect
            </button>
          )}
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

        {/* API Credentials Input Form */}
        <form onSubmit={handleSaveAndTest} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-gray-300 mb-1">
              TMDB API Key v3 / Read Access Token
            </label>
            <input
              type="password"
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              placeholder="Paste TMDB API Key (e.g. 1a2b3c4d5e6f...)"
              className="w-full bg-gray-950 text-white font-mono text-xs p-3 rounded-xl border border-gray-800 focus:outline-none focus:border-cyan-500"
            />
            <p className="text-[11px] text-gray-500 mt-1">
              Don&apos;t have a TMDB key? Get one free at{' '}
              <a
                href="https://www.themoviedb.org/settings/api"
                target="_blank"
                rel="noreferrer"
                className="text-cyan-400 underline"
              >
                https://www.themoviedb.org/settings/api
              </a>
            </p>
          </div>

          <button
            type="submit"
            disabled={loading || !apiKey.trim()}
            className="w-full bg-cyan-600 hover:bg-cyan-500 disabled:opacity-50 text-white font-bold text-xs py-3 rounded-xl transition-all flex items-center justify-center gap-2 shadow"
          >
            {loading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Key className="w-4 h-4" />}
            Save & Test TMDB API Connection
          </button>
        </form>

        <div className="border-t border-gray-800 pt-4 flex items-center gap-2 text-gray-400 text-xs">
          <ShieldCheck className="w-4 h-4 text-emerald-400" />
          <span>TMDB API Keys are encrypted and processed exclusively via server-side proxies.</span>
        </div>
      </div>
    </div>
  );
}

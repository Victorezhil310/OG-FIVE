'use client';

import React, { useState, useEffect } from 'react';
import { Settings, CheckCircle2, ShieldCheck, Sparkles, FileText } from 'lucide-react';

export default function AdminSettingsPage() {
  const [settings, setSettings] = useState<any>({
    enableAds: true,
    adPlacement: 'banner',
    siteName: 'OGI Entertainment Discovery',
    contactEmail: 'support@ogi-entertainment.com',
    aboutText: '',
    privacyPolicy: '',
    termsConditions: '',
  });

  const [saving, setSaving] = useState(false);
  const [savedMessage, setSavedMessage] = useState(false);

  useEffect(() => {
    fetch('/api/admin/config')
      .then((res) => res.json())
      .then((data) => {
        if (data.settings) setSettings(data.settings);
      })
      .catch(() => {});
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setSavedMessage(false);

    try {
      const res = await fetch('/api/admin/config', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'update_settings', settings }),
      });
      const data = await res.json();
      if (data.success) {
        setSavedMessage(true);
        setTimeout(() => setSavedMessage(false), 3000);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="max-w-3xl space-y-6">
      <form onSubmit={handleSave} className="space-y-6">
        {/* Advertising Configuration */}
        <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 space-y-4">
          <h2 className="text-lg font-bold text-white flex items-center gap-2 border-b border-gray-800 pb-3">
            <Sparkles className="w-5 h-5 text-amber-400" /> Advertising Configuration (Google AdMob / AdSense)
          </h2>

          <div className="flex items-center justify-between">
            <div>
              <h4 className="font-bold text-sm text-white">Enable Advertisements</h4>
              <p className="text-xs text-gray-400">Display ad banners for free accounts (Premium accounts are always ad-free).</p>
            </div>
            <input
              type="checkbox"
              checked={settings.enableAds}
              onChange={(e) => setSettings({ ...settings, enableAds: e.target.checked })}
              className="w-5 h-5 accent-red-600 rounded cursor-pointer"
            />
          </div>
        </div>

        {/* Platform Identity */}
        <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 space-y-4">
          <h2 className="text-lg font-bold text-white flex items-center gap-2 border-b border-gray-800 pb-3">
            <Settings className="w-5 h-5 text-cyan-400" /> Platform Info & Contact
          </h2>

          <div className="space-y-3">
            <div>
              <label className="block text-xs font-semibold text-gray-300 mb-1">Platform Name</label>
              <input
                type="text"
                value={settings.siteName}
                onChange={(e) => setSettings({ ...settings, siteName: e.target.value })}
                className="w-full bg-gray-950 text-white text-xs p-3 rounded-xl border border-gray-800"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-300 mb-1">Support / Legal Contact Email</label>
              <input
                type="email"
                value={settings.contactEmail}
                onChange={(e) => setSettings({ ...settings, contactEmail: e.target.value })}
                className="w-full bg-gray-950 text-white text-xs p-3 rounded-xl border border-gray-800"
              />
            </div>
          </div>
        </div>

        {/* Legal Page Content Editors */}
        <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 space-y-4">
          <h2 className="text-lg font-bold text-white flex items-center gap-2 border-b border-gray-800 pb-3">
            <FileText className="w-5 h-5 text-purple-400" /> Legal Page Editors (About, Privacy, Terms)
          </h2>

          <div className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-gray-300 mb-1">About OGI Content</label>
              <textarea
                rows={4}
                value={settings.aboutText}
                onChange={(e) => setSettings({ ...settings, aboutText: e.target.value })}
                className="w-full bg-gray-950 text-white text-xs p-3 rounded-xl border border-gray-800"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-300 mb-1">Privacy Policy Document</label>
              <textarea
                rows={4}
                value={settings.privacyPolicy}
                onChange={(e) => setSettings({ ...settings, privacyPolicy: e.target.value })}
                className="w-full bg-gray-950 text-white text-xs p-3 rounded-xl border border-gray-800"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-300 mb-1">Terms & Conditions Document</label>
              <textarea
                rows={4}
                value={settings.termsConditions}
                onChange={(e) => setSettings({ ...settings, termsConditions: e.target.value })}
                className="w-full bg-gray-950 text-white text-xs p-3 rounded-xl border border-gray-800"
              />
            </div>
          </div>
        </div>

        {savedMessage && (
          <div className="bg-emerald-950 border border-emerald-500/30 text-emerald-300 p-3 rounded-xl text-xs flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Application settings saved successfully!
          </div>
        )}

        <button
          type="submit"
          disabled={saving}
          className="w-full bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-xs py-3 rounded-xl transition-all shadow"
        >
          {saving ? 'Saving...' : 'Save Settings & Legal Documents'}
        </button>
      </form>
    </div>
  );
}

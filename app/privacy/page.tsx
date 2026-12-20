import React from 'react';
import { Lock, ShieldCheck, HardDrive, Smartphone } from 'lucide-react';

export default function PrivacyPolicyPage() {
  return (
    <div className="max-w-3xl mx-auto space-y-8 py-6">
      <div className="border-b border-gray-800 pb-5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-purple-600/20 border border-purple-500/30 flex items-center justify-center">
            <Lock className="w-5 h-5 text-purple-400" />
          </div>
          <div>
            <h1 className="text-2xl font-extrabold text-white">Privacy Policy & Data Safety</h1>
            <p className="text-xs text-gray-400 mt-0.5">
              Google Play Data Safety Disclosures & Privacy Protections (Package: com.ogfive.entertainment)
            </p>
          </div>
        </div>
      </div>

      <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 sm:p-8 space-y-6 text-xs text-gray-300 leading-relaxed">
        {/* Google Play Data Safety Compliance Card */}
        <section className="bg-gray-950 p-5 rounded-2xl border border-emerald-500/30 space-y-3">
          <h3 className="text-sm font-bold text-emerald-400 flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-400" /> Google Play Data Safety Disclosures
          </h3>
          <ul className="space-y-2 text-gray-300">
            <li className="flex items-start gap-2">
              <span className="text-emerald-400 font-bold">✓ Encrypted in Transit:</span>
              <span>All data exchanged with OG FIVE servers is encrypted using HTTPS / TLS 1.3 protocol.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-emerald-400 font-bold">✓ Device Storage Permissions:</span>
              <span>Local storage permission is requested solely to enable offline video playback and cache posters.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-emerald-400 font-bold">✓ Data Deletion Available:</span>
              <span>Users can delete their account and offline data permanently from the User Profile screen.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-emerald-400 font-bold">✓ Zero Data Sale:</span>
              <span>OG FIVE never sells personal information or viewing history to third parties.</span>
            </li>
          </ul>
        </section>

        <section className="space-y-2">
          <h3 className="text-sm font-bold text-white">1. Information We Collect</h3>
          <p>
            We collect the minimum information necessary to operate the platform, including:
          </p>
          <ul className="list-disc list-inside space-y-1 text-gray-400">
            <li><strong>Account Credentials:</strong> Email address and encrypted authentication details.</li>
            <li><strong>Watchlist & Offline Library:</strong> Saved items and cached offline media metadata.</li>
            <li><strong>Subscription Status:</strong> Plan state (Free vs. Premium Ad-Free) and payment verification tokens.</li>
            <li><strong>Technical Analytics:</strong> Device model, operating system, and performance metrics.</li>
          </ul>
        </section>

        <section className="space-y-2">
          <h3 className="text-sm font-bold text-white">2. Device Storage Permissions & Offline Caching</h3>
          <p>
            When you tap <strong>&quot;Download Offline&quot;</strong>, the application requests local device storage access to store poster images, overviews, and video streams in your browser or application cache for offline viewing.
          </p>
        </section>

        <section className="space-y-2">
          <h3 className="text-sm font-bold text-white">3. Third-Party Services & API Integration</h3>
          <p>
            Movie and TV metadata is retrieved via TMDB, TVmaze, and TheTVDB APIs. Advertising partners (such as Google AdSense / AdMob) may process device identifiers in accordance with their privacy policies for free tier users.
          </p>
        </section>

        <section className="space-y-2">
          <h3 className="text-sm font-bold text-white">4. Account & Data Deletion Requests</h3>
          <p>
            Users have full control over their data and can trigger a complete deletion request anytime via the User Profile page or by emailing support@ogfive.app.
          </p>
        </section>

        <div className="pt-4 border-t border-gray-800 flex items-center gap-2 text-emerald-400 font-semibold">
          <ShieldCheck className="w-4 h-4 text-emerald-400" />
          <span>OG FIVE Privacy & Data Safety Commitment: 100% Transparent & Secure.</span>
        </div>
      </div>
    </div>
  );
}

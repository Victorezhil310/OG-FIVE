import React from 'react';
import { Lock, ShieldCheck } from 'lucide-react';

export default function PrivacyPolicyPage() {
  return (
    <div className="max-w-3xl mx-auto space-y-8 py-6">
      <div className="border-b border-gray-800 pb-5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-purple-600/20 border border-purple-500/30 flex items-center justify-center">
            <Lock className="w-5 h-5 text-purple-400" />
          </div>
          <div>
            <h1 className="text-2xl font-extrabold text-white">Privacy Policy</h1>
            <p className="text-xs text-gray-400 mt-0.5">
              Last updated: {new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
            </p>
          </div>
        </div>
      </div>

      <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 sm:p-8 space-y-6 text-xs text-gray-300 leading-relaxed">
        <section className="space-y-2">
          <h3 className="text-sm font-bold text-white">1. Information We Collect</h3>
          <p>
            We collect the minimum information necessary to operate the OGI platform, including:
          </p>
          <ul className="list-disc list-inside space-y-1 text-gray-400">
            <li><strong>Account Credentials:</strong> Email address and encrypted authentication details when you sign up.</li>
            <li><strong>Watchlist Data:</strong> Titles saved to your personal watchlist.</li>
            <li><strong>Subscription Status:</strong> Plan state (Free vs. Premium Ad-Free) and payment verification tokens.</li>
            <li><strong>Technical Analytics:</strong> Device type, browser user agent, and basic performance logs.</li>
          </ul>
        </section>

        <section className="space-y-2">
          <h3 className="text-sm font-bold text-white">2. Third-Party Services & TMDB API</h3>
          <p>
            Movie and TV series metadata is fetched via third-party APIs (including TMDB). Advertising partners (such as Google AdSense / Google AdMob) may collect device identifiers in accordance with their respective privacy policies.
          </p>
        </section>

        <section className="space-y-2">
          <h3 className="text-sm font-bold text-white">3. Data Protection & Security</h3>
          <p>
            We implement strict security measures including HTTPS encryption, server-side credential isolation, and role-based access control. We never sell personal user data to third parties.
          </p>
        </section>

        <section className="space-y-2">
          <h3 className="text-sm font-bold text-white">4. Account & Data Deletion Requests</h3>
          <p>
            Users can request full deletion of their account and associated watchlist data at any time via the User Profile page or by contacting privacy@ogi-entertainment.com.
          </p>
        </section>

        <div className="pt-4 border-t border-gray-800 flex items-center gap-2 text-emerald-400 font-semibold">
          <ShieldCheck className="w-4 h-4 text-emerald-400" />
          <span>OGI Privacy Commitment: Zero unauthorized data sharing.</span>
        </div>
      </div>
    </div>
  );
}

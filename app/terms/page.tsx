import React from 'react';
import { FileText, ShieldAlert } from 'lucide-react';

export default function TermsPage() {
  return (
    <div className="max-w-3xl mx-auto space-y-8 py-6">
      <div className="border-b border-gray-800 pb-5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-cyan-600/20 border border-cyan-500/30 flex items-center justify-center">
            <FileText className="w-5 h-5 text-cyan-400" />
          </div>
          <div>
            <h1 className="text-2xl font-extrabold text-white">Terms & Conditions</h1>
            <p className="text-xs text-gray-400 mt-0.5">
              Platform terms of use and entertainment discovery guidelines
            </p>
          </div>
        </div>
      </div>

      <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 sm:p-8 space-y-6 text-xs text-gray-300 leading-relaxed">
        <section className="space-y-2">
          <h3 className="text-sm font-bold text-white">1. Acceptance of Terms</h3>
          <p>
            By accessing or using the OGI platform, you agree to comply with these Terms and Conditions. OGI is provided strictly for entertainment discovery and informational purposes.
          </p>
        </section>

        <section className="space-y-2">
          <h3 className="text-sm font-bold text-white">2. Entertainment Disclaimer & Intellectual Property</h3>
          <p>
            Movie titles, posters, backdrops, cast information, and trailers belong to their respective copyright holders. Metadata is provided via TMDB API. OGI does not own or claim copyright over third-party media content.
          </p>
        </section>

        <section className="space-y-2">
          <h3 className="text-sm font-bold text-white">3. User Responsibilities & Prohibited Activities</h3>
          <ul className="list-disc list-inside space-y-1 text-gray-400">
            <li>You agree not to attempt automated scraping or abuse API endpoints.</li>
            <li>You agree not to attempt unauthorized administrative access.</li>
          </ul>
        </section>

        <section className="space-y-2">
          <h3 className="text-sm font-bold text-white">4. Subscriptions & Premium Entitlements</h3>
          <p>
            Premium subscriptions remove application-controlled advertisements. Refunds and cancellations are governed by applicable platform payment rules (Google Play Billing, Apple IAP, or Stripe/Razorpay).
          </p>
        </section>

        <div className="pt-4 border-t border-gray-800 flex items-center gap-2 text-cyan-400 font-semibold">
          <ShieldAlert className="w-4 h-4 text-cyan-400" />
          <span>OGI Platform Terms: Simple, transparent, and user-focused.</span>
        </div>
      </div>
    </div>
  );
}

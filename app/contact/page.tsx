'use client';

import React, { useState } from 'react';
import { Mail, Send, CheckCircle2, ShieldCheck } from 'lucide-react';

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [subject, setSubject] = useState('General Query');
  const [message, setMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="max-w-2xl mx-auto space-y-8 py-6">
      <div className="border-b border-gray-800 pb-5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-500/30 flex items-center justify-center">
            <Mail className="w-5 h-5 text-amber-400" />
          </div>
          <div>
            <h1 className="text-2xl font-extrabold text-white">Contact & Copyright Inquiry</h1>
            <p className="text-xs text-gray-400 mt-0.5">
              Send us a message or request content metadata removal.
            </p>
          </div>
        </div>
      </div>

      <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 sm:p-8 space-y-6">
        {submitted ? (
          <div className="py-8 text-center space-y-3">
            <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto" />
            <h3 className="text-lg font-bold text-white">Message Sent Successfully</h3>
            <p className="text-xs text-gray-400">Thank you for contacting OGI support. We will review your inquiry promptly.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-gray-300 mb-1">Inquiry Type</label>
              <select
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="w-full bg-gray-950 text-white text-xs p-3 rounded-xl border border-gray-800 focus:outline-none"
              >
                <option value="General Query">General Query</option>
                <option value="Copyright / DMCA Notice">Copyright / DMCA Metadata Notice</option>
                <option value="Subscription Support">Subscription Support</option>
                <option value="API Integration">API Integration & Feedback</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-300 mb-1">Your Message</label>
              <textarea
                required
                rows={5}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Write your message or inquiry here..."
                className="w-full bg-gray-950 text-white text-xs p-3 rounded-xl border border-gray-800 focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-red-600 hover:bg-red-700 text-white font-bold text-xs py-3 rounded-xl transition-all shadow flex items-center justify-center gap-2"
            >
              <Send className="w-4 h-4" /> Send Message
            </button>
          </form>
        )}

        <div className="border-t border-gray-800 pt-4 flex items-center gap-2 text-xs text-gray-400">
          <ShieldCheck className="w-4 h-4 text-emerald-400" />
          <span>OGI Copyright Policy: We respond to legitimate metadata notices within 24 hours.</span>
        </div>
      </div>
    </div>
  );
}

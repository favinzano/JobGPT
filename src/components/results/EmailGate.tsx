'use client';

import { FormEvent, useState } from 'react';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { posthog } from '@/lib/posthog';

interface EmailGateProps {
  scanId: string;
  onUnlock: () => void;
}

export function EmailGate({ scanId, onUnlock }: EmailGateProps) {
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);

    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Please enter a valid email address.');
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await fetch('/api/email-capture', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, scan_id: scanId }),
      });
      const data = await res.json();

      if (!res.ok) {
        setError(data.error || 'Something went wrong. Please try again.');
        return;
      }

      posthog.capture('email_captured');
      onUnlock();
    } catch {
      setError('Network error. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="absolute inset-0 flex items-center justify-center bg-white/80 backdrop-blur-sm rounded-xl z-10">
      <div className="bg-white border border-gray-200 rounded-xl shadow-lg p-6 max-w-sm w-full mx-4">
        <div className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center mb-3">
          <svg className="w-5 h-5 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
          </svg>
        </div>
        <h3 className="font-bold text-gray-900 mb-1">Unlock all 5 keywords</h3>
        <p className="text-sm text-gray-500 mb-4">
          Enter your email to see the remaining keywords + get your full report.
        </p>
        <form onSubmit={handleSubmit} className="space-y-3">
          <Input
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            error={error || undefined}
            disabled={isSubmitting}
          />
          <Button type="submit" loading={isSubmitting} className="w-full">
            Unlock full report
          </Button>
        </form>
        <p className="text-xs text-gray-400 mt-3 text-center">
          No spam. We&apos;ll email your results + tips.
        </p>
      </div>
    </div>
  );
}

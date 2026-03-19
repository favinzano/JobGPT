'use client';

import { useState, FormEvent } from 'react';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';

interface JdUrlInputProps {
  onSubmit: (url: string, text: string) => void;
}

export function JdUrlInput({ onSubmit }: JdUrlInputProps) {
  const [url, setUrl] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isFetching, setIsFetching] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);

    if (!url.trim()) {
      setError('Please enter a job description URL.');
      return;
    }

    if (!url.startsWith('http://') && !url.startsWith('https://')) {
      setError('Please enter a full URL starting with https://');
      return;
    }

    setIsFetching(true);
    try {
      const res = await fetch('/api/fetch-jd', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Couldn't fetch that URL.");
        return;
      }
      onSubmit(url, data.text);
    } catch {
      setError('Network error. Please check your connection and try again.');
    } finally {
      setIsFetching(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="w-full space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Job description URL
        </label>
        <div className="flex gap-2">
          <Input
            type="url"
            placeholder="https://jobs.lever.co/company/role"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            error={error || undefined}
            disabled={isFetching}
            className="flex-1"
          />
        </div>
        {!error && (
          <p className="mt-1 text-xs text-gray-500">
            Paste the URL from LinkedIn, Greenhouse, Lever, Workday, or any job board.
          </p>
        )}
      </div>
      <Button type="submit" loading={isFetching} className="w-full">
        {isFetching ? 'Fetching job description...' : 'Analyze my resume'}
      </Button>
    </form>
  );
}

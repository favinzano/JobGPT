import Link from 'next/link';
import { Button } from '@/components/ui/Button';

export function Hero() {
  return (
    <section className="text-center py-20 px-4">
      <div className="inline-flex items-center gap-2 bg-indigo-50 text-indigo-700 text-sm font-medium px-3 py-1 rounded-full mb-6">
        <span className="w-2 h-2 bg-indigo-500 rounded-full animate-pulse" />
        Free ATS scan — no account needed
      </div>
      <h1 className="text-5xl font-bold text-gray-900 mb-6 leading-tight max-w-3xl mx-auto">
        Is your resume getting{' '}
        <span className="text-indigo-600">filtered out</span> before a human sees it?
      </h1>
      <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto">
        90% of resumes are rejected by ATS software before reaching a recruiter.
        Find out your score in 30 seconds — no signup required.
      </p>
      <div className="flex flex-col sm:flex-row gap-3 justify-center">
        <Link href="/scan">
          <Button size="lg" className="w-full sm:w-auto">
            Scan your resume free
          </Button>
        </Link>
        <a href="#how-it-works">
          <Button size="lg" variant="secondary" className="w-full sm:w-auto">
            See how it works
          </Button>
        </a>
      </div>
      <p className="text-sm text-gray-400 mt-4">
        Takes 30 seconds · No credit card · No account required
      </p>
    </section>
  );
}

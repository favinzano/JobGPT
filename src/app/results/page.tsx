import { notFound } from 'next/navigation';
import { getSupabaseServerClient } from '@/lib/supabase/server';
import { ScoreGauge } from '@/components/results/ScoreGauge';
import { KeywordList } from '@/components/results/KeywordList';
import { SuggestionList } from '@/components/results/SuggestionList';
import { AtsTypeBadge } from '@/components/results/AtsTypeBadge';
import { Card } from '@/components/ui/Card';
import Link from 'next/link';
import type { AtsResult } from '@/types';

interface ResultsPageProps {
  searchParams: { id?: string };
}

export default async function ResultsPage({ searchParams }: ResultsPageProps) {
  const { id } = searchParams;

  if (!id) notFound();

  const supabase = getSupabaseServerClient();
  const { data: scan } = await supabase
    .from('scans')
    .select('id, score, ats_type, result_json, email, created_at')
    .eq('id', id)
    .single();

  if (!scan) notFound();

  const result = scan.result_json as AtsResult;

  return (
    <main className="max-w-5xl mx-auto px-4 py-12">
      <div className="mb-6">
        <AtsTypeBadge type={scan.ats_type} confidence={result.ats_type_confidence} />
      </div>

      <div className="grid md:grid-cols-2 gap-8 mb-8">
        {/* Score column */}
        <Card>
          <ScoreGauge score={scan.score} />
          <div className="mt-4 text-center">
            <p className="text-sm text-gray-600 max-w-xs mx-auto">{result.score_rationale}</p>
          </div>
          <div className="mt-6 pt-6 border-t border-gray-100 text-center">
            <p className="text-sm text-gray-500 mb-3">Want a fully optimized resume?</p>
            <Link
              href="/scan"
              className="inline-flex items-center justify-center bg-indigo-600 text-white text-sm font-medium px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors"
            >
              Scan a new resume →
            </Link>
          </div>
        </Card>

        {/* Keywords column */}
        <Card>
          <KeywordList
            keywords={result.missing_keywords}
            scanId={scan.id}
            initiallyUnlocked={!!scan.email}
          />
        </Card>
      </div>

      {/* Suggestions */}
      <Card>
        <SuggestionList suggestions={result.suggestions} />
      </Card>

      <div className="mt-8 text-center">
        <p className="text-sm text-gray-400">
          Scanned on {new Date(scan.created_at).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
        </p>
      </div>
    </main>
  );
}

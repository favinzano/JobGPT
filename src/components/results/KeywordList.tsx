'use client';

import { useEffect, useState } from 'react';
import { EmailGate } from './EmailGate';
import { posthog } from '@/lib/posthog';
import type { AtsKeyword } from '@/types';

interface KeywordListProps {
  keywords: AtsKeyword[];
  scanId: string;
  initiallyUnlocked: boolean;
}

const priorityColors = {
  high: { bg: 'bg-red-50', text: 'text-red-700', badge: 'bg-red-100 text-red-800' },
  medium: { bg: 'bg-yellow-50', text: 'text-yellow-700', badge: 'bg-yellow-100 text-yellow-800' },
  low: { bg: 'bg-gray-50', text: 'text-gray-700', badge: 'bg-gray-100 text-gray-700' },
};

function KeywordCard({ keyword }: { keyword: AtsKeyword }) {
  const colors = priorityColors[keyword.priority];
  return (
    <div className={`${colors.bg} rounded-lg p-4 border border-transparent`}>
      <div className="flex items-start justify-between gap-3">
        <span className="font-semibold text-gray-900">{keyword.keyword}</span>
        <span className={`flex-shrink-0 text-xs font-medium px-2 py-0.5 rounded-full ${colors.badge}`}>
          {keyword.priority}
        </span>
      </div>
      <p className={`text-sm mt-1 ${colors.text}`}>{keyword.context}</p>
    </div>
  );
}

export function KeywordList({ keywords, scanId, initiallyUnlocked }: KeywordListProps) {
  const [isUnlocked, setIsUnlocked] = useState(initiallyUnlocked);

  useEffect(() => {
    if (!isUnlocked) {
      posthog.capture('email_gate_shown');
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div>
      <h2 className="text-lg font-bold text-gray-900 mb-4">Missing keywords</h2>
      <div className="space-y-3">
        {/* Always visible: keywords 0-1 */}
        {keywords.slice(0, 2).map((kw) => (
          <KeywordCard key={kw.keyword} keyword={kw} />
        ))}

        {/* Gated: keywords 2-4 */}
        <div className="relative">
          <div className={isUnlocked ? '' : 'blur-sm pointer-events-none select-none'}>
            <div className="space-y-3">
              {keywords.slice(2).map((kw) => (
                <KeywordCard key={kw.keyword} keyword={kw} />
              ))}
            </div>
          </div>
          {!isUnlocked && (
            <EmailGate scanId={scanId} onUnlock={() => setIsUnlocked(true)} />
          )}
        </div>
      </div>
    </div>
  );
}

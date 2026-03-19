import type { AtsSuggestion } from '@/types';

interface SuggestionListProps {
  suggestions: AtsSuggestion[];
}

export function SuggestionList({ suggestions }: SuggestionListProps) {
  return (
    <div>
      <h2 className="text-lg font-bold text-gray-900 mb-4">How to improve</h2>
      <div className="space-y-4">
        {suggestions.map((suggestion, i) => (
          <div key={i} className="flex gap-3">
            <div className="flex-shrink-0 w-6 h-6 bg-indigo-100 rounded-full flex items-center justify-center mt-0.5">
              <span className="text-xs font-bold text-indigo-600">{i + 1}</span>
            </div>
            <div>
              <p className="font-semibold text-gray-900 text-sm">{suggestion.title}</p>
              <p className="text-sm text-gray-600 mt-0.5">{suggestion.detail}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

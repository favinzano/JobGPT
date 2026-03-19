interface AtsTypeBadgeProps {
  type: string;
  confidence: 'high' | 'medium' | 'low';
}

const confidenceLabel = {
  high: 'Detected',
  medium: 'Likely',
  low: 'Possible',
};

export function AtsTypeBadge({ type, confidence }: AtsTypeBadgeProps) {
  return (
    <div className="inline-flex items-center gap-2 bg-gray-100 text-gray-700 px-3 py-1.5 rounded-full text-sm">
      <span className="w-2 h-2 bg-gray-400 rounded-full" />
      <span className="font-medium">{confidenceLabel[confidence]} ATS:</span>
      <span className="font-bold">{type}</span>
    </div>
  );
}

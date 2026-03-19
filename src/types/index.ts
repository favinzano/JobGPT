export interface AtsKeyword {
  keyword: string;
  context: string;
  priority: 'high' | 'medium' | 'low';
}

export interface AtsSuggestion {
  title: string;
  detail: string;
}

export interface AtsResult {
  score: number;
  ats_type: 'Greenhouse' | 'Lever' | 'Workday' | 'iCIMS' | 'Taleo' | 'Other';
  ats_type_confidence: 'high' | 'medium' | 'low';
  missing_keywords: AtsKeyword[];
  suggestions: AtsSuggestion[];
  score_rationale: string;
}

export interface ScanRecord {
  id: string;
  score: number;
  ats_type: string;
  result_json: AtsResult;
  email: string | null;
  created_at: string;
}

export type ScanStep = 'upload' | 'jd' | 'analyzing' | 'done';

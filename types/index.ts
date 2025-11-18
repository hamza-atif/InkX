export type ContentType =
  | 'blog'
  | 'email'
  | 'caption'
  | 'product'
  | 'marketing'
  | 'youtube'
  | 'freeform';

export type ToneType =
  | 'formal'
  | 'creative'
  | 'friendly'
  | 'neutral'
  | 'marketing';

export type WordCount = 50 | 100 | 200 | 300 | 500 | 1000;

export interface GenerateRequest {
  contentType: ContentType;
  prompt: string;
  tone: ToneType;
  wordCount: WordCount;
}

export interface GenerateResponse {
  content: string;
  error?: string;
}

export interface HistoryItem {
  id: string;
  contentType: ContentType;
  prompt: string;
  tone: ToneType;
  wordCount: WordCount;
  content: string;
  timestamp: number;
}

export interface ContentTypeOption {
  value: ContentType;
  label: string;
  description: string;
  icon: string;
}

export interface ToneOption {
  value: ToneType;
  label: string;
  description: string;
}


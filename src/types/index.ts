export interface YouTubeAnalysisResult {
  metadata: {
    title: string;
    publishedAt: string;
    description: string;
    durationSec: number;
    views: string;
    likes: string;
    comments: string;
  };
  aiSuggestions: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

export interface ProductSearchResult {
  message: string;
  query: string;
  // Add more fields when Amazon PAAPI is integrated
}

export interface UrlShortenResult {
  original: string;
  short: string;
}

export interface ApiResponse<T> {
  data?: T;
  error?: string;
  details?: string;
}
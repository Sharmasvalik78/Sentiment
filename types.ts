export interface EmotionScores {
  joy: number;
  sadness: number;
  anger: number;
  fear: number;
  surprise: number;
  disgust: number;
  neutral: number;
}

export interface AnalysisResult {
  primaryEmotion: string;
  sentimentScore: number; // Range -100 to 100
  intensity: number; // Range 0 to 100 (Overall emotional intensity)
  emotions: EmotionScores;
  summary: string;
  keyPhrases: string[];
}

export enum AnalysisStatus {
  IDLE = 'IDLE',
  ANALYZING = 'ANALYZING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR'
}

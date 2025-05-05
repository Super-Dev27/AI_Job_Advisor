export interface ResumeAnalysis {
  id: string;
  fileName: string;
  uploadDate: string;
  jobSuggestions: string[];
  resumeTips: string[];
  interviewQuestions: string[];
  originalText?: string;
}

export interface ApiResponse {
  id: string;
  job_suggestions: string[];
  resume_tips: string[];
  interview_questions: string[];
}
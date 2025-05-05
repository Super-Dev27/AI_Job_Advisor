import React, { createContext, useContext, useState, ReactNode } from 'react';
import { ResumeAnalysis } from '../types';

interface ResumeContextType {
  currentAnalysis: ResumeAnalysis | null;
  analysisHistory: ResumeAnalysis[];
  setCurrentAnalysis: (analysis: ResumeAnalysis | null) => void;
  addToHistory: (analysis: ResumeAnalysis) => void;
  loading: boolean;
  setLoading: (loading: boolean) => void;
}

const ResumeContext = createContext<ResumeContextType | undefined>(undefined);

export const ResumeProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [currentAnalysis, setCurrentAnalysis] = useState<ResumeAnalysis | null>(null);
  const [analysisHistory, setAnalysisHistory] = useState<ResumeAnalysis[]>([]);
  const [loading, setLoading] = useState(false);

  const addToHistory = (analysis: ResumeAnalysis) => {
    setAnalysisHistory((prev) => [analysis, ...prev]);
  };

  return (
    <ResumeContext.Provider
      value={{
        currentAnalysis,
        analysisHistory,
        setCurrentAnalysis,
        addToHistory,
        loading,
        setLoading,
      }}
    >
      {children}
    </ResumeContext.Provider>
  );
};

export const useResume = () => {
  const context = useContext(ResumeContext);
  if (context === undefined) {
    throw new Error('useResume must be used within a ResumeProvider');
  }
  return context;
};
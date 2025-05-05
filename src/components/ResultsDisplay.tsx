import React from 'react';
import { ResumeAnalysis } from '../types';
import JobSuggestions from './JobSuggestions';
import ResumeTips from './ResumeTips';
import InterviewQuestions from './InterviewQuestions';

interface ResultsDisplayProps {
  analysis: ResumeAnalysis;
}

const ResultsDisplay: React.FC<ResultsDisplayProps> = ({ analysis }) => {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-6 text-center">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-2">
          Resume Analysis Results
        </h2>
        <p className="text-gray-600">
          File: <span className="font-medium">{analysis.fileName}</span> • 
          Analyzed on <span className="font-medium">{new Date(analysis.uploadDate).toLocaleDateString()}</span>
        </p>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="lg:col-span-2">
          <JobSuggestions suggestions={analysis.jobSuggestions} />
        </div>
        
        <div>
          <ResumeTips tips={analysis.resumeTips} />
        </div>
        
        <div>
          <InterviewQuestions questions={analysis.interviewQuestions} />
        </div>
      </div>
    </div>
  );
};

export default ResultsDisplay;
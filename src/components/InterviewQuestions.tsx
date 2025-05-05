import React from 'react';
import { HelpCircle } from 'lucide-react';

interface InterviewQuestionsProps {
  questions: string[];
}

const InterviewQuestions: React.FC<InterviewQuestionsProps> = ({ questions }) => {
  return (
    <div className="bg-white rounded-xl shadow-md p-6 border border-green-100 h-full">
      <div className="flex items-center mb-4">
        <div className="bg-green-100 p-2 rounded-lg">
          <HelpCircle size={24} className="text-green-700" />
        </div>
        <h3 className="ml-3 text-xl font-bold text-gray-800">Interview Prep Questions</h3>
      </div>
      
      <div className="space-y-4">
        {questions.map((question, index) => (
          <div key={index} className="p-3 rounded-lg bg-green-50 border border-green-100">
            <p className="text-gray-700">
              <span className="font-medium text-green-800">Q{index + 1}: </span> 
              {question}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default InterviewQuestions;
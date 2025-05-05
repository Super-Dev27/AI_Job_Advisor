import React from 'react';
import { Loader2 } from 'lucide-react';

const LoadingIndicator: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center mt-12 mb-20">
      <Loader2 size={48} className="text-blue-700 animate-spin mb-4" />
      <h3 className="text-xl font-semibold text-gray-800 mb-2">Analyzing Resume</h3>
      <p className="text-gray-600 max-w-md text-center">
        Our AI is currently analyzing your resume to provide personalized job recommendations, 
        improvement tips, and interview questions.
      </p>
    </div>
  );
};

export default LoadingIndicator;
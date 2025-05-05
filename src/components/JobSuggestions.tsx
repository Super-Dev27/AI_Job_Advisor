import React from 'react';
import { Briefcase } from 'lucide-react';

interface JobSuggestionsProps {
  suggestions: string[];
}

const JobSuggestions: React.FC<JobSuggestionsProps> = ({ suggestions }) => {
  return (
    <div className="bg-white rounded-xl shadow-md p-6 border border-blue-100 overflow-hidden">
      <div className="flex items-center mb-4">
        <div className="bg-blue-100 p-2 rounded-lg">
          <Briefcase size={24} className="text-blue-700" />
        </div>
        <h3 className="ml-3 text-xl font-bold text-gray-800">Top Job Matches</h3>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        {suggestions.map((job, index) => (
          <div 
            key={index}
            className={`p-4 rounded-lg border border-blue-100 transition-all hover:shadow-md 
              ${index === 0 ? 'bg-blue-50 border-blue-200 md:col-span-5' : 'md:col-span-1'}`}
          >
            <div className="flex items-center mb-2">
              <span className={`w-6 h-6 flex items-center justify-center rounded-full text-white text-sm font-medium
                ${index === 0 ? 'bg-blue-700' : 'bg-blue-500'}`}>
                {index + 1}
              </span>
              <div className={`ml-2 font-semibold ${index === 0 ? 'text-blue-800' : 'text-gray-700'}`}>
                {job}
              </div>
            </div>
            
            {index === 0 && (
              <p className="mt-2 text-sm text-blue-700 pl-8">
                This role appears to be your strongest match based on your experience and skills!
              </p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default JobSuggestions;
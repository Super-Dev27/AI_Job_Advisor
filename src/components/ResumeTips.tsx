import React from 'react';
import { FileEdit } from 'lucide-react';

interface ResumeTipsProps {
  tips: string[];
}

const ResumeTips: React.FC<ResumeTipsProps> = ({ tips }) => {
  return (
    <div className="bg-white rounded-xl shadow-md p-6 border border-purple-100 h-full">
      <div className="flex items-center mb-4">
        <div className="bg-purple-100 p-2 rounded-lg">
          <FileEdit size={24} className="text-purple-700" />
        </div>
        <h3 className="ml-3 text-xl font-bold text-gray-800">Resume Improvement Tips</h3>
      </div>
      
      <ul className="space-y-4">
        {tips.map((tip, index) => (
          <li key={index} className="flex">
            <div className="mr-3 pt-1">
              <span className="flex items-center justify-center w-6 h-6 rounded-full bg-purple-100 text-purple-700 font-medium">
                {index + 1}
              </span>
            </div>
            <p className="text-gray-700">{tip}</p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ResumeTips;
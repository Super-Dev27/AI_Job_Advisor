import React from 'react';
import { useResume } from '../context/ResumeContext';
import { useNavigate } from 'react-router-dom';
import { FileText, Clock, ChevronRight } from 'lucide-react';

const HistoryPage: React.FC = () => {
  const { analysisHistory } = useResume();
  const navigate = useNavigate();
  
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }).format(date);
  };
  
  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Resume Analysis History</h1>
      
      {analysisHistory.length === 0 ? (
        <div className="bg-gray-50 border border-gray-200 rounded-lg p-8 text-center">
          <Clock size={48} className="mx-auto text-gray-400 mb-4" />
          <h3 className="text-xl font-medium text-gray-800 mb-2">No Analysis History</h3>
          <p className="text-gray-600 mb-6">
            You haven't analyzed any resumes yet. Upload a resume to get started.
          </p>
          <button
            onClick={() => navigate('/')}
            className="py-2 px-4 bg-blue-700 text-white rounded-md hover:bg-blue-800 transition"
          >
            Analyze Resume
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {analysisHistory.map((analysis) => (
            <div 
              key={analysis.id}
              className="bg-white rounded-lg border border-gray-200 shadow-sm hover:shadow-md transition cursor-pointer"
              onClick={() => navigate(`/results/${analysis.id}`)}
            >
              <div className="p-5 flex items-center justify-between">
                <div className="flex items-center">
                  <div className="bg-blue-100 p-2 rounded-lg mr-4">
                    <FileText size={24} className="text-blue-700" />
                  </div>
                  <div>
                    <h3 className="text-lg font-medium text-gray-800 mb-1">
                      {analysis.fileName}
                    </h3>
                    <p className="text-sm text-gray-500">
                      Analyzed on {formatDate(analysis.uploadDate)}
                    </p>
                  </div>
                </div>
                
                <div className="flex items-center">
                  <div className="mr-6 hidden md:block">
                    <div className="text-sm text-gray-600 mb-1">
                      Top match: <span className="font-medium text-blue-700">{analysis.jobSuggestions[0]}</span>
                    </div>
                    <div className="flex">
                      {analysis.jobSuggestions.slice(0, 3).map((job, i) => (
                        <div 
                          key={i} 
                          className="mr-2 text-xs px-2 py-1 bg-blue-50 text-blue-700 rounded-full"
                        >
                          {job.split(' ')[0]}
                        </div>
                      ))}
                      {analysis.jobSuggestions.length > 3 && (
                        <div className="text-xs px-2 py-1 bg-gray-100 text-gray-700 rounded-full">
                          +{analysis.jobSuggestions.length - 3}
                        </div>
                      )}
                    </div>
                  </div>
                  
                  <ChevronRight size={20} className="text-gray-400" />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default HistoryPage;
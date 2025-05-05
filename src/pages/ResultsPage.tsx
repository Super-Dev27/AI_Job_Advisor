import React, { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import ResultsDisplay from '../components/ResultsDisplay';
import { useResume } from '../context/ResumeContext';
import { ArrowLeft, Download } from 'lucide-react';

const ResultsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { currentAnalysis, analysisHistory } = useResume();
  const navigate = useNavigate();
  
  // Find the analysis either from current or history
  const analysis = currentAnalysis?.id === id 
    ? currentAnalysis 
    : analysisHistory.find(a => a.id === id);
  
  useEffect(() => {
    // If no analysis is found, redirect to home
    if (!analysis && analysisHistory.length > 0) {
      navigate('/');
    }
  }, [analysis, analysisHistory, navigate]);
  
  if (!analysis) {
    return null;
  }
  
  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <button 
          onClick={() => navigate(-1)}
          className="flex items-center text-blue-700 hover:text-blue-900 transition"
        >
          <ArrowLeft size={20} className="mr-1" />
          <span>Back</span>
        </button>
        
        <button 
          className="flex items-center py-2 px-4 bg-blue-100 text-blue-700 rounded-md hover:bg-blue-200 transition"
        >
          <Download size={18} className="mr-1" />
          <span>Download Report</span>
        </button>
      </div>
      
      <ResultsDisplay analysis={analysis} />
    </div>
  );
};

export default ResultsPage;
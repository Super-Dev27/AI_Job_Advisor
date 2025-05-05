import React from 'react';
import UploadForm from '../components/UploadForm';
import LoadingIndicator from '../components/LoadingIndicator';
import { useResume } from '../context/ResumeContext';
import { FileText, Sparkles, Award, Clock } from 'lucide-react';

const HomePage: React.FC = () => {
  const { loading } = useResume();

  return (
    <div className="max-w-4xl mx-auto">
      <section className="text-center mb-10">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          AI Job Advisor Portal
        </h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Upload your resume and get instant AI-powered career insights, job matches, and improvement suggestions.
        </p>
      </section>

      {loading ? (
        <LoadingIndicator />
      ) : (
        <>
          <section className="mb-16">
            <UploadForm />
          </section>
          
          <section className="mb-16">
            <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">How It Works</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-white p-6 rounded-lg shadow-md border border-gray-100">
                <div className="bg-blue-100 w-12 h-12 flex items-center justify-center rounded-lg mb-4">
                  <FileText size={24} className="text-blue-700" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Upload Resume</h3>
                <p className="text-gray-600">Simply upload your resume in PDF or DOCX format.</p>
              </div>
              
              <div className="bg-white p-6 rounded-lg shadow-md border border-gray-100">
                <div className="bg-purple-100 w-12 h-12 flex items-center justify-center rounded-lg mb-4">
                  <Sparkles size={24} className="text-purple-700" />
                </div>
                <h3 className="text-xl font-semibold mb-2">AI Analysis</h3>
                <p className="text-gray-600">Our AI engine analyzes your resume and skills.</p>
              </div>
              
              <div className="bg-white p-6 rounded-lg shadow-md border border-gray-100">
                <div className="bg-green-100 w-12 h-12 flex items-center justify-center rounded-lg mb-4">
                  <Award size={24} className="text-green-700" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Get Insights</h3>
                <p className="text-gray-600">Receive job matches, tips, and interview questions.</p>
              </div>
            </div>
          </section>
          
          <section>
            <div className="bg-gradient-to-r from-blue-900 to-indigo-800 text-white p-8 rounded-xl shadow-lg">
              <div className="flex flex-col md:flex-row items-center">
                <div className="mb-6 md:mb-0 md:mr-8">
                  <Clock size={48} className="text-blue-300" />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">Save Time in Your Job Search</h3>
                  <p className="mb-4">
                    Stop applying to jobs that don't match your skills. Get data-driven insights to focus your efforts.
                  </p>
                  <ul className="list-disc list-inside text-blue-200 space-y-1">
                    <li>Personalized job role recommendations</li>
                    <li>Expert resume improvement advice</li>
                    <li>Interview preparation questions</li>
                  </ul>
                </div>
              </div>
            </div>
          </section>
        </>
      )}
    </div>
  );
};

export default HomePage;
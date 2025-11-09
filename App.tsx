
import React, { useState, useCallback, useRef } from 'react';
import { ResumeData, GeneratedResume } from './types';
import { generateEnhancedResumeStream } from './services/geminiService';
import ResumeInputForm from './components/ResumeInputForm';
import ResumePreview from './components/ResumePreview';
import { DownloadIcon, SparklesIcon } from './components/icons';

const App: React.FC = () => {
  const [resumeData, setResumeData] = useState<ResumeData>({
    personalInfo: { name: '', email: '', phone: '', linkedin: '', github: '', website: '' },
    summary: '',
    experiences: [],
    educations: [],
    projects: [],
    skills: '',
  });
  const [jobDescription, setJobDescription] = useState<string>('');
  const [generatedResume, setGeneratedResume] = useState<GeneratedResume | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const previewRef = useRef<HTMLDivElement>(null);

  const handleGenerateResume = useCallback(async () => {
    if (!jobDescription.trim()) {
      setError('请把你的梦中情 Job 丢进来哦！');
      return;
    }
    setError(null);
    setIsLoading(true);
    setGeneratedResume(null);
    try {
      await generateEnhancedResumeStream(resumeData, jobDescription, (chunk) => {
        setGeneratedResume(chunk);
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : '发生未知错误。');
    } finally {
      setIsLoading(false);
    }
  }, [resumeData, jobDescription]);

  const handleDownloadPDF = () => {
    alert("PDF 下载功能正在开发中，敬请期待！");
  };

  const handleDownloadWord = () => {
    alert("Word 下载功能正在开发中，敬请期待！");
  };

  return (
    <div className="min-h-screen font-sans text-gray-800">
      <header className="bg-white/80 backdrop-blur-lg shadow-sm sticky top-0 z-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600">
            简历 Buff 机 ✨
          </h1>
          <div className="hidden md:flex items-center space-x-4">
             {generatedResume && !isLoading && (
              <>
                <button
                  onClick={handleDownloadPDF}
                  className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-xl shadow-lg text-white bg-pink-500 hover:bg-pink-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-pink-500 transition-transform hover:scale-105"
                >
                  <DownloadIcon className="h-5 w-5 mr-2" />
                  PDF
                </button>
                <button
                  onClick={handleDownloadWord}
                  className="inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-xl shadow-sm text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500 transition-transform hover:scale-105"
                >
                  <DownloadIcon className="h-5 w-5 mr-2" />
                  Word
                </button>
              </>
            )}
          </div>
        </div>
      </header>

      <main className="container mx-auto p-4 sm:p-6 lg:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 lg:gap-8">
          <div className="h-full">
            <ResumeInputForm
              resumeData={resumeData}
              setResumeData={setResumeData}
              jobDescription={jobDescription}
              setJobDescription={setJobDescription}
            />
          </div>
          
          <div className="mt-8 lg:mt-0">
             <div className="sticky top-24">
              <ResumePreview 
                resumeData={generatedResume} 
                isLoading={isLoading} 
                error={error} 
                previewRef={previewRef} 
              />
            </div>
          </div>
        </div>

        {/* Sticky Footer for CTA and Downloads on Mobile */}
        <div className="bg-white/80 backdrop-blur-sm p-4 border-t border-gray-200 fixed bottom-0 left-0 right-0 z-20 flex items-center justify-center space-x-4 lg:hidden">
            <button
              onClick={handleGenerateResume}
              disabled={isLoading}
              className="w-full inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-xl shadow-lg text-white bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500 disabled:from-gray-400 disabled:to-gray-500 disabled:cursor-not-allowed transition-all duration-300 transform hover:scale-105"
            >
              <SparklesIcon className="h-5 w-5 mr-2"/>
              {isLoading ? 'Buff 加载中...' : '一键开启 Buff ✨'}
            </button>
             {generatedResume && !isLoading && (
              <div className="flex space-x-2">
                <button
                  onClick={handleDownloadPDF}
                  className="p-3 rounded-xl shadow-lg bg-pink-500 text-white hover:bg-pink-600 focus:outline-none transition-transform hover:scale-105"
                >
                  <DownloadIcon className="h-5 w-5" />
                </button>
                <button
                  onClick={handleDownloadWord}
                  className="p-3 border border-gray-300 rounded-xl shadow-sm bg-white text-gray-700 hover:bg-gray-50 focus:outline-none transition-transform hover:scale-105"
                >
                  <DownloadIcon className="h-5 w-5" />
                </button>
              </div>
            )}
        </div>
      </main>
      {/* Spacer for sticky footer */}
      <div className="h-24 lg:hidden"></div>
    </div>
  );
};

export default App;

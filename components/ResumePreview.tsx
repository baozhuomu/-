
import React from 'react';
import { GeneratedResume } from '../types';
import LoadingSpinner from './LoadingSpinner';
import ErrorMessage from './ErrorMessage';
import { SparklesIcon } from './icons';

interface Props {
  resumeData: GeneratedResume | null;
  isLoading: boolean;
  error: string | null;
  previewRef: React.RefObject<HTMLDivElement>;
}

const ResumePreview: React.FC<Props> = ({ resumeData, isLoading, error, previewRef }) => {
  const renderContent = () => {
    // Initial loading state before any data arrives
    if (isLoading && !resumeData) {
      return (
        <div className="flex flex-col items-center justify-center h-full text-center">
          <LoadingSpinner />
          <p className="mt-4 text-lg font-medium text-gray-600">AI 大脑高速运转中...</p>
          <p className="mt-2 text-sm text-gray-500">正在为你定制专属简历 Buff！</p>
        </div>
      );
    }

    if (error) {
      return <ErrorMessage message={error} />;
    }

    if (!resumeData) {
      return (
        <div className="flex flex-col items-center justify-center h-full text-center p-8">
          <SparklesIcon className="h-12 w-12 text-purple-300" />
          <h3 className="mt-4 text-lg font-medium text-gray-900">这里是你的简历'王座' 👑</h3>
          <p className="mt-1 text-sm text-gray-500">填好左边的信息，点击“开启 Buff”，见证奇迹！</p>
        </div>
      );
    }

    const { personalInfo, summary, experiences, educations, projects, skills } = resumeData;

    return (
      <div ref={previewRef} className="p-6 md:p-8 text-sm relative">
        {personalInfo && (
          <header className="text-center mb-6">
            <h1 className="text-3xl font-bold tracking-tight text-gray-900">{personalInfo.name}</h1>
            <div className="flex justify-center items-center flex-wrap gap-x-4 gap-y-1 text-xs mt-2 text-gray-600">
              {personalInfo.email && <span>{personalInfo.email}</span>}
              {personalInfo.phone && <><span>&bull;</span><span>{personalInfo.phone}</span></>}
              {personalInfo.linkedin && <><span>&bull;</span><a href={personalInfo.linkedin} className="text-blue-600 hover:underline">{personalInfo.linkedin}</a></>}
              {personalInfo.github && <><span>&bull;</span><a href={personalInfo.github} className="text-blue-600 hover:underline">{personalInfo.github}</a></>}
              {personalInfo.website && <><span>&bull;</span><a href={personalInfo.website} className="text-blue-600 hover:underline">{personalInfo.website}</a></>}
            </div>
          </header>
        )}

        {summary && (
          <section className="mb-4">
            <h2 className="text-sm font-bold uppercase tracking-wider text-purple-800 border-b-2 border-purple-200 pb-1 mb-2">高光时刻 🌟</h2>
            <p className="text-gray-700">{summary}</p>
          </section>
        )}

        {skills && (
          <section className="mb-4">
            <h2 className="text-sm font-bold uppercase tracking-wider text-purple-800 border-b-2 border-purple-200 pb-1 mb-2">技能包 🚀</h2>
            <p className="text-gray-700">{skills}</p>
          </section>
        )}

        {experiences && experiences.length > 0 && (
          <section className="mb-4">
            <h2 className="text-sm font-bold uppercase tracking-wider text-purple-800 border-b-2 border-purple-200 pb-1 mb-2">搬砖史 🧱</h2>
            {experiences.map(exp => (
              <div key={exp.id} className="mb-3 break-inside-avoid">
                <div className="flex justify-between items-baseline">
                  <h3 className="font-semibold text-gray-800">{exp.jobTitle}</h3>
                  <span className="text-xs font-medium text-gray-500 text-right">{exp.startDate} - {exp.endDate}</span>
                </div>
                <div className="flex justify-between items-baseline text-sm">
                  <p className="text-gray-700">{exp.company}</p>
                  <p className="text-xs text-gray-500">{exp.location}</p>
                </div>
                {exp.description && (
                  <ul className="list-disc list-inside mt-1 text-gray-600 space-y-1">
                    {exp.description.split('\n').map((item, i) => item.trim() && <li key={i}>{item.replace(/^-/, '').trim()}</li>)}
                  </ul>
                )}
              </div>
            ))}
          </section>
        )}
        
        {projects && projects.length > 0 && (
          <section className="mb-4">
            <h2 className="text-sm font-bold uppercase tracking-wider text-purple-800 border-b-2 border-purple-200 pb-1 mb-2">作品集 🎨</h2>
            {projects.map(proj => (
              <div key={proj.id} className="mb-3 break-inside-avoid">
                <div className="flex items-baseline space-x-2">
                  <h3 className="font-semibold text-gray-800">{proj.name}</h3>
                  {proj.url && <a href={proj.url} className="text-blue-600 text-xs hover:underline truncate">({proj.url})</a>}
                </div>
                <p className="mt-1 text-gray-600">{proj.description}</p>
              </div>
            ))}
          </section>
        )}

        {educations && educations.length > 0 && (
          <section>
            <h2 className="text-sm font-bold uppercase tracking-wider text-purple-800 border-b-2 border-purple-200 pb-1 mb-2">充电站 🔋</h2>
            {educations.map(edu => (
              <div key={edu.id} className="mb-2 break-inside-avoid">
                <div className="flex justify-between items-baseline">
                  <h3 className="font-semibold text-gray-800">{edu.degree}</h3>
                  <span className="text-xs font-medium text-gray-500 text-right">{edu.startDate} - {edu.endDate}</span>
                </div>
                <div className="flex justify-between items-baseline text-sm">
                   <p className="text-gray-700">{edu.school}</p>
                   <p className="text-xs text-gray-500">{edu.location}</p>
                </div>
              </div>
            ))}
          </section>
        )}
        
        {/* Streaming in progress indicator */}
        {isLoading && (
          <div className="absolute bottom-4 right-4 flex items-center bg-purple-100 text-purple-800 text-xs font-medium px-2.5 py-1 rounded-full shadow-md">
            <div className="animate-spin rounded-full h-3 w-3 border-b-2 border-purple-600 mr-2"></div>
            AI 还在'码字'中... ✍️
          </div>
        )}
      </div>
    );
  };
  
  return (
    <div className="bg-white rounded-2xl shadow-2xl h-[calc(100vh-12rem)] overflow-y-auto">
        {renderContent()}
    </div>
  );
};

export default ResumePreview;

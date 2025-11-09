
import React from 'react';
import { ResumeData, Experience, Education, Project } from '../types';
import { PlusIcon, TrashIcon } from './icons';

interface Props {
  resumeData: ResumeData;
  setResumeData: React.Dispatch<React.SetStateAction<ResumeData>>;
  jobDescription: string;
  setJobDescription: (jd: string) => void;
}

const Section: React.FC<{ title: string, children: React.ReactNode }> = ({ title, children }) => (
  <div className="bg-white p-6 rounded-2xl shadow-lg mb-6 transform hover:-translate-y-1 transition-transform duration-300">
    <h2 className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600 pb-3 mb-4">{title}</h2>
    {children}
  </div>
);

const Input: React.FC<React.InputHTMLAttributes<HTMLInputElement> & { label: string }> = ({ label, ...props }) => (
  <div>
    <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
    <input
      {...props}
      className="block w-full px-4 py-2 border border-gray-300 rounded-xl shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 sm:text-sm transition"
    />
  </div>
);

const Textarea: React.FC<React.TextareaHTMLAttributes<HTMLTextAreaElement> & { label: string }> = ({ label, ...props }) => (
  <div>
    <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
    <textarea
      {...props}
      rows={4}
      className="block w-full px-4 py-2 border border-gray-300 rounded-xl shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 sm:text-sm transition"
    />
  </div>
);


const ResumeInputForm: React.FC<Props> = ({
  resumeData,
  setResumeData,
  jobDescription,
  setJobDescription,
}) => {
  const handlePersonalInfoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setResumeData(prev => ({
      ...prev,
      personalInfo: { ...prev.personalInfo, [name]: value },
    }));
  };

  const handleSimpleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setResumeData(prev => ({ ...prev, [name]: value }));
  };

  const handleNestedChange: {
    (index: number, field: keyof Experience, value: string, section: 'experiences'): void;
    (index: number, field: keyof Education, value: string, section: 'educations'): void;
    (index: number, field: keyof Project, value: string, section: 'projects'): void;
  } = (
    index: number,
    field: string,
    value: string,
    section: 'experiences' | 'educations' | 'projects'
  ) => {
    setResumeData(prev => {
      switch (section) {
        case 'experiences': {
          const newSection = [...prev.experiences];
          newSection[index] = { ...newSection[index], [field]: value };
          return { ...prev, experiences: newSection };
        }
        case 'educations': {
          const newSection = [...prev.educations];
          newSection[index] = { ...newSection[index], [field]: value };
          return { ...prev, educations: newSection };
        }
        case 'projects': {
          const newSection = [...prev.projects];
          newSection[index] = { ...newSection[index], [field]: value };
          return { ...prev, projects: newSection };
        }
      }
    });
  };

  const addToList = (section: 'experiences' | 'educations' | 'projects') => {
    const newItem = {
        experiences: { id: Date.now().toString(), jobTitle: '', company: '', location: '', startDate: '', endDate: '', description: '' },
        educations: { id: Date.now().toString(), degree: '', school: '', location: '', startDate: '', endDate: '' },
        projects: { id: Date.now().toString(), name: '', description: '', url: '' },
    }[section];
    
    setResumeData(prev => ({
      ...prev,
      [section]: [...prev[section], newItem],
    }));
  };

  const removeFromList = (id: string, section: 'experiences' | 'educations' | 'projects') => {
    setResumeData(prev => ({
      ...prev,
      [section]: prev[section].filter(item => item.id !== id),
    }));
  };
  

  return (
    <div className="space-y-6">
      <Section title="你的梦中情 'Job' 🤩">
        <Textarea
          label="把 JD 丢进来，剩下的交给我！"
          placeholder="例如：宇宙第一 React 开发工程师..."
          value={jobDescription}
          onChange={(e) => setJobDescription(e.target.value)}
        />
        <p className="text-xs text-gray-500 mt-2">JD 越详细，AI 生成的 Buff 效果越强！</p>
      </Section>
      
      <Section title="关于我 😎">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input label="你的大名" name="name" value={resumeData.personalInfo.name} onChange={handlePersonalInfoChange} />
          <Input label="邮箱 Email" name="email" type="email" value={resumeData.personalInfo.email} onChange={handlePersonalInfoChange} />
          <Input label="电话 Tel" name="phone" type="tel" value={resumeData.personalInfo.phone} onChange={handlePersonalInfoChange} />
          <Input label="领英 URL" name="linkedin" value={resumeData.personalInfo.linkedin} onChange={handlePersonalInfoChange} />
          <Input label="GitHub URL" name="github" value={resumeData.personalInfo.github} onChange={handlePersonalInfoChange} />
          <Input label="个人网站/作品集" name="website" value={resumeData.personalInfo.website} onChange={handlePersonalInfoChange} />
        </div>
      </Section>

      <Section title="我的高光时刻 🌟">
        <Textarea label="用几句话秀出你自己" name="summary" value={resumeData.summary} onChange={handleSimpleChange} />
      </Section>

      <Section title="我的搬砖'史' 🧱">
        {resumeData.experiences.map((exp, index) => (
          <div key={exp.id} className="p-4 border rounded-xl mb-4 relative bg-gray-50">
            <button onClick={() => removeFromList(exp.id, 'experiences')} className="absolute top-3 right-3 text-gray-400 hover:text-pink-500 transition-colors">
              <TrashIcon className="h-5 w-5" />
            </button>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <Input label="职位名称" value={exp.jobTitle} onChange={e => handleNestedChange(index, 'jobTitle', e.target.value, 'experiences')} />
                <Input label="公司" value={exp.company} onChange={e => handleNestedChange(index, 'company', e.target.value, 'experiences')} />
                <Input label="地点" value={exp.location} onChange={e => handleNestedChange(index, 'location', e.target.value, 'experiences')} />
                <Input label="开始日期" value={exp.startDate} onChange={e => handleNestedChange(index, 'startDate', e.target.value, 'experiences')} />
                <Input label="结束日期" value={exp.endDate} onChange={e => handleNestedChange(index, 'endDate', e.target.value, 'experiences')} />
            </div>
            <Textarea label="我在这里的成就..." value={exp.description} onChange={e => handleNestedChange(index, 'description', e.target.value, 'experiences')} />
          </div>
        ))}
        <button onClick={() => addToList('experiences')} className="mt-2 text-purple-600 hover:text-purple-800 text-sm font-bold inline-flex items-center transition-colors">
          <PlusIcon className="h-4 w-4 mr-1" /> 添加一段经历
        </button>
      </Section>
      
      <Section title="我在哪'充电' 🔋">
        {resumeData.educations.map((edu, index) => (
          <div key={edu.id} className="p-4 border rounded-xl mb-4 relative bg-gray-50">
            <button onClick={() => removeFromList(edu.id, 'educations')} className="absolute top-3 right-3 text-gray-400 hover:text-pink-500 transition-colors">
              <TrashIcon className="h-5 w-5" />
            </button>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input label="学位/证书" value={edu.degree} onChange={e => handleNestedChange(index, 'degree', e.target.value, 'educations')} />
                <Input label="学校/机构" value={edu.school} onChange={e => handleNestedChange(index, 'school', e.target.value, 'educations')} />
                <Input label="地点" value={edu.location} onChange={e => handleNestedChange(index, 'location', e.target.value, 'educations')} />
                <Input label="开始日期" value={edu.startDate} onChange={e => handleNestedChange(index, 'startDate', e.target.value, 'educations')} />
                <Input label="结束日期" value={edu.endDate} onChange={e => handleNestedChange(index, 'endDate', e.target.value, 'educations')} />
            </div>
          </div>
        ))}
        <button onClick={() => addToList('educations')} className="mt-2 text-purple-600 hover:text-purple-800 text-sm font-bold inline-flex items-center transition-colors">
          <PlusIcon className="h-4 w-4 mr-1" /> 添加教育背景
        </button>
      </Section>

       <Section title="我的'作品'集 🎨">
        {resumeData.projects.map((proj, index) => (
          <div key={proj.id} className="p-4 border rounded-xl mb-4 relative bg-gray-50">
            <button onClick={() => removeFromList(proj.id, 'projects')} className="absolute top-3 right-3 text-gray-400 hover:text-pink-500 transition-colors">
              <TrashIcon className="h-5 w-5" />
            </button>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <Input label="项目名称" value={proj.name} onChange={e => handleNestedChange(index, 'name', e.target.value, 'projects')} />
                <Input label="项目链接 URL" value={proj.url} onChange={e => handleNestedChange(index, 'url', e.target.value, 'projects')} />
            </div>
             <Textarea label="项目简介" value={proj.description} onChange={e => handleNestedChange(index, 'description', e.target.value, 'projects')} />
          </div>
        ))}
        <button onClick={() => addToList('projects')} className="mt-2 text-purple-600 hover:text-purple-800 text-sm font-bold inline-flex items-center transition-colors">
          <PlusIcon className="h-4 w-4 mr-1" /> 添加项目
        </button>
      </Section>

      <Section title="我的神仙'技能'包 🚀">
        <Textarea label="秀出你的技能，用逗号隔开" name="skills" placeholder="例如：React, PS, AE, Python, 英语八级..." value={resumeData.skills} onChange={handleSimpleChange} />
      </Section>
    </div>
  );
};

export default ResumeInputForm;

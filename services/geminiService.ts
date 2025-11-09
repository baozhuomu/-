import { GoogleGenAI, Type } from "@google/genai";
import { ResumeData, GeneratedResume } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });

const responseSchema = {
  type: Type.OBJECT,
  properties: {
    personalInfo: {
      type: Type.OBJECT,
      properties: {
        name: { type: Type.STRING },
        email: { type: Type.STRING },
        phone: { type: Type.STRING },
        linkedin: { type: Type.STRING },
        github: { type: Type.STRING },
        website: { type: Type.STRING },
      },
    },
    summary: {
      type: Type.STRING,
      description: "一段2-4句话的总结，重写以突出与职位描述相关的技能和经验。"
    },
    experiences: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          id: { type: Type.STRING },
          jobTitle: { type: Type.STRING },
          company: { type: Type.STRING },
          location: { type: Type.STRING },
          startDate: { type: Type.STRING },
          endDate: { type: Type.STRING },
          description: { 
            type: Type.STRING,
            description: "一份成就列表，使用动词开头，量化结果，以匹配职位描述。每一点都应简洁有力。请使用 markdown 的项目符号（例如：'- 达成了 X...'）。"
          }
        }
      }
    },
    educations: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          id: { type: Type.STRING },
          degree: { type: Type.STRING },
          school: { type: Type.STRING },
          location: { type: Type.STRING },
          startDate: { type: Type.STRING },
          endDate: { type: Type.STRING },
        }
      }
    },
    projects: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          id: { type: Type.STRING },
          name: { type: Type.STRING },
          description: { 
            type: Type.STRING,
            description: "项目描述，重写以强调与职位描述相关的技术和技能。"
          },
          url: { type: Type.STRING }
        }
      }
    },
    skills: {
      type: Type.STRING,
      description: "一个逗号分隔的技能列表，重新排序并可能增加内容，以突出职位描述中提到的技能。"
    }
  }
};


export const generateEnhancedResumeStream = async (
  resumeData: ResumeData,
  jobDescription: string,
  onStreamUpdate: (chunk: GeneratedResume) => void
): Promise<void> => {
  const systemInstruction = "你是一位专业的职业教练和简历写手。你的任务是根据用户提供的简历内容和目标职位描述，进行优化、增强和定制，使其完美匹配。请使用强有力的动词，尽可能量化成就，并将描述格式化为 markdown 列表。输出必须是符合所提供 schema 的有效 JSON 对象。不要更改任何项目的 ID。";

  const prompt = `
    请根据以下职位描述，优化所提供的简历数据。

    ---
    用户简历数据:
    ${JSON.stringify(resumeData, null, 2)}
    ---
    目标职位描述:
    ${jobDescription}
    ---
  `;

  try {
    const responseStream = await ai.models.generateContentStream({
      model: "gemini-2.5-flash", // Using a faster model
      contents: prompt,
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        responseSchema,
      },
    });

    let accumulatedText = '';
    for await (const chunk of responseStream) {
      accumulatedText += chunk.text;
      try {
        // Attempt to parse the accumulated text. This will succeed more often as more chunks arrive.
        const parsedData = JSON.parse(accumulatedText);
        onStreamUpdate(parsedData as GeneratedResume);
      } catch (e) {
        // Incomplete JSON, just continue accumulating
        console.log("Waiting for more of the stream...");
      }
    }

  } catch (error) {
    console.error("Error calling Gemini API:", error);
    throw new Error("简历生成失败。AI 模型可能暂时不可用。");
  }
};

import { GoogleGenAI, Type } from "@google/genai";
import { QuizQuestion } from "../types";
import mammoth from "mammoth";
import * as XLSX from "xlsx";
import JSZip from "jszip";

// Supported MIME types for inlineData in Gemini API
const NATIVE_SUPPORTED_MIME_TYPES = [
  'application/pdf',
  'image/png',
  'image/jpeg',
  'image/webp',
  'image/heic',
  'image/heif',
  'text/plain',
  'text/csv'
];

/**
 * Extracts text from various Office formats to allow Gemini to process them as text.
 */
const convertOfficeToText = async (file: File): Promise<{ data: string; mimeType: string }> => {
  const arrayBuffer = await file.arrayBuffer();
  const fileName = file.name.toLowerCase();

  if (fileName.endsWith('.docx')) {
    const result = await mammoth.extractRawText({ arrayBuffer });
    return { data: btoa(result.value), mimeType: 'text/plain' };
  } 
  
  if (fileName.endsWith('.xlsx') || fileName.endsWith('.xls')) {
    const workbook = XLSX.read(arrayBuffer, { type: 'array' });
    let textContent = "";
    workbook.SheetNames.forEach(sheetName => {
      const worksheet = workbook.Sheets[sheetName];
      textContent += `Sheet: ${sheetName}\n${XLSX.utils.sheet_to_csv(worksheet)}\n\n`;
    });
    return { data: btoa(textContent), mimeType: 'text/plain' };
  }

  if (fileName.endsWith('.pptx')) {
    const zip = await JSZip.loadAsync(arrayBuffer);
    let textContent = "";
    // Slides are typically stored in ppt/slides/slide1.xml, slide2.xml...
    const slideFiles = Object.keys(zip.files).filter(name => name.startsWith('ppt/slides/slide') && name.endsWith('.xml'));
    
    // Sort slides numerically
    slideFiles.sort((a, b) => {
      const numA = parseInt(a.match(/\d+/)?.[0] || "0");
      const numB = parseInt(b.match(/\d+/)?.[0] || "0");
      return numA - numB;
    });

    for (const slidePath of slideFiles) {
      const xml = await zip.file(slidePath)?.async("string");
      if (xml) {
        // Simple regex to extract text content between tags, stripping the XML
        const text = xml.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
        textContent += `Slide ${slidePath.match(/\d+/)?.[0]}: ${text}\n\n`;
      }
    }
    return { data: btoa(textContent), mimeType: 'text/plain' };
  }

  throw new Error("Unsupported Office format conversion failed.");
};

export const generateQuizFromDocument = async (
  file: File,
  questionCount: number
): Promise<QuizQuestion[]> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  let finalData: string;
  let finalMimeType: string;

  const isNative = NATIVE_SUPPORTED_MIME_TYPES.includes(file.type) || file.type.startsWith('image/');
  const isOffice = file.name.match(/\.(docx|xlsx|xls|pptx)$/i);

  if (isNative) {
    const reader = new FileReader();
    const base64Promise = new Promise<string>((resolve) => {
      reader.onload = () => resolve((reader.result as string).split(',')[1]);
      reader.readAsDataURL(file);
    });
    finalData = await base64Promise;
    finalMimeType = file.type;
  } else if (isOffice) {
    const converted = await convertOfficeToText(file);
    finalData = converted.data;
    finalMimeType = converted.mimeType;
  } else {
    throw new Error(`The file format "${file.type}" is not supported. Please use PDF, Images, Text, or Office documents (DOCX, XLSX, PPTX).`);
  }

  try {
    const model = ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: [
        {
          parts: [
            {
              inlineData: {
                data: finalData,
                mimeType: finalMimeType
              }
            },
            {
              text: `Generate exactly ${questionCount} multiple-choice quiz questions based on the content of this document. 
              The questions should be challenging and cover different aspects of the text.
              Provide the output as a JSON array where each object has:
              - question: the question text
              - options: an array of 4 possible answers
              - correctIndex: the 0-based index of the correct answer
              - explanation: a brief explanation of why that answer is correct`
            }
          ]
        }
      ],
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              question: { type: Type.STRING },
              options: {
                type: Type.ARRAY,
                items: { type: Type.STRING }
              },
              correctIndex: { type: Type.NUMBER },
              explanation: { type: Type.STRING }
            },
            required: ["question", "options", "correctIndex"]
          }
        }
      }
    });

    const result = await model;
    const text = result.text;
    if (!text) throw new Error("No response from AI");
    
    return JSON.parse(text) as QuizQuestion[];
  } catch (error: any) {
    console.error("Error generating quiz:", error);
    throw error;
  }
};

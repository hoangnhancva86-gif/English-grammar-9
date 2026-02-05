
import { GoogleGenAI } from "@google/genai";

const MODELS = [
  "gemini-3-flash-preview", // Default
  "gemini-3-pro-preview",
  "gemini-2.5-flash"
];

// Fallback utility
const safeGenerateContent = async (
  prompt: string,
  config?: any
): Promise<string> => {
  const apiKey = localStorage.getItem('GS9_API_KEY');

  if (!apiKey) {
    throw new Error("API_KEY_MISSING");
  }

  const ai = new GoogleGenAI({ apiKey });

  let lastError: any;

  for (const model of MODELS) {
    try {
      console.log(`Trying model: ${model}`);
      const response = await ai.models.generateContent({
        model: model,
        contents: prompt,
        config: config || {
          temperature: 0.7,
          topP: 0.95,
          maxOutputTokens: 1000,
        }
      });
      return response.text || "";
    } catch (error: any) {
      console.warn(`Model ${model} failed:`, error);
      lastError = error;
      // Continue to next model
    }
  }

  throw lastError || new Error("All models failed");
};

export const getAIExplanation = async (prompt: string): Promise<string> => {
  try {
    const text = await safeGenerateContent(
      `Bạn là một giáo viên tiếng Anh chuyên dạy chương trình Global Success 9. Hãy giải thích chi tiết, dễ hiểu bằng tiếng Việt cho nội dung sau: ${prompt}`
    );
    return text || "Xin lỗi, tôi không thể tìm thấy lời giải thích lúc này.";
  } catch (error: any) {
    if (error.message === 'API_KEY_MISSING') return "Vui lòng nhập API Key trong phần Cài đặt để sử dụng AI.";
    return `Lỗi AI: ${error.message}`;
  }
};

export const getStudyPlan = async (userStats: string): Promise<string> => {
  try {
    const text = await safeGenerateContent(
      `Dựa trên kết quả học tập sau của học sinh lớp 9: ${userStats}. Hãy đưa ra lời khuyên học tập và một lộ trình ngắn gọn để cải thiện các điểm yếu. Trả về kết quả bằng tiếng Việt theo định dạng Markdown.`
    );
    return text || "Không có lộ trình gợi ý.";
  } catch (error) {
    return "Lỗi phân tích lộ trình.";
  }
};

export const chatWithAI = async (message: string, history: { role: 'user' | 'model', content: string }[]): Promise<string> => {
  try {
    let conversation = `Bạn là AI Mentor thân thiện của ứng dụng Global Success 9 Grammar Mastery. Tên bạn là "GS9 Bot".
Nhiệm vụ: Giúp học sinh lớp 9 học tiếng Anh, giải thích ngữ pháp, kiểm tra bài cũ, và trò chuyện vui vẻ.
Phong cách: Hài hước, động viên, dùng emoji. Không đưa ra đáp án bài tập về nhà ngay mà hãy gợi ý.

Lịch sử trò chuyện:
${history.map(h => `${h.role === 'user' ? 'Học sinh' : 'GS9 Bot'}: ${h.content}`).join('\n')}

Học sinh: ${message}
GS9 Bot:`;

    const text = await safeGenerateContent(conversation, {
      temperature: 0.8,
      maxOutputTokens: 800,
    });

    return text || "Bot đang suy nghĩ...";
  } catch (error: any) {
    if (error.message === 'API_KEY_MISSING') return "Vui lòng nhập API Key để chat.";
    console.error("Chat Error", error);
    return "Xin lỗi, mình đang mất kết nối một chút. Thử lại nhé!";
  }
}

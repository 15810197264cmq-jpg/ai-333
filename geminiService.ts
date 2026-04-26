import { GoogleGenAI, Type } from "@google/genai";
import { AIPlanningResult } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function generateTravelPlan(
  destination: string,
  selectedSpots: string[],
  days: number,
  nights: number
): Promise<AIPlanningResult> {
  const prompt = `
    作为一名资深旅行规划师，请为目的地 ${destination} 规划一个 ${days} 天 ${nights} 晚的行程。
    用户选择的景点包括: ${selectedSpots.join(", ")}。
    
    请根据景点间的距离、游玩时长合理安排行程，并推荐合适的住宿地点（需说明推荐理由，如：靠近某景点、交通便利等）。
    同时，请根据当前季节（假设为当前月份）给出该目的地的游玩建议（穿衣、注意事项等）。
    
    请以 JSON 格式返回结果。
  `;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          itinerary: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                day: { type: Type.NUMBER },
                activities: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      time: { type: Type.STRING },
                      spotName: { type: Type.STRING },
                      description: { type: Type.STRING },
                    },
                  },
                },
                accommodation: {
                  type: Type.OBJECT,
                  properties: {
                    name: { type: Type.STRING },
                    reason: { type: Type.STRING },
                  },
                },
              },
            },
          },
          seasonalAdvice: { type: Type.STRING },
        },
      },
    },
  });

  return JSON.parse(response.text);
}

export async function getDestinationSpots(destination: string) {
  const prompt = `
    列出目的地 ${destination} 的 5-8 个热门旅游景点。
    返回 JSON 格式，包含每个景点的：名称(name)、简介(description)、纬度(lat)、经度(lng)、详细攻略(guide)。
    请确保经纬度准确。
  `;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            name: { type: Type.STRING },
            description: { type: Type.STRING },
            lat: { type: Type.NUMBER },
            lng: { type: Type.NUMBER },
            guide: { type: Type.STRING },
          },
        },
      },
    },
  });

  return JSON.parse(response.text);
}

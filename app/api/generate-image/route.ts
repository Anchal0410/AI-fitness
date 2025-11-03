import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(request: NextRequest) {
  try {
    const { prompt } = await request.json();

    if (!process.env.OPENAI_API_KEY) {
      return NextResponse.json(
        {
          success: false,
          error: "OpenAI API key not configured",
        },
        { status: 500 }
      );
    }

    // Determine if this is a food item or exercise
    const isFood = prompt.toLowerCase().includes("salad") || 
                   prompt.toLowerCase().includes("chicken") ||
                   prompt.toLowerCase().includes("meal") ||
                   prompt.toLowerCase().includes("breakfast") ||
                   prompt.toLowerCase().includes("dinner") ||
                   prompt.toLowerCase().includes("oats") ||
                   prompt.toLowerCase().includes("smoothie") ||
                   prompt.toLowerCase().includes("rice") ||
                   prompt.toLowerCase().includes("curry");

    // Create enhanced prompt for better images
    const enhancedPrompt = isFood
      ? `A professional food photography of ${prompt}, appetizing presentation, high quality, realistic, well-lit, on a clean plate`
      : `A professional fitness photo of someone performing ${prompt} exercise in a gym, proper form demonstration, high quality, realistic`;

    // Generate image using DALL-E
    const response = await openai.images.generate({
      model: "dall-e-3",
      prompt: enhancedPrompt,
      n: 1,
      size: "1024x1024",
      quality: "standard",
    });

    const imageUrl = response.data[0].url;

    return NextResponse.json({
      success: true,
      imageUrl,
    });
  } catch (error: any) {
    console.error("Error generating image:", error);
    
    // Fallback to a placeholder if API fails
    return NextResponse.json({
      success: false,
      error: error.message || "Failed to generate image",
    }, { status: 500 });
  }
}

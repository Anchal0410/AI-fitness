import { NextRequest, NextResponse } from "next/server";
import axios from "axios";

export async function POST(request: NextRequest) {
  try {
    const { text } = await request.json();

    if (!process.env.ELEVENLABS_API_KEY) {
      return NextResponse.json(
        {
          success: false,
          error: "ElevenLabs API key not configured",
        },
        { status: 500 }
      );
    }

    // Truncate text if too long (ElevenLabs has limits)
    const truncatedText = text.substring(0, 2500);

    // Call ElevenLabs API
    const response = await axios.post(
      `https://api.elevenlabs.io/v1/text-to-speech/21m00Tcm4TlvDq8ikWAM`, // Default voice ID
      {
        text: truncatedText,
        model_id: "eleven_monolingual_v1",
        voice_settings: {
          stability: 0.5,
          similarity_boost: 0.75,
        },
      },
      {
        headers: {
          "Accept": "audio/mpeg",
          "Content-Type": "application/json",
          "xi-api-key": process.env.ELEVENLABS_API_KEY,
        },
        responseType: "arraybuffer",
      }
    );

    // Return audio data
    return new NextResponse(response.data, {
      headers: {
        "Content-Type": "audio/mpeg",
      },
    });
  } catch (error: any) {
    console.error("Error with text-to-speech:", error);
    return NextResponse.json(
      {
        success: false,
        error: error.message || "Failed to generate speech",
      },
      { status: 500 }
    );
  }
}

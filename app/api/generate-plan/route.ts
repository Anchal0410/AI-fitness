import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

// Initialize OpenAI client
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(request: NextRequest) {
  try {
    const userData = await request.json();

    // Create a detailed prompt for the LLM
    const prompt = `You are an expert fitness coach and nutritionist. Create a detailed, personalized fitness and diet plan for the following person:

Name: ${userData.name}
Age: ${userData.age}
Gender: ${userData.gender}
Height: ${userData.height} cm
Weight: ${userData.weight} kg
Fitness Goal: ${userData.fitnessGoal}
Fitness Level: ${userData.fitnessLevel}
Workout Location: ${userData.workoutLocation}
Dietary Preference: ${userData.dietaryPreference}
Stress Level: ${userData.stressLevel}
${userData.medicalHistory ? `Medical History: ${userData.medicalHistory}` : ""}

Please provide:

1. A 7-day workout plan with specific exercises, sets, reps, and rest times tailored to their fitness level and goal. Include warm-up and cool-down routines.

2. A detailed daily diet plan including:
   - Breakfast
   - Mid-morning snack
   - Lunch
   - Evening snack
   - Dinner
   - Calorie breakdown and macros (protein, carbs, fats)

3. Lifestyle and posture tips (3-5 tips)

4. A motivational quote

Format the response clearly with headers and bullet points. Make it actionable and easy to follow.`;

    // Call OpenAI API
    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content:
            "You are an expert fitness coach and nutritionist who creates personalized, detailed, and actionable fitness and diet plans.",
        },
        {
          role: "user",
          content: prompt,
        },
      ],
      temperature: 0.7,
      max_tokens: 2500,
    });

    const response = completion.choices[0].message.content;

    // Parse the response to separate sections
    const plan = parseResponse(response || "");

    return NextResponse.json({
      success: true,
      plan,
    });
  } catch (error: any) {
    console.error("Error generating plan:", error);
    return NextResponse.json(
      {
        success: false,
        error: error.message || "Failed to generate plan",
      },
      { status: 500 }
    );
  }
}

function parseResponse(response: string) {
  // Split the response into sections
  const workoutMatch = response.match(
    /workout plan[:\s]+([\s\S]*?)(?=diet plan|$)/i
  );
  const dietMatch = response.match(
    /diet plan[:\s]+([\s\S]*?)(?=lifestyle|tips|motivation|$)/i
  );
  const tipsMatch = response.match(
    /(?:lifestyle|tips)[:\s]+([\s\S]*?)(?=motivation|$)/i
  );
  const quoteMatch = response.match(
    /motivat(?:ion|ional)[^:]*[:\s]+["']?([^"'\n]+)["']?/i
  );

  return {
    workoutPlan: workoutMatch
      ? workoutMatch[1].trim()
      : response.substring(0, response.length / 2),
    dietPlan: dietMatch
      ? dietMatch[1].trim()
      : response.substring(response.length / 2),
    lifestyleTips: tipsMatch ? tipsMatch[1].trim() : "",
    motivationQuote: quoteMatch
      ? quoteMatch[1].trim()
      : "Your only limit is you. Push yourself!",
  };
}

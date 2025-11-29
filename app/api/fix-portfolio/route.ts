import { NextResponse } from 'next/server';
import OpenAI from 'openai';

// Initialize OpenAI client pointing to the local server
const client = new OpenAI({
    baseURL: process.env.LOCAL_LLM_BASE_URL || 'http://localhost:1234/v1',
    apiKey: process.env.LOCAL_LLM_API_KEY || 'lm-studio',
    timeout: 30000 // 30 second timeout
});

export async function POST(request: Request) {
    try {
        const { missingComponents, context } = await request.json();

        if (!missingComponents) {
            return NextResponse.json(
                { error: 'Missing components data is required' },
                { status: 400 }
            );
        }

        const response = await client.chat.completions.create({
            model: process.env.LOCAL_LLM_MODEL || "qwen/qwen3-vl-8b",
            messages: [
                {
                    role: "system",
                    content: "You are a Solution Architect and Growth Hacker. Your goal is to provide specific, actionable implementation ideas to fix business gaps in a design."
                },
                {
                    role: "user",
                    content: `<missing_components>
${missingComponents}
</missing_components>

<context>
${context || 'No additional context'}
</context>

<task>
Provide 3 specific, high-impact ideas to implement these missing components.
For each idea, explain "Why it works" in one sentence.
</task>

<output_format>
Return a JSON object with a key "solutions" containing an array of objects, each with "title", "description", and "impact".
Example:
{
  "solutions": [
    {
      "title": "Add a Trust Badge Bar",
      "description": "Place a row of client logos or 'Featured in' badges just below the hero section.",
      "impact": "Increases immediate credibility and reduces bounce rate."
    }
  ]
}
</output_format>

<important>
Return ONLY the JSON object.
</important>`
                }
            ],
            temperature: 0.7,
        });

        const content = response.choices[0].message.content;
        if (!content) {
            throw new Error("No content received from local LLM");
        }

        const cleanText = content.replace(/```json\n?|\n?```/g, "").trim();
        const solutions = JSON.parse(cleanText);

        return NextResponse.json(solutions);

    } catch (error) {
        console.error('Fix It API Error:', error);
        return NextResponse.json(
            { error: 'Failed to generate solutions' },
            { status: 500 }
        );
    }
}

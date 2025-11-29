import OpenAI from 'openai';

// Initialize OpenAI client pointing to the local server
const client = new OpenAI({
    baseURL: process.env.LOCAL_LLM_BASE_URL || 'http://localhost:1234/v1',
    apiKey: process.env.LOCAL_LLM_API_KEY || 'lm-studio',
    timeout: 30000 // 30 second timeout
});

export async function analyzePortfolioWithLocalLLM(fileBuffer: Buffer, mimeType: string) {
    try {
        const base64Image = fileBuffer.toString('base64');
        const dataUrl = `data:${mimeType};base64,${base64Image}`;

        const response = await client.chat.completions.create({
            model: process.env.LOCAL_LLM_MODEL || "qwen/qwen3-vl-8b", // Configurable model
            messages: [
                {
                    role: "system",
                    content: "You are an expert Product Manager and UI/UX Analyst with advanced vision capabilities. You can read text (OCR) and analyze layout hierarchies in design screenshots. Your goal is to deconstruct design portfolios into core Business Components."
                },
                {
                    role: "user",
                    content: [
                        {
                            type: "text",
                            text: `<task>
Analyze this design portfolio image. Use your vision capabilities to read all visible text and interpret the UI elements.
</task>

<critical_instruction>
First, use OCR to read ALL text in the image. Then, analyze the visual hierarchy and layout.
</critical_instruction>

<analysis_requirements>
Based on the text and visuals, provide a deep analysis in these 4 areas:

1. Core Value Proposition: 
   - Read the headline and subheadline text. 
   - What specific problem is this product solving? 
   - What is the "promise" made to the user?

2. Revenue Mechanics: 
   - Look for pricing tables, "Subscribe" buttons, "Book Demo" calls to action, or e-commerce elements.
   - How does this business make money? (SaaS, Marketplace, Ad-supported, One-time purchase?)
   - If not explicit, infer the model based on the industry and design patterns.

3. Target Audience: 
   - Analyze the tone of copy (formal vs. casual), the imagery (corporate vs. lifestyle), and specific keywords.
   - Who is the ideal customer? (Enterprise, SMB, Gen Z, Developers, etc?)

4. Missing Components: 
   - Compare this design against standard high-converting landing pages.
   - What is missing? (e.g., Social Proof/Testimonials, Clear CTA, Pricing transparency, Trust badges, FAQ?)
   - Be specific about what would improve conversion.
</analysis_requirements>

<output_format>
Return ONLY a valid JSON object with the following keys:
{
  "core_value_prop": "...",
  "revenue_mechanics": "...",
  "target_audience_clues": "...",
  "missing_components": "..."
}
</output_format>

<tone>
Educational, encouraging, but analytically sharp.
</tone>

<important>
Return ONLY the JSON object, no markdown formatting.
</important>`
                        },
                        {
                            type: "image_url",
                            image_url: {
                                url: dataUrl,
                            },
                        },
                    ],
                },
            ],
            temperature: 0.7,
        });

        const content = response.choices?.[0]?.message?.content;
        if (!content) {
            throw new Error("No content received from local LLM");
        }

        // Clean up markdown code blocks if present
        const cleanText = content.replace(/```json\n?|\n?```/g, "").trim();

        return JSON.parse(cleanText);
    } catch (error) {
        console.error("Local LLM Error:", error);
        throw new Error("Failed to analyze portfolio with Local LLM.");
    }
}

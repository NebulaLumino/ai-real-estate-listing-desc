import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const { propertyType, bedrooms, bathrooms, sqft, price, location, keyFeatures, targetBuyer } = await req.json();

    const prompt = `You are a professional real estate copywriter. Generate a compelling MLS-style Real Estate Listing Description and Property Pitch for the following property:

**Property Details:**
- Property Type: ${propertyType}
- Bedrooms: ${bedrooms}
- Bathrooms: ${bathrooms}
- Square Footage: ${sqft}
- Price: ${price}
- Location: ${location}
- Key Features: ${keyFeatures}
- Target Buyer: ${targetBuyer || "General market"}

Please provide:

## MLS LISTING DESCRIPTION
Write a professional, engaging 3-4 paragraph MLS listing description. Use the "baked goods" rule — describe the smell of fresh bread (evocative, sensory) not just the flour and yeast (features). Include:
- Hook/opening line that grabs attention
- Property description with key features highlighted
- Neighborhood/location context
- Call to action

## PROPERTY PITCH
Write a concise 60-second verbal pitch that a listing agent would give a prospective buyer. It should be enthusiastic, factual, and persuasive.

## SOCIAL MEDIA CAPTION
Write 2-3 social media posts:
- One for Instagram (with hashtags)
- One for Facebook
- One for X (Twitter)
Keep them punchy and engaging.

## FEATURE HIGHLIGHTS
List the top 5 selling points of this property in a scannable bullet format. Include a brief explanation of why each matters to the buyer.

## TARGET BUYER PROFILE
Describe the ideal buyer for this property and suggest 2-3 ways to market specifically to them.

Be evocative but honest. Use professional real estate terminology.`;

    const apiKey = process.env.OPENAI_API_KEY;
    const response = await fetch("https://api.deepseek.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: "deepseek-chat",
        messages: [{ role: "user", content: prompt }],
        temperature: 0.7,
        max_tokens: 2000,
      }),
    });

    if (!response.ok) {
      const errorData = await response.text();
      console.error("DeepSeek API error:", response.status, errorData);
      return NextResponse.json({ error: "AI generation failed" }, { status: 500 });
    }

    const data = await response.json();
    const content = data.choices?.[0]?.message?.content || "No response generated.";

    return NextResponse.json({ result: content });
  } catch (error) {
    console.error("Route error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

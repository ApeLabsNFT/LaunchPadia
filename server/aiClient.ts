export interface AIGenerationRequest {
  systemPrompt: string;
  userPrompt: string;
}

export interface AIGenerationResult {
  content: string;
  error?: string;
}

export async function generateWithAI({ systemPrompt, userPrompt }: AIGenerationRequest): Promise<AIGenerationResult> {
  const apiKey = process.env.DEEPSEEK_API_KEY;
  const baseUrl = process.env.DEEPSEEK_BASE_URL || "https://api.deepseek.com";

  if (!apiKey) {
    console.error("DEEPSEEK_API_KEY not configured");
    return { content: "", error: "AI service not configured. Please add DEEPSEEK_API_KEY to secrets." };
  }

  try {
    const response = await fetch(`${baseUrl}/v1/chat/completions`, {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "deepseek-chat",
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: userPrompt },
        ],
        temperature: 0.7,
        max_tokens: 2048,
      }),
    });

    if (!response.ok) {
      const errorData = await response.text();
      console.error("DeepSeek API error:", response.status, errorData);
      return { content: "", error: `AI service error: ${response.status}` };
    }

    const data = await response.json();
    
    if (!data.choices?.[0]?.message?.content) {
      console.error("Invalid DeepSeek response:", data);
      return { content: "", error: "Invalid response from AI service" };
    }

    return { content: data.choices[0].message.content };
  } catch (error) {
    console.error("DeepSeek API call failed:", error);
    return { content: "", error: "Failed to connect to AI service" };
  }
}

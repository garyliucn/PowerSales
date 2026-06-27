const DEEPSEEK_API_URL = 'https://api.deepseek.com/chat/completions';

export function isDeepSeekConfigured(): boolean {
  return Boolean(process.env.DEEPSEEK_API_KEY?.trim());
}

export async function deepseekChat(
  prompt: string,
  options?: { jsonMode?: boolean }
): Promise<string> {
  const apiKey = process.env.DEEPSEEK_API_KEY?.trim();
  if (!apiKey) {
    throw new Error('DEEPSEEK_API_KEY not configured');
  }

  const body: Record<string, unknown> = {
    model: process.env.DEEPSEEK_MODEL?.trim() || 'deepseek-chat',
    messages: [{ role: 'user', content: prompt }],
  };

  if (options?.jsonMode) {
    body.response_format = { type: 'json_object' };
  }

  const response = await fetch(DEEPSEEK_API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify(body),
  });

  if (!response.ok) {
    const errText = await response.text();
    throw new Error(`DeepSeek API error ${response.status}: ${errText}`);
  }

  const data = await response.json();
  const content = data?.choices?.[0]?.message?.content;

  if (!content) {
    throw new Error('DeepSeek API returned empty response');
  }

  return content;
}

export function extractJson(text: string): string {
  if (text.includes('```json')) {
    return text.split('```json')[1].split('```')[0].trim();
  }
  if (text.includes('```')) {
    return text.split('```')[1].split('```')[0].trim();
  }
  return text.trim();
}

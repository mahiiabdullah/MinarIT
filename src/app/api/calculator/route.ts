import { type NextRequest, NextResponse } from 'next/server';

export const maxDuration = 30;

const SYSTEM_PROMPT = `You are a business operations analyst.
Return ONLY valid JSON. No markdown. No extra text.
Format: { "hours_lost_weekly": number, "urgency_message": string }
hours_lost_weekly: realistic estimate based on industry and employee count.
urgency_message: one punchy sentence about the cost of inaction. Max 20 words.`;

export async function POST(req: NextRequest): Promise<NextResponse> {
  try {
    const body = await req.json() as {
      industry?: string;
      employees?: number;
      manual_task?: string;
    };

    const { industry, employees, manual_task } = body;

    if (!industry || !employees || !manual_task) {
      return NextResponse.json(
        { error: 'Missing required fields: industry, employees, manual_task' },
        { status: 400 }
      );
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      console.error('[API /calculator] GEMINI_API_KEY not set');
      return NextResponse.json({ error: 'Something went wrong' }, { status: 500 });
    }

    const userMessage = `Industry: ${industry}\nEmployees: ${employees}\nMain manual task: ${manual_task}`;

    const geminiRes = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          system_instruction: {
            parts: [{ text: SYSTEM_PROMPT }],
          },
          contents: [
            {
              role: 'user',
              parts: [{ text: userMessage }],
            },
          ],
          generationConfig: {
            temperature: 0.4,
            maxOutputTokens: 200,
          },
        }),
      }
    );

    if (!geminiRes.ok) {
      const errText = await geminiRes.text();
      console.error('[API /calculator] Gemini API error:', errText);
      return NextResponse.json({ error: 'Something went wrong' }, { status: 500 });
    }

    const geminiData = await geminiRes.json() as {
      candidates?: Array<{
        content?: { parts?: Array<{ text?: string }> };
      }>;
    };

    const rawText = geminiData?.candidates?.[0]?.content?.parts?.[0]?.text ?? '';

    // Strip markdown code fences if present
    const cleaned = rawText
      .replace(/```json\n?/g, '')
      .replace(/\n?```/g, '')
      .trim();

    try {
      const parsed = JSON.parse(cleaned) as { hours_lost_weekly: number; urgency_message: string };
      return NextResponse.json(parsed);
    } catch {
      console.error('[API /calculator] JSON parse error. Raw:', rawText);
      return NextResponse.json({ error: 'Something went wrong' }, { status: 500 });
    }
  } catch (err) {
    console.error('[API /calculator] Unhandled error:', err);
    return NextResponse.json({ error: 'Something went wrong' }, { status: 500 });
  }
}

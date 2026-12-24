import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const { message } = await request.json();

    if (!message || typeof message !== "string") {
      return NextResponse.json(
        { error: "پیام معتبر نیست." },
        { status: 400 }
      );
    }

    if (!process.env.OPENAI_API_KEY) {
      return NextResponse.json({
        reply:
          "سلام! من مشاور تحصیلی DORMA هستم. برای فعال شدن مشاوره هوشمند، اتصال هوش مصنوعی باید تکمیل شود.",
      });
    }

    const response = await fetch(
      "https://api.openai.com/v1/chat/completions",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
        },
        body: JSON.stringify({
          model: "gpt-4o-mini",
          messages: [
            {
              role: "system",
              content:
                "تو مشاور تحصیلی فارسی زبان DORMA هستی. با لحنی محترمانه، دقیق و انگیزه‌بخش به دانش‌آموزان کمک کن برنامه‌ریزی و مطالعه بهتری داشته باشند.",
            },
            { role: "user", content: message },
          ],
        }),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      return NextResponse.json(
        { error: "ارتباط با مشاور هوشمند برقرار نشد." },
        { status: 502 }
      );
    }

    return NextResponse.json({
      reply: data.choices?.[0]?.message?.content ?? "پاسخی دریافت نشد.",
    });
  } catch {
    return NextResponse.json(
      { error: "خطایی رخ داد." },
      { status: 500 }
    );
  }
}

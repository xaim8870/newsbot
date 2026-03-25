import { NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  let userQuery = searchParams.get("q") || "latest news";

  // =============================
  // 🧠 CLEAN QUERY
  // =============================
  let query = userQuery.toLowerCase();

  query = query.replace(
    /\b(what|whats|is|the|latest|news|about|on|tell|me|give|show)\b/g,
    ""
  );

  query = query.replace(/[-]/g, " ");
  query = query.replace(/\s+/g, " ").trim();

  if (!query) query = "world";

  try {
    // =============================
    // 🔑 FETCH NEWS
    // =============================
    const newsRes = await fetch(
      `https://gnews.io/api/v4/search?q=${encodeURIComponent(
        query
      )}&lang=en&max=5&apikey=${process.env.GNEWS_API_KEY}`
    );

    const newsData = await newsRes.json();
    const articles = newsData.articles || [];

    // fallback if no news
    if (articles.length === 0) {
      return NextResponse.json({
        answer: "⚠️ No specific news found. Showing general headlines.",
        articles: [],
      });
    }

    // =============================
    // 🤖 GEMINI SETUP
    // =============================
    const genAI = new GoogleGenerativeAI(
      process.env.GEMINI_API_KEY!
    );

    const model = genAI.getGenerativeModel({
      model: "gemini-1.5-flash",
    });

    // =============================
    // 🧠 PROMPT
    // =============================
    const prompt = `
        You are a professional news analyst AI.

        User question:
        "${userQuery}"

        Here are recent news articles:
        ${articles.map((a: any) => `
        Title: ${a.title}
        Description: ${a.description || "No description"}
        Source: ${a.source?.name || ""}
        `).join("\n\n")}

        Instructions:
        - Answer the user's question directly
        - Summarize the situation clearly
        - Explain background if needed
        - Keep it structured and readable
        - Use bullet points if helpful
        - Max 120 words
        `;
    // =============================
    // 🔥 GEMINI CALL (SAFE)
    // =============================
    let answer = "";

    try {
      const result = await model.generateContent(prompt);
      const response = await result.response;
      answer = response.text();
    } catch (err) {
      console.error("Gemini failed:", err);

      // fallback to headlines
      answer = articles
        .map((a: any, i: number) => `${i + 1}. ${a.title}`)
        .join("\n");
    }

    return NextResponse.json({
      answer,
      articles,
    });

  } catch (error) {
    console.error("Server Error:", error);

    return NextResponse.json({
      answer: "⚠️ Server error. Please try again.",
      articles: [],
    });
  }
}
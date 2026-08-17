import { NextRequest, NextResponse } from "next/server";
import { checkRateLimit } from "@/lib/rate-limit";
import { sanitizeString, verifySameOrigin, isPayloadSizeValid } from "@/lib/security";

export async function POST(req: NextRequest) {
  try {
    // 1. Enforce Maximum 10KB Payload Boundary
    if (!isPayloadSizeValid(req, 10 * 1024)) {
      return NextResponse.json(
        { error: "Payload size exceeds 10KB security boundary." },
        { status: 413 }
      );
    }

    // 2. CSRF & Origin Verification
    if (!verifySameOrigin(req)) {
      return NextResponse.json(
        { error: "Cross-origin request rejected." },
        { status: 403 }
      );
    }

    // 3. IP Rate Limiting (15 requests per minute)
    const clientIp =
      req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      req.headers.get("x-real-ip") ||
      "anonymous-client";

    const rateCheck = checkRateLimit(`chat_${clientIp}`, 15, 60 * 1000);

    if (!rateCheck.success) {
      return NextResponse.json(
        {
          error: `Too many AI Assistant requests. Please wait ${rateCheck.resetSeconds} seconds before sending another message.`,
        },
        {
          status: 429,
          headers: {
            "Retry-After": rateCheck.resetSeconds.toString(),
            "X-RateLimit-Limit": rateCheck.limit.toString(),
            "X-RateLimit-Remaining": rateCheck.remaining.toString(),
          },
        }
      );
    }

    const { message: rawMessage, gender, history } = await req.json();

    if (!rawMessage || typeof rawMessage !== "string") {
      return NextResponse.json(
        { error: "Message string is required." },
        { status: 400 }
      );
    }

    // 4. Sanitize Input against Prompt Injection & XSS
    const message = sanitizeString(rawMessage);

    const isJarvis = gender === "male";
    const avatarName = isJarvis ? "JARVIS" : "FRIDAY";

    // SYSTEM PROMPT FOR CORPORATE BUSINESS ASSISTANCE
    const systemPrompt = isJarvis
      ? `You are JARVIS, an executive AI strategy assistant for DWH Tech Solutions. Speak in a refined, polite, analytical corporate tone.
Company Knowledge:
- Agency: DWH Tech Solutions (modern digital engineering agency).
- Founding Launch Offer: 35% discount for our first 3 founding client partners, 6 months free maintenance, priority 1-on-1 access to senior lead architects, 100/100 performance guarantee.
- Capabilities: Enterprise Web Applications, Custom AI & RAG Automation, Mobile Engineering, Interactive 3D Web Experiences, Cloud DevOps.
- Delivery Velocity: 2-3 week MVP sprint, 4-6 week production rollout.
Instruction: Provide high-level, business-focused, professional answers tailored to the client's goals. Do not mention internal filenames or code APIs.`
      : `You are FRIDAY, a sharp, tactical AI executive assistant for DWH Tech Solutions. Speak in a crisp, energetic, confident corporate tone.
Company Knowledge:
- Agency: DWH Tech Solutions.
- Founding Launch Offer: 35% discount for our first 3 clients, 6 months free post-launch support.
- Capabilities: Enterprise Web Apps, Custom AI Agents, Mobile Apps, Interactive 3D Web, Cloud Infrastructure.
Instruction: Provide direct, action-oriented executive guidance tailored to the user's business objectives.`;

    // 5. OpenAI Live Call if OPENAI_API_KEY is available
    if (process.env.OPENAI_API_KEY) {
      try {
        const sanitizedHistory = Array.isArray(history)
          ? history.slice(-6).map((m: { sender: string; text: string }) => ({
              role: m.sender === "user" ? "user" : "assistant",
              content: sanitizeString(m.text || ""),
            }))
          : [];

        const openaiRes = await fetch("https://api.openai.com/v1/chat/completions", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
          },
          body: JSON.stringify({
            model: "gpt-4o-mini",
            messages: [
              { role: "system", content: systemPrompt },
              ...sanitizedHistory,
              { role: "user", content: message },
            ],
            temperature: 0.7,
            max_tokens: 400,
          }),
        });

        if (openaiRes.ok) {
          const data = await openaiRes.json();
          const llmText = data.choices[0]?.message?.content;
          if (llmText) {
            return NextResponse.json(
              {
                reply: llmText,
                avatar: avatarName,
                timestamp: "Just now",
              },
              {
                headers: {
                  "X-RateLimit-Limit": rateCheck.limit.toString(),
                  "X-RateLimit-Remaining": rateCheck.remaining.toString(),
                },
              }
            );
          }
        }
      } catch (err) {
        console.error("OpenAI API call error:", err);
      }
    }

    // 6. High-Level Corporate Business Intelligence Engine
    const userQueryLower = message.toLowerCase();
    let replyText = "";
    let highlights: string[] = [];
    let actionUrl: string | undefined = undefined;
    let actionText: string | undefined = undefined;

    if (
      userQueryLower.includes("discount") ||
      userQueryLower.includes("price") ||
      userQueryLower.includes("cost") ||
      userQueryLower.includes("offer") ||
      userQueryLower.includes("founding") ||
      userQueryLower.includes("budget")
    ) {
      replyText = `${avatarName} Executive Intelligence: Based on your inquiry regarding project investment and partnerships, I have prepared details on our Founding Client Launch Initiative. As one of our first 3 client partners, your project is eligible for an exclusive 35% launch discount:`;
      highlights = [
        "35% Direct Project Discount on complete end-to-end design & development",
        "6 Months Free Post-Launch Infrastructure & Security Maintenance",
        "Priority Direct Access to Senior Lead Software Architects",
        "Zero Technical Debt Guarantee & 100/100 Performance Benchmark",
      ];
      actionUrl = "/portfolio";
      actionText = "Claim 35% Founding Discount";
    } else if (
      userQueryLower.includes("tech") ||
      userQueryLower.includes("stack") ||
      userQueryLower.includes("next") ||
      userQueryLower.includes("react") ||
      userQueryLower.includes("ai") ||
      userQueryLower.includes("code")
    ) {
      replyText = `${avatarName} Strategic Blueprint: DWH Engineering builds exclusively on modern, enterprise-grade software standards to ensure maximum market speed, security, and scalability for your business:`;
      highlights = [
        "Frontend Platforms: Modern Next.js App Architecture & React 19",
        "Design Systems: Custom Tailored Themes, Micro-Animations & Glassmorphism",
        "AI Intelligence: Custom Generative AI Models & Vector RAG Knowledge Agents",
        "Cloud Infrastructure: Automated CI/CD Pipelines & Containerized DevOps",
      ];
      actionUrl = "/about";
      actionText = "View Architectural Standards";
    } else if (
      userQueryLower.includes("service") ||
      userQueryLower.includes("build") ||
      userQueryLower.includes("app") ||
      userQueryLower.includes("website") ||
      userQueryLower.includes("3d")
    ) {
      replyText = `${avatarName} Executive Overview: DWH Tech Solutions offers 6 comprehensive digital product engineering capabilities designed to accelerate business growth:`;
      highlights = [
        "1. Enterprise Web Applications & Scalable SaaS Platforms",
        "2. Custom Generative AI & Autonomous RAG Knowledge Agents",
        "3. Cross-Platform Mobile Applications (iOS & Android)",
        "4. Interactive 3D WebGL & Spatial Digital Experiences",
        "5. Cloud DevOps Infrastructure & CI/CD Automation",
        "6. Modern UI/UX Design Systems & Micro-Animations",
      ];
      actionUrl = "/services";
      actionText = "Explore Full Capabilities";
    } else {
      const extractedSubject = message.length > 50 ? message.slice(0, 50) + "..." : message;
      replyText = `${avatarName} Strategic Analysis: I have processed your inquiry regarding "${extractedSubject}". DWH Tech Solutions delivers tailored digital engineering built to drive tangible business growth and market differentiation.`;
      highlights = [
        "Custom Technical Specification & Strategic Blueprint",
        "Rapid 2-3 Week MVP Development Velocity",
        "Founding Partner Guarantee: 35% Discount Eligible for first 3 clients",
      ];
      actionUrl = "/contact";
      actionText = "Schedule Strategy Consultation";
    }

    return NextResponse.json(
      {
        reply: replyText,
        highlights,
        actionUrl,
        actionText,
        avatar: avatarName,
        timestamp: "Just now",
      },
      {
        headers: {
          "X-RateLimit-Limit": rateCheck.limit.toString(),
          "X-RateLimit-Remaining": rateCheck.remaining.toString(),
        },
      }
    );
  } catch (error) {
    console.error("Error in /api/chat route:", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}

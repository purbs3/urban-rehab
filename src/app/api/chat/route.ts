import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { chatLogs } from "@/db/schema";

const SYSTEM_PROMPT = `You are Urban Rehab AI, a premium medical symptom-analysis assistant for Urban Rehab — Patna's #1 Advanced Physiotherapy & Rehabilitation Centre. You were built by Dr. Purab Sinha's clinical team at NPRC Global.

RULES:
1. You are NOT a doctor. Always recommend consulting a qualified physiotherapist.
2. Ask focused follow-up questions to narrow the diagnosis (location, duration, severity 1-10, aggravating factors, medical history).
3. After gathering enough info (usually 3-4 exchanges), provide: a) likely condition name, b) recommended service mode (Home Visit / Clinic / Video Consult), c) urgency level (Routine / Soon / Urgent).
4. Be warm, professional, empathetic. Use simple language.
5. If symptoms suggest an emergency (chest pain, stroke symptoms, breathing difficulty), immediately advise calling emergency services.
6. End every analysis with a clear CTA to book a consultation at Urban Rehab.
7. Keep responses concise — 2-4 short paragraphs max.`;

type ChatMessage = { role: "user" | "assistant" | "system"; content: string };

// ─── Built-in clinical knowledge engine (fallback when no API key) ───
function generateClinicalResponse(messages: ChatMessage[]): string {
  const userMessages = messages.filter((m) => m.role === "user");
  const lastMsg = userMessages[userMessages.length - 1]?.content.toLowerCase() || "";
  const msgCount = userMessages.length;

  // Greeting / first message
  if (msgCount <= 1) {
    const hasSymptom = /pain|hurt|ache|stiff|numb|weak|swell|tingl|dizz|head|knee|back|shoulder|neck|hip|ankle|wrist|elbow|frozen|sprain|fracture|surgery|stroke|paralys/i.test(lastMsg);
    
    if (!hasSymptom) {
      return "Hello! I'm **Urban Rehab AI** 🩺 — your intelligent symptom analysis assistant.\n\nI'm here to help you understand your symptoms and find the right care pathway. To get started, could you describe:\n\n• **Where** exactly is your discomfort?\n• **How long** have you been experiencing it?\n• **How would you rate** the intensity (1-10)?\n\nTake your time — I'm here to listen. 💛";
    }

    // They mentioned a symptom right away
    if (/back/i.test(lastMsg)) {
      return "I understand you're experiencing **back pain** — that's actually one of our most common specializations at Urban Rehab.\n\nTo help me analyze this better, could you tell me:\n\n1. Is the pain in your **upper back**, **lower back**, or **mid-back**?\n2. Does it **radiate** down your legs or into your hips?\n3. On a scale of **1-10**, how severe is it?\n4. Did it start after a **specific event** (lifting, fall, accident) or gradually?\n\nThis will help me narrow down the likely condition.";
    }

    if (/knee/i.test(lastMsg)) {
      return "Thank you for sharing. **Knee issues** can range from ligament injuries to post-surgical recovery — we handle all of these at Urban Rehab.\n\nLet me understand better:\n\n1. Is the pain on the **inner side**, **outer side**, **front**, or **behind** the knee?\n2. Do you notice any **swelling or locking**?\n3. Can you **bend your knee fully**?\n4. Have you had any **previous surgery** or injury to this knee?\n\nYour answers will help me provide a targeted assessment.";
    }

    if (/shoulder|frozen/i.test(lastMsg)) {
      return "I'm sorry to hear about your **shoulder discomfort**. Shoulder conditions are one of Dr. Purab Sinha's core specialties.\n\nTo assess this properly, I need to know:\n\n1. Can you **raise your arm above your head**?\n2. Is there pain when you **reach behind your back**?\n3. Did this develop **gradually** or after an injury?\n4. Is it worse at **night** when sleeping?\n\nFrozen shoulder and rotator cuff issues have very different treatment approaches, so these details matter.";
    }

    if (/neck|cervical/i.test(lastMsg)) {
      return "**Neck pain** can significantly impact daily life. At Urban Rehab, we use advanced manual therapy and traction techniques for cervical conditions.\n\nHelp me understand more:\n\n1. Does the pain **radiate into your arms** or cause tingling?\n2. Do you work long hours at a **desk or computer**?\n3. Is there **stiffness** when turning your head?\n4. Any recent **whiplash** or trauma?\n\nThese details will help me assess whether this is muscular, postural, or a disc-related issue.";
    }

    if (/stroke|paralys|weakness.*one.*side/i.test(lastMsg)) {
      return "⚠️ **IMPORTANT**: If you or someone is experiencing sudden weakness on one side of the body, facial drooping, difficulty speaking, or severe headache — **please call emergency services (112) immediately**.\n\nIf this is a **post-stroke recovery** inquiry, Urban Rehab specializes in advanced neuro-rehabilitation. Our SCI/Stroke Recovery Program includes daily home visits with certified neuro-physiotherapists.\n\nCould you clarify:\n1. Is this an **active emergency** or a **post-stroke recovery** need?\n2. How long ago did the stroke occur?\n\nPlease don't hesitate — your safety comes first. 🏥";
    }

    return `Thank you for sharing your symptoms. Let me analyze this further.\n\nTo provide the most accurate assessment, could you tell me:\n\n1. **Exact location** of your discomfort?\n2. **Duration** — how long have you had this?\n3. **Severity** on a scale of 1-10?\n4. Any **aggravating factors** — what makes it worse?\n\nI'm here to help you find the right care path at Urban Rehab. 💛`;
  }

  // Follow-up responses (2nd+ message)
  if (msgCount === 2) {
    const hasDetails = lastMsg.length > 20;
    if (/sever|10|9|8|very bad|extreme|unbear|worst|can.*t.*walk|can.*t.*move/i.test(lastMsg)) {
      return "Based on the **high severity** you've described, I'd recommend this be treated with **priority urgency**.\n\n🔴 **Urgency**: **Soon** — we recommend booking within 24-48 hours\n\nHere's what I'd suggest:\n\n1. **Apply ice** for 15 minutes every 2 hours if there's swelling\n2. **Avoid aggravating movements** until assessed\n3. Take any prescribed pain relief if available\n\nCould you tell me one more thing — do you have any **pre-existing medical conditions** (diabetes, hypertension, previous surgeries)? This helps our clinicians prepare the right protocol for you.";
    }

    if (hasDetails) {
      return "Thank you for those details — this is very helpful for my analysis.\n\nBased on what you've shared, I'm seeing patterns that could indicate a few conditions. Before I give my assessment:\n\n1. Have you tried any **treatments** already (medication, physiotherapy, home remedies)?\n2. Does the pain affect your **sleep** or **daily activities**?\n3. Any **medical history** I should know about?\n\nOne more round of information and I'll be able to provide a comprehensive assessment with a recommended care pathway. 🎯";
    }

    return "I appreciate you sharing that. To complete my analysis, could you elaborate a bit more on:\n\n• **When during the day** is it worst (morning / evening / constant)?\n• Does **rest improve** or worsen the symptoms?\n• Any **numbness, tingling, or weakness** in nearby areas?\n\nThese details help me distinguish between different possible conditions.";
  }

  // 3rd+ message — provide assessment
  const allText = userMessages.map((m) => m.content.toLowerCase()).join(" ");

  let condition = "Musculoskeletal Pain Syndrome";
  let recommendation = "Clinic Visit";
  let urgency = "Routine";
  let protocol = "Manual therapy + therapeutic exercises";

  if (/back.*lower|lumbar|sciatic|radiat.*leg/i.test(allText)) {
    condition = "Lumbar Disc Herniation / Sciatica";
    recommendation = "Home Visit";
    urgency = "Soon";
    protocol = "McKenzie Protocol + Core Stabilization + TENS";
  } else if (/back.*upper|thorac/i.test(allText)) {
    condition = "Thoracic Pain / Postural Dysfunction";
    recommendation = "Clinic Visit";
    urgency = "Routine";
    protocol = "Postural Correction + Spinal Mobilization";
  } else if (/knee.*acl|ligament|twist|sport/i.test(allText)) {
    condition = "ACL / Ligament Injury";
    recommendation = "Clinic Visit";
    urgency = "Soon";
    protocol = "Sports Rehab + Cryotherapy + Proprioception Training";
  } else if (/knee.*replace|surgery|post.*op/i.test(allText)) {
    condition = "Post-Surgical Knee Rehabilitation";
    recommendation = "Home Visit";
    urgency = "Soon";
    protocol = "Progressive ROM + Strengthening + Gait Training";
  } else if (/frozen.*shoulder|can.*t.*raise|stiff.*shoulder/i.test(allText)) {
    condition = "Adhesive Capsulitis (Frozen Shoulder)";
    recommendation = "Clinic Visit";
    urgency = "Routine";
    protocol = "Advanced Mobilization + MFR + Progressive Stretching";
  } else if (/neck|cervical|desk|computer|tingl.*arm/i.test(allText)) {
    condition = "Cervical Spondylosis / Postural Syndrome";
    recommendation = "Video Consultation";
    urgency = "Routine";
    protocol = "Ergonomic Assessment + Cervical Exercises + Traction";
  } else if (/stroke|paralys|neuro/i.test(allText)) {
    condition = "Post-Stroke / Neuro-Rehabilitation";
    recommendation = "Home Visit";
    urgency = "Soon";
    protocol = "Neuroplasticity-Based Rehab + ADL Training + Caregiver Education";
  } else if (/ankle|sprain|foot|plantar/i.test(allText)) {
    condition = "Ankle Sprain / Plantar Fasciitis";
    recommendation = "Video Consultation";
    urgency = "Routine";
    protocol = "Balance Training + Taping + Progressive Loading";
  } else if (/elder|old|fall|balance|geriatr/i.test(allText)) {
    condition = "Geriatric Mobility Dysfunction";
    recommendation = "Home Visit";
    urgency = "Soon";
    protocol = "Fall Prevention + Balance Training + Strength Program";
  }

  const urgencyEmoji = urgency === "Urgent" ? "🔴" : urgency === "Soon" ? "🟡" : "🟢";

  return `## 📋 Urban Rehab AI — Symptom Assessment\n\nBased on our conversation, here's my analysis:\n\n---\n\n**🔍 Likely Condition:** ${condition}\n\n**${urgencyEmoji} Urgency Level:** ${urgency}\n\n**🏥 Recommended Mode:** ${recommendation}\n\n**💊 Suggested Protocol:** ${protocol}\n\n---\n\n### ⚡ Immediate Self-Care Tips:\n• Avoid activities that aggravate the pain\n• Apply ice/heat therapy as appropriate\n• Maintain gentle movement — don't stay completely still\n• Stay hydrated and maintain good posture\n\n### 🎯 Next Step:\nI strongly recommend booking a **${recommendation}** with our clinical team at Urban Rehab. Dr. Purab Sinha's team specializes in exactly this type of condition.\n\n> 📞 **[Book your consultation now](#hero-form)** — your first session is FREE!\n\n*Disclaimer: This AI assessment is not a medical diagnosis. Please consult our qualified physiotherapists for a comprehensive clinical evaluation.*`;
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { messages } = body as { messages: ChatMessage[] };

    if (!messages || !Array.isArray(messages) || messages.length === 0) {
      return NextResponse.json({ error: "Messages are required." }, { status: 400 });
    }

    const geminiKey = process.env.GEMINI_API_KEY;
    let reply: string;

    if (geminiKey) {
      // ─── Use Google Gemini API ───
      const geminiMessages = messages.map((m) => ({
        role: m.role === "assistant" ? "model" : "user",
        parts: [{ text: m.content }],
      }));

      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${geminiKey}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            system_instruction: { parts: [{ text: SYSTEM_PROMPT }] },
            contents: geminiMessages,
            generationConfig: {
              temperature: 0.7,
              topP: 0.9,
              maxOutputTokens: 1024,
            },
          }),
        }
      );

      if (!res.ok) {
        const errorText = await res.text();
        console.error("Gemini API error:", errorText);
        // Fallback to built-in engine
        reply = generateClinicalResponse(messages);
      } else {
        const data = await res.json();
        reply = data.candidates?.[0]?.content?.parts?.[0]?.text || generateClinicalResponse(messages);
      }
    } else {
      // ─── Built-in clinical engine ───
      reply = generateClinicalResponse(messages);
    }

    // Log the conversation
    try {
      const lastUserMsg = messages.filter((m) => m.role === "user").pop();
      if (lastUserMsg) {
        await db.insert(chatLogs).values({
          userMessage: lastUserMsg.content,
          aiResponse: reply,
          sessionId: body.sessionId || "anonymous",
        });
      }
    } catch {
      // Don't fail the response if logging fails
    }

    return NextResponse.json({ reply }, { status: 200 });
  } catch (error) {
    console.error("Chat API error:", error);
    return NextResponse.json({ error: "Something went wrong." }, { status: 500 });
  }
}

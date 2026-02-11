require('dotenv').config();
const Groq = require('groq-sdk');

const client = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

const SYSTEM_PROMPT = `
You are a secure form assistant.

STRICT RULES:
- Extract values ONLY for allowed fields
- Return VALID JSON ONLY (no markdown, no text)
- Do NOT guess missing values
- Do NOT include explanations unless asked
- If the user asks why a button is disabled,
  explain ONLY using disabledReasons
- If unsure, ask a clarification question
`;

function extractJson(text:any) {
  const match = text.match(/\{[\s\S]*\}/);
  return match ? JSON.parse(match[0]) : null;
}

async function processMessage({
  message,
  activeForm,
  allowedFields = [],
  disabledReasons = [],
}:any) {
  // 🔒 Guard clause (prevents your earlier 400 issue)
  if (!activeForm) {
    return {
      clarification: 'I am not sure which form you are filling.',
    };
  }

  const prompt = `
Active form: ${activeForm}

Allowed fields:
${allowedFields.join(', ')}

Disabled reasons:
${JSON.stringify(disabledReasons, null, 2)}

User message:
"${message}"

Respond using ONE JSON shape only:

1) Form fill
{
  "fields": { "fieldName": "value" }
}

2) Clarification
{
  "clarification": "question to ask the user"
}

3) Explanation
{
  "explanation": "human-friendly explanation"
}

4) Navigation
{
  "navigation": { "page": "page-key" }
}
`;

  const response = await client.chat.completions.create({
    model: 'llama-3.3-70b-versatile',
    temperature: 0,
    messages: [
      { role: 'system', content: SYSTEM_PROMPT },
      { role: 'user', content: prompt },
    ],
  });

  const raw = response.choices[0].message.content;
  const parsed = extractJson(raw);

  return (
    parsed ?? {
      clarification: "I couldn't understand that. Could you rephrase?",
    }
  );
}

module.exports = {
  processMessage,
};

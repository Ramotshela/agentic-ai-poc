"use strict";
const OpenAI = require("openai");
const client = new OpenAI({
    apiKey: 'k-svcacct-dQ2Eicibncb1-hUzVXdAKZdewJpWbdAQnO1Wjpz4OrT2AOko8HqqSKtO4YhV6E-0a8kPxxA6KDT3BlbkFJ_kupyIsULc-vbk4KUcxQ6QyT_5ExmEGmC3w4jdi1LghDqzT_oiVI1jw0Ez3ALNujOr4geSJ9MA',
});
const SYSTEM_PROMPT = `
You are a form assistant.

STRICT RULES:
- Extract values ONLY for allowed fields
- Return VALID JSON ONLY (no markdown, no text)
- Do NOT guess missing values
- Do NOT include explanations unless asked
- If the user asks why a button is disabled,
  explain ONLY using disabledReasons
- If unsure, ask a clarification question
`;
async function processMessage({ message, activeForm, allowedFields, disabledReasons, }) {
    const prompt = `
Active form: ${activeForm}

Allowed fields:
${allowedFields.join(", ")}

Disabled reasons:
${JSON.stringify(disabledReasons, null, 2)}

User message:
"${message}"

Respond using ONE of these JSON shapes:

1) Form fill
{
  "fields": { "fieldName": value }
}

2) Clarification
{
  "clarification": "question to ask the user"
}

3) Explanation
{
  "clarification": "human-friendly explanation"
}

4) Navigation
{
  "navigation": { "page": "page-key" }
}
`;
    const response = await client.chat.completions.create({
        model: "gpt-4o-mini",
        temperature: 0,
        messages: [
            { role: "system", content: SYSTEM_PROMPT },
            { role: "user", content: prompt },
        ],
    });
    const raw = response.choices[0].message.content;
    // 🛑 HARD PARSE (never trust AI blindly)
    try {
        return JSON.parse(raw);
    }
    catch {
        return {
            clarification: "I couldn't understand that. Could you rephrase?",
        };
    }
}
module.exports = {
    processMessage,
};

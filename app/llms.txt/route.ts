import { SITE_URL, SITE_NAME, CONTACT_EMAIL } from "@/lib/seo";

export const runtime = "edge";

export function GET() {
  const body = `# ${SITE_NAME}

> ${SITE_NAME} builds AI systems for small businesses — a done-with-you sprint that ships one high-impact AI workflow, chatbot, or automation in seven days — and runs a $250/week clinic growth plan for new patients.

## 7-day AI Sprint (${SITE_URL}/)

A done-with-you sprint where Diacre personally builds one high-impact AI workflow, chatbot, or automation for your business — in seven days flat. $5,000 flat fee, 7-day delivery.

## Clinic Growth Plan (${SITE_URL}/clinic)

Ads that bring new patients to your clinic, and every call, click, and message answered and booked. Done for you. Cancel anytime. No contracts. $250 a week.

## Contact
email: ${CONTACT_EMAIL}
`;
  return new Response(body, {
    headers: { "content-type": "text/plain; charset=utf-8" },
  });
}
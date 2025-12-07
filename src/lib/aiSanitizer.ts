const EMAIL_RE = /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi;
const PHONE_RE = /\+?\d[\d\s().-]{8,}\d/g;

export function redactPII(text: string): string {
  return text.replace(EMAIL_RE, "[REDACTED_EMAIL]").replace(PHONE_RE, "[REDACTED_PHONE]");
}

export function truncate(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return `${text.slice(0, maxLength)}…`;
}

export function sanitizeQuestion(question: string): string {
  return truncate(redactPII(question.trim()), 500);
}

export function sanitizeContext(context: string): string {
  return truncate(redactPII(context.trim()), 2000);
}

export function buildPrompt(question: string, context?: string): string {
  if (!context) return question.trim();
  return `${question}\n\nContext menu UMKM:\n${context}`.trim();
}

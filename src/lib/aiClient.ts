export type Provider = "claude" | "gemini" | "kolosal";

export type QueryParams = {
  question: string;
  provider: Provider;
  context?: string;
};

type ProviderConfig = {
  baseUrl: string;
  style: "legacy" | "openai";
  apiKeyEnv?: string;
  model?: string;
};

function truncateString(value: string, max = 200): string {
  if (!value) return "";
  return value.length <= max ? value : `${value.slice(0, max)}…`;
}

function getProviderMap(): Record<Provider, ProviderConfig> {
  return {
    claude: {
      baseUrl: process.env.PROVIDER_BASEURL_CLAUDE || "https://zelapioffciall.koyeb.app/ai/claude",
      style: "legacy",
    },
    gemini: {
      baseUrl: process.env.PROVIDER_BASEURL_GEMINI || "https://zelapioffciall.koyeb.app/ai/gemini",
      style: "legacy",
    },
    kolosal: {
      baseUrl: process.env.PROVIDER_BASEURL_KOLOSAL || "https://api.kolosal.ai/v1/chat/completions",
      style: "openai",
      apiKeyEnv: "KOLOSAL_API_KEY",
      model: process.env.KOLOSAL_MODEL || "Llama 4 Maverick",
    },
  };
}

function ensureServerOnly() {
  if (typeof window !== "undefined") {
    throw new Error("queryAssistant is server-only; call /api/chat from the client.");
  }
}

export async function queryAssistant({ question, provider, context = "" }: QueryParams) {
  ensureServerOnly();

  const providerMap = getProviderMap();
  const config = providerMap[provider];

  if (!config?.baseUrl) {
    throw new Error(`Provider base URL missing for ${provider}`);
  }

  const enriched = `${question}\n\nContext menu UMKM:\n${context}`.trim();

  let data: any;

  if (config.style === "openai") {
    const apiKey = config.apiKeyEnv ? process.env[config.apiKeyEnv] : undefined;

    if (!apiKey) {
      throw new Error(`API key untuk ${provider} belum diset (env ${config.apiKeyEnv}).`);
    }

    const res = await fetch(config.baseUrl, {
      method: "POST",
      cache: "no-store",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: config.model,
        messages: [{ role: "user", content: enriched }],
      }),
    });

    if (!res.ok) {
      const bodyText = truncateString(await res.text().catch(() => ""));
      const reason = res.status === 401 ? "API key salah / belum diset" : `status ${res.status}`;
      throw new Error(`Provider ${provider} error: ${reason}${bodyText ? `; body: ${bodyText}` : ""}`);
    }

    data = await res.json().catch(() => ({ message: "Maaf, tidak ada respon." }));
  } else {
    // Prefer POST body; fallback to GET if provider rejects POST (legacy compatibility)
    let res = await fetch(config.baseUrl, {
      method: "POST",
      cache: "no-store",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ text: enriched }),
    }).catch(() => undefined);

    if (!res || !res.ok) {
      const url = `${config.baseUrl}${config.baseUrl.includes("?") ? "&" : "?"}text=${encodeURIComponent(enriched)}`;
      res = await fetch(url, { cache: "no-store" });
    }

    if (!res.ok) {
      const bodyText = truncateString(await res.text().catch(() => ""));
      const reason = res.status === 404 ? "Provider endpoint tidak ditemukan" : `status ${res.status}`;
      throw new Error(`Provider ${provider} error: ${reason}${bodyText ? `; body: ${bodyText}` : ""}`);
    }

    data = await res.json().catch(() => ({ message: "Maaf, tidak ada respon." }));
  }

  const pick = () => {
    // If upstream returned a string, attempt to parse JSON string first (some providers wrap JSON)
    if (typeof data === "string") {
      try {
        const parsed = JSON.parse(data);
        if (typeof parsed === "string") return parsed;
        if (parsed?.response) return parsed.response;
        if (parsed?.message) return parsed.message;
        if (parsed?.output) return parsed.output;
        if (parsed?.result) return parsed.result;
      } catch (e) {
        // not JSON, fallthrough to return raw string
      }
      return data;
    }

    // Direct object keys commonly used by various providers
    if (data?.response) return data.response;
    if (data?.message) return data.message;
    if (data?.output) return data.output;
    if (data?.result) return data.result;
    // common OpenAI-style
    if (Array.isArray((data as any)?.choices) && (data as any).choices[0]?.message?.content) {
      return (data as any).choices[0].message.content;
    }
    // common Gemini-style
    const cand = (data as any)?.candidates?.[0];
    const parts = cand?.content?.parts;
    if (Array.isArray(parts) && parts[0]?.text) return parts[0].text;
    if (cand?.content?.parts && typeof cand.content.parts === "string") return cand.content.parts;
    return undefined;
  };

  const message = pick();

  if (!message) {
    throw new Error(`Provider ${provider} returned empty message`);
  }

  if (typeof message === "string") {
    return message;
  }

  // Fallback: stringify object responses to avoid "[object Object]"
  return JSON.stringify(message);
}

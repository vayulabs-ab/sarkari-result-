import "server-only";

export type ContactType = "whatsapp" | "sms" | "telegram";

export function generateOtpCode(): string {
  return String(Math.floor(100000 + Math.random() * 900000));
}

export const OTP_TTL_MINUTES = 5;

/**
 * Sends an OTP code via the given channel. Each provider is abstracted
 * behind its own function so the provider can be swapped later without
 * touching call sites (per section 9 of the build instructions).
 *
 * Abhi's provider choices are TBD — these are thin fetch wrappers gated on
 * their respective env vars. In development (no key set), the code is
 * logged instead of sent so the OTP flow can be tested end-to-end.
 */
export async function sendOtp(contactType: ContactType, contactValue: string, code: string): Promise<void> {
  switch (contactType) {
    case "whatsapp":
      return sendViaWhatsApp(contactValue, code);
    case "telegram":
      return sendViaTelegram(contactValue, code);
    case "sms":
      return sendViaSms(contactValue, code);
    default:
      throw new Error(`Unsupported contact type: ${contactType}`);
  }
}

async function sendViaWhatsApp(to: string, code: string): Promise<void> {
  const apiKey = process.env.WHATSAPP_API_KEY;
  if (!apiKey) {
    console.info(`[otp:whatsapp:dev] ${to} -> ${code}`);
    return;
  }
  // Integrate with the WhatsApp Business API once Abhi confirms the provider.
  // Kept as a single call site so swapping providers only touches this function.
  await fetch("https://graph.facebook.com/v19.0/me/messages", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      messaging_product: "whatsapp",
      to,
      type: "text",
      text: { body: `Your MeraSafar verification code is ${code}. It expires in ${OTP_TTL_MINUTES} minutes.` },
    }),
  });
}

async function sendViaTelegram(chatId: string, code: string): Promise<void> {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  if (!token) {
    console.info(`[otp:telegram:dev] ${chatId} -> ${code}`);
    return;
  }
  await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      chat_id: chatId,
      text: `Your MeraSafar verification code is ${code}. It expires in ${OTP_TTL_MINUTES} minutes.`,
    }),
  });
}

async function sendViaSms(to: string, code: string): Promise<void> {
  const apiKey = process.env.SMS_API_KEY;
  if (!apiKey) {
    console.info(`[otp:sms:dev] ${to} -> ${code}`);
    return;
  }
  // Integrate with Abhi's SMS gateway of choice here.
  await fetch("https://api.sms-gateway.example.com/send", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ to, message: `Your MeraSafar verification code is ${code}.` }),
  });
}

import process from "node:process";

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed." });
  }
  if (!req.headers["content-type"]?.includes("application/json")) {
    return res.status(415).json({ error: "Expected JSON." });
  }
  let body;
  try {
    body = typeof req.body === "string" ? JSON.parse(req.body) : req.body;
  } catch {
    return res.status(400).json({ error: "Invalid request." });
  }
  const limits = { name: 100, email: 254, subject: 200, message: 4000, captchaToken: 4096 };
  if (!body || Object.entries(limits).some(([key, limit]) =>
    typeof body[key] !== "string" || !body[key].trim() || body[key].length > limit)) {
    return res.status(400).json({ error: "Please complete all fields within their length limits." });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(body.email.trim())) {
    return res.status(400).json({ error: "Please enter a valid email address." });
  }
  const secret = process.env.RECAPTCHA_SECRET_KEY;
  const webhook = process.env.DISCORD_WEBHOOK_URL;
  if (!secret || !webhook) return res.status(503).json({ error: "Contact service unavailable." });
  try {
    const verification = await fetch("https://www.google.com/recaptcha/api/siteverify", {
      method: "POST",
      body: new URLSearchParams({ secret, response: body.captchaToken }),
      signal: AbortSignal.timeout(8000),
    });
    if (!verification.ok) throw new Error("Verification unavailable");
    const result = await verification.json();
    if (result.success !== true) {
      return res.status(400).json({ error: "Please complete reCAPTCHA again.", captchaRequired: true });
    }
    const field = (name, value) => ({ name, value: value.trim(), inline: false });
    const delivery = await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        allowed_mentions: { parse: [] },
        embeds: [{
          title: "New Portfolio Contact Form Submission",
          description: body.message.trim(),
          fields: [field("Name", body.name), field("Email", body.email), field("Subject", body.subject)],
        }],
      }),
      signal: AbortSignal.timeout(8000),
    });
    if (!delivery.ok) throw new Error("Delivery failed");
    return res.status(200).json({ success: true });
  } catch {
    return res.status(502).json({ error: "Failed to send message." });
  }
}

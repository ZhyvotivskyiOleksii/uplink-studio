import { spawn } from "node:child_process";
import tls from "node:tls";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type ContactPayload = {
  name?: unknown;
  email?: unknown;
  phone?: unknown;
  messenger?: unknown;
  projectType?: unknown;
  message?: unknown;
  source?: unknown;
  locale?: unknown;
  page?: unknown;
  website?: unknown;
};

const rateLimit = new Map<string, number>();

function json(status: number, ok: boolean, message: string) {
  return Response.json(
    { ok, message },
    { status, headers: { "X-Content-Type-Options": "nosniff" } }
  );
}

function clean(value: unknown, limit: number) {
  return String(value ?? "")
    .replace(/<[^>]*>/g, "")
    .replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, "")
    .trim()
    .slice(0, limit);
}

function h(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function valueOrDash(value: string) {
  return value || "-";
}

function encodeHeader(value: string) {
  return `=?UTF-8?B?${Buffer.from(value).toString("base64")}?=`;
}

function base64Lines(value: string) {
  return Buffer.from(value)
    .toString("base64")
    .replace(/.{1,76}/g, "$&\r\n")
    .trimEnd();
}

function smtpAddress(value: string) {
  return value.replace(/[<>\r\n]/g, "");
}

async function sendViaSmtp(rawMessage: string, to: string, from: string) {
  const host = process.env.CONTACT_SMTP_HOST || "smtp.hostinger.com";
  const port = Number(process.env.CONTACT_SMTP_PORT || "465");
  const user = process.env.CONTACT_SMTP_USER || from;
  const pass = process.env.CONTACT_SMTP_PASSWORD;

  if (!pass) {
    throw new Error("CONTACT_SMTP_PASSWORD is not configured");
  }

  await new Promise<void>((resolve, reject) => {
    const socket = tls.connect({
      host,
      port,
      servername: host,
      rejectUnauthorized: true,
    });

    let buffer = "";
    let step = 0;
    let settled = false;
    const commands = [
      () => `EHLO uplink-studio.com\r\n`,
      () => `AUTH LOGIN\r\n`,
      () => `${Buffer.from(user).toString("base64")}\r\n`,
      () => `${Buffer.from(pass).toString("base64")}\r\n`,
      () => `MAIL FROM:<${smtpAddress(from)}>\r\n`,
      () => `RCPT TO:<${smtpAddress(to)}>\r\n`,
      () => `DATA\r\n`,
      () => `${rawMessage.replace(/^\./gm, "..")}\r\n.\r\n`,
      () => `QUIT\r\n`,
    ];

    const expected = [
      [220],
      [250],
      [334],
      [334],
      [235],
      [250],
      [250, 251],
      [354],
      [250],
      [221],
    ];

    function finish(error?: Error) {
      if (settled) return;
      settled = true;
      socket.destroy();
      if (error) reject(error);
      else resolve();
    }

    function sendNext() {
      if (step >= commands.length) {
        finish();
        return;
      }
      socket.write(commands[step]());
      step += 1;
    }

    socket.setTimeout(15000, () => finish(new Error("SMTP connection timed out")));
    socket.on("error", finish);
    socket.on("data", (chunk) => {
      buffer += chunk.toString("utf8");
      const lines = buffer.split(/\r?\n/).filter(Boolean);
      const last = lines.at(-1);
      if (!last || /^\d{3}-/.test(last)) return;
      buffer = "";

      const code = Number(last.slice(0, 3));
      const allowed = expected[step] || [];
      if (!allowed.includes(code)) {
        finish(new Error(`SMTP error: ${last}`));
        return;
      }

      if (step === commands.length) {
        finish();
        return;
      }
      sendNext();
    });
  });
}

async function sendMail(rawMessage: string) {
  const binaries = [
    process.env.SENDMAIL_PATH,
    "/usr/sbin/sendmail",
    "/usr/lib/sendmail",
    "sendmail",
  ].filter(Boolean) as string[];

  let lastError = "sendmail was not found";
  for (const binary of binaries) {
    try {
      await new Promise<void>((resolve, reject) => {
        const child = spawn(binary, ["-t", "-i"], { stdio: ["pipe", "ignore", "pipe"] });
        let stderr = "";
        child.stderr?.on("data", (chunk) => {
          stderr += chunk.toString();
        });
        child.on("error", reject);
        child.on("close", (code) => {
          if (code === 0) resolve();
          else reject(new Error(stderr || `${binary} exited with code ${code}`));
        });
        child.stdin.end(rawMessage);
      });
      return;
    } catch (error) {
      lastError = error instanceof Error ? error.message : String(error);
    }
  }

  throw new Error(lastError);
}

export function GET() {
  return json(405, false, "Method not allowed");
}

export async function POST(request: Request) {
  let payload: ContactPayload;
  try {
    payload = (await request.json()) as ContactPayload;
  } catch {
    return json(400, false, "Invalid JSON");
  }

  if (clean(payload.website, 200) !== "") {
    return json(200, true, "Message accepted");
  }

  const forwardedFor = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  const ip = forwardedFor || request.headers.get("x-real-ip") || "unknown";
  const now = Date.now();
  const lastRequest = rateLimit.get(ip) || 0;
  if (now - lastRequest < 8000) {
    return json(429, false, "Please wait before sending another message");
  }
  rateLimit.set(ip, now);

  const name = clean(payload.name, 120);
  const email = clean(payload.email, 190);
  const phone = clean(payload.phone, 80);
  const messenger = clean(payload.messenger, 120);
  const projectType = clean(payload.projectType, 160);
  const message = clean(payload.message, 4000);
  const source = clean(payload.source || "website", 100);
  const locale = clean(payload.locale, 10);
  const page = clean(payload.page, 500);

  if (!name || (!email && !phone && !messenger)) {
    return json(422, false, "Name and contact details are required");
  }

  if (source === "main-contact-form" && !projectType) {
    return json(422, false, "Project type is required");
  }

  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return json(422, false, "Invalid email address");
  }

  if ([name, email, phone, messenger].some((value) => /[\r\n]/.test(value))) {
    return json(422, false, "Invalid contact data");
  }

  const to = process.env.CONTACT_TO_EMAIL || "info@uplink-studio.com";
  const from = process.env.CONTACT_FROM_EMAIL || "info@uplink-studio.com";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(to) || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(from)) {
    return json(500, false, "Mail configuration error");
  }

  const sourceLabels: Record<string, string> = {
    "main-contact-form": "Основная форма на сайте",
    "floating-contact-form": "Быстрая форма в плавающей кнопке",
  };
  const localeLabels: Record<string, string> = {
    ru: "Русский",
    uk: "Українська",
    pl: "Polski",
    en: "English",
  };
  const sourceLabel = sourceLabels[source] || valueOrDash(source);
  const localeLabel = localeLabels[locale] || valueOrDash(locale);
  const receivedAt = new Intl.DateTimeFormat("ru-RU", {
    timeZone: "Europe/Warsaw",
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date());

  const rows = [
    ["Имя клиента", name],
    ["Контакт для связи", valueOrDash([phone, messenger, email].filter(Boolean).join(" / "))],
    ["Телефон", phone],
    ["Email", email],
    ["Мессенджер", messenger],
    ["Тип проекта", projectType],
    ["Откуда заявка", sourceLabel],
    ["Язык сайта", localeLabel],
  ].filter(([, value]) => value !== "");

  const plain = [
    "Новая заявка - Uplink Studio",
    `Получена: ${receivedAt} (Europe/Warsaw)`,
    "",
    ...rows.map(([label, value]) => `${label}: ${value}`),
    `Страница: ${valueOrDash(page)}`,
    "",
    "Сообщение:",
    valueOrDash(message),
  ].join("\n");

  const rowsHtml = rows.map(([label, value]) => (
    `<tr><td style="padding:13px 16px;border-bottom:1px solid #ececf1;color:#858590;font-size:13px;vertical-align:top;width:38%;">${h(label)}</td><td style="padding:13px 16px;border-bottom:1px solid #ececf1;color:#111118;font-size:14px;font-weight:700;vertical-align:top;word-break:break-word;">${h(value)}</td></tr>`
  )).join("");

  const pageHtml = /^https?:\/\//.test(page)
    ? `<a href="${h(page)}" style="color:#6d28d9;text-decoration:none;word-break:break-all;">${h(page)}</a>`
    : h(valueOrDash(page));
  const replyButton = email
    ? `<a href="mailto:${h(email)}" style="display:inline-block;background:#ccff00;color:#08080f;text-decoration:none;font-size:14px;font-weight:800;padding:14px 22px;border-radius:12px;">Ответить клиенту</a>`
    : "";
  const contactLine = [phone, messenger, email].filter(Boolean).join(" / ");
  const html = `<!doctype html><html lang="ru"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head><body style="margin:0;padding:0;background:#f3f3f6;font-family:Arial,Helvetica,sans-serif;color:#111118;"><table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#f3f3f6;padding:28px 12px;"><tr><td align="center"><table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:680px;background:#ffffff;border-radius:22px;overflow:hidden;box-shadow:0 18px 55px rgba(12,8,35,.12);"><tr><td style="background:#08080f;padding:30px 34px;border-bottom:5px solid #ccff00;"><div style="font-size:13px;font-weight:800;letter-spacing:2px;color:#ccff00;text-transform:uppercase;">Uplink Studio</div><h1 style="margin:12px 0 5px;color:#ffffff;font-size:28px;line-height:1.1;">Новая заявка с сайта</h1><p style="margin:0;color:#a8a8b3;font-size:13px;">${h(receivedAt)} · Europe/Warsaw</p></td></tr><tr><td style="padding:28px 34px 8px;"><div style="display:inline-block;background:#f0f0f4;color:#6d28d9;border-radius:999px;padding:8px 13px;font-size:12px;font-weight:800;">${h(sourceLabel)}</div><h2 style="margin:18px 0 6px;font-size:26px;line-height:1.18;color:#111118;">${h(name)}</h2><p style="margin:0;color:#111118;font-size:18px;line-height:1.45;font-weight:800;word-break:break-word;">${h(valueOrDash(contactLine))}</p>${projectType ? `<p style="margin:10px 0 0;color:#777782;font-size:14px;line-height:1.55;">Тип проекта: <strong style="color:#111118;">${h(projectType)}</strong></p>` : ""}</td></tr><tr><td style="padding:18px 34px;"><table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border:1px solid #ececf1;border-radius:14px;border-collapse:separate;overflow:hidden;">${rowsHtml}</table></td></tr><tr><td style="padding:4px 34px 20px;"><div style="background:#f7f7f9;border-left:4px solid #ccff00;border-radius:12px;padding:18px 20px;"><div style="margin-bottom:8px;color:#858590;font-size:11px;font-weight:800;letter-spacing:1.5px;text-transform:uppercase;">Сообщение</div><div style="color:#25252d;font-size:15px;line-height:1.65;word-break:break-word;">${h(valueOrDash(message)).replaceAll("\n", "<br>")}</div></div></td></tr><tr><td style="padding:0 34px 26px;"><div style="color:#858590;font-size:12px;margin-bottom:8px;">Страница отправки</div><div style="font-size:13px;line-height:1.5;">${pageHtml}</div></td></tr><tr><td style="padding:0 34px 34px;">${replyButton}</td></tr><tr><td style="background:#08080f;padding:18px 34px;color:#777783;font-size:11px;line-height:1.5;">Автоматическое уведомление формы Uplink Studio. Отвечайте непосредственно клиенту через Reply-To.</td></tr></table></td></tr></table></body></html>`;

  const boundary = `=_uplink_${crypto.randomUUID().replaceAll("-", "")}`;
  const rawHeaders = [
    `To: ${to}`,
    `From: Uplink Studio <${from}>`,
    `Subject: ${encodeHeader(`Новая заявка Uplink Studio - ${name}`)}`,
    `Date: ${new Date().toUTCString()}`,
    "MIME-Version: 1.0",
    ...(email ? [`Reply-To: ${email}`] : []),
    `Content-Type: multipart/alternative; boundary="${boundary}"`,
  ];
  const rawBody = [
    `--${boundary}`,
    "Content-Type: text/plain; charset=UTF-8",
    "Content-Transfer-Encoding: base64",
    "",
    base64Lines(plain),
    `--${boundary}`,
    "Content-Type: text/html; charset=UTF-8",
    "Content-Transfer-Encoding: base64",
    "",
    base64Lines(html),
    `--${boundary}--`,
    "",
  ];
  const rawMessage = `${rawHeaders.join("\r\n")}\r\n\r\n${rawBody.join("\r\n")}`;

  try {
    if (process.env.CONTACT_SMTP_PASSWORD) {
      await sendViaSmtp(rawMessage, to, from);
    } else {
      await sendMail(rawMessage);
    }
  } catch (error) {
    console.error("Uplink contact form delivery failed:", error);
    return json(502, false, "The message could not be delivered");
  }

  return json(200, true, "Message sent");
}

export type ContactPayload = {
  name: string;
  email?: string;
  phone?: string;
  messenger?: string;
  projectType?: string;
  message?: string;
  source: string;
  locale: string;
  website: string;
  formStartedAt: number;
  consent: boolean;
};

export async function submitContact(payload: ContactPayload) {
  const endpoint = process.env.NEXT_PUBLIC_CONTACT_ENDPOINT || "/contact.php";
  const response = await fetch(endpoint, {
    method: "POST",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      ...payload,
      page: typeof window === "undefined" ? "" : window.location.href,
    }),
  });

  const result = await response.json().catch(() => null) as { ok?: boolean; message?: string } | null;
  if (!response.ok || !result?.ok) {
    throw new Error(result?.message || "Contact form delivery failed");
  }

  return result;
}

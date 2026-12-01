const json = (status, body) => new Response(JSON.stringify(body), {
  status,
  headers: {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store"
  }
});

async function handleContact(request, env) {
  if (!request.headers.get("Content-Type")?.includes("application/json")) {
    return json(415, { error: "Send the form as JSON." });
  }

  let input;
  try {
    input = await request.json();
  } catch {
    return json(400, { error: "The submitted form data is invalid." });
  }

  if (!input || typeof input !== "object" || Array.isArray(input)) {
    return json(400, { error: "The submitted form data is invalid." });
  }

  const name = typeof input.name === "string"
    ? input.name.trim().replace(/[\r\n\x00-\x1f\x7f]/g, " ").slice(0, 100)
    : "";
  const email = typeof input.email === "string" ? input.email.trim() : "";
  const message = typeof input.message === "string" ? input.message.trim() : "";

  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return json(400, { error: "Enter a valid email address so you can receive a reply." });
  }
  if (message.length < 1 || message.length > 5000) {
    return json(400, { error: "Your message must be between 1 and 5000 characters." });
  }

  if (!env.RESEND_API_KEY || !env.CONTACT_TO || !env.CONTACT_FROM) {
    console.error("Contact form is missing required Resend configuration.");
    return json(503, { error: "The message form is not configured yet." });
  }

  let resendResponse;
  try {
    resendResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${env.RESEND_API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        from: env.CONTACT_FROM,
        to: [env.CONTACT_TO],
        reply_to: email,
        subject: `Website message from ${name || email}`,
        text: `Name: ${name || "Not provided"}\nEmail: ${email}\n\n${message}`
      })
    });
  } catch (error) {
    console.error("Resend request failed.", error);
    return json(502, { error: "Message delivery failed. Please try again later." });
  }

  if (!resendResponse.ok) {
    console.error(`Resend rejected the contact message with status ${resendResponse.status}.`);
    return json(502, { error: "Message delivery failed. Please try again later." });
  }

  return json(200, { message: "Message sent." });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/api/contact") {
      if (request.method !== "POST") {
        return json(405, { error: "Method not allowed." });
      }
      return handleContact(request, env);
    }

    return env.ASSETS.fetch(request);
  }
};

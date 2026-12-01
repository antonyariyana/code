const json = (status, body) => new Response(JSON.stringify(body), {
  status,
  headers: {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store"
  }
});

const requiredEmailSettings = ["EMAIL_API_KEY", "CONTACT_TO", "CONTACT_FROM"];

async function handleContact(request, env) {
  const contentType = request.headers.get("Content-Type")?.split(";", 1)[0].trim().toLowerCase();
  if (contentType !== "application/json") {
    return json(415, { error: "send the form as json." });
  }

  let input;
  try {
    input = await request.json();
  } catch {
    return json(400, { error: "the submitted form data is invalid." });
  }

  if (!input || typeof input !== "object" || Array.isArray(input)) {
    return json(400, { error: "the submitted form data is invalid." });
  }

  const email = typeof input.email === "string" ? input.email.trim() : "";
  const message = typeof input.message === "string" ? input.message.trim() : "";

  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return json(400, { error: "enter a valid email address so you can receive a reply." });
  }
  if (message.length < 1 || message.length > 5000) {
    return json(400, { error: "your message must be between 1 and 5000 characters." });
  }

  const missingSettings = requiredEmailSettings.filter((setting) => {
    const value = env[setting];
    return typeof value !== "string" || value.trim() === "";
  });
  if (missingSettings.length > 0) {
    console.error("Contact form is missing required Resend configuration.");
    return json(503, {
      error: "the email service is not configured.",
      details: `missing production setting${missingSettings.length === 1 ? "" : "s"}: ${missingSettings.join(", ")}.`
    });
  }

  const apiKey = env.EMAIL_API_KEY.trim();
  const contactTo = env.CONTACT_TO.trim();
  const contactFrom = env.CONTACT_FROM.trim();

  let resendResponse;
  try {
    resendResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${apiKey}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        from: contactFrom,
        to: [contactTo],
        reply_to: email,
        subject: `website message from ${email}`,
        text: `email: ${email}\n\n${message}`
      })
    });
  } catch (error) {
    console.error("Resend request failed.", error);
    return json(502, {
      error: "resend request failed.",
      details: error instanceof Error ? error.message : "network request failed."
    });
  }

  if (!resendResponse.ok) {
    let providerError;
    try {
      providerError = await resendResponse.json();
    } catch {
      providerError = null;
    }

    const providerMessage = typeof providerError?.message === "string"
      ? providerError.message
      : typeof providerError?.error === "string"
        ? providerError.error
        : "no error details were provided";
    console.error(`Resend rejected the contact message with status ${resendResponse.status}.`);
    return json(502, {
      error: "resend rejected the email.",
      details: `resend returned http ${resendResponse.status}: ${providerMessage}`
    });
  }

  return json(200, { message: "message sent." });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/api/contact") {
      if (request.method !== "POST") {
        return json(405, { error: "method not allowed." });
      }
      return handleContact(request, env);
    }

    return env.ASSETS.fetch(request);
  }
};

import { NextResponse } from "next/server";
import { z } from "zod";

const contactSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters."),
  email: z.string().trim().email("Please provide a valid email address."),
  subject: z.string().trim().min(3, "Subject must be at least 3 characters."),
  message: z.string().trim().min(10, "Message must be at least 10 characters."),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = contactSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          error: "Validation failed.",
          issues: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const { name, email, subject, message } = parsed.data;
    const resendKey = process.env.RESEND_API_KEY;
    const contactToEmail =
      process.env.CONTACT_TO_EMAIL || "kevintarsariya913@gmail.com";

    if (resendKey) {
      const resendRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from:
            process.env.RESEND_FROM_EMAIL ||
            "Kevin Tarsariya Portfolio <onboarding@resend.dev>",
          to: [contactToEmail],
          reply_to: email,
          subject: `[Portfolio] ${subject}`,
          text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
        }),
      });

      if (!resendRes.ok) {
        return NextResponse.json(
          {
            ok: false,
            error:
              "Email provider rejected the request. Please email kevintarsariya913@gmail.com directly.",
          },
          { status: 502 }
        );
      }

      return NextResponse.json({
        ok: true,
        message: "Your message has been delivered successfully.",
      });
    }

    const formspreeEndpoint = process.env.FORMSPREE_ENDPOINT;
    if (formspreeEndpoint) {
      const fsRes = await fetch(formspreeEndpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({ name, email, subject, message }),
      });

      if (!fsRes.ok) {
        return NextResponse.json(
          {
            ok: false,
            error:
              "Form service returned an error. Please email kevintarsariya913@gmail.com directly.",
          },
          { status: 502 }
        );
      }

      return NextResponse.json({
        ok: true,
        message: "Your message has been delivered successfully.",
      });
    }

    return NextResponse.json(
      {
        ok: false,
        code: "SERVICE_UNCONFIGURED",
        error:
          "Contact delivery service is not configured on the server yet (set RESEND_API_KEY or FORMSPREE_ENDPOINT in .env.local). Please use the direct email button to reach kevintarsariya913@gmail.com.",
      },
      { status: 503 }
    );
  } catch {
    return NextResponse.json(
      {
        ok: false,
        error: "Unable to process your request right now.",
      },
      { status: 400 }
    );
  }
}

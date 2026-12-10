import { Resend } from "resend";
import { NextResponse } from "next/server";
import { contact } from "@/src/data/contact";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: Request) {
  try {
    const { html } = await request.json();

    if (!html) {
      return NextResponse.json({ error: "Missing fields" }, { status: 400 });
    }

    const { error } = await resend.emails.send({
      from: `Dutch Craft <${contact.senderEmail}>`,
      to: contact.ownerEmail,
      subject: "Partner With Us Inquiry",
      html,
    });

    if (error) throw error;

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Email send error:", error);
    return NextResponse.json(
      { error: "Failed to send inquiry" },
      { status: 500 }
    );
  }
}

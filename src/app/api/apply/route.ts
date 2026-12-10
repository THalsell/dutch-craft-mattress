import { Resend } from "resend";
import { NextResponse } from "next/server";
import { contact } from "@/src/data/contact";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: Request) {
  try {
    const { type, html } = await request.json();

    if (!type || !html) {
      return NextResponse.json({ error: "Missing fields" }, { status: 400 });
    }

    const subject =
      type === "driver" ? "Driver Application" : "Factory Application";

    const { error } = await resend.emails.send({
      from: `Dutch Craft Applications <${contact.senderEmail}>`,
      to: contact.applicationsEmail,
      subject,
      html,
    });

    if (error) throw error;

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Email send error:", error);
    return NextResponse.json(
      { error: "Failed to send application" },
      { status: 500 }
    );
  }
}

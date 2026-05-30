import { NextResponse } from "next/server";

type ContactPayload = {
  name?: string;
  phone?: string;
  email?: string;
  registration?: string;
  service?: string;
  message?: string;
};

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactPayload;
    const { name, phone, email, service, registration, message } = body;

    if (!name?.trim() || !phone?.trim() || !email?.trim() || !service?.trim()) {
      return NextResponse.json(
        { error: "Please complete all required fields." },
        { status: 400 },
      );
    }

    if (!isValidEmail(email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 },
      );
    }

    // Ready for email/CRM integration — log submission in development.
    console.info("Contact form submission:", {
      name: name.trim(),
      phone: phone.trim(),
      email: email.trim(),
      registration: registration?.trim() ?? "",
      service: service.trim(),
      message: message?.trim() ?? "",
      submittedAt: new Date().toISOString(),
    });

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json(
      { error: "Unable to process your request. Please call us directly." },
      { status: 500 },
    );
  }
}

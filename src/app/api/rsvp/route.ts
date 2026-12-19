import { NextRequest, NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";

export interface RsvpSubmission {
  id: string;
  guestName: string;
  attendees: number;
  attendance: "joyfully_accept" | "regretfully_decline";
  message: string;
  submittedAt: string;
}

const DATA_DIR = path.join(process.cwd(), "data");
const RSVP_FILE = path.join(DATA_DIR, "rsvps.json");

async function readRsvps(): Promise<RsvpSubmission[]> {
  try {
    const raw = await fs.readFile(RSVP_FILE, "utf-8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const guestName =
      typeof body.guestName === "string" ? body.guestName.trim() : "";
    const attendeesRaw = Number(body.attendees);
    const attendance =
      body.attendance === "joyfully_accept" ||
      body.attendance === "regretfully_decline"
        ? body.attendance
        : null;
    const message =
      typeof body.message === "string" ? body.message.trim().slice(0, 500) : "";

    if (!guestName || guestName.length < 2) {
      return NextResponse.json(
        { error: "Please enter your full name (at least 2 characters)." },
        { status: 400 }
      );
    }

    if (!attendance) {
      return NextResponse.json(
        { error: "Please select whether you will attend." },
        { status: 400 }
      );
    }

    const attendees =
      attendance === "regretfully_decline"
        ? 0
        : Number.isFinite(attendeesRaw) && attendeesRaw >= 1 && attendeesRaw <= 20
        ? Math.floor(attendeesRaw)
        : 1;

    const record: RsvpSubmission = {
      id: crypto.randomUUID(),
      guestName,
      attendees,
      attendance,
      message,
      submittedAt: new Date().toISOString(),
    };

    await fs.mkdir(DATA_DIR, { recursive: true });
    const existing = await readRsvps();
    existing.push(record);
    await fs.writeFile(RSVP_FILE, JSON.stringify(existing, null, 2), "utf-8");

    return NextResponse.json({ ok: true, submission: record }, { status: 201 });
  } catch (err) {
    console.error("RSVP submission error:", err);
    return NextResponse.json(
      {
        error:
          "Unable to save your RSVP to the server right now. You may confirm directly via WhatsApp below.",
      },
      { status: 500 }
    );
  }
}

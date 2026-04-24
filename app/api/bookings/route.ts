import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      owner_name,
      pet_name,
      service_title,
      start_date,
      end_date,
      notes,
    } = body;

    if (!owner_name || !pet_name || !service_title || !start_date) {
      return NextResponse.json(
        { error: "owner_name, pet_name, service_title, and start_date are required." },
        { status: 400 }
      );
    }

    const booking = {
      id: Date.now().toString(),
      owner_name,
      pet_name,
      service_title,
      start_date,
      end_date: end_date ?? null,
      notes: notes ?? "",
      created_at: new Date().toISOString(),
    };

    // In a real app, save the booking to a database here.
    return NextResponse.json({ message: "Booking diterima.", booking }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: "Terjadi kesalahan saat memproses booking." },
      { status: 500 }
    );
  }
}

import { NextRequest, NextResponse } from "next/server";
import { getSupabaseClient } from "@/lib/supabaseClient";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { email } = body;

    // Validate email
    if (!email || typeof email !== "string" || email.trim() === "") {
      return NextResponse.json(
        { ok: false, error: "Email is required" },
        { status: 400 }
      );
    }

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      return NextResponse.json(
        { ok: false, error: "Invalid email format" },
        { status: 400 }
      );
    }

    const supabase = getSupabaseClient();

    // Check if email already exists
    const { data: existing, error: checkError } = await supabase
      .from("waitlist")
      .select("email")
      .eq("email", email.trim().toLowerCase())
      .single();

    if (checkError && checkError.code !== "PGRST116") {
      // PGRST116 is "not found" which is fine
      throw checkError;
    }

    if (existing) {
      return NextResponse.json({ ok: true, already: true });
    }

    // Insert new email
    const { error: insertError } = await supabase
      .from("waitlist")
      .insert({ email: email.trim().toLowerCase() });

    if (insertError) {
      throw insertError;
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Waitlist error:", error);
    
    // Provide more helpful error messages
    let errorMessage = "Failed to add to waitlist";
    if (error instanceof Error) {
      if (error.message.includes("Missing Supabase environment variables")) {
        errorMessage = "Server configuration error. Please check environment variables.";
      } else if (error.message.includes("relation") || error.message.includes("table")) {
        errorMessage = "Database table not found. Please check your Supabase setup.";
      } else {
        errorMessage = error.message;
      }
    }
    
    return NextResponse.json(
      {
        ok: false,
        error: errorMessage,
      },
      { status: 500 }
    );
  }
}


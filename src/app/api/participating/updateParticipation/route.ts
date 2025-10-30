import { db } from "@/constatnts/db-details";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { NextRequest, NextResponse } from "next/server";

export async function PUT(
  req: NextRequest
) {
  const body = await req.json();
  const { id, user_id } = body;

  if (!id) {
    return NextResponse.json(
      { success: false, message: "User ID is required" },
      { status: 400 }
    );
  }

  const { error } = await supabaseAdmin
    .from(db.tables.PARTICIPATION_KEY)
    .update({
      is_used: true,
      used_by: user_id,
    })
    .eq("id", id);

  if (error) {
    return NextResponse.json(
      { success: false, message: "Error updating participation key" },
      { status: 500 }
    );
  }

  return NextResponse.json({
    success: true,
    message: "Participation key updated successfully",
  });
}

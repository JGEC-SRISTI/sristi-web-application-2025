"use server";

import { supabase } from "@/lib/supabase/server";

export async function getUser() {
    const { data, error } = await supabase.auth.getUser();

    if (error) {
        console.error("Error fetching user:", error.message);
        return null;
    }

    return data.user;
}

export default async function GET(req: Request) {
    const token = req.headers.get("Authorization")?.replace("Bearer ", "");

    if (!token) {
        console.error("Kire vai token dibi na naki");
        return new Response("Kire vai token dibi na naki", { status: 401 });
    }

    const { data, error } = await supabase.auth.admin.getUserById(token);

    if (error) {
        console.error("Soory vai pelam na tokwe khuje: ", error.message);
        return new Response("Soory vai pelam na tokwe khuje", { status: 401 });
    }

    return new Response(JSON.stringify(data.user), { status: 200 });
}

import { supabase } from "@/lib/supabase/server";
import { NextRequest } from "next/server";
import { uuidv7 } from "uuidv7";

export async function POST(params: NextRequest) {
    const { session_id, email, name, profile_picture } = await params.json();

    console.log({
        session_id, email, name, profile_picture
    })

    if (!session_id || !email || !name || !profile_picture) {
        console.error("bhai id, email, name sob lagbe!");
        return new Response(JSON.stringify({ error: "Invalid request, missing parameters", message: "bhai id, email, name sob lagbe." }), { status: 400 });
    }

    const uuid = uuidv7();
    const { data, error } = await supabase.from('registered_users').insert([{ id: uuid, name, email, session_id, profile_picture }]).select().single();

    if (error) {
        console.error("sorry vai entry korate parlam na.", error.message);
        return new Response(JSON.stringify({ error: error.message, message: "sorry vai entry korate parlam na." }), { status: 500 });
    }

    console.log("Hm vai cazz! no chap user data entry hoye geche.", data);
    return new Response(JSON.stringify({ data, message: "Hm vai cazz! no chap user data entry hoye geche." }), { status: 200 });
}

import { db } from "@/constatnts/db-details";
import { env } from "@/constatnts/env";
import { supabaseAdmin } from "@/lib/supabase/admin";

import { NextRequest, NextResponse } from "next/server";

export async function GET(req:NextRequest){
    try {
       const {searchParams}=new URL(req.url);
        const participationKey=searchParams.get("participationKey");
        if(!participationKey){
            return NextResponse.json({
                success:false,message:"Participation key is required"
            },{status:400});
        }
        const {data , error}=await supabaseAdmin.from(db.tables.PARTICIPATION_KEY).select(
            'id,is_used'
        ).eq("id",participationKey).single()
        if(error || !data){
            if(error.code==="PGRST116"){
                return NextResponse.json({
                    success:false,message:"Invalid participation key"
                },{status:404});
            }
           env.ENV_STATE==="dev"&&console.error("Participation key verification error:",error);
            return NextResponse.json({
                success:false,message:"Unable to verify participation key"
            },{status:500});
        }
        if(data.is_used){
            return NextResponse.json({
                success:false,message:"Participation key already used"
            },{status:400});
        }
        return NextResponse.json({success:true,data:data},{status:200});
    } catch (error) {
        env.ENV_STATE==="dev"&&console.error("Participation key verification error:",error);
        return NextResponse.json({
            success:false,message:"Unable to verify participation key"
        },{status:500});
    }
}
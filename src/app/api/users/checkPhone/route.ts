// import { request } from "http"
import { db } from "@/constatnts/db-details";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { NextRequest, NextResponse } from "next/server"


export async function GET(request:NextRequest){
    try {
        const params=request.nextUrl.searchParams;
        const phone=params.get("phone");
        if(!phone){
            return NextResponse.json({success:false,message:"Phone number is required"},{status:400});
        }
      
        const {data,error}=await supabaseAdmin.from(db.tables.SAVED_USER_TABLE).select('mobile_no').eq('mobile_no',phone).single();
        if(error){
            if(error.code==="PGRST116"){
                return NextResponse.json({success:true,exists:false},{status:200});
            }
            console.error("Phone check error:",error);
            return NextResponse.json({success:false,message:"Unable to check phone number"},{status:500});
        }
        if(data){
            return NextResponse.json({
                success:false,
                message:"Phone number already registered",
                exists:true
            },{status:200});
        }
        return NextResponse.json({success:true,exists:false},{status:200});
    } catch (error) {
        console.error("Unexpected error:",error);
        return NextResponse.json({success:false,message:"Unexpected error occurred"},{status:500});
    }
}
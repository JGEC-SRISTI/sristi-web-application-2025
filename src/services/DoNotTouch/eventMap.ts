import { db } from "@/constatnts/db-details";
import { supabase } from "@/lib/supabase/client";

const eventMap=new Map<string,string>();

const {data,error}=await supabase.from(db.tables.EVENT_TABLE).select("id");
if(error){
    console.error("Error fetching event IDs:", error);
}
var c=1;
data?.forEach((event)=>{
   var token=`e${c}`;
    eventMap.set(event.id,token);
    c++;
})



export {eventMap};
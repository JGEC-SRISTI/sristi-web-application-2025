import { NextRequest, NextResponse } from "next/server";
import { createClient } from '@supabase/supabase-js';
import { db } from "@/constatnts/db-details";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;
const supabase = createClient(supabaseUrl, supabaseKey);

export async function GET(request: NextRequest) {
    try {
        console.log('=== DIRECT EVENTS TEST ===');
        console.log('Table name:', db.tables.EVENT_TABLE);

        // Test 1: Simple select all
        const { data: allEvents, error: allError } = await supabase
            .from(db.tables.EVENT_TABLE)
            .select('*');

        console.log('Test 1 - Select all:', {
            count: allEvents?.length || 0,
            error: allError
        });

        // Test 2: Select with specific columns (like main API)
        const { data: specificEvents, error: specificError } = await supabase
            .from(db.tables.EVENT_TABLE)
            .select(`
                id,
                title,
                description,
                date,
                time,
                team_size,
                team_category,
                event_lead,
                event_lead_contact,
                cost,
                event_category,
                created_at,
                image,
                slug,
                brochure,
                lead_id
            `)
            .order('created_at', { ascending: false });

        console.log('Test 2 - Specific columns:', {
            count: specificEvents?.length || 0,
            error: specificError
        });

        // Test 3: Compare with debug endpoint method
        const { data: debugEvents, error: debugError } = await supabase
            .from('events')  // Direct table name
            .select('*');

        console.log('Test 3 - Direct table name:', {
            count: debugEvents?.length || 0,
            error: debugError
        });

        return NextResponse.json({
            success: true,
            tableName: db.tables.EVENT_TABLE,
            tests: {
                selectAll: {
                    count: allEvents?.length || 0,
                    error: allError,
                    sample: allEvents?.[0] || null
                },
                specificColumns: {
                    count: specificEvents?.length || 0,
                    error: specificError,
                    sample: specificEvents?.[0] || null
                },
                directTableName: {
                    count: debugEvents?.length || 0,
                    error: debugError,
                    sample: debugEvents?.[0] || null
                }
            }
        });

    } catch (error) {
        console.error('Direct test error:', error);
        return NextResponse.json({
            success: false,
            error: error.message
        }, { status: 500 });
    }
}

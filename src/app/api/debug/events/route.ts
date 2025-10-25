import { NextRequest, NextResponse } from "next/server";
import { createClient } from '@supabase/supabase-js';
import { db } from "@/constatnts/db-details";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;
const supabase = createClient(supabaseUrl, supabaseKey);

export async function GET(request: NextRequest) {
    try {
        console.log('=== DEBUG API ENDPOINT ===');

        // Check environment variables
        const envCheck = {
            supabaseUrl: !!supabaseUrl,
            supabaseKey: !!supabaseKey,
            tables: {
                EVENT_TABLE: process.env.NEXT_PUBLIC_EVENT_TABLE || 'NOT_SET',
                TEAMS_TABLE: process.env.NEXT_PUBLIC_TEAMS_TABLE || 'NOT_SET'
            },
            dbConfig: db.tables
        };

        console.log('Environment Check:', envCheck);

        // Try to fetch events with different possible table names
        const possibleTableNames = [
            'events',
            process.env.NEXT_PUBLIC_EVENT_TABLE,
            db.tables.EVENT_TABLE
        ].filter(Boolean);

        const results = {};

        for (const tableName of possibleTableNames) {
            try {
                console.log(`Trying table: ${tableName}`);
                const { data, error, count } = await supabase
                    .from(tableName)
                    .select('*');

                results[tableName] = {
                    success: !error,
                    count: count,
                    error: error?.message || null
                };

                if (!error && count > 0) {
                    // Get a sample of actual data
                    const { data: sampleData } = await supabase
                        .from(tableName)
                        .select('*')
                        .limit(2);
                    results[tableName].sampleData = sampleData;
                }

            } catch (err) {
                results[tableName] = {
                    success: false,
                    error: err.message
                };
            }
        }

        return NextResponse.json({
            success: true,
            debug: {
                environment: envCheck,
                tableTests: results,
                recommendation: "Check which table name returns data > 0"
            }
        });

    } catch (error) {
        console.error('Debug API error:', error);
        return NextResponse.json({
            success: false,
            error: error.message
        }, { status: 500 });
    }
}

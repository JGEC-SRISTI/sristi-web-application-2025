import { NextRequest, NextResponse } from "next/server";
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;
const supabase = createClient(supabaseUrl, supabaseKey);

export async function GET(request: NextRequest) {
    try {
        console.log('=== DATABASE TABLE EXPLORER ===');

        // Try to get information about all tables in the database
        // This will help us see what tables exist and which ones have data

        const { data: tables, error } = await supabase.rpc('get_tables');

        if (error) {
            console.log('Could not get table list, trying manual check...');

            // Manual check for common table names
            const commonTables = [
                'events', 'Events', 'event', 'Event',
                'event_data', 'event_list', 'event_master',
                'competitions', 'contests', 'activities',
                'sristi_events', 'festival_events'
            ];

            const tableInfo = {};

            for (const tableName of commonTables) {
                try {
                    const { data, error: tableError, count } = await supabase
                        .from(tableName)
                        .select('*', { count: 'exact' })
                        .limit(1);

                    if (!tableError) {
                        tableInfo[tableName] = {
                            exists: true,
                            count: count || 0,
                            hasData: count > 0,
                            columns: data?.[0] ? Object.keys(data[0]) : []
                        };

                        if (count > 0) {
                            console.log(`✅ Found data in table: ${tableName} (${count} records)`);
                        }
                    }
                } catch (err) {
                    tableInfo[tableName] = {
                        exists: false,
                        error: err.message
                    };
                }
            }

            return NextResponse.json({
                success: true,
                method: 'manual_scan',
                tables: tableInfo,
                recommendation: "Look for tables with hasData: true"
            });
        }

        return NextResponse.json({
            success: true,
            method: 'rpc_call',
            tables: tables
        });

    } catch (error) {
        console.error('Table explorer error:', error);
        return NextResponse.json({
            success: false,
            error: error.message
        }, { status: 500 });
    }
}

import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
    try {
        // Test access code generation
        const { generateTeamJoiningCode, isValidJoiningCodeFormat, normalizeJoiningCode } = await import("@/lib/teams/team-joining-code");

        const testCode = generateTeamJoiningCode();
        const normalized = normalizeJoiningCode(testCode);
        const isValid = isValidJoiningCodeFormat(normalized);

        return NextResponse.json({
            success: true,
            data: {
                generatedCode: testCode,
                normalizedCode: normalized,
                isValid: isValid,
                codeLength: testCode.length,
                pattern: testCode.match(/^[A-Z0-9]{4}-[A-Z0-9]{4}-[A-Z0-9]{4}-[A-Z0-9]{4}$/) !== null
            }
        });
    } catch (error) {
        return NextResponse.json({
            success: false,
            error: error instanceof Error ? error.message : "Unknown error"
        });
    }
}

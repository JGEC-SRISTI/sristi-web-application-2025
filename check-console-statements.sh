#!/bin/bash

# Script to find and report console.log statements that need attention
# Run this before deploying to production

echo "🔍 Scanning for console statements in source files..."
echo ""

# Find all console.log in src directory
CONSOLE_LOGS=$(grep -rn "console\.log" src/ --include="*.ts" --include="*.tsx" 2>/dev/null | grep -v "env.ENV_STATE" | wc -l)
CONSOLE_ERRORS=$(grep -rn "console\.error" src/ --include="*.ts" --include="*.tsx" 2>/dev/null | wc -l)
CONSOLE_WARNS=$(grep -rn "console\.warn" src/ --include="*.ts" --include="*.tsx" 2>/dev/null | wc -l)

echo "📊 Console Statement Summary:"
echo "   console.log:   $CONSOLE_LOGS instances"
echo "   console.error: $CONSOLE_ERRORS instances"
echo "   console.warn:  $CONSOLE_WARNS instances"
echo ""

if [ $CONSOLE_LOGS -gt 0 ]; then
    echo "⚠️  Found console.log statements (excluding ENV_STATE checks):"
    grep -rn "console\.log" src/ --include="*.ts" --include="*.tsx" 2>/dev/null | grep -v "env.ENV_STATE" | head -10
    echo ""
fi

# Check for potentially sensitive data logging
echo "🔐 Checking for sensitive data in console statements..."
SENSITIVE=$(grep -rn "console\.\(log\|error\|warn\)" src/ --include="*.ts" --include="*.tsx" 2>/dev/null | grep -iE "(password|token|secret|key|email|payment|credit|card)" | wc -l)

if [ $SENSITIVE -gt 0 ]; then
    echo "❌ CRITICAL: Found $SENSITIVE console statements that may log sensitive data:"
    grep -rn "console\.\(log\|error\|warn\)" src/ --include="*.ts" --include="*.tsx" 2>/dev/null | grep -iE "(password|token|secret|key|email|payment|credit|card)"
    echo ""
else
    echo "✅ No obvious sensitive data logging found"
    echo ""
fi

# Check API routes specifically
echo "🌐 API Routes Console Statements:"
API_CONSOLE=$(grep -rn "console\." src/app/api/ --include="*.ts" 2>/dev/null | wc -l)
echo "   Found $API_CONSOLE console statements in API routes"
if [ $API_CONSOLE -gt 0 ]; then
    echo "   ⚠️  API routes should use proper logging service in production"
fi
echo ""

echo "💡 Recommendations:"
echo "   1. Remove all console.log from production code"
echo "   2. Replace with proper logging service (Sentry, LogRocket)"
echo "   3. Keep only critical console.error for debugging"
echo "   4. Use ENV_STATE checks for development-only logs"
echo ""

echo "🎯 Next Steps:"
echo "   - Review SECURITY_AUDIT_REPORT.md for full details"
echo "   - Implement logger utility (see report section 7)"
echo "   - Configure next.config.ts to remove console in production"

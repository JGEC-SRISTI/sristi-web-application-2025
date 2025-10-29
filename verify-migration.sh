#!/bin/bash

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

echo -e "${BLUE}═══════════════════════════════════════════════════════════${NC}"
echo -e "${BLUE}   Supabase Security Migration - Verification Script${NC}"
echo -e "${BLUE}═══════════════════════════════════════════════════════════${NC}"
echo ""

# Check for exposed service role key in environment
echo -e "${YELLOW}1. Checking for exposed service role key...${NC}"
if grep -q "NEXT_PUBLIC_SUPABASE_SERVICE_ROLE_KEY" .env.local 2>/dev/null; then
    echo -e "${RED}   ✗ CRITICAL: Service role key is exposed in .env.local${NC}"
    echo -e "${RED}     Remove NEXT_PUBLIC_SUPABASE_SERVICE_ROLE_KEY immediately!${NC}"
else
    echo -e "${GREEN}   ✓ Service role key not exposed in .env.local${NC}"
fi
echo ""

# Check if admin client exists
echo -e "${YELLOW}2. Checking for admin client...${NC}"
if [ -f "src/lib/supabase/admin.ts" ]; then
    echo -e "${GREEN}   ✓ Admin client exists${NC}"
else
    echo -e "${RED}   ✗ Admin client not found${NC}"
fi
echo ""

# Check if API client exists
echo -e "${YELLOW}3. Checking for API client wrapper...${NC}"
if [ -f "src/lib/api-client.ts" ]; then
    echo -e "${GREEN}   ✓ API client wrapper exists${NC}"
else
    echo -e "${RED}   ✗ API client wrapper not found${NC}"
fi
echo ""

# Find files still using supabase client
echo -e "${YELLOW}4. Searching for files still using direct supabase client...${NC}"
FILES_WITH_CLIENT=$(grep -r "from \"@/lib/supabase/client\"" src --include="*.tsx" --include="*.ts" 2>/dev/null | grep -v ".new.ts" | grep -v "node_modules" | wc -l)

if [ "$FILES_WITH_CLIENT" -gt 0 ]; then
    echo -e "${YELLOW}   Found $FILES_WITH_CLIENT file(s) still using supabase client:${NC}"
    grep -r "from \"@/lib/supabase/client\"" src --include="*.tsx" --include="*.ts" 2>/dev/null | grep -v ".new.ts" | grep -v "node_modules" | cut -d: -f1 | sort | uniq | sed 's/^/     - /'
else
    echo -e "${GREEN}   ✓ No files using direct supabase client${NC}"
fi
echo ""

# Check API route implementations
echo -e "${YELLOW}5. Checking API routes...${NC}"
API_ROUTES=$(find src/app/api -name "route.ts" 2>/dev/null | wc -l)
echo -e "${GREEN}   Found $API_ROUTES API route file(s)${NC}"
echo ""

# Check for service role key in client.ts
echo -e "${YELLOW}6. Verifying client.ts uses anon key only...${NC}"
if grep -q "SUPABASE_SERVICE_ROLE_KEY" src/lib/supabase/client.ts 2>/dev/null; then
    echo -e "${RED}   ✗ client.ts still references service role key${NC}"
else
    echo -e "${GREEN}   ✓ client.ts uses anon key only${NC}"
fi
echo ""

# Summary
echo -e "${BLUE}═══════════════════════════════════════════════════════════${NC}"
echo -e "${BLUE}   Summary${NC}"
echo -e "${BLUE}═══════════════════════════════════════════════════════════${NC}"

if [ "$FILES_WITH_CLIENT" -gt 0 ]; then
    echo -e "${YELLOW}   ⚠ Migration In Progress${NC}"
    echo -e "   $FILES_WITH_CLIENT file(s) still need to be updated"
    echo -e "   See ${BLUE}MIGRATION_GUIDE.md${NC} for instructions"
else
    echo -e "${GREEN}   ✓ All files migrated!${NC}"
    echo -e "   Remember to:"
    echo -e "   1. Remove NEXT_PUBLIC_SUPABASE_SERVICE_ROLE_KEY from .env.local"
    echo -e "   2. Test all functionality"
    echo -e "   3. Deploy with correct environment variables"
fi

echo ""
echo -e "${BLUE}═══════════════════════════════════════════════════════════${NC}"

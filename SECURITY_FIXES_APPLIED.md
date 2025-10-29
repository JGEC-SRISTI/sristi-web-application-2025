# 🔒 CRITICAL SECURITY FIXES - QUICK REFERENCE

## ⚡ FIXED IMMEDIATELY

### 1. ✅ Google Sheets Credentials Secured
**File:** `src/app/api/contact/route.ts`
- Changed `NEXT_PUBLIC_GOOGLE_SHEETS_*` to `GOOGLE_SHEETS_*`
- Keys now server-only, not exposed to browser

**YOU MUST UPDATE .env.local:**
```bash
# REMOVE these lines:
NEXT_PUBLIC_GOOGLE_SHEETS_CLIENT_EMAIL=xxx
NEXT_PUBLIC_GOOGLE_SHEETS_PRIVATE_KEY=xxx

# ADD these lines instead:
GOOGLE_SHEETS_CLIENT_EMAIL=xxx
GOOGLE_SHEETS_PRIVATE_KEY=xxx
```

### 2. ✅ Razorpay Error Handling Fixed
**File:** `src/app/api/create-order/route.ts`
- Moved key validation inside POST handler
- Returns 503 error instead of crashing app
- Graceful degradation if payment service unavailable

---

## 🚨 YOU MUST DO NOW

### Update Your .env.local File

```bash
# 1. Open your .env.local file
# 2. Find and REMOVE these lines:
NEXT_PUBLIC_GOOGLE_SHEETS_CLIENT_EMAIL=your-email
NEXT_PUBLIC_GOOGLE_SHEETS_PRIVATE_KEY=your-key
NEXT_PUBLIC_SUPABASE_SERVICE_ROLE_KEY=your-key  # if still exists

# 3. ADD these lines instead (NO NEXT_PUBLIC_ prefix):
GOOGLE_SHEETS_CLIENT_EMAIL=your-email
GOOGLE_SHEETS_PRIVATE_KEY=your-key
SUPABASE_SERVICE_ROLE_KEY=your-key

# 4. Keep these as-is (these are safe with NEXT_PUBLIC_):
NEXT_PUBLIC_SUPABASE_URL=your-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
NEXT_PUBLIC_BASE_URL=your-url
```

### Verify Your Keys Are Not Exposed

Run this command to check:
```bash
grep -r "NEXT_PUBLIC.*KEY\|NEXT_PUBLIC.*SECRET" .env.local
```

Should NOT find:
- ❌ NEXT_PUBLIC_SUPABASE_SERVICE_ROLE_KEY
- ❌ NEXT_PUBLIC_GOOGLE_SHEETS_PRIVATE_KEY
- ❌ NEXT_PUBLIC_RAZORPAY_KEY_SECRET
- ❌ NEXT_PUBLIC_BREVO_API_KEY

Should ONLY find:
- ✅ NEXT_PUBLIC_SUPABASE_ANON_KEY (this is safe)
- ✅ NEXT_PUBLIC_RAZORPAY_KEY_ID (this is safe, it's public)

---

## 📋 REMAINING HIGH-PRIORITY FIXES

### 1. Add Rate Limiting (Prevents DDoS)

Install packages:
```bash
npm install @upstash/ratelimit @upstash/redis
```

Create account at: https://upstash.com (free tier available)

Create `src/middleware.ts`:
```typescript
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { Ratelimit } from '@upstash/ratelimit';
import { Redis } from '@upstash/redis';

const redis = new Redis({
  url: process.env.UPSTASH_REDIS_REST_URL!,
  token: process.env.UPSTASH_REDIS_REST_TOKEN!,
});

const ratelimit = new Ratelimit({
  redis,
  limiter: Ratelimit.slidingWindow(10, '10 s'),
  analytics: true,
});

export async function middleware(request: NextRequest) {
  if (request.nextUrl.pathname.startsWith('/api/')) {
    const ip = request.ip ?? '127.0.0.1';
    const { success } = await ratelimit.limit(ip);

    if (!success) {
      return NextResponse.json(
        { error: 'Too many requests' },
        { status: 429 }
      );
    }
  }
  return NextResponse.next();
}

export const config = {
  matcher: '/api/:path*',
};
```

### 2. Add Security Headers

Update `next.config.ts`:
```typescript
const nextConfig: NextConfig = {
    // ... existing config
    async headers() {
        return [
            {
                source: '/:path*',
                headers: [
                    { key: 'X-Frame-Options', value: 'DENY' },
                    { key: 'X-Content-Type-Options', value: 'nosniff' },
                    { key: 'X-XSS-Protection', value: '1; mode=block' },
                    { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
                ],
            },
        ];
    },
};
```

### 3. Remove Console Logs

Run check script:
```bash
./check-console-statements.sh
```

Remove console.log from production or add to `next.config.ts`:
```typescript
compiler: {
    removeConsole: process.env.NODE_ENV === 'production' ? {
        exclude: ['error', 'warn'],
    } : false,
},
```

---

## 📚 Full Report

See `SECURITY_AUDIT_REPORT.md` for:
- Complete list of 15 security issues
- Detailed explanations and fixes
- Best practices and recommendations
- Security checklist for production

---

## ✅ Pre-Deployment Checklist

Before going live:

- [ ] Updated .env.local (removed NEXT_PUBLIC_ from secrets)
- [ ] Tested contact form still works
- [ ] Tested payment flow still works
- [ ] Added rate limiting
- [ ] Added security headers
- [ ] Removed/sanitized console logs
- [ ] Verified no keys in browser console
- [ ] Tested in production-like environment
- [ ] Set up error monitoring (Sentry)

---

## 🆘 If Something Breaks

1. **Contact form not working?**
   - Check Google Sheets credentials are correct
   - Verify no NEXT_PUBLIC_ prefix on keys

2. **Payments not working?**
   - Check Razorpay keys are set
   - Look for 503 errors in browser console

3. **Build failing?**
   - Check all env vars are set in Vercel/hosting
   - Server-side keys don't need NEXT_PUBLIC_

---

**Last Updated:** October 29, 2025
**Status:** 2 critical issues fixed, 13 remaining issues documented
**Next:** Implement rate limiting and security headers

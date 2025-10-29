# 🔐 Supabase Security Migration - Quick Start Guide

## 🚨 CRITICAL: What You Need to Do NOW

### 1. Update Your Environment Variables

**Remove from `.env.local` (IMMEDIATELY!):**
```bash
# ❌ DELETE THIS - NEVER EXPOSE SERVICE ROLE KEY TO CLIENT
NEXT_PUBLIC_SUPABASE_SERVICE_ROLE_KEY=xxxxx
```

**Update `.env.local` to keep only:**
```bash
# ✅ Safe for client-side
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key

# ✅ Server-side only (NO NEXT_PUBLIC_ prefix!)
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
```

### 2. New Files Created ✨

- `src/lib/supabase/admin.ts` - Secure admin client (API routes only)
- `src/lib/api-client.ts` - Frontend API client wrapper
- `src/services/userService.new.ts` - Updated user service
- `src/services/teamService.new.ts` - Updated team service
- `SECURITY_UPDATE.md` - Comprehensive migration guide

### 3. Files Already Migrated ✅

#### API Routes (All using supabaseAdmin now)
- ✅ `/api/users/*` - GET user, register, update, by-auth
- ✅ `/api/events/*` - list, get, register, check-registration, user-events, register-bulk
- ✅ `/api/auth/*` - session, user, logout, signin
- ✅ `/api/teams/*` - All team routes updated

#### Utilities & Libs
- ✅ `src/Utils/addAllEvents.ts`
- ✅ `src/Utils/alreadyPaidForEvent.ts`
- ✅ `src/lib/teams/*` - All team utility files
- ✅ `src/app/auth/callback/page.tsx`

## 📋 Quick Migration Pattern

### Before (Insecure)
```typescript
import { supabase } from "@/lib/supabase/client";

const { data, error } = await supabase
  .from("events")
  .select("*");
```

### After (Secure)
```typescript
import { apiClient } from "@/lib/api-client";

const response: any = await apiClient.getEvents();
if (response.success) {
  const events = response.data;
}
```

## 🔥 Remaining Files to Update

You should update these files to use `apiClient` instead of direct `supabase` calls:

### High Priority
1. `src/contexts/UserContext.tsx`
2. `src/contexts/SessionContext.tsx`
3. `src/hooks/useEventUtilities.ts`
4. `src/components/users/user-registration.tsx`
5. `src/components/users/RegisterPage.tsx`

### Medium Priority
6. `src/components/payment/IndividualPayment.tsx`
7. `src/components/payment/CheckOutButton.tsx`
8. `src/components/payment/IndividualEventPaymentButton.tsx`
9. `src/app/events/page.tsx`
10. `src/app/my-events/page.tsx`

### Use New Service Files
Replace imports in your components:
```typescript
// Old
import { registerUser } from "@/services/userService";
// New
import { registerUser } from "@/services/userService.new";
```

Once tested, rename `.new.ts` files to replace the old ones.

## 🧪 Testing Checklist

- [ ] User registration works
- [ ] User login/logout works
- [ ] Event listing and registration works
- [ ] Team creation works
- [ ] Team joining works
- [ ] Payment flows work
- [ ] No console errors about missing environment variables

## 🛡️ Security Improvements

| Before | After |
|--------|-------|
| ❌ Service role key exposed to frontend | ✅ Service role key server-side only |
| ❌ Direct database access from client | ✅ All database ops through API |
| ❌ Database errors exposed to users | ✅ Sanitized error messages |
| ❌ No centralized access control | ✅ API routes can add auth checks |
| ❌ Hard to audit database access | ✅ All requests logged via API |

## 📞 API Client Methods Reference

```typescript
// Users
apiClient.getUser(userId)
apiClient.getUserByAuth(authId)
apiClient.registerUser(userData)
apiClient.updateUser(userId, userData)

// Events
apiClient.getEvents()
apiClient.getEvent(eventId)
apiClient.registerForEvent(userId, eventId)
apiClient.registerForMultipleEvents(userId, eventIds)
apiClient.checkEventRegistration(userId, eventId)
apiClient.getUserEvents(userId)

// Auth
apiClient.getSession()
apiClient.getAuthUser()
apiClient.logout()
apiClient.signIn(provider)

// Teams
apiClient.createTeam(teamData)
apiClient.joinTeam(code, userId)
apiClient.leaveTeam(teamId, userId)
apiClient.getTeam(teamId)
apiClient.getMyTeams(userId)
```

## 🚀 Next Steps

1. **IMMEDIATELY**: Remove `NEXT_PUBLIC_SUPABASE_SERVICE_ROLE_KEY` from env
2. **Test**: Run the app and verify basic functions work
3. **Migrate**: Update remaining components one by one
4. **Clean up**: Remove old service files once tested
5. **Deploy**: Ensure production env has correct variables

## 💡 Tips

- Use TypeScript with `any` type for API responses until you create proper types
- All API responses follow the pattern: `{ success: boolean, data?: any, message?: string }`
- Error handling is built into the API client
- Check `SECURITY_UPDATE.md` for detailed documentation

---

**Need Help?** Check the comprehensive guide in `SECURITY_UPDATE.md`

**Remember**: Never commit service role keys to git! Add to `.gitignore`:
```
.env.local
.env*.local
```

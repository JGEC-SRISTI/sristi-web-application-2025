# Participation Key System Implementation

## Overview
Implemented a comprehensive participation key system that allows users to register with a special key that waives payment requirements.

## Database Schema (Already in Supabase)

### `participation_keys` table
```sql
create table public.participation_keys (
  id text not null primary key,
  created_at timestamp with time zone not null default now(),
  is_used boolean not null default false,
  used_by uuid null,
  constraint participation_keys_used_by_fkey foreign key (used_by) 
    references saved_user_data (id) on update cascade
);
```

### `saved_user_data` table (Updated fields)
- `participation_key` text (nullable, unique, foreign key to participation_keys.id)
- `paid` boolean (set to true if participation key is used)
- `amount_to_be_paid` bigint (set to 0 if participation key is used)

## Features Implemented

### 1. Participation Key Modal Component
**File:** `src/components/custom/ParticipationKeyModal.tsx`

- Beautiful animated modal with Matrix-style theming
- Input field for entering participation key (auto-uppercase)
- Error handling for invalid/used keys
- Loading state during verification
- Support email note at bottom: support@sristi.tech
- Accessible with ARIA labels and title attributes

### 2. Updated User Service
**File:** `src/services/userService.ts`

Added two new functions:
- `verifyParticipationKey(key: string)` - Validates if key exists and is unused
- Updated `registerUser()` to accept optional `participationKey` parameter
  - If key provided: validates it, sets `paid=true`, `amount_to_be_paid=0`
  - If key provided: marks key as used in database
  - If key invalid: throws error
  - If no key: registers normally with payment required

### 3. Updated Registration Page
**File:** `src/components/users/RegisterPage.tsx`

- Added participation key modal integration
- Changed registration flow:
  1. User clicks "EXECUTE REGISTRATION" button
  2. Participation key modal opens
  3. User can enter key (or skip)
  4. If key valid: registers with payment waived
  5. If no key: shows error and cancels registration
- Added button ref for future UI enhancements
- Updated error handling for participation key errors

### 4. Registration Guard Hook
**File:** `src/hooks/useRegistrationCheck.ts`

- Custom hook to check if user is registered
- Returns `{ isRegistered, checking }`
- Used across protected pages

### 5. Protected Pages

Updated these pages to require registration:

#### `src/app/teams/create/page.tsx`
- Checks registration status before allowing team creation
- Redirects to `/users/register` with toast message if not registered

#### `src/app/teams/join/page.tsx`
- Checks registration status before allowing team joining
- Redirects to `/users/register` with toast message if not registered

#### `src/app/accomodation/page.tsx`
- Checks registration status before allowing accommodation request
- Redirects to `/users/register` with toast message if not registered

## User Flow

### With Participation Key:
1. User logs in → Goes to `/users/register`
2. Fills out registration form
3. Clicks "EXECUTE REGISTRATION"
4. Modal opens asking for participation key
5. Enters valid key → Key verified
6. Registration completes with:
   - `paid = true`
   - `amount_to_be_paid = 0`
   - `participation_key = [the key]`
7. Key marked as used in database
8. Redirected to home page (payment bypassed)

### Without Participation Key:
1. User logs in → Goes to `/users/register`
2. Fills out registration form
3. Clicks "EXECUTE REGISTRATION"
4. Modal opens asking for participation key
5. User closes modal or enters invalid key
6. Registration is cancelled
7. User must try again (modal will reopen)

Note: The current implementation requires a participation key. If you want to make it optional (allow registration without key), we would need to add a "Skip" or "Register Without Key" button in the modal.

### Accessing Protected Features:
- When user tries to access teams/create, teams/join, or accommodation:
  - If not registered: Toast message + redirect to registration
  - If registered: Access granted

## Support Contact
Users without participation keys are directed to contact: **support@sristi.tech**

## Key Security Features
- Keys can only be used once (`is_used` flag)
- Keys are validated before registration
- Database constraints prevent duplicate usage
- Used keys are linked to user ID (`used_by`)

## Testing Checklist
- [ ] Create participation keys in Supabase
- [ ] Test registration with valid key
- [ ] Test registration with invalid key
- [ ] Test registration with already-used key
- [ ] Verify payment fields are correct (paid=true, amount=0)
- [ ] Test protected pages redirect when not registered
- [ ] Test protected pages allow access when registered
- [ ] Verify toast notifications appear correctly

## Next Steps (Optional Enhancements)
1. Add "Register Without Key" option in modal
2. Add admin panel to generate/manage participation keys
3. Add analytics to track key usage
4. Add email notification when key is used
5. Add expiration dates for keys

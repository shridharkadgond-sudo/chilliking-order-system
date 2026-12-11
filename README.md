# Chilli King QR Ordering — Starter Project

A mobile-first customer menu plus separate Kitchen and Cash Counter screens.

## Included in this first build
- Customer QR menu with `?table=1` through `?table=10`
- Cart, quantity controls, notes, and place-order flow
- Kitchen screen: each line item can be marked Done separately; order becomes Ready only when all items are done
- Cash Counter: table transfer, club selected orders, view/print bill, settle order
- Supabase database integration and realtime refresh
- Demo mode for trying the interface before cloud credentials are added

## Run locally
1. Install Node.js 20 or newer.
2. Extract the ZIP and open this folder in Terminal / Command Prompt.
3. Run `npm install`
4. Copy `.env.example` to `.env` and fill in your Supabase project URL and anon key.
5. In Supabase SQL Editor, run `supabase/schema.sql`.
6. Run `npm run dev` and open the local URL shown.

Without Supabase credentials, the app opens in Demo Mode. Demo data is only in the current browser and is NOT shared between devices.

## Supabase setup
Create a free Supabase project. Find Project URL and anon/public key in Project Settings → API. Put them in `.env`.
The SQL in `supabase/schema.sql` creates the orders table and enables realtime.

**Security note:** The included SQL policies are intentionally permissive for a private MVP test only. Before public launch, add authentication and role-based access for kitchen/cash counter, and restrict customer permissions. Do not use the permissive policies for a public production deployment.

## Deployment
Build with `npm run build`. The output folder is `dist`. It can be deployed to Netlify (Build command: `npm run build`; Publish directory: `dist`). Add the same `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` environment variables in the hosting dashboard.

## QR links
After deployment, create table QR links:
`https://YOUR-SITE/?table=1` ... `https://YOUR-SITE/?table=10`

Staff screens:
- `https://YOUR-SITE/?view=kitchen`
- `https://YOUR-SITE/?view=cash`

## Important next steps before real restaurant use
1. Replace sample menu items/prices in `src/menu.js` with Chilli King’s approved menu.
2. Configure Supabase and test customer-to-kitchen sync on two separate devices.
3. Add staff login / permissions and validate the 80mm thermal printer model and print layout.
4. Generate final 10 table QR codes only after the new site URL is fixed.

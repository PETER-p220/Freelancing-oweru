## Oweru Real Estate Freelance Marketplace (Mock)

This is a **mock front-end project** built with **React + TypeScript + Vite**, **Tailwind CSS**, and **Slate** to demonstrate the main requirements of the _Real Estate Freelance Services Marketplace_ for **Oweru Real Estate / Wazo Peak Technology Company Ltd**.

It is **presentation-only** (no backend) but covers all key flows with dummy data.

### Features Covered

- **User Management**
  - Multiple roles: client, professional, store owner, admin.
  - Example users with ratings and locations.
- **Job Management**
  - Jobs with budget, timeline, category, and location.
  - Bid listing and accepted bid example.
  - Rich-text job description editor (Slate).
- **Communication**
  - Messaging page showing a conversation between client and professional.
  - Rich-text message composer using Slate.
- **Payment Management**
  - Escrow payment table with statuses (in escrow, released, refunded).
  - Conceptual escrow flow explanation.
- **Reviews & Ratings**
  - Mutual reviews between client and professional, with star ratings.
- **Admin Panel**
  - Admin dashboard summary.
  - User management table (verify, suspend, delete actions as mock buttons).
  - Dispute resolution mock card (mediate, release funds, refund).
- **Store Registration & Listing**
  - Hardware stores with coordinates and contact details.
  - Product listings with images, prices, amenities.
  - Proximity concept (nearest stores from user location).

The UI uses a **white and slate colour palette** (Tailwind `bg-white`, `bg-slate-50`, `text-slate-*`) for a clean, neutral design.

### Tech Stack

- **React 18 + TypeScript + Vite**
- **Tailwind CSS 3**
- **Slate + slate-react** (rich text editor)
- **react-router-dom** (simple SPA navigation)

### Getting Started

1. Install dependencies:

```bash
npm install
```

2. Run the dev server:

```bash
npm run dev
```

3. Open the app in your browser:

- Visit the URL printed in your terminal (usually `http://localhost:5173`).

### Files Overview

- `src/types.ts` – Core TypeScript interfaces (User, Job, Bid, Store, Product, Message, Payment, Review).
- `src/data.ts` – Dummy data for users, jobs, bids, stores, products, messages, payments, reviews.
- `src/components/Layout.tsx` – Main shell (header + navigation with company details).
- `src/components/SlateEditor.tsx` – Small Slate wrapper for rich text fields.
- `src/pages/OverviewPage.tsx` – High-level dashboard of users, jobs, payments, stores.
- `src/pages/JobsPage.tsx` – Job listing, filters, bids, Slate job-description editor.
- `src/pages/StoresPage.tsx` – Store & product listing with proximity concept and view request button.
- `src/pages/MessagesPage.tsx` – Conversation thread + Slate message composer.
- `src/pages/PaymentsPage.tsx` – Escrow payment table and conceptual flow.
- `src/pages/ReviewsPage.tsx` – Reviews & ratings examples.
- `src/pages/AdminPage.tsx` – Admin dashboard, user management, dispute resolution mock.

You can now use this project as a **reference mockup** when designing the full backend and database model for the real system.

### Deployment

This app is ready to deploy to free hosting services like **Vercel** or **Netlify**.

**Quick Deploy to Vercel (Recommended):**

1. Push your code to GitHub
2. Go to https://vercel.com and sign up with GitHub
3. Click "Add New Project" and import your repository
4. Vercel will auto-detect the settings - just click "Deploy"
5. Your app will be live in ~2 minutes!

**Or use Vercel CLI:**
```bash
npm install -g vercel
vercel
```

**Deploy to Netlify:**
```bash
npm install -g netlify-cli
npm run build
netlify deploy --prod --dir=dist
```

See `DEPLOYMENT.md` for detailed deployment instructions.

---

## Build for Production

```bash
npm run build
```

The production build will be in the `dist` folder.

```bash
npm run preview
```

This will preview the production build locally at `http://localhost:4173`.



# 2nite Organizer — Mobile

Mobile companion app for the 2nite event-organizer product. Sibling to the Vue
desktop project at `../2nite-organizer/`.

This is a high-fidelity, interactive React prototype rendered inside an iOS
device frame. It covers the full organizer experience:

- Auth: login, organizer onboarding (4 steps), forgot password, multi-org picker
- Org dashboard, all events list, finance, profile + sub-screens
- Per-event detail with 8 tabs (overview / tickets+promo / orders / guests / marketing / finance / staff / settings)
- Full-screen QR scanner with auto-cycling demo states
- Create-event wizard (5 steps, includes artists)

## Tech

- React 18 + ReactDOM 18 (UMD from unpkg)
- Babel Standalone 7 (in-browser JSX transform — no build step)
- Plain CSS with design tokens (`tokens.css` → `style.css`)

The entry point is `2nite Organizer Mobile.html`. All other `.jsx` files are
loaded as `<script type="text/babel">`.

## Run

```
npm run dev
```

Then open <http://localhost:5174/2nite%20Organizer%20Mobile.html>.

(`npm run dev` shells out to `npx serve` — no install step required, but you can
swap in any static file server.)

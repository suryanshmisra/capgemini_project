# Capgemini React App

This is a minimal Vite + React project scaffolded automatically.

How to run:

1. Install dependencies:

   npm install

2. Start dev server:

   npm run dev

3. Build for production:

   npm run build


Project created at c:\\Users\\HP\\Downloads\\capgemini_project\\capgemini_projects\\capgemini-react-app

What I added for the assignment
- Mock data: `public/data/transactions.json` (>=15 customers)
- Reward logic: `src/utils/rewards.js` (pointsForAmount, calculateRewardsForTransactions)
- Components:
  - `src/components/CustomerList.jsx` (paginated customer list)
  - `src/components/CustomerDetails.jsx` (monthly totals, year/month filters, transactions)
- Logger: `src/logger.js` (pino wrapper)
- Tests: Vitest unit tests in `src/__tests__` (positive and negative cases)

Testing

Run unit tests with:

    npm run test

This project includes both positive and negative unit tests for the reward logic.

Screenshots

Below is a working UI mock screenshot (SVG) generated and saved to `public/screenshots/app-screenshot.svg`.
You can view it in the repo or browse directly when the dev server runs at:

http://localhost:5173/screenshots/app-screenshot.svg

![App screenshot](./public/screenshots/app-screenshot.svg)

Git

I will initialize a local git repo and create an initial commit; to push to GitHub, provide a remote URL and I'll set the remote and push (or you can push from your machine).

Notes

- Styling was implemented using `styled-components` for the components (small, focused use).
- If you'd like screenshots or a more detailed README (component docs, screenshots of UI and test results), I can add them next.

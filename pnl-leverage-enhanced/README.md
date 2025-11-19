# PnL Leverage — Enhanced (Frontend)

This is a minimal Next.js + TypeScript + Tailwind CSS frontend app implementing an enhanced Leverage P&L calculator.

## Features
- Long & Short support
- Input validation
- Optional fees (percent per side)
- Estimated liquidation price (simple isolated-margin heuristic)
- Clear result summary

## How to use locally

1. Install dependencies:
   ```
   npm install
   ```
2. Run development server:
   ```
   npm run dev
   ```
3. Open http://localhost:3000

## Deploy to Vercel
- Create a GitHub repository and push the files.
- On Vercel, import the GitHub repo and deploy (framework: Next.js).
- Vercel will build and deploy automatically.

## Notes & Next steps (suggested improvements)
- Improve liquidation model using maintenance margin values per exchange.
- Add charts for trade visualization.
- Add unit tests and more robust input sanitization.
- Add option for cross-margin vs isolated-margin modes.


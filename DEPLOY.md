Deployment
==========

This project is a Next.js (App Router) app. Recommended deployment options:

1) Vercel (recommended)
- Push the repo to GitHub.
- Import the project at https://vercel.com/new and select the repository.
- Set environment variables for notifications (if used):
  - SENDGRID_API_KEY
  - NOTIFY_EMAIL_TO
  - NOTIFY_EMAIL_FROM (optional)
  - TWILIO_ACCOUNT_SID
  - TWILIO_AUTH_TOKEN
  - TWILIO_WHATSAPP_FROM
- Vercel will automatically run `npm run build`.

2) GitHub Actions + self-managed host
- CI workflow is included at `.github/workflows/ci.yml` and will run `npm ci` and `npm run build` on pushes/PRs to `main`.
- Build artifacts (from `next build`) can be deployed to a Node host that runs `npm run start`.

Notes
- Ensure `NODE_ENV=production` when running `npm run start`.
- For email/WhatsApp notifications, configure environment variables in your deployment provider.

Commands

Local build and run:
```powershell
npm ci
npm run build
npm run start
```

Continuous integration
- The included GitHub Actions workflow builds on pushes and PRs to `main`.

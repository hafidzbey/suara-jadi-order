# Security Policy

## Reporting a vulnerability

Please report security issues privately to the founder via the contact route on
[abdullohhafidz.web.id](https://abdullohhafidz.web.id) instead of opening a public issue.
Include steps to reproduce and the affected page/feature. We will acknowledge and
investigate before any public disclosure.

## Rules for contributors

- Never commit secrets, tokens, API keys, or real user data. Use `.env.local`
  (gitignored) based on `.env.example`, which contains variable names only.
- Every Supabase table that stores user data must have Row Level Security (RLS)
  enabled with least-privilege policies before production use.
- The Supabase service-role key is server-only and must never ship to the browser.
- Auth changes (Better Auth) require review of session handling and role checks.

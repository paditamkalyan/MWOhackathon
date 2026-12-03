# MWO Angular 20 starter

## Run
1. Install Node.js compatible with Angular 20.
2. `npm install`
3. Update API base URL in `src/app/core/auth.service.ts` and component files to match your API HTTPS port.
4. `npm start` and browse to `http://localhost:4200`.

This is a starter UI shell. Add the login page/token expiry handling, route guards, typed API models, Reactive Forms, create/detail screens, action forms, attachment progress/scan status, history timeline and robust error handling before pilot use. Session storage is used for the sample access token; consider a BFF/secure HttpOnly cookie architecture for higher-risk deployments.
\nDemo accounts: `requester`, `technician`, `supervisor` / `ChangeMe!2026`. The login screen stores the sample bearer token in sessionStorage.\n
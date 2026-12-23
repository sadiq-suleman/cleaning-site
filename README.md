# Sam’s Cleaning

Extract the ZIP. Open public/index.html to preview locally. All front-end assets are included. The contact fallback opens a draft in the visitor’s email app. They must send it themselves.

## Launch checklist

1. Edit public/config.js. Confirm the recipient email, replace the sample phone, verify service areas and approve the sample CAD tiers. Each row gives the inclusive upper square footage, residential visit price (null for hourly), and hourly price per cleaner. The same table runs the calculator and server. Listed flat prices are the entire charge. No extra tax is added. Edit service text and checklists in public/app.js.
2. Install Node.js 22 or newer. From the extracted folder run npm ci and then node server.cjs. Visit http://localhost:3000. The HTML is already built. Only run node build.cjs to regenerate page shells after changing build.cjs.
3. For local integrations copy .env.example to .env alongside server.cjs. Restart after changes. For hosting use a Node web service with npm ci as build command and node server.cjs as start command. Set SITE_URL to your exact public HTTPS origin. Keep all secrets in private host environment variables. Only public/ contains browser files.
4. For direct delivery set SMTP_URL to your provider’s SMTP connection string (for example smtps://USER:PASSWORD@smtp.example.com:465 with credentials URL-encoded) and MAIL_FROM to a verified sender address. Test receipt and reply-to. Without these settings or on failure, the form offers an email draft.
5. Set STRIPE_SECRET_KEY to your Stripe test secret. Test a flat-rate visit after confirming the appointment manually. Check the amount and customer in Stripe Dashboard and try cancellation before switching to a live secret. Only enable payments after approving rates. The customer enters email at Checkout. Reconcile each payment in Dashboard against the agreed size, customer and appointment before dispatch. The return page checks the session directly, but customers may close it. There is no automated scheduling, order database or webhook fulfilment. Hourly jobs are quoted and invoiced manually.
6. Configure spam protection and rate limiting at your hosting provider. The built-in limit is 30 requests per minute per connecting IP, which can be shared behind a reverse proxy.


# ARTNESE Studio — Digital Store

A responsive static storefront starter for ARTNESE Studio.

## Included
- Playful cream / pastel visual identity
- Responsive homepage and category filters
- Five sample digital product listings
- Working shopping bag (client-side demo)
- FAQ and studio introduction
- Netlify deployment configuration
- Secure server-side ToyyibPay integration scaffold

## Preview locally
Run a local static server from this folder, for example:

```bash
python3 -m http.server 8080
```

Then open http://localhost:8080.

## Deploy to Netlify
1. Create a GitHub repository and upload this project.
2. In Netlify, choose **Add new site → Import an existing project**.
3. Connect the repository and deploy. No build command is required.
4. Netlify will publish the site on a free `*.netlify.app` subdomain.

## ToyyibPay integration status
The storefront is currently a front-end prototype. It does **not** collect payments or deliver files yet.
After ToyyibPay approves the merchant account:
1. Add the required environment variables in Netlify:
   - `TOYYIBPAY_SECRET_KEY`
   - `TOYYIBPAY_CATEGORY_CODE`
   - `TOYYIBPAY_BASE_URL` (use the API base URL specified by ToyyibPay for your account)
   - `SITE_URL`
2. Complete and test the Netlify Functions using the current ToyyibPay API documentation.
3. Create server-side order records, verify payment status/hash with ToyyibPay, and only then issue time-limited download links and send email.
4. Never place secret keys in browser JavaScript or commit them to GitHub.

The included function files are secure integration placeholders, not a live payment gateway. The exact API request fields and callback verification must be implemented against the current ToyyibPay documentation and account credentials before launch.

## Product setup
Edit the `PRODUCTS` array in `script.js` to change sample names, prices, descriptions and categories. Replace the CSS-generated covers with real product artwork when ready.

## Before public launch
- Replace sample products and prices with real products.
- Add contact details, refund policy, privacy policy and terms of use.
- Add product-specific usage/licensing terms.
- Connect and test payment, email delivery and secure downloads.
- Test the full purchase flow on mobile and desktop.

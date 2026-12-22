# DWH Cloudflare rebuild
Independent static frontend and Worker contact API. Existing Next.js app is untouched.

From this directory: npm install; npx wrangler login; npx wrangler secret put RESEND_API_KEY; npx wrangler secret put CONTACT_TO; npx wrangler secret put CONTACT_FROM; npm run deploy.

Use a verified sender domain in Resend for CONTACT_FROM and your actual recipient for CONTACT_TO. Configure secrets in Cloudflare rather than committing them. Test a real enquiry after deployment. The form fails closed when email delivery is not configured. For Git integration, set root directory to cloudflare-site and deploy command to npx wrangler deploy. This standalone marketing site does not include the legacy admin portal, blog or 3D demo.
# Myarux website

A responsive website for Myarux built with HTML, CSS, JavaScript, Tailwind CDN, GSAP, Lenis and Three.js.

## Run locally
1. Open this folder in VS Code.
2. Use the Live Server extension to serve `index.html`.
3. An internet connection is required for the external libraries, Google Fonts and EmailJS.

## Contact form (EmailJS)
The form is wired to the EmailJS public key, service ID and template ID supplied by the site owner.

Before going live, open the EmailJS dashboard and verify the template configuration:
- Set the template recipient to the Myarux inbox (`myarux0105@gmail.com`).
- Include the template variables `from_name`, `from_email`, `reply_to`, `phone`, `selected_package` (or `package`) and `message`.
- Enable/configure EmailJS's autoresponder so the visitor receives a separate acknowledgement at `client_email` (or configure the template's auto-reply recipient using that variable).
- Test both the owner notification and customer auto-reply using a real test enquiry.

The browser public key is designed to be exposed in frontend code. Restrict the EmailJS allowed origins/domains to `myarux.in` and your staging domain in the EmailJS dashboard. Add CAPTCHA / abuse protection and monitor EmailJS usage. Never put a private email-service credential in frontend code.

## SEO
- `robots.txt` points crawlers to `sitemap.xml`.
- The homepage includes canonical, Open Graph, Twitter and JSON-LD organization/service metadata.
- Submit `https://myarux.in/sitemap.xml` in Google Search Console and Bing Webmaster Tools.
- Add dedicated crawlable URLs and unique content for individual services, locations and case studies as the site grows. Ranking at the top for competitive terms cannot be guaranteed by code changes alone.

## Before publishing
- Confirm the EmailJS template and auto-reply are configured in the dashboard.
- Confirm all phone/email details, prices, package scope and client project permissions.
- Replace testimonial placeholders with genuine approved reviews, or remove the testimonials section.
- Keep DNS, hosting, HTTPS, backups and server-side protections configured with your hosting provider.
# Myarux-

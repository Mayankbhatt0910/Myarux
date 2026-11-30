# EmailJS setup (do this in your EmailJS dashboard — not uploaded to the website)

The website already sends: public key `FI6P3hP3xaW9MKRgF`, service `service_ifblqep`, template `template_b8op1ls`.
Keep this file out of your upload (it is only for you).

## Variables the website sends
from_name, name, to_name, from_email, email, reply_to, client_email, phone, company, service, budget,
selected_package, package_price, package_includes, maintenance, domain_note, message, title, subject, time, submitted_at

## OPTION A (recommended): one template, notification to you + built-in Auto-Reply to the client
1. Email Templates > template_b8op1ls > **Settings** tab
   - To Email: **type your own inbox address** (not a variable)
   - From Name: `Myarux Website`
   - Reply To: `{{reply_to}}`
   - Subject: `New enquiry: {{selected_package}} from {{from_name}}`
2. **Content** tab (paste):
   New website enquiry — {{time}}
   Name: {{from_name}} | Email: {{reply_to}} | Phone: {{phone}}
   Company: {{company}} | Service: {{service}} | Budget: {{budget}}
   Package: {{selected_package}} ({{package_price}})
   Includes: {{package_includes}}
   Details: {{message}}
3. **Auto-Reply** tab > turn ON
   - To Email: `{{reply_to}}`   From Name: `Myarux`   Reply To: your inbox address
   - Subject: `We received your enquiry, {{from_name}}`
   - Content:
     Hi {{from_name}}, thank you for contacting Myarux. We received your enquiry for the {{selected_package}} package and will reply soon.
     Note: maintenance is {{maintenance}}. {{domain_note}}.
     Your details: {{message}}

## OPTION B (if Auto-Reply is locked on your plan): one email to the client + a copy to you
Template > Settings: To Email `{{to_email}}`, **Bcc: your own inbox address**, Reply To `{{reply_to}}`,
Subject `We received your enquiry, {{from_name}}`. Use the Auto-Reply wording above as the Content.
(The client and you both get the same email; you see their phone, company and budget in it.)

## Also check
- Email Services > service_ifblqep is **Connected** (Gmail often needs reconnecting: error 412).
- Account > Security: add allowed origin `myarux.in` (and `127.0.0.1` while testing).
- Template > "Test it" button, then the **Email History** page shows the exact error for any failed send.

## Error codes shown on the contact form
400 wrong service/template ID or bad variable | 403 domain not allowed in Security | 412 Gmail needs reconnect
422 "recipient address is empty" (To Email field is wrong) | 429 too many sends (free plan is about 200/month)

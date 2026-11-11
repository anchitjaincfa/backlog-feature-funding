# Production migration

The demo moves no money. A production pilot requires Postgres tables for organizations, memberships, campaigns, campaign versions, pledges, payment events, ledger entries, updates, and audit logs. Every record carries an organization ID. Authorization resolves membership server-side. Financial and audit records are append-only.

Use Stripe Connect with each SaaS vendor as merchant of record; Backlog must not hold customer funds. At pledge time create a SetupIntent on the vendor connected account. At the goal create idempotent off-session PaymentIntents. Handle bank authentication and declines. If collections fall below the goal after a seven-day retry window, refund collections and fail the campaign.

Webhook processing verifies signatures, deduplicates event IDs, and writes events before mutation. Campaign totals reconcile from paid pledges and ledger records.

Credit belongs to the contributing company, is 1:1, non-transferable, non-cash, and does not expire in the proposed pilot. Shipment creates one append-only credit entry per paid pledge with an idempotency key. Vendor billing applies it to future invoices.

Before live payments: legal review for prepaid credit, refunds, taxes, chargebacks, insolvency, and unclaimed-property obligations; deadline jobs; webhook retries; reconciliation; role-based access; audit events; rate limits; secure cookies; origin checks; CSP; HSTS; and Vercel secret management.

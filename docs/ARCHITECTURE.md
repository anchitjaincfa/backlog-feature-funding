# Architecture

The interactive MVP is dependency-free HTML, CSS, and JavaScript. It uses versioned browser-local state, relative seed dates, integer cents, responsive layouts, keyboard-visible focus states, and no payment-data fields. GitHub Actions runs domain tests and a trust-copy policy check. Vercel serves the static artifact directly.

The production lifecycle is draft to live to funded to building to shipped. Live campaigns may fail at the deadline or be cancelled. Cancellation after funding requires a refund workflow. Overdue is a derived condition, not a lifecycle state.

The prototype optimizes for fast product validation. Production persistence and payment boundaries are documented separately.

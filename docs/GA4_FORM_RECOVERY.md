# GA4 form recovery — review before production

Status: local code and automated tests verified; no production rollout or GTM/GA4 configuration change.

## Behavior

- Waitlist rejects invalid input, upstream non-2xx, network/timeout, non-JSON and missing/false acknowledgement responses. Success requires JSON `{ "success": true }` from the upstream.
- Preserves the existing `type: assignment` upstream discriminator. Incoming data cannot override this value or the server timestamp. Subscriber/upstream response logging is removed.
- An accepted save emits `generate_lead` for GA4, then the existing Google Ads conversion destination. Events are in the submit handler, not a success-state effect.

- Synchronous in-flight/accepted guards prevent double submission within the mounted form; no automatic retries. This is not distributed server-side idempotency across reloads or network-uncertain retries.
- New analytics parameters are fixed form ID and normalized language only; no name, email, company, program title, form payload, URL or invented GA4 revenue.
- GA4 destination is explicit via send_to. Existing Google tag loader is reused, config uses send_page_view=false. No new global page-view installation.
- The new business events run only on the production apex/www hosts in production mode; preview, localhost and CMS paths are excluded. Existing unrelated page/event collection and consent settings are unchanged.
- Measurement failure cannot change an accepted form into a failed submission.
- No manual form_submit is added: enhanced-measurement form attempts must not be duplicated or treated as confirmed saves. These site forms do not create a TruOpt product account or complete a paid purchase; sign_up/purchase are not fabricated.

## Validation

- 42 Vitest tests pass: explicit acknowledgement, API input/status boundaries, actual React form, retry/failure handling, duplicate submits, destination/privacy, and a real form → real route → stub upstream → real analytics helper test.
- `npm run typecheck`, scoped ESLint and diff whitespace checks pass.
- Full production build passes with system TLS certificates enabled for Google Fonts: NEXT_TURBOPACK_EXPERIMENTAL_USE_SYSTEM_TLS_CERTS=1 NEXT_TELEMETRY_DISABLED=1 npm run build.

Tests use isolated DOM and mocked upstreams/gtag queues. They do not submit customer data, write real Sheets rows, contact Google Analytics collection, create accounts or process payments. They are not a substitute for staging/DebugView verification.

## Release gates

1. Inspect the actual upstream Apps Script response contract. It must return JSON `{ "success": true }` **only after persisting** the record, and false/error on failure. An HTML/login or different legacy response intentionally fails closed. This contract has not been verified by a production POST, so deployment must wait for that verification or an isolated staging endpoint.
2. In staging, use a test form sink and test GA4 property/collector. Confirm accepted save=one business event, rejected/uncertain save=no business event; simulate double-click, retry, blocked tag and slow response. Production host gating deliberately suppresses these new events in ordinary preview builds; do not bypass it against the live GA4 property.
3. After approval and controlled rollout, verify real collection in Tag Assistant/DebugView and equal-period GA4 UI/API. Mark generate_lead as a key event only after its meaning and delivery are verified; keep newsletter subscriptions separate. No Admin changes are part of this branch.
4. Real TruOpt app sign_up and verified payment purchase require a separate application change and payment deduplication plan. No app or API product repository is changed here.

Rollback: revert this branch's code commit and deploy the prior production revision after approval. No Google tags, data filters, paid services, existing connections or CEO schedules are changed by this branch.

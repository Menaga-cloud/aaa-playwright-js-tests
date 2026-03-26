# Decision Log

- **Scope & Timebox:** Implemented a small, focused Playwright JavaScript test suite covering API and UI smoke flows. Kept work within a tight scope for rapid delivery.
- **Test selection:** Chosen endpoints on Restful Booker: create booking and get booking, plus negative/ boundary checks to exercise validation and error handling.
- **Tech stack:** Playwright Test for both UI and API to keep stack minimal and reuse runner features (fixtures, reporters, request API). AJV used for JSON Schema validation.
- **Data strategy:** Parameterized booking creation using `test-data/bookings.json`. Tests create ephemeral bookings; no teardown needed as API is public.
- **Stability:** Explicit waits (load state, visible) used in UI Page Objects; Playwright artifact captures configured for failure.
- **Next steps:** add auth/update/delete booking tests, CI pipeline, more resilient locators and retries for flaky network.

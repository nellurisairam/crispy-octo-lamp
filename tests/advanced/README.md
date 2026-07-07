Advanced Playwright tests — portfolio snippets

This folder contains five advanced test examples intended to demonstrate skills expected of a 5-year automation engineer. Each file shows a pattern you can highlight in your portfolio.

1) API test — `api_request.spec.ts`
- Purpose: show how to test backend APIs using Playwright’s `request` fixture (HTTP assertions, JSON validation).
- Skills demonstrated: API contracts, status-code checks, JSON schema/key assertions, resilient assertions.
- Run: `npx playwright test tests/advanced/api_request.spec.ts --reporter=list`

2) Network mocking — `network_mocking.spec.ts`
- Purpose: demonstrate request interception and response `fulfill()` for deterministic testing and edge-case simulation.
- Skills demonstrated: request routing, stubbing third-party responses, testing UI behavior for specific payloads.
- Run: `npx playwright test tests/advanced/network_mocking.spec.ts --reporter=list`

3) Parametrized smoke checks — `parametrized.spec.ts`
- Purpose: data-driven smoke tests across multiple paths to quickly validate site surface area.
- Skills demonstrated: data-driven tests, handling redirects/404s gracefully, concise smoke-suite design.
- Run all: `npx playwright test tests/advanced/parametrized.spec.ts --reporter=list`

4) Accessibility check — `accessibility.spec.ts`
- Purpose: simple accessibility landmark verification (robust DOM-based check to avoid environment flakiness).
- Skills demonstrated: basic accessibility validation, use of Playwright locators, prioritizing reliable assertions.
- Run: `npx playwright test tests/advanced/accessibility.spec.ts --reporter=list`

5) Visual sanity check — `visual_regression.spec.ts`
- Purpose: capture full-page screenshot and assert basic visual stability (sanity check for CI). For strict visual regression use `toMatchSnapshot` with committed baselines.
- Skills demonstrated: screenshot capture, snapshot-based comparisons, baseline management, CI artifact handling.
- Run: `npx playwright test tests/advanced/visual_regression.spec.ts --reporter=list`

Common run & debug tips
- Run entire advanced suite: `npx playwright test tests/advanced --reporter=list`
- Run a single test in headed mode: `npx playwright test <file> --headed`
- Record traces on failure: `npx playwright test --trace=on-first-retry` and inspect with `npx playwright show-trace <trace.zip>`
- Save and view snapshots: Playwright will write actual images on first run; commit stable baselines into the repo for CI visual comparisons.

Suggested portfolio text (short):
"Advanced Playwright suite demonstrating API integration testing, network stubbing, data-driven smoke checks, accessibility verification and visual checks — designed to run in CI with traces and snapshot baselines."

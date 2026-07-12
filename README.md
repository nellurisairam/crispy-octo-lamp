# Playwright + TypeScript Automation Suite

This repository contains an end-to-end test suite built with Playwright and TypeScript. It includes a smoke suite for the Playwright website, a broader regression suite, and several advanced examples covering UI interactions, file handling, network mocking, accessibility, API requests, parameterized tests, and visual regression.

## Prerequisites

- Node.js 18 or newer
- npm

## Setup

From the project root, install dependencies and browser binaries:

```powershell
cd c:\Automation_FT_Playwright
npm install
npx playwright install
```

## Available test scripts

The following scripts are defined in package.json:

```powershell
npm test                 # run the full Playwright suite
npm run test:headed      # run tests in headed mode
npm run test:debug       # run tests in debug mode
npm run test:smoke       # run the interview smoke suite
npm run test:interview   # run the interview suite
npm run test:regression  # run the regression suite
```

## Project structure

```text
.
├── package.json
├── playwright.config.ts
├── tsconfig.json
├── tests/
│   ├── example.spec.ts
│   ├── interview.spec.ts
│   ├── test2.spec.ts
│   ├── test3.spec.ts
│   ├── test4.spec.ts
│   ├── test5.spec.ts
│   ├── test6.spec.ts
│   ├── test7.spec.ts
│   ├── test8.spec.ts
│   ├── test9.spec.ts
│   ├── test10.spec.ts
│   ├── advanced/
│   │   ├── accessibility.spec.ts
│   │   ├── api_request.spec.ts
│   │   ├── network_mocking.spec.ts
│   │   ├── parametrized.spec.ts
│   │   └── visual_regression.spec.ts
│   └── fixtures/
```

## Configuration highlights

- Test directory: tests
- Base URL: https://playwright.dev
- Default browser project: Desktop Chromium
- Screenshots are captured on failure
- Traces are retained on failure

## Example usage

Run a single spec file:

```powershell
npx playwright test tests/interview.spec.ts
```

Run with a specific reporter:

```powershell
npx playwright test --reporter=line
```

## Jenkins CI/CD

A Docker-based Jenkins pipeline is included in [Jenkinsfile](Jenkinsfile), with container setup defined in [Dockerfile](Dockerfile). Create a Pipeline job in Jenkins and point it to this repository to:

- build and run the job inside a Docker container
- install Node.js dependencies
- install the Playwright browser binaries
- run the smoke suite
- publish the Playwright HTML report and test artifacts

### Jenkins job setup

- Create a new Pipeline job
- Set the repository URL to this project
- Use the existing [Jenkinsfile](Jenkinsfile)
- Ensure the Jenkins agent has Docker available

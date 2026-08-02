# Playwright Automation

## GitHub Actions Pipeline

The project uses GitHub Actions to run Playwright tests.

### Workflow Trigger

- Changed the workflow to use `workflow_dispatch`.
- Tests run only when triggered manually from the GitHub Actions page.
- Removed automatic execution on `push` and `pull_request`.

```yaml
on:
  workflow_dispatch:
```

**Reason**
- Gives better control over when the pipeline runs.
- Prevents unnecessary executions.

---

## Runner

```yaml
runs-on: ubuntu-latest
```

**Reason**
- Uses GitHub-hosted Ubuntu virtual machine for every workflow run.

---

## Checkout Repository

```yaml
uses: actions/checkout
```

**Reason**
- Downloads the repository code onto the runner.
- Required before running any commands.

---

## Setup Node.js

```yaml
uses: actions/setup-node
```

```yaml
with:
  node-version: 24
  cache: npm
```

**Changes**
- Node.js version set to **24**.
- Enabled **npm cache**.

**Reason**
- Installs the required Node.js version.
- npm cache speeds up dependency installation in future workflow runs.

---

## Install Dependencies

```bash
npm ci
```

**Reason**
- Installs dependencies from `package-lock.json`.
- Provides a clean and reproducible installation.

---

## Cache Playwright Browsers

```yaml
uses: actions/cache
```

Cache location:

```text
~/.cache/ms-playwright
```

**Reason**
- Prevents downloading Playwright browsers on every workflow run.
- Speeds up execution.

---

## Install Playwright Browsers

```bash
npx playwright install --with-deps
```

**Reason**
- Installs Chromium, Firefox and WebKit.
- `--with-deps` installs required Linux system libraries needed by browsers.

---

## Run Tests

```bash
npx playwright test
```

**Reason**
- Executes all Playwright tests.

---

## Upload HTML Report

```yaml
uses: actions/upload-artifact
```

Uploads:

```text
playwright-report/
```

**Reason**
- Makes the HTML report available for download from GitHub Actions.

---

## Artifacts

- Artifacts are available under:

```
Repository
→ Actions
→ Workflow Run
→ Artifacts
```

- Artifacts are not stored in the repository.
- They are stored separately by GitHub.

---

## Artifact Retention

```yaml
retention-days: 30
```

**Reason**
- Keeps artifacts for 30 days.
- After that GitHub deletes them automatically.

If not specified, GitHub uses the repository default retention period.

---

## GitHub Cache

Cached items:

- npm packages
- Playwright browsers

**Reason**
- Reduces download time.
- Speeds up future workflow executions.

Cache storage is managed by GitHub and can be viewed under:

```
Repository
→ Settings
→ Actions
→ Caches
```

---

## Post Steps

The following steps are added automatically by GitHub Actions:

- Post Cache Playwright Browsers
- Post Setup Node.js
- Post Checkout Repository

**Reason**
- Save caches if needed.
- Clean up temporary files.
- Remove temporary credentials.

These steps are not written manually in the workflow.

---

## Workflow Execution Flow

```
Set up Job
      ↓
Checkout Repository
      ↓
Setup Node.js
      ↓
Restore Browser Cache
      ↓
Install Dependencies
      ↓
Install Playwright Browsers
      ↓
Run Playwright Tests
      ↓
Upload HTML Report
      ↓
Save Browser Cache
      ↓
Save npm Cache
      ↓
Cleanup
      ↓
Complete Job
```

---

## Notes

- `node_modules` is **not committed** to Git.
- Playwright browsers are **cached**, not committed.
- HTML reports are uploaded as **artifacts**.
- Every workflow runs on a **new GitHub-hosted virtual machine**.
- Caching reduces download time but does not replace `npm ci` or `npx playwright install --with-deps`.
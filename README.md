# 🎭 Restaurantware Playwright Automation Framework

![Playwright](https://img.shields.io/badge/Playwright-1.44.0-06B6D4?style=for-the-badge&logo=playwright)
![TypeScript](https://img.shields.io/badge/TypeScript-5.4.5-3178C6?style=for-the-badge&logo=typescript)
![Node.js](https://img.shields.io/badge/Node.js-18+-339933?style=for-the-badge&logo=node.js)
![GitHub Actions](https://img.shields.io/badge/CI-GitHub_Actions-2088FF?style=for-the-badge&logo=github-actions)

> **Automated smoke testing framework for [restaurantware.com](https://www.restaurantware.com)**
> Built with Playwright + TypeScript using Page Object Model (POM) design pattern.

---

## 📋 Table of Contents

- [About the Project](#about-the-project)
- [Project Structure](#project-structure)
- [Tech Stack](#tech-stack)
- [Test Cases](#test-cases)
- [Getting Started](#getting-started)
- [Running Tests](#running-tests)
- [Reports](#reports)
- [Author](#author)

---

## 📖 About the Project

This framework automates smoke testing for the Restaurantware e-commerce website.
It verifies that critical navigation links and pages are working correctly
after every deployment using a clean, maintainable Page Object Model architecture.

**What it tests:**
- ✅ Homepage loads successfully
- ✅ All navigation links work (no broken links)
- ✅ Rewards page is accessible
- ✅ Contact page is accessible
- ✅ Orders page is accessible
- ✅ Generates Excel report of all link statuses

---

## 📁 Project Structure

```
my-new-playwright-project/
│
├── 📂 pages/
│   └── HomePage.ts              ← Page Object — all homepage actions
│
├── 📂 tests/
│   ├── example.spec.ts          ← Sample test
│   └── smoke/
│       └── homepage-links.spec.ts ← Main smoke tests (TC01–TC03)
│
├── 📂 utils/
│   ├── linkChecker.ts           ← Checks if a URL returns 200 OK
│   └── excelReporter.ts         ← Generates Excel report of link results
│
├── 📂 .github/
│   └── workflows/
│       └── playwright.yml       ← CI/CD — runs tests on every push
│
├── playwright.config.ts         ← Playwright configuration
├── package.json                 ← Dependencies and run scripts
├── .gitignore                   ← Files excluded from GitHub
└── README.md                    ← This file
```

---

## 🛠 Tech Stack

| Technology | Version | Purpose |
|---|---|---|
| [Playwright](https://playwright.dev) | 1.44.0 | Browser automation |
| [TypeScript](https://typescriptlang.org) | 5.4.5 | Type-safe test code |
| [Node.js](https://nodejs.org) | 18+ | Runtime environment |
| [ExcelJS](https://github.com/exceljs/exceljs) | Latest | Excel report generation |
| [GitHub Actions](https://github.com/features/actions) | - | CI/CD pipeline |

---

## 🧪 Test Cases

| ID | Test Name | What It Verifies | Status |
|---|---|---|---|
| TC01 | Homepage loads successfully | Title, URL, no 404 | ✅ Active |
| TC02 | No broken links on homepage | Checks first 50 links | ✅ Active |
| TC03 | All links return 200 OK | Status code + Excel report | ✅ Active |

### Test Suite: `🔥 Smoke Test — Restaurantware Homepage`

```
TC01 — Homepage should load successfully
TC02 — Homepage title should contain 'restaurantware'
TC03 — All homepage links should be working (no broken links)
         └── Generates: test-results/Homepage_Links_Report.xlsx
```

---

## 🚀 Getting Started

### Prerequisites

Make sure you have installed:
- [Node.js 18+](https://nodejs.org/en/download)
- [VS Code](https://code.visualstudio.com)
- [Git](https://git-scm.com/downloads)

### 1. Clone the repository

```bash
git clone https://github.com/preetamkumarjv-cmyk/restaurantware-playwright-tests.git
cd restaurantware-playwright-tests
```

### 2. Install dependencies

```bash
npm install
```

### 3. Install Playwright browsers

```bash
npx playwright install chromium
```

---

## ▶️ Running Tests

### Run all tests
```bash
npx playwright test
```

### Run with browser visible (headed)
```bash
npx playwright test --headed
```

### Run only smoke tests
```bash
npx playwright test tests/smoke/homepage-links.spec.ts --headed
```

### Run a specific test by ID
```bash
# Run only TC03
npx playwright test --grep "TC03" --headed

# Run only TC01
npx playwright test --grep "TC01" --headed
```

### Run on specific browser
```bash
npx playwright test --project=chromium
```

---

## 📊 Reports

### HTML Report
After running tests:
```bash
npx playwright show-report
```
Opens a detailed HTML report in your browser.

### Excel Report (Link Checker)
After TC03 runs, find the Excel report at:
```
test-results/Homepage_Links_Report.xlsx
```

The Excel report includes:

| S.No | Link Text | URL | Status Code | Result |
|---|---|---|---|---|
| 1 | Home | https://restaurantware.com | 200 | ✅ PASS |
| 2 | Shop | https://restaurantware.com/shop | 200 | ✅ PASS |
| 3 | Broken | https://... | 404 | ❌ FAIL |

---

## ⚙️ Configuration

Key settings in `playwright.config.ts`:

```typescript
timeout:           60_000,   // 60 seconds per test
retries:           1,         // Retry failed tests once
headless:          false,     // Show browser by default
waitUntil:         'domcontentloaded', // Don't wait for networkidle
screenshot:        'only-on-failure',  // Auto screenshot on fail
video:             'retain-on-failure' // Auto video on fail
```

---

## 🔄 CI/CD Pipeline

Tests run automatically on **every push to GitHub** via GitHub Actions.

```yaml
Trigger:  push to main branch
Browser:  Chromium (headless)
Report:   HTML report uploaded as artifact
```

View runs at:
```
https://github.com/preetamkumarjv-cmyk/restaurantware-playwright-tests/actions
```

---

## 🐛 Common Issues & Fixes

| Error | Cause | Fix |
|---|---|---|
| `networkidle timeout` | Site has ongoing requests | Change to `domcontentloaded` |
| `getAllLinks is not a function` | Method missing in HomePage.ts | Add `getAllLinks()` method |
| `Cannot find module` | Missing npm package | Run `npm install` |
| `Browser not found` | Playwright browsers not installed | Run `npx playwright install` |

---

## 📁 .gitignore

The following are excluded from GitHub:
```
node_modules/       ← Too large to upload
test-results/       ← Generated locally
playwright-report/  ← Generated locally
screenshots/        ← Generated locally
.env                ← Contains secrets
```

---

## 👤 Author

**Preetam Kumar J V**
- 💼 Quality Analyst Lead
- 📧 preetamkumarjv@gmail.com
- 🔗 [LinkedIn](https://linkedin.com/in/preetamkumar-jv/)
- 🐙 [GitHub](https://github.com/preetamkumarjv-cmyk)

---

## 📄 License

This project is for internal QA automation purposes.

---

*Built with ❤️ using Playwright + TypeScript*

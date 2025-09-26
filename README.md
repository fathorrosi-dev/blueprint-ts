# Production-Ready TypeScript Template

A modern, opinionated, and production-ready template for TypeScript/JavaScript projects. This repository is pre-configured with a strict and powerful toolchain for ensuring code quality, consistency, and maintainability.

## ✨ Features

- **Modern Tooling**: Configured with the latest industry-standard tools.
- **Strict & Opinionated**: Enforces best practices for code quality and style.
- **Automation**: Git hooks via Husky and Lint-Staged automate quality checks.
- **Future-Proof**: Uses ESLint 9's modern "flat config" (`eslint.config.js`).
- **TypeScript Ready**: Robust TypeScript setup with strict type checking.
- **Developer Experience**: Optimized for IDE integration (especially VS Code).

### Included Tools

| Tool            | Version       | Description                                           |
| --------------- | ------------- | ----------------------------------------------------- |
| **Node.js**     | `18+` / `20+` | JavaScript runtime environment.                       |
| **TypeScript**  | `^5.5.4`      | Statically typed superset of JavaScript.              |
| **ESLint**      | `^9.8.0`      | Pluggable linter for identifying and fixing problems. |
| **Prettier**    | `^3.3.3`      | Opinionated code formatter.                           |
| **Husky**       | `^8.0.3`      | Git hooks to automate tasks.                          |
| **Lint-Staged** | `^15.2.7`     | Run linters on staged files before commit.            |

## 🚀 Getting Started

### Prerequisites

- **Node.js**: `v18.x` or `v20.x` (LTS versions recommended).
- **npm** (or `pnpm`/`yarn`).
- **Git**.
- **VS Code** (recommended) with the [ESLint](https://marketplace.visualstudio.com/items?itemName=dbaeumer.vscode-eslint) extension.

### Installation

1. **Clone the template:**
   Click the "Use this template" button on GitHub or clone the repository locally:

   ```bash
   git clone [https://github.com/your-username/your-repo-name.git](https://github.com/your-username/your-repo-name.git)
   cd your-repo-name
   ```

2. **Install dependencies:**

   ```bash
   npm install
   ```

3. **Initialize Git hooks:**
   The `prepare` script in `package.json` runs automatically after `npm install` and sets up Husky's Git hooks. You can also run it manually:

   ```bash
   npm run prepare
   ```

### Verification

To ensure everything is working correctly:

1. **Make a change**: Open `src/index.ts` and add a new line or modify existing code.
2. **Stage the file**: `git add src/index.ts`
3. **Try to commit**: `git commit -m "test: verify lint-staged"`

The `pre-commit` hook will trigger `lint-staged`, which will automatically format and lint your staged files. If there are any linting errors that cannot be fixed automatically, the commit will be aborted.

## Usage

### Available Scripts

This template comes with several pre-configured npm scripts:

- `npm run lint`: Lint the entire project.
- `npm run lint:fix`: Lint and automatically fix fixable issues.
- `npm run format`: Format the entire project with Prettier.
- `npm run check-types`: Run the TypeScript compiler to check for type errors without emitting files.

### IDE Integration (VS Code)

For the best developer experience, this project includes recommended VS Code settings and extensions (`.vscode/`).

1. **Install Recommended Extensions**: When you open the project, VS Code should prompt you to install the recommended extensions listed in `.vscode/extensions.json`. If not, open the command palette (`Ctrl+Shift+P`) and select "Extensions: Show Recommended Extensions".
2. **Enable Format on Save**: The `.vscode/settings.json` file configures the editor to automatically format files on save using Prettier and ESLint.

## ⚙️ Configuration Details

### ESLint Flat Config (`eslint.config.js`)

This project uses ESLint's new "flat config" format, which is the default in ESLint v9.

**Key Concepts:**

- **ESM Syntax**: The config file is an ES module (`export default [...]`).
- **Configuration Array**: The file exports an array of configuration objects.
- **Order Matters**: Configurations are applied sequentially. The last configuration in the array that matches a file wins, making it perfect for overrides. `eslint-config-prettier` **must** be the last item to disable conflicting rules correctly.
- **Glob-based**: Configuration objects use `files` and `ignores` properties to target specific files.

**Customization:**

- **Adding Rules**: Modify the `rules` object within the relevant configuration block in `eslint.config.js`.
- **Ignoring Files**: Add new patterns to the global `ignores` array at the top of the file.

### Prettier (`.prettierrc.js`)

All Prettier options are defined in `.prettierrc.js`. This file is intentionally kept simple to leverage Prettier's opinionated nature.

### TypeScript (`tsconfig.json`)

The `tsconfig.json` is configured for a modern, strict project. Key settings include `strict: true` and `module: NodeNext` for proper ES module support in Node.js. A separate `tsconfig.eslint.json` is used to allow ESLint to parse configuration files as well.

## 🔗 Git Hooks & Workflow

- **Husky**: Manages Git hooks. The configuration is in the `.husky/` directory.
- **`pre-commit` hook**: Before you commit, Husky runs the `pre-commit` script.
- **Lint-Staged**: This script (`.lintstagedrc.js`) ensures that only the files you have staged (`git add ...`) are linted and formatted. This is much faster than running on the entire codebase and prevents you from committing code that violates the project's style guides.

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository.
2. Create a new branch (`git checkout -b feature/your-feature`).
3. Make your changes and commit them (`git commit -m 'feat: Add some feature'`).
4. Push to the branch (`git push origin feature/your-feature`).
5. Open a Pull Request.

Please ensure your code adheres to the linting and formatting rules. The pre-commit hooks will help enforce this.

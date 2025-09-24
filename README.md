# OpenLingo

OpenLingo is an open-source language learning platform inspired by modern apps like Duolingo. It couples a React web experience with a React Native mobile app so learners can switch devices without losing momentum. The initial release focuses on English, Chinese, Portuguese, Italian, and Spanish, while keeping the architecture open to new languages and lesson types.

## Features
- Responsive React web dashboard with featured lessons, streak tracking, and daily challenges
- Expo-powered React Native app with navigation-ready lesson views and progress snapshots
- Shared TypeScript package for lesson metadata and progress models to stay in sync across clients
- Clean, minimal UI designed to be intuitive without tutorials, emphasizing quick actions and readable metrics
- Testing and linting scaffolds so contributors can iterate confidently

## Project structure
```
openlingo/
+-- apps/
¦   +-- web/            # React + Vite web client
¦   +-- mobile/         # Expo React Native client
+-- packages/
¦   +-- shared/         # Shared TypeScript models and seed content
+-- package.json        # npm workspaces configuration
+-- tsconfig.base.json  # Shared TypeScript compiler options
+-- README.md
```

## Getting started

### Prerequisites
- Node.js 18 or newer (bundled npm 9+ recommended)
- Expo CLI (`npm install -g expo-cli`) if you plan to run the mobile app locally
- iOS Simulator, Android Emulator, or Expo Go for on-device testing (optional)

### Install dependencies
```bash
npm install
```

### Run the web app
```bash
npm run web:dev
```
The Vite dev server defaults to http://localhost:5173.

### Run the mobile app
```bash
npm run mobile:start
```
Follow the Expo CLI instructions to launch iOS, Android, or web previews.

### Linting and tests
```bash
npm run web:lint     # web linting
npm run web:test     # web unit tests with Vitest
npm run mobile:lint  # mobile linting
```

## Design system highlights
- Inter as the primary font with generous spacing for clarity
- Soft gradients and rounded cards to echo a friendly learning environment
- Progress meters and streak badges surfaced consistently across surfaces
- Component structure (`LessonCard`, `ProgressCard`, `DailyChallenge`) keeps features modular and extendable

## Contributing
Contributions are welcome. Whether you want to add content or improve the platform experience, follow the workflow below.

1. **Fork** the repository to your GitHub account.
2. **Clone** your fork locally and add the original repo as `upstream`:
   ```bash
   git clone https://github.com/<your-username>/openlingo.git
   cd openlingo
   git remote add upstream https://github.com/openlingo/openlingo.git
   ```
3. **Create a branch** for your work. Use a descriptive name and prefix it to indicate the change type:
   ```bash
   git checkout -b feature/add-french-language
   ```
   Common prefixes: `feature/`, `fix/`, `chore/`, `docs/`.
4. **Install dependencies** and run the appropriate app or tests for your change (`npm install`, then `npm run web:dev`, etc.). Keep commits focused and include tests or snapshots when they help reviewers.
5. **Stage and commit** your changes with a clear message:
   ```bash
   git add .
   git commit -m "feat: add french placement lessons"
   ```
6. **Sync with upstream** before opening your pull request to avoid conflicts:
   ```bash
   git fetch upstream
   git rebase upstream/main
   ```
7. **Push** your branch to your fork and open a pull request targeting `main` in the upstream repository. Fill in the PR template, describe the change, screenshots (if UI), and testing steps.
8. **Discuss and iterate** with maintainers. Update your branch as requested. Once approved, a maintainer will merge your PR.

### Contribution ideas
- Add lesson tracks for new languages or proficiency levels
- Improve exercises with richer prompts, audio hooks, or better progression logic
- Polish the UI/UX, animations, or accessibility for web and mobile
- Fix bugs, expand test coverage, or optimize build tooling

### Community guidelines
- Keep discussions respectful and inclusive
- Write descriptive commit messages and document architectural decisions
- Prefer TypeScript for shared logic and new modules
- Run linting and tests before submitting pull requests

Let us know what you are building in the discussion board and share feedback. Together we can help more learners explore languages with OpenLingo.

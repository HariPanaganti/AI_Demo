# AI_Demo · GitHub Actions and GitHub Pages

A small JavaScript greeting shows how a code change reaches a live website. [lib.js](lib.js) formats a name and falls back to “world” for blank input. The [tests](lib.test.js) check the helper, and the [site generator](scripts/build-site.mjs) uses it to write `_site/index.html`.

The [workflow](.github/workflows/ci-cd.yml) tests and builds pull requests targeting `main`. A push to `main` repeats those checks, packages the site and publishes it to GitHub Pages when Pages is configured.

## Project overview (step by step)

1. **Local work** — You change `lib.js`, tests, or `scripts/build-site.mjs`, then run `npm test` and `npm run build` on your machine.
2. **Publish changes** — You open or update a **pull request** against `main` (or push directly to `main`).
3. **Workflow starts** — GitHub runs `.github/workflows/ci-cd.yml` because of the `on:` triggers (`push` / `pull_request` to `main`).
4. **Continuous integration** — The **Test** job checks out the repo, installs Node dependencies, runs **`npm test`**, then runs **`npm run build`** so failures block the pipeline before anything is published.
5. **Gate on branch** — **Build site** and **Deploy to GitHub Pages** run only on a **`push` to `main`**, not on PRs alone, so merges to `main` are the release line.
6. **Build for hosting** — The **Build site** job produces the `_site` folder and uploads it with **`actions/upload-pages-artifact`**.
7. **Continuous deployment** — The **Deploy** job calls **`actions/deploy-pages`**, which publishes the artifact to **GitHub Pages** (after you enable Pages with source **GitHub Actions** in repo settings).
8. **Result** — The live URL appears on the workflow run and under **Settings → Pages**; visitors get the latest `main` build that passed tests.

## Takeaways

- **CI before CD** — Tests and build run on every relevant push and PR, so broken code is caught early and does not get deployed from `main`.
- **Branch policy** — Deploy jobs use `if:` conditions so only **`main`** (and only `push`, not mere PRs) triggers production publishing; PRs still get full CI feedback.
- **Job permissions** — Test, build and deploy run separately. The workflow declares `pages: write` and `id-token: write` at workflow level, so all three jobs inherit them.
- **Reproducible builds** — The same commands (`npm install`, `npm test`, `npm run build`) run locally and in CI; pin Node version in the workflow to match your team.
- **Extensible pattern** — Swap GitHub Pages for another target (container registry, S3, Kubernetes, etc.) by adding or replacing deploy jobs while keeping the test/build gate.

## What’s in the project

| Item | Purpose |
|------|--------|
| `lib.js` / `lib.test.js` | Tiny module + Node’s built-in tests (`node --test`) |
| `scripts/build-site.mjs` | Writes `_site/index.html` (used as the deployable site) |
| `.github/workflows/ci-cd.yml` | GitHub Actions pipeline |

## Prerequisites

- [Node.js](https://nodejs.org/) 18 or newer (CI uses 20)
- A GitHub account and a repository containing this code

## Run locally

```bash
npm install
npm test
npm run build
```

After `npm run build`, open `_site/index.html` in a browser, or serve the folder with any static server.

## Put the project on GitHub

1. Create a new repository on GitHub (empty or with this content pushed).
2. Push this project to the default branch named **`main`** (or change branch names in `.github/workflows/ci-cd.yml` to match yours).

## Enable GitHub Pages (required for deploy)

1. In the repo on GitHub: **Settings** → **Pages**.
2. Under **Build and deployment**, set **Source** to **GitHub Actions** (not “Deploy from a branch”).

The first successful deploy may prompt you to approve the **`github-pages`** environment; complete that if GitHub asks.

## How the pipeline behaves

- **Pull requests and pushes** to `main`: the **Test** job runs `npm install`, `npm test`, and `npm run build` so broken tests or builds fail early.
- **Push to `main` only** (not PRs): after tests pass, **Build site** uploads `_site` as a Pages artifact, then **Deploy to GitHub Pages** publishes it.

View runs under the repo’s **Actions** tab. After deploy, Pages shows a URL like `https://<user-or-org>.github.io/<repo>/` (exact URL is on the successful workflow run and under **Settings** → **Pages**).

## Customize the demo

- **Change triggers**: Edit `on:` in `ci-cd.yml` (e.g. add tags, other branches).
- **Deploy elsewhere**: Replace or add jobs (e.g. AWS S3, Azure Static Web Apps, Docker registry) and keep the `test` job as a gate.
- **Add a real app**: Point `npm run build` at your framework’s build output and set `upload-pages-artifact` `path` to that folder (e.g. `dist`).

## `ci_cd project.docx`

GitHub and this environment do not edit `.docx` files directly. Keep **README.md** as the master text; open your Word document and paste **Project overview (step by step)** and **Takeaways** (and any other sections you need) so the `.docx` matches the repo.

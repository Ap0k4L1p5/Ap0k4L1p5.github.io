# Specter for Ap0k4L1p5.github.io

This package adds two paths to your existing repository. The homepage opens in Specter. All five comparison designs are included. Keep the original `index.md`, `_config.yml`, `_layouts`, posts, walkthroughs and image folders in Git.

## 1. Install on a preview branch

These commands assume macOS or Linux, a ZIP saved in Downloads, and a fresh clone. If you already have a clean clone, start inside it with `git switch master`. If your browser extracted the ZIP automatically, keep the ZIP or copy both folders, including the hidden `.github` folder, into the repo root.

```bash
git clone https://github.com/Ap0k4L1p5/Ap0k4L1p5.github.io.git
cd Ap0k4L1p5.github.io
git switch master
git pull --ff-only
git switch -c specter-preview
unzip -n "$HOME/Downloads/Specter-GitHub-Pages.zip"
git status --short
git add .github/workflows/specter.yml _specter
git diff --cached --stat
git commit -m "Add Specter theme and GitHub Pages build"
git push -u origin specter-preview
```

Use GitHub Desktop if you prefer. Create the same branch, extract the ZIP into your repository, confirm both paths appear in Changes, commit and publish the branch. On Windows, PowerShell can extract it with `Expand-Archive -LiteralPath "$HOME\Downloads\Specter-GitHub-Pages.zip" -DestinationPath .` from the repository root. Never replace a workflow with the same name without reviewing it. Only stage the two package paths.

### Check the build before publishing

Open [Actions](https://github.com/Ap0k4L1p5/Ap0k4L1p5.github.io/actions) and look for **Specter Pages** on `specter-preview`. This branch runs the tests, Jekyll and static export, with placeholder snapshots and no HTB secret. The deploy job is skipped. No public preview URL is created.

In the run summary download the **github-pages** artifact. To inspect the real generated pages on macOS or Linux, run these commands in a new empty directory. Adjust the ZIP path if GitHub used a different download name.

```bash
unzip "$HOME/Downloads/github-pages.zip"
tar -xf artifact.tar
python3 -m http.server 8000 --bind 127.0.0.1
```

Open [localhost](http://127.0.0.1:8000/). Visit the WriteUp and Research menus and check your images and back links. The project expects the domain root. Double-clicking the HTML will not resolve root-relative assets.

## 2. Connect the badges

1. Retire the HTB token previously shared in chat. Create a fresh token in [HTB Labs settings](https://app.hackthebox.com/profile/settings) under **App Tokens**. If the private preview should stay synced, give it a separate fresh token in its own secret settings and redeploy it.
2. Open [GitHub Actions secrets](https://github.com/Ap0k4L1p5/Ap0k4L1p5.github.io/settings/secrets/actions). Select **New repository secret**. Name it `HTB_APP_TOKEN` and paste the raw token without the Bearer prefix. Save it only there. No token from ChatGPT is included in this ZIP.
3. TryHackMe uses your public profile. Optionally set the Actions **variable** `THM_PUBLIC_ID` to the numeric ID from its public badge embed. Leave it unset if unknown. HackerRank stays on Hackos. YesWeHack and Intigriti remain Undisclosed.
4. Keep repository write access limited to trusted collaborators. Review all workflow and updater changes before merging. Never paste your token into the browser console, Markdown, workflow YAML or a commit.

You can launch without a token. Unavailable values show **Snapshot**. The initial values are historical defaults. The build attempts to carry forward the previous public values on network or platform failures. Only validated numbers, labels, timestamps and snapshot flags are published at `/specter/badges.json`. No private preview backend is required.

## 3. Publish

1. Note your existing publishing source for rollback. Open [Settings → Pages](https://github.com/Ap0k4L1p5/Ap0k4L1p5.github.io/settings/pages) and set **Build and deployment → Source** to **GitHub Actions**. The package already contains a workflow. Skip any suggested starter workflow.
2. [Open a pull request](https://github.com/Ap0k4L1p5/Ap0k4L1p5.github.io/compare/master...specter-preview) from `specter-preview` into `master`, review the files and merge. This triggers the live build. If you enabled Pages after merging, use **Actions → Specter Pages → Run workflow** on `master`.
3. Wait for both build and deploy to succeed. Check [the homepage](https://ap0k4l1p5.github.io/), [EFT](https://ap0k4l1p5.github.io/eft.html), [Reminiscent](https://ap0k4l1p5.github.io/content/pages/folder/walkthrough/reminiscent/reminiscent.html) and [badge data](https://ap0k4l1p5.github.io/specter/badges.json). A successful HTB refresh logs `profile-sync htb ok-rank`. A repeated rank can be valid. Hover the card for its timestamp.
4. The workflow runs on pushes to master and requests a scheduled build every 15 minutes. GitHub can delay runs. For a public repository inactive for 60 days GitHub can disable scheduled workflows. Re-enable it in Actions when needed. If you want fewer builds, change the cron to `23 * * * *` and increase the 45-minute freshness window in `badges.js` to at least 90 minutes. Review Actions usage limits before using frequent scheduled builds in a private or billed repository.

## File map

| Path | Purpose |
| --- | --- |
| `_specter/public/index.html` | Homepage shell, title and scripts |
| `_specter/public/specter/content.js` | Homepage wording, menu entries, tool logos, social links and profiles |
| `_specter/public/specter/styles.css` | Shared responsive layout, fonts and design variants |
| `_specter/public/specter/specter.css` | Blue and green palette, effects, cards, article styling and overrides |
| `_specter/public/specter/specter.js` | Boot log, cursor, monitor, animated shortcuts and five achievement badges |
| `_specter/public/specter/art.js` | Angular SVG lettering and artwork helpers |
| `_specter/public/specter/app.js` | Homepage, collection dialogs and design selector |
| `_specter/public/specter/reader.js` | Article header, return links and original article DOM |
| `_specter/public/specter/badges.js` | Reads only the public static data file |
| `_specter/public/specter/professor.png`, `den.png`, `fonts/`, `icons/` | Local artwork, fonts, font licenses and logos |
| `_specter/build.mjs` | Converts a fresh Jekyll build into the themed publication directory |
| `_specter/metrics.mjs`, `_specter/update.mjs` | Profile readers and public JSON export, run in GitHub Actions |
| `_specter/check.mjs`, `_specter/tests/` | Build checks and offline tests |
| `.github/workflows/specter.yml` | GitHub Pages build, refresh schedule and deployment |

The active homepage and collection menu entries come from `content.js`. Add new menu links there when you publish new articles. Jekyll continues to render the original Markdown articles. The exporter styles pages with the Hacker theme's `#main_content` marker and the known linked pages. It leaves unrelated standalone HTML alone. Musichack runs in a separate frame at its original path. External PDFs and third-party pages retain their own designs.

Open `/?design=1` to see the selector. Options 1–5 are Specter, Nightshift, Orbit, Blueprint and Shell. The ordinary root URL hides the selector. Inner pages use Specter.

## Maintenance and rollback

- The repository source stays in place. Each build copies Jekyll output from `_site` into a separate `_publish` directory. Only the latter is deployed. Never commit either generated directory.
- For checks with Node.js 22 or newer, run `node --test _specter/tests/*.test.mjs` from the repository root. With a fresh local Jekyll build and no existing `_publish`, run `node _specter/build.mjs`, `node _specter/update.mjs --offline` and `node _specter/check.mjs`. Serve only `_publish` for a local preview.
- To roll back, disable **Specter Pages** in Actions, cancel any pending runs, revert the installation pull request and restore the original Pages publishing source. Remove the repository secret and revoke its HTB token if no longer used.
- GitHub references include [Pages workflows](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages), [Actions secrets](https://docs.github.com/en/actions/how-tos/write-workflows/choose-what-workflows-do/use-secrets) and [scheduling](https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows#schedule).

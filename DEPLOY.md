# Tracker - Deployment Guide

---

## Section 1 - What You Have

You have one folder called `tracker/` on your computer. It contains a small
web app that two people can use to count things together throughout the day.

Here is how it works, using a physics analogy:

- **Supabase** is the detector. It is a free online database that stores
  every count you and your friend tap. It runs 24/7 in the cloud at
  supabase.com. You never need to install anything for it.

- **GitHub Pages** is the oscilloscope. It takes the built web app files
  from your computer and serves them as a live website anyone can open in
  a browser. When you push code to GitHub, it automatically rebuilds and
  redeploys your site.

- **Your phone browser** is the physicist reading the output. You open the
  URL on your phone, tap buttons to record counts, and the app reads from
  Supabase to show you both people's numbers in real time.

The data flows like this:

    Your phone --> GitHub Pages (serves the app) --> Supabase (stores the data)
    Your friend's phone --> same app, same database --> both see the same numbers

---

## Section 2 - Supabase (Verify Your Database)

Your Supabase project is already set up. You just need to confirm the table exists.

1. Open your browser and go to:
   https://supabase.com/dashboard/project/nabaqkcrvbhjsvefrbai

2. Sign in if prompted.

3. In the left sidebar, click **Table Editor**.

4. Look for a table called **daily_counts**.

5. Confirm it has these columns: `id`, `date`, `person`, `x`, `y`, `z`.

**If the table is missing**, do this:

1. In the left sidebar, click **SQL Editor**.
2. Click **New query**.
3. Paste this exact SQL and click **Run**:

```sql
CREATE TABLE IF NOT EXISTS daily_counts (
  id       uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  date     date NOT NULL,
  person   text NOT NULL,
  x        integer DEFAULT 0,
  y        integer DEFAULT 0,
  z        integer DEFAULT 0,
  UNIQUE(date, person)
);

-- Allow anyone with the anon key to read and write
ALTER TABLE daily_counts ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow all access"
  ON daily_counts
  FOR ALL
  USING (true)
  WITH CHECK (true);
```

4. You should see "Success" at the bottom. Go back to Table Editor and
   confirm the table now appears.

---

## Section 3 - Deploy to GitHub Pages

### Create a GitHub Repository

1. Open your browser and go to https://github.com
2. Sign in to your account (or create one for free).
3. Click the **+** button in the top-right corner, then click **New repository**.
4. For **Repository name**, type: `tracker`
5. Set it to **Public** (required for free GitHub Pages).
6. Do **NOT** check "Add a README file" or any other initialization option.
7. Click the green **Create repository** button.

### Push Your Code

8. On your computer, open a terminal (Command Prompt, PowerShell, or Git Bash).

9. Navigate to the tracker folder. It is located at:
   ```
   C:\Users\ASUS\tracker
   ```
   Type this command:
   ```
   cd C:\Users\ASUS\tracker
   ```

10. Run these commands one at a time. Replace `YOUR_USERNAME` with your
    actual GitHub username (for example, if your GitHub is github.com/numa42,
    use numa42):

    ```
    git init
    git add .
    git commit -m "initial tracker build"
    git branch -M main
    git remote add origin https://github.com/YOUR_USERNAME/tracker.git
    git push -u origin main
    ```

    If prompted for credentials, enter your GitHub username and a
    Personal Access Token (not your password). To create a token:
    go to https://github.com/settings/tokens, click "Generate new token
    (classic)", check "repo" scope, and click Generate. Copy the token
    and paste it as your password.

### Set Up GitHub Actions for Automatic Deployment

11. On GitHub, go to your new repository: `https://github.com/YOUR_USERNAME/tracker`

12. Click the **Settings** tab (gear icon near the top).

13. In the left sidebar, click **Pages**.

14. Under **Source**, select **GitHub Actions**.

15. You will see a suggestion for "Static HTML" - click **Configure** next to it.

16. GitHub will open a file editor for `.github/workflows/static.yml`.
    **Delete everything** in the editor and paste this exact content:

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: ["main"]
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: "pages"
  cancel-in-progress: false

jobs:
  build-and-deploy:
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    runs-on: ubuntu-latest
    steps:
      - name: Checkout
        uses: actions/checkout@v4

      - name: Setup Node
        uses: actions/setup-node@v4
        with:
          node-version: 20

      - name: Install dependencies
        run: npm ci

      - name: Build
        run: npm run build

      - name: Setup Pages
        uses: actions/configure-pages@v5

      - name: Upload artifact
        uses: actions/upload-pages-artifact@v3
        with:
          path: './dist'

      - name: Deploy to GitHub Pages
        id: deployment
        uses: actions/deploy-pages@v4
```

17. Click the green **Commit changes...** button. Then click **Commit changes**
    again in the popup.

18. Click the **Actions** tab at the top of your repository.

19. You will see a workflow running (yellow dot). Wait for it to finish
    (green checkmark). This usually takes 1-2 minutes.

20. Once it is green, your app is live at:
    ```
    https://YOUR_USERNAME.github.io/tracker
    ```
    (Replace YOUR_USERNAME with your actual GitHub username.)

21. Open that URL on your phone. Bookmark it or add it to your home screen.

---

## Section 4 - First Time Using the App

1. Open the URL on your phone and your friend's phone.

2. You will see a passcode screen. Enter: **1234**

3. You will see "Who are you?" - tap your name.

4. You will see the main screen with counters for X, Y, and Z.
   Tap the buttons to count. Both phones will sync every 4 seconds.

### Customizing

To change the passcode, edit this file on your computer:
```
C:\Users\ASUS\tracker\src\components\Auth\Passcode.jsx
```
Find `const PASSCODE = '1234'` on line 4 and change `1234` to whatever you want.

To rename "Friend" to your friend's actual name, edit:
```
C:\Users\ASUS\tracker\src\components\Auth\WhoAreYou.jsx
```
Find `const PERSON_B = 'Friend'` on line 4 and change `Friend`.

**Important:** If you rename a person, you must also update these files
with the same name:
- `src/components/TensorGrid/TensorGrid.jsx` (line 5)
- `src/components/History/HistoryRow.jsx` (line 3)
- `src/components/Charts/DailyChart.jsx` (line 14)
- `src/components/Charts/TrendChart.jsx` (line 15)

To rename the counters (X, Y, Z) to something meaningful, edit:
```
C:\Users\ASUS\tracker\src\components\Counter\CounterPanel.jsx
```
Find `const LABELS = { x: 'X', y: 'Y', z: 'Z' }` on line 5.
Change the labels (e.g., `{ x: 'Coffee', y: 'Water', z: 'Snacks' }`).

### After Any Change

Open your terminal in the tracker folder and run:
```
cd C:\Users\ASUS\tracker
git add .
git commit -m "update"
git push
```
GitHub Actions will automatically redeploy. Your changes will be live
in about 60 seconds.

---

## Section 5 - Running the Sub-Prompts (If Not Done Yet)

The component files are already built in this project. If for some reason
they are empty or you need to regenerate them, there are 6 prompt files
(PROMPT_A.md through PROMPT_F.md) in the tracker folder.

Run them in separate terminal windows, one at a time:

```
cd C:\Users\ASUS\tracker

claude -p "$(cat PROMPT_A.md)"
claude -p "$(cat PROMPT_B.md)"
claude -p "$(cat PROMPT_C.md)"
claude -p "$(cat PROMPT_D.md)"
claude -p "$(cat PROMPT_E.md)"
claude -p "$(cat PROMPT_F.md)"
```

After all 6 finish, rebuild and push:
```
npm run build
git add .
git commit -m "rebuild after sub-prompts"
git push
```

---

## Section 6 - Future Additions

When you want to add new features (timers, hours tracking, new counters,
new people, weekly summaries, etc.):

1. Open a terminal in the tracker folder:
   ```
   cd C:\Users\ASUS\tracker
   ```

2. Start a new Claude Code session:
   ```
   claude
   ```

3. Describe what you want in plain English. For example:
   - "Add a fourth counter called W for water intake"
   - "Add a timer that tracks how long I study"
   - "Show a weekly summary on Sundays"
   - "Add a third person named Alex"

Claude will read the existing codebase and make the changes for you.
Then push the changes with `git add . && git commit -m "update" && git push`.

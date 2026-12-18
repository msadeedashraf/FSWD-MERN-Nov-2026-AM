# Lab — Creating Your First Node.js Project

## Learning objectives

- Initialize a Node.js project using npm.
- Understand `package.json`, dependencies and npm scripts.
- Install and use an external package.
- Run an application in normal and watch mode.

**Prerequisites:** Node.js (a supported LTS version), npm, VS Code and PowerShell. This lab uses CommonJS and does not require Express.

## Step 1 — Verify the installation

```powershell
node --version
npm --version
```

Both commands should display version numbers. If either is not recognized, install Node.js LTS from https://nodejs.org/ and reopen the terminal.

## Step 2 — Create a project folder

```powershell
mkdir 06-npm
cd 06-npm
code .
```

If the folder already exists, simply navigate into it. If `code` is unavailable, open the folder manually in VS Code.

## Step 3 — Initialize the project

```powershell
npm init -y
```

This creates `package.json` using default settings. Alternatively, `npm init` asks you questions interactively.

Inspect the file:

```powershell
Get-Content package.json
```

Typical initial contents (defaults vary by npm version):

```json
{
  "name": "06-npm",
  "version": "1.0.0",
  "description": "",
  "main": "index.js",
  "scripts": {
    "test": "echo \"Error: no test specified\" && exit 1"
  },
  "keywords": [],
  "author": "",
  "license": "ISC",
  "type": "commonjs"
}
```

| Property | Purpose |
|---|---|
| name | Package name |
| version | Package version |
| description | Project description |
| main | Entry point when imported as a package |
| scripts | Named commands npm can execute |
| type | JavaScript module system |
| dependencies | External packages required by the application |

Explicitly configure CommonJS if needed:

```powershell
npm pkg set type=commonjs
```

## Step 4 — Create your first JavaScript file

Create `index.js` in VS Code, at the same level as `package.json`.

```javascript
console.log("Welcome to Node.js!");
console.log("My first Node.js project is running.");
```

Save and run:

```powershell
node index.js
```

Expected output:

```text
Welcome to Node.js!
My first Node.js project is running.
```

Node.js executes JavaScript outside the browser. npm manages packages and project scripts.

## Step 5 — Install an external npm package

Install Day.js, a library for working with dates and times.

```powershell
npm install dayjs
```

Inspect the project:

```powershell
Get-ChildItem
Get-Content package.json
npm list --depth=0
```

You should now have `node_modules/`, `package-lock.json` and a `dependencies` section in `package.json` containing `dayjs`. The installed version may vary.

- `node_modules/`: installed package files.
- `package.json`: project metadata and dependency version requirements.
- `package-lock.json`: exact resolved dependency versions for reproducible installations.

## Step 6 — Use the installed package

Replace the contents of `index.js`:

```javascript
const dayjs = require("dayjs");

console.log("My first npm application");
console.log("Today:", dayjs().format("YYYY-MM-DD"));
console.log("Tomorrow:", dayjs().add(1, "day").format("YYYY-MM-DD"));
```

```powershell
node index.js
```

Example output (dates depend on when you run it):

```text
My first npm application
Today: 2026-12-18
Tomorrow: 2026-12-19
```

`require("dayjs")` loads the installed package using CommonJS.

## Step 7 — Understand the missing start script error

Before adding a start script, try:

```powershell
npm start
```

Expected error in this project:

```text
npm error Missing script: "start"
```

The `main` property does not automatically configure `npm start`. npm has a special fallback for a root-level `server.js`, but this project uses `index.js`.

List available scripts:

```powershell
npm run
```

## Step 8 — Configure the start script

Edit only the `scripts` section of `package.json` (keep the other properties and dependencies):

```json
"scripts": {
  "start": "node index.js",
  "test": "echo \"Error: no test specified\" && exit 1"
}
```

Alternatively, run this command instead of editing manually:

```powershell
npm pkg set scripts.start="node index.js"
```

Now execute:

```powershell
npm start
```

npm reads `scripts.start` and executes `node index.js`. You should see the same application output as before, preceded by npm's script information.

## Step 9 — Configure development mode

Add a development script:

```powershell
npm pkg set scripts.dev="node --watch index.js"
```

The scripts section should now contain:

```json
"scripts": {
  "start": "node index.js",
  "dev": "node --watch index.js",
  "test": "echo \"Error: no test specified\" && exit 1"
}
```

Run:

```powershell
npm run dev
```

Change a console message in `index.js` and save. Observe the automatic restart. Press `Ctrl+C` to stop watch mode.

## Step 10 — Create a custom npm script

```powershell
npm pkg set scripts.hello="echo Hello Students"
npm run hello
```

Expected output includes `Hello Students`.

| Command | Purpose |
|---|---|
| `node index.js` | Run JavaScript directly |
| `npm start` | Run the start script |
| `npm run dev` | Run the development script |
| `npm run hello` | Run a custom script |
| `npm test` | Run the test script (currently a failing placeholder) |
| `npm run` | List scripts |

## Step 11 — Prepare the project for GitHub

Create a file named `.gitignore`:

```gitignore
node_modules/
.env
```

Expected project structure:

```text
06-npm/
├── node_modules/
├── .gitignore
├── index.js
├── package.json
└── package-lock.json
```

Commit source files, `.gitignore`, `package.json` and `package-lock.json`. Do not commit `node_modules/` or secrets.

## Step 12 — Reproduce the project on another computer

After cloning or copying the source files and both package files, open a terminal in the project folder:

```powershell
npm ci
npm start
```

`npm ci` performs a clean installation using the lock file and requires it to match `package.json`. For ordinary dependency installation or updates, use `npm install`.

## Student exercises

1. Display the current date as `DD MMMM YYYY`.
2. Display the date seven days from today.
3. Create a `version` script that runs `node --version`.
4. Run the application using both `node index.js` and `npm start`.
5. Run `npm run dev`, change the output and observe the restart.
6. Explain why `node_modules/` should not be committed to GitHub.

## Troubleshooting

| Error | What to check |
|---|---|
| Missing script: start | Add `scripts.start` to `package.json` |
| Cannot find module dayjs | Run `npm install` in the project folder |
| Cannot find module index.js | Check the filename and current directory |
| EJSONPARSE | Check JSON syntax, commas and quotation marks |
| require is not defined | Ensure the project uses CommonJS, not ES modules |
| npm.ps1 cannot be loaded | Try `npm.cmd` or Command Prompt; follow your organization's execution policy |

## Completion checklist

- [ ] Node.js and npm verified.
- [ ] Project initialized.
- [ ] JavaScript entry file created.
- [ ] Day.js installed and used.
- [ ] Start and development scripts working.
- [ ] Custom npm script working.
- [ ] Git ignore file created.
- [ ] Able to explain how another developer can install and run the project.

**Next lab:** Create an HTTP server using Node.js, then introduce Express.js and routing.

# Flight Centre Prototype

Map + chatbot shell (first pass). See `Flight_Centre_Code_Structure_and_Chatbot_Architecture.md` (one level up) for the full architecture. This pass has no OpenAI/Nodemailer integration — the chatbot answers from a rule engine matched against seeded destination data.

## Running locally

Two terminals:

```bash
# terminal 1
cd backend
npm install
cp .env.example .env
npm run dev      # http://localhost:5000

# terminal 2
cd frontend
npm install
npm run dev       # http://localhost:5173 (proxies /api to :5000)
```

## Production-style run

```bash
cd frontend && npm run build
cd ../backend && npm start   # serves frontend/dist at http://localhost:5000
```

## Backend tests

```bash
cd backend
npm test
```

## Known issue: `npm install` in `frontend/` may fail on Windows

On some Windows machines (antivirus/EDR real-time protection is the usual cause), `npm install`
in `frontend/` fails during `esbuild`'s postinstall step with an `ENOENT` error while it tries to
write `esbuild.exe` (and later, the same thing can happen for `@rollup/rollup-win32-x64-msvc`'s
`.node` file). The package tarball itself is fine — something intercepts the file the moment
`npm`/`node` writes it as a new executable.

If you hit this:

```bash
npm install --ignore-scripts --no-audit --no-fund
```

then manually extract the missing binary from its tarball (a different process writing the same
bytes isn't intercepted the same way):

```bash
curl -sL -o esbuild.tgz "https://registry.npmjs.org/@esbuild/win32-x64/-/win32-x64-<version>.tgz"
tar -xzf esbuild.tgz -C node_modules/@esbuild/win32-x64 --strip-components=1

curl -sL -o rollup.tgz "https://registry.npmjs.org/@rollup/rollup-win32-x64-msvc/-/rollup-win32-x64-msvc-<version>.tgz"
tar -xzf rollup.tgz -C node_modules/@rollup/rollup-win32-x64-msvc --strip-components=1
```

(Match `<version>` to what's in `package.json`/`node_modules/*/package.json`.) `npm run dev` and
`npm run build` both work normally afterwards. The real fix is a Windows Defender/EDR exclusion
for the project's `node_modules` folder.

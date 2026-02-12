# Publishing Checklist

## 1) Final preflight

```bash
cd ~/workspace/aidev/pi-session-env
npm pack --dry-run
```

Validate tarball contents include only:
- `extensions/session-env.ts`
- `README.md`
- `LICENSE`
- `package.json`

## 2) Push source repo

```bash
git init
git add .
git commit -m "feat: initial pi-session-env extension package"
git branch -M main
git remote add origin git@github.com:<you>/pi-session-env.git
git push -u origin main
```

## 3) Install from git (smoke test)

```bash
pi install git:github.com/<you>/pi-session-env
pi list
```

Restart Pi and verify:

```bash
echo "$PI_SESSION_ID"
```

## 4) Publish to npm (optional but recommended)

```bash
npm login
npm publish --access public
```

Then install test:

```bash
pi remove git:github.com/<you>/pi-session-env
pi install npm:pi-session-env
```

## 5) Optional discoverability

- Keep `"keywords": ["pi-package", ...]` in `package.json`
- Add package metadata (`video`/`image`) under `pi` for gallery preview

## 6) Version bump flow

```bash
npm version patch
npm publish --access public
git push --follow-tags
```

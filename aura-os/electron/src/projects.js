const path = require("node:path");

const quote = (value) => "'" + value.replaceAll("'", "'\"'\"'") + "'";
const validFolder = (name) => /^[\p{L}\p{N}][\p{L}\p{N} ._-]{0,79}$/u.test(name) && !name.includes("..");
const validRepo = (name) => /^[a-z0-9][a-z0-9._-]{0,99}$/i.test(name) && !name.includes("..");
const cli = [
  "set -e",
  'export PATH="/opt/homebrew/bin:/usr/local/bin:$PATH"',
];
const github = [
  'command -v gh >/dev/null || { print -u2 "GitHub CLI is required."; exit 1; }',
  'owner=$(gh api --hostname github.com user --jq .login)',
];

function projectCommand(action, active, getPath) {
  const { operation, name, visibility, description } = action;
  let folder = action.folder;
  let location = action.location;
  if (!folder && active) {
    folder = active.folder;
    location ||= active.location;
  }
  if (operation !== "rename" && (!validFolder(folder || "") ||
      !["desktop", "downloads", "documents"].includes(location)))
    return { text: "Which project folder should I use? Include its name and whether it’s on Desktop, Downloads, or Documents." };

  const repo = name || active?.repo || (folder || "").toLowerCase().replace(/\s+/g, "-");
  if (operation !== "create" && !validRepo(repo))
    return { text: "What should the GitHub repository be called?" };
  if (description && (description.length > 350 || /[\r\n]/.test(description)))
    return { text: "Use a repository description of up to 350 characters on one line." };

  if (operation === "rename") {
    const source = action.source || active?.repo;
    if (!source || !source.split("/").every(validRepo) || source.split("/").length > 2)
      return { text: "Which GitHub repo should I rename? Give me its current name or owner/name." };
    const lines = [
      ...cli, ...github,
      source.includes("/") ? `source=${quote(source)}` : `source="$owner/"${quote(source)}`,
      `gh api --hostname github.com --method PATCH "repos/$source" -f name=${quote(repo)}${description ? " -f description=" + quote(description) : ""} --jq '.html_url, .description'`,
    ];
    if (active?.folder && active?.location && active.repo === source) {
      const dir = quote(path.join(getPath(active.location), active.folder));
      lines.push(
        `origin=$(git -C ${dir} remote get-url origin 2>/dev/null) || origin=""`,
        'if [[ "$origin" == "https://github.com/$source" || "$origin" == "https://github.com/$source.git" ]]; then',
        `  git -C ${dir} remote set-url origin "https://github.com/${"$"}{source%%/*}/${repo}.git"`,
        "fi",
      );
    }
    return { command: lines.join("\n"), project: { ...active, repo, operation } };
  }

  const dir = quote(path.join(getPath(location), folder));
  const creates = operation === "create" || operation === "create_and_publish";
  const publishes = operation === "publish" || operation === "create_and_publish";
  const lines = [...cli];
  if (publishes) lines.push(...github);
  lines.push(`[[ ! -L ${dir} ]] || { print -u2 "The project folder is a symbolic link."; exit 1; }`);
  if (creates) lines.push(`mkdir -p -- ${dir}`);
  lines.push(
    `cd -- ${dir}`,
    '[[ ! -L index.html && ! -L styles.css && ! -L script.js && ! -L .git ]] || { print -u2 "The project contains a symbolic link."; exit 1; }',
  );
  if (creates) {
    lines.push(
      "if [[ ! -e index.html ]]; then",
      "cat > index.html <<'DRER_HTML'",
      "<!doctype html>",
      '<html lang="en">',
      '<meta charset="utf-8">',
      '<meta name="viewport" content="width=device-width, initial-scale=1">',
      `<title>${folder}</title>`,
      ...(action.template !== "html" ? ['<link rel="stylesheet" href="styles.css">'] : []),
      `<main><h1>${folder}</h1><p>Your website starter is ready.</p></main>`,
      ...(action.template === "javascript" ? ['<script src="script.js" defer></script>'] : []),
      "</html>",
      "DRER_HTML",
      "fi",
    );
    if (action.template !== "html")
      lines.push(
        "if [[ ! -e styles.css ]]; then",
        "cat > styles.css <<'DRER_CSS'",
        "body { margin: 3rem; font-family: system-ui, sans-serif; background: #1d1916; color: #fff1df; }",
        "DRER_CSS",
        "fi",
      );
    if (action.template === "javascript")
      lines.push("if [[ ! -e script.js ]]; then printf '%s\\n' '// Add your interactions here.' > script.js; fi");
  }
  if (publishes || action.initGit) {
    lines.push('[[ -d .git ]] || git init -b main');
  }
  if (publishes) {
    lines.push(
      '[[ -f index.html ]] || { print -u2 "No index.html was found in this project."; exit 1; }',
      'if git remote get-url origin >/dev/null 2>&1; then print -u2 "This project already has a Git remote. Specify how you want to use it."; exit 1; fi',
      'if ! git config --get user.name >/dev/null || ! git config --get user.email >/dev/null; then print -u2 "Git needs your name and email. Set them in Git before publishing."; exit 1; fi',
      'git add -- index.html',
      'for file in styles.css script.js styles/*.css(N); do [[ ! -f "$file" || -L "$file" ]] || git add -- "$file"; done',
      'if ! git diff --cached --quiet; then git commit -m "Add web project"; fi',
      `gh repo create "$owner/"${quote(repo)} ${visibility === "public" ? "--public" : "--private"} --source . --remote origin --push`,
      'printf "GitHub: "',
      `gh repo view "$owner/"${quote(repo)} --json url --jq .url`,
    );
  }
  lines.push('printf "Project folder: %s\\n" "$PWD"');
  return { command: lines.join("\n"), project: { folder, location, repo: publishes ? repo : null, operation } };
}

module.exports = { projectCommand };

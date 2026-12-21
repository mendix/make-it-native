// Reads and writes the app versions and build numbers that CI uploads, for the Build Make It Native workflow.
//
//   node scripts/bump-versions.mjs next <x.y.z> <none|patch|minor|major>
//     Prints the next version, e.g. `next 11.18.0 patch` prints 11.18.1.
//
//   node scripts/bump-versions.mjs read [--root <dir>]
//     Prints the current values as JSON: androidVersion, androidCode, iosVersion, iosBuild.
//
//   node scripts/bump-versions.mjs write [--android-version x.y.z] [--android-code n] [--ios-version x.y.z]
//       [--ios-build n] [--also-from <dir>] [--summary <file>]
//     Sets each field to the highest of its current value, the given value and the value in --also-from
//     (another checkout, e.g. an open bump PR), so a value is never lowered. Writes a Markdown table of
//     the changes to --summary and prints changed=true|false.
//
// Files: package.json (store-versions), android/app/build.gradle (default versionCode/versionName),
// ios/developerapp.xcodeproj/project.pbxproj (CURRENT_PROJECT_VERSION/MARKETING_VERSION in every config).

import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const REPO_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const FILES = {
  packageJson: "package.json",
  buildGradle: "android/app/build.gradle",
  pbxproj: "ios/developerapp.xcodeproj/project.pbxproj",
};

// Each field: the file it lives in, a regex whose group 2 is the value, and whether it may appear more than once
const FIELDS = {
  androidVersion: { file: "packageJson", regex: /("google-play"\s*:\s*")(\d+\.\d+\.\d+)(")/g, kind: "version" },
  androidVersionGradle: { file: "buildGradle", regex: /^(\s*versionName\s+(?:.*:\s*)?")(\d+\.\d+\.\d+)(")\s*$/gm, kind: "version" },
  androidCode: { file: "buildGradle", regex: /^(\s*versionCode\s+(?:.*:\s*)?)(\d+)()\s*$/gm, kind: "number" },
  iosVersion: { file: "packageJson", regex: /("apple-store"\s*:\s*")(\d+\.\d+\.\d+)(")/g, kind: "version" },
  iosVersionXcode: { file: "pbxproj", regex: /(MARKETING_VERSION = )(\d+\.\d+\.\d+)(;)/g, kind: "version", many: true },
  iosBuild: { file: "pbxproj", regex: /(CURRENT_PROJECT_VERSION = )(\d+)(;)/g, kind: "number", many: true },
};
// Fields written together: the package.json value and the value in the native project
const GROUPS = {
  androidVersion: ["androidVersion", "androidVersionGradle"],
  androidCode: ["androidCode"],
  iosVersion: ["iosVersion", "iosVersionXcode"],
  iosBuild: ["iosBuild"],
};

function fail(message) {
  console.error(`::error::${message}`);
  process.exit(1);
}

function parseVersion(version) {
  const match = /^(\d+)\.(\d+)\.(\d+)$/.exec(String(version));
  if (!match) fail(`'${version}' is not a version like 11.18.0`);
  return match.slice(1).map(Number);
}

function compare(kind, a, b) {
  if (kind === "number") return Number(a) - Number(b);
  const [x, y] = [parseVersion(a), parseVersion(b)];
  return x[0] - y[0] || x[1] - y[1] || x[2] - y[2];
}

export function nextVersion(version, bump) {
  const [major, minor, patch] = parseVersion(version);
  switch (bump) {
    case "none":
      return version;
    case "patch":
      return `${major}.${minor}.${patch + 1}`;
    case "minor":
      return `${major}.${minor + 1}.0`;
    case "major":
      return `${major + 1}.0.0`;
    default:
      fail(`version bump '${bump}' must be none, patch, minor or major`);
  }
}

function readFile(root, file) {
  const fullPath = path.join(root, FILES[file]);
  if (!fs.existsSync(fullPath)) fail(`${FILES[file]} not found in ${root}`);
  return fs.readFileSync(fullPath, "utf-8");
}

// The current value of a field; fields that appear in several places must agree, otherwise the highest wins
function readField(root, name) {
  const field = FIELDS[name];
  const values = [...readFile(root, field.file).matchAll(field.regex)].map((match) => match[2]);
  if (values.length === 0) fail(`${name} not found in ${FILES[field.file]}`);
  if (values.length > 1 && !field.many) fail(`${name} found ${values.length} times in ${FILES[field.file]}, expected once`);
  return values.reduce((max, value) => (compare(field.kind, value, max) > 0 ? value : max));
}

export function readAll(root = REPO_ROOT) {
  return Object.fromEntries(Object.keys(GROUPS).map((name) => [name, readField(root, name)]));
}

function writeField(root, name, value) {
  const field = FIELDS[name];
  const fullPath = path.join(root, FILES[field.file]);
  const content = readFile(root, field.file).replace(field.regex, (_, before, _old, after) => `${before}${value}${after}`);
  fs.writeFileSync(fullPath, content, "utf-8");
}

function parseArgs(args) {
  const options = {};
  for (let i = 0; i < args.length; i += 2) {
    const key = args[i];
    const value = args[i + 1];
    if (!key.startsWith("--") || value === undefined) fail(`Unexpected argument '${key}'`);
    if (value !== "") options[key.slice(2)] = value;
  }
  return options;
}

const LABELS = {
  androidVersion: "Android versionName",
  androidCode: "Android versionCode",
  iosVersion: "iOS version (MARKETING_VERSION)",
  iosBuild: "iOS build number (CURRENT_PROJECT_VERSION)",
};
const OPTION_NAMES = {
  androidVersion: "android-version",
  androidCode: "android-code",
  iosVersion: "ios-version",
  iosBuild: "ios-build",
};

function write(options) {
  const current = readAll(REPO_ROOT);
  const previous = options["also-from"] ? readAll(options["also-from"]) : {};
  const rows = [];
  for (const name of Object.keys(GROUPS)) {
    const kind = FIELDS[GROUPS[name][0]].kind;
    const candidates = [current[name], options[OPTION_NAMES[name]], previous[name]].filter(Boolean);
    candidates.forEach((value) => (kind === "number" ? /^\d+$/.test(value) || fail(`${name} '${value}' is not a number`) : parseVersion(value)));
    const target = candidates.reduce((max, value) => (compare(kind, value, max) > 0 ? value : max));
    // Bring every place of the group to the target, also when only one of them was behind
    const behind = GROUPS[name].some((field) => compare(kind, readField(REPO_ROOT, field), target) !== 0);
    if (!behind) continue;
    GROUPS[name].forEach((field) => writeField(REPO_ROOT, field, target));
    rows.push(`| ${LABELS[name]} | ${current[name]} | ${target} |`);
  }
  if (options.summary) {
    const table = rows.length ? ["| Value | Before | After |", "| --- | --- | --- |", ...rows].join("\n") : "";
    fs.writeFileSync(options.summary, `${table}\n`, "utf-8");
  }
  console.log(`changed=${rows.length > 0}`);
}

const isMain = process.argv[1] && fs.realpathSync(process.argv[1]) === fs.realpathSync(fileURLToPath(import.meta.url));
if (isMain) {
  const [command, ...args] = process.argv.slice(2);
  if (command === "next") {
    if (args.length !== 2) fail("Usage: next <x.y.z> <none|patch|minor|major>");
    console.log(nextVersion(args[0], args[1]));
  } else if (command === "read") {
    console.log(JSON.stringify(readAll(parseArgs(args).root || REPO_ROOT)));
  } else if (command === "write") {
    write(parseArgs(args));
  } else {
    fail("Usage: bump-versions.mjs next|read|write (see the comment at the top of the file)");
  }
}

// Learn more https://docs.expo.dev/guides/customizing-metro
const path = require("node:path");
const { getDefaultConfig } = require("expo/metro-config");

const projectRoot = __dirname;
const repoRoot = path.resolve(projectRoot, "..");

const config = getDefaultConfig(projectRoot);

// Two folders of the web app are shared with the app and imported directly: the
// candidate copy (messages/*.json) and the brand's scene-art generator
// (src/lib/brand, pure TypeScript with no dependencies), so a scene's cover art
// is drawn identically on the web and in the app. Watch only those (not the
// whole repo, whose node_modules and .next would make Metro crawl hundreds of
// thousands of files).
// Learn's lessons and feed logic (src/lib/learn) are shared the same way: pure TypeScript, no dependencies.
// Learn teaches the competency framework (src/lib/framework: names, descriptions, level anchors; pure data).
// The deep cases come from src/lib/learn/cases with their rules in src/lib/grow (cases, closeness, situations: pure,
// no database; the server-only files beside them are never imported), and src/lib/text has one helper for titles.
// Those rules import "@/lib/learn/…", which Metro resolves from tsconfig.json's paths.
config.watchFolders = [path.join(repoRoot, "messages"), path.join(repoRoot, "src", "lib", "brand"), path.join(repoRoot, "src", "lib", "learn"), path.join(repoRoot, "src", "lib", "framework"), path.join(repoRoot, "src", "lib", "grow"), path.join(repoRoot, "src", "lib", "text")];

// Packages come from this app's node_modules. (The web app's node_modules sit above
// this folder but outside Metro's watched roots, so they can never be bundled.)
config.resolver.nodeModulesPaths = [path.join(projectRoot, "node_modules")];

module.exports = config;

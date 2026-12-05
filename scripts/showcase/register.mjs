// Lets Node import the app's TypeScript (templates, content) outside Next:
// `@/` paths resolve to the project root and .ts/.tsx are transpiled with the
// project's own TypeScript. Used by the showcase render script only.
import { register } from "node:module";
register("./hooks.mjs", import.meta.url);

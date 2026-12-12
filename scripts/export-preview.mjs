import { spawnSync } from "node:child_process";

const env = { ...process.env, PREVIEW_EXPORT: "1", NEXT_PUBLIC_ASSET: "." };
const build = spawnSync(process.execPath, ["node_modules/next/dist/bin/next", "build"], { stdio: "inherit", env });
if (build.status !== 0) process.exit(build.status ?? 1);

const prepare = spawnSync(process.execPath, ["scripts/prepare-preview.mjs"], { stdio: "inherit", env });
process.exit(prepare.status ?? 1);

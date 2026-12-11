import { existsSync, promises as fs } from "fs";
import path from "path";
import type {
  CorridorTransferRow,
  LiteratureContent,
  LiteratureStudy,
  RedLineStation,
  RedLineSummary,
  WalkshedZoningRow,
} from "@/lib/types";

export type {
  CorridorTransferRow,
  LiteratureContent,
  LiteratureStudy,
  RedLineStation,
  RedLineSummary,
  WalkshedZoningRow,
} from "@/lib/types";

export {
  MOUNT_MOURNE_NOTE,
  hasMecklenburgMetrics,
  isMountMourne,
} from "@/lib/types";

/**
 * Resolve the Next app root (`web/`) even when the process was started from the
 * monorepo root. `process.cwd()` alone 500s the homepage in that case because
 * loaders look for `public/data` / `content` next to cwd.
 */
function resolveWebRoot(): string {
  const cwd = process.cwd();
  const marker = path.join("public", "data", "red_line_summary.json");
  if (existsSync(path.join(cwd, marker))) return cwd;
  const nested = path.join(cwd, "web");
  if (existsSync(path.join(nested, marker))) return nested;
  return cwd;
}

const root = resolveWebRoot();
const dataDir = path.join(root, "public", "data");
const contentDir = path.join(root, "content");

async function readJsonFile<T>(filePath: string): Promise<T> {
  const raw = await fs.readFile(filePath, "utf8");
  return JSON.parse(raw) as T;
}

export async function getRedLineSummary(): Promise<RedLineSummary> {
  return readJsonFile<RedLineSummary>(
    path.join(dataDir, "red_line_summary.json"),
  );
}

export async function getRedLineStations(): Promise<RedLineStation[]> {
  return readJsonFile<RedLineStation[]>(
    path.join(dataDir, "red_line_stations.json"),
  );
}

export async function getWalkshedZoning(): Promise<WalkshedZoningRow[]> {
  return readJsonFile<WalkshedZoningRow[]>(
    path.join(dataDir, "red_line_walkshed_zoning.json"),
  );
}

export async function getCorridorTransfers(): Promise<CorridorTransferRow[]> {
  return readJsonFile<CorridorTransferRow[]>(
    path.join(dataDir, "corridor_transfers.json"),
  );
}

export async function getLiterature(): Promise<LiteratureContent> {
  const raw = await readJsonFile<LiteratureContent | LiteratureStudy[]>(
    path.join(contentDir, "literature.json"),
  );
  // Support legacy bare arrays during content migration.
  if (Array.isArray(raw)) {
    return { methodological_note: "", studies: raw };
  }
  return raw;
}

export async function getPolicyBriefMarkdown(): Promise<string> {
  return fs.readFile(path.join(contentDir, "policy-brief.md"), "utf8");
}

export async function getCreditsMarkdown(): Promise<string> {
  return fs.readFile(path.join(contentDir, "credits.md"), "utf8");
}

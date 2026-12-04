// All reports live in one private JSON blob on Vercel Blob. Every write names the ETag it read,
// so two requests can't overwrite each other: the loser re-reads and tries again.
// Without BLOB_READ_WRITE_TOKEN (local runs, tests) the reports live in memory.
import { get, put, BlobPreconditionFailedError } from "@vercel/blob";

const PATH = "winnow/reports.json";
let memory = { reports: [] };

export async function load() {
  if (!process.env.BLOB_READ_WRITE_TOKEN) return { db: structuredClone(memory) };
  const blob = await get(PATH, { access: "private", useCache: false });
  if (!blob) return { db: { reports: [] } };
  return { db: await new Response(blob.stream).json(), etag: blob.blob.etag };
}

const conflict = (e) => e instanceof BlobPreconditionFailedError || /already exists/i.test(e?.message ?? "");

// `change` edits db in place and returns the value to hand back; returning null writes nothing.
// It can run more than once, so it must not have side effects.
export async function update(change) {
  for (let attempt = 0; attempt < 5; attempt++) {
    const { db, etag } = await load();
    const result = change(db);
    if (result == null) return null;
    if (!process.env.BLOB_READ_WRITE_TOKEN) {
      memory = db;
      return result;
    }
    try {
      // Without an ETag this is the first write, which fails if another request created the file first.
      await put(PATH, JSON.stringify(db), {
        access: "private",
        contentType: "application/json",
        addRandomSuffix: false,
        ...(etag ? { ifMatch: etag } : {}),
      });
      return result;
    } catch (error) {
      if (!conflict(error)) throw error;
    }
  }
  throw new Error("Storage is busy, try again");
}

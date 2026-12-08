import { getMongoClient } from "@/lib/mongodb";

export type ClickDoc = { _id: string; count: number; lastClickedAt: Date };

/** MONGODB_URI가 없으면 null을 반환합니다. */
export async function getClicksCollection() {
  const clientPromise = getMongoClient();
  if (!clientPromise) return null;

  const client = await clientPromise;
  return client
    .db(process.env.MONGODB_DB || "linknamu")
    .collection<ClickDoc>("clicks");
}

import { NextResponse } from "next/server";
import { links } from "@/data/profile";
import { getClicksCollection } from "@/lib/clicks";

// 빌드할 때의 값이 고정되지 않도록 요청마다 새로 읽습니다.
export const dynamic = "force-dynamic";

/** 모든 링크의 클릭 수를 { 링크ID: 횟수 } 형태로 한 번에 반환합니다. */
export async function GET() {
  try {
    const collection = await getClicksCollection();
    if (!collection) {
      return NextResponse.json(
        { error: "MONGODB_URI is not set" },
        { status: 503 },
      );
    }

    const docs = await collection
      .find({ _id: { $in: links.map((link) => link.id) } })
      .toArray();

    const counts = Object.fromEntries(links.map((link) => [link.id, 0]));
    for (const doc of docs) counts[doc._id] = doc.count;

    return NextResponse.json(counts, {
      headers: { "Cache-Control": "no-store" },
    });
  } catch (error) {
    console.error("클릭 수 조회 실패:", error);
    return NextResponse.json({ error: "failed to load" }, { status: 500 });
  }
}

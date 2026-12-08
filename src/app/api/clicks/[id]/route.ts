import { NextResponse } from "next/server";
import { links } from "@/data/profile";
import { getClicksCollection } from "@/lib/clicks";

/** 링크의 클릭 수를 1 늘리고 늘어난 값을 반환합니다. */
export async function POST(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;

  // 등록된 링크만 집계해 임의의 문서가 생기지 않게 합니다.
  if (!links.some((link) => link.id === id)) {
    return NextResponse.json({ error: "unknown link" }, { status: 404 });
  }

  try {
    const collection = await getClicksCollection();
    if (!collection) {
      return NextResponse.json(
        { error: "MONGODB_URI is not set" },
        { status: 503 },
      );
    }

    const doc = await collection.findOneAndUpdate(
      { _id: id },
      { $inc: { count: 1 }, $set: { lastClickedAt: new Date() } },
      { upsert: true, returnDocument: "after" },
    );
    return NextResponse.json({ count: doc?.count ?? 0 });
  } catch (error) {
    console.error("클릭 수 저장 실패:", error);
    return NextResponse.json({ error: "failed to record" }, { status: 500 });
  }
}

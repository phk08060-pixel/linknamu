import { NextResponse } from "next/server";
import { links } from "@/data/profile";
import { getMongoClient } from "@/lib/mongodb";

type ClickDoc = { _id: string; count: number; lastClickedAt: Date };

export async function POST(
  _request: Request,
  { params }: { params: { id: string } },
) {
  // 등록된 링크만 집계해 임의의 문서가 생기지 않게 합니다.
  if (!links.some((link) => link.id === params.id)) {
    return NextResponse.json({ error: "unknown link" }, { status: 404 });
  }

  const clientPromise = getMongoClient();
  if (!clientPromise) {
    return NextResponse.json(
      { error: "MONGODB_URI is not set" },
      { status: 503 },
    );
  }

  try {
    const client = await clientPromise;
    await client
      .db(process.env.MONGODB_DB || "linknamu")
      .collection<ClickDoc>("clicks")
      .updateOne(
        { _id: params.id },
        { $inc: { count: 1 }, $set: { lastClickedAt: new Date() } },
        { upsert: true },
      );
    return new NextResponse(null, { status: 204 });
  } catch (error) {
    console.error("클릭 수 저장 실패:", error);
    return NextResponse.json({ error: "failed to record" }, { status: 500 });
  }
}

import { NextResponse } from "next/server";
import { links } from "@/data/profile";
import { getClicksCollection } from "@/lib/mongodb";

export const dynamic = "force-dynamic";

// 모든 링크의 클릭 수를 한 번에 반환: { [title]: count }
export async function GET() {
  try {
    const col = await getClicksCollection();
    const docs = await col.find({ _id: { $in: links.map((l) => l.title) } }).toArray();
    const counts = Object.fromEntries(links.map((l) => [l.title, 0]));
    for (const d of docs) counts[d._id] = d.count;
    return NextResponse.json(counts);
  } catch (e) {
    console.error("클릭 수 조회 실패", e);
    return NextResponse.json({ error: "failed" }, { status: 500 });
  }
}

// 링크 클릭 수를 1 증가: body { title }
export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const title = body?.title;
  // 등록된 링크만 허용 (임의 문서 생성 방지)
  if (typeof title !== "string" || !links.some((l) => l.title === title)) {
    return NextResponse.json({ error: "unknown link" }, { status: 400 });
  }
  try {
    const col = await getClicksCollection();
    const doc = await col.findOneAndUpdate(
      { _id: title },
      { $inc: { count: 1 } },
      { upsert: true, returnDocument: "after" },
    );
    return NextResponse.json({ title, count: doc?.count ?? 1 });
  } catch (e) {
    console.error("클릭 수 증가 실패", e);
    return NextResponse.json({ error: "failed" }, { status: 500 });
  }
}

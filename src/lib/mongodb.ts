import { MongoClient } from "mongodb";

const uri = process.env.MONGODB_URI;
if (!uri) {
  throw new Error("MONGODB_URI 환경 변수가 설정되어 있지 않습니다 (.env.local 확인)");
}

// 개발 모드의 핫 리로드 때 연결이 계속 늘어나지 않도록 전역에 캐시
const globalForMongo = globalThis as unknown as {
  _mongoClient?: Promise<MongoClient>;
};

const clientPromise = (globalForMongo._mongoClient ??= new MongoClient(uri).connect());

type ClickDoc = { _id: string; count: number };

export async function getClicksCollection() {
  const client = await clientPromise;
  return client.db("linknamu").collection<ClickDoc>("clicks");
}

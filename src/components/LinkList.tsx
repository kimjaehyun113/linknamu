"use client";

import { useEffect, useState } from "react";
import LinkCard from "@/components/LinkCard";
import type { IconName } from "@/components/LinkIcon";

type Item = { title: string; url: string; icon: IconName };

export default function LinkList({ links }: { links: Item[] }) {
  // 데이터를 받기 전에는 비어 있어서 모두 0회로 표시됨
  const [counts, setCounts] = useState<Record<string, number>>({});

  // 페이지가 열릴 때 모든 링크의 클릭 수를 한 번에 가져옴
  useEffect(() => {
    const ctrl = new AbortController();
    fetch("/api/clicks", { signal: ctrl.signal })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: Record<string, number> | null) => {
        if (data) setCounts(data);
      })
      .catch(() => {});
    return () => ctrl.abort();
  }, []);

  function handleClick(title: string) {
    // 화면은 바로 +1, 저장은 백그라운드로 (새 탭이 열려도 요청이 끊기지 않도록 keepalive)
    setCounts((c) => ({ ...c, [title]: (c[title] ?? 0) + 1 }));
    fetch("/api/clicks", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title }),
      keepalive: true,
    }).catch(() => {});
  }

  return (
    <ul className="mt-8 flex w-full flex-col gap-4">
      {links.map((link) => (
        <li key={link.title}>
          <LinkCard {...link} count={counts[link.title] ?? 0} onClick={() => handleClick(link.title)} />
        </li>
      ))}
    </ul>
  );
}

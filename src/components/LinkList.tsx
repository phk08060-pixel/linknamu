"use client";

import { useCallback, useEffect, useState } from "react";
import LinkCard from "@/components/LinkCard";
import type { LinkItem } from "@/data/profile";

type Counts = Record<string, number>;

export default function LinkList({ links }: { links: LinkItem[] }) {
  // 데이터를 받기 전에는 모든 카드가 0회로 보입니다.
  const [counts, setCounts] = useState<Counts>({});

  // 응답이 늦게 도착해도 숫자가 뒤로 가지 않도록 큰 값을 남깁니다.
  const updateCounts = useCallback((next: Counts) => {
    setCounts((prev) => {
      const merged = { ...prev };
      for (const [id, count] of Object.entries(next)) {
        merged[id] = Math.max(merged[id] ?? 0, count);
      }
      return merged;
    });
  }, []);

  useEffect(() => {
    fetch("/api/clicks", { cache: "no-store" })
      .then((response) => (response.ok ? response.json() : null))
      .then((data: Counts | null) => {
        if (data) updateCounts(data);
      })
      .catch(() => {
        // 조회에 실패해도 링크는 그대로 쓸 수 있습니다.
      });
  }, [updateCounts]);

  const recordClick = async (id: string) => {
    try {
      // keepalive: 페이지를 벗어나도 요청이 끝까지 전송됩니다.
      const response = await fetch(`/api/clicks/${encodeURIComponent(id)}`, {
        method: "POST",
        keepalive: true,
      });
      if (!response.ok) return;
      const { count }: { count: number } = await response.json();
      updateCounts({ [id]: count });
    } catch {
      // 저장에 실패하면 숫자를 바꾸지 않습니다.
    }
  };

  return (
    <ul className="mt-12 flex flex-col gap-5">
      {links.map((link) => (
        <li key={link.id}>
          <LinkCard
            {...link}
            count={counts[link.id] ?? 0}
            onRecordClick={() => recordClick(link.id)}
          />
        </li>
      ))}
    </ul>
  );
}

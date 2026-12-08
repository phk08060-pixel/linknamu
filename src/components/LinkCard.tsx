"use client";

import type { LinkItem } from "@/data/profile";

export default function LinkCard({ id, title, url }: LinkItem) {
  // sendBeacon은 페이지 이동을 막지 않고 요청을 보냅니다.
  const recordClick = () => {
    navigator.sendBeacon(`/api/clicks/${encodeURIComponent(id)}`);
  };

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={recordClick}
      onAuxClick={(event) => {
        // 마우스 휠(가운데) 클릭으로 새 탭을 연 경우
        if (event.button === 1) recordClick();
      }}
      className="block w-full rounded-xl border border-neutral-300 bg-white px-5 py-4 text-center font-medium transition hover:-translate-y-0.5 hover:shadow-md dark:border-neutral-700 dark:bg-neutral-900"
    >
      {title}
    </a>
  );
}

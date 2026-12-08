"use client";

import type { LinkItem } from "@/data/profile";

type Props = LinkItem & {
  count: number;
  onRecordClick: () => void;
};

export default function LinkCard({
  emoji,
  title,
  url,
  count,
  onRecordClick,
}: Props) {
  // 메일 링크를 새 탭으로 열면 빈 탭이 남을 수 있어 현재 탭에서 엽니다.
  const isMail = url.startsWith("mailto:");

  return (
    <a
      href={url}
      target={isMail ? undefined : "_blank"}
      rel={isMail ? undefined : "noopener noreferrer"}
      onClick={onRecordClick}
      onAuxClick={(event) => {
        // 마우스 휠(가운데) 클릭으로 새 탭을 연 경우
        if (event.button === 1) onRecordClick();
      }}
      // px-16: 제목을 가운데 둔 채 오른쪽 클릭 수와 겹치지 않게 합니다.
      className="relative block w-full rounded-3xl border border-white/70 bg-white/45 px-16 py-5 text-center font-semibold tracking-tight shadow-[0_8px_24px_-12px_rgba(150,80,45,0.3)] backdrop-blur-xl transition duration-300 hover:-translate-y-0.5 hover:bg-white/65 hover:shadow-[0_14px_30px_-12px_rgba(150,80,45,0.38)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-400 motion-reduce:transform-none motion-reduce:transition-none dark:border-white/10 dark:bg-white/5 dark:shadow-[0_8px_24px_-12px_rgba(0,0,0,0.6)] dark:hover:bg-white/10"
    >
      <span aria-hidden className="mr-2.5 align-middle text-xl">
        {emoji}
      </span>
      <span className="align-middle">{title}</span>
      <span className="absolute right-5 top-1/2 -translate-y-1/2 text-xs font-normal tabular-nums text-stone-500 dark:text-stone-400">
        {count.toLocaleString("ko-KR")}회
      </span>
    </a>
  );
}

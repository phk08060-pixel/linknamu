import Image from "next/image";
import type { Profile } from "@/data/profile";

export default function ProfileHeader({ name, bio, image }: Profile) {
  // "|"로 나눈 소개: 앞 항목들은 한 줄에, 마지막 항목은 아랫줄에 둡니다.
  const items = bio.split("|").map((item) => item.trim());
  const last = items.pop();

  return (
    <header className="flex flex-col items-center text-center">
      <Image
        src={image}
        alt={`${name} 프로필 사진`}
        width={144}
        height={144}
        priority
        // 이미지를 서버에서 변환하지 않고 그대로 불러옵니다.
        unoptimized
        // 세로 사진은 머리가 잘리지 않도록 위쪽을 기준으로 자릅니다.
        className="h-36 w-36 rounded-full object-cover object-top shadow-[0_18px_40px_-12px_rgba(150,80,45,0.45)] ring-4 ring-white/80 dark:shadow-[0_18px_40px_-12px_rgba(0,0,0,0.7)] dark:ring-white/10"
      />
      <h1 className="mt-7 text-[1.7rem] font-bold leading-tight tracking-tight">
        {name}
      </h1>
      <div className="mt-3 flex flex-col items-center gap-2 break-keep text-sm text-stone-600 dark:text-stone-400">
        {items.length > 0 && (
          <p className="flex flex-wrap justify-center gap-x-3 gap-y-2">
            {items.map((item, index) => (
              <span key={index} className="flex items-center gap-x-3">
                {index > 0 && (
                  <span
                    aria-hidden
                    className="text-orange-900/25 dark:text-orange-100/25"
                  >
                    |
                  </span>
                )}
                {item}
              </span>
            ))}
          </p>
        )}
        <p>{last}</p>
      </div>
    </header>
  );
}

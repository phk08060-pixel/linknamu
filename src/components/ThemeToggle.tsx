"use client";

export default function ThemeToggle() {
  const toggle = () => {
    const isDark = document.documentElement.classList.toggle("dark");
    try {
      localStorage.setItem("theme", isDark ? "dark" : "light");
    } catch {
      // 저장소를 쓸 수 없어도 화면 전환은 유지합니다.
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="다크모드 전환"
      className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full border border-white/70 bg-white/45 text-base backdrop-blur-xl transition hover:bg-white/65 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-400 dark:border-white/10 dark:bg-white/5 dark:hover:bg-white/10"
    >
      {/* 아이콘은 CSS로 바꿔서 서버·클라이언트 렌더링이 어긋나지 않게 합니다. */}
      <span className="dark:hidden" aria-hidden>
        🌙
      </span>
      <span className="hidden dark:inline" aria-hidden>
        ☀️
      </span>
    </button>
  );
}

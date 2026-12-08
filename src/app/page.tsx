import LinkList from "@/components/LinkList";
import ProfileHeader from "@/components/ProfileHeader";
import ThemeToggle from "@/components/ThemeToggle";
import { links, profile } from "@/data/profile";

export default function Home() {
  return (
    <main className="relative mx-auto flex min-h-screen w-full max-w-md flex-col px-7 pb-16 pt-20 sm:pt-24">
      <ThemeToggle />
      <ProfileHeader {...profile} />
      <LinkList links={links} />
    </main>
  );
}

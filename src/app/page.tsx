import LinkList from "@/components/LinkList";
import Profile from "@/components/Profile";
import { links, profile } from "@/data/profile";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-neutral-50 to-neutral-200 text-neutral-900 dark:from-neutral-900 dark:to-black dark:text-neutral-100">
      <main className="mx-auto flex w-full max-w-[580px] flex-col items-center px-5 py-12 sm:py-16">
        <Profile {...profile} />
        <LinkList links={links} />
      </main>
    </div>
  );
}

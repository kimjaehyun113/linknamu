import LinkCard from "@/components/LinkCard";
import Profile from "@/components/Profile";
import { links, profile } from "@/data/profile";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#FFFBF3] via-[#FDEFE2] to-[#FADCC8] text-stone-800 dark:from-[#1C1816] dark:via-[#211A17] dark:to-[#2B1F1A] dark:text-stone-100">
      <main className="mx-auto flex w-full max-w-md flex-col items-center px-6 py-16 sm:py-24">
        <Profile {...profile} />
        <ul className="mt-10 flex w-full flex-col gap-3">
          {links.map((link) => (
            <li key={link.title}>
              <LinkCard {...link} />
            </li>
          ))}
        </ul>
      </main>
    </div>
  );
}

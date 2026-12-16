import LinkCard from "@/components/LinkCard";
import Profile from "@/components/Profile";
import { links, profile } from "@/data/profile";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-indigo-100 via-white to-white text-slate-900 dark:from-indigo-950 dark:via-slate-950 dark:to-slate-950 dark:text-slate-100">
      <main className="mx-auto flex w-full max-w-md flex-col items-center px-6 py-14">
        <Profile {...profile} />
        <ul className="mt-10 flex w-full flex-col gap-6">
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

import LinkIcon, { type IconName } from "@/components/LinkIcon";

type LinkCardProps = {
  title: string;
  url: string;
  icon: IconName;
};

export default function LinkCard({ title, url, icon }: LinkCardProps) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex w-full items-center gap-4 rounded-2xl bg-white p-3 shadow-sm ring-1 ring-slate-200 transition hover:-translate-y-0.5 hover:shadow-lg hover:ring-indigo-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 motion-reduce:transform-none motion-reduce:transition-none dark:bg-white/5 dark:ring-white/10 dark:hover:ring-indigo-400"
    >
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-400/15 dark:text-indigo-300">
        <LinkIcon name={icon} />
      </span>
      <span className="flex-1 text-center font-semibold">{title}</span>
      {/* 아이콘과 같은 폭을 두어 제목을 가운데에 맞춤 */}
      <span
        aria-hidden="true"
        className="w-11 shrink-0 text-center text-slate-400 transition group-hover:text-indigo-500"
      >
        →
      </span>
    </a>
  );
}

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
      className="group flex w-full items-center gap-4 rounded-2xl bg-white/60 p-2 shadow-[0_2px_16px_-6px_rgba(180,110,70,0.18)] ring-1 ring-white/80 backdrop-blur-md transition duration-300 hover:-translate-y-0.5 hover:bg-white/85 hover:shadow-[0_10px_28px_-10px_rgba(180,110,70,0.3)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9825F] motion-reduce:transform-none motion-reduce:transition-none dark:bg-white/5 dark:ring-white/10 dark:hover:bg-white/10"
    >
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FBE9DC] text-[#A9643F] dark:bg-[#E8A987]/15 dark:text-[#E8A987]">
        <LinkIcon name={icon} />
      </span>
      <span className="flex-1 text-center text-sm font-medium">{title}</span>
      {/* 아이콘과 같은 폭을 두어 제목을 가운데에 맞춤 */}
      <span
        aria-hidden="true"
        className="w-11 shrink-0 text-center text-stone-300 transition duration-300 group-hover:translate-x-0.5 group-hover:text-[#A9643F] motion-reduce:transform-none motion-reduce:transition-none dark:text-stone-600 dark:group-hover:text-[#E8A987]"
      >
        →
      </span>
    </a>
  );
}

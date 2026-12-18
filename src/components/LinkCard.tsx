import LinkIcon, { type IconName } from "@/components/LinkIcon";

type LinkCardProps = {
  title: string;
  url: string;
  icon: IconName;
  count: number;
  onClick?: () => void;
};

export default function LinkCard({ title, url, icon, count, onClick }: LinkCardProps) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={onClick}
      onAuxClick={(e) => e.button === 1 && onClick?.()}
      className="relative flex min-h-[56px] w-full items-center justify-center rounded-full bg-neutral-900 px-16 py-3 text-white shadow-[0_2px_8px_rgba(0,0,0,0.12)] hover:bg-black transition duration-200 hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-400 focus-visible:ring-offset-2 motion-reduce:transform-none motion-reduce:transition-none dark:bg-white dark:text-neutral-900 dark:hover:bg-neutral-200 dark:focus-visible:ring-offset-black"
    >
      <span className="absolute left-2 flex h-10 w-10 items-center justify-center rounded-full bg-white/15 dark:bg-neutral-900/10">
        <LinkIcon name={icon} />
      </span>
      <span className="text-center text-[15px] font-medium">{title}</span>
      <span className="absolute right-5 text-xs tabular-nums text-white/60 dark:text-neutral-900/60">
        {count.toLocaleString("ko-KR")}회
      </span>
    </a>
  );
}

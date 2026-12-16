import Image from "next/image";

type ProfileProps = {
  name: string;
  bio: string;
  image: string;
};

export default function Profile({ name, bio, image }: ProfileProps) {
  return (
    <header className="flex flex-col items-center text-center">
      <div className="rounded-full bg-white/60 p-1.5 shadow-[0_12px_40px_-12px_rgba(180,110,70,0.35)] ring-1 ring-white/80 dark:bg-white/5 dark:ring-white/10">
        <Image
          src={image}
          alt={`${name} 프로필 사진`}
          width={160}
          height={160}
          priority
          className="h-32 w-32 rounded-full object-cover"
        />
      </div>
      <h1 className="mt-6 text-2xl font-bold tracking-tight">{name}</h1>
      <p className="mt-2 text-balance break-keep text-sm leading-relaxed text-stone-500 dark:text-stone-400">{bio}</p>
    </header>
  );
}

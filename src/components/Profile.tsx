import Image from "next/image";

type ProfileProps = {
  name: string;
  bio: string;
  image: string;
};

export default function Profile({ name, bio, image }: ProfileProps) {
  return (
    <header className="flex flex-col items-center text-center">
      <div className="rounded-full">
        <Image
          src={image}
          alt={`${name} 프로필 사진`}
          width={160}
          height={160}
          priority
          className="h-24 w-24 rounded-full object-cover"
        />
      </div>
      <h1 className="mt-4 text-xl font-bold tracking-tight">{name}</h1>
      <p className="mt-2 text-balance break-keep text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">{bio}</p>
    </header>
  );
}

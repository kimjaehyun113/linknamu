import Image from "next/image";

type ProfileProps = {
  name: string;
  bio: string;
  image: string;
};

export default function Profile({ name, bio, image }: ProfileProps) {
  return (
    <header className="flex flex-col items-center text-center">
      <div className="rounded-full bg-gradient-to-tr from-indigo-500 via-purple-500 to-pink-500 p-1 shadow-lg">
        <Image
          src={image}
          alt={`${name} 프로필 사진`}
          width={160}
          height={160}
          priority
          className="h-40 w-40 rounded-full border-4 border-white object-cover dark:border-slate-950"
        />
      </div>
      <h1 className="mt-6 text-3xl font-bold tracking-tight">{name}</h1>
      <p className="mt-2 text-slate-600 dark:text-slate-400">{bio}</p>
    </header>
  );
}

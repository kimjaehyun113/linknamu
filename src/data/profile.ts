import type { IconName } from "@/components/LinkIcon";

// 화면 확인용 더미 데이터. 실제 내용으로 바꿔 주세요.
export const profile = {
  name: "김클로",
  bio: "세계 최강 바이브코더",
  image: "/profile.svg",
};

export const links: { title: string; url: string; icon: IconName }[] = [
  { title: "GitHub", url: "https://github.com", icon: "github" },
  { title: "LinkedIn", url: "https://www.linkedin.com", icon: "linkedin" },
  { title: "Blog", url: "https://example.com", icon: "blog" },
];

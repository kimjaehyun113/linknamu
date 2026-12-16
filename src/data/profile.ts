import type { IconName } from "@/components/LinkIcon";

// 화면 확인용 더미 데이터. 실제 내용으로 바꿔 주세요.
export const profile = {
  name: "김유안",
  bio: "풀스택 아기 개발자 | 요즘에는 AI 개발에 관심이 많아요",
  image: "/profile.jpg",
};

export const links: { title: string; url: string; icon: IconName }[] = [
  { title: "GitHub", url: "https://github.com", icon: "github" },
  { title: "LinkedIn", url: "https://www.linkedin.com", icon: "linkedin" },
  { title: "Blog", url: "https://example.com", icon: "blog" },
  { title: "YouTube", url: "https://www.youtube.com", icon: "youtube" },
  { title: "Instagram", url: "https://www.instagram.com", icon: "instagram" },
];

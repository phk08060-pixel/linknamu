// 프로필과 링크는 이 파일만 수정하면 됩니다.

export type Profile = {
  name: string;
  bio: string;
  /** public/ 폴더 기준 경로 또는 이미지 URL */
  image: string;
};

export type LinkItem = {
  /** 클릭 수 집계에 쓰는 고유 값. 한 번 정하면 바꾸지 마세요. */
  id: string;
  /** 제목 앞에 표시하는 이모지 */
  emoji: string;
  title: string;
  url: string;
};

export const profile: Profile = {
  name: "박희경",
  bio: "복합기펌웨어개발|복합기영업|요즘에는 AI개발에 관심이 많아요",
  image: "/박희경_여권사이즈.jpg",
};

export const links: LinkItem[] = [
  {
    id: "github",
    emoji: "🎡",
    title: "깃허브",
    url: "https://github.com/phk08060-pixel",
  },
  {
    id: "blog",
    emoji: "🎰",
    title: "블로그",
    url: "https://blog.naver.com/phk08060",
  },
  {
    id: "email",
    emoji: "🎃",
    title: "이메일",
    url: "mailto:phk08060@naver.com",
  },
];

// 프로필과 링크는 이 파일만 수정하면 됩니다.

export type Profile = {
  name: string;
  bio: string;
  /** public/ 폴더 기준 경로 */
  image: string;
};

export type LinkItem = {
  /** 클릭 수 집계에 쓰는 고유 값. 한 번 정하면 바꾸지 마세요. */
  id: string;
  title: string;
  url: string;
};

export const profile: Profile = {
  name: "박희경",
  bio: "열심히 공부하는 바이브코더",
  image: "/profile.svg",
};

// TODO: 아래 url을 실제 내 주소로 바꿔주세요.
export const links: LinkItem[] = [
  { id: "github", title: "GitHub", url: "https://github.com/" },
  { id: "blog", title: "블로그", url: "https://velog.io/" },
  { id: "instagram", title: "Instagram", url: "https://www.instagram.com/" },
];

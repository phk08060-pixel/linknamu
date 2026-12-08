# 링크나무

내 모든 링크를 한 페이지에 모아두고, 하나의 URL로 공유하는 서비스입니다.

## 실행

```bash
npm install
npm run dev
```

http://localhost:3000 에서 확인합니다.

## 내 정보 수정

- 이름·소개·링크: `src/data/profile.ts`
- 프로필 사진: `public/`에 사진을 넣고 `profile.image` 경로를 변경

## 클릭 수 집계 (MongoDB Atlas)

1. `.env.example`을 `.env.local`로 복사합니다.
2. `MONGODB_URI`에 Atlas 연결 문자열을 넣고 서버를 다시 시작합니다.

클릭 수는 `linknamu` DB의 `clicks` 컬렉션에 링크별로 저장되고, 각 카드 오른쪽에 표시됩니다.
`MONGODB_URI`가 없어도 페이지는 동작하며, 클릭 수는 저장되지 않고 0회로 보입니다.

- `GET /api/clicks`: 모든 링크의 클릭 수
- `POST /api/clicks/[id]`: 해당 링크의 클릭 수 1 증가

## 배포 (Vercel)

Vercel 프로젝트의 환경 변수에 `MONGODB_URI`를 등록합니다.

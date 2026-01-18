# 푼토 뱅떼 (PUNTO VEINTE) — 스키 렌탈 사이트

Next.js(App Router) + Prisma + PostgreSQL(Neon) 기반으로 구성된 간단한 홍보/문의(Q&A) 사이트입니다.  
상품(72시간 렌탈)과 사은품(택 1) 정보가 홈에서 잘 보이도록 구성되어 있습니다.

## 1) 로컬 실행

### 1-1. 설치
```bash
npm install
```

### 1-2. 환경변수 설정
프로젝트 루트에 `.env` 파일을 만들고 아래처럼 설정하세요.

```env
DATABASE_URL="(Neon Postgres 연결 문자열)"
```

> 참고: `.env.example` 파일을 복사해서 사용해도 됩니다.

### 1-3. DB 마이그레이션 & Prisma Client 생성
```bash
npx prisma generate
npx prisma migrate dev --name init
```

### 1-4. 실행
```bash
npm run dev
```

---

## 2) 무료 배포 (추천: Vercel + Neon)

### 2-1. Neon(Postgres) 생성
1) Neon에서 새 프로젝트 생성  
2) Connection string 복사

### 2-2. GitHub에 푸시
```bash
git init
git add .
git commit -m "init"
git branch -M main
git remote add origin <YOUR_REPO_URL>
git push -u origin main
```

### 2-3. Vercel 배포
1) Vercel → New Project → GitHub Repo Import  
2) **Environment Variables** 에 `DATABASE_URL` 추가  
3) Deploy

✅ 이 프로젝트는 `build` 단계에서 자동으로 아래가 실행됩니다.
- `prisma generate`
- `prisma migrate deploy`
- `next build`

따라서 Vercel에서 별도 설정 없이도 DB 테이블이 자동으로 적용됩니다.

---

## 3) 이미지 교체

로컬 이미지는 `public/img/` 폴더에 있습니다.

- Hero: `public/img/hero-ski.svg`
- 상품: `public/img/product-*.svg`
- 사은품: `public/img/gift-*.svg`

원하는 실제 이미지(jpg/png/webp)로 바꾸고 코드의 경로만 그대로 두면 됩니다.

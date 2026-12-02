# Amway ABO 웰니스 AI - 프로젝트 규칙

## 프로젝트 개요

- **목표**: 암웨이 ABO(정주희)가 운영하는 웰니스 AI 비즈니스 & 웰니스 컨설턴트
- **핵심 채널**: 카카오톡 채널 챗봇 + React 웹뷰 Mini-App
- **백엔드**: Node.js + Express + TypeScript
- **AI 엔진**: OpenAI API (GPT-4o / text-embedding-3)
- **데이터베이스**: 개발 시 SQLite, 운영 시 PostgreSQL (Prisma ORM)
- **벡터 DB**: Pinecone 또는 Chroma (RAG용)
- **메시징**: 카카오 비즈메시지 API (알림톡/친구톡)

## 빠른 시작

```bash
# 1. 의존성 설치
npm install

# 2. 환경 변수 설정
Copy-Item .env.example .env
# .env 에 OPENAI_API_KEY, KAKAO_CHANNEL_TOKEN, PINECONE_API_KEY 등을 입력

# 3. DB 마이그레이션 및 Prisma 클라이언트 생성
npm run db:setup

# 4. 개발 서버 실행 (백엔드 3001, 프론트엔드 5173)
npm run dev
```

## 주요 스크립트

| 스크립트 | 설명 |
|----------|------|
| `npm run dev` | 백엔드 + 프론트엔드 동시 개발 서버 실행 |
| `npm run build` | 백엔드 TypeScript 빌드 + 프론트엔드 Vite 빌드 |
| `npm run start` | 백엔드 프로덕션 서버 실행 |
| `npm run db:setup` | Prisma client 생성 + DB 마이그레이션 |
| `npm run db:studio` | Prisma Studio 실행 |

## 폴더 구조

```
.
├── backend/          # Express API 서버
│   ├── src/
│   │   ├── index.ts         # 서버 진입점
│   │   ├── routes/          # API 엔드포인트
│   │   └── lib/             # AI, DB, 카카오, Cron 등 유틸
│   └── prisma/schema.prisma # 데이터 모델
├── frontend/         # React + Vite 웹뷰 Mini-App
│   └── src/
│       ├── App.tsx
│       └── pages/           # 채팅, 체성분, 제품, 세미나, 관리자
├── docs/             # 기능명세서 등 문서
└── docker-compose.yml # PostgreSQL + Chroma (선택)
```

## 개발 규칙

- **TypeScript**만 사용합니다.
- **`.env.example`**를 참고해 `.env`를 작성하고, 실제 비밀값은 절대 커밋하지 않습니다.
- **pre-commit hook**: `npm install` 시 `.git/hooks/pre-commit`이 설치됩니다. `.env`, `.env.local`, `*.db`, `*.db-journal` 파일을 실수로 커밋하면 자동으로 차단됩니다.
- **개인정보(체성분, 전화번호 등)는 AES-256 암호화 후 저장**합니다.
- **질병 치료/예방, 월소득 확정 등 과대광고 문구**는 AI 응답에서 필터링합니다.
- **식약처 승인 기능성 문구**만 사용하고, 암웨이 공식 라벨/가이드라인 내에서 답변합니다.
- **AI 응답 마무리**에는 줄바꿈 후 `더 나은 건강 상담과 제품 추천은 정주희 ABO에게 문의하세요^^`를 항상 추가합니다. 이 문구를 중복하지 않도록 `backend/src/lib/ai.ts`에서 후처리합니다.

## Git / 커밋·푸시 규칙

- **커밋(commit)과 푸시(push)는 정주희 ABO(사용자)의 명시적 승인을 받은 후에만 진행합니다.**
- 변경사항을 commit 하거나 push 하기 전, 반드시 "커밋/푸시해도 될까요?" 또는 동등한 승인을 구해야 합니다.
- 승인 없이 `git commit`, `git push`, `gh pr create`, `gh pr merge` 등 git remote에 영향을 주는 명령을 실행해서는 안 됩니다.
- 비밀값, API 키, 개인정보가 포함된 파일이 staging area에 있는지 다시 한번 확인하고, pre-commit hook 경고가 있으면 즉시 중단합니다.

- **체크아웃, git restore 등 변경 이력을 되돌리는 작업은 사전 승인을 받아야 합니다.**

## 외부 서비스 연동

- **OpenAI API**: `OPENAI_API_KEY` 필요 (채팅/체성분 OCR/뉴스레터/임베딩)
- **카카오 비즈메시지**: `KAKAO_CHANNEL_TOKEN`, `KAKAO_API_KEY` 필요 (알림톡/친구톡)
- **카카오 오픈채팅**: `VITE_KAKAO_CHANNEL_URL` = `https://open.kakao.com/o/swrk4QLi` — 일정 카드 등 "카카오톡으로 문의" 연결은 항상 이 오픈채팅 URL로 보냅니다 (코드 기본값도 동일).
- **Pinecone/Chroma**: `PINECONE_API_KEY`, `PINECONE_INDEX` 또는 `CHROMA_URL` 필요 (RAG 벡터 검색)
- **a-clic 구매 링크**: `A_CLIC_SPONSOR_ID` 필요 (암웨이 후원자 번호)
- **개인정보 암호화**: `ENCRYPTION_KEY` 필요 (AES-256 64자 hex)
- **Docker 사용 시**: `docker-compose up -d db chroma` 로 PostgreSQL과 Chroma 실행 가능

## 프론트엔드 페이지 구성 규칙

- 공통 `Footer`(`frontend/src/components/Footer.tsx`)는 카피라이트(`© YYYY 주희의 뉴스레터 AI. All rights reserved.`)만 표시하며, 별도 메뉴 링크를 두지 않습니다.
- 모든 새로운 페이지에는 App.tsx 라우트에 등록할 때 Footer를 포함해야 합니다.
- `frontend/src/pages`에 추가하는 모든 일반 페이지는 `PageLayout` 컴포넌트로 콘텐츠를 감싸, `/` (Home)과 동일한 좌측 브랜드 레일(`BrandRail`)을 유지해야 합니다.
- `BrandRail` 마크업은 `Home.tsx` 등 개별 페이지에 직접 복사하지 말고, 반드시 `BrandRail.tsx`를 통해 사용해야 합니다. 브랜드 레일의 내용이나 구조를 수정할 때는 `BrandRail.tsx` 또는 `PageLayout.tsx`만 수정하면 모든 일반 페이지에 자동으로 적용됩니다.
- 관리자 페이지(`/joohee0229`, `/admin` 등)는 `PageLayout`을 사용하지 않고 독립적인 레이아웃을 유지합니다.
- 프로모션 카드(`.promotion-card`)의 본문 문구는 `<br>` 등 강제 줄바꿈 없이 한 문장으로 작성합니다. 줄바꿈 위치는 CSS(`text-align: justify`, `letter-spacing: -0.02em`)에 맡겨 첫 줄부터 양끝이 꽉 차게 정렬되고, 마지막 줄은 자연 정렬되도록 합니다.

## 월별 콘텐츠 업데이트 규칙

### 놓칠 수 없는 프로모션 — 카드 이미지는 암웨이 메인 배너 사용

- `Home.tsx` "놓칠 수 없는 프로모션" 카드 이미지는 `https://www.amway.co.kr/main?clear=true` 상단 캐러셀의 공식 배너(`w_mainBnr_*.jpg`, 540x270)를 사용합니다. 별도 제품 컷을 만들거나 임의 이미지를 쓰지 않습니다.
- 매칭은 이름이 아니라 `notificationCode`로 합니다 — 메인 페이지에서 `a[href*=notificationCode]` 안의 `img`를 추출하면 배너 이미지 ↔ 프로모션 공지가 바로 대응됩니다.
- amway.co.kr 페이지는 DataDome 봇 차단으로 curl 조회가 안 되므로 목록 추출은 브라우저(Orca 탭의 `orca eval` 등)에서 합니다. 이미지 CDN(`media.amway.co.kr`, `/_ui/_noticeImg/`)은 curl로 바로 다운로드됩니다.
- 저장은 `frontend/public/promo-<제품-slug>.jpg`에 원본 그대로(리사이즈 불필요). 교체로 미사용이 된 기존 이미지는 삭제해 `public/`을 정리합니다.
- 메인 배너에 없는 프로모션은 기존 이미지를 유지하거나, 프로모션 상세 페이지의 `_noticeImg/.../prod_*.png` 중 대표 컷을 사용합니다.
- 카드 내용도 함께 갱신합니다 — `h3`는 `[카테고리] 공식 프로모션명`, `p`는 한 문장 소개, `href`는 실제 암웨이 공지 URL(사용자가 보내준 `app.goo.gl` 단축 링크는 302 대상 주소로 풀어서 사용), `track.contentId/contentName`도 맞춥니다.

### 그 외 월별 항목

- `EventCalendar.tsx`의 `EVENTS`는 `eventDate(일, 시, 분)`가 보는 달 기준 날짜를 만들므로, 일자·시간·장소·제목만 매달 갈아끼우면 됩니다. `/api/seminars` DB 일정과 합쳐져 표시됩니다.
- "주희의 추천템" 카드 이미지는 각 제품 페이지의 공식 제품 사진(`media.amway.co.kr/.../<코드>_1_640*.jpg`, 640px)을 `recommend-<slug>.jpg`로 저장해 사용하고, 문구는 제품 페이지의 meta description을 한 문장으로 다듬습니다.
- "지난달 주희 하이라이트"는 사용자가 보내준 사진·문구 그대로 사용합니다 — 회전·크롭하지 않고 리사이즈(`sips -Z 1200`, jpg 85)만 합니다. 카드 썸네일은 CSS가 정사각형으로 중앙 크롭합니다.

# DETOUR

> Take the other way. 익숙한 하루에서, 조금 다른 길로.

상상력과 호기심을 바탕으로 일상 속 새로운 경험을 발견하는 모바일 중심 서비스입니다. 디자인은 **Soft Adventure — 부드러운 모험**: 크림·세이지·포레스트 팔레트, 등고선 지도, 점선 경로, 필드 노트 무드를 사용합니다.

## 시작하기

Node.js 24 이상과 npm을 사용합니다. `.nvmrc`는 24로 고정합니다.

```bash
nvm use
npm ci
npm run dev
```

[http://localhost:3000](http://localhost:3000)에서 확인합니다. 환경 변수 없이 실행됩니다.

## 명령어

| 명령어           | 용도                              |
| ---------------- | --------------------------------- |
| `npm run dev`    | 개발 서버                         |
| `npm run build`  | 프로덕션 빌드                     |
| `npm start`      | 빌드된 앱 실행                    |
| `npm run check`  | ESLint, TypeScript, Prettier 확인 |
| `npm run format` | 코드 포맷 정리                    |

## 구성

Next.js App Router, React, TypeScript, Tailwind CSS 4, Lucide 아이콘을 사용합니다. 잠금 파일은 `package-lock.json`을 기준으로 합니다.

```text
src/
  app/                   # 라우트, 메타데이터, 공통 스타일
  components/            # 공통 앱 프레임과 탐험 지도 SVG
  features/experiences/  # 샘플 데이터, 탐험 입력/결과, 로컬 저장
  types/                 # 경험과 추천 조건의 타입
docs/
  product.md             # 기존 ChatGPT 기획을 정리한 제품 기준
  design.md              # Soft Adventure 디자인 토큰과 UX 기준
```

## 초기 세팅 범위

- `/`: Soft Adventure 컨셉의 모바일 퍼스트 홈. 계획 짜기와 랜덤 선택이 주요 진입점입니다.
- `/plan`: 시간·동행자 입력과 샘플 퀘스트 미리보기.
- `/random`: 시간만 선택하는 랜덤 샘플 퀘스트 미리보기.
- `/collection`: 브라우저에 저장한 활동 목록. 새로고침 후에도 유지됩니다.
- `/profile`: 성향 테스트와 기본 설정을 위한 안내 화면.

현재 샘플 선택에는 **시간 조건만 반영**됩니다. 동행자 입력은 향후 추천 연동을 위한 UI입니다. AI 생성, 로그인, 서버 DB, 실제 장소·지도·날씨 연동, 성향 테스트, 퀘스트 완료·사진·메모 기록은 아직 구현하지 않았습니다. 브라우저 저장 데이터는 기기나 계정 간 동기화되지 않습니다.

## 이어서 개발하기

제품 범위와 단계는 [제품 기획](docs/product.md), 화면 기준은 [디자인 가이드](docs/design.md)를 참고하세요. 외부 연동 키는 `.env.local`에 보관하고, 서버 전용 키에 `NEXT_PUBLIC_` 접두사를 사용하지 않습니다.

기반 설정 참고: [Next.js 설치 가이드](https://nextjs.org/docs/app/getting-started/installation), [Tailwind CSS Next.js 가이드](https://tailwindcss.com/docs/installation/framework-guides/nextjs).

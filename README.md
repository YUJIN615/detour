# DETOUR

> Take the other way. 익숙한 하루에서, 조금 다른 길로.

상상력과 호기심을 바탕으로 일상 속 새로운 경험을 발견하는 모바일 중심 서비스입니다. 디자인은 **Soft Adventure — 부드러운 모험**: 크림·세이지·포레스트 팔레트, 등고선 지도, 점선 경로, 필드 노트 무드를 사용합니다.

## 시작하기

Node.js 24 이상과 pnpm을 사용합니다. `.nvmrc`는 24로 고정합니다.

```bash
nvm use
pnpm install
pnpm dev
```

[http://localhost:3000](http://localhost:3000)에서 확인합니다. 환경 변수 없이 실행됩니다.

## 명령어

| 명령어            | 용도                              |
| ----------------- | --------------------------------- |
| `pnpm dev`        | 개발 서버                         |
| `pnpm build`      | 프로덕션 빌드                     |
| `pnpm start`      | 빌드된 앱 실행                    |
| `pnpm run check`  | ESLint, TypeScript, Prettier 확인 |
| `pnpm run format` | 코드 포맷 정리                    |

## 구성

Next.js App Router, React, TypeScript, Tailwind CSS 4, Lucide 아이콘을 사용합니다. 잠금 파일은 `pnpm-lock.yaml`을 기준으로 합니다.

```text
src/
  app/                   # 라우트, 메타데이터, 공통 스타일
    explore/             # 기념일 엽서 탐색 탭
    collection/[slug]/   # 경험 도감 상세(체크리스트·메모)
  components/            # 공통 앱 프레임과 탐험 지도 SVG
  features/
    experiences/         # 활동 카탈로그, 추천, 플래너, 도감, 로컬 저장
    personality/         # 성향 테스트 문항·결과·저장
  types/                 # 경험과 추천 조건의 타입
scripts/                 # Node 버전을 맞춰 next를 실행하는 래퍼
docs/
  product.md             # 기존 ChatGPT 기획을 정리한 제품 기준
  design.md              # Soft Adventure 디자인 토큰과 UX 기준
```

## 현재 구현 범위

- `/`: 랜덤 카피와 두 진입점(계획 짜기·랜덤 선택)의 모바일 퍼스트 홈.
- `/plan`: 성향 매칭(가깝게·섞어서·랜덤), 시간·동행자, 실내외·새로움·예산·날씨·이벤트 세부 옵션으로 활동 추천.
- `/random`: 시간만 고르고 나머지는 우연에 맡기는 추천. 미스터리 모드(기본값)로 저장하면 단계를 완료할 때마다 다음 단계가 공개됩니다.
- `/explore`: 기념일·연말 같은 특별한 날을 위한 엽서형 추천.
- `/collection`: 저장한 활동 목록. `/collection/[slug]` 상세에서 체크리스트 진행, 활동 날짜, 메모, 사진을 기록합니다.
- `/profile`: 탐험 성향 테스트와 결과 카드.

활동은 성향·장소·시간·비용 메타데이터를 가진 정적 카탈로그(100여 개)에서 추천합니다. 서버 기반 생성·검증, 로그인, 실제 장소·지도·날씨 연동은 아직 없으며, 저장 데이터는 브라우저(localStorage)에만 보관되어 기기 간 동기화되지 않습니다.

## 이어서 개발하기

제품 범위와 단계는 [제품 기획](docs/product.md), 화면 기준은 [디자인 가이드](docs/design.md)를 참고하세요. 외부 연동 키는 `.env.local`에 보관하고, 서버 전용 키에 `NEXT_PUBLIC_` 접두사를 사용하지 않습니다.

기반 설정 참고: [Next.js 설치 가이드](https://nextjs.org/docs/app/getting-started/installation), [Tailwind CSS Next.js 가이드](https://tailwindcss.com/docs/installation/framework-guides/nextjs).

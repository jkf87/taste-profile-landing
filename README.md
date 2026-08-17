# Taste Profile Landing

취향 레퍼런스를 제품 사실, 디자인 계약, 안정적인 레이아웃, 실제 랜딩페이지 코드로 연결하는 독립형 Codex 스킬입니다.

![Taste Profile Landing 5단계 사용 흐름](docs/usage-comic.png)

## 한눈에 보기

이 스킬은 다음 작업을 한 흐름으로 처리합니다.

1. 레퍼런스, 스크린샷, 선호 순위, 공식 페이지에서 입력을 수집합니다.
2. `PRODUCT.md`와 `DESIGN-<route>.md`에 제품 사실과 디자인 결정을 기록합니다.
3. 현재 프로젝트의 컴포넌트와 토큰을 먼저 확인하고 랜딩페이지를 구현합니다.
4. Impeccable Live가 켜져 있으면 브라우저에서 선택한 요소의 변형을 처리합니다.
5. 선택 결과를 일반 소스에 반영하고 임시 마커를 정리한 뒤 요청한 깊이로 확인합니다.

문서 우선 설계, 컴포넌트 재사용, 안정 레이아웃, 외부 코드 변환, 규칙 추적 방식을 프레임워크 중립 규칙으로 구성했습니다. 기본 실행에는 UI 프레임워크, Storybook, pnpm, Taste MCP, 이미지 생성 CLI, Impeccable가 필요하지 않습니다.

MUI와 Storybook이 필요한 작업에는 별도 선택형 프로파일을 제공합니다. 프로파일을 선택하면 독립 구현한 52개 컴포넌트, 57개 스토리, 207개 UI 택소노미, Controls, 접근성 패널, Vitest 브라우저 러너, 동기화·생성 스크립트가 함께 설치됩니다.

## 설치

### Codex 전역 설치

```bash
mkdir -p ~/.codex/skills
git clone https://github.com/jkf87/taste-profile-landing.git \
  ~/.codex/skills/taste-profile-landing
```

Codex를 새로 시작한 뒤 `$taste-profile-landing`으로 호출합니다.

### 프로젝트에만 설치

프로젝트 루트에서 실행합니다.

```bash
mkdir -p .agents/skills
git clone https://github.com/jkf87/taste-profile-landing.git \
  .agents/skills/taste-profile-landing
```

팀 저장소에 포함할 때는 이 폴더를 커밋하고, 포함하지 않을 때는 프로젝트의 `.gitignore` 정책에 맞춰 관리하세요.

### 업데이트

```bash
git -C ~/.codex/skills/taste-profile-landing pull --ff-only
```

## MUI + Storybook 프로파일

새 React 작업실을 시작할 때 빈 폴더를 대상으로 설치합니다.

```bash
python3 ~/.codex/skills/taste-profile-landing/scripts/install_profile.py \
  mui-storybook \
  --target ./my-design-workshop

cd ./my-design-workshop
pnpm install
pnpm run sync
pnpm check
pnpm dev
```

Storybook은 별도 터미널에서 실행합니다.

```bash
cd ./my-design-workshop
pnpm storybook
```

프로파일 설치기는 새 폴더 또는 비어 있는 일반 폴더만 받습니다. 심볼릭 링크와 내용이 있는 대상은 거부하고, 임시 폴더에서 복사를 끝낸 다음 대상을 원자적으로 교체합니다. 사용 중인 React 프로젝트에 적용할 때는 `$taste-profile-landing`에 “MUI·Storybook 프로파일에서 테마와 선택한 컴포넌트만 현재 프로젝트 방식으로 통합해줘”라고 요청하세요.

### 프로파일 구성

| 기능 | 포함 내용 |
|---|---|
| MUI 커스텀 테마 | 팔레트, 타이포그래피, 간격, 모양, 그림자, breakpoint, transition, z-index, component override |
| 재사용 자산 | 7개 범주의 독립 MUI 컴포넌트 52개와 colocated story |
| Storybook 작업실 | 57개 스토리, Controls, Docs, taxonomy·catalog·rule graph overview |
| 접근성·Vitest | a11y addon, 8개 계약·안전 테스트, 57개 Chromium story test, 핵심 play assertion, blocking axe gate |
| UI 택소노미 | 9개 그룹, 207개 항목 |
| 워크플로우 | `component-work`, `convert-external`, `stable-layout` |
| 외부 컴포넌트 변환 | React·TypeScript·Tailwind·styled-components를 MUI theme·`sx`·기존 자산으로 변환 |
| 자동화 | 52개 컴포넌트 생성, component catalog, story mapping, rule graph, `docs/COMPONENTS.md` 동기화 |
| 실행 템플릿 | React 19, Vite, MUI 7, Storybook 10, Vitest 4, pnpm lockfile |

## 30초 시작

아래처럼 목표, 사실 원본, 레퍼런스, 경로를 함께 알려주세요.

```text
$taste-profile-landing 사용.
공식 내용은 https://example.com/course 를 기준으로 확인해줘.
가격, 날짜, 강사, 커리큘럼은 그대로 유지해줘.
첨부한 두 이미지의 색감과 레이아웃 흐름을 반영해
/design-camp 경로에 새 마케팅 페이지를 만들어줘.
내가 직접 볼 예정이라 Owner review 모드로 확인해줘.
```

스킬은 저장소 구조와 기존 컴포넌트를 확인한 뒤, 사실 원장과 디자인 계약을 만들고 실제 경로를 구현합니다.

## 만화로 보는 5단계

### 1. 취향과 제품 사실 모으기

다음 입력을 자유롭게 섞어 사용할 수 있습니다.

- 참고 웹사이트 URL
- 스크린샷과 생성 이미지
- “4번 색, 1번 레이아웃, 6번 분위기” 같은 선택 기록
- 공식 가격, 일정, 강사, 커리큘럼, 신청 링크
- 유지할 기존 경로와 내비게이션
- 싫어하는 버튼, 모션, 카피 패턴

웹 탐색을 사용할 수 있으면 변동 가능성이 있는 사실을 1차 출처에서 다시 확인합니다. 탐색 기능이 없으면 사용자 제공 값을 그대로 기록하고 확인 상태를 표시합니다.

### 2. 디자인 계약 만들기

스킬에 포함된 템플릿을 기준으로 문서를 작성합니다.

- `PRODUCT.md`: 목표, 사용자, 전환 행동, 사실 원장
- `DESIGN-<route>.md`: 토큰, 레이아웃, 컴포넌트, 모션, 검증 범위
- `TASTE.md`: 다음 페이지에서도 재사용할 취향 기록

레이아웃은 공간 모델을 먼저 정합니다. fluid, fixed, hybrid 중 하나를 고른 뒤 영역 크기 정책, 좁은 화면 reflow, 미디어 자리 예약, overflow 정책을 연결합니다.

### 3. 현재 프로젝트 방식으로 구현하기

패키지와 컴포넌트를 먼저 조사합니다. 각 UI 단위는 `reuse`, `extend`, `create`, `remove`로 분류합니다. 기존 토큰과 라우팅, 스타일링 방식을 사용하며 스킬 실행만을 위한 UI 라이브러리를 추가하지 않습니다.

가격, 날짜, 강사, 커리큘럼, CTA는 선택 가능한 HTML로 작성합니다. 생성 이미지는 분위기를 담당하고 제작 프롬프트나 출처를 sidecar 파일에 남깁니다. 이미지 생성 기능이 없으면 CSS 도형, 프로젝트 보유 에셋, 명시적인 플레이스홀더로 완성합니다.

### 4. Impeccable Live로 선택 영역 다듬기

Impeccable Live가 설치되어 있고 사용자가 실행을 요청한 경우에만 이 단계가 켜집니다.

1. Live 화면에서 요소를 선택합니다.
2. Generate 또는 Steer 요청을 입력합니다.
3. Codex가 대기 중인 이벤트를 받아 변형을 게시합니다.
4. 브라우저에서 변형을 비교하고 하나를 선택합니다.
5. Codex가 선택 결과를 프로젝트 소스로 옮깁니다.

Live 요청을 보낸 뒤 같은 내용을 채팅에 반복할 필요가 없습니다. Codex는 세션이 끝날 때까지 이벤트 polling을 이어갑니다.

Live를 사용하지 않는 환경에서는 같은 `DESIGN-<route>.md`를 기준으로 소스를 직접 수정합니다.

### 5. 소스 정리와 확인

선택 결과를 반영한 뒤 preview CSS, 임시 wrapper, marker, inline parameter를 제거합니다. 확인 깊이는 요청에 맞춰 선택합니다.

| 모드 | 실행 내용 |
|---|---|
| Owner review | 프로젝트 기본 검사, 실제 브라우저 1회, 반응형 변경 시 좁은 화면 1회 |
| Full release | 반응형, 상호작용, CJK, 사실, 에셋, 증거 무결성 전체 매트릭스 |

“내가 직접 볼 테니 상세 QA는 생략해줘”라고 요청하면 Owner review 모드가 적용됩니다. 스크린샷 비교와 반복 리뷰는 생략되며 빌드와 최소 브라우저 확인은 유지됩니다.

## 자주 쓰는 요청 예시

### 레퍼런스에서 새 경로 만들기

```text
$taste-profile-landing으로 이 두 레퍼런스의 디자인 메커니즘을 분석하고
/workshop 경로를 만들어줘. 브랜드명과 이미지는 새로 구성해줘.
```

### 정확한 사실 유지하기

```text
공식 페이지를 사실 원본으로 사용해줘.
가격, 날짜, 강사, 커리큘럼, 신청 URL은 정확히 유지하고
나머지 카피와 시각 구성은 새 마케팅 흐름으로 작성해줘.
```

### 선택한 요소만 수정하기

```text
$impeccable live를 사용해줘.
내가 브라우저에서 선택한 히어로 CTA의 크기와 대비만 다듬고
주변 레이아웃과 상품 정보는 유지해줘.
```

### 상세 시각 QA 생략하기

```text
Owner review 모드로 진행해줘.
빌드와 실제 페이지 smoke만 확인하고 캡처, 비교표, 리뷰 에이전트는 생략해줘.
```

## 독립 실행 설계

| 항목 | 필수 여부 | 없을 때 동작 |
|---|---:|---|
| Codex 또는 호환 스킬 실행기 | 필수 | 스킬 자체를 실행할 주체가 필요합니다 |
| Git | 설치·업데이트에 사용 | ZIP 다운로드로 설치할 수 있습니다 |
| Python 3 | 선택 | 번들 점검 스크립트만 건너뜁니다 |
| Taste MCP | 선택 | 스크린샷, 선택 기록, 기본 취향 파일을 사용합니다 |
| 이미지 생성기 | 선택 | CSS, 기존 에셋, 플레이스홀더를 사용합니다 |
| Impeccable Live | 선택 | 디자인 계약을 기준으로 직접 편집합니다 |
| Storybook·MUI·pnpm | 선택 | 프로파일을 요청할 때만 해당 프로젝트에 설치합니다 |

번들 Python 스크립트는 표준 라이브러리만 사용하며 네트워크 요청을 실행하지 않습니다.

## 패키지 점검

```bash
cd ~/.codex/skills/taste-profile-landing
python3 scripts/doctor.py
python3 -m unittest discover -s tests
python3 scripts/audit_static_routes.py --help
python3 scripts/install_profile.py --help
```

정적 경로 프로젝트에서는 다음 검사도 사용할 수 있습니다.

```bash
python3 scripts/audit_static_routes.py \
  --root /absolute/path/to/site \
  --new-route /design-camp/ \
  --existing-route / \
  --application-url https://example.com/apply \
  --require-timezones
```

React, Next.js, Astro, SvelteKit 등에서는 프로젝트 기본 build, lint, test와 실제 앱 경로 smoke를 우선합니다.

## 저장소 구성

```text
.
├── SKILL.md                     실행 워크플로우
├── agents/openai.yaml           Codex 표시 정보
├── assets/                      PRODUCT, DESIGN, TASTE 템플릿
│   └── profiles/mui-storybook-react/
│       └── React·MUI·Storybook 실행 템플릿
├── references/
│   ├── core-workflow.md         계획·컴포넌트·레이아웃 흐름
│   ├── portability.md           독립 실행과 변환 정책
│   ├── taste-profile.md         기본 취향 기준
│   ├── acceptance.md            확인 모드와 체크리스트
│   ├── impeccable-live.md       선택형 Live 이벤트 계약
│   └── mui-storybook-profile.md 선택형 React 작업실 계약
├── scripts/
│   ├── doctor.py                패키지 무결성과 외부 의존성 점검
│   ├── install_profile.py       선택형 프로파일 충돌 방지 설치기
│   └── audit_static_routes.py   정적 경로 점검
└── docs/usage-comic.png         5단계 사용법 만화
```

## 설계 원칙

- 제품 사실은 출처와 함께 기록합니다.
- 레퍼런스의 구조와 움직임을 분석하고 새 정체성으로 구현합니다.
- 기존 컴포넌트와 프로젝트 토큰을 먼저 사용합니다.
- 반응형 DOM 순서와 키보드 흐름을 유지합니다.
- 한글 제목에는 `word-break: keep-all`과 의미 단위 줄바꿈을 적용합니다.
- 한국어 카피에서 `A가 아니라 B`, `A보다 B`, `A를 넘어 B` 같은 대조 틀을 피합니다.
- 사용자 소유 변경과 관련 없는 경로를 그대로 둡니다.
- 사용자가 선택한 검증 모드가 초록색이 되면 작업을 마칩니다.

## 출처와 크레딧

README 만화의 표현 방식은 [handdrawn-ppt](https://github.com/jkf87/handdrawn-ppt)의 clean 모드를 따라 제작했습니다. 캐릭터는 사용자 제공 원본을 바탕으로 사용했습니다.

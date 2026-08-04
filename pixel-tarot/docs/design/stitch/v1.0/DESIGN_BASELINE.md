# Pixel Tarot Design Baseline v1.0

| 항목 | 값 |
|------|-----|
| 문서 상태 | **Approved Baseline** |
| 기준일 | 2026-08-04 |
| 프로젝트 | Pixel Tarot — 오늘의 세 장 |
| 출처 | `docs/stitch_pixel_tarot_app_design v1.0.zip` |
| 토큰 원본 | `extracted/.../ethereal_pixel/DESIGN.md` |

---

## Design Direction

- Mystic Minimalist
- 16-bit Pixel Art Accent (제한 영역만)
- Ivory / Cream Background
- Deep Navy Primary
- Muted Gold Accent
- 충분한 여백, 카드 중심, 절제된 장식
- 명확한 모바일 Touch Interaction

---

## 확정 화면 목록

| 화면 | ZIP 폴더 | 선정 근거 |
|------|----------|-----------|
| Home | `_2` | 유일 Home 시안 |
| Question Select | `_4` | 유일 질문 선택 시안 |
| Card Draw | `_8` | Deep Navy 전체 배경 (Pure Black 아님) |
| Card Confirm | `_1` | 과거·현재·조언 **가로 3열** |
| Reading Result | `_9` | 한국어 최신 결과 화면 |
| Reading History | `_10` | 한국어 중심 최신 시안 (하단 홈/기록) |

### 제외 시안

| ZIP 폴더 | 사유 |
|----------|------|
| `_3` | Card Draw 대체 시안 — 헤더 Ivory + 본문 과다하게 어두운 톤. `_8` 우선 |
| `_6` | Reading Result 영문 잔존 (`Your Daily Reading`, `Synthesis`) |
| `_7` | Card Confirm 세로 긴 이전 시안 |
| `_5` | History 영문 nav (`Home`/`History`). `_10` 우선 |

> Onboarding은 Stitch ZIP에 없음. MVP 전투명령서 문구 + 본 Baseline 토큰으로 Phase 2에서 재구성한다.

---

## Color

Stitch `ethereal_pixel` 기준 (RN 적용 별칭 포함):

| Token | Hex | 용도 |
|-------|-----|------|
| background / surface | `#FBF9F5` | 기본 배경 |
| surface-container-low | `#F5F3EF` | 보조 표면 |
| surface-container | `#EFEEEA` | 패널 |
| primary | `#181534` | Deep Navy — CTA, 헤더, 강조 |
| primary-container | `#2D2A4A` | Draw 배경·강조 컨테이너 |
| on-primary | `#FFFFFF` | Navy 위 텍스트 |
| secondary | `#775A19` | Muted Gold |
| secondary-container | `#FED488` | Gold soft |
| on-surface | `#1B1C1A` | 본문 |
| on-surface-variant | `#47464D` | 보조 문구 |
| outline / outline-variant | `#78767E` / `#C9C5CE` | 구분선·보더 |
| tertiary-fixed | `#E9DDFF` | 선택 칩·라벤더 soft |
| error | `#BA1A1A` | 오류 |

---

## Typography

- UI 본문/헤더: 시스템 Sans (Stitch의 Be Vietnam Pro는 Reference). 폰트 파일 임의 복사 금지.
- Brand 타이틀: 굵은 디스플레이 스케일, 과도한 Pixel Font 전면 사용 금지.
- Body line-height 여유 있게 (≈1.5~1.6).
- Label: 작은 메타데이터, letter-spacing 약간 확대 가능.

| Role | Size | Weight |
|------|------|--------|
| brand / display | 28 | 700 |
| title / headline | 20–24 | 600–700 |
| body | 15–16 | 400 |
| label / caption | 12–14 | 500 |

---

## Spacing / Radius / Touch

- Spacing unit 4px — xs4 / sm8 / md16 / lg24 / xl32 / xxl48
- Screen horizontal padding: 20px
- Radius: soft (4–8), card ≈4–6
- Touch target 최소 44–48px

---

## Navigation

- Expo Router Stack + 필요 시 Home/History 하단 탭 영역
- 사용자 행동 문구 한국어 통일: 홈 / 기록
- 서비스명 `Pixel Tarot`, 카드 영문명 유지 가능

---

## 화면별 Interaction (Baseline)

### Home (`_2`)
- Primary CTA 1개: **오늘의 세 장** → Question Select
- Secondary: **지난 리딩** → Reading History
- 최근 Reading 요약 영역 (없으면 Empty)
- 하단: 홈 / 기록

### Question Select (`_4`)
- Category 5종 선택 (미선택 시 Validation)
- 질문 입력 선택(optional), 최대 길이 제한
- CTA: **카드 섞기** → Card Draw

### Card Draw (`_8`) — Phase 3
- Deep Navy 배경, 뒤집힌 카드 그리드
- 3장 선택·순서·중복 방지, 완료 전 CTA 비활성

### Card Confirm (`_1`) — Phase 3
- 가로 3열 과거|현재|조언, 탭으로 개별 공개
- 3장 공개 후 **해석 보기** 활성

### Reading Result (`_9`) — Phase 4
- 카드 3장 → 종합 해석 → 실천 제안 → 저장/공유 → 다시 뽑기

### Reading History (`_10`) — Phase 5
- 최신순 목록, 상세·삭제

---

## 한국어 문구 기준

| 영문/이전 | 한국어 |
|-----------|--------|
| Your Daily Reading | 오늘의 리딩 |
| Synthesis | 종합 해석 |
| Focus on the insights… | 세 장의 카드가 전하는 흐름을 살펴보세요. |
| Home | 홈 |
| History | 기록 |
| View Reading | 해석 보기 |
| Save | 저장 |
| Share | 공유 |
| Draw Again | 다시 뽑기 |

부제: **오늘의 세 장**  
Home Stitch 헤드라인 **오늘의 운세**는 시각 Reference로 유지하되, 브랜드 부제는 **오늘의 세 장**을 우선한다.

### Onboarding 필수 문구 (명령서)
- 질문을 떠올려 보세요.
- 세 장의 카드를 선택하세요.
- 과거, 현재, 앞으로의 조언을 확인하세요.
- CTA: 시작하기

---

## Pixel 표현 허용 범위

허용: Tarot Artwork, 카드 Border, 작은 Icon, 선택 상태, 일부 구분 요소  
금지: 화면 전체 Pixel Font, 과도한 Pixel Pattern, Neon, Heavy Gradient, Glassmorphism, 복잡한 배경 Animation, 과도한 Shadow, 복수 CTA 동시 강조

---

## Asset 사용 경계

- Stitch HTML/CSS/Image/Font는 **Visual Reference only**
- Production Tarot 앞면 PNG: **미승인** → Phase 2는 Placeholder / Card Back만
- 외부 CDN·웹 검색 이미지·상업 Deck 복사 금지
- `TarotCard.image` key 구조 유지

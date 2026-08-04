# Implementation Gap Analysis — Design Baseline v1.0

기준일: 2026-08-04  
비교 대상: Phase 1 scaffold ↔ Stitch Design Baseline v1.0

---

## 화면 구현 상태

| 화면 | Stitch | 앱 라우트 | 상태 |
|------|--------|-----------|------|
| Onboarding | 없음 (명령서 기반) | `/onboarding` | **Phase 2 완료** |
| Home | `_2` | `/` (`index`) | **Phase 2 완료** (Baseline 반영) |
| Question Select | `_4` | `/question` | **Phase 2 완료** (Baseline 반영) |
| Card Draw | `_8` | `/draw` | **Phase 3 완료** |
| Card Confirm | `_1` | `/confirm` | **Phase 3 완료** (라우트 추가) |
| Reading Result | `_9` | `/result` | **Phase 4 완료** |
| Reading History | `_10` | `/readings` | **Phase 5 완료** |

## Phase 6 반영

- Share: React Native `Share` API (`shareService`) — Result / Detail
- InlineMessage 기반 예외 메시지 통일
- 저장 실패 시 결과 유지, 공유 취소/실패 분기
- Onboarding 저장 실패 시「저장 없이 계속」복구 경로

---

## Layout 차이

| 항목 | Baseline | 현재 | Gap |
|------|----------|------|-----|
| Home 히어로 카드 + 단일 Primary CTA | `_2` | placeholder 링크 목록 | Phase 2에서 재구성 |
| Question 2열 Category 그리드 | `_4` | stub | Phase 2 |
| Draw Deep Navy 풀스크린 | `_8` | ivory stub | Phase 3 |
| Confirm 가로 3열 | `_1` | 없음 | Phase 3 — `confirm` 라우트 추가 여부 결정 |
| Result 카드+종합+실천+CTA | `_9` | stub | Phase 4 |
| History 리스트+썸네일 | `_10` | stub | Phase 5 |

---

## Color / Typography / 문구

| 항목 | Baseline | Phase 1 | Gap |
|------|----------|---------|-----|
| Background | `#FBF9F5` | `#F7F1E5` | Phase 2 토큰 정렬 |
| Primary | `#181534` Deep Navy | 브라운 계열 accent | Phase 2 정렬 |
| Gold | `#775A19` | `#8B5E3C` | Phase 2 정렬 |
| UI 한국어 | 홈/기록/저장/공유 등 | 혼합·영문 링크 | Phase 2부터 통일 |
| Home 부제 | 브랜드 부제「오늘의 세 장」, Stitch 헤드라인「오늘의 운세」 | stub | 브랜드 부제 우선 + Stitch 구조 반영 |

---

## Navigation / Interaction

| 항목 | Baseline | 현재 | Gap |
|------|----------|------|-----|
| Onboarding → Home | 첫 실행 후 진입 | 미연결 | Phase 2 |
| Home → Question | CTA | stub 링크 | Phase 2 |
| Category 미선택 Validation | 필수 | 없음 | Phase 2 |
| Question 미입력 진행 허용 | 허용 | — | Phase 2 |
| 하단 홈/기록 | `_2`/`_10` | 없음 | Phase 2 Home에 최소 진입 제공 |
| Draw 3장·Confirm flip | `_8`/`_1` | 없음 | Phase 3 |
| 저장/공유/삭제 | `_9`/`_10` | stub service | Phase 5–6 |

---

## Stitch에 있으나 MVP 범위 밖 / 주의

- HTML/CSS 직접 이식, CDN Font, Material Symbols 웹폰트
- `screen.png` 카드 artwork를 Production 이미지로 사용
- History 시안의 Minor Arcana 썸네일 예시 (MVP는 Major 8장만)
- Card Confirm이 Stitch에는 있으나 초기 전투명령서 6화면 목록에는 명시적으로 없음 → **동작상 필요**, Phase 3에서 라우트 편입 제안

---

## MVP 필수이나 Stitch에 부족한 상태

| 항목 | 대응 |
|------|------|
| Onboarding 화면 | 명령서 문구 + Baseline 토큰으로 구성 |
| Empty Reading / 저장 실패 등 예외 UI | Phase 5–6 |
| 승인 Tarot 앞면 Asset | Placeholder 유지 |
| 카드 Shuffle 실동작 | Phase 3 |

---

## Phase별 반영 제안

1. **Phase 2 (이번)** — 토큰 정렬, Onboarding, Home(`_2`), Question(`_4`), draft Context, onboarding 저장
2. **Phase 3** — Draw(`_8`), Confirm(`_1`) 라우트, 선택/공개 인터랙션, Placeholder card back
3. **Phase 4** — Result(`_9`) + rule interpretation
4. **Phase 5** — History(`_10`) + AsyncStorage readings
5. **Phase 6** — 공유·예외·실기기 검증

자동으로 다음 Phase에 진입하지 않는다.

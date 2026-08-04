# Asset Manifest — Stitch Design Baseline v1.0

| 항목 | 값 |
|------|-----|
| 원본 ZIP 파일명 | `stitch_pixel_tarot_app_design v1.0.zip` |
| 원본 위치 | `docs/stitch_pixel_tarot_app_design v1.0.zip` |
| 프로젝트 내 보존 위치 | 동일 (원본 파일명 유지, 수정·삭제·덮어쓰기 금지) |
| ZIP 크기 | 1,543,755 bytes |
| ZIP 상태 | 정상 열림 (33 entries) |
| 압축 해제 일자 | 2026-08-04 |
| 압축 해제 경로 | `docs/design/stitch/v1.0/extracted/` |

---

## ZIP 내부 주요 구조

```
stitch_pixel_tarot_app_design/
├── ethereal_pixel/DESIGN.md
├── _1/ … _10/
│   ├── code.html
│   └── screen.png
```

---

## 화면별 Reference 파일

| Baseline 화면 | 폴더 | HTML | PNG | Production 사용 |
|---------------|------|------|-----|-----------------|
| Home | `_2` | `code.html` (10,978 B) | `screen.png` (89,020 B) | Reference only |
| Question Select | `_4` | `code.html` (11,792 B) | `screen.png` (104,002 B) | Reference only |
| Card Draw | `_8` | `code.html` (15,269 B) | `screen.png` (75,245 B) | Reference only |
| Card Confirm | `_1` | `code.html` (16,867 B) | `screen.png` (63,637 B) | Reference only |
| Reading Result | `_9` | `code.html` (16,391 B) | `screen.png` (327,510 B) | Reference only |
| Reading History | `_10` | `code.html` (19,202 B) | `screen.png` (218,466 B) | Reference only |

### 제외 Reference (보관만)

| 폴더 | 비고 |
|------|------|
| `_3` | Card Draw 대안 |
| `_5` | History 영문 nav |
| `_6` | Result 영문 잔존 |
| `_7` | Confirm 세로 시안 |

---

## Font

| 항목 | 상태 |
|------|------|
| Be Vietnam Pro | Stitch HTML/CDN Reference — **프로젝트에 복사하지 않음** |
| Material Symbols | HTML 아이콘 참조 — **외부 CDN 연결 금지**, RN에서는 시스템/이모지/간단 Vector로 대체 |
| 로컬 Font 파일 in ZIP | **없음** |

---

## 외부 Asset / 이미지

| 항목 | 상태 | 조치 |
|------|------|------|
| `screen.png` 내 임베드된 카드 일러스트 | Stitch 생성 미리보기 | Reference only, Production 적용 금지 |
| HTML `data-alt` 이미지 설명 / 인라인 SVG border | Reference | 복사 금지 |
| CDN (fonts.googleapis 등) | HTML에 존재 가능 | 앱에서 직접 연결 금지 |
| 승인된 Tarot 앞면 PNG | **없음** | Phase 2 Placeholder만 |

---

## 사용권 확인 필요 항목

1. Stitch `screen.png`에 포함된 Tarot 카드 artwork
2. HTML에 연결된 외부 Font/CDN
3. Material icon 폰트

→ 전부 **Reference 전용**. Production Asset으로 확정되지 않음.

---

## Production 사용 가능 여부 요약

| Asset 유형 | 가능 여부 |
|------------|-----------|
| 원본 ZIP / extracted HTML·PNG | Reference 보존만 |
| DESIGN.md 토큰 값 | 색·간격 등 **토큰 재구현 허용** |
| Tarot 앞면 PNG | **불가** (승인 대기) |
| Card Back / 개발용 Placeholder | Phase 2–3 허용 (최종 Asset처럼 보이게 하지 말 것) |

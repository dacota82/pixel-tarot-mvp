# Pixel Tarot Card Assets

## Status

MVP용 Major Arcana 8장 앞면 이미지를 본 프로젝트용으로 생성·포함함 (2026-08-04).

| File | Card |
|------|------|
| `the-fool.jpg` | The Fool |
| `the-magician.jpg` | The Magician |
| `the-high-priestess.jpg` | The High Priestess |
| `the-empress.jpg` | The Empress |
| `the-chariot.jpg` | The Chariot |
| `strength.jpg` | Strength |
| `the-hermit.jpg` | The Hermit |
| `the-star.jpg` | The Star |

## Policy

- 본 폴더 이미지는 본 프로젝트 MVP를 위해 생성한 Pixel Art입니다.
- Stitch Reference HTML/CDN 이미지는 사용하지 않습니다.
- 상업용 Rider-Waite 등 기존 덱 복제는 포함하지 않습니다.

## Wiring

`src/data/cardImages.ts` → `TarotCardFace` 컴포넌트에서 `require`로 로드합니다.

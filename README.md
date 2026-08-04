# Pixel Tarot — 오늘의 세 장

Expo + React Native (TypeScript) 모바일 MVP.  
Design Baseline: Stitch v1.0 (docs 내 Reference).

## 프로젝트 경로

앱 소스: `pixel-tarot/`

## 로컬 실행 (Expo Go)

```bash
cd pixel-tarot
npm install
npm start
```

스마트폰에서 Expo Go로 QR 스캔.

## GitHub

- 기본 브랜치 작업: `feature/pixel-tarot-mvp`
- Source / Documentation 커밋 분리

## Expo 배포

```bash
cd pixel-tarot
npx eas-cli login
npx eas build --platform android --profile preview
```

`eas.json`의 `preview` 프로필은 내부 배포용 APK를 생성합니다.

## Vercel (Web)

`pixel-tarot`를 Root Directory로 설정합니다.

```bash
cd pixel-tarot
npm run web:export
# 또는 Vercel이 buildCommand로 export 수행
```

로컬 미리보기:

```bash
npx serve dist
```

## 주의

- Tarot 앞면 PNG는 미승인 — Placeholder만 사용
- Stitch HTML/이미지/폰트는 Reference only
- 정통 점술이 아닌 자기성찰형 MVP

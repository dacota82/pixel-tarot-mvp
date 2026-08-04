# Pixel Tarot — 오늘의 세 장

Expo + React Native (TypeScript) 모바일 MVP.  
Design Baseline: Stitch v1.0 (docs 내 Reference).

## 링크

- GitHub: https://github.com/dacota82/pixel-tarot-mvp
- Vercel (Web): https://pixel-tarot-mvp.vercel.app
- 브랜치: `feature/pixel-tarot-mvp`

## 프로젝트 경로

앱 소스: `pixel-tarot/`

## 로컬 실행 (Expo Go)

```bash
cd pixel-tarot
npm install
npm start
```

스마트폰에서 Expo Go로 QR 스캔.

## Expo 배포 (EAS)

Expo 계정 로그인 후:

```bash
cd pixel-tarot
npx eas-cli login
npx eas build:configure
npx eas build --platform android --profile preview
```

`eas.json`의 `preview` 프로필은 내부 배포용 APK를 생성합니다.  
현재 환경에는 EAS 로그인이 없어 **빌드 실행은 보류** 상태입니다.

## Vercel (Web)

Root Directory: `pixel-tarot`  
이미 production 배포됨: https://pixel-tarot-mvp.vercel.app

```bash
cd pixel-tarot
npm run web:export
npx vercel --prod
```

## 주의

- Tarot 앞면 PNG는 미승인 — Placeholder만 사용
- Stitch HTML/이미지/폰트는 Reference only
- 정통 점술이 아닌 자기성찰형 MVP

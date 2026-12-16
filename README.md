# GATE — 헌터 연대기

> Claude AI, Claude Code를 이용해 바이브 코딩으로 만드는 게임 저장소

현대 판타지 헌터물 **턴제 던전 RPG**. 브라우저에서 바로 돌아간다.

```bash
npm install
npm run dev
```

## 지금 할 수 있는 것

- 5개 각성 계열(검사·마법사·수호자·암살자·치유사) 중 하나로 **각성**
- 행동 게이지 기반 **턴제 전투** — 속성 상성 8종, 상태이상 16종
- **게이트 공략** — 층별 전투, 휴식 구역, 보스, 클리어 보상
- 레벨업 → 스탯·스킬 포인트 분배, **각성 등급 재평가**(E→SS)
- 장비 4슬롯, 인벤토리, 협회 매점, 의무실
- 브라우저 자동 저장 + 세이브 내보내기/가져오기

## 구조

```
src/core/      게임 엔진 — 순수 TypeScript, DOM 없음
src/content/   게임 데이터 — 몬스터·스킬·아이템·게이트
src/ui/        React 화면
src/test/      테스트
docs/          기획서 · 구조 · 아트 파이프라인
```

엔진과 콘텐츠가 분리되어 있어, 새 몬스터나 게이트를 넣을 때는
`src/content/` 의 데이터만 고치면 된다.

## 아트

지금은 그림 없이 글리프 플레이스홀더로 돌아간다.
AI로 만든 PNG/GIF를 `public/assets/` 에 넣고 매니페스트에 등록하면
코드 수정 없이 그대로 적용된다. → [docs/ART.md](docs/ART.md)

```bash
npx tsx scripts/art-report.ts   # 무슨 그림이 필요한지 목록 뽑기
```

## 명령

| | |
| --- | --- |
| `npm run dev` | 개발 서버 |
| `npm test` | 테스트 |
| `npm run build` | 프로덕션 빌드 |
| `npm run typecheck` | 타입 검사 |

## 문서

- [기획서](docs/DESIGN.md)
- [구조](docs/ARCHITECTURE.md)
- [아트 파이프라인](docs/ART.md)

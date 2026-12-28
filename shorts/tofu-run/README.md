# 두부런 (숏츠 애니메이션)

"게임 만들어줘" 한마디로 시작한 바이브 코딩의 결말. 1080×1920 · 60fps · 30초.
그림과 소리는 전부 코드로 생성합니다.

- `tofu-run.mp4`: 업로드용 완성 영상
- `index.html`: 브라우저로 열어 바로 재생·구간 이동
- `scene.js`: 대본(`CHAT`), 사건 시각(`EV`), 그림
- `audio.js`: 배경음·효과음 합성
- `render.mjs`: 영상 렌더링 (Node, Playwright, ffmpeg 필요)

```bash
node render.mjs
```

글꼴: [Galmuri](https://github.com/quiple/galmuri) (SIL OFL 1.1, `fonts/LICENSE.txt`)

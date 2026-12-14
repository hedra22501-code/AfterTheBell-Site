# assets 안내

## 나중에 채울 것

같은 이름으로 **덮어쓰면** 바로 바뀝니다. 지금은 자리표시자 파일이 들어 있어서 깨진 그림은 없습니다.

| 파일 / 글 | 크기 | 어디에 쓰이나 | 지금 상태 |
|---|---|---|---|
| `img/icon-news.png` | 48×48 (또는 16의 배수, 배경 투명) | Who do you believe? — News | 임시 픽셀 아이콘 |
| `img/icon-analyst.png` | 48×48 | Who do you believe? — Analysts | 임시 픽셀 아이콘 |
| `img/icon-board.png` | 48×48 | Who do you believe? — The Board | 임시 픽셀 아이콘 |
| `img/avatar-1.png` `avatar-2.png` `avatar-3.png` | 96×96 (정사각형) | Team 카드 | 임시 사람 모양 |
| `video/loop-result.mp4` | 16:9, 960×540 권장, 소리 없음, 10초 안팎, 2MB 이하 | 핵심 재미 01 | 게임에서 자동 녹화한 실제 장면 |
| `video/loop-result.jpg` | 960×540 | 위 영상이 나오기 전 그림 | 위 영상의 마지막 장면. 영상을 바꾸면 같이 바꾸기 |
| `[TRAILER_ID]` | YouTube ID 11글자 | `i18n.js` 맨 위 `SITE.trailerId` | 포스터 + "Trailer coming soon" |
| `[TEAM EMAIL]` | 글 | `i18n.js` 맨 위 `SITE.email` | 넣으면 메일 링크가 됨 |
| `[NAME 1~3]` `[ROLE 1~3]` `[역할 1~3]` | 글 | `i18n.js` 맨 위 `SITE.team` | 자리표시자 |
| `[SITE_URL]` (3곳) | 주소 | `index.html` 위쪽 메타 태그 | 공개 주소가 정해지면 모두 바꾸기. 안 바꾸면 링크 미리보기 그림이 안 나옴 |

## 들어 있는 것

| 파일 | 크기 | 어디에 쓰이나 |
|---|---|---|
| `img/poster_notext_1920x1080.jpg` / `.webp` | 1920×1080 | 첫 화면, 트레일러 자리 (원본: `D:\주식게임\ART\Poster\poster_landscape_1920x1080_noLetters_RE.png`) |
| `img/poster_mobile.jpg` / `.webp` | 840×1000 | 휴대폰 첫 화면 (포스터 오른쪽을 자름) |
| `img/logo.png` / `logo.webp` | 2186×573 / 1080×283 | 첫 화면 로고 (원본: `D:\주식게임\ART\Logo\Logo_RE.png`에서 빈 테두리만 자름) |
| `img/jieun.png` / `.webp`, `img/junho.png` / `.webp` | 480×480 | 핵심 재미 04 인물 (원본: `D:\주식게임\Character\`의 웃는 얼굴) |
| `img/og-image.png` | 1200×630 | 링크 미리보기 |
| `img/favicon-32.png` `favicon-180.png` | 32, 180 | 브라우저 탭, 휴대폰 홈 화면 |
| `video/loop-*.mp4` / `.webm` / `.jpg` | 960×540 | 핵심 재미 02 (사건 3개) |
| `shots/이름.webp` | 1448×814 | 스크린샷 크게 보기 (게임 속 모니터만 자름) |
| `shots/이름-800.webp` / `.jpg` | 800×450 | 작은 스크린샷 (창 부분만 자름) |
| `fonts/galmuri*.woff2`, `ofl.md` | — | 글꼴(영문·자주 쓰는 한글 2,350자)과 라이선스 |
| `AfterTheBell_PressKit.zip` | — | 새 로고, 글자 없는 포스터, 지은·준호 초상, 스크린샷 원본 9장(1920×1080 PNG) |

포스터나 로고를 바꾸면 `.webp`, `poster_mobile`, `og-image.png`, Press kit도 다시 만들어야 합니다.

// All page text lives here. Things to fill in later are in SITE (right below).
// To add a language: copy the whole "en" block, rename the key (e.g. "ja"), set "label", translate.
// Its button in the top bar appears by itself.
// The only text kept elsewhere: <title> and <meta> tags in index.html (English).

window.SITE = {
  trailerId: "[TRAILER_ID]", // YouTube video ID (11 characters). Until it is real, the poster is shown.
  email: "[TEAM EMAIL]",
  team: [
    { name: "[NAME 1]", role: { en: "[ROLE 1]", ko: "[역할 1]" } },
    { name: "[NAME 2]", role: { en: "[ROLE 2]", ko: "[역할 2]" } },
    { name: "[NAME 3]", role: { en: "[ROLE 3]", ko: "[역할 3]" } }
  ]
};

window.I18N = {
  en: {
    label: "EN",
    "a11y.lang": "Language",
    "a11y.ticker": "Headlines from the game",
    "a11y.skip": "Skip to content",

    "ticker.1": "Oil producers suddenly raise output, oil prices plunge",
    "ticker.2": "Rumor: overseas concert tickets not selling?",
    "ticker.3": "Dollar soars to ₩1,420 as foreigners dump Korean stocks",
    "ticker.4": "Cosmetics used by an overseas star sell out",
    "ticker.5": "Chipmakers look for detours as conflict blocks routes",
    "ticker.6": "New game's first week far beats forecasts",
    "ticker.7": "Shipyard union goes on full strike",
    "ticker.8": "Big ship order raises hopes for warship exports too",

    "hero.tagline": "The market closes. Your life doesn't.",
    "hero.voice": "Seoul, 2027.\nYour account: ₩5,000,000.\nYour goal: retire at 35.",
    "hero.watch": "Watch trailer",
    "hero.platform": "Coming to PC",
    "hero.alt": "Pixel art: a person seen from behind, trading at a glowing monitor in a dark room with Seoul at night outside the window.",

    "trailer.title": "Trailer",
    "trailer.soon": "Trailer coming soon",

    "believe.title": "Who do you believe?",
    "believe.lead": "Three voices reach your desk. None of them is always right.",
    "believe.news.title": "News",
    "believe.news.text": "Headlines tell you what already happened.",
    "believe.analyst.title": "Analysts",
    "believe.analyst.text": "Confident, sometimes wrong — and every call is on the record.",
    "believe.board.title": "The Board",
    "believe.board.text": "Cheering yesterday, furious today.",

    "feat.title": "What you'll play",
    "feat.1.title": "The closing reveal",
    "feat.1.text": "A tug-of-war bar drags your result between red and blue, one stock at a time. It overshoots, hesitates, creeps closer. Then it slams into place.",
    "feat.2.title": "Events that shake the market",
    "feat.2.text": "Arms exports, a plunging won, an oil glut. Big news breaks in pixel animation, and whole industries move with it.",
    "feat.3.title": "Analysts who can be wrong",
    "feat.3.text": "Thirteen analysts sell you their view. Each report is judged against the price on the day it was written.",
    "feat.4.tag": "In development",
    "feat.4.alt": "Pixel art: Seoul at night through the apartment window.",
    "feat.4.title": "A life outside the chart",
    "feat.4.text": "Marriage, a new job, and then retirement. What you choose in the market changes your life. What you choose in life shakes your portfolio.",

    "shots.title": "Screenshots",
    "shots.hint": "Select one to enlarge. Use ← → to browse, Esc to close.",
    "shots.1": "Your trading desk",
    "shots.2": "Placing an order",
    "shots.3": "The news list",
    "shots.4": "A big event breaks",
    "shots.5": "An analyst report",
    "shots.6": "The board",
    "shots.7": "The result, locked in",
    "shots.8": "Good news, for now",
    "lb.prev": "Previous screenshot",
    "lb.next": "Next screenshot",
    "lb.close": "Close",

    "log.title": "Devlog",
    "log.1.title": "Making the result reveal feel heavy",
    "log.1.text": "Our first reveal just counted the number up. Now a tug-of-war bar swings both ways, and each stock pulls it in turn. Near the final total it wanders, closes in, and stops one cell short. Then it all lands in one frame: the bar snaps in, the lit cells turn white, the window drops three pixels, and nothing moves for 0.08 seconds. Small turns skip most of it.",
    "log.2.title": "Shipping an English build in a week",
    "log.2.text": "We let the game play itself in English for 25 days and logged every Korean string that reached the screen: 291 at first, zero at the end. Captions had been measured by Korean letter widths, so English sat off-center and the tails of its g's were cut off. Industry names ran into their percentages. Rumor cards had a RUMOR badge and a title starting with “Rumor:”, so the big title dropped it.",
    "log.3.title": "Who checks the analysts?",
    "log.3.text": "An analyst could be right and still look wrong, because a report showed only the price on the day you read it. Now each report shows the price on the day it was written, the price today, and where the call stands: running, right or wrong. Reports on a news event also have a deadline, so a story that drags on no longer delays the verdict.",

    "team.title": "Team",
    "team.lead": "Three people, building After the Bell in Unity.",

    "foot.contact": "Contact",
    "foot.press": "Download press kit (ZIP)",
    "foot.font": "Font: Galmuri © 2019–2025 Lee Minseo, SIL Open Font License 1.1.",
    "foot.license": "Read the license",
    "foot.copy": "© 2026 After the Bell team"
  },

  ko: {
    label: "KR",
    "a11y.lang": "언어",
    "a11y.ticker": "게임 속 뉴스 제목",
    "a11y.skip": "본문으로 건너뛰기",

    "ticker.1": "산유국 돌연 증산 전환, 유가 급락",
    "ticker.2": "해외 공연 예매 부진설… 빈자리 늘어나나",
    "ticker.3": "환율 1,420원까지 치솟아… 외국인, 한국 주식 대거 팔아",
    "ticker.4": "해외 스타가 쓴 화장품 품절 대란",
    "ticker.5": "분쟁 확대로 운송길 막혀… 반도체 업계 우회로 찾는다",
    "ticker.6": "신작 첫 주 판매, 회사 예상 크게 넘어",
    "ticker.7": "조선소 노조 전면 파업",
    "ticker.8": "조선 대형 수주에 군함 수출 기대감도",

    "hero.tagline": "장은 끝나도, 인생은 끝나지 않는다.",
    "hero.voice": "2027년 서울.\n계좌 잔고 500만 원.\n목표는 35살 은퇴.",
    "hero.watch": "트레일러 보기",
    "hero.platform": "PC로 출시 예정",
    "hero.alt": "픽셀 그림: 창밖으로 서울의 밤이 보이는 어두운 방에서, 빛나는 모니터 앞에 앉아 주식을 보는 사람의 뒷모습.",

    "trailer.title": "트레일러",
    "trailer.soon": "트레일러 준비 중",

    "believe.title": "누구를 믿을까?",
    "believe.lead": "세 가지 목소리가 책상에 도착합니다. 늘 맞는 목소리는 없습니다.",
    "believe.news.title": "뉴스",
    "believe.news.text": "제목은 이미 일어난 일만 말해 줍니다.",
    "believe.analyst.title": "애널리스트",
    "believe.analyst.text": "자신만만하지만 가끔 틀립니다. 그리고 모든 예측은 기록으로 남습니다.",
    "believe.board.title": "게시판",
    "believe.board.text": "어제는 환호, 오늘은 분노.",

    "feat.title": "이런 재미",
    "feat.1.title": "장 마감 결과 공개",
    "feat.1.text": "줄다리기 막대가 종목 하나하나마다 빨강과 파랑 사이를 오갑니다. 지나치고, 머뭇거리고, 조금씩 다가가다가, 철커덕.",
    "feat.2.title": "시장을 흔드는 큰 사건",
    "feat.2.text": "무기 수출, 환율 급등, 넘치는 기름. 큰 소식은 픽셀 애니메이션으로 터지고, 산업 전체가 함께 움직입니다.",
    "feat.3.title": "맞기도 틀리기도 하는 애널리스트",
    "feat.3.text": "애널리스트 13명이 저마다의 전망을 팝니다. 리포트는 쓴 날의 주가를 기준으로 판정됩니다.",
    "feat.4.tag": "개발 중",
    "feat.4.alt": "픽셀 그림: 방 창문으로 보이는 서울의 밤.",
    "feat.4.title": "차트 밖의 인생",
    "feat.4.text": "결혼, 이직, 그리고 은퇴. 주식의 선택이 인생을 바꾸고, 인생의 선택이 주식을 흔든다.",

    "shots.title": "스크린샷",
    "shots.hint": "누르면 크게 볼 수 있습니다. ← → 로 넘기고 Esc로 닫습니다.",
    "shots.1": "나의 거래 화면",
    "shots.2": "주문 창",
    "shots.3": "뉴스 목록",
    "shots.4": "터진 큰 사건",
    "shots.5": "애널리스트 리포트",
    "shots.6": "게시판",
    "shots.7": "확정된 결과",
    "shots.8": "지금은 좋은 소식",
    "lb.prev": "이전 스크린샷",
    "lb.next": "다음 스크린샷",
    "lb.close": "닫기",

    "log.title": "개발 일지",
    "log.1.title": "결과 공개를 묵직하게",
    "log.1.text": "처음의 결과 공개는 숫자가 올라가는 것뿐이었습니다. 지금은 줄다리기 막대가 양쪽으로 흔들린 뒤, 종목들이 차례로 막대를 당깁니다. 총손익 근처에서 오르락내리락하며 좁혀 오다가 한 칸 앞에서 멈추고, 마지막은 한 프레임에 일어납니다. 막대가 들어가고, 켜진 칸이 하얘지고, 창이 3픽셀 눌리고, 0.08초 동안 아무것도 움직이지 않습니다. 작은 턴은 대부분 건너뜁니다.",
    "log.2.title": "일주일 만에 만든 영어판",
    "log.2.text": "영어로 게임을 25일 동안 자동으로 돌리며 화면에 나온 한글을 모두 적었습니다. 처음 291개, 끝에는 0개. 자막은 한글 글자 폭으로 재고 있어서 영어가 가운데에서 어긋나고 g의 꼬리가 잘렸습니다. 산업 이름은 % 글자와 겹쳤습니다. 소문 카드는 RUMOR 배지가 있는데 제목도 Rumor:로 시작해서, 큰 제목에서 뺐습니다.",
    "log.3.title": "애널리스트는 누가 검사하나?",
    "log.3.text": "애널리스트가 맞혔는데도 틀린 것처럼 보일 때가 있었습니다. 리포트에 읽는 날의 주가만 나왔기 때문입니다. 이제 리포트마다 쓴 날 주가, 지금 주가, 그리고 진행 중·맞음·틀림이 나옵니다. 사건 리포트에는 판정 기한도 생겨서, 사건이 길어져도 판정이 밀리지 않습니다.",

    "team.title": "팀",
    "team.lead": "세 사람이 Unity로 만들고 있습니다.",

    "foot.contact": "연락처",
    "foot.press": "Press kit 내려받기 (ZIP)",
    "foot.font": "글꼴: Galmuri © 2019–2025 Lee Minseo, SIL Open Font License 1.1.",
    "foot.license": "라이선스 보기",
    "foot.copy": "© 2026 After the Bell team"
  }
};

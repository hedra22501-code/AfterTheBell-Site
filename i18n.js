// All page text lives here. Things to fill in later are in SITE (right below).
// To add a language: copy the whole "en" block, rename the key (e.g. "ja"), set "label", translate.
// Its button in the top bar appears by itself.
// The only text kept elsewhere: <title> and <meta> tags in index.html (English).

window.SITE = {
  trailerId: "[TRAILER_ID]", // YouTube video ID (11 characters). Until it is real, the poster is shown.
  email: ["doyounglim0225", "gmail.com"], // name, domain: main.js joins them, so the page source has no plain address
  team: [
    { name: "Doyoung Lim" },
    { name: "Geonwoo Kim" },
    { name: "Changhyun Hong" }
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
    "hero.voice": "Seoul, 2027. You're 25.\nSalary: ₩2,200,000.\nGoal: retire on stocks.",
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
    "feat.2.title": "The closing result",
    "feat.2.text": "Big events move the stocks you hold. Plus or minus, the price is already decided.",
    "feat.1.title": "Events that shake the market",
    "feat.1.fire": "Chip plant fire",
    "feat.1.war": "War",
    "feat.1.arms": "Arms exports",
    "feat.1.text": "Sudden wars, factory fires, strikes: no one sees them coming. Survive a stock market you can't predict.",
    "feat.3.title": "Analysts who can be wrong",
    "feat.3.text": "Proud analysts each put out their own reading and their own target price. Who you believe is up to you alone.",
    "feat.4.title": "A life outside the chart",
    "feat.4.text": "Jieun, the blind date your best friend Junho set up. Proposing to her will cost you. Give up the stocks to win her? That, too, is one more choice in life.",
    "feat.4.jieun.name": "Jieun",
    "feat.4.jieun.line": "The blind date Junho set up",
    "feat.4.jieun.alt": "Pixel portrait of Jieun, smiling, long auburn hair and a light blue shirt.",
    "feat.4.junho.name": "Junho",
    "feat.4.junho.line": "Friend since elementary",
    "feat.4.junho.alt": "Pixel portrait of Junho, smiling, in a dark hoodie.",
    "feat.4.who.name": "???",
    "feat.4.who.alt": "Black silhouette of a character not yet revealed.",

    "shots.title": "Screenshots",
    "shots.hint": "Select one to enlarge. Use ← → to browse, Esc to close.",
    "shots.1": "Your trading desk",
    "shots.2": "Payday: salary in, rent out",
    "shots.3": "Jieun, the night you tell her",
    "shots.4": "A big event breaks",
    "shots.5": "An analyst report",
    "shots.6": "Junho calls after a year",
    "shots.7": "The result, locked in",
    "shots.8": "The night it all started",
    "lb.prev": "Previous screenshot",
    "lb.next": "Next screenshot",
    "lb.close": "Close",

    "log.title": "Devlog",
    "log.1.title": "A first-day tutorial",
    "log.1.text": "Ten short steps now walk new players through their first day of trading.",
    "log.2.title": "Office life and Minjun",
    "log.2.text": "Work now has promotions and team dinners. A new friend, Minjun, texts you stock tips. Some of them pay off.",
    "log.3.title": "Forty years with Junho",
    "log.3.text": "Your friend Junho now stays with you from 25 to 65, from his dumpling shop to fatherhood.",
    "log.4.title": "From blind date to proposal",
    "log.4.text": "Dating Jieun runs from the blind date to a trip and a proposal. Dates cost money every month.",
    "log.5.title": "English, start to finish",
    "log.5.text": "The whole game now plays in English, and you can switch language mid-game.",

    "team.title": "Team",
    "team.lead": "Three people, building After the Bell in Unity.",

    "foot.contact": "Contact",
    "foot.press": "Download press kit (ZIP)",
    "foot.font": "Font: Galmuri © 2019–2025 Lee Minseo, SIL Open Font License 1.1.",
    "foot.font2": "Korean text: Pretendard © 2021 Kil Hyung-jin, SIL Open Font License 1.1.",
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
    "hero.voice": "2027년 서울, 스물다섯.\n월급 220만 원.\n목표는 주식으로 은퇴.",
    "hero.watch": "트레일러 보기",
    "hero.platform": "PC로 출시 예정",
    "hero.alt": "픽셀 그림: 창밖으로 서울의 밤이 보이는 어두운 방에서, 빛나는 모니터 앞에 앉아 주식을 보는 사람의 뒷모습.",

    "trailer.title": "트레일러",
    "trailer.soon": "트레일러 준비 중",

    "believe.title": "누구를 믿을까?",
    "believe.lead": "세 가지 목소리가 책상에 도착합니다. 늘 맞는 목소리는 없습니다.",
    "believe.news.title": "뉴스",
    "believe.news.text": "뉴스는 이미 일어난 일만 이야기합니다.",
    "believe.analyst.title": "애널리스트",
    "believe.analyst.text": "자신만만하지만 가끔 틀립니다. 그리고 모든 예측은 기록으로 남습니다.",
    "believe.board.title": "게시판",
    "believe.board.text": "어제는 환호, 오늘은 분노.",

    "feat.title": "이런 재미",
    "feat.2.title": "장 마감 결과",
    "feat.2.text": "당신이 가진 종목의 주가는 큰 사건에 영향을 받습니다. 결과가 플러스일지 마이너스일지, 주가는 이미 정해져 있습니다.",
    "feat.1.title": "시장을 흔드는 큰 사건",
    "feat.1.fire": "반도체 공장 화재",
    "feat.1.war": "전쟁",
    "feat.1.arms": "방산 수출",
    "feat.1.text": "갑작스러운 전쟁, 공장 화재, 파업은 누구도 예측하지 못합니다. 예측할 수 없는 주식 시장에서 살아남으세요.",
    "feat.3.title": "맞기도 틀리기도 하는 애널리스트",
    "feat.3.text": "자존심 센 애널리스트들은 저마다 다른 해석과 목표가를 내놓습니다. 누구를 믿을지는 오로지 당신의 몫입니다.",
    "feat.4.title": "차트 밖의 인생",
    "feat.4.text": "단짝 친구 준호가 잡아 준 소개팅에서 만난 지은. 그녀에게 프러포즈하려면 그만한 대가가 필요합니다. 주식을 포기하고 그녀를 잡을지, 이것 또한 선택의 연속입니다.",
    "feat.4.jieun.name": "지은",
    "feat.4.jieun.line": "준호가 잡아 준 소개팅 상대",
    "feat.4.jieun.alt": "픽셀 초상: 긴 갈색 머리에 하늘색 셔츠를 입고 웃는 지은.",
    "feat.4.junho.name": "준호",
    "feat.4.junho.line": "초등학교 때부터 친구",
    "feat.4.junho.alt": "픽셀 초상: 어두운 후드티를 입고 웃는 준호.",
    "feat.4.who.name": "???",
    "feat.4.who.alt": "아직 공개되지 않은 인물의 검은 실루엣.",

    "shots.title": "스크린샷",
    "shots.hint": "누르면 크게 볼 수 있습니다. ← → 로 넘기고 Esc로 닫습니다.",
    "shots.1": "나의 거래 화면",
    "shots.2": "월급날: 월급은 들어오고 월세는 나가고",
    "shots.3": "마음을 전하던 밤, 지은",
    "shots.4": "터진 큰 사건",
    "shots.5": "애널리스트 리포트",
    "shots.6": "1년 만에 온 준호의 연락",
    "shots.7": "확정된 결과",
    "shots.8": "모든 게 시작된 밤",
    "lb.prev": "이전 화면",
    "lb.next": "다음 화면",
    "lb.close": "닫기",

    "log.title": "개발 일지",
    "log.1.title": "첫 튜토리얼",
    "log.1.text": "처음 하는 사람을 위해 10단계 튜토리얼을 넣었습니다. 첫날 거래를 차근차근 안내합니다.",
    "log.2.title": "회사 생활과 민준",
    "log.2.text": "회사에서 승진도 하고 회식도 합니다. 새 친구 민준이 종목을 추천해 주는데, 맞을 때도 있습니다.",
    "log.3.title": "준호와의 40년",
    "log.3.text": "단짝 친구 준호의 이야기가 25살부터 65살까지 이어집니다. 만두집을 물려받고, 아빠가 됩니다.",
    "log.4.title": "소개팅에서 프러포즈까지",
    "log.4.text": "지은과의 연애가 소개팅부터 여행, 프러포즈까지 이어집니다. 데이트 비용은 매달 나갑니다.",
    "log.5.title": "영어로 끝까지",
    "log.5.text": "게임 전체를 영어로 플레이할 수 있고, 게임 중에도 언어를 바꿀 수 있습니다.",

    "team.title": "구성원",
    "team.lead": "세 사람이 Unity로 만들고 있습니다.",

    "foot.contact": "연락처",
    "foot.press": "Press kit 내려받기 (ZIP)",
    "foot.font": "글꼴: Galmuri © 2019–2025 Lee Minseo, SIL Open Font License 1.1.",
    "foot.font2": "한글 본문: Pretendard © 2021 Kil Hyung-jin, SIL Open Font License 1.1.",
    "foot.license": "라이선스 보기",
    "foot.copy": "© 2026 After the Bell team"
  }
};

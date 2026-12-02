// 모든 문구/수치/작품 데이터는 이 파일에서만 수정합니다. (현재 값은 전부 자리표시자)

export const company = {
  name: 'STUDIO CACTUS', // 영문 표기는 임시값, 확정 필요
  nameKo: '스튜디오선인장',
  legalName: '(주) 스튜디오선인장',
  founded: '2010년 2월',
  logo: '/logos/studio-cactus.png',
  icon: '/logos/cactus-icon.png',
  tagline: '오래 기억되는 장면을 만듭니다',
  intro:
    '2010년 2월에 설립한 (주) 스튜디오선인장은 긴 역사를 가진 국내 굴지의 프로덕션입니다. 우수한 인적, 물적 자원과 노하우로 창의적인 프로그램을 제작하기 위해 노력하고 있으며, 공중파뿐 아니라 케이블 TV와 종편 채널에서도 높은 시청률과 시청자 반응을 이끌어낸 프로그램들을 제작하고 있습니다.',
  email: 'hello@example.com',
  phone: '02-000-0000',
  address: '서울특별시 (주소 입력)',
}

export const nav = [
  { label: '작품', href: '#works' },
  { label: '유튜브', href: '#channels' },
  { label: '제작 분야', href: '#services' },
  { label: '파트너', href: '#partners' },
  { label: '문의', href: '#contact' },
]

export const hero = {
  eyebrow: 'BROADCAST CONTENT STUDIO',
  titleLines: ['화면 너머까지 남는', '이야기를 제작합니다'],
  sub: '예능부터 다큐, 드라마까지. 시청자의 기억에 오래 남는 프로그램을 기획하고 만듭니다.',
  cta: { label: '프로젝트 문의', href: '#contact' },
  ctaSecondary: { label: '작품 보기', href: '#works' },
  stats: [
    { value: '2010', label: '설립' },
    { value: '16년', label: '방송 제작 경력' },
    { value: '다양한 영역', label: '공중파 · 케이블 · 종편' },
  ],
}


// 작품: poster는 /public/posters 안의 이미지 경로. 비워두면 자리표시 프레임이 표시됩니다.
// role(제작/공동제작)은 임시값이므로 실제 참여 형태로 수정 필요
export const works = [
  {
    title: "건강한 집2",
    channel: "TV조선",
    period: "2024.01.16 ~ 방영중",
    year: "2024",
    genre: "건강 · 교양",
    role: '제작',
    synopsis: "스타의 일상 속에서 포착된 특별한 건강 비법을 알아보는 프로그램.",
    poster: "/posters/healthy-house2.jpg",
  },
  {
    title: "천하제일장사2",
    channel: "채널A · 채널S",
    period: "2023.03.25 ~ 2023.05.27",
    year: "2023",
    episodes: "10부작",
    genre: "스포츠 버라이어티",
    role: '제작',
    rating: "1.2%",
    ratingNote: '닐슨코리아 최고시청률',
    synopsis: "여러 스포츠 종목을 대표하는 '힘'의 최강자들이 모여 각 종목의 명예를 걸고 '씨름'을 통해 한판 승부를 펼치는 스포츠 버라이어티.",
    poster: "/posters/cheonha2.jpg",
  },
  {
    title: "천하제일장사",
    channel: "채널A · 채널S",
    period: "2022.10.10 ~ 2022.12.26",
    year: "2022",
    episodes: "11부작",
    genre: "스포츠 버라이어티",
    role: '제작',
    rating: "2.4%",
    ratingNote: '닐슨코리아 최고시청률',
    synopsis: "각 종목을 대표하는 '힘'의 최강자들이 모여 종목의 명예를 걸고 씨름으로 승부를 펼친다. 모래판 위에서 폭풍처럼 펼쳐지는 힘 좀 써본 자들의 뜨거운 대결.",
    poster: "/posters/cheonha1.jpg",
  },
  {
    title: "진격의 할매",
    channel: "채널S",
    period: "2022.01.25 ~ 2022.07.19",
    year: "2022",
    episodes: "24부작",
    genre: "토크쇼",
    role: '제작',
    rating: "0.4%",
    ratingNote: '닐슨코리아 최고시청률',
    synopsis: "인생경험 도합 238살 찐친 MC 김영옥, 나문희, 박정수가 후배 세대를 위한 매운 입담을 펼치는 토크쇼. 인생경험 만렙, 매운맛 상담소.",
    poster: "/posters/halmae.jpg",
  },
  {
    title: "연애도사 시즌2",
    channel: "SBS Plus · 채널S",
    period: "2021.08.23 ~ 2021.11.08",
    year: "2021",
    episodes: "12부작",
    genre: "연애 · 토크",
    role: '제작',
    rating: "0.5%",
    ratingNote: '닐슨코리아 최고시청률',
    synopsis: "타로, 명리학, 점성학, 커플매니지먼트 등 수단과 방법을 가리지 않는 연애 도사들의 연애 카운슬링. 연애 스타일과 문제를 나누고 운명의 상대도 찾아드립니다.",
    poster: "/posters/yeonae2.jpg",
  },
  {
    title: "연애도사",
    channel: "SBS Plus · 채널S",
    period: "2021.05.18 ~ 2021.08.03",
    year: "2021",
    episodes: "12부작",
    genre: "연애 · 토크",
    role: '제작',
    rating: "0.5%",
    ratingNote: '닐슨코리아 최고시청률',
    synopsis: "꺼져가는 사랑의 불씨, 잃어버린 연애운을 살리고 싶다면. 타로, 명리학, 점성학, 커플매니지먼트 등으로 연애 카운슬링을 펼치는 100% 고객 맞춤 서비스.",
    poster: "/posters/yeonae1.jpg",
  },
  {
    title: "소문난 님과 함께",
    channel: "MBN",
    period: "2021.03.17 ~ 2021.05.26",
    year: "2021",
    episodes: "9부작",
    genre: "로드 버라이어티",
    role: '제작',
    rating: "1.6%",
    ratingNote: '닐슨코리아 최고시청률',
    synopsis: "행복한 님, 좌절한 님, 대한민국 수많은 인생 선생 '님'을 찾아 떠나는 전국 로드 버라이어티 프로그램.",
    poster: "/posters/somun.jpg",
  },
  {
    title: "강호동의 밥심",
    channel: "SBS Plus",
    period: "2020.10.12 ~ 2021.05.10",
    year: "2020",
    episodes: "30부작",
    genre: "토크쇼",
    role: '제작',
    rating: "1.1%",
    ratingNote: '닐슨코리아 최고시청률',
    synopsis: "우리는 '밥심'으로 산다. 먹기 위해 살고, 먹기 위해 일한다. 하지만 살다 보면 밥숟가락 딱! 놓고 싶은 순간이 있다. 이런 이들을 위해 강호동 X 남창희의 기름기 쫙 뺀 순도 100% 솔직·담백 살코기 토크가 온다! '밥심' 밸런스를 제대로 맞춰줄 신개념 밥심 충전 토크쇼!",
    poster: "/posters/bapsim.jpg",
  },
  {
    title: "건강한 집",
    channel: "TV조선",
    period: "2020.08.03 ~ 2023.08.28",
    year: "2020",
    episodes: "156부작",
    genre: "건강 · 교양",
    role: '제작',
    rating: "2.1%",
    ratingNote: '닐슨코리아 최고시청률',
    synopsis: "젊고 건강한 집을 만드는 특급 노하우를 공개한다. 무병장수 힐링 하우스 프로젝트.",
    poster: "/posters/healthy-house1.jpg",
  },
  {
    title: "건강한 발견 배우자",
    channel: "JTBC",
    period: "2020.07.21 ~ 2025.02.18",
    year: "2020",
    episodes: "202부작",
    genre: "건강 · 교양",
    role: '제작',
    rating: "1.0%",
    ratingNote: '닐슨코리아 최고시청률',
    synopsis: "삶에서 가장 큰 투자라고 일컬어지는 '건강'. 나의 건강에 대해 얼마나 알고 있을까. 습관이 만든 나의 건강을 되짚어보고 새로운 발견을 통해 건강 모범생이 되는 그날까지.",
    poster: "/posters/baeuja.jpg",
  },
]

// 마퀴 띠: works에서 '방송사 〈프로그램명〉' 형태로 자동 생성
export const marquee = works.map((w) => `${w.channel} 〈${w.title}〉`)

export const services = [
  { name: '예능 프로그램', desc: '포맷 개발부터 연출, 제작까지.' },
  { name: '다큐멘터리 / 교양', desc: '깊이 있는 취재와 서사 설계.' },
  { name: '드라마 / 시리즈', desc: '기획 개발과 공동 제작.' },
  { name: '디지털 / 숏폼 콘텐츠', desc: 'OTT, 유튜브, SNS 맞춤 제작.' },
  { name: '후반 작업', desc: '편집, 색보정, 사운드 믹싱.' },
]

// 작품에 나온 방송사를 자동 추출 (중복 제거)
export const partners = [...new Set(works.flatMap((w) => w.channel.split(' · ')))]

// 자회사 (소개 문구는 임시, 실제 사업 영역으로 교체)
export const subsidiary = {
  name: '스튜디오 치카치카',
  nameEn: 'chika chika',
  logo: '/logos/studio-chikachika.png',
  desc: '스튜디오선인장과 함께 콘텐츠를 만드는 자회사입니다.',
}

// 대표 유튜브 프로그램 (banner가 비어 있으면 텍스트 카드로 표시, tag는 임시값)
export const channels = [
  { title: '짠한형 신동엽', tag: '토크', banner: '/channels/jjanhanhyung.png', href: '' },
  { title: '취하면 사칭범 이수지', tag: '예능', banner: '/channels/chuihamyeon-sachingbeom.jpg', href: '' },
  { title: '채널 배지현', tag: '토크', banner: '/channels/bae-jihyun.png', href: '' },
  { title: '김가연 임요환의 게임부부', tag: '리얼리티', banner: '/channels/game-bubu.jpg', href: '' },
  { title: '절에 간 성경', tag: '교양', banner: '/channels/jeol-seonggyeong.jpg', href: '' },
]

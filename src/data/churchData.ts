export interface VisionPillar {
  id: string;
  index: string;
  headerLabel?: string;
  title: string;
  englishLabel: string;
  summary: string;
  description: string;
  image: string;
  scripture: string;
}

export interface MinistryDepartment {
  id: string;
  name: string;
  target?: string;
  schedule?: string;
  summary: string;
  activities: string[];
}

export interface WorshipServiceItem {
  id: string;
  category: '주일예배' | '주중예배' | '기도회';
  name: string;
  time: string;
  place: string;
  note: string;
}

export interface ChurchNotice {
  id: string;
  category: '주일설교' | '기도문' | '교회소식';
  date: string;
  title: string;
  speakerOrAuthor: string;
  scripture?: string;
  summary: string;
  content: string[];
}

export interface PreparationCheckItem {
  id: string;
  label: string;
  detail: string;
  done: boolean;
  photoSlot?: 'exterior' | 'sanctuary' | 'pastor';
}

export const CHURCH_MEDIA = {
  exterior: '/src/assets/images/chuncheon_real_exterior_front_1796485737650.jpg',
  sanctuary: '/src/assets/images/chuncheon_real_sanctuary_hall_1796485737595.jpg',
  pastor: '/src/assets/images/chuncheon_real_pastor_bw_1796485738670.jpg',
  worship: '/src/assets/images/chuncheon_vision_worship_light_1796485675669.jpg',
  word: '/src/assets/images/chuncheon_vision_word_study_1796485676106.jpg',
  fellowship: '/src/assets/images/chuncheon_vision_fellowship_love_1796485679523.jpg',
};

export const MENU_STRUCTURE = [
  {
    id: 'about',
    label: '교회소개',
    href: '#about',
    subItems: ['교회 소개', '교회 연혁', '신앙고백'],
  },
  {
    id: 'pastor',
    label: '담임목사',
    href: '#pastor',
    subItems: ['목사 인사말', '목회자 소개'],
  },
  {
    id: 'philosophy',
    label: '목회철학',
    href: '#vision',
    subItems: ['목회철학', '핵심가치', '비전'],
  },
  {
    id: 'departments',
    label: '기관·부서',
    href: '#departments',
    subItems: ['예배', '교육', '선교', '가정', '공동체'],
  },
  {
    id: 'worship',
    label: '예배안내',
    href: '#worship',
    subItems: ['주일예배', '주중예배', '기도회'],
  },
  {
    id: 'location',
    label: '오시는길',
    href: '#location',
    subItems: ['위치', '교통', '주차', '연락처'],
  },
] as const;

export const VISION_PILLARS: VisionPillar[] = [
  {
    id: 'worship',
    index: '01',
    title: '하나님의 만지심이 있는 예배',
    englishLabel: 'WORSHIPPING CHURCH',
    summary: '영과 진리로 하나님을 깊이 만나는 거룩하고 따뜻한 예배 공동체',
    description:
      '형식을 넘어 살아계신 하나님 앞에 온 마음으로 나아가는 예배를 드립니다. 세대가 함께 찬양하고 성령의 임재 속에서 참된 안식과 회복을 누립니다.',
    image: CHURCH_MEDIA.worship,
    scripture: '요한복음 4장 24절',
  },
  {
    id: 'word',
    index: '02',
    title: '말씀대로 믿고 순종하는 교회',
    englishLabel: 'GROWING IN THE WORD',
    summary: '성경 66권 모든 말씀을 배우고 순종하도록 가르쳐 지키도록 하는 말씀 공동체',
    description:
      '“내가 너희에게 분부한 모든 것을 가르쳐 지키게 하라” 하신 주님의 말씀에 따라, 성경의 진리를 바르게 배우고 삶 속에서 온전히 순종하며 살아갑니다.',
    image: CHURCH_MEDIA.word,
    scripture: '마태복음 28장 19-20절',
  },
  {
    id: 'love',
    index: '03',
    headerLabel: '03-Rebuilding Family Community',
    title: '가정이 회복되는 교회',
    englishLabel: 'Rebuilding Family Community',
    summary: '하나님이 창조하신 원래 모습으로 무너진 모든 가정들의 회복이 일어나는 교회',
    description:
      '가정이 천국이 되고 가족이 사랑의 울타리가 되어 가정에서 진정한 하나님의 나라를 경험할 수 있도록 돕는 것을 최우선으로 합니다.',
    image: CHURCH_MEDIA.fellowship,
    scripture: '말라기 4장 6절',
  },
  {
    id: 'mission',
    index: '04',
    title: '선교에 집중하는 교회',
    englishLabel: 'MISSIONAL CHURCH',
    summary: '교회의 존재 목적이 선교임을 알고 모든 성도들이 힘을 다해 선교하는 교회',
    description:
      '우리만의 울타리에 머물지 않고 이웃의 필요를 살피며 섬깁니다. 지역 구제와 다음세대 양육, 국내외 선교 후원을 통해 하나님의 나라를 확장합니다.',
    image: CHURCH_MEDIA.exterior,
    scripture: '사도행전 1장 8절',
  },
];

export const MINISTRY_DEPARTMENTS: MinistryDepartment[] = [
  {
    id: 'dept-worship',
    name: '예배위원회',
    target: '온 성도 및 찬양·미디어 봉사팀',
    schedule: '매주 주일 및 수·금 예배 전후',
    summary: '주일예배와 절기예배가 은혜롭고 정갈하게 드려지도록 기도와 찬양, 방송 음향으로 섬깁니다.',
    activities: ['성가대, 예배찬양팀', '예배 안내 및 헌금 위원', '음향·영상 예배 지원'],
  },
  {
    id: 'dept-education',
    name: '교육위원회',
    target: '영유아부 · 아동부 · 중고등부 · 청년부',
    schedule: '주일 오전 11:00',
    summary: '어린이부터 청년에 이르기까지 말씀 위에 세워진 다음세대 믿음의 리더를 양육합니다.',
    activities: [
      '연령별 주일 성경공부',
      '청년부 소그룹 & 제자훈련',
      '여름·겨울 성경학교 및 수련회',
      '지상명령 성경제자훈련',
    ],
  },
  {
    id: 'dept-mission',
    name: '선교위원회',
    summary: '춘천 지역 어르신과 이웃을 돌아보며, 국내외 선교사님들의 사역을 기도와 물질로 동역합니다.',
    activities: [
      '춘천 지역 사랑의 나눔',
      '협력 선교지 정기 후원 및 중보',
      '의료·생활 돌봄 봉사',
      '지역 전도 및 대상 맞춤전도',
      '구제와 돌봄',
    ],
  },
  {
    id: 'dept-family',
    name: '행정.운영위원회',
    target: '교회 행정 · 재정 · 시설 운영',
    schedule: '매월 정기 제직 및 운영 협의',
    summary: '투명하고 바른 교회 행정과 재정, 성전 시설 관리를 통해 모든 예배와 사역이 은혜롭게 흘러가도록 섬깁니다.',
    activities: ['투명한 재정 및 행정 관리', '성전 시설 및 차량 안전 관리', '제직·운영위원회 회의 지원'],
  },
  {
    id: 'dept-community',
    name: '공동체 위원회',
    target: '구역(목장) 공동체 및 처음 방문하신 분',
    schedule: '주일 예배 후 1층 새가족실 및 각 구역 모임',
    summary: '교회를 처음 찾으신 분들이 낯설지 않도록 따뜻하게 맞이하고, 건강한 구역 공동체로 연결합니다.',
    activities: [
      '새가족 환영, 양육 및 심방',
      '공동체 셀 모임',
      '돌봄, 주일 삶 나눔과 간증',
    ],
  },
];

export const WORSHIP_SERVICES: WorshipServiceItem[] = [
  {
    id: 'sun-1',
    category: '주일예배',
    name: '주일 1부 예배',
    time: '오전 09:00',
    place: '본당 2층 대예배실',
    note: '차분하고 경건한 전통 예배',
  },
  {
    id: 'sun-2',
    category: '주일예배',
    name: '주일 2부 예배 (온세대)',
    time: '오전 11:00',
    place: '본당 2층 대예배실',
    note: '성가대 찬양과 말씀 선포 · 유아실 운영',
  },
  {
    id: 'sun-3',
    category: '주일예배',
    name: '주일 오후 찬양예배',
    time: '오후 1:30',
    place: '본당 2층 대예배실',
    note: '찬양과 간증, 부서별 헌신 예배',
  },
  {
    id: 'sun-next',
    category: '주일예배',
    name: '다음세대·청년부 예배',
    time: '오전 11:00 / 오전 11:00',
    place: '교육관',
    note: '유초등부·청소년부(11:00) · 청년부(11:00)',
  },
  {
    id: 'wed',
    category: '주중예배',
    name: '수요 말씀예배',
    time: '수요일 오후 7:30',
    place: '본당 2층 대예배실',
    note: '성경 강해와 한 주간의 은혜 나눔',
  },
  {
    id: 'fri',
    category: '기도회',
    name: '금요 성령기도회',
    time: '금요일 오후 8:00',
    place: '본당 2층 대예배실',
    note: '찬양과 말씀, 나라와 가정을 위한 합심 기도',
  },
  {
    id: 'dawn',
    category: '기도회',
    name: '새벽 기도회',
    time: '월-금 새벽 5:00',
    place: '본당 대예배실',
    note: '하루를 말씀과 기도로 여는 시간',
  },
];

export const CHURCH_NOTICES: ChurchNotice[] = [
  {
    id: 'sermon-welcome-home',
    category: '주일설교',
    date: '주일 말씀 묵상',
    title: '아버지의 집으로 돌아오는 기쁨',
    speakerOrAuthor: '담임목사 주일 설교',
    scripture: '누가복음 15장 20–24절',
    summary:
      '세상의 분주함과 염려 속에서 지친 영혼을 있는 모습 그대로 안아주시는 하나님의 따뜻한 환대에 대한 말씀입니다.',
    content: [
      '우리가 살아가는 일상은 종종 성과와 조건으로 사람을 평가합니다. 그러나 하나님의 집은 공로가 아니라 은혜로 들어오는 곳입니다.',
      '본문 속 아버지가 멀리서 돌아오는 아들을 보고 달려가 목을 안고 입을 맞춘 것처럼, 교회는 누구든지 쉼을 얻고 다시 시작할 수 있는 영적 고향이 되어야 합니다.',
      '춘천 순복음제일교회는 문을 여는 순간부터 예배를 마치고 돌아가는 길까지, 주님의 조건 없는 사랑과 평안이 흐르는 믿음의 가족 공동체를 지향합니다.',
    ],
  },
  {
    id: 'prayer-june',
    category: '기도문',
    date: '주일 대표기도',
    title: '함께 예배하는 주일 공동체 대표기도문',
    speakerOrAuthor: '예배위원회',
    scripture: '시편 122편 1절',
    summary:
      '새 계절을 허락하신 하나님께 감사하며, 춘천 지역과 교회의 다음세대를 위해 마음을 모아 올려드리는 기도입니다.',
    content: [
      '사랑과 은혜가 풍성하신 하나님 아버지, 거룩한 주일 아침 저희를 주의 전으로 불러주시고 찬양과 감사로 예배하게 하시니 감사합니다.',
      '지난 한 주간 각자의 일터와 가정에서 살아오며 지친 마음과 연약한 믿음을 주님의 십자가 앞에 내려놓습니다. 말씀이 선포될 때 우리의 심령이 새롭게 하시고, 성령의 위로로 회복되게 하옵소서.',
      '우리 교회가 춘천 땅에 빛과 소금의 사명을 감당하게 하시며, 처음 발걸음을 옮긴 새가족과 연로하신 어르신, 자라나는 다음세대 모두가 주 안에서 참된 평안을 누리게 하옵소서.',
    ],
  },
  {
    id: 'news-hymn-story',
    category: '교회소식',
    date: '새가족 & 교제 안내',
    title: '처음 오신 분들을 위한 주일 환영 다과 및 새가족실 안내',
    speakerOrAuthor: '새가족부',
    summary:
      '주일 1·2부 예배 후 1층 로비에서 따뜻한 커피와 차를 나누며 담임목사님과 인사를 나누실 수 있습니다.',
    content: [
      '춘천 순복음제일교회를 처음 방문해 주신 모든 분을 진심으로 환영합니다. 교회 정문 안내 데스크에서 새가족 안내 위원이 예배실과 유아실 위치를 친절히 안내해 드립니다.',
      '예배 후에는 부담 없이 1층 교제 공간에 들르셔서 따뜻한 차와 함께 인사를 나누어 주세요. 등록을 원하시는 분께는 성경 읽기와 신앙생활을 돕는 4주 과정의 새가족 모임을 안내해 드립니다.',
    ],
  },
];

export const INITIAL_CHECKLIST: PreparationCheckItem[] = [
  {
    id: 'chk-exterior',
    label: '교회 건물 외관 사진 (정면 및 주변 전경)',
    detail: '전달해주신 붉은 벽돌·아치 창문 외관 시안 반영 완료 (원본 고화질 교체 가능)',
    done: true,
    photoSlot: 'exterior',
  },
  {
    id: 'chk-sanctuary',
    label: '교회 내부 예배실 사진',
    detail: '본당 오크 목재 강대상·벽돌 십자가·그랜드 피아노 전경 시안 반영 완료',
    done: true,
    photoSlot: 'sanctuary',
  },
  {
    id: 'chk-pastor',
    label: '담임목사 프로필 사진',
    detail: '전달해주신 따뜻한 미소의 담임목사님 프로필 시안 반영 완료',
    done: true,
    photoSlot: 'pastor',
  },
  {
    id: 'chk-address',
    label: '교회 주소와 대표 전화번호',
    detail: '강원특별자치도 춘천시 실제 도로명 주소 및 대표전화 확정 필요',
    done: false,
  },
  {
    id: 'chk-times',
    label: '예배별 정확한 시간',
    detail: '주일 1·2부, 오후예배, 수요·금요·새벽기도회 실제 시각 최종 확인 필요',
    done: false,
  },
  {
    id: 'chk-history',
    label: '교회 연혁 및 설립 연도',
    detail: '설립 연도, 주요 발자취, 담임목사 성함 및 약력 확정 필요',
    done: false,
  },
  {
    id: 'chk-departments',
    label: '기관 및 부서별 실제 명칭',
    detail: '남녀선교회, 교육부서, 찬양대 등 실제 기관 명칭 최종 확인 필요',
    done: false,
  },
];

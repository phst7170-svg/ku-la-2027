// =========================================================================
// KU LA 2027 — Structured Data (Offline-ready)
// =========================================================================

window.KU_DATA = {
  CAT_STYLES: {
    '강': { name: '강의 + 견학', short: '강의', emoji: '🎓', tone: 'sky' },
    '투': { name: '단체 투어', short: '투어', emoji: '🚌', tone: 'amber' },
    '행': { name: '이동 · 행사', short: '행사', emoji: '✈️', tone: 'rose' },
    '자': { name: '자유 일정', short: '자유', emoji: '🌿', tone: 'emerald' }
  },

  SCHEDULE: [
    {
      date: '2027-01-07', dow: '목', cat: '행',
      title: '입국 & 오리엔테이션',
      short: 'LAX 입국 · OT',
      time: '08:20 – 19:00',
      details: '08:20 LAX 도착(YP101), 10:00 TBIT 롤렉스 시계탑 앞 픽업(Coffee Bean), 10:50 APT 체크인, 12:30 점심, 17:00 저녁 & 오리엔테이션.',
      transit: 'PSU 스태프 단체 픽업 차량으로 숙소(APT) 이동.',
      tips: '입국심사 시 초청장과 귀국 e-티켓 출력본을 손에 들고 제시하세요. "학점/수업" 대신 "문화교류 프로그램"으로 답변!',
      img: 'https://images.unsplash.com/photo-1580655653885-65763b2597d0?auto=format&fit=crop&w=1000&q=80',
      maps: [
        { label: 'LAX Tom Bradley (TBIT)', q: 'Tom Bradley International Terminal LAX' }
      ]
    },
    {
      date: '2027-01-08', dow: '금', cat: '자',
      title: '시차 적응 & 동네 마실',
      short: '트레이더조 · 동네 카페',
      time: '자유',
      details: '숙소 주변 트레이더조(Trader Joe\'s)·타겟(Target) 장보기, 동네 로컬 카페 탐색 및 충분한 휴식.',
      transit: '도보 또는 숙소 인근 단거리 버스. 애플/구글 월렛에 TAP 카드 등록.',
      tips: '물, 과일, 요거트, 간편식을 미리 사두면 식비를 크게 절약할 수 있어요.',
      img: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1000&q=80',
      maps: [
        { label: 'Trader Joe\'s LA', q: 'Trader Joes Los Angeles' },
        { label: 'Target LA', q: 'Target Los Angeles' }
      ]
    },
    {
      date: '2027-01-09', dow: '토', cat: '자',
      title: '에코파크 레이크 & 실버레이크 카페',
      short: '에코파크 · 실버레이크',
      time: '자유',
      details: '오전 에코파크 레이크 호수 산책 후 오후 실버레이크 로컬 카페 투어(Intelligentsia, Maru Coffee 등).',
      transit: '메트로 B라인(Red) Vermont/Sunset 역 하차 후 2번 또는 4번 버스 환승.',
      tips: 'Maru Coffee는 주말 대기가 길 수 있으니 오전~이른 오후 방문을 추천합니다.',
      img: 'https://images.unsplash.com/photo-1515896769750-31548aa180ed?auto=format&fit=crop&w=1000&q=80',
      maps: [
        { label: '에코파크 레이크', q: 'Echo Park Lake Los Angeles' },
        { label: 'Intelligentsia Silver Lake', q: 'Intelligentsia Coffee Silver Lake' },
        { label: 'Maru Coffee', q: 'Maru Coffee Los Feliz' }
      ]
    },
    {
      date: '2027-01-10', dow: '일', cat: '자',
      title: '한인타운 대형 한인교회 & 로컬 카페',
      short: '한인교회 · K-Town 카페',
      time: '자유',
      details: '한인타운 대형 한인교회 주일 예배 참석 후 Alchemist Coffee Project 및 한식 식사.',
      transit: '메트로 D라인(Purple) Wilshire/Western 또는 Wilshire/Normandie 역.',
      tips: '일요일은 대중교통 배차 간격이 길어지므로 20~30분 여유 있게 출발하세요.',
      img: 'https://images.unsplash.com/photo-1438232992991-995b7058bbb3?auto=format&fit=crop&w=1000&q=80',
      maps: [
        { label: 'Alchemist Coffee Project', q: 'Alchemist Coffee Project Los Angeles' },
        { label: 'Wilshire/Western 역', q: 'Wilshire Western Metro Station Los Angeles' }
      ]
    },
    {
      date: '2027-01-11', dow: '월', cat: '강',
      title: 'PSU Lecture + Getty Villa',
      short: 'PSU 강의 · 게티 빌라',
      time: '10:00 – 17:00',
      details: '10–12시 PSU ESL 강의, 점심, 14–17시 게티 빌라(Getty Villa) 고대 그리스·로마 미술관 및 지중해 정원 관람.',
      transit: '공식 프로그램 단체 차량 이동.',
      tips: '바닷가 근처라 바람이 시원하니 가벼운 겉옷을 챙기세요.',
      img: 'https://images.unsplash.com/photo-1555992336-03a23c7b20ee?auto=format&fit=crop&w=1000&q=80',
      maps: [
        { label: 'Getty Villa', q: 'The Getty Villa Pacific Palisades' }
      ]
    },
    {
      date: '2027-01-12', dow: '화', cat: '강',
      title: 'PSU Lecture + Getty Center',
      short: 'PSU 강의 · 게티 센터',
      time: '10:00 – 17:00',
      details: '10–12시 PSU ESL 강의, 점심, 14–17시 게티 센터(Getty Center) 트램 탑승 및 중앙 정원·명화 관람.',
      transit: '공식 프로그램 단체 차량 이동 (입구 전용 트램 탑승).',
      tips: '언덕 위 테라스에서 보는 LA 전경과 석양이 매우 아름답습니다.',
      img: 'https://images.unsplash.com/photo-1518998053901-5348d3961a04?auto=format&fit=crop&w=1000&q=80',
      maps: [
        { label: 'Getty Center', q: 'The Getty Center Los Angeles' }
      ]
    },
    {
      date: '2027-01-13', dow: '수', cat: '투',
      title: 'Santa Monica + Venice Beach',
      short: '산타모니카 · 베니스',
      time: '종일 투어',
      details: '산타모니카 피어(Santa Monica Pier)와 베니스 비치(Venice Beach) 데이 트립.',
      transit: '공식 프로그램 단체 차량 이동.',
      tips: '선글라스·선크림 필수! 해변 보드워크에서는 소지품 관리에 유의하세요.',
      img: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1000&q=80',
      maps: [
        { label: 'Santa Monica Pier', q: 'Santa Monica Pier' },
        { label: 'Venice Beach', q: 'Venice Beach Boardwalk' }
      ]
    },
    {
      date: '2027-01-14', dow: '목', cat: '투',
      title: 'USC Tour + California Science Center',
      short: 'USC · 사이언스 센터',
      time: '종일 투어',
      details: '남가주 대학교(USC) 캠퍼스 투어 및 캘리포니아 사이언스 센터(우주왕복선 등) 관람.',
      transit: '공식 프로그램 단체 차량 이동 (메트로 E라인 Expo Park/USC 역 인접).',
      tips: '인근 로즈 가든도 산책하기 좋습니다.',
      img: 'https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=1000&q=80',
      maps: [
        { label: 'USC 캠퍼스', q: 'University of Southern California' },
        { label: 'California Science Center', q: 'California Science Center Los Angeles' }
      ]
    },
    {
      date: '2027-01-15', dow: '금', cat: '자',
      title: '🎢 유니버설 스튜디오 할리우드 (필수)',
      short: '🎢 유니버설 스튜디오',
      time: '오픈런 추천',
      details: '필수 자유일정! 평일(금) 오픈런으로 슈퍼 닌텐도 월드, 해리포터, 스튜디오 투어 정복.',
      transit: '메트로 B라인(Red) Universal / Studio City 역 하차 → 무료 셔틀트램 탑승.',
      tips: '티켓은 한국에서 가격을 먼저 조사해 김박사님께 할인 경로를 문의해 보세요! 개장 30분 전 도착 추천.',
      img: 'https://images.unsplash.com/photo-1513889961551-628c1e5e2ee9?auto=format&fit=crop&w=1000&q=80',
      maps: [
        { label: 'Universal Studios Hollywood', q: 'Universal Studios Hollywood' },
        { label: 'Universal City 역', q: 'Universal Studio City Metro Station' }
      ]
    },
    {
      date: '2027-01-16', dow: '토', cat: '자',
      title: '러니언 캐년 하이킹 & 로스 펠리즈',
      short: '러니언 캐년 · 로스 펠리즈',
      time: '자유',
      details: '오전 러니언 캐년(Runyon Canyon) 하이킹 후 오후 로스 펠리즈 버몬트 애비뉴 동네 서점·로컬 카페.',
      transit: '러니언 캐년: 메트로 B라인 Hollywood/Highland 역 도보. 로스 펠리즈: Vermont/Sunset 역.',
      tips: '흙길 트레일이므로 편한 운동화와 생수 필수!',
      img: 'https://images.unsplash.com/photo-1551632811-561732d1e306?auto=format&fit=crop&w=1000&q=80',
      maps: [
        { label: 'Runyon Canyon Park', q: 'Runyon Canyon Park Los Angeles' },
        { label: 'Los Feliz Vermont Ave', q: 'Skylight Books Los Feliz' }
      ]
    },
    {
      date: '2027-01-17', dow: '일', cat: '자',
      title: '현지 교회(Mosaic 등) & 아츠 디스트릭트',
      short: '현지 교회 · Verve 카페',
      time: '자유',
      details: '다운타운/할리우드 모던 현지 교회(Mosaic 등) 예배 후 아츠 디스트릭트 Verve Coffee 및 벽화 거리 산책.',
      transit: '메트로 B라인(할리우드) / A·E라인(Little Tokyo/Arts District 역).',
      tips: '해 진 뒤 다운타운 외곽 도보 이동은 피하고 밝은 길이나 우버를 이용하세요.',
      img: 'https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&w=1000&q=80',
      maps: [
        { label: 'Mosaic Hollywood', q: 'Mosaic Church Hollywood Los Angeles' },
        { label: 'Verve Coffee Arts District', q: 'Verve Coffee Roasters Arts District Los Angeles' }
      ]
    },
    {
      date: '2027-01-18', dow: '월', cat: '강',
      title: 'PSU Lecture + LACMA',
      short: 'PSU 강의(확인) · LACMA',
      time: '10:00 – 17:00',
      details: '10–12시 PSU 강의 및 오후 LACMA(로스앤젤레스 카운티 미술관) 어반 라이트 관람.',
      transit: '공식 프로그램 단체 차량 이동.',
      tips: '⚠️ 미국 MLK Day 연방 공휴일입니다. PSU 휴강 여부를 단톡방/스태프에게 사전 확인하세요. LACMA는 월요일 정상 운영.',
      img: 'https://images.unsplash.com/photo-1544413660-299165566b1d?auto=format&fit=crop&w=1000&q=80',
      maps: [
        { label: 'LACMA Urban Light', q: 'Los Angeles County Museum of Art' }
      ]
    },
    {
      date: '2027-01-19', dow: '화', cat: '강',
      title: 'PSU Lecture + The Broad + MOCA',
      short: 'PSU 강의 · 브로드 · MOCA',
      time: '10:00 – 17:00',
      details: '10–12시 PSU 강의 후 다운타운 현대미술관 더 브로드(The Broad) & MOCA 관람.',
      transit: '공식 프로그램 단체 차량 이동.',
      tips: '바로 옆 월트 디즈니 콘서트홀 건축 외관도 함께 구경해 보세요.',
      img: 'https://images.unsplash.com/photo-1577083552431-6e5fd01aa342?auto=format&fit=crop&w=1000&q=80',
      maps: [
        { label: 'The Broad', q: 'The Broad Los Angeles' },
        { label: 'Walt Disney Concert Hall', q: 'Walt Disney Concert Hall Los Angeles' }
      ]
    },
    {
      date: '2027-01-20', dow: '수', cat: '투',
      title: 'Amazon Fulfillment Center Tour (TBD)',
      short: '아마존 물류센터 (TBD)',
      time: '종일 투어',
      details: '글로벌 물류 자동화 시스템 견학 (현재 TBD 상태, 변경 시 대체 일정 진행).',
      transit: '공식 프로그램 단체 차량 이동.',
      tips: '안전 규정상 앞이 막힌 운동화 착용이 필수입니다.',
      img: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1000&q=80',
      maps: [
        { label: 'Amazon Fulfillment LA', q: 'Amazon Fulfillment Center Southern California' }
      ]
    },
    {
      date: '2027-01-21', dow: '목', cat: '투',
      title: 'Citadel Outlet + Griffith Observatory',
      short: '시타델 아울렛 · 그리피스',
      time: '오후 – 저녁',
      details: '시타델 아울렛 쇼핑 후 저녁 그리피스 천문대에서 LA 야경 및 할리우드 사인 감상.',
      transit: '공식 프로그램 단체 차량 이동.',
      tips: '그리피스 천문대는 밤에 바람이 매우 차가우니 따뜻한 겉옷을 꼭 챙기세요.',
      img: 'https://images.unsplash.com/photo-1503891450247-ee5f8ec46dc3?auto=format&fit=crop&w=1000&q=80',
      maps: [
        { label: 'Citadel Outlets', q: 'Citadel Outlets Commerce CA' },
        { label: 'Griffith Observatory', q: 'Griffith Observatory Los Angeles' }
      ]
    },
    {
      date: '2027-01-22', dow: '금', cat: '자',
      title: '🚂 해안 기차 여행 (산 클레멘테)',
      short: '해안 기차 · 바닷가 카페',
      time: '자유',
      details: '유니언역에서 기차를 타고 산 클레멘테 또는 산 후안 카피스트라노로 이동! 해안 절벽 트레일 + 로컬 카페.',
      transit: 'LA 유니언 역(Union Station)에서 Amtrak 퍼시픽 서프라이너 또는 Metrolink OC라인 탑승.',
      tips: '진행 방향 오른쪽 창가에 앉으면 태평양 바다가 바로 펼쳐집니다!',
      img: 'https://images.unsplash.com/photo-1474487548417-781cb71495f3?auto=format&fit=crop&w=1000&q=80',
      maps: [
        { label: 'LA Union Station', q: 'Los Angeles Union Station' },
        { label: 'San Clemente Pier', q: 'San Clemente Pier Station CA' }
      ]
    },
    {
      date: '2027-01-23', dow: '토', cat: '자',
      title: '헌팅턴 라이브러리 & 올드 패서디나',
      short: '헌팅턴 식물원 · 패서디나',
      time: '자유',
      details: '패서디나 헌팅턴 라이브러리 사막 선인장·일본 정원 산책 후 올드 패서디나 로컬 카페 거리.',
      transit: '메트로 A라인(Gold) Lake 역 또는 Memorial Park 역 하차 후 버스/단거리 우버.',
      tips: '헌팅턴 라이브러리는 주말 사전 온라인 예매가 필수입니다.',
      img: 'https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?auto=format&fit=crop&w=1000&q=80',
      maps: [
        { label: 'The Huntington', q: 'The Huntington Library Art Museum and Botanical Gardens' },
        { label: 'Old Pasadena', q: 'Old Pasadena CA' }
      ]
    },
    {
      date: '2027-01-24', dow: '일', cat: '자',
      title: '패서디나 현지 교회 & 동네 카페',
      short: '패서디나 현지 교회 · 휴식',
      time: '자유',
      details: '패서디나 유서 깊은 현지 교회(Lake Avenue Church 등) 주일 예배 후 조용한 동네 카페 휴식.',
      transit: '메트로 A라인(Gold) Lake 역 하차 후 도보.',
      tips: '일요일 배차 간격을 고려해 여유 있게 이동하세요.',
      img: 'https://images.unsplash.com/photo-1548625149-fc4a29cf7092?auto=format&fit=crop&w=1000&q=80',
      maps: [
        { label: 'Lake Avenue Church', q: 'Lake Avenue Church Pasadena' }
      ]
    },
    {
      date: '2027-01-25', dow: '월', cat: '강',
      title: 'PSU Lecture + Norton Simon Museum',
      short: 'PSU 강의 · 노턴 사이먼',
      time: '10:00 – 17:00',
      details: '마지막 PSU ESL 강의 후 패서디나 노턴 사이먼 미술관 인상파 컬렉션 및 조각 정원 관람.',
      transit: '공식 프로그램 단체 차량 이동.',
      tips: '※ 15인 초과 단체 입장 제한 규정이 있어 소그룹 분산 입장할 수 있습니다.',
      img: 'https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?auto=format&fit=crop&w=1000&q=80',
      maps: [
        { label: 'Norton Simon Museum', q: 'Norton Simon Museum Pasadena' }
      ]
    },
    {
      date: '2027-01-26', dow: '화', cat: '투',
      title: 'San Diego Day Trip',
      short: '샌디에이고 데이 트립',
      time: '종일 투어',
      details: '샌디에이고 당일치기 투어 (발보아 파크, 라호야 해변, 올드타운 등).',
      transit: '공식 프로그램 단체 버스 이동 (왕복 약 4~5시간).',
      tips: '장거리 이동이므로 목베개와 보조배터리를 챙기세요.',
      img: 'https://images.unsplash.com/photo-1538964173425-93884d739596?auto=format&fit=crop&w=1000&q=80',
      maps: [
        { label: 'Balboa Park San Diego', q: 'Balboa Park San Diego' },
        { label: 'La Jolla Cove', q: 'La Jolla Cove San Diego' }
      ]
    },
    {
      date: '2027-01-27', dow: '수', cat: '투',
      title: 'UCLA + Hammer Museum + The Grove',
      short: 'UCLA · 해머 · 더 그로브',
      time: '종일 투어',
      details: 'UCLA 캠퍼스 투어, 웨스트우드 해머 뮤지엄, 야외 복합 쇼핑몰 더 그로브 방문.',
      transit: '공식 프로그램 단체 차량 이동.',
      tips: '더 그로브 옆 오리지널 파머스 마켓에서 다양한 로컬 음식을 맛볼 수 있어요.',
      img: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=1000&q=80',
      maps: [
        { label: 'UCLA', q: 'University of California Los Angeles' },
        { label: 'Hammer Museum', q: 'Hammer Museum Los Angeles' },
        { label: 'The Grove', q: 'The Grove Los Angeles' }
      ]
    },
    {
      date: '2027-01-28', dow: '목', cat: '행',
      title: 'Graduation Ceremony + Concert Hall (유동)',
      short: '🎓 수료식 · 콘서트홀',
      time: '오후 – 저녁',
      details: '4주간의 연수를 마무리하는 수료식 및 뮤직 콘서트홀 관람. ※ OT 안내: 겨울 시즌 사정상 콘서트홀 공연은 진행 여부가 유동적입니다.',
      transit: '공식 프로그램 단체 차량 이동.',
      tips: '수료식에 어울리는 단정한 복장을 준비해 두세요. 콘서트홀 일정 변동 시 단톡방 공지를 확인하세요.',
      img: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1000&q=80',
      maps: [
        { label: 'Walt Disney Concert Hall', q: 'Walt Disney Concert Hall Los Angeles' }
      ]
    },
    {
      date: '2027-01-29', dow: '금', cat: '자',
      title: '허모사 ~ 맨해튼 비치 & 로컬 카페',
      short: '허모사·맨해튼 비치',
      time: '자유',
      details: '조용한 사우스 베이 해안 산책로(The Strand) 걷기 & Two Guns Espresso 커피 휴식.',
      transit: '메트로 C라인(Green) Redondo Beach 역 하차 후 Beach Cities Transit 109번 버스.',
      tips: '산타모니카보다 여유롭고 현지인 비율이 높은 힐링 해변입니다.',
      img: 'https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=1000&q=80',
      maps: [
        { label: 'Manhattan Beach Pier', q: 'Manhattan Beach Pier CA' },
        { label: 'Two Guns Espresso', q: 'Two Guns Espresso Manhattan Beach' }
      ]
    },
    {
      date: '2027-01-30', dow: '토', cat: '자',
      title: '베니스 운하 & 아보트 키니 카페',
      short: '베니스 운하 · 아보트 키니',
      time: '자유',
      details: '베니스 운하 수로 산책 후 LA 대표 트렌디 거리 아보트 키니 블러바드 로컬 카페 투어.',
      transit: '메트로 E라인(Expo) Downtown Santa Monica 역 하차 후 빅 블루 버스 1번/18번.',
      tips: '기념품 쇼핑과 마지막 로컬 카페 투어를 마무리하기 좋습니다.',
      img: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1000&q=80',
      maps: [
        { label: 'Venice Canals', q: 'Venice Canals Los Angeles' },
        { label: 'Abbot Kinney Blvd', q: 'Abbot Kinney Boulevard Venice CA' }
      ]
    },
    {
      date: '2027-01-31', dow: '일', cat: '자',
      title: '마지막 주일 예배 & 큰 짐 정리',
      short: '마지막 예배 · 짐 패킹',
      time: '자유',
      details: '숙소 인근 한인/현지 교회 마지막 주일 예배 후 라스베이거스 출발 및 귀국용 큰 짐 정리.',
      transit: '숙소 인근 도보 또는 단거리 대중교통.',
      tips: '2/3 투어 복귀 직후 바로 출국! 올 때 무료 위탁은 23kg 1개뿐이고, 20인치 캐리어 + 백팩은 합쳐 10kg이에요. 오늘 저울로 재보고, 넘치면 추가 수하물을 출발 48시간 전까지 미리 구매하세요.',
      img: 'https://images.unsplash.com/photo-1553531384-cc64ac80f931?auto=format&fit=crop&w=1000&q=80',
      maps: []
    },
    {
      date: '2027-02-01', dow: '월', cat: '투',
      title: 'Las Vegas + Grand Canyon (1일 차 · 저녁 자유)',
      short: '라스베이거스 · 저녁 자유',
      time: '이동 → 저녁 자유시간',
      details: '2박 3일 장거리 투어 시작! 낮 동안 라스베이거스로 이동 후 저녁 호텔 체크인 → 체크인 이후 저녁은 자유시간 (숙소·식사 제공). 스트립 산책, 공연, 또는 그랑프리 플라자(F1) 방문 추천!',
      transit: '공식 투어 전용 차량 이동. 저녁 자유시간은 스트립 도보 또는 Uber/Lyft.',
      tips: '사막 기후로 매우 건조하니 립밤·수분크림 필수! 저녁에 라스베이거스 공연이나 그랑프리 플라자(일–목 22:00까지)를 갈 계획이라면 한국에서 사전 예매·가격 조사 후 김박사님께도 문의해 보세요.',
      img: 'https://images.unsplash.com/photo-1605833556294-ea5c7a74f57d?auto=format&fit=crop&w=1000&q=80',
      maps: [
        { label: 'Las Vegas Strip', q: 'Las Vegas Strip NV' },
        { label: 'Grand Prix Plaza (F1)', q: 'Grand Prix Plaza 4400 Koval Ln Las Vegas NV 89109' }
      ]
    },
    {
      date: '2027-02-02', dow: '화', cat: '투',
      title: 'Grand Canyon 탐방 & 베가스 저녁 자유 (2일 차)',
      short: '❄️ 그랜드캐니언 · 저녁 자유',
      time: '낮 캐니언 → 저녁 자유',
      details: '압도적인 대자연 그랜드캐니언 탐방 후 저녁에 라스베이거스 복귀 → 이튿날 저녁도 자유시간 (숙소·식사 제공).',
      transit: '공식 투어 전용 차량 이동.',
      tips: '❄️ 영하로 떨어질 수 있는 유일한 일정! 패딩, 장갑, 비니 필수. 그랑프리 플라자 일부 어트랙션(F1 X)은 화요일 조기 마감 가능성이 있어 가급적 2/1(월) 저녁을 우선 추천해요.',
      img: 'https://images.unsplash.com/photo-1474044159687-1ee9f3a51722?auto=format&fit=crop&w=1000&q=80',
      maps: [
        { label: 'Grand Canyon South Rim', q: 'Grand Canyon South Rim AZ' },
        { label: 'Grand Prix Plaza (F1)', q: 'Grand Prix Plaza 4400 Koval Ln Las Vegas NV 89109' }
      ]
    },
    {
      date: '2027-02-03', dow: '수', cat: '행',
      title: '투어 복귀 & LAX 출국 (YP104)',
      short: '10:00 출발 · 23:30 출국',
      time: '10:00 LV출발 · 19:00 LAX',
      details: '아침 10:00 라스베이거스 출발 → LA 복귀 후 늦어도 19:00 LAX 공항 드롭 → 23:30 LAX 출발 (YP104 · B787-9, 한국 2/5 새벽 도착 예상).',
      transit: '투어 차량으로 LA 복귀 및 LAX 공항 드롭.',
      tips: '보조배터리·여권·귀중품은 기내 가방에 미리 분리해 두세요! 연장 여행(뉴욕·샌프란시스코 등) 계획 시 김박사님께 미리 상의하세요.',
      img: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=1000&q=80',
      maps: [
        { label: 'LAX 공항', q: 'Los Angeles International Airport' }
      ]
    }
  ],

  WEEKENDS: [
    {
      badge: '1주 차 · 1/8(금)–1/10(일)',
      tone: 'emerald',
      est: '약 $60',
      title: '시차 적응 · 에코파크 · 실버레이크',
      items: [
        ['금', '트레이더조·타겟 장보기 & 동네 로컬 카페'],
        ['토', '에코파크 레이크 산책 → 실버레이크(Intelligentsia, Maru)'],
        ['일', '한인타운 대형 한인교회 주일 예배 & Alchemist Coffee']
      ],
      transit: '메트로 B라인(Red) / D라인(Purple) + 시내버스',
      dates: ['2027-01-08', '2027-01-09', '2027-01-10']
    },
    {
      badge: '2주 차 · 1/15(금)–1/17(일)',
      tone: 'coral',
      est: '약 $180 (티켓 포함)',
      title: '🎢 유니버설 스튜디오 · 러니언 캐년',
      items: [
        ['금(필수)', '유니버설 스튜디오 할리우드 (평일 오픈런!)'],
        ['토', '러니언 캐년 하이킹 → 로스 펠리즈 서점·카페 거리'],
        ['일', '모던 현지 교회(Mosaic 등) & 아츠 디스트릭트 Verve']
      ],
      transit: '메트로 B라인(유니버설 시티/할리우드) · A/E라인',
      dates: ['2027-01-15', '2027-01-16', '2027-01-17']
    },
    {
      badge: '3주 차 · 1/22(금)–1/24(일)',
      tone: 'sky',
      est: '약 $100',
      title: '🚂 해안 기차 여행 · 헌팅턴 식물원',
      items: [
        ['금', '산 클레멘테 / 카피스트라노 해안 기차 & 절벽 트레일'],
        ['토', '패서디나 헌팅턴 라이브러리 식물원 & 올드타운 카페'],
        ['일', '패서디나 현지 교회(Lake Avenue Church) & 휴식']
      ],
      transit: '유니언역 Amtrak/Metrolink · 메트로 A라인(Gold)',
      dates: ['2027-01-22', '2027-01-23', '2027-01-24']
    },
    {
      badge: '4주 차 · 1/29(금)–1/31(일)',
      tone: 'amber',
      est: '약 $70',
      title: '사우스 베이 해변 · 베니스 운하 · 패킹',
      items: [
        ['금', '허모사~맨해튼 비치 산책 & Two Guns Espresso'],
        ['토', '베니스 운하 수로 산책 & 아보트 키니 감성 카페'],
        ['일', '마지막 주일 예배 & 라스베이거스/출국 큰 짐 정리']
      ],
      transit: '메트로 C라인+109번 버스 · E라인+빅 블루 버스',
      dates: ['2027-01-29', '2027-01-30', '2027-01-31']
    }
  ],

  IMMIGRATION_QA: [
    {
      q: 'Purpose of your visit?',
      a: 'A cultural exchange program. Konkuk University has an MOU with PSU, and I am joining their winter culture program.',
      ko: '문화교류 프로그램입니다. 건국대와 PSU가 MOU를 맺어 겨울 문화체험에 참여합니다.'
    },
    {
      q: 'How long are you staying?',
      a: 'Four weeks. I fly back to Korea on February 3rd.',
      ko: '4주입니다. 2월 3일에 한국으로 귀국합니다.'
    },
    {
      q: 'Where are you staying?',
      a: 'Program housing in Los Angeles. Here is my invitation letter and return ticket.',
      ko: 'LA 프로그램 지정 숙소에 머뭅니다. 초청장과 귀국 티켓입니다.'
    }
  ],

  DEFAULT_TODOS: [
    { id: 1, text: '프로그램비 송금 기한·계좌 단톡방/대표(백윤아) 확인', done: false },
    { id: 2, text: 'ESTA 신청 및 승인 확인 (최소 출국 72시간 전)', done: false },
    { id: 3, text: '여권 유효기간 확인 (잔여기간 6개월 이상 권장)', done: false },
    { id: 4, text: '초청장 & 귀국 e-티켓 종이 출력 (입국심사용)', done: false },
    { id: 5, text: '해외여행자 보험 가입', done: false },
    { id: 6, text: '미국 eSIM / 유심 준비', done: false },
    { id: 7, text: '애플/구글 월렛 TAP 카드 등록', done: false },
    { id: 8, text: '유니버설 스튜디오 티켓 사전 조사 (김박사님 할인 경로 문의)', done: false },
    { id: 9, text: '환전 / 트래블월렛·트래블로그 카드 준비', done: false },
    { id: 10, text: '3인 1실 룸메이트 희망자 조율·명단 제출 (단톡방)', done: false },
    { id: 11, text: '한국 번호로 로밍 문자 수신이 되는지 통신사에 확인 (카드 인증 문자용, 한국 유심 빼지 않기)', done: false },
    { id: 12, text: '해외에서 걸 수 있는 카드 분실신고 번호 저장', done: false },
    { id: 13, text: '구글 지도 LA 오프라인 저장', done: false },
    { id: 14, text: '여권·보험증서·e-티켓 사진을 인터넷 없이 열리게 폰에 저장', done: false },
    { id: 15, text: '폰 사진 백업', done: false }
  ],

  PACK_CATS: [
    { key: 'docs', title: '📄 필수 서류 · 금융' },
    { key: 'clothes', title: '🧥 의류 · 그랜드캐니언 방한' },
    { key: 'care', title: '💊 상비약 · 피부' },
    { key: 'dorm', title: '🏠 숙소 생활' },
    { key: 'tech', title: '🔋 전자기기 · 필기구' },
    { key: 'bag', title: '🧳 가방 · 이동' }
  ],

  // note: 이유·주의점, buy: 쿠팡 검색어, from: 이전 목록에서 체크 상태를 물려받을 항목 id
  DEFAULT_PACK: [
    { id: 1, cat: 'docs', text: '여권', note: 'ESTA를 신청한 여권과 같은지, 유효기간도 확인', done: false },
    { id: 101, cat: 'docs', text: 'ESTA 승인 화면 (출력 또는 캡처)', done: false },
    { id: 102, cat: 'docs', text: '에볼라 서약서', note: '미국행 승객 전원 필수, 없으면 탑승 거부 (2027.3.18까지). 제출 방법은 에어프레미아에 확인', done: false },
    { id: 2, cat: 'docs', text: '초청장 종이 출력본', note: '입국심사 때 제시', done: false },
    { id: 3, cat: 'docs', text: '귀국 e-티켓 종이 출력본', note: '입국심사 때 제시. 무료 위탁 수하물 개수도 같이 확인', done: false },
    { id: 103, cat: 'docs', text: '여행자보험 증서 · 긴급 연락처', done: false },
    { id: 104, cat: 'docs', text: '숙소 영문 주소 · 담당자 연락처 메모', note: '인터넷이 안 될 때를 대비해 종이로도', done: false },
    { id: 105, cat: 'docs', text: '여권 사본 · 여권 사진 2장', note: '분실 대비. 여권과 다른 가방에 보관', done: false },
    { id: 4, cat: 'docs', text: '트래블카드 (트래블월렛 · 트래블로그 등)', note: '미리 충전하고 해외결제가 되는지 확인', done: false },
    { id: 106, cat: 'docs', text: '해외결제 신용카드', note: '호텔 보증금에 필요했다는 후기', done: false },
    { id: 107, cat: 'docs', text: '현금 $100~200 (소액권 위주)', note: '투어 팁용. $100은 부족했다는 후기도 있음', from: 4, done: false },
    { id: 110, cat: 'clothes', text: '반팔 여러 장', note: '낮에는 20도를 넘기도 함 (후기)', done: false },
    { id: 6, cat: 'clothes', text: '얇은 긴팔 · 가디건 · 바람막이', note: '겹쳐 입기용', done: false },
    { id: 111, cat: 'clothes', text: '경량패딩', note: '해가 지면 필요했다는 후기가 가장 많음', from: 7, done: false },
    { id: 7, cat: 'clothes', text: '두꺼운 패딩 (그랜드캐니언)', note: '2월 평균 최고 7도 · 최저 영하 6도. 짐이 많으면 경량패딩 + 발열내의로 대체', done: false },
    { id: 112, cat: 'clothes', text: '발열내의 상하의', note: '2/2 그랜드캐니언 껴입기용', buy: '발열내의 상하의 세트', done: false },
    { id: 8, cat: 'clothes', text: '장갑 · 비니', note: '2/2 그랜드캐니언', buy: '스마트폰 터치 방한장갑 비니', done: false },
    { id: 113, cat: 'clothes', text: '긴바지 2~3벌', done: false },
    { id: 114, cat: 'clothes', text: '속옷 · 양말 넉넉히 (7~10일분)', note: '세탁기를 같이 써서 자주 못 돌린다는 후기', done: false },
    { id: 115, cat: 'clothes', text: '긴팔 잠옷', note: '입실 첫날 히터가 잘 안 됐다는 후기', done: false },
    { id: 9, cat: 'clothes', text: '편한 운동화 (앞이 막히고 덜 미끄러운 것)', note: '아마존 견학(1/20) 필수. 그랜드캐니언은 빙판이 있을 수 있음', done: false },
    { id: 116, cat: 'clothes', text: '수료식용 단정한 옷 한 벌 (1/28)', done: false },
    { id: 16, cat: 'clothes', text: '선글라스', done: false },
    { id: 17, cat: 'care', text: '감기약 · 해열진통제', note: '일교차로 감기에 걸리기 쉽다는 후기. 약국에서 사서 원래 포장 그대로', done: false },
    { id: 130, cat: 'care', text: '소화제 · 지사제', note: '약국에서 구매', from: 17, done: false },
    { id: 131, cat: 'care', text: '멀미약', note: '장거리 버스 대비 (샌디에이고 · 라스베이거스). 약국에서 구매', done: false },
    { id: 132, cat: 'care', text: '밴드 · 상처 연고', note: '약국에서 구매', from: 17, done: false },
    { id: 133, cat: 'care', text: '인공눈물', note: '기내 · 사막 건조 대비. 약국에서 구매', done: false },
    { id: 134, cat: 'care', text: '먹는 처방약 + 영문 처방전 (해당되면)', note: '원래 용기 그대로, 머무는 기간만큼만', done: false },
    { id: 135, cat: 'care', text: '렌즈 · 여분 안경 (해당되면)', note: '미국은 렌즈를 살 때도 처방전이 필요. 안경점에서 구매', done: false },
    { id: 18, cat: 'care', text: '핸드크림 · 립밤 · 수분크림', note: '핸드크림 없이 갔다가 손이 갈라져 피가 났다는 후기', buy: '고보습 핸드크림 립밤 세트', done: false },
    { id: 136, cat: 'care', text: '쓰던 기초화장품 · 클렌징', note: '피부에 맞는 제품을 현지에서 고르기 어렵다는 후기', done: false },
    { id: 137, cat: 'care', text: '선크림', note: '겨울에도 낮 햇볕이 강하다는 후기', buy: '선크림 SPF50', from: 16, done: false },
    { id: 176, cat: 'care', text: '손톱깎이 · 면봉', done: false },
    { id: 177, cat: 'care', text: '빗 · 머리끈 (필요하면)', done: false },
    { id: 178, cat: 'care', text: '휴대용 손소독제', note: '기내에 들고 타려면 100ml 이하', buy: '휴대용 손소독제', done: false },
    { id: 142, cat: 'dorm', text: '드라이기 (110V 겸용, 방마다 한 대)', note: '숙소에 없음. 룸메이트와 한 대만. 겸용이 집에 없으면 현지에서 사도 됨', buy: '프리볼트 드라이기 110V 220V 겸용', done: false },
    { id: 13, cat: 'dorm', text: '큰 세탁망', note: '공용 세탁기용. 큰 것을 추천한 후기', buy: '대형 세탁망', done: false },
    { id: 117, cat: 'dorm', text: '실내 슬리퍼', note: '건물 전체를 슬리퍼로 다녔다는 후기. 기내에서도 사용', buy: '휴대용 실내 슬리퍼', done: false },
    { id: 140, cat: 'dorm', text: '수건 2장', note: '2025년에는 1인 2장 제공. 올해도 주는지 확인', buy: '스포츠타월 속건', from: 19, done: false },
    { id: 19, cat: 'dorm', text: '칫솔 · 치약 · 면도기 등 세면도구', done: false },
    { id: 141, cat: 'dorm', text: '샴푸 · 바디워시 (첫 며칠 쓸 양만)', note: '비누는 숙소에 기본만 있음. 다 쓰면 현지에서 구매', buy: '여행용 공병 세트 100ml', from: 19, done: false },
    { id: 179, cat: 'dorm', text: '빨랫감 담을 봉투', done: false },
    { id: 11, cat: 'tech', text: '돼지코 (110V 변환 플러그) 2~3개', buy: '110V 변환 플러그 돼지코', done: false },
    { id: 150, cat: 'tech', text: '멀티탭', note: '한 방을 3명이 사용. 드라이기는 멀티탭 말고 벽 콘센트에', buy: '멀티탭 3구 USB', from: 11, done: false },
    { id: 15, cat: 'tech', text: '보조배터리 (최대 2개, 기내 가방에)', note: '2027.1.1부터 100Wh(약 27,000mAh) 초과 금지. 단자는 테이프로 막기. 기내 사용 · 충전 금지', buy: '보조배터리 20000mAh KC인증', done: false },
    { id: 151, cat: 'tech', text: '휴대폰 충전기 · 여분 케이블', note: '충전기에 100-240V 표시가 있는지 확인', buy: '고속충전 케이블 2m', done: false },
    { id: 155, cat: 'tech', text: '휴대폰 케이스', note: '주문 전에 기종 이름이 정확히 맞는지 확인', buy: '하이브리드 퍼펙트핏 휴대폰 케이스', done: false },
    { id: 156, cat: 'tech', text: '휴대폰 크로스 스트랩 (패드형)', note: '끼운 채로 충전이 되는지, 당겨도 안 빠지는지 미리 확인', buy: '휴대폰 크로스 스트랩 패드 길이조절', done: false },
    { id: 157, cat: 'tech', text: '강화유리 필름', note: '케이스만으로는 화면을 다 못 막음. 기종 이름 확인', buy: '휴대폰 강화유리 필름', done: false },
    { id: 152, cat: 'tech', text: '이어폰', done: false },
    { id: 153, cat: 'tech', text: '노트북 또는 태블릿 (필요하면)', done: false },
    { id: 154, cat: 'tech', text: '필기구 · 작은 노트', note: 'PSU 강의 5회', done: false },
    { id: 175, cat: 'tech', text: '필통', done: false },
    { id: 160, cat: 'bag', text: '캐리어 (가능하면 2개)', note: '쇼핑한 짐까지 생각해 2개를 추천한 후기. 무료 위탁 개수부터 확인', buy: '캐리어 28인치', done: false },
    { id: 161, cat: 'bag', text: '작은 크로스백', note: '여권 · 지갑용. 큰 가방만 가져가면 불편하다는 후기', buy: '여행용 크로스백 도난방지', done: false },
    { id: 163, cat: 'bag', text: '여행용 저울', note: '2/3 투어 복귀 직후 출국이라 미리 무게를 맞춰야 함', buy: '여행용 캐리어 저울', done: false },
    { id: 164, cat: 'bag', text: '목베개 · 안대 · 귀마개', note: '비행기, 장거리 버스, 3인실', buy: '여행용 목베개 안대 귀마개 세트', done: false },
    { id: 165, cat: 'bag', text: '의류 압축팩', note: '부피는 줄지만 무게는 그대로', buy: '여행용 의류 압축팩', done: false },
    { id: 170, cat: 'bag', text: 'TSA 캐리어 벨트', note: '위탁할 캐리어에 TSA 잠금장치가 없을 때. 캐리어 번호는 잠그지 말고 벨트를 감기', buy: 'TSA 캐리어 벨트', done: false },
    { id: 168, cat: 'bag', text: '접이식 우산', note: 'LA는 1~2월에 비가 오는 편', done: false },
    { id: 169, cat: 'bag', text: '지퍼백 몇 장', note: '액체가 샐 때, 젖은 옷, 남은 간식용', done: false },
    { id: 167, cat: 'bag', text: '마스크 몇 장', note: '기내 건조 대비', done: false },
    { id: 171, cat: 'bag', text: '텀블러', note: '공항 보안검색 전에 비우고, 통과한 뒤 채우기', done: false },
    { id: 172, cat: 'bag', text: '물티슈 · 휴대용 휴지', buy: '휴대용 물티슈 소형', done: false },
    { id: 173, cat: 'bag', text: '간식', note: '고기 성분이 든 것(육포, 라면 수프 등)은 빼기. 가져간 음식은 세관에 신고', done: false },
    { id: 174, cat: 'bag', text: '접이식 에코백', note: '장 볼 때. 캘리포니아 마트는 봉투가 유료', buy: '접이식 에코백 장바구니', done: false },
    { id: 180, cat: 'bag', text: '동전지갑', done: false }
  ],

  DEFAULT_EMERGENCY: {
    address: '체크인 후 LA 숙소 영문 주소를 입력하세요 (우버/입국신고용)',
    pnr: '항공 예약번호 / e-티켓 번호 메모',
    insurance: '여행자보험 증권번호 / 긴급지원 연락처',
    drKim: '김영호 교수님(김박사님) 연락처 · 개인 사정/연장 여행 문의',
    rep: '학생대표 백윤아(단톡방) · 본교 행정 최유진 선생님'
  },

  WISHLIST_AREAS: ['전체', 'LA 도심', 'LA 근교', '라스베이거스', '샌디에이고', '기타'],
  WISHLIST_CATS: ['액티비티', '카페·맛집', '명소·전시', '자연·뷰', '쇼핑', '교회'],

  DEFAULT_WISHLIST: [
    {
      id: 'wl-gpp',
      name: '그랑프리 플라자 (Grand Prix Plaza · F1 Las Vegas)',
      area: '라스베이거스',
      cat: '액티비티',
      status: 'candidate', // 'candidate' | 'confirmed' | 'visited'
      suggestedDate: '2027-02-01',
      estCost: '$27–$79+',
      hours: '일–목 10:00–22:00 · 금–토 10:00–24:00 (2027.01.08 재개장)',
      note: 'F1 라스베이거스 스트립 서킷 공식 피트 빌딩! 2027년 1월 8일 리뉴얼 재개장이라 2월 방문 시 최신 트랙으로 이용 가능. F1 DRIVE 카팅($37~ · 실제 서킷 일부 주행), F1 X 4D 전시($79~), F1 HUB 시뮬레이터($26.50~) & 공식 굿즈 스토어. 2/1(월) 저녁 체크인 후 자유시간 방문을 추천(화요일 일부 전시 조기 마감 가능, 사전 온라인 예매 권장).',
      mapQuery: 'Grand Prix Plaza 4400 Koval Ln Las Vegas NV 89109',
      url: 'https://www.grandprixplaza.com'
    }
  ],

  BUDGET_CATS: ['식비·카페', '교통·TAP', '티켓·투어', '쇼핑', '기타']
};

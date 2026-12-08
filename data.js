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
      tips: '2/3 투어 복귀 직후 바로 출국하므로 위탁 수하물(23kg × 2) 무게를 미리 맞춰두세요.',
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
    { id: 10, text: '3인 1실 룸메이트 희망자 조율·명단 제출 (단톡방)', done: false }
  ],

  PACK_CATS: [
    { key: 'docs', title: '📄 필수 서류 · 금융' },
    { key: 'clothes', title: '🧥 의류 · 그랜드캐니언 방한' },
    { key: 'dorm', title: '🍜 숙소 · 식비 절약' },
    { key: 'tech', title: '🔋 전자기기 · 기타' }
  ],

  DEFAULT_PACK: [
    { id: 1, cat: 'docs', text: '여권 (유효기간 확인)', done: false },
    { id: 2, cat: 'docs', text: '초청장 종이 출력본', done: false },
    { id: 3, cat: 'docs', text: '귀국 e-티켓 종이 출력본', done: false },
    { id: 4, cat: 'docs', text: '해외결제 카드 (트래블월렛 등) & 소액 현금', done: false },
    { id: 5, cat: 'docs', text: '국제학생증 (ISIC)', done: false },
    { id: 6, cat: 'clothes', text: '겹쳐 입을 얇은 긴팔·가디건·바람막이', done: false },
    { id: 7, cat: 'clothes', text: '경량/두꺼운 패딩 (그랜드캐니언 영하 대비)', done: false },
    { id: 8, cat: 'clothes', text: '장갑·비니 (2/2 그랜드캐니언 필수)', done: false },
    { id: 9, cat: 'clothes', text: '편한 워킹화 (유니버설·하이킹용)', done: false },
    { id: 10, cat: 'clothes', text: '접이식 우산 (1월 LA 월 6일 비)', done: false },
    { id: 11, cat: 'dorm', text: '3인 1실용 멀티탭 & 110V 돼지코 어댑터', done: false },
    { id: 12, cat: 'dorm', text: '밑반찬 / 컵라면 / 김 (식비 절약용)', done: false },
    { id: 13, cat: 'dorm', text: '지퍼백 & 세탁망', done: false },
    { id: 14, cat: 'dorm', text: '개인 텀블러', done: false },
    { id: 19, cat: 'dorm', text: '개인 세면도구 · 추가 수건 · (필요 시 프리볼트 드라이기)', done: false },
    { id: 15, cat: 'tech', text: '보조배터리 (기내 반입 필수)', done: false },
    { id: 16, cat: 'tech', text: '선글라스 & 선크림', done: false },
    { id: 17, cat: 'tech', text: '상비약 (감기약, 소화제, 진통제, 밴드)', done: false },
    { id: 18, cat: 'tech', text: '립밤 & 수분크림 (사막·건조 대비)', done: false }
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

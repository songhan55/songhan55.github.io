// 한글만 쓰려면 ['한글', 'English'] 대신 '한글'만 입력해도 됩니다.
// 각 프로젝트의 id를 유지하면 해당 프로젝트로 이어지는 링크가 계속 작동합니다.
const portfolio = {
  github: 'https://github.com/songhan55/',
  categories: {
    all: ['전체', 'All'],
    design: ['기계 설계', 'CAD'],
    embedded: ['임베디드 · 제어', 'Embedded & Control'],
    vision: ['AI · 비전', 'AI & Vision'],
    web: ['웹 개발', 'Web']
  },
  // project에 기존 카드의 id를 넣으면 같은 수상 내역이 목록과 상세 화면에도 표시됩니다.
  // 아직 카드가 없는 수상작은 title에 작품명을 적습니다.
  competitions: [
    {
      date: '2026.12.18', project: 'mooncare',
      title: ['부산 심야약국 찾기와 다국어 증상 카드', 'Busan Night Pharmacy Finder and Multilingual Symptom Cards'],
      award: ['2026 PNU AI+X VIBETHON 장려상', '2026 PNU AI+X VIBETHON · Encouragement Award']
    },
    {
      date: '2026.12.08', project: 'robotic-ct',
      award: ['부산대학교 제품개발설계 장려상', 'PNU Capstone Design · Encouragement Award'],
      note: ['부산대학교 기계공학부 2026년 2학기 캡스톤디자인 포스터발표 경진대회', 'Fall 2026 Capstone Design Poster Competition, School of Mechanical Engineering, Pusan National University']
    },
    {
      date: '2026.11.24',
      title: ['시스템솔루션공학 융합전공 제안', 'Interdisciplinary Systems Solutions Engineering Major'],
      award: ['부산대학교 융합·연계전공 개발 아이디어 공모전 장려상', 'PNU Interdisciplinary Major Ideas Competition · Encouragement Award']
    },
    {
      date: '2026.11.10', project: 'berthguard',
      title: ['BerthGuard', 'BerthGuard'],
      award: ['2026 동남권 멀티도메인 모빌리티 비즈니스 해커톤 장려상', '2026 Southeast Multi-Domain Mobility Business Hackathon · Encouragement Award'],
      note: ['접안각에 따라 선체에서 부두에 먼저 닿을 지점을 3D 모델로 분석', 'I used 3D hull models to identify likely contact points at different approach angles.']
    },
    {
      date: '2026.09.03', project: 'kinetic',
      award: ['2026 ARTECH 경진대회 대상', '2026 ARTECH Competition · Grand Prize'],
      note: ['부산대학교 PNU V-SPACE 교육센터', 'PNU V-SPACE Education Center']
    },
    {
      date: '2026.08.21', project: 'rain',
      award: ['적층제조융합 설계워크숍 장려상', 'Additive Manufacturing Design Workshop · Encouragement Award'],
      note: ['대한기계학회 사용자중심 융합설계연구회 주최 · 르노코리아 후원', 'Organized by the Korean Society of Mechanical Engineers and sponsored by Renault Korea']
    }
  ],
  projects: [
    {
      id: 'robotic-ct', date: '2026.09 – 12', repo: 'robotic-ct',
      title: ['로보틱 CT 장애물 회피', 'Robotic CT Obstacle Avoidance'],
      fullTitle: ['장애물 인식 및 회피를 고려한 로보틱 CT 스캐닝', 'Robotic CT Scanning with Obstacle Detection and Avoidance'],
      type: ['로봇 제어 · 팀 프로젝트', 'Robotics · Team project'],
      categories: ['embedded', 'vision', 'web'],
      tools: ['MuJoCo', 'RRT-Connect', 'PID'],
      image: 'robotic-ct.jpg',
      video: {
        src: 'robotic-ct.mp4', duration: '1:10',
        chapters: [
          [7.2, ['정상 이동', 'Clear path']],
          [27.4, ['적층 장애물', 'Stacked cubes']],
          [54, ['돌발 장애물', 'New obstacle']]
        ]
      },
      caption: ['왼쪽의 디지털 트윈과 카메라 영상을 오른쪽의 실제 로봇팔 동작과 비교할 수 있습니다. 배속 재생 · 소리 없음', 'Compare the digital twin and camera feeds on the left with two views of the physical arm on the right. Sped up, no audio.'],
      summary: ['로봇팔이 촬영 자세 사이를 이동할 때 경로가 막히면 우회하고, 목표 지점이 막히면 기다립니다.', 'The arm takes a detour if its path is blocked and waits if the target position is occupied.'],
      details: [
        [['촬영 자세를 유지하는 로봇팔', 'Keeping the planned scan poses'], ['팀원들과 SO-101 로봇팔로 CT 촬영 동작을 재현했습니다. 두 카메라로 표식이 붙은 큐브를 추적하고 디지털 트윈에서 팔 전체의 충돌 여부를 검사했습니다. 이동 경로가 막히면 경유점을 바꾸고, 목표 자세를 취할 공간이 없으면 기다리도록 했습니다.', 'Our team used an SO-101 arm to reproduce the movements of a CT scan. Two cameras tracked marked cubes while a digital twin checked the entire arm for collisions. The arm changed waypoints to avoid obstacles and waited when the target pose was obstructed.']],
        [['우회 경로를 고르는 기준', 'Choosing a detour'], ['장애물 아래로 지날 때는 그리퍼와 바닥 사이의 여유가 작아 경로를 찾는 데 시간이 걸렸습니다. 저는 RRT-Connect를 도입해 원래 경로 양쪽에서 우회 후보를 찾고, 이동 거리가 비슷하면 그리퍼가 평균적으로 더 높게 지나가는 경로를 우선하도록 했습니다.', 'Little clearance between the gripper and the work surface made it slow to find a path underneath an obstacle. I introduced RRT-Connect to search both sides of the original path. For routes of similar length, I favored the one with the greater average gripper height.']],
        [['실물 연동과 이동 중 떨림 개선', 'Connecting the arm and reducing vibration'], ['VS Code에서 AI 코딩 도구를 활용해 MuJoCo 디지털 트윈을 구현하고 웹 제어 화면을 실제 로봇팔과 연동했습니다. 로봇팔이 한 자세에서 다음 자세로 이동할 때 떨림이 심했습니다. 같은 동작을 반복하며 서보모터의 PID 게인을 조정해 진동을 줄였습니다. 결과보고서와 발표 자료도 작성했습니다.', 'I used AI coding tools in VS Code to build the MuJoCo digital twin and connected the web controls to the physical arm. The arm shook as it moved between poses. I tuned the servo PID gains over repeated runs to reduce the vibration. I also prepared the report and presentation.']],
        [['실물 시험 결과', 'Physical test results'], ['팀은 정상 이동, 이동 중 경로 차단, 재보정 후 적층 장애물 조건에서 각각 3회씩 시험했습니다. 9회 모두 다섯 관절이 목표 각도의 ±1° 이내에 도달했습니다. 목표 지점에 장애물을 둔 시험 3회에서는 매번 10초 동안 정지 상태를 유지했습니다.', 'We ran three trials each with a clear path, an obstacle introduced during motion, and stacked obstacles after recalibration. All five joints finished within ±1° of their targets in all nine runs. With the target occupied, the arm held still for 10 seconds in all three trials.']]
      ],
      file: 'blob/main/planner.py', fileName: ['경로 계획 코드', 'Path planning code']
    },
    {
      id: 'kinetic', date: '2026.08 – 09', repo: 'kinetic-art-tech',
      title: ['징후를 세는 종', 'The Bell That Counts Signs'],
      type: ['키네틱 데이터 아트 · 팀 프로젝트', 'Kinetic data art · Team project'],
      categories: ['embedded', 'web', 'design'],
      tools: ['ESP32', 'ESP-NOW', 'WebGL'],
      image: 'kinetic-cover.jpg', model: 'kinetic',
      modelName: ['서보 마운트와 힌지', 'Servo mount and hinge'],
      photos: [
        {
          src: 'kinetic-stage.jpg', label: ['작품 전경', 'Installation'],
          alt: ['삼각형 나무판과 바닥에 배치한 검은 구동부에서 긴 막대가 뻗어 있고 끝마다 금색 종이 달려 있습니다.', 'Long rods tipped with gold bells rise from black motor mounts on triangular wooden panels and the gallery floor.'],
          caption: ['2026 ARTECH 전시장에 설치한 〈징후를 세는 종〉', 'The Bell That Counts Signs at ARTECH 2026']
        },
        {
          src: 'kinetic-motion.jpg', label: ['종의 움직임', 'Bells in motion'],
          alt: ['왼쪽 막대는 곧게 서 있고 오른쪽으로 갈수록 금색 종의 궤적이 길게 남아 있습니다.', 'The rods on the left stand upright while the bells to the right leave arcs of light.'],
          caption: ['막대가 차례로 기울면서 종이 공중에 그린 궤적입니다.', 'The bells trace arcs as the rods tilt in sequence.']
        },
        {
          src: 'kinetic-servo.jpg', label: ['서보 마운트', 'Servo mount'],
          alt: ['검은색 마운트에 서보모터가 들어 있고 상단의 회전 부품에 가느다란 막대가 연결되어 있습니다.', 'A slim rod attaches to the pivot above the servo in a black mount.'],
          caption: ['서보모터의 회전을 막대에 전달하는 3D 프린팅 부품입니다.', 'The 3D-printed mount and hinge transfer the servo’s motion to the rod.']
        },
        {
          src: 'kinetic-media.jpg', label: ['미디어 아트', 'Media art'],
          alt: ['금색 종 앞에 놓인 모니터에 푸른 입자들이 모래시계 모양으로 모이고 왼쪽 아래에 데이터가 표시됩니다.', 'In front of the bells, a screen shows blue particles in an hourglass shape and a data readout in the lower left.'],
          caption: ['전시장에서 관람객에게 보여 준 HTML 미디어 아트 화면입니다.', 'The HTML media artwork I created for the exhibition.']
        }
      ],
      summary: ['소셜 미디어의 글과 관람객의 움직임에 따라 막대 끝의 종이 파도처럼 움직입니다.', 'Social media posts and visitors’ movements set rows of bells in motion like a wave.'],
      details: [
        [['움직임으로 읽는 데이터', 'Giving data a physical form'], ['온라인에서 분쟁이 언급되는 빈도를 파동의 세기로 바꿉니다. 관람객이 가까이 다가가면 초음파 센서가 거리를 읽고 파동이 잦아듭니다.', 'The installation maps the frequency of online references to conflict to the intensity of a wave. As a visitor approaches, an ultrasonic sensor measures the distance and the wave settles.']],
        [['전시에서 맡은 일', 'My role in the exhibition'], ['API로 받은 데이터를 모터 움직임과 연동했습니다. 3D 모델 일부를 수정해 출력하고 PCA9685를 이용해 서보모터 회로를 연결했습니다. 전시장에 띄운 미디어 아트도 HTML로 제작했습니다.', 'I linked data from an API to motor movements, modified and printed parts of the 3D model, and wired the servo circuit using a PCA9685. I also created the HTML media artwork shown at the exhibition.']],
        [['여러 모터를 맞추는 방법', 'Keeping the motors in sync'], ['ESP32 한 대가 파동의 기준 시점을 무선으로 공유합니다. 각 수신 보드는 막대 위치에 맞춰 서보모터의 각도를 계산합니다. 웹 대시보드에서 동작과 정지를 제어하고 WebGL 화면에서 파동을 시각화합니다.', 'One ESP32 broadcasts a common wave phase. Each receiver calculates the servo angles for its rods. A web dashboard controls the motion, while a WebGL view renders the wave.']]
      ],
      file: 'tree/main/kinetic_realtime_system/model', fileName: ['설계 파일', 'CAD files']
    },
    {
      id: 'berthguard', date: '2026.11', repo: 'berthguard',
      title: ['BerthGuard · 선박 접안', 'BerthGuard'],
      fullTitle: ['BerthGuard · 선박 접안 시뮬레이션', 'BerthGuard · Ship Berthing Simulation'],
      type: ['해양 모빌리티 · 팀 프로젝트', 'Marine mobility · Team project'],
      categories: ['design', 'web'],
      tools: ['STEP', 'JavaScript', 'Three.js'],
      image: 'berthguard.png',
      video: {
        src: 'berthguard.mp4', duration: '0:13', poster: 'berthguard-frame.jpg',
        width: 1852, height: 812, label: ['예상 접촉점 시뮬레이션', 'Simulation of likely hull contact points'],
        chapters: [
          [0, ['접안각 조정', 'Change angle']],
          [4, ['접촉점 P', 'Point P']],
          [8.2, ['강한 파도', 'Larger waves']]
        ]
      },
      caption: ['접안각과 파도의 높이가 바뀌면 선체의 빨간 표시가 예상 접촉점 P를 따라 움직입니다. 소리 없음', 'As the approach angle and wave height change, the red patch tracks the likely contact point P. No audio.'],
      summary: ['선박이 부두에 접근할 때 어느 부분이 먼저 닿을지 3D 선체 모델로 살펴봤습니다.', 'I used 3D hull models to locate likely points of contact as ships approach a quay.'],
      details: [
        [['선체의 어느 부분이 먼저 닿을까?', 'Which part of the hull could touch first?'], ['저는 3D 선박 모델에서 부두에 먼저 닿을 지점을 찾는 일을 맡았습니다. 부두와 마주 보는 선체 표면을 갑판 가장자리에서 아래로 0.8\u00a0m까지 살펴보고, 부두 쪽으로 가장 튀어나온 점을 예상 접촉점 P로 정했습니다.', 'I used 3D ship models to identify where the hull might first touch the quay. I examined a band of the hull extending 0.8\u00a0m down from the deck edge. Within the span facing the quay, I marked the point projecting farthest toward it as the likely contact point P.']],
        [['접안각에 따라 달라지는 위치', 'How the angle changes the contact point'], ['관공선 모델에서 접안각을 −7.5°에서 +7.5°로 바꾸자 P가 선체 중앙을 기준으로 선수 쪽 5.4 m 지점에서 선미 쪽 17.9 m 지점으로 옮겨갔습니다. 이 위치는 선체의 모양과 자세로 계산한 값입니다.', 'Changing the government vessel’s angle from −7.5° to +7.5° shifted P from 5.4 m forward of midship to 17.9 m aft. These positions come from the shape and orientation of the model.']],
        [['완충재를 어디에 놓을까?', 'Where should the fender go?'], ['선박과 부두 사이에서 충격을 흡수하는 완충재를 방현재라고 합니다. 미르아띠 팀은 선박이 부두에 닿기 전에 무인운반차(AGV)로 방현재를 예상 접촉점에 맞춰 옮기는 시스템을 제안했습니다.', 'Fenders absorb impacts between ships and the quay. Our team, Miratti, proposed using automated guided vehicles to move fenders into position before the ship reaches the quay.']]
      ],
      contactStudy: true,
      file: 'blob/main/src/contact-wave-deck.js', fileName: ['접촉점 계산 코드', 'Contact point code']
    },
    {
      id: 'mooncare', date: '2026.12', repo: 'mooncare',
      title: ['MoonCare · 부산 심야약국', 'MoonCare · Busan'],
      fullTitle: ['MoonCare · 부산 심야약국 찾기와 다국어 증상 카드', 'MoonCare · Night Pharmacies and Multilingual Symptom Cards'],
      type: ['모바일 웹앱 · PNU AI+X VIBETHON', 'Mobile web app · PNU AI+X VIBETHON'],
      categories: ['web'],
      tools: ['Google Apps Script', 'Google Sheets', 'JavaScript'],
      screens: true,
      photos: [
        {
          src: 'mooncare/home.png', label: ['첫 화면', 'Home'],
          alt: ['MoonCare의 언어 선택 메뉴와 심야약국 찾기, 증상 카드 버튼', 'MoonCare home screen with a language menu and two options for finding a pharmacy or choosing symptoms.'],
          caption: ['약국을 찾거나 바로 증상 카드를 열 수 있습니다.', 'Find a pharmacy or go straight to symptom cards.']
        },
        {
          src: 'mooncare/districts.png', label: ['지역 선택', 'Districts'],
          alt: ['구·군 중심까지의 거리와 등록된 약국 수를 함께 보여 주는 목록', 'A list of districts showing the distance to each district center and the number of listed pharmacies.'],
          caption: ['위치 사용을 허용하면 가까운 구·군부터 표시합니다.', 'With location access, the nearest districts appear first.']
        },
        {
          src: 'mooncare/pharmacies.png', label: ['약국 목록', 'Pharmacies'],
          alt: ['해운대구 검색 결과의 약국 두 곳과 지도 보기, 전화하기 버튼', 'Two pharmacy listings for Haeundae-gu with map and call buttons.'],
          caption: ['대회 데이터에서 해운대구를 선택한 예시입니다.', 'Sample results for Haeundae-gu using the competition dataset.']
        },
        {
          src: 'mooncare/symptoms.png', label: ['증상 선택', 'Symptoms'],
          alt: ['영어 증상 카드에서 Headache와 Nausea를 선택한 화면', 'Headache and Nausea selected on the English symptom screen.'],
          caption: ['아이콘과 짧은 표현을 보고 증상을 여러 개 고릅니다.', 'Select one or more symptoms using icons and short labels.']
        },
        {
          src: 'mooncare/pharmacist.png', label: ['약사용 카드', 'Show card'],
          alt: ['머리가 아파요, 속이 메스꺼워요 두 문장 아래에 선택한 영어 표현을 함께 표시한 카드', 'The selected symptoms appear in large Korean text with their English labels underneath.'],
          caption: ['선택한 증상을 한국어 문장과 원래 언어로 함께 보여 줍니다.', 'The pharmacist sees each Korean phrase alongside the original selection.']
        }
      ],
      summary: ['부산의 심야약국을 찾고, 외국어로 고른 증상을 한국어로 약사에게 보여 주는 웹앱입니다.', 'Visitors to Busan can find a night pharmacy and show a pharmacist their symptoms in Korean.'],
      details: [
        [['밤에 약국을 찾는 여행자', 'Finding a pharmacy at night'], ['부산에 온 외국인 여행자가 밤에 약국을 찾고, 한국어를 몰라도 약사에게 증상을 설명할 수 있도록 MoonCare를 기획했습니다. 화면 구성부터 Google Apps Script로 웹앱을 개발하고 구글 시트를 연동하는 일까지 전반을 맡았습니다.', 'I planned MoonCare for visitors to Busan who need to find a pharmacy at night and explain their symptoms in Korean. I designed the screens, built the web app in Google Apps Script and connected it to Google Sheets.']],
        [['주소는 있지만 좌표가 없을 때', 'Working with addresses but no coordinates'], ['대회에서 받은 공공심야약국 19곳의 목록에는 주소와 전화번호가 있었지만 약국별 좌표는 없었습니다. 그래서 현재 위치에서 각 구·군 중심까지의 직선거리로 지역을 정렬했습니다. 원하는 지역을 고르면 약국 주소를 지도에서 찾거나 전화로 영업 여부를 확인할 수 있습니다.', 'The competition dataset listed 19 public night pharmacies with street addresses and phone numbers but no coordinates. I sorted districts by straight-line distance to their centers. Users can look up each address on a map or call to check opening hours.']],
        [['약사에게 건네는 화면', 'A screen to show the pharmacist'], ['한국어, 영어, 일본어, 중국어 간체로 증상 카드 12개를 만들었습니다. 영어로 Headache와 Nausea를 고르면 ‘머리가 아파요’와 ‘속이 메스꺼워요’가 크게 표시됩니다. 같은 증상은 언어가 달라도 하나의 ID로 관리해 언어를 바꿔도 선택이 유지됩니다.', 'I created 12 symptom cards in Korean, English, Japanese and Simplified Chinese. Choosing Headache and Nausea displays the corresponding Korean sentences in large type. Each symptom has one ID across all four languages, so switching languages preserves the selection.']]
      ],
      file: 'tree/main/src', fileName: ['웹앱 소스', 'Web app source']
    },
    {
      id: 'rain', date: '2026.08 – 09', repo: 'rain_monitoring',
      title: ['포트홀 CCTV 대시보드', 'CCTV Pothole Dashboard'],
      type: ['컴퓨터 비전 · 웹 개발', 'Computer vision · Web development'],
      categories: ['vision', 'web'], tools: ['Python', 'OpenCV', 'YOLO', 'Flask'],
      summary: ['강수량과 도로 CCTV 영상을 함께 보며 물 고임과 포트홀 징후를 찾습니다.', 'A dashboard for reviewing rainfall and CCTV footage for signs of standing water and potholes.'],
      details: [
        [['비가 오는 구간 찾기', 'Finding rainy stretches of road'], ['도로를 따라 설치된 CCTV를 지역과 노선별로 찾고, 선택한 지점의 좌표를 기상청 관측 정보와 연결합니다. 비가 오는 지점만 골라 영상을 볼 수도 있습니다.', 'The viewer groups road cameras by region and route. Each location is paired with Korea Meteorological Administration data, so the view can be filtered to cameras in rainy areas.']],
        [['영상에서 위험 후보 추리기', 'Flagging areas for review'], ['노면의 명암을 보정한 뒤 YOLO로 포트홀 후보를 찾고, OpenCV로 빛이 반사되는 물 고임 영역을 표시합니다. 여러 프레임에서 이어지는 후보를 추적하고 기록을 남기는 실험용 대시보드입니다.', 'The prototype adjusts local contrast, uses YOLO to identify potential potholes and marks reflective patches with OpenCV. It tracks candidates across frames and logs events for review.']]
      ],
      file: 'blob/main/dashboard_app.py', fileName: ['분석 코드', 'Analysis code']
    },
    {
      id: 'display', date: '2026.07', repo: 'esp32',
      title: ['ESP32 원형 카메라 뷰어', 'ESP32 Camera Viewer'],
      type: ['임베디드 · 영상 처리', 'Embedded systems · Imaging'],
      categories: ['embedded', 'vision'], tools: ['ESP32-S3', 'C++', 'GC9A01'],
      summary: ['카메라로 촬영한 영상을 240 × 240 원형 디스플레이에 바로 표시합니다.', 'Firmware that displays camera frames directly on a 240 × 240 round screen.'],
      details: [
        [['작은 화면에 영상 띄우기', 'Video on a round display'], ['XIAO ESP32-S3 Sense에서 카메라와 원형 디스플레이를 함께 구동합니다. 카메라로 촬영한 정사각형 JPEG 프레임을 디코딩한 뒤 화면으로 전송합니다.', 'The XIAO ESP32-S3 Sense drives a camera and a circular display. The firmware decodes square JPEG frames and writes them to the screen.']],
        [['색상과 좌우 방향 조정', 'Correcting color and orientation'], ['RGB565 색상 데이터의 바이트 순서를 화면에 맞게 조정했습니다. 카메라 센서에서 좌우 반전 설정도 변경해 화면에서 보이는 방향을 맞췄습니다.', 'Adjusting the RGB565 byte order fixed the colors on the screen. The camera sensor’s mirror setting controls the orientation of the image.']]
      ],
      file: 'blob/main/CamRoundDisplay/CamRoundDisplay.ino', fileName: ['펌웨어', 'Firmware']
    },
    {
      id: 'trip', date: '2026.08', repo: 'osaka-reels-curator',
      title: ['오사카 여행 릴스 지도', 'Osaka Reels Map'],
      type: ['웹 개발', 'Web development'],
      categories: ['web'], tools: ['React', 'JavaScript', 'Supabase'],
      summary: ['친구들과 공유한 여행 영상을 장소별로 모으고 지도에서 찾아보는 웹 앱입니다.', 'A shared travel map that organizes short videos by place for a group of friends.'],
      details: [
        [['저장한 영상을 다시 찾으려면', 'Finding saved videos again'], ['여행 전에 주고받은 짧은 영상이 대화방에 묻히기 쉽습니다. 여행별로 그룹을 만들고, 영상 속 장소를 음식점과 관광지 같은 분류로 나눠 지도에 모았습니다.', 'Short videos can get lost in a group chat. Each trip has its own collection, with places organized into categories such as restaurants and attractions on a map.']],
        [['링크에서 여행 지도로', 'From a link to a map'], ['React로 목록과 지도 화면을 만들고 복사한 링크를 감지하는 기능을 붙였습니다. Supabase를 연결하면 같은 그룹의 변경 사항을 다른 기기에서도 받아 볼 수 있습니다.', 'The React interface combines a list and map with a prompt for copied links. A Supabase integration lets group members receive updates across devices.']]
      ],
      file: 'blob/main/src/components/InteractiveMap.jsx', fileName: ['지도 코드', 'Map code']
    }
  ],
  activities: [
    { date: '2026.08.16', project: 'trip', title: ['여행 지도에 복사한 릴스 링크 감지 기능 추가', 'Added copied-link detection to the travel map'] },
    { date: '2026.07.30', project: 'display', title: ['원형 디스플레이 카메라의 화질과 대비 조정', 'Tuned image quality and contrast for the round display'] }
  ],
  // 분야는 포트폴리오용 분류이고 kind는 수강표의 교과구분입니다.
  courseKinds: {
    all: ['전체', 'All'],
    required: ['전공필수', 'Required'],
    elective: ['전공선택', 'Electives'],
    foundation: ['전공기초', 'Foundations']
  },
  coursework: [
    {
      title: ['설계·모델링', 'Design and modeling'],
      courses: [
        {
          name: ['공학설계실습', 'Engineering Design Practice'], kind: 'required',
          note: ['ANSYS 해석, Creo Parametric 응용', 'Analysis in ANSYS and modeling in Creo Parametric']
        },
        {
          name: ['공학설계실습응용', 'Applied Engineering Design Practice'], kind: 'elective',
          note: ['ANSYS 비선형 구조 해석, 유동 해석', 'Nonlinear structural and flow analysis in ANSYS']
        },
        {
          name: ['제품개발설계(Capstone 1)', 'Product Development and Design (Capstone 1)'], kind: 'required',
          note: ['로보틱 CT 장애물 회피', 'Robotic CT Obstacle Avoidance'], project: 'robotic-ct'
        },
        { name: ['창의적공학설계', 'Creative Engineering Design'], kind: 'required' },
        { name: ['전산제도및형상모델링', 'Computer-Aided Drafting and Geometric Modeling'], kind: 'required' },
        { name: ['기계요소설계', 'Machine Element Design'], kind: 'required' }
      ]
    },
    {
      title: ['제어·전자·실험', 'Control, electronics and labs'],
      courses: [
        { name: ['시스템모델링및제어', 'System Modeling and Control'], kind: 'required' },
        { name: ['제어시스템', 'Control Systems'], kind: 'elective' },
        { name: ['전기전자공학개론', 'Introduction to Electrical and Electronic Engineering'], kind: 'required' },
        { name: ['기계공학실험(I)', 'Mechanical Engineering Lab I'], kind: 'required' },
        { name: ['기계공학실험(II)', 'Mechanical Engineering Lab II'], kind: 'required' }
      ]
    },
    {
      title: ['역학·재료·가공', 'Mechanics, materials and manufacturing'],
      courses: [
        { name: ['정역학', 'Statics'], kind: 'foundation' },
        { name: ['동역학', 'Dynamics'], kind: 'required' },
        { name: ['고체역학', 'Solid Mechanics'], kind: 'required' },
        { name: ['응용고체역학', 'Applied Solid Mechanics'], kind: 'elective' },
        { name: ['재료공학', 'Materials Engineering'], kind: 'elective' },
        { name: ['기계공작법', 'Manufacturing Processes'], kind: 'required' },
        { name: ['기계가공시스템', 'Machining Systems'], kind: 'elective' }
      ]
    },
    {
      title: ['열·유체·에너지', 'Thermal and fluid sciences'],
      courses: [
        { name: ['열역학', 'Thermodynamics'], kind: 'required' },
        { name: ['응용열역학', 'Applied Thermodynamics'], kind: 'elective' },
        { name: ['차세대파워트레인공학', 'Next-Generation Powertrain Engineering'], kind: 'elective' },
        { name: ['유체역학', 'Fluid Mechanics'], kind: 'required' },
        { name: ['응용유체역학', 'Applied Fluid Mechanics'], kind: 'elective' },
        { name: ['방사선공학개론', 'Introduction to Radiation Engineering'], kind: 'elective' }
      ]
    },
    {
      title: ['공학 기초·수학', 'Engineering fundamentals and mathematics'],
      courses: [
        { name: ['기계공학개론', 'Introduction to Mechanical Engineering'], kind: 'foundation' },
        { name: ['공학미적분학', 'Engineering Calculus'], kind: 'foundation' },
        { name: ['공학선형대수학', 'Linear Algebra for Engineers'], kind: 'required' },
        { name: ['공학미분방정식', 'Differential Equations for Engineers'], kind: 'required' },
        { name: ['벡터해석및복소함수', 'Vector Analysis and Complex Functions'], kind: 'foundation' },
        { name: ['수치해석', 'Numerical Analysis'], kind: 'elective' }
      ]
    },
    {
      title: ['기초과학', 'Basic sciences'],
      courses: [
        { name: ['일반물리학(I)', 'General Physics I'], kind: 'foundation' },
        { name: ['일반물리학(II)', 'General Physics II'], kind: 'foundation' },
        { name: ['일반화학', 'General Chemistry'], kind: 'foundation' },
        { name: ['일반물리학실험(I)', 'General Physics Lab I'], kind: 'foundation' },
        { name: ['일반물리학실험(II)', 'General Physics Lab II'], kind: 'foundation' },
        { name: ['생명과학', 'Life Science'], kind: 'foundation' }
      ]
    }
  ]
};

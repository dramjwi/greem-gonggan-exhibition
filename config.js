/*
 * 전시 설정 파일
 * ------------------------------------------------------------
 * 매주 전시를 바꿀 때는 이 파일만 고치면 됩니다.
 * - artworks 배열에 작품을 5~7개(또는 원하는 개수) 넣으면
 *   전시장 길이와 작품 배치가 자동으로 맞춰집니다.
 * - 마지막 작품은 안쪽 정면 벽에 크게 걸립니다.
 * - image 에 파일 경로(예: "images/work01.jpg")를 넣으면 실제 작품 이미지가 쓰입니다.
 *   image 가 비어 있으면 샘플 그림이 자동으로 그려집니다.
 * - width / height 는 전시장에 걸리는 크기(미터)입니다.
 *   image 를 넣고 height 를 비워 두면 이미지 비율에 맞춰 높이가 정해집니다.
 */
window.GALLERY_CONFIG = {
  // 입장 화면
  logo: "그림공간",            // 로고 글자
  logoImage: "",               // 로고 이미지 경로(있으면 글자 대신 사용)
  showIntro: true,             // false 면 입장 화면 없이 바로 전시장
  introMusic: "intro.m4a",
  exhibition: {
    label: "THE 2ND ART EXHIBITION",
    title: "나의 놀이동산은 _____다.",
    subtitle: "Welcome to My World",
    period: "26.12.21 – 27.02.26",
    descriptionMobileBreaks: [
      "우리의 마음을 설레게 하는 것이 모여",
      "아이들의 취향과 설렘을 담아"
    ],
    descriptionEmphasis: "지금 내 마음속 1등은 바로 이것!",
    description:
      "이번 전시는 ‘나만의 취향’을 소개하는 시간입니다.\n" +
      "우리의 마음을 설레게 하는 것이 모여 나만의 놀이동산이 됩니다.\n" +
      "지금 내 마음속 1등은 바로 이것!\n" +
      "아이들의 취향과 설렘을 담아 세상에 하나뿐인 놀이동산을 펼쳐 보아요.\n" +
      "이번 전시를 준비하는 시간이 나를 더 알아가고,\n" +
      "나의 취향을 깊이 들여다보는 시간이 되었기를 바랍니다."
  },

  // 공간 색 (B안: 중명도 어두운 색 벽 + 중명도 회색 바닥 + 스팟 조명)
  theme: {
    wall: "#394861",      // 벽 (네이비)
    floor: "#686868",     // 바닥 기본색 (중명도 회색)
    ceiling: "#2a2d30",   // 천장
    spotIntensity: 1.0,   // 작품 조명 세기 배율
    ambient: 1.0          // 전체 밝기 배율
  },

  // 작품 목록 (순서대로 입구 → 안쪽, 왼쪽/오른쪽 번갈아 배치)
  artworks: [
    {
      title: "연필 초상",
      medium: "종이에 연필",
      width: 1.0,
      image: "sketch-a4-portrait.png",
      frame: "black",
      description: "커다란 인형을 안고 있는 인물을 연필로 그린 작품입니다."
    },
    {
      title: "기억의 정원",
      artist: "박서진",
      year: "2023",
      medium: "캔버스에 아크릴",
      size: "100.0 × 80.3 cm",
      width: 1.0, height: 1.25,
      image: "",
      sample: { style: "abstract", seed: 27, palette: ["#2f4a2a", "#c86b3c", "#e6c35c", "#7a3b2e", "#a8b58a"] },
      frame: "white",
      description:
        "어린 시절 할머니 집 마당에 피어 있던 꽃과 잎을 기억에 의지해 다시 그렸습니다. 형태는 흐려졌지만 색은 또렷이 남아 있습니다."
    },
    {
      title: "푸른 방",
      artist: "이도윤",
      year: "2025",
      medium: "린넨에 유채",
      size: "72.7 × 60.6 cm",
      width: 0.85, height: 1.05,
      image: "",
      sample: { style: "geometric", seed: 5, palette: ["#1d2f4f", "#3f6fa0", "#c9d6df", "#8a2f2f", "#e3c770"] },
      frame: "wood",
      description:
        "작은 방의 창과 벽, 그 위에 드리운 그림자를 색면으로 단순하게 나누었습니다. 비어 있는 공간이 주는 편안함에 대한 작업입니다."
    },
    {
      title: "오후의 해바라기",
      artist: "최윤아",
      year: "2022",
      medium: "캔버스에 유채",
      size: "90.9 × 72.7 cm",
      width: 1.0, height: 1.2,
      image: "",
      sample: { style: "abstract", seed: 83, palette: ["#e2b33c", "#6b4a1f", "#2f5d50", "#d87a2c", "#f1e2b8"] },
      frame: "gold",
      description:
        "늦은 오후의 햇빛을 머금은 해바라기를 두꺼운 붓질로 쌓아 올렸습니다. 시들어 가는 꽃잎에서도 여전히 남아 있는 생의 열기를 담고자 했습니다."
    },
    {
      title: "밤의 항구",
      artist: "정민호",
      year: "2024",
      medium: "한지에 채색",
      size: "130.0 × 89.4 cm",
      width: 1.4, height: 0.95,
      image: "",
      sample: { style: "landscape", seed: 42, palette: ["#0f1b2d", "#f0c060", "#3a5a78", "#1a1a22", "#b8c4cc"] },
      frame: "black",
      description:
        "불빛이 하나둘 켜지는 항구의 밤 풍경입니다. 물 위에 흔들리는 빛의 반사를 한지의 번짐으로 표현했습니다."
    },
    {
      title: "숲의 숨",
      artist: "한지우",
      year: "2025",
      medium: "캔버스에 유채",
      size: "162.2 × 130.3 cm",
      width: 1.5, height: 1.85,
      image: "",
      sample: { style: "abstract", seed: 101, palette: ["#2c4a2e", "#7ea35a", "#c45a3b", "#e8d27a", "#3d2b22"] },
      frame: "white",
      description:
        "빽빽한 숲속에서 들리는 바람과 잎의 소리를 색과 결로 옮겼습니다. 이번 전시의 마지막 작품으로, 관람을 마무리하며 잠시 숨을 고르는 자리입니다."
    }
  ]
};

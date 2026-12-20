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
  logoImage: "grim-gonggan-wordmark.png",               // 로고 이미지 경로(있으면 글자 대신 사용)
  showIntro: true,             // false 면 입장 화면 없이 바로 전시장
  introMusic: "intro.m4a",
  galleryMusic: "gallery-soft-v2.m4a",
  exhibition: {
    label: "THE 2ND ART EXHIBITION",
    title: "나의 놀이동산은 _____다.",
    subtitle: "Welcome to My World",
    period: "26.12.21 – 27.02.26",
    descriptionMobileBreaks: [
      "우리의 마음을 설레게 하는 것이 모여",
      "아이들의 취향과 설렘을 담아"
    ],
    wallDescription:
      "우리가 좋아하는 것들로 가득 채운 세상, 지금부터 펼쳐집니다.\n" +
      "전시 기간 동안 매주 새로운 작품을 만나보실 수 있습니다.",
    wallDescriptionEmphasis: "이번 주는 어떤 작품이 기다리고 있을까요?",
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

  // 제목 벽 오른쪽에서 안쪽 벽을 돌아 제목 벽 왼쪽까지 관람 순서대로 배치
  artworkOrder: "around-room",
  artworks: [
    {
      title: "나의 놀이동산은 _____다.",
      width: 1.9, height: 2.375,
      image: "amusement-park-pair-1.jpg",
      zoomable: true,
      frame: "black"
    },
    {
      title: "나의 놀이동산은 _____다.",
      width: 1.9, height: 2.375,
      image: "amusement-park-pair-3.jpg",
      zoomable: true,
      frame: "wood"
    },
    {
      title: "나의 놀이동산은 _____다.",
      width: 1.9, height: 2.375,
      image: "amusement-park-pair-5.jpg",
      zoomable: true,
      frame: "black"
    },
    {
      title: "우리들의 놀이동산",
      artist: "유치부 공동 작품",
      year: "2026",
      medium: "Mixed media on paper",
      size: "110 × 80 cm",
      width: 4.5, height: 4.5 * 80 / 110,
      backWall: true,
      centerOnWall: true,
      wideLighting: true,
      image: "our-amusement-park-tiff.png",
      zoomable: true,
      // 왼쪽 위에서 아래로 네 장, 오른쪽 위에서 아래로 네 장
      detailImages: [
        "amusement-park-6565.jpg?v=2",
        "amusement-park-6566.jpg?v=2",
        "amusement-park-6563.jpg",
        "amusement-park-6564.jpg",
        "amusement-park-6568.jpg?v=2",
        "amusement-park-6573.jpg?v=2",
        "amusement-park-6569.jpg",
        "amusement-park-6572.jpg",
      ],
      blankUntilImage: true,
      frame: "white",
      description:
        "아이디어가 돋보이는 유치부 단체 작품입니다.\n" +
        "놀이동산 곳곳에 도둑이 숨어 있어요. 함께 숨은 그림 찾기를 해 볼까요?\n" +
        "손에 땀을 쥐게 하는 롤러코스터에는 친구들이 많이 탔네요. 회전목마를 타기 위해 기다리는 사람들도 보이고, 급하게 화장실로 향하는 사람도 있어요! " +
        "수채화 길에는 물이 흐르고, 츄러스, 탕후루, 소시지 가게에서는 맛있는 간식도 팔고 있답니다.\n" +
        "아이들의 시선으로 바라본 놀이동산은 우리를 미소 짓게 하네요."
    },
    {
      title: "나의 놀이동산은 _____다.",
      width: 1.9, height: 2.375,
      matPadding: 0.025,
      image: "amusement-park-pair-7.jpg?v=2",
      zoomable: true,
      frame: "black"
    },
    {
      title: "나의 놀이동산은 _____다.",
      width: 1.9, height: 2.375,
      image: "amusement-park-pair-4.jpg",
      zoomable: true,
      frame: "gold"
    },
    {
      title: "나의 놀이동산은 _____다.",
      width: 1.9, height: 2.375,
      image: "amusement-park-pair-2.jpg",
      zoomable: true,
      frame: "white"
    }
  ]
};

/* 새 작품 설정집 내용. 이 폴더를 worlds/작품-영문이름/ 으로 복사한 뒤 고치세요.
   이 저장소는 누구나 볼 수 있습니다. 공개해도 되는 설정만 적으세요. */
window.WORLD = {
  title: "작품 이름",
  playUrl: "",               // 크랙 작품 주소
  showPlaceholders: true,    // 이미지가 다 준비되면 false
  footer: "이 작품의 인물, 단체, 지명은 모두 허구입니다.",

  hero: { image: "hero", lead: ["첫 번째 줄.", "두 번째 줄."], sub: "작품을 설명하는 한두 문장." },

  sections: [                // 순서와 표시 여부. 필요 없는 구역은 show: false
    { id: "about", menu: "작품 소개", show: true },
    { id: "characters", menu: "인물", show: true },
    { id: "relations", menu: "관계도", show: true },
    { id: "you", menu: "당신", show: true },
    { id: "places", menu: "장소", show: true },
    { id: "guide", menu: "플레이 가이드", show: true }
  ],

  about: { title: "작품 소개 제목", text: ["첫 문단.", "둘째 문단."] },

  // 인물에 board: "파일이름.webp"를 적으면 프로필 아래에 디자인보드가 나옵니다.
  characters: {
    title: "등장인물",
    layout: "cards",         // "spines"(책등) 또는 "cards"(카드)
    hint: "인물을 누르면 프로필이 펼쳐집니다.",
    list: [
      { id: "person-a", name: "인물 A", role: "직업이나 신분", tag: "짧은 분류", image: "person-a", color: "#5b3f8c", textColor: "#ffffff",
        tie: "당신과의 관계 한 줄.", quote: { text: "“대표 대사.”" }, text: ["겉모습과 성격.", "공개해도 되는 과거."],
        facts: [["나이", "00세"], ["외형", "머리색, 눈동자, 복장"]] },
      { id: "person-b", name: "인물 B", role: "직업이나 신분", tag: "짧은 분류", image: "person-b", color: "#2f6070", textColor: "#ffffff",
        tie: "당신과의 관계 한 줄.", quote: { text: "“Foreign line.”", lang: "en", translation: "외국어 대사의 번역." }, text: ["겉모습과 성격."],
        facts: [["나이", "00세"]] },
      { id: "person-c", name: "인물 C", role: "직업이나 신분", tag: "짧은 분류", image: "person-c", color: "#8a4a3c", textColor: "#ffffff",
        apart: true,         // 다른 인물과 구분하고 싶을 때만 적습니다.
        tie: "당신과의 관계 한 줄.", quote: { text: "“대표 대사.”" }, text: ["겉모습과 성격."], facts: [["나이", "00세"]] }
    ]
  },

  relations: {
    title: "관계도", intro: "이름을 누르면 그 사람의 관계만 볼 수 있습니다.", center: "당신", overviewTitle: "당신과의 관계",
    pairs: [{ a: "person-a", b: "person-b", text: "두 사람의 관계" }, { a: "person-a", b: "person-c", text: "두 사람의 관계" }]
  },

  you: { title: "당신의 역할", columns: [{ title: "정해진 설정", items: ["항목"] }, { title: "자유롭게 정하는 것", items: ["항목"] }] },

  /* 지도로 보여주려면 places 안에 아래 내용을 넣으세요. 없으면 장소가 목록으로 나옵니다.
     map: { note: "안내 문구", views: [{ name: "지도 이름", image: "map.svg", alt: "지도 설명", start: "처음 보일 장소 이름",
       pins: [{ place: "장소 A", x: 30, y: 40 }, { label: "다른 지도로 가기", view: 1, x: 60, y: 20 }] }] }
     x, y는 지도 왼쪽 위에서부터의 위치(%)이고, 이름표는 그 위에 놓입니다. 아래에 두려면 below: true를 넣으세요. */
  places: { title: "세계와 장소", intro: "세계관 소개 한두 문장.", list: [{ name: "장소 A", image: "place-a", text: "장소 설명." }, { name: "장소 B", image: "place-b", text: "장소 설명." }, { name: "장소 C", image: "place-c", text: "장소 설명." }] },

  guide: { title: "플레이 가이드", blocks: [{ title: "시작 장면", text: ["어디에서 무엇으로 시작하는지."] }, { title: "단계 안내", wide: true, text: ["단계가 있는 작품에서만 씁니다. 필요 없으면 이 줄을 지우세요."], stagesNote: "안내 문구.",
      stages: [{ name: "1단계", quote: "“대사가 있을 때만.”", rows: [["어떤 시기", "설명."], ["인물의 모습", "설명."]] }, { name: "2단계", spoiler: true, quote: "“눌러야 보이는 대사.”", rows: [["어떤 시기", "설명."]] }] }, { title: "단축어", commands: [["/명령어", "설명"]] }] }
};

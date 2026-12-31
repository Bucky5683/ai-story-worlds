/* 첫 화면에 보이는 작품 목록.
   status: "open"      설정집을 볼 수 있음
           "preparing" 설정집을 만드는 중 (작품 출시 여부와는 상관없습니다)
           "hidden"    목록에서 숨김 */
window.WORLDS = [
  { title: "악역들의 스승", genre: "현대 스릴러", line: "세상에서 가장 위험한 인물들이 당신을 선생님이라 부른다.", path: "worlds/villains-mentor/", status: "open", color: "#c6a260" },
  { title: "멸망 이후의 세계", genre: "좀비 아포칼립스", line: "방벽 밖에는 죽음이, 방벽 안에는 삶이 있다.", path: "worlds/after-the-end/", status: "open", color: "#7f8f6a" },
  { title: "나에게만 거짓말하지 않는 폭군", genre: "로맨스 판타지", line: "모두를 속이는 폭군이 내게만 거짓말하지 않는다.", path: "worlds/tyrant/", status: "open", color: "#a8485a" },
  { title: "월식루의 객", genre: "조선풍 스릴러 로맨스", line: "이름을 먹는 요괴, 기억하는 건 오직 나뿐.", path: "worlds/wolsikru/", status: "open", color: "#b5303a" }
];

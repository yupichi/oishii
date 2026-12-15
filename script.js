
// ============================================
// 福岡の美味しい店マップ
// カテゴリー絞り込み・日本語／韓国語対応
// ============================================

// ----- お店データ -----

const shops = [
  {
    emoji: "🍤",
    lat: 33.5863, lng: 130.3953,
    category: "washoku",
    name: { ja: "天ぷらひらお 大名店", ko: "텐푸라 히라오 다이묘점" },
    genre: { ja: "天ぷら", ko: "튀김(텐푸라)" },
    area: { ja: "天神・大名", ko: "텐진·다이묘" },
    desc: {
      ja: "揚げたての天ぷらが次々に出てくる福岡の名店。いかの塩辛も食べ放題で大人気！",
      ko: "갓 튀긴 튀김이 차례로 나오는 후쿠오카 명물 맛집. 오징어 젓갈도 무한리필로 인기 만점!"
    }
  },
  {
    emoji: "🥩",
    lat: 33.5878, lng: 130.3970,
    category: "meat",
    name: { ja: "牛かつもと村 天神西通り店", ko: "규카츠 모토무라 텐진 니시도리점" },
    genre: { ja: "牛カツ", ko: "규카츠(소고기 커틀릿)" },
    area: { ja: "天神・大名", ko: "텐진·다이묘" },
    desc: {
      ja: "レアな牛カツを自分の石板で焼いて食べるスタイル。韓国人観光客にも大人気！",
      ko: "레어한 규카츠를 개인 석판에 구워 먹는 스타일. 한국인 관광객에게도 인기 최고!"
    }
  },
  {
    emoji: "🍗",
    lat: 33.588438, lng: 130.396166,
    category: "izakaya",
    name: { ja: "酔っ手羽 天神大名店", ko: "욧테바 텐진 다이묘점" },
    genre: { ja: "手羽先・居酒屋", ko: "닭날개·이자카야" },
    area: { ja: "天神・大名", ko: "텐진·다이묘" },
    desc: {
      ja: "伝説の手羽先が名物の居酒屋。安くて賑やか、夜遅くまで開いてるよ。",
      ko: "전설의 닭날개가 명물인 이자카야. 저렴하고 활기차며 늦게까지 영업해요."
    }
  },
  {
    emoji: "🍜",
    lat: 33.5912, lng: 130.3987,
    category: "noodles",
    name: { ja: "博多らーめんShinShin 天神本店", ko: "하카타 라멘 ShinShin 텐진 본점" },
    genre: { ja: "ラーメン", ko: "라멘" },
    area: { ja: "天神", ko: "텐진" },
    desc: {
      ja: "あっさり系の博多とんこつラーメン。細麺で食べやすく、行列ができる人気店。",
      ko: "담백한 하카타 돈코츠 라멘. 얇은 면이라 먹기 편하고 줄 서는 인기 맛집."
    }
  },
  {
    emoji: "🍜",
    lat: 33.5936, lng: 130.4053,
    category: "noodles",
    name: { ja: "一蘭 本社総本店", ko: "이치란 본사 총본점" },
    genre: { ja: "ラーメン", ko: "라멘" },
    area: { ja: "中洲", ko: "나카스" },
    desc: {
      ja: "味集中カウンターで有名な一蘭の本店。自分好みに味をカスタムできるよ。",
      ko: "맛 집중 카운터로 유명한 이치란 본점. 취향대로 맛을 커스터마이징할 수 있어요."
    }
  },
  {
    emoji: "🥓",
    lat: 33.589714, lng: 130.406095,
    category: "meat",
    name: { ja: "焼肉すどう 春吉", ko: "야키니쿠 스도우 하루요시" },
    genre: { ja: "焼肉", ko: "야키니쿠(고기 구이)" },
    area: { ja: "春吉", ko: "하루요시" },
    desc: {
      ja: "お肉のプロが焼いてくれる高級焼肉。特別な日に行きたい福岡屈指の名店。",
      ko: "고기 전문가가 구워주는 고급 야키니쿠. 특별한 날 가고 싶은 후쿠오카 최고의 맛집."
    }
  },
  {
    emoji: "🍲",
    lat: 33.5897, lng: 130.4207,
    category: "local",
    name: { ja: "もつ鍋おおやま 博多デイトス店", ko: "모츠나베 오오야마 하카타 데이토스점" },
    genre: { ja: "もつ鍋", ko: "모츠나베(곱창전골)" },
    area: { ja: "博多駅", ko: "하카타역" },
    desc: {
      ja: "博多名物もつ鍋の人気店。ぷりぷりのもつと味噌スープが絶品！",
      ko: "하카타 명물 모츠나베 인기 맛집. 탱글한 곱창과 된장 국물이 일품!"
    }
  },
  {
    emoji: "🐔",
    lat: 33.5930, lng: 130.4045,
    category: "local",
    name: { ja: "博多華味鳥 中洲本店", ko: "하카타 하나미도리 나카스 본점" },
    genre: { ja: "水炊き", ko: "미즈타키(닭 백숙 전골)" },
    area: { ja: "中洲", ko: "나카스" },
    desc: {
      ja: "博多名物の水炊き。濃厚な鶏スープと柔らかい鶏肉が楽しめるよ。",
      ko: "하카타 명물 미즈타키. 진한 닭 육수와 부드러운 닭고기를 즐길 수 있어요."
    }
  },
  {
    emoji: "🏮",
    lat: 33.5918, lng: 130.4058,
    category: "izakaya",
    name: { ja: "中洲屋台街", ko: "나카스 포장마차 거리" },
    genre: { ja: "屋台", ko: "포장마차" },
    area: { ja: "中洲", ko: "나카스" },
    desc: {
      ja: "川沿いに屋台が並ぶ福岡の夜の名物。ラーメンや焼き鳥を外で食べる体験を！",
      ko: "강변에 포장마차가 늘어선 후쿠오카 밤의 명물. 야외에서 라멘과 꼬치를 먹는 경험을!"
    }
  },
  {
    emoji: "🎁",
    lat: 33.5925, lng: 130.4025,
    category: "souvenir",
    name: { ja: "ふくや 中洲本店", ko: "후쿠야 나카스 본점" },
    genre: { ja: "明太子・お土産", ko: "명란젓·기념품" },
    area: { ja: "中洲", ko: "나카스" },
    desc: {
      ja: "辛子明太子の元祖のお店。お土産にぴったりで、試食もできるよ。",
      ko: "매운 명란젓의 원조 가게. 기념품으로 딱 좋고 시식도 가능해요."
    }
  }
];

// ----- カテゴリーデータ -----

const categories = [
  { id: "all", emoji: "✨", ja: "すべて", ko: "전체" },
  { id: "washoku", emoji: "🍤", ja: "和食・定食", ko: "일식·정식" },
  { id: "noodles", emoji: "🍜", ja: "麺類", ko: "면류" },
  { id: "meat", emoji: "🥩", ja: "肉料理", ko: "고기 요리" },
  { id: "local", emoji: "🍲", ja: "福岡名物", ko: "후쿠오카 명물" },
  { id: "izakaya", emoji: "🍶", ja: "居酒屋・屋台", ko: "이자카야·포장마차" },
  { id: "souvenir", emoji: "🎁", ja: "お土産", ko: "기념품" }
];

// ----- 画面表示テキスト -----

const uiText = {
  ja: {
    title: "福岡の美味しい店マップ",
    subtitle: "天神・博多・中洲のおすすめグルメを地図で紹介！",
    hint: "ピンをタップするとお店の情報が出るよ 👆",
    footer: "福岡グルメを楽しんでね！ 맛있게 드세요!",
    mapLink: "📍 地図で見る",
    categoryTitle: "カテゴリーから探す",
    resultCount: count => `${count}件のお店が見つかりました`,
    noShops: "このカテゴリーのお店はまだありません。"
  },

  ko: {
    title: "후쿠오카 맛집 지도",
    subtitle: "텐진·하카타·나카스의 추천 맛집을 지도로 소개!",
    hint: "핀을 눌러보세요 👆",
    footer: "맛있게 드세요! 福岡グルメを楽しんでね!",
    mapLink: "📍 지도에서 보기",
    categoryTitle: "카테고리별로 찾기",
    resultCount: count => `${count}개의 맛집을 찾았습니다`,
    noShops: "이 카테고리에 등록된 가게가 없습니다."
  }
};

// ----- 初期設定 -----

let currentLang = "ja";
let selectedCategory = "all";
let markers = [];

// ----- 地図の作成 -----

const map = L.map("map").setView([33.5902, 130.4017], 14);

L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  attribution: "&copy; OpenStreetMap contributors",
  maxZoom: 19
}).addTo(map);

// ----- カテゴリーボタンの表示 -----

function renderCategories() {
  const container = document.getElementById("category-filter");

  container.innerHTML = "";

  categories.forEach(category => {
    const button = document.createElement("button");

    button.className = "category-btn";

    if (selectedCategory === category.id) {
      button.classList.add("active");
    }

    button.textContent = `${category.emoji} ${category[currentLang]}`;

    button.addEventListener("click", () => {
      selectedCategory = category.id;
      render();
    });

    container.appendChild(button);
  });

  document.getElementById("category-title").textContent =
    uiText[currentLang].categoryTitle;
}

// ----- お店・地図の表示 -----

function render() {

  // 古いピンを削除
  markers.forEach(marker => map.removeLayer(marker));
  markers = [];

  // お店一覧を初期化
  const list = document.getElementById("shop-list");
  list.innerHTML = "";

  // カテゴリーで絞り込み
  const filteredShops = selectedCategory === "all"
    ? shops
    : shops.filter(shop => shop.category === selectedCategory);

  // カテゴリー表示を更新
  renderCategories();

  // 件数表示
  document.getElementById("result-count").textContent =
    uiText[currentLang].resultCount(filteredShops.length);

  // 該当店舗がない場合
  if (filteredShops.length === 0) {
    list.innerHTML = `
      <p class="no-shops">
        ${uiText[currentLang].noShops}
      </p>
    `;
    return;
  }

  // 店舗ごとに表示
  filteredShops.forEach(shop => {

    // 地図のピン
    const icon = L.divIcon({
      className: "",
      html: `
        <div class="food-pin">
          <span>${shop.emoji}</span>
        </div>
      `,
      iconSize: [44, 44],
      iconAnchor: [22, 44],
      popupAnchor: [0, -44]
    });

    const marker = L.marker(
      [shop.lat, shop.lng],
      { icon: icon }
    ).addTo(map);

    // ピンを押したときのポップアップ
    marker.bindPopup(`
      <div class="popup-name">
        ${shop.emoji} ${shop.name[currentLang]}
      </div>

      <span class="popup-genre">
        ${shop.genre[currentLang]}
      </span>

      <div class="popup-desc">
        ${shop.desc[currentLang]}
      </div>

      <div class="popup-area">
        📍 ${shop.area[currentLang]}
      </div>
    `);

    markers.push(marker);

    // お店カード
    const card = document.createElement("article");

    card.className = "shop-card";

    card.innerHTML = `
      <div class="card-emoji">${shop.emoji}</div>

      <h2 class="card-name">
        ${shop.name[currentLang]}
      </h2>

      <span class="card-genre">
        ${shop.genre[currentLang]}
      </span>

      <p class="card-desc">
        ${shop.desc[currentLang]}
      </p>

      <p class="card-area">
        📍 ${shop.area[currentLang]}
      </p>

      <span class="card-map-link">
        ${uiText[currentLang].mapLink}
      </span>
    `;

    // カードをクリックすると地図へ移動
    card.addEventListener("click", () => {

      map.flyTo([shop.lat, shop.lng], 16);

      marker.openPopup();

      document.getElementById("map").scrollIntoView({
        behavior: "smooth",
        block: "center"
      });

    });

    list.appendChild(card);

  });

}

// ----- 言語切り替え -----

function setLang(lang) {

  currentLang = lang;

  document.documentElement.lang = lang;

  document.getElementById("site-title-text").textContent =
    uiText[lang].title;

  document.getElementById("site-subtitle-text").textContent =
    uiText[lang].subtitle;

  document.getElementById("map-hint-text").textContent =
    uiText[lang].hint;

  document.getElementById("footer-text").textContent =
    uiText[lang].footer;

  document.getElementById("btn-ja").classList.toggle(
    "active",
    lang === "ja"
  );

  document.getElementById("btn-ko").classList.toggle(
    "active",
    lang === "ko"
  );

  // 現在のカテゴリーを維持したまま再表示
  render();

}

// ----- 最初の表示 -----

render();

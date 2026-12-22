// ========================================
// 福岡の美味しい店マップ
// Fukuoka Gourmet Map
// ========================================

// ---------- 言語設定 ----------
let currentLang = "ja";

// ---------- Leaflet地図 ----------
const map = L.map("map").setView([33.5904, 130.4017], 13);

L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
}).addTo(map);

// ---------- カテゴリー ----------
const categories = [
  { id: "all", ja: "すべて", ko: "전체" },
  { id: "washoku", ja: "和食", ko: "일식" },
  { id: "noodles", ja: "ラーメン・うどん", ko: "라멘・우동" },
  { id: "meat", ja: "肉料理", ko: "고기 요리" },
  { id: "local", ja: "福岡名物", ko: "후쿠오카 명물" },
  { id: "izakaya", ja: "居酒屋", ko: "이자카야" },
  { id: "seafood", ja: "海鮮", ko: "해산물" },
  { id: "cafe", ja: "カフェ", ko: "카페" },
  { id: "sweets", ja: "スイーツ", ko: "디저트" },
  { id: "souvenir", ja: "お土産", ko: "기념품" }
];

// ---------- 店舗データ ----------
const shops = [
  {
    id: 1,
    name: "天ぷらひらお 大名店",
    nameKo: "덴푸라 히라오 다이묘점",
    category: "washoku",
    area: "大名",
    areaKo: "다이묘",
    lat: 33.5889,
    lng: 130.3945,
    rating: 4.3,
    price: "¥1,000〜2,000",
    description: "揚げたての天ぷらをリーズナブルに楽しめる人気店。",
    descriptionKo: "갓 튀긴 바삭한 튀김을 합리적인 가격에 즐길 수 있는 인기 맛집。",
    address: "福岡市中央区大名",
    googleMap: "https://www.google.com/maps/search/?api=1&query=天ぷらひらお大名店"
  },
  {
    id: 2,
    name: "博多一幸舎 総本店",
    nameKo: "하카타 잇코샤 본점",
    category: "noodles",
    area: "博多",
    areaKo: "하카타",
    lat: 33.5914,
    lng: 130.4171,
    rating: 4.2,
    price: "¥1,000〜1,500",
    description: "濃厚な泡系豚骨スープが特徴の博多ラーメン。",
    descriptionKo: "진하고 부드러운 거품이 특징인 하카타 돈코츠 라멘。",
    address: "福岡市博多区博多駅前",
    googleMap: "https://www.google.com/maps/search/?api=1&query=博多一幸舎総本店"
  },
  {
    id: 3,
    name: "博多もつ鍋 おおやま 本店",
    nameKo: "하카타 모츠나베 오오야마 본점",
    category: "local",
    area: "博多",
    areaKo: "하카타",
    lat: 33.5907,
    lng: 130.4202,
    rating: 4.4,
    price: "¥2,000〜4,000",
    description: "福岡名物のもつ鍋を楽しめる人気店。",
    descriptionKo: "후쿠오카 명물인 모츠나베를 맛볼 수 있는 인기 맛집。",
    address: "福岡市博多区店屋町",
    googleMap: "https://www.google.com/maps/search/?api=1&query=博多もつ鍋おおやま本店"
  },
  {
    id: 4,
    name: "一蘭 本社総本店",
    nameKo: "이치란 본사 총본점",
    category: "noodles",
    area: "中洲",
    areaKo: "나카스",
    lat: 33.5928,
    lng: 130.4058,
    rating: 4.1,
    price: "¥1,000〜2,000",
    description: "全国的にも有名な天然とんこつラーメン専門店。",
    descriptionKo: "전국적으로 유명한 천연 돈코츠 라멘 전문점。",
    address: "福岡市博多区中洲",
    googleMap: "https://www.google.com/maps/search/?api=1&query=一蘭本社総本店"
  },
  {
    id: 5,
    name: "水たき長野",
    nameKo: "미즈타키 나가노",
    category: "local",
    area: "中洲",
    areaKo: "나카스",
    lat: 33.6001,
    lng: 130.4051,
    rating: 4.4,
    price: "¥3,000〜5,000",
    description: "福岡の郷土料理、水炊きを味わえる老舗。",
    descriptionKo: "후쿠오카 향토 요리인 미즈타키를 맛볼 수 있는 전통 있는 식당。",
    address: "福岡市博多区対馬小路",
    googleMap: "https://www.google.com/maps/search/?api=1&query=水たき長野"
  },
  {
    id: 6,
    name: "焼肉 多牛 博多駅南店",
    nameKo: "야키니쿠 타규 하카타에키미나미점",
    category: "meat",
    area: "博多",
    areaKo: "하카타",
    lat: 33.5797,
    lng: 130.4245,
    rating: 4.3,
    price: "¥2,000〜4,000",
    description: "コストパフォーマンスの良い焼肉店。",
    descriptionKo: "가성비 좋은 야키니쿠 맛집。",
    address: "福岡市博多区博多駅南",
    googleMap: "https://www.google.com/maps/search/?api=1&query=焼肉多牛博多駅南店"
  },
  {
    id: 7,
    name: "元祖博多だるま",
    nameKo: "간소 하카타 다루마",
    category: "noodles",
    area: "渡辺通",
    areaKo: "와타나베도리",
    lat: 33.5853,
    lng: 130.4067,
    rating: 4.0,
    price: "¥1,000〜1,500",
    description: "昔ながらの濃厚な博多豚骨ラーメン。",
    descriptionKo: "진한 국물이 특징인 전통 하카타 돈코츠 라멘。",
    address: "福岡市中央区渡辺通",
    googleMap: "https://www.google.com/maps/search/?api=1&query=元祖博多だるま"
  },
  {
    id: 8,
    name: "パンケーキハウス ルル",
    nameKo: "팬케이크 하우스 루루",
    category: "sweets",
    area: "天神",
    areaKo: "텐진",
    lat: 33.5895,
    lng: 130.3993,
    rating: 4.0,
    price: "¥1,000〜2,000",
    description: "ふわふわのパンケーキが楽しめるお店。",
    descriptionKo: "폭신폭신한 팬케이크를 즐길 수 있는 카페。",
    address: "福岡市中央区天神",
    googleMap: "https://www.google.com/maps/search/?api=1&query=福岡パンケーキ"
  },
  {
    id: 9,
    name: "REC COFFEE 天神店",
    nameKo: "REC COFFEE 텐진점",
    category: "cafe",
    area: "天神",
    areaKo: "텐진",
    lat: 33.5901,
    lng: 130.3982,
    rating: 4.2,
    price: "¥500〜1,500",
    description: "こだわりのコーヒーを楽しめる福岡発のカフェ。",
    descriptionKo: "스페셜티 커피를 즐길 수 있는 후쿠오카 출신 카페。",
    address: "福岡市中央区天神",
    googleMap: "https://www.google.com/maps/search/?api=1&query=REC+COFFEE天神"
  },
  {
    id: 10,
    name: "鈴懸 本店",
    nameKo: "스즈카케 본점",
    category: "sweets",
    area: "中洲",
    areaKo: "나카스",
    lat: 33.5937,
    lng: 130.4065,
    rating: 4.5,
    price: "¥500〜2,000",
    description: "上品な和菓子が人気の老舗和菓子店。",
    descriptionKo: "고급스러운 일본식 화과자가 인기인 전통 있는 가게。",
    address: "福岡市博多区上川端町",
    googleMap: "https://www.google.com/maps/search/?api=1&query=鈴懸本店"
  },
  {
    id: 11,
    name: "博多一双 博多駅東本店",
    nameKo: "하카타 잇소 하카타에키히가시 본점",
    category: "noodles",
    area: "博多",
    areaKo: "하카타",
    lat: 33.5895,
    lng: 130.4230,
    rating: 4.3,
    price: "¥1,000〜1,500",
    description: "濃厚な豚骨スープが人気のラーメン店。",
    descriptionKo: "진한 돈코츠 국물이 인기인 라멘 맛집。",
    address: "福岡市博多区博多駅東",
    googleMap: "https://www.google.com/maps/search/?api=1&query=博多一双博多駅東本店"
  },
  {
    id: 12,
    name: "元祖長浜屋",
    nameKo: "간소 나가하마야",
    category: "noodles",
    area: "長浜",
    areaKo: "나가하마",
    lat: 33.5958,
    lng: 130.3905,
    rating: 4.0,
    price: "¥500〜1,000",
    description: "シンプルな豚骨ラーメンで知られる老舗。",
    descriptionKo: "심플한 돈코츠 라멘으로 유명한 전통 맛집。",
    address: "福岡市中央区長浜",
    googleMap: "https://www.google.com/maps/search/?api=1&query=元祖長浜屋"
  },
  {
    id: 13,
    name: "博多だるま 総本店",
    nameKo: "하카타 다루마 총본점",
    category: "noodles",
    area: "渡辺通",
    areaKo: "와타나베도리",
    lat: 33.5853,
    lng: 130.4067,
    rating: 4.1,
    price: "¥1,000〜1,500",
    description: "濃厚な豚骨ラーメンが楽しめる人気店。",
    descriptionKo: "진한 돈코츠 라멘을 즐길 수 있는 인기 맛집。",
    address: "福岡市中央区渡辺通",
    googleMap: "https://www.google.com/maps/search/?api=1&query=博多だるま総本店"
  },
  {
    id: 14,
    name: "うどん平",
    nameKo: "우동 타이라",
    category: "noodles",
    area: "博多",
    areaKo: "하카타",
    lat: 33.5865,
    lng: 130.4170,
    rating: 4.3,
    price: "¥500〜1,000",
    description: "やわらかい麺とだしが特徴の博多うどん。",
    descriptionKo: "부드러운 면과 깊은 육수가 특징인 하카타 우동。",
    address: "福岡市博多区住吉",
    googleMap: "https://www.google.com/maps/search/?api=1&query=うどん平"
  },
  {
    id: 15,
    name: "因幡うどん 博多デイトス店",
    nameKo: "이나바 우동 하카타 데이토스점",
    category: "noodles",
    area: "博多",
    areaKo: "하카타",
    lat: 33.5905,
    lng: 130.4205,
    rating: 4.0,
    price: "¥500〜1,000",
    description: "博多らしいやさしい味のうどんが人気。",
    descriptionKo: "하카타다운 담백한 맛의 우동이 인기。",
    address: "福岡市博多区博多駅中央街",
    googleMap: "https://www.google.com/maps/search/?api=1&query=因幡うどん博多デイトス店"
  },
  {
    id: 16,
    name: "元祖もつ鍋楽天地 天神本店",
    nameKo: "간소 모츠나베 라쿠텐치 텐진 본점",
    category: "local",
    area: "天神",
    areaKo: "텐진",
    lat: 33.5890,
    lng: 130.3990,
    rating: 4.2,
    price: "¥2,000〜4,000",
    description: "野菜たっぷりのもつ鍋が楽しめるお店。",
    descriptionKo: "채소가 듬뿍 들어간 모츠나베를 즐길 수 있는 곳。",
    address: "福岡市中央区天神",
    googleMap: "https://www.google.com/maps/search/?api=1&query=元祖もつ鍋楽天地天神本店"
  },
  {
    id: 17,
    name: "博多華味鳥 博多駅前店",
    nameKo: "하카타 하나미도리 하카타에키마에점",
    category: "local",
    area: "博多",
    areaKo: "하카타",
    lat: 33.5890,
    lng: 130.4175,
    rating: 4.2,
    price: "¥3,000〜5,000",
    description: "鶏の旨みを味わえる水炊きの専門店。",
    descriptionKo: "닭고기의 깊은 맛을 즐길 수 있는 미즈타키 전문점。",
    address: "福岡市博多区博多駅前",
    googleMap: "https://www.google.com/maps/search/?api=1&query=博多華味鳥博多駅前店"
  },
  {
    id: 18,
    name: "博多名代 吉塚うなぎ屋",
    nameKo: "하카타 나다이 요시즈카 우나기야",
    category: "washoku",
    area: "中洲",
    areaKo: "나카스",
    lat: 33.5930,
    lng: 130.4075,
    rating: 4.5,
    price: "¥3,000〜5,000",
    description: "香ばしく焼き上げたうなぎ料理の老舗。",
    descriptionKo: "고소하게 구운 장어 요리로 유명한 전통 맛집。",
    address: "福岡市博多区中洲",
    googleMap: "https://www.google.com/maps/search/?api=1&query=吉塚うなぎ屋"
  },
  {
    id: 19,
    name: "元祖博多めんたい重",
    nameKo: "간소 하카타 멘타이주",
    category: "local",
    area: "西中洲",
    areaKo: "니시나카스",
    lat: 33.5900,
    lng: 130.4055,
    rating: 4.1,
    price: "¥1,000〜3,000",
    description: "明太子を主役にした福岡らしい名物料理。",
    descriptionKo: "명란젓을 메인으로 한 후쿠오카 명물 요리。",
    address: "福岡市中央区西中洲",
    googleMap: "https://www.google.com/maps/search/?api=1&query=元祖博多めんたい重"
  },
  {
    id: 20,
    name: "博多祇園鉄なべ",
    nameKo: "하카타 기온 테츠나베",
    category: "izakaya",
    area: "祇園",
    areaKo: "기온",
    lat: 33.5940,
    lng: 130.4120,
    rating: 4.2,
    price: "¥1,000〜2,000",
    description: "熱々の鉄鍋餃子が名物のお店。",
    descriptionKo: "뜨거운 철판 교자가 유명한 맛집。",
    address: "福岡市博多区祇園町",
    googleMap: "https://www.google.com/maps/search/?api=1&query=博多祇園鉄なべ"
  },
  {
    id: 21,
    name: "ひょうたん寿司",
    nameKo: "효탄스시",
    category: "seafood",
    area: "天神",
    areaKo: "텐진",
    lat: 33.5890,
    lng: 130.3980,
    rating: 4.3,
    price: "¥1,000〜3,000",
    description: "新鮮な魚介を使った寿司が人気。",
    descriptionKo: "신선한 해산물을 사용한 초밥이 인기。",
    address: "福岡市中央区天神",
    googleMap: "https://www.google.com/maps/search/?api=1&query=ひょうたん寿司福岡"
  },
  {
    id: 22,
    name: "博多炉端 魚男",
    nameKo: "하카타 로바타 피쉬맨",
    category: "seafood",
    area: "今泉",
    areaKo: "이마이즈미",
    lat: 33.5855,
    lng: 130.4000,
    rating: 4.1,
    price: "¥2,000〜4,000",
    description: "魚料理を中心とした創作料理が楽しめる。",
    descriptionKo: "생선 요리를 중심으로 한 창작 요리를 즐길 수 있는 곳。",
    address: "福岡市中央区今泉",
    googleMap: "https://www.google.com/maps/search/?api=1&query=博多炉端魚男"
  },
  {
    id: 23,
    name: "とりかわ粋恭 薬院店",
    nameKo: "토리카와 스이쿄 야쿠인점",
    category: "izakaya",
    area: "薬院",
    areaKo: "야쿠인",
    lat: 33.5820,
    lng: 130.4000,
    rating: 4.2,
    price: "¥2,000〜4,000",
    description: "福岡名物の鶏皮串を味わえるお店。",
    descriptionKo: "후쿠오카 명물인 닭껍질 꼬치를 맛볼 수 있는 곳。",
    address: "福岡市中央区薬院",
    googleMap: "https://www.google.com/maps/search/?api=1&query=とりかわ粋恭薬院店"
  },
  {
    id: 24,
    name: "Manu Coffee 春吉店",
    nameKo: "마누 커피 하루요시점",
    category: "cafe",
    area: "春吉",
    areaKo: "하루요시",
    lat: 33.5870,
    lng: 130.4050,
    rating: 4.2,
    price: "¥500〜1,500",
    description: "福岡のカフェ文化を感じられるコーヒーショップ。",
    descriptionKo: "후쿠오카의 카페 문화를 느낄 수 있는 커피숍。",
    address: "福岡市中央区春吉",
    googleMap: "https://www.google.com/maps/search/?api=1&query=ManuCoffee春吉店"
  },
  {
    id: 25,
    name: "REC COFFEE 薬院駅前店",
    nameKo: "REC COFFEE 야쿠인에키마에점",
    category: "cafe",
    area: "薬院",
    areaKo: "야쿠인",
    lat: 33.5810,
    lng: 130.4010,
    rating: 4.2,
    price: "¥500〜1,500",
    description: "スペシャルティコーヒーが楽しめるカフェ。",
    descriptionKo: "스페셜티 커피를 즐길 수 있는 카페。",
    address: "福岡市中央区薬院",
    googleMap: "https://www.google.com/maps/search/?api=1&query=REC+COFFEE薬院駅前店"
  },
  {
    id: 26,
    name: "DACOMECCA",
    nameKo: "다코메카",
    category: "cafe",
    area: "博多",
    areaKo: "하카타",
    lat: 33.5880,
    lng: 130.4210,
    rating: 4.3,
    price: "¥500〜1,500",
    description: "種類豊富なパンが並ぶ人気のベーカリー。",
    descriptionKo: "다양한 종류의 빵이 진열된 인기 베이커리。",
    address: "福岡市博多区博多駅前",
    googleMap: "https://www.google.com/maps/search/?api=1&query=DACOMECCA"
  },
  {
    id: 27,
    name: "Ivorish 福岡本店",
    nameKo: "아이보리시 후쿠오카 본점",
    category: "sweets",
    area: "大名",
    areaKo: "다이묘",
    lat: 33.5860,
    lng: 130.3940,
    rating: 4.1,
    price: "¥1,000〜2,000",
    description: "フレンチトーストが人気のスイーツ店。",
    descriptionKo: "프렌치토스트가 인기인 디저트 카페。",
    address: "福岡市中央区大名",
    googleMap: "https://www.google.com/maps/search/?api=1&query=Ivorish福岡本店"
  },
  {
    id: 28,
    name: "FUK COFFEE",
    nameKo: "FUK COFFEE",
    category: "cafe",
    area: "春吉",
    areaKo: "하루요시",
    lat: 33.5880,
    lng: 130.4060,
    rating: 4.2,
    price: "¥500〜1,500",
    description: "旅行をテーマにしたおしゃれなカフェ。",
    descriptionKo: "여행을 테마로 한 감각적인 카페。",
    address: "福岡市中央区春吉",
    googleMap: "https://www.google.com/maps/search/?api=1&query=FUKCOFFEE"
  },
  {
    id: 29,
    name: "パンストック 天神店",
    nameKo: "팡스토크 텐진점",
    category: "cafe",
    area: "天神",
    areaKo: "텐진",
    lat: 33.5920,
    lng: 130.3990,
    rating: 4.3,
    price: "¥500〜1,500",
    description: "ハード系のパンが人気のベーカリー。",
    descriptionKo: "하드계열 빵이 인기인 베이커리。",
    address: "福岡市中央区天神",
    googleMap: "https://www.google.com/maps/search/?api=1&query=パンストック天神店"
  },
  {
    id: 30,
    name: "白金茶房",
    nameKo: "시로가네 사보",
    category: "cafe",
    area: "白金",
    areaKo: "시로가네",
    lat: 33.5800,
    lng: 130.4030,
    rating: 4.2,
    price: "¥1,000〜2,000",
    description: "落ち着いた空間でパンケーキを楽しめるカフェ。",
    descriptionKo: "차분한 분위기에서 팬케이크를 즐길 수 있는 카페。",
    address: "福岡市中央区白金",
    googleMap: "https://www.google.com/maps/search/?api=1&query=白金茶房"
  }
];

// ---------- HTML要素 ----------
const $ = (id) => document.getElementById(id);

const categoryContainer = $("category-filter") || $("category-list");
const shopList = $("shop-list");
const searchInput = $("shop-search");
const clearSearchButton = $("clear-search");
const locateButton = $("locate-btn");
const resetMapButton = $("reset-map-btn");
const jaButton = $("btn-ja");
const koButton = $("btn-ko");

// ---------- 表示する文章 ----------
const uiText = {
  "site-title-text": ["福岡の美味しい店マップ", "후쿠오카 맛집 지도"],
  "site-subtitle-text": ["福岡で行きたいお店を見つけよう", "후쿠오카에서 가고 싶은 맛집을 찾아보세요"],
  "map-title": ["福岡グルメマップ", "후쿠오카 맛집 지도"],
  "map-description": ["気になるお店を選んで、場所をチェックしよう。", "마음에 드는 맛집을 선택하고 위치를 확인해 보세요."],
  "locate-text": ["現在地を表示", "현재 위치 표시"],
  "reset-text": ["地図をリセット", "지도 초기화"],
  "map-hint-text": ["ピンを押すと、お店の情報を確認できます。", "마커를 누르면 맛집 정보를 확인할 수 있어요."],
  "search-title": ["お店を検索", "맛집 검색"],
  "category-title": ["カテゴリーから探す", "카테고리별로 찾기"],
  "shop-list-title": ["おすすめのお店", "추천 맛집"],
  "shop-list-subtitle": ["気になるお店をクリックして地図で場所を確認できます。", "관심 있는 맛집을 클릭하면 지도에서 위치를 확인할 수 있어요."],
  "footer-text": ["掲載情報は変更される場合があります。訪問前に公式情報をご確認ください。", "매장 정보는 변경될 수 있습니다. 방문 전에 공식 정보를 확인해 주세요."]
};

let selectedCategory = "all";
let searchKeyword = "";
let markers = [];
let locationMarker = null;
let activeShopId = null;

const categoryIcons = {
  washoku: "🍱",
  noodles: "🍜",
  meat: "🥩",
  local: "🍲",
  izakaya: "🍶",
  seafood: "🍣",
  cafe: "☕",
  sweets: "🍰",
  souvenir: "🎁"
};
// ---------- 表示言語の取得 ----------
function getText(ja, ko) {
  return currentLang === "ja" ? ja : ko;
}

function getShopName(shop) {
  return getText(shop.name, shop.nameKo);
}

function getShopArea(shop) {
  return getText(shop.area, shop.areaKo);
}

function getShopDescription(shop) {
  return getText(shop.description, shop.descriptionKo);
}

// ---------- HTMLエスケープ ----------
function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[char]);
}

// ---------- HTMLの文章を切り替え ----------
function updateStaticText() {
  Object.entries(uiText).forEach(([id, values]) => {
    const element = $(id);
    if (element) {
      element.textContent = getText(values[0], values[1]);
    }
  });

  if (searchInput) {
    searchInput.placeholder = getText(
      "店名・エリア・料理名で検索",
      "가게 이름・지역・음식으로 검색"
    );

    searchInput.setAttribute(
      "aria-label",
      getText("お店を検索", "맛집 검색")
    );
  }

  if (clearSearchButton) {
    clearSearchButton.textContent = getText("クリア", "초기화");

    clearSearchButton.setAttribute(
      "aria-label",
      getText("検索をクリア", "검색 지우기")
    );
  }

  if (jaButton) {
    jaButton.classList.toggle("active", currentLang === "ja");
    jaButton.setAttribute(
      "aria-pressed",
      String(currentLang === "ja")
    );
  }

  if (koButton) {
    koButton.classList.toggle("active", currentLang === "ko");
    koButton.setAttribute(
      "aria-pressed",
      String(currentLang === "ko")
    );
  }

  document.documentElement.lang = currentLang;
  document.body.classList.toggle(
    "korean",
    currentLang === "ko"
  );
}

// ---------- 日本語・韓国語切り替え ----------
function setLang(lang) {
  if (lang !== "ja" && lang !== "ko") return;

  currentLang = lang;

  updateStaticText();
  renderAll();
}

// HTMLのonclickから呼び出せるようにする
window.setLang = setLang;

// ---------- カテゴリー表示 ----------
function renderCategories() {
  if (!categoryContainer) return;

  categoryContainer.innerHTML = categories.map((category) => `
    <button
      type="button"
      class="category-btn ${selectedCategory === category.id ? "active" : ""}"
      data-category="${escapeHTML(category.id)}"
      aria-pressed="${selectedCategory === category.id}">
      ${escapeHTML(getText(category.ja, category.ko))}
    </button>
  `).join("");

  categoryContainer
    .querySelectorAll(".category-btn")
    .forEach((button) => {
      button.addEventListener("click", () => {
        selectedCategory = button.dataset.category;
        renderAll();
      });
    });
}

// ---------- 店舗の検索・絞り込み ----------
function getFilteredShops() {
  const keyword = searchKeyword.toLocaleLowerCase();

  return shops.filter((shop) => {
    const categoryMatch =
      selectedCategory === "all" ||
      shop.category === selectedCategory;

    const searchableText = [
      shop.name,
      shop.nameKo,
      shop.area,
      shop.areaKo,
      shop.description,
      shop.descriptionKo,
      shop.address,
      shop.category,
      shop.price
    ].join(" ").toLocaleLowerCase();

    return (
      categoryMatch &&
      searchableText.includes(keyword)
    );
  });
}

// ---------- 店舗カードの表示 ----------
function renderShopList(filteredShops) {
  if (!shopList) return;

  if (filteredShops.length === 0) {
    shopList.innerHTML = `
      <p class="no-shops no-result">
        ${getText(
          "該当するお店がありません。",
          "검색 결과가 없습니다."
        )}
      </p>
    `;
    return;
  }

  shopList.innerHTML = filteredShops.map((shop) => {
    const emoji = categoryIcons[shop.category] || "🍴";

    const category = categories.find(
      (item) => item.id === shop.category
    );

    const categoryName = category
      ? getText(category.ja, category.ko)
      : getText("グルメ", "맛집");

    return `
      <article
        class="shop-card ${activeShopId === shop.id ? "selected" : ""}"
        data-shop-id="${shop.id}"
        tabindex="0"
        role="button"
        aria-label="${escapeHTML(getShopName(shop))} ${getText(
          "の場所を地図で見る",
          "위치를 지도에서 보기"
        )}">

        <div class="card-emoji" aria-hidden="true">
          ${emoji}
        </div>

        <div class="shop-card-content">

          <div class="shop-card-top">
            <span class="card-area shop-area">
              ${escapeHTML(getShopArea(shop))}
            </span>

            <span class="card-rating shop-rating">
              ★ ${escapeHTML(shop.rating)}
            </span>
          </div>

          <h3 class="card-name">
            ${escapeHTML(getShopName(shop))}
          </h3>

          <p class="card-genre shop-genre">
            ${escapeHTML(categoryName)}
          </p>

          <p class="card-desc shop-description">
            ${escapeHTML(getShopDescription(shop))}
          </p>

          <div class="shop-info">
            <span class="card-price">
              💰 ${escapeHTML(shop.price)}
            </span>
          </div>

          <a
            href="${escapeHTML(shop.googleMap)}"
            target="_blank"
            rel="noopener noreferrer"
            class="card-map-link google-map-link">
            ${getText(
              "Googleマップで見る",
              "구글 지도에서 보기"
            )}
          </a>

        </div>
      </article>
    `;
  }).join("");

  // カードをクリックしたときに地図を移動
  shopList.querySelectorAll(".shop-card").forEach((card) => {

    const selectCard = () => {
      const shop = shops.find(
        (item) => item.id === Number(card.dataset.shopId)
      );

      if (shop) {
        focusShop(shop);
      }
    };

    card.addEventListener("click", (event) => {
      if (event.target.closest("a")) return;
      selectCard();
    });

    card.addEventListener("keydown", (event) => {
      if (
        event.key === "Enter" ||
        event.key === " "
      ) {
        event.preventDefault();
        selectCard();
      }
    });
  });
}

// ---------- 地図マーカーを削除 ----------
function clearMarkers() {
  markers.forEach((item) => {
    map.removeLayer(item.marker);
  });

  markers = [];
}

// ---------- マーカーのデザイン ----------
function createShopIcon(shop) {
  const emoji = categoryIcons[shop.category] || "🍴";

  return L.divIcon({
    className: "custom-food-marker",
    html: `
      <div class="food-pin">
        <span>${emoji}</span>
      </div>
    `,
    iconSize: [38, 44],
    iconAnchor: [19, 40],
    popupAnchor: [0, -38]
  });
}

// ---------- 地図マーカーの表示 ----------
function renderMarkers(filteredShops) {
  clearMarkers();

  filteredShops.forEach((shop) => {

    const marker = L.marker(
      [shop.lat, shop.lng],
      {
        icon: createShopIcon(shop),
        title: getShopName(shop),
        alt: getShopName(shop)
      }
    ).addTo(map);

    // マーカーをクリックしたときのポップアップ
    const popupHTML = `
      <div class="map-popup">

        <strong class="popup-name">
          ${escapeHTML(getShopName(shop))}
        </strong>

        <p class="popup-genre">
          ${escapeHTML(getShopArea(shop))}
        </p>

        <p>
          ★ ${escapeHTML(shop.rating)}
        </p>

        <p>
          ${escapeHTML(getShopDescription(shop))}
        </p>

        <p>
          💰 ${escapeHTML(shop.price)}
        </p>

        <a
          class="popup-google-link"
          href="${escapeHTML(shop.googleMap)}"
          target="_blank"
          rel="noopener noreferrer">
          ${getText(
            "Googleマップで見る",
            "구글 지도에서 보기"
          )}
        </a>

      </div>
    `;

    marker.bindPopup(popupHTML);

    // マーカーと店舗カードを連動
    marker.on("click", () => {
      activeShopId = shop.id;
      highlightShopCard(shop.id);
    });

    // 同じ座標の店舗があっても正しく識別できるようにIDを保存
    markers.push({
      shopId: shop.id,
      marker: marker
    });
  });

  // 表示中の店舗に合わせて地図を調整
  if (filteredShops.length > 1) {

    const bounds = L.latLngBounds(
      filteredShops.map((shop) => [
        shop.lat,
        shop.lng
      ])
    );

    map.fitBounds(bounds, {
      padding: [35, 35],
      maxZoom: 15
    });

  } else if (filteredShops.length === 1) {

    map.setView(
      [
        filteredShops[0].lat,
        filteredShops[0].lng
      ],
      16
    );

  } else {

    map.setView(
      [33.5904, 130.4017],
      13
    );
  }
}

// ---------- 選択した店舗カードを強調 ----------
function highlightShopCard(shopId) {
  document.querySelectorAll(".shop-card").forEach((card) => {

    const isSelected =
      Number(card.dataset.shopId) === shopId;

    card.classList.toggle("selected", isSelected);

    if (isSelected) {
      card.scrollIntoView({
        behavior: "smooth",
        block: "nearest"
      });
    }
  });
}

// ---------- 店舗カードから地図へ移動 ----------
function focusShop(shop) {
  activeShopId = shop.id;

  map.setView(
    [shop.lat, shop.lng],
    17
  );

  // 店舗IDでマーカーを探す
  // 同じ座標にある別店舗と間違えないため
  const markerItem = markers.find(
    (item) => item.shopId === shop.id
  );

  if (markerItem) {
    markerItem.marker.openPopup();
  }

  highlightShopCard(shop.id);
}

// ---------- 検索結果の件数表示 ----------
function updateResultCount(count) {
  const resultCount = $("result-count");

  if (!resultCount) return;

  resultCount.textContent = currentLang === "ja"
    ? `${count}件のお店`
    : `${count}곳의 맛집`;
}

// ---------- すべての表示を更新 ----------
function renderAll() {
  updateStaticText();

  renderCategories();

  const filteredShops = getFilteredShops();

  renderShopList(filteredShops);
  renderMarkers(filteredShops);

  updateResultCount(filteredShops.length);

  const shopListTitle = $("shop-list-title");

  if (shopListTitle) {
    shopListTitle.textContent = currentLang === "ja"
      ? `おすすめのお店 (${filteredShops.length})`
      : `추천 맛집 (${filteredShops.length})`;
  }
}

// ---------- 検索機能 ----------
if (searchInput) {
  searchInput.addEventListener("input", (event) => {

    searchKeyword = event.target.value.trim();

    activeShopId = null;

    renderAll();
  });
}

// ---------- 検索クリアボタン ----------
if (clearSearchButton) {
  clearSearchButton.addEventListener("click", () => {

    searchKeyword = "";

    if (searchInput) {
      searchInput.value = "";
    }

    activeShopId = null;

    renderAll();

    if (searchInput) {
      searchInput.focus();
    }
  });
}

// ---------- 言語切り替えボタン ----------
if (jaButton) {
  jaButton.addEventListener("click", () => {
    setLang("ja");
  });
}

if (koButton) {
  koButton.addEventListener("click", () => {
    setLang("ko");
  });
}

// ---------- 現在地表示 ----------
if (locateButton) {

  locateButton.addEventListener("click", () => {

    // ブラウザが位置情報に対応しているか確認
    if (!navigator.geolocation) {

      alert(
        getText(
          "このブラウザは位置情報に対応していません。",
          "이 브라우저는 위치 정보를 지원하지 않습니다."
        )
      );

      return;
    }

    locateButton.disabled = true;

    // 現在地を取得
    navigator.geolocation.getCurrentPosition(

      (position) => {

        const lat = position.coords.latitude;
        const lng = position.coords.longitude;

        // 前回の現在地マーカーを削除
        if (locationMarker) {
          map.removeLayer(locationMarker);
        }

        // 現在地マーカーを作成
        locationMarker = L.circleMarker(
          [lat, lng],
          {
            radius: 9,
            color: "#ffffff",
            weight: 3,
            fillColor: "#e99aaa",
            fillOpacity: 1
          }
        ).addTo(map);

        locationMarker.bindPopup(
          getText("現在地", "현재 위치")
        ).openPopup();

        // 現在地を地図の中心にする
        map.setView(
          [lat, lng],
          16
        );

        locateButton.disabled = false;
      },

      (error) => {

        locateButton.disabled = false;

        let message = getText(
          "現在地を取得できませんでした。位置情報の利用を許可してください。",
          "현재 위치를 가져오지 못했습니다. 위치 정보 사용을 허용해 주세요."
        );

        if (error && error.code === 1) {

          message = getText(
            "位置情報の利用が許可されていません。ブラウザの設定を確認してください。",
            "위치 정보 사용이 차단되어 있습니다. 브라우저 설정을 확인해 주세요."
          );
        }

        alert(message);
      },

      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0
      }
    );
  });
}

// ---------- 地図をリセット ----------
if (resetMapButton) {

  resetMapButton.addEventListener("click", () => {

    // 検索とカテゴリーを初期化
    selectedCategory = "all";
    searchKeyword = "";
    activeShopId = null;

    if (searchInput) {
      searchInput.value = "";
    }

    // 現在地マーカーを削除
    if (locationMarker) {
      map.removeLayer(locationMarker);
      locationMarker = null;
    }

    // 地図を福岡市中心部に戻す
    map.setView(
      [33.5904, 130.4017],
      13
    );

    renderAll();
  });
}

// ---------- 初期表示 ----------
updateStaticText();
renderAll();
// 店舗ページ改善パイロット（2026-12-15・オーナー承認「進めて」）の対象5店だけが持つデータ。
// 調査: ~/.openclaw/workspace/growth/pilates-studio-serp-20261215/REPORT.md ／ 作業ログ: 同 pilot-log.md
//
// ⚠️ ルール
//  - Google の評価・件数・座標・電話番号は Google Places API (New) で 2026-12-15 に取得した実データ
//    （生データ: growth/pilates-studio-serp-20261215/places-20261215/*.json）。place_id は 8/17 に店名＋住所で照合済みのもの。
//    口コミ本文は取得していない（reviews フィールドなし）。AggregateRating / Review の構造化データには使わない。
//  - 営業時間・最寄駅・店舗紹介は公式の店舗ページ（the-silk.co.jp/studios/…）を 2026-12-15 に取得して確認した値。
//    Google の営業時間は公式と食い違う店があるため使わない。
//  - 周辺スタジオの比較は、当サイトのエリアページの掲載データ（app/area/<slug>/page.tsx の studios）からの転記。
//    新しい数値は作らない。確認日はエリアページのデータに書かれているものだけを出す。
//  - ここに無い店舗のページは従来どおり（BrandAreaReceiver は STORE_PILOT に無い店で何も変えない）。

export type PilotCompareRow = {
  name: string;
  kind: string; // レッスン形式（エリアページの掲載データの features / description から）
  price: string; // エリアページの掲載値
  trial: string; // エリアページの掲載値
  access: string; // エリアページの掲載値
  checked?: string; // エリアページのデータに書かれた確認日（無ければ出さない）
};

export type StorePilot = {
  titleName: string; // title・h1 先頭の正式店名
  updatedAt: string; // ISO（JSON-LD dateModified）
  updatedAtLabel: string; // 表示用
  officialCheckedAt: string; // 公式の店舗ページを確認した日
  rating: { value: number; count: number; mapsUri: string; fetchedAt: string; googleName: string };
  geo: { latitude: number; longitude: number };
  telephone: string; // 公式の店舗ページと Google の両方に掲載（一致を確認）
  openingHoursLd: string; // schema.org openingHours（公式の営業時間）
  hours: string; // 公式の営業時間
  closed: string; // 公式の定休日
  stations: { station: string; walk: string }[]; // 公式の最寄駅欄
  accessNotes: string[]; // 公式の表記から読めることだけ
  storeIntro: string[]; // 公式の店舗紹介を言い換えたもの（第三者の言い回し）
  compareAreaSlug: string;
  compareAreaLabel: string;
  compare: PilotCompareRow[];
};

const MAPS = (cid: string) => `https://maps.google.com/?cid=${cid}`;

export const STORE_PILOT: Record<string, StorePilot> = {
  "the-silk-shinjuku": {
    titleName: "the SILK 新宿店",
    updatedAt: "2026-12-15",
    updatedAtLabel: "2026年12月15日",
    officialCheckedAt: "2026年12月15日",
    rating: { value: 4.9, count: 510, mapsUri: MAPS("7280635253342045933"), fetchedAt: "2026年12月15日", googleName: "ピラティススタジオ the SILK新宿店" },
    geo: { latitude: 35.6946291, longitude: 139.6988979 },
    telephone: "03-5937-1164",
    openingHoursLd: "Mo-Su 08:00-22:00",
    hours: "8:00〜22:00",
    closed: "年末年始（12/29〜1/3）",
    stations: [
      { station: "都営大江戸線 新宿西口駅", walk: "徒歩1分" },
      { station: "西武新宿駅", walk: "徒歩4分" },
      { station: "小田急線 新宿駅", walk: "徒歩6分" },
    ],
    accessNotes: [
      "公式の最寄駅欄で最も近いのは都営大江戸線の新宿西口駅（徒歩1分）です。",
      "西武新宿駅（徒歩4分）・小田急線の新宿駅（徒歩6分）も公式の最寄駅欄に記載されています。",
      "所在地は西新宿7丁目のヒノデビル6階です。",
    ],
    storeIntro: [
      "公式の店舗紹介では、1コマ50分のグループレッスン専門店と案内されています。",
      "音楽に合わせて動くレッスンで、難易度別・部位別のプログラムが用意されていると紹介されています。",
    ],
    compareAreaSlug: "shinjuku",
    compareAreaLabel: "新宿",
    compare: [
      { name: "zen place pilates 新宿", kind: "マット・マシンのグループ、プライベート（男女とも利用可）", price: "マットグループ月4回 10,450円〜", trial: "体験レッスン 1,000円（初回・マットグループ）", access: "大江戸線「新宿西口駅」D5出口 徒歩2分 / JR「新宿駅」西口 徒歩5分" },
      { name: "Dee Pilates 新宿店", kind: "マンツーマン（マシン＋マット・男女とも利用可）", price: "月4回 33,600円（税込・マンツーマン50分）", trial: "無料（60分・おひとり様1回）", access: "「新宿三丁目駅」徒歩1分／「新宿駅」徒歩6分", checked: "2026年11月27日（料金）" },
      { name: "Dr.ピラティス 新宿店", kind: "マンツーマン（パーソナル・マシン／マット）", price: "月4回(45分) 29,700円〜 / 月4回(60分) 39,600円〜", trial: "体験トレーニング 無料（入会金も0円）", access: "新宿エリア（詳細は公式サイト参照）", checked: "2026年10月23日（体験・入会金）" },
    ],
  },
  "the-silk-ginza": {
    titleName: "the SILK 銀座店",
    updatedAt: "2026-12-15",
    updatedAtLabel: "2026年12月15日",
    officialCheckedAt: "2026年12月15日",
    rating: { value: 4.8, count: 371, mapsUri: MAPS("6434629956820854883"), fetchedAt: "2026年12月15日", googleName: "ピラティススタジオ the SILK 銀座店" },
    geo: { latitude: 35.6699239, longitude: 139.7649206 },
    telephone: "03-6281-4780",
    openingHoursLd: "Mo-Su 07:30-21:00",
    hours: "7:30〜21:00",
    closed: "年末年始（12/29〜1/3）",
    stations: [
      { station: "東京メトロ 銀座駅", walk: "徒歩2分" },
      { station: "都営浅草線 東銀座駅", walk: "徒歩3分" },
      { station: "JR山手線 新橋駅", walk: "徒歩10分" },
    ],
    accessNotes: [
      "公式の最寄駅欄で最も近いのは東京メトロの銀座駅（徒歩2分）、次いで都営浅草線の東銀座駅（徒歩3分）です。",
      "JR を利用する場合、公式の最寄駅欄に記載があるのは山手線の新橋駅（徒歩10分）です。",
      "公式の店舗ページには、銀座一丁目店とは別の店舗であることが明記されています。所在地は銀座5丁目のダイヤモンドビル3階です。",
    ],
    storeIntro: [
      "公式の店舗紹介では、白を基調にした明るいスタジオと案内されています。",
      "1コマ50分のリフォーマーを使ったグループレッスンで、難易度別のプログラムがあると紹介されています。",
    ],
    compareAreaSlug: "ginza",
    compareAreaLabel: "銀座",
    compare: [
      { name: "zen place pilates 銀座二丁目スタジオ", kind: "マット・マシンのグループ、プライベート（男女とも利用可）", price: "マットグループ 月4回 10,450円〜", trial: "マットグループ初回体験 1,000円（キャンペーン・通常3,300円〜／マシングループは初回3,000円）", access: "有楽町線「銀座一丁目駅」10番出口 徒歩1分 / 銀座線・日比谷線・丸ノ内線「銀座駅」A13出口 徒歩4分", checked: "2026年10月24日（体験）" },
      { name: "ピラティスK 銀座店", kind: "女性専用・マシンのグループレッスン", price: "マンスリー4メンバー 13,420円", trial: "体験レッスン 0円", access: "有楽町線「銀座一丁目駅」7番出口 徒歩1分 / 銀座線「銀座駅」A13出口 徒歩4分 / JR「有楽町駅」京橋口 徒歩6分", checked: "2026年10月24日（体験）" },
      { name: "BDC PILATES 銀座スタジオ", kind: "マシンのグループレッスン（最大8名）", price: "グループ 月4回 16,280円（税込）", trial: "グループ体験 1,100円（税込・12/28までのキャンペーン・限定15名／通常4,070円）", access: "銀座駅C8出口から徒歩30秒（公式表記）", checked: "2026年12月1日（体験）" },
    ],
  },
  "the-silk-umeda": {
    titleName: "the SILK 大阪梅田店",
    updatedAt: "2026-12-15",
    updatedAtLabel: "2026年12月15日",
    officialCheckedAt: "2026年12月15日",
    rating: { value: 4.7, count: 252, mapsUri: MAPS("13048958104555971534"), fetchedAt: "2026年12月15日", googleName: "ピラティススタジオ the SILK大阪梅田店" },
    geo: { latitude: 34.7064503, longitude: 135.4971359 },
    telephone: "06-7713-0203",
    openingHoursLd: "Mo-Su 07:30-22:00",
    hours: "7:30〜22:00",
    closed: "年末年始（12/29〜1/3）",
    stations: [
      { station: "阪急 大阪梅田駅", walk: "徒歩3分" },
      { station: "大阪メトロ 梅田駅", walk: "徒歩4分" },
      { station: "JR 大阪駅", walk: "徒歩7分" },
    ],
    accessNotes: [
      "公式の最寄駅欄で最も近いのは阪急の大阪梅田駅（徒歩3分）、次いで大阪メトロの梅田駅（徒歩4分）です。",
      "JR を利用する場合、大阪駅から徒歩7分と記載されています。",
      "所在地は北区芝田1丁目の芝田町ビル9階（F・G室）です。",
    ],
    storeIntro: [
      "公式の店舗ページでは、グループレッスンのみの店舗で、パーソナルレッスンは受け付けていないと案内されています。",
      "月会費は公式の料金ページのエリアBの金額（Standard4 月14,370円・税込）で、エリアAの店舗（同 月15,280円）より低く設定されています。",
    ],
    compareAreaSlug: "umeda",
    compareAreaLabel: "梅田",
    compare: [
      { name: "zen place pilates 梅田スタジオ", kind: "マット・マシンのグループ、プライベート", price: "マットグループ月4回 10,450円〜", trial: "体験レッスン 1,000円", access: "梅田駅から徒歩3分" },
      { name: "DAYS PILATES 梅田店", kind: "女性専用・マシンのグループレッスン", price: "月3回 11,180円 / 月4回 12,060円 / 毎日最大2回 15,510円（税込・公式料金ページの割引後価格）", trial: "初回体験 無料（0円・通常5,500円）", access: "東梅田駅から徒歩2分", checked: "2026年10月9日（料金）" },
      { name: "Dr.ピラティス 梅田店", kind: "マンツーマン（パーソナル・マシン／マット）", price: "ライフメイクプラン 月会費21,980円＋1回3,500円（45分）〜／60分を月4回で40,380円（税込）", trial: "体験トレーニング 無料（入会金も0円）", access: "梅田駅・JR大阪駅 徒歩3分", checked: "2026年10月23日（料金）" },
    ],
  },
  "the-silk-yokohama": {
    titleName: "the SILK 横浜店",
    updatedAt: "2026-12-15",
    updatedAtLabel: "2026年12月15日",
    officialCheckedAt: "2026年12月15日",
    rating: { value: 4.7, count: 391, mapsUri: MAPS("11497679162590510613"), fetchedAt: "2026年12月15日", googleName: "ピラティススタジオ the SILK横浜店" },
    geo: { latitude: 35.4662294, longitude: 139.6194301 },
    telephone: "045-534-4155",
    openingHoursLd: "Mo-Su 08:00-21:00",
    hours: "8:00〜21:00",
    closed: "年末年始（12/29〜1/3）",
    stations: [{ station: "相鉄線 横浜駅", walk: "直結" }],
    accessNotes: [
      "公式の最寄駅欄には「相鉄横浜駅直結」と記載されています。",
      "所在地は西区北幸1丁目の日土地横浜西口第一ビル2階です。",
      "横浜駅周辺には、パーソナルレッスン専門の the SILK 横浜パーソナル店（北幸1-2-13 横浜西共同ビル6階）も別にあります。横浜店はグループレッスンのみの店舗です。",
    ],
    storeIntro: [
      "公式の店舗紹介では、大きな窓から日の光が入る開放的なスタジオで、リフォーマーをブラウンカラーに入れ替えたと案内されています。",
      "1コマ50分のグループレッスン（リフォーマーのみ）で、パーソナルレッスンは受け付けていないと案内されています。",
    ],
    compareAreaSlug: "yokohama",
    compareAreaLabel: "横浜",
    compare: [
      { name: "zen place pilates 横浜スタジオ", kind: "マット・マシンのグループ、プライベート（男女とも利用可）", price: "月4回 10,450円〜", trial: "マットグループ初回体験 1,000円（キャンペーン価格・通常3,300円〜）／マシングループ初回体験 3,000円（通常5,000円〜）", access: "横浜市営地下鉄「横浜駅」9番出口 徒歩2分 / JR横浜駅西口 徒歩4分", checked: "2026年11月12日（体験）" },
      { name: "ピラティスK 横浜店", kind: "女性専用・マシンのグループレッスン", price: "月4回 13,420円〜", trial: "体験レッスン 0円", access: "横浜駅西口 徒歩2分（ジョイナス地下街直結）" },
      { name: "CLUB PILATES 横浜店", kind: "マシンのグループレッスン（最大12名・男女とも利用可）", price: "月4回 13,090円／月8回 24,090円／通い放題 37,290円（公式店舗ページ・税表記なし）", trial: "体験レッスン 無料（30分イントロクラス）", access: "横浜駅きた西口 徒歩5分", checked: "2026年10月14日（料金）" },
    ],
  },
  "the-silk-shibuya": {
    titleName: "the SILK 渋谷店",
    updatedAt: "2026-12-15",
    updatedAtLabel: "2026年12月15日",
    officialCheckedAt: "2026年12月15日",
    rating: { value: 4.8, count: 355, mapsUri: MAPS("13817822357582262860"), fetchedAt: "2026年12月15日", googleName: "ピラティススタジオ the SILK渋谷店" },
    geo: { latitude: 35.6623017, longitude: 139.7011945 },
    telephone: "03-6416-5640",
    openingHoursLd: "Mo-Su 07:30-21:00",
    hours: "7:30〜21:00",
    closed: "年末年始（12/29〜1/3）",
    stations: [{ station: "JR 渋谷駅", walk: "徒歩2分" }],
    accessNotes: [
      "公式の最寄駅欄には「JR渋谷駅徒歩2分」と記載されています。",
      "所在地は神南1丁目の渋谷市野ビル6階で、公式の店舗紹介ではビルの最上階と案内されています。",
    ],
    storeIntro: [
      "公式の店舗紹介では、大きな窓から光が入るスタジオで、マシンの台数が多くても圧迫感が少ないと案内されています。",
      "ロッカールームにドリンクサービス、パウダールームにライト付きミラー4台があると紹介されています。",
    ],
    compareAreaSlug: "shibuya",
    compareAreaLabel: "渋谷",
    compare: [
      { name: "zen place pilates 渋谷", kind: "マット・マシンのグループ、プライベート（男女とも利用可）", price: "月4回 10,450円〜", trial: "マットグループ初回体験 1,000円（キャンペーン価格・通常3,300円〜）／マシングループ初回体験 3,000円（通常5,000円〜）", access: "MIYASHITA PARK正面 5F", checked: "2026年11月12日（体験）" },
      { name: "LaLa Pilates 渋谷", kind: "マシンの少人数制グループレッスン", price: "マンスリー3（月3回）11,275円／マンスリー4（月4回）13,640円（税込・1店舗利用）", trial: "初回体験 0円（通常1,000円・初回限定）", access: "渋谷駅「A2」出口から徒歩4分", checked: "2026年12月2日（料金・体験）" },
      { name: "24/7ピラティス 渋谷・南青山店", kind: "女性専用・完全個室のマンツーマン", price: "月2回 14,500円〜 / 月4回 27,000円〜 / 月8回 52,000円〜（税込）", trial: "体験レッスン 無料（説明含め約60分・手ぶらで参加可能）", access: "渋谷駅から徒歩7分" },
    ],
  },
};

// LaLa Pilates 公式「STUDIO」に載っている全6スタジオ。住所・アクセスは各スタジオページ（https://lalaaasha.jp/studio/p_*/）の表記、extra は営業時間と定休日。
// 2026-12-02 に公式から取得。⚠️ 値を手で書き足さない。更新するときは公式を取り直して丸ごと置き換える。
// 池袋は 10月31日からの移転先（スタジオページの表記）。調布は 2026年7月4日移転後の住所（公式のお知らせ /info-p/news-p/513/）。
import type { OfficialStoreList } from './official-store-list-type'

export const LALA_PILATES_OFFICIAL: OfficialStoreList = {
  asOf: '2026年12月2日',
  sourceLabel: 'LaLa Pilates公式 スタジオ一覧',
  sourceUrl: 'https://lalaaasha.jp/pilates/',
  extraLabel: '営業時間・定休日（公式のスタジオページ）',
  accessLabel: '最寄駅・アクセス（公式のスタジオページ）',
  stores: [
    { pref: '東京都', name: 'LaLa Pilates 渋谷', access: '渋谷駅「A2」出口から徒歩4分', address: '東京都渋谷区道玄坂2-25-5 島田ビル5F', url: 'https://lalaaasha.jp/studio/p_shibuya/', extra: '平日 11:00〜20:00／土日祝 9:00〜18:00・定休日：毎週金曜日・祝日（公式の表記どおり）' },
    { pref: '東京都', name: 'LaLa Pilates 池袋', access: '明治通りを挟んだ西武百貨店向かい、1階がドトールのビルの4階（徒歩分の記載なし）', address: '東京都豊島区南池袋1-21-7 イーパートナーズ池袋駅前ビル4F', url: 'https://lalaaasha.jp/studio/p_ikebukuro/', extra: '平日 10:00-13:00/18:00-20:30／土日祝 10:00-16:30・定休日：毎週金曜日' },
    { pref: '東京都', name: 'LaLa Pilates 学芸大学', access: '東急東横線「学芸大学」駅東口から徒歩2分', address: '東京都目黒区鷹番2-20-6 Kh.01 5F', url: 'https://lalaaasha.jp/studio/p_gakugeidai/', extra: '平日 10:00-13:00/18:00-21:00／土日祝 10:00-15:00・定休日：毎週金曜日' },
    { pref: '東京都', name: 'LaLa Pilates 自由が丘', access: '東急東横線「自由が丘」駅正面口から徒歩3分', address: '東京都目黒区自由が丘2-9-15 ユレカビルB1', url: 'https://lalaaasha.jp/studio/p_jiyugaoka/', extra: '平日 10:00-13:00/18:00-21:00／土日祝 10:00-15:00・定休日：毎週木曜日' },
    { pref: '東京都', name: 'LaLa Pilates 吉祥寺', access: 'JR・井の頭線「吉祥寺」駅北口から徒歩3分', address: '東京都武蔵野市吉祥寺本町1-2-7 吉祥寺アルファビル5F-501', url: 'https://lalaaasha.jp/studio/p_kichijoji/', extra: '平日 10:00-13:00/18:00-21:00／土日祝 10:00-15:00・定休日：毎週金曜日' },
    { pref: '東京都', name: 'LaLa Pilates 調布', access: '京王線「調布駅」中央口から徒歩3分', address: '東京都調布市布田1-25-5 増川ビル2F', url: 'https://lalaaasha.jp/studio/p_chofu/', extra: '平日 11:00〜20:00／土日祝 9:00〜18:00・定休日：不定休' },
  ],
}

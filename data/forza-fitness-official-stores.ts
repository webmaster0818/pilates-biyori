// Forzaフィットネススタジオ 公式「店舗一覧」（https://forza-gran.com/studio/）に載っている全11店舗。住所・アクセスは一覧の表記、時間・休館日は各店舗ページ（休館日の記載がない住吉店は公式の体験予約ページの「定期休館日」）の表記どおり。
// 2026-12-06 に公式から取得（HTML コメントで非表示の部分は使わない）。⚠️ 値を手で書き足さない。更新するときは公式を取り直して丸ごと置き換える。
// 同じ合同会社Forza の「Forza ピラティススタジオ」（forza-ps.com）は運営会社の表記を公式サイトで確認できないため含めない。
import type { OfficialStoreList } from './official-store-list-type'

export const FORZA_FITNESS_OFFICIAL: OfficialStoreList = {
  asOf: '2026年12月6日',
  sourceLabel: 'Forzaフィットネススタジオ公式 店舗一覧',
  sourceUrl: 'https://forza-gran.com/studio/',
  extraLabel: '営業時間・休館日（公式の店舗ページの表記）',
  stores: [
    { pref: '東京都', name: 'Forzaフィットネススタジオ 池袋店', access: '池袋駅「東口」から徒歩1分', address: '東京都豊島区南池袋1-19-12 山の手ビル東館 B1階', url: 'https://forza-gran.com/studio/ikebukuro/', extra: '平日 10:00-22:00／土日祝 10:00-18:00（休館日 不定休）' },
    { pref: '東京都', name: 'Forzaフィットネススタジオ 神田店', access: '神田駅「西口」から徒歩2分', address: '東京都千代田区内神田2-9-13 オールビル5階', url: 'https://forza-gran.com/studio/kanda/', extra: '平日 10:00-22:00／土祝 10:00-18:00（休館日 日曜日）' },
    { pref: '東京都', name: 'Forzaフィットネススタジオ 下高井戸店', access: '下高井戸駅「西口」から徒歩2分', address: '東京都世田谷区赤堤4-45-15 赤堤4丁目ビル3階', url: 'https://forza-gran.com/studio/shimotakaido/', extra: '平日 10:00-22:00／土日祝 10:00-18:00（休館日 水曜日）' },
    { pref: '東京都', name: 'Forzaフィットネススタジオ 住吉店', access: '住吉駅「出入口B2」から徒歩2分', address: '東京都江東区毛利2-4-4 ARTラヤマ（アートラヤマ）2F', url: 'https://forza-gran.com/studio/sumiyoshi/', extra: '平日 10:00-22:00／土日祝 10:00-18:00（休館日 不定休）' },
    { pref: '東京都', name: 'Forzaフィットネススタジオ 東北沢店', access: '東北沢駅「東口」から徒歩4分', address: '東京都渋谷区上原3-23-5 オーガストハウス3F', url: 'https://forza-gran.com/studio/higashikitazawa/', extra: '平日 10:00-21:00／土祝 10:00-18:00（休館日 日曜日）' },
    { pref: '東京都', name: 'Forzaフィットネススタジオ 笹塚店', access: '京王線 笹塚駅「南口」から徒歩4分', address: '東京都渋谷区笹塚1-50-1 スポーツクラブエンターテインメントA-1 笹塚店内', url: 'https://forza-gran.com/studio/sasazuka/', extra: '平日 10:00-21:00／土日祝 10:00-18:00（休館日 毎週水曜日・日曜不定休）' },
    { pref: '東京都', name: 'Forzaフィットネススタジオ 瑞江店', access: '瑞江駅「南口」から徒歩1分', address: '東京都江戸川区瑞江2-1-24 K34（ケーサンジュウヨン）302号室', url: 'https://forza-gran.com/studio/mizue/', extra: '平日 10:00-21:00／土日祝 10:00-18:00（休館日 木曜日）' },
    { pref: '千葉県', name: 'Forzaフィットネススタジオ 行徳店', access: '行徳駅「北口」から徒歩1分', address: '千葉県市川市行徳駅前2-16-5 第一吉ビル2階', url: 'https://forza-gran.com/studio/gyotoku/', extra: '平日 10:00-21:00／土祝 10:00-18:00（休館日 日曜日）' },
    { pref: '埼玉県', name: 'Forzaフィットネススタジオ 北浦和店', access: '北浦和駅「西口」から徒歩1分', address: '埼玉県さいたま市浦和区北浦和4丁目3-11 COCOビル4階', url: 'https://forza-gran.com/studio/kitaurawa/', extra: '火〜金 10:00-21:00／土日祝 10:00-18:00（休館日 月曜日）' },
    { pref: '埼玉県', name: 'Forzaフィットネススタジオ 上福岡店', access: '上福岡駅「東口」から徒歩1分', address: '埼玉県ふじみ野市上福岡1-4-3 ユーコート上福岡201号', url: 'https://forza-gran.com/studio/kamifukuoka/', extra: '平日 10:00-21:00／土祝 10:00-18:00（休館日 日曜日）' },
    { pref: '秋田県', name: 'Forzaフィットネススタジオ 秋田店', access: '秋田駅「東口」から車で6分（駐車場6台分）', address: '秋田県秋田市桜3丁目1-41 グラディート12 2階', url: 'https://forza-gran.com/studio/akita/', extra: '平日 10:00-21:00／土祝 10:00-18:00（休館日 日曜日・託児あり 月額1,100円）' },
  ],
}

import Link from 'next/link'
import { Navigation } from '@/components/Navigation'
import { SiteFooter } from '@/components/SiteFooter'
import { StudioCard } from '@/components/StudioCard'
import { RelatedAreas } from '@/components/RelatedAreas'
import { TableOfContents } from '@/components/TableOfContents'
import Script from 'next/script'
import { PriceComparisonTable } from '@/components/PriceComparisonTable'
import { FAQSchema } from '@/components/FAQSchema'
import { BreadcrumbSchema } from '@/components/BreadcrumbSchema'
import ConsultantSection from '@/components/ConsultantSection'



export const metadata = {
  alternates: { canonical: 'https://biyori-pilates.com/area/yokohama/' },
  title: 'ピラティス横浜おすすめ12選人気スタジオの料金プランの比較',
  description: '横浜のおすすめピラティススタジオ12選を比較しています。グループ月4回10,450円〜の料金相場、駅近・女性専用・パーソナル対応のスタジオ情報、体験レッスンの持ち物まで完全網羅しています。',
  keywords: 'ピラティス,横浜,スタジオ,おすすめ,マシンピラティス,体験レッスン,料金,比較',
}

const studios = [
  {
    name: 'zen place pilates 横浜スタジオ',
    officialUrl: 'https://t.felmat.net/fmcl?ak=T98993.1.K142573W.U1357808',
    image: '/images/studios/zen-place-pilates.webp',
    price: '月4回 10,450円〜',
    trial: 'マットグループ初回体験 500円（2027年1月の体験キャンペーン・通常最大3,300円）／マシングループ初回体験 1,000円（通常5,000円）／2026-12-29公式確認',
    trialSource: { url: 'https://www.zenplace.co.jp/studios/pilates-yokohamanisi', checkedAt: '2026-12-27' },
    features: ['マシン完備', '男性利用可', '横浜駅徒歩4分', '全国他店利用可'],
    description: '全国150以上のスタジオを展開する大手ピラティススタジオです。横浜駅西口から徒歩4分の好立地です。マットグループ・リフォーマーグループ・プライベートレッスンと豊富なレッスン形式から選べます。Balanced Body製マシンを完備し、経験豊富なエデュケーターが一人ひとりに合わせた丁寧な指導を提供しています。男性も受講可能です。',
    access: '横浜市営地下鉄「横浜駅」9番出口 徒歩2分 / JR横浜駅西口 徒歩4分',
    address: '神奈川県横浜市西区北幸2-1-22 永岡ビル 2階',
    popularPlan: {
      name: 'マットグループ月4回',
      description: 'マットピラティスのグループレッスンです。初心者から経験者まで対応しています。全国のzen placeスタジオで他店利用可能です。',
      price: '月4回 10,450円（税込）',
    },
    options: [
      'マットグループフリー（月額16,940円）',
      'リフォーマーグループ月4回（月額15,400円）',
      'リフォーマーグループ月8回（月額25,300円）',
      'プライベート月4回（月額38,280円）',
    ],
    userProfile: {
      ageRange: '30代〜50代が中心（全体の75%）',
      purpose: ['姿勢改善', '体幹強化', 'リラックス', '健康維持'],
    },
    basicInfo: {
      hours: '平日 8:00〜21:00 / 土日祝 8:00〜17:00',
      closed: '不定休',
      facilities: ['リフォーマー', 'トラピーズテーブル', 'コンボチェア', '男女別更衣室', 'ロッカー'],
    },
  },
  {
    name: 'ピラティスK 横浜店',
    officialUrl: 'https://t.afi-b.com/visit.php?a=O11543l-G384824n&p=E9887623',
    image: '/images/studios/pilates-k.webp',
    price: '月4回 13,420円〜',
    trial: '体験レッスン 0円',
    features: ['女性専用', 'マシン専門', '横浜駅徒歩2分', '音楽レッスン'],
    description: '女性専用のマシンピラティス専門スタジオです。横浜駅西口から徒歩2分、ジョイナス地下街直結で雨の日も便利なアクセスです。音楽に合わせたグループレッスンが特徴で、お腹・お尻・二の腕・脚・背中の部位に特化したボディメイクプログラムが17種類と充実しています。カジュアルかつスタイリッシュな店内で楽しくピラティスを続けられます。',
    access: '横浜駅西口 徒歩2分（ジョイナス地下街直結）',
    address: '神奈川県横浜市西区北幸1丁目1-8 エキニア横浜 5F',
    popularPlan: {
      name: 'マンスリー4メンバー（月4回）',
      description: '平日・土日祝いつでも受講可能です。お好きな時間で受講できる人気プランです。',
      price: '月4回 13,420円（税込）+ 施設維持費825円',
    },
    options: [
      'マンスリー8メンバー（月8回 16,170円）',
      'マンスリープレミアムメンバー（毎日2レッスン 18,920円）',
      '追加受講（1回 2,200円）',
    ],
    userProfile: {
      ageRange: '20代〜40代が中心（全体の80%）',
      genderRatio: '女性100%（女性専用）',
      purpose: ['ボディメイク', 'ダイエット', '姿勢改善', 'ストレス解消'],
    },
    basicInfo: {
      hours: '月・水・金 10:00-15:00/17:30-22:00、火・木 9:30-16:00/17:30-22:00、土・祝 9:30-20:00、日 9:30-18:30',
      closed: '毎月第1月曜日',
      facilities: ['リフォーマーマシン', 'ロッカー', 'パウダールーム', 'ウォーターサーバー', 'レンタルウェア'],
    },
  },
  {
    name: 'ルルト 横浜店', officialUrl: 'https://t.felmat.net/fmcl?ak=L12015F.1.E165311J.U1357808',
    image: '/images/studios/luluto.webp',
    price: '月4回 38,400円（完全パーソナル）',
    trial: '初回体験 期間限定5,000円（45分・公式の店舗ページ 2026年12月5日確認）',
    features: ['理学療法士監修', '完全マンツーマン', '横浜駅西口エリア', '本格マシン完備'],
    description: '理学療法士監修の完全マンツーマンプライベートピラティススタジオです。横浜駅西口側の神奈川区鶴屋町にあります。「鍛える」ではなく「整える」ピラティスをテーマに、リフォーマー・キャデラック・チェアなど本格マシンを完備しています。20代から60代以上まで幅広い年齢層に対応し、身体の不調改善や姿勢矯正に特化した指導を提供します。体験当日入会で入会金22,000円が無料です。',
    access: '横浜駅西口・神奈川駅が最寄り（徒歩分数は公式ページ内で「西口から徒歩8分」と「徒歩5分」の2通りの記載があるため、公式でご確認ください）',
    address: '神奈川県横浜市神奈川区鶴屋町3丁目28-3 松原ダイヤモンドマンション 202号室',
    popularPlan: {
      name: '月4回（公式のおすすめ）',
      description: '理学療法士監修のマンツーマン指導です。1回あたり9,600円です（公式の店舗ページ・2026年10月28日確認）。',
      price: '月額 38,400円',
    },
    options: [
      '月3回 29,700円（1回9,900円）',
      '月6回 55,800円（1回9,300円）',
      '月8回 72,000円（1回9,000円）',
      '入会金 22,000円（体験当日入会で無料）',
      'リフォーマー・キャデラック・チェア完備',
      '完全プライベート空間',
    ],
    userProfile: {
      ageRange: '20代〜60代以上（幅広い年齢層）',
      purpose: ['身体の不調改善', '姿勢矯正', 'リハビリ', '健康維持'],
    },
    basicInfo: {
      hours: '9:00〜21:00（電話受付は9:30〜17:00）',
      closed: '不定休',
      facilities: ['リフォーマー', 'キャデラック', 'チェア', '完全プライベート空間'],
    },
  },
  {
    name: 'ルルト 横浜2号店', officialUrl: 'https://t.felmat.net/fmcl?ak=L12015F.1.E165311J.U1357808',
    image: '/images/studios/luluto.webp',
    price: '月4回 38,400円（完全パーソナル）',
    trial: '初回体験 平日限定1,000円（45分・土日祝は5,000円／公式の店舗ページ 2026年10月30日確認）',
    features: ['理学療法士監修', '完全マンツーマン', '横浜駅東口 徒歩3分', '本格マシン完備'],
    description: '理学療法士監修の完全マンツーマンのマシンピラティススタジオ「ルルト」の横浜2号店です。横浜駅東口から徒歩3分、西区高島の神奈川県印刷会館3階にあります。リフォーマー・キャデラック・チェアなどのマシンを使い、一人ひとりの身体に合わせてレッスンを組み立てます。初回体験は平日限定1,000円・土日祝5,000円（各45分）、体験日の入会で入会金22,000円が無料です（公式の店舗ページ・2026年10月27日確認）。',
    access: 'JR「横浜駅」東口 徒歩3分',
    address: '神奈川県横浜市西区高島2丁目10-20 神奈川県印刷会館 3階',
    popularPlan: {
      name: '月4回（公式のおすすめ）',
      description: '理学療法士監修のマンツーマン指導です。1回あたり9,600円です。',
      price: '月額 38,400円',
    },
    options: [
      '月3回 29,700円（1回9,900円）',
      '月6回 55,800円（1回9,300円）',
      '月8回 72,000円（1回9,000円）',
      '初回体験 平日限定1,000円／土日祝5,000円（各45分・同業者は5,000円）',
      '入会金 22,000円（体験日の入会で無料）',
    ],
    basicInfo: {
      hours: '9:00〜21:00',
      closed: '公式サイトでご確認ください',
      facilities: ['リフォーマー', 'キャデラック', 'チェア', '駐車場なし（近隣コインパーキング）'],
    },
  },
  {
    name: 'the SILK 横浜店',
    officialUrl: 'https://t.felmat.net/fmcl?ak=X10489B.1.E162842X.U1357808',
    image: '/images/studios/the-silk.webp',
    price: '月3回 13,280円〜',
    trial: '体験レッスン 0円（50分・手ぶらで参加可能）',
    features: ['女性専用', 'マシン専門', '横浜駅徒歩3分', 'おしゃれ空間'],
    description: '女性専用マシンピラティス専門スタジオです。JR横浜駅西口から徒歩3分、横浜市営ブルーライン9番出口すぐの好立地です。自然光が入る開放的でおしゃれなスタジオデザインが特徴です。プロフェッショナルグレードのリフォーマーマシンを使用し、音楽に合わせた50分のグループレッスンで楽しくボディメイクを目指せます。レンタル・ヘアスタイリングツール完備で手ぶらで通えます。',
    access: 'JR横浜駅西口 徒歩3分 / 横浜市営ブルーライン9番出口すぐ',
    address: '神奈川県横浜市西区北幸1丁目7-6 日土地横浜西口第一ビル 2階',
    popularPlan: {
      name: 'Standard4（月4回）',
      description: '月4回の標準プランです。プロフェッショナルグレードのリフォーマーで本格レッスンです。',
      price: '月4回 15,280円（税込）+ 施設利用料700円',
    },
    options: [
      'Light3（月3回 13,280円）',
      'Full Day（平日デイタイム無制限 19,280円）',
      'Full（無制限 22,280円）',
      'レンタル（ウェア・タオル・ソックスあり）',
    ],
    userProfile: {
      ageRange: '20代〜40代が中心（全体の80%）',
      genderRatio: '女性100%（女性専用）',
      purpose: ['ボディメイク', '姿勢改善', 'ダイエット', 'リフレッシュ'],
    },
    basicInfo: {
      hours: '8:00〜21:00',
      closed: '年末年始（12/29〜1/3）',
      facilities: ['リフォーマーマシン', '更衣室', 'ウォーターサービス', 'レンタルウェア・タオル・ソックス', 'ヘアスタイリングツール'],
    },
  },
  {
    name: 'CLUB PILATES 横浜店',
    officialUrl: 'https://af.moshimo.com/af/c/click?a_id=5805739&p_id=4728&pc_id=12432&pl_id=74527',
    image: '/images/studios/club-pilates.webp',
    price: '月4回 13,090円／月8回 24,090円／通い放題 37,290円（公式店舗ページ・税表記なし）',
    trial: '体験レッスン 無料（30分イントロクラス）',
    features: ['世界最大級', '15種類の器具', '横浜駅徒歩5分', '男性利用可'],
    description: '世界最大級のマシンピラティスブランドです。横浜駅きた西口から徒歩5分です。最大12名の少人数制グループレッスンで、リフォーマー・スプリングボード・TRX・チェア・Bosuなど15種類のマシン・器具を1人1台完備しています。資格保持インストラクターのみ在籍し、初級から上級まで多様なクラスを提供しています。男性も受講可能です。',
    access: '横浜駅きた西口 徒歩5分',
    address: '神奈川県横浜市神奈川区鶴屋町1-8-1 ALPS横浜ビル 2F',
    popularPlan: {
      name: '月4回プラン',
      description: '15種類の器具を使った本格グループレッスンです。初級〜上級まで多彩なクラスから選択可能です。',
      price: '月4回 13,090円（税表記なし）',
    },
    options: ['月8回 24,090円', '通い放題 37,290円', '入会金 5,500円（税込）・事務手数料 2,200円（税込）', '2027年3月分から月4回 14,190円・月8回 26,290円・通い放題 40,590円に改定（税込）', '料金は公式の店舗ページ（2027年1月2日確認）'],
    userProfile: {
      ageRange: '20代〜50代が中心（全体の75%）',
      purpose: ['体幹強化', '姿勢改善', 'ボディメイク', 'パフォーマンス向上'],
    },
    basicInfo: {
      hours: '月・火・木・金 7:00-21:00 / 水 8:00-21:00 / 土日 7:00-18:30',
      closed: '不定休',
      facilities: ['リフォーマー', 'スプリングボード', 'TRX', 'チェア', 'Bosu', 'プライベートルーム'],
    },
  },
  {
    name: 'lafimo 横浜東口店',
    image: '/images/studios/lafimo-yokohama.webp',
    price: 'デイ月4回 8,800円／月4回 10,560円／月8回 16,896円（税込）',
    trial: '体験レッスンあり（料金は公式サイトでご確認ください）',
    features: ['少人数制', 'ホットヨガ併設', '横浜駅徒歩5分', 'SPA利用可'],
    description: '少人数制マシンピラティスとホットヨガの複合スタジオです。横浜駅きた東口から徒歩5分、横浜ベイクォーターから徒歩2分です。ピラティスとホットヨガの組み合わせプランが特徴で、SPA施設利用込みです。マンツーマンのライフスタイルカウンセリング付きで、運動だけでなく生活全体をサポートしています。タオル・ウェアレンタル・水素水サービス込みで手ぶらで通えます。',
    access: '横浜駅きた東口 徒歩5分 / 横浜ベイクォーター 徒歩2分',
    address: '神奈川県横浜市神奈川区栄町5-1 横浜ポートサイドレイナ 1F',
    popularPlan: {
      name: 'ピラティス&SPA 月4回',
      description: '少人数制マシンピラティス月4回+SPA施設利用です。タオル・水素水サービス込みです。',
      price: '月4回 10,560円（税込）',
    },
    options: ['デイ（10:00〜18:00）月4回 8,800円', 'ピラティス&SPA 月6回 14,256円／月8回 16,896円', 'ピラティス&ホットヨガ+SPA（11,660円）', 'プレミアムプラン 各4回（16,610円）'],
    userProfile: {
      ageRange: '20代〜40代が中心（全体の80%）',
      purpose: ['ボディメイク', 'リラックス', 'ダイエット', '美容'],
    },
    basicInfo: {
      hours: '平日 10:00〜22:00 / 土日 9:00〜21:00 / 祝日 10:00〜21:00',
      closed: '毎月15日',
      facilities: ['マシンピラティス設備', 'ホットヨガスタジオ', 'SPA施設', 'タオルサービス', 'ウェアレンタル', '水素水サービス'],
    },
  },
  {
    name: 'ピラティス&ジム 1to1 横浜店',
    officialUrl: 'https://px.a8.net/svt/ejp?a8mat=45E3Q1+1E0H4Y+5G1I+5YJRM',
    image: '/images/studios/pilates-gym-1to1.webp',
    price: '1回 6,600円〜（40分）',
    trial: '体験レッスン 0円（通常5,500円）',
    features: ['女性専用', '完全個室', 'ハイブリッド型', '入会金無料'],
    description: '女性専用・完全個室のパーソナルジムです。JR横浜駅北西口から徒歩5分です。マシンピラティスとウェイトトレーニングを組み合わせた「ハイブリッド型」で、効率的なボディメイクを実現しています。朝7時から夜23時まで営業で、忙しい方にも最適です。レンタルウェア・シューズが無料で入会金も無料のため、始めやすい料金設定です。ダイエットコースではLINEでの栄養指導も提供しています。',
    access: 'JR横浜駅 北西口 徒歩5分 / 西口 徒歩6分',
    address: '神奈川県横浜市神奈川区鶴屋町3丁目29-9 タクエー横浜西口第六ビル 8F Bフロア',
    popularPlan: {
      name: '60分セッション',
      description: 'マシンピラティス×ウェイトのハイブリッドパーソナルトレーニングです。完全個室で集中しています。',
      price: '1回 9,900円（税込）',
    },
    options: [
      '40分セッション（6,600円）',
      '80分セッション（13,200円・ストレッチ&マッサージ付き）',
      'ダイエットコース 2ヶ月16回（179,685円・LINE栄養指導付き）',
      'レンタルウェア・シューズ無料',
    ],
    userProfile: {
      ageRange: '20代〜40代が中心（全体の85%）',
      genderRatio: '女性100%（女性専用）',
      purpose: ['ダイエット', 'ボディメイク', '体力向上', '姿勢改善'],
    },
    basicInfo: {
      hours: '7:00〜23:00',
      closed: '不定休',
      facilities: ['マシンピラティス器具', 'ウェイトトレーニング機器', '完全個室', 'カウンセリングルーム'],
    },
  },
  {
    name: 'Dr.ピラティス 横浜店',
    officialUrl: 'https://t.felmat.net/fmcl?ak=Z11979O.1.Z164554L.U1357808',
    image: '/images/studios/dr-pilates.webp',
    price: '月4回(45分) 29,700円〜 / 月4回(60分) 39,600円〜',
    trial: '体験トレーニング 無料（入会金も0円・公式の店舗ページ・2026年12月27日確認）',
    features: ['マンツーマン（パーソナル）', 'マシン・マット両対応', '医師推奨パーソナルジムNo.1受賞'],
    description: '医師推奨のパーソナルジム受賞歴を持つDr.トレーニング系列のパーソナルピラティススタジオです。マシン・マット両対応のマンツーマン指導で、姿勢改善やボディメイクを目指せます。横浜駅きた西口から徒歩3分で、営業時間は9:00〜22:00です。月8回は45分57,600円、60分76,800円です。',
    access: '「横浜駅」きた西口 徒歩3分',
    address: '神奈川県横浜市神奈川区鶴屋町2-12-10 千菊ビル1F',
  },
  {
    name: 'the SILK 横浜パーソナル店',
    officialUrl: 'https://t.felmat.net/fmcl?ak=X10489B.1.E162842X.U1357808',
    image: '/images/studios/the-silk.webp',
    price: 'パーソナル月2回 22,000円〜（税込）',
    priceList: ['Private 2（月2回）22,000円／Private 3（月3回）29,700円／Private 4（月4回）37,400円／Private 6（月6回）56,100円（税込・公式の店舗ページ 2026年11月13日確認）'],
    trial: 'パーソナル初回体験（50分）2,000円（税込・期間限定）',
    features: ['女性専用', 'マシンピラティス専門', 'パーソナル専門（グループなし）'],
    description: 'the SILK のパーソナル（マンツーマン）専門店です。公式FAQでは、横浜パーソナル店ではグループレッスンは受講できず、グループは近くの店舗（the SILK 横浜店など）を案内しています。営業 10:00〜19:00・定休は年末年始。JR横浜駅から徒歩3分です（情報引用元: the SILK公式サイト 横浜パーソナル店 the-silk.co.jp/studios/kanagawa/yokohamapersonal/・2026年11月13日確認）。',
    access: '横浜駅から徒歩3分',
    address: '神奈川県横浜市西区北幸1-2-13 横浜西共同ビル6階',
  },
  {
    name: 'Pilates Mee横浜店',
    officialUrl: 'https://t.felmat.net/fmcl?ak=F10273P.1.9146255O.U1357808',
    image: '/images/studios/pilates-mee.webp',
    price: 'セミパーソナル月4回 19,800円 / パーソナル月4回 39,600円（税込）',
    priceList: ['体験レッスン無料', 'セミパーソナル：月2回 11,000円／月4回 19,800円／通い放題 37,500円（税込）', 'パーソナル：月2回 22,000円／月4回 39,600円／月8回 70,400円（税込）'],
    trial: '体験レッスン無料',
    features: ['女性専用', 'マシンピラティス専門', '最大3名セミパーソナル＋完全パーソナル'],
    description: '女性専用のマシンピラティス専門スタジオです。1セッション最大3名のセミパーソナル形式で、グループより手厚くパーソナルより通いやすい価格帯が特徴です。横浜駅から徒歩5分です。',
    access: '横浜駅 徒歩5分',
    address: '〒221-0834 神奈川県横浜市神奈川区台町9-13 ルックハイツ横浜台町 502',
    userProfile: {
      ageRange: '20代〜40代が中心',
      genderRatio: '女性100%（女性専用）',
      purpose: ['ボディメイク', '姿勢改善', '柔軟性向上', 'ダイエット'],
    },
    basicInfo: {
      hours: '9:00〜21:15',
      closed: '不定休',
      facilities: ['女性専用トイレ', '着替えスペース', '全身鏡'],
    },

  },
  {
    name: 'Dee Pilates 横浜店',
    officialUrl: 'https://t.afi-b.com/visit.php?a=S16521f-A540670S&p=E9887623',
    price: '月4回 33,600円（税込・マンツーマン50分）',
    trial: '無料（60分・おひとり様1回）',
    features: ['完全マンツーマン', 'マシン&マット', '男性も利用可', '横浜駅徒歩4分'],
    description: 'トーキョーフィットネス株式会社が運営する、マンツーマン専門のパーソナルピラティスです。50分のレッスンで、リフォーマーなどのマシンとマットを組み合わせます。個室のレンタルスタジオ（STUDIO FLAG 4号店）を使って指導します。料金は全店共通で、月1回9,900円〜月8回52,800円（税込）です（2026年11月27日 公式サイトで確認）。',
    access: '「横浜駅」徒歩4分',
    address: '神奈川県横浜市西区高島2-11-2 スカイメナー横浜725号室（STUDIO FLAG 4号店を利用）',
    popularPlan: {
      name: '月額会員 月4回',
      description: '50分のマンツーマンレッスンを月4回受けるプランです（1回あたり8,400円）。',
      price: '月4回 33,600円（税込）',
    },
    options: [
      '月1回 9,900円／月2回 18,800円／月8回 52,800円（税込）',
      'チケット 4回 48,400円（有効3ヶ月）〜16回 140,800円（有効6ヶ月）',
      'インストラクター指名料 1回550円〜3,300円（指名なしは追加料金なし）',
      '入会時の費用は無料体験のときに案内（公式サイトに金額の記載なし）',
      '入会時は初月分と翌月分の会費を先払い（初月会費無料のキャンペーンは2026年12月31日まで。公式の表示は12月31日までのまま・2027年1月1日確認）',
    ],
    userProfile: {
      genderRatio: '男女とも利用可（公式に「男性のお客様も多数」と記載）',
    },
    basicInfo: {
      hours: '6:00〜22:00（日曜のみ18:00まで）',
      closed: '公式サイトに記載なし',
      facilities: ['個室（レンタルスタジオ）', 'ウェア・靴下のレンタルなし'],
    },
  },
]

const faqs = [
  {
    question: 'ピラティス初心者でも大丈夫ですか？',
    answer: '問題ありません。横浜エリアのピラティススタジオのほとんどが初心者向けのレッスンを用意しています。インストラクターが基礎から指導するため、運動が苦手な方でも始めやすい環境です。',
  },
  {
    question: 'マットピラティスとマシンピラティスの違いは？',
    answer: 'マットピラティスは自重を使ったエクササイズで、マシンピラティスは専用マシン（リフォーマーなど）を使ったトレーニングです。マシンは負荷を調整しやすく、初心者におすすめです。マットは場所を選ばず、自宅でも続けやすい点が特徴です。',
  },
  {
    question: '横浜のピラティススタジオの料金相場は？',
    answer: 'グループ月4回は、lafimo 横浜東口店が10,560円（10〜18時のデイプランは8,800円）、zen place のマットが10,450円、CLUB PILATES が13,090円、ピラティスK が13,420円、the SILK が15,280円です。マンツーマンの月4回は、Dr.ピラティスの45分29,700円〜ルルトの38,400円、都度払いは 1to1 の40分6,600円〜です。体験は0円〜5,000円です（2026年12月27日 各公式で確認）。',
  },
  {
    question: 'どのくらいの頻度で通えばいいですか？',
    answer: 'ピラティス初心者は週1〜2回（月4〜8回）がおすすめです。慣れてきたら週2〜3回に増やすと効果を実感しやすくなります。大切なのは継続することです。無理のないペースで長く続けることが、目標達成への近道です。',
  },
  {
    question: 'ピラティスで痩せますか？',
    answer: 'ピラティスにはダイエット効果が期待できます。インナーマッスルを鍛えることで基礎代謝が上がり、太りにくい体質づくりにつながります。ただし即効性はないので、最低でも2〜3ヶ月は継続することが大切です。食事管理を並行すると、より効果的です。',
  },
  {
    question: '体験レッスンは何を持っていけばいいですか？',
    answer: '基本的には、動きやすい服装（Tシャツ、レギンスなど）と飲み物があれば問題ありません。マットやタオルは、スタジオでレンタルできる場合が一般的です。the SILKやlafimo横浜東口店などは手ぶらで参加可能の体験レッスンも実施しています。',
  },
  {
    question: 'ピラティスとヨガの違いは何ですか？',
    answer: 'ピラティスは体幹（コア）を鍛えることに特化したエクササイズです。ヨガは柔軟性と精神的なリラックスを重視します。ピラティスは筋力強化、ヨガは心身のバランスを整えることが主な目的です。目的に合わせてお選びください。',
  },
  {
    question: 'ピラティスで肩こりや腰痛は改善しますか？',
    answer: '改善が期待できます。ピラティスは姿勢改善に効果的で、正しい姿勢を身につけることで肩こりや腰痛の根本原因を解消できます。特にルルト横浜店は理学療法士監修で、身体の不調改善に特化した指導を提供しています。',
  },
  {
    question: 'ピラティスはどのくらいで効果が出ますか？',
    answer: 'ピラティスの効果を実感し始めるのは、2ヶ月を過ぎた頃が目安とされています。すぐに変化が表れなくても、最低2ヶ月は継続することをおすすめします。',
  },
  {
    question: 'パーソナルとグループ、どちらがおすすめですか？',
    answer: 'それぞれに利点があります。パーソナルは一人ひとりに合わせた指導で効果が出やすく、短期間で結果を出したい方におすすめです。グループは料金を抑えやすく、ほかの参加者と一緒に続けられる点が利点です。まずは体験レッスンで両方を試すことをおすすめします。',
  },
]

export default function YokohamaPage() {
  return (
    <>
      <FAQSchema faqs={faqs} />
      <Navigation />
      <BreadcrumbSchema items={[
        { name: 'ホーム', url: 'https://biyori-pilates.com/' },
        { name: '地域別', url: 'https://biyori-pilates.com/area/' },
        { name: '横浜', url: 'https://biyori-pilates.com/area/yokohama/' },
      ]} />

      <main className="pt-20 bg-white">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-warm-50 to-warm-100 py-12 md:py-16">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="text-warm-400 text-xs mb-2">更新日 @2027年01月01日</p>
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-warm-900 mb-4">
              ピラティス横浜おすすめ12選<br className="hidden md:block" />
              人気スタジオの料金プランの比較
            </h1>
          </div>
        </section>

        {/* Breadcrumbs */}
        <section className="bg-white py-3 border-b border-warm-100">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <nav className="text-sm text-warm-400">
              <Link href="/" className="hover:text-warm-800 transition">ホーム</Link>
              {' > '}
              <Link href="/area/" className="hover:text-warm-800 transition">地域別</Link>
              {' > '}
              <span className="text-warm-600">横浜</span>
            </nav>
          </div>
        </section>

        <section className="py-8 bg-white" id="quick-table"><div className="max-w-5xl mx-auto px-6 lg:px-8"><h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-4 text-center">横浜のピラティス早見表（料金・体験・場所）</h2><div className="bg-warm-50 border-l-4 border-warm-700 p-4 mb-5 text-sm text-warm-800 leading-relaxed space-y-2"><p className="font-bold">料金の答え（2026年12月27日に各公式ページで確認）</p><p>グループレッスン月4回は、<strong>lafimo 横浜東口店のデイプラン（10〜18時）8,800円が最安</strong>です。夜や土日も使えるプランでは、zen place のマット10,450円、lafimo 10,560円、CLUB PILATES 13,090円、ピラティスK 13,420円、the SILK 15,280円の順です。</p><p>マンツーマンの月4回は、Dr.ピラティスの45分 29,700円、Dee Pilates 33,600円、the SILK 横浜パーソナル店 37,400円、ルルト 38,400円です。体験が0円の店は、ピラティスK・the SILK・CLUB PILATES・1to1・Dr.ピラティス・Pilates Mee・Dee Pilates の7店です。</p></div>
          <div className="overflow-x-auto"><table className="w-full min-w-[760px] text-sm border-collapse"><thead><tr className="bg-warm-800 text-white"><th className="px-4 py-3 text-left whitespace-nowrap">スタジオ</th><th className="px-4 py-3 text-left whitespace-nowrap">体験</th><th className="px-4 py-3 text-left whitespace-nowrap">月額・回数の料金</th><th className="px-4 py-3 text-left whitespace-nowrap">形式</th><th className="px-4 py-3 text-left whitespace-nowrap">場所・営業時間</th></tr></thead><tbody>
            <tr className="border-b border-warm-200"><td className="px-4 py-3 font-medium">lafimo 横浜東口店</td><td className="px-4 py-3">公式サイトで確認</td><td className="px-4 py-3">デイ 月4回 8,800円／月4回 10,560円／月6回 14,256円／月8回 16,896円（税込）</td><td className="px-4 py-3">少人数のマシン・ホットヨガ併設</td><td className="px-4 py-3">きた東口 徒歩5分／平日 10:00〜22:00・土日 9:00〜21:00・毎月15日休</td></tr>
            <tr className="border-b border-warm-200 bg-warm-50"><td className="px-4 py-3 font-medium">zen place pilates 横浜</td><td className="px-4 py-3">マット 500円／マシン 1,000円（2027年1月のキャンペーン価格）</td><td className="px-4 py-3">マット 月4回 10,450円／通い放題 16,940円、マシン 月4回 15,400円（税込）</td><td className="px-4 py-3">マット・マシンのグループ、プライベート・男女可</td><td className="px-4 py-3">横浜駅西口 徒歩4分／平日 8:00〜21:00・土日祝 8:00〜17:00</td></tr>
            <tr className="border-b border-warm-200"><td className="px-4 py-3 font-medium">CLUB PILATES 横浜店</td><td className="px-4 py-3">0円（30分）</td><td className="px-4 py-3">月4回 13,090円／月8回 24,090円／通い放題 37,290円（公式に税表記なし）。2027年3月分から月4回 14,190円・月8回 26,290円・通い放題 40,590円（税込・2027年1月2日確認）</td><td className="px-4 py-3">マシンのグループ・男女可</td><td className="px-4 py-3">きた西口 徒歩5分／平日 7:00〜21:00（水曜 8:00〜）・土日 7:00〜18:30</td></tr>
            <tr className="border-b border-warm-200 bg-warm-50"><td className="px-4 py-3 font-medium">ピラティスK 横浜店</td><td className="px-4 py-3">0円</td><td className="px-4 py-3">月4回 13,420円／月8回 16,170円（税込）。別に施設維持費 月825円</td><td className="px-4 py-3">マシンのグループ・女性専用</td><td className="px-4 py-3">西口 徒歩2分／平日 〜22:00・土祝 9:30〜20:00・日 9:30〜18:30・第1月曜休</td></tr>
            <tr className="border-b border-warm-200"><td className="px-4 py-3 font-medium">the SILK 横浜店</td><td className="px-4 py-3">0円（50分）</td><td className="px-4 py-3">月3回 13,280円／月4回 15,280円／平日昼の通い放題 19,280円／通い放題 22,280円。別に施設利用料 月700円</td><td className="px-4 py-3">マシンのグループ・女性専用</td><td className="px-4 py-3">西口 徒歩3分／8:00〜21:00</td></tr>
            <tr className="border-b border-warm-200 bg-warm-50"><td className="px-4 py-3 font-medium">Pilates Mee 横浜店</td><td className="px-4 py-3">0円</td><td className="px-4 py-3">セミパーソナル 月2回 11,000円／月4回 19,800円／通い放題 37,500円、パーソナル 月4回 39,600円（税込）</td><td className="px-4 py-3">3名までのセミパーソナル・個別・女性専用</td><td className="px-4 py-3">横浜駅 徒歩5分／9:00〜21:15</td></tr>
            <tr className="border-b border-warm-200"><td className="px-4 py-3 font-medium">ピラティス&amp;ジム 1to1 横浜店</td><td className="px-4 py-3">0円（通常5,500円）</td><td className="px-4 py-3">40分 6,600円／60分 9,900円／80分 13,200円（税込）</td><td className="px-4 py-3">マンツーマン・女性専用</td><td className="px-4 py-3">北西口 徒歩5分／7:00〜23:00</td></tr>
            <tr className="border-b border-warm-200 bg-warm-50"><td className="px-4 py-3 font-medium">Dr.ピラティス 横浜店</td><td className="px-4 py-3">0円</td><td className="px-4 py-3">45分 月4回 29,700円／月8回 57,600円、60分 月4回 39,600円／月8回 76,800円</td><td className="px-4 py-3">マンツーマン</td><td className="px-4 py-3">きた西口 徒歩3分／9:00〜22:00</td></tr>
            <tr className="border-b border-warm-200"><td className="px-4 py-3 font-medium">Dee Pilates 横浜店</td><td className="px-4 py-3">0円（60分）</td><td className="px-4 py-3">月1回 9,900円／月2回 18,800円／月4回 33,600円／月8回 52,800円（税込）</td><td className="px-4 py-3">50分のマンツーマン・男女可</td><td className="px-4 py-3">横浜駅 徒歩4分</td></tr>
            <tr className="border-b border-warm-200 bg-warm-50"><td className="px-4 py-3 font-medium">the SILK 横浜パーソナル店</td><td className="px-4 py-3">2,000円（50分）</td><td className="px-4 py-3">月2回 22,000円／月3回 29,700円／月4回 37,400円（税込）</td><td className="px-4 py-3">マンツーマン・女性専用</td><td className="px-4 py-3">横浜駅 徒歩3分／10:00〜19:00</td></tr>
            <tr className="border-b border-warm-200"><td className="px-4 py-3 font-medium">ルルト 横浜店・横浜2号店</td><td className="px-4 py-3">横浜店 5,000円／2号店 平日 1,000円・土日祝 5,000円</td><td className="px-4 py-3">月3回 29,700円／月4回 38,400円／月6回 55,800円／月8回 72,000円</td><td className="px-4 py-3">理学療法士監修のマンツーマン</td><td className="px-4 py-3">2号店は東口 徒歩3分／9:00〜21:00</td></tr>
          </tbody></table></div>
          <p className="text-xs text-warm-500 mt-3 leading-relaxed">入会金や初期費用は別にかかる店があります。出典：<a href="https://lafimo.jp/yokohama_higashiguchi/" target="_blank" rel="noopener noreferrer" className="underline">lafimo 横浜東口店</a>／<a href="https://www.zenplace.co.jp/studios/pilates-yokohamanisi" target="_blank" rel="noopener noreferrer" className="underline">zen place 横浜</a>／<a href="https://www.zenplace.co.jp/price" target="_blank" rel="noopener noreferrer" className="underline">zen place 料金</a>／<a href="https://clubpilates.co.jp/studio/yokohama/" target="_blank" rel="noopener noreferrer" className="underline">CLUB PILATES 横浜店</a>／<a href="https://pilates-k.jp/studio/kanagawa/yokohama" target="_blank" rel="noopener noreferrer" className="underline">ピラティスK 横浜店</a>／<a href="https://the-silk.co.jp/studios/kanagawa/yokohamapersonal/" target="_blank" rel="noopener noreferrer" className="underline">the SILK 横浜パーソナル店</a>／<a href="https://azure-collaboration.co.jp/price/" target="_blank" rel="noopener noreferrer" className="underline">1to1 料金</a>／<a href="https://drpilates.drtraining.jp/location/yokohama/" target="_blank" rel="noopener noreferrer" className="underline">Dr.ピラティス 横浜店</a></p>
        </div></section>
        <TableOfContents areaName="横浜" studioNames={[...studios].sort((a,b)=>(((b as any).officialUrl||'').includes('felmat')?1:0)-(((a as any).officialUrl||'').includes('felmat')?1:0)).map((s) => s.name)} />

        {/* Introduction */}
        <section className="py-12 bg-white">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="text-warm-600 leading-relaxed mb-8">
              本ページでは、横浜エリアでおすすめのピラティススタジオ12選をまとめました。
            </p>
            <div className="bg-warm-50 border-l-4 border-warm-400 p-6 mb-8">
              <h2 className="text-lg font-bold text-warm-900 mb-4">このような方におすすめです</h2>
              <ul className="space-y-2 text-warm-700">
                <li className="flex items-start">
                  <span className="text-warm-400 mr-2">✓</span>
                  <span>横浜でピラティススタジオを探している</span>
                </li>
                <li className="flex items-start">
                  <span className="text-warm-400 mr-2">✓</span>
                  <span>マシンピラティスを体験してみたい</span>
                </li>
                <li className="flex items-start">
                  <span className="text-warm-400 mr-2">✓</span>
                  <span>体験レッスンが安いスタジオを知りたい</span>
                </li>
                <li className="flex items-start">
                  <span className="text-warm-400 mr-2">✓</span>
                  <span>複数路線利用できるスタジオがいい</span>
                </li>
                <li className="flex items-start">
                  <span className="text-warm-400 mr-2">✓</span>
                  <span>料金プランを比較したい</span>
                </li>
              </ul>
            </div>
            <p className="text-warm-600 leading-relaxed">
              以下では、各スタジオの料金・体験レッスン・特徴をご紹介します。
            </p>
          </div>
        </section>

        <PriceComparisonTable studios={studios} areaName="横浜" />

        {/* Studios List */}
        <section className="py-16 bg-warm-50" id="studios">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">
              横浜のおすすめピラティススタジオ12選
            </h2>
            <div className="space-y-8">
              {[...studios].sort((a,b)=>(((b as any).officialUrl||'').includes('felmat')?1:0)-(((a as any).officialUrl||'').includes('felmat')?1:0)).map((studio, index) => (
                <StudioCard key={index} studio={studio} index={index} />
              ))}
            </div>
          </div>
        </section>

        {/* Search by Preference */}
        <section className="py-16 bg-white" id="kodawari">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">
              目的別おすすめスタジオ
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="border border-warm-200 rounded-lg p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-warm-900 mb-4">料金重視</h3>
                <p className="text-warm-600 text-sm mb-4">
                  月額8,800円〜13,000円台で通えるスタジオです。体験レッスン無料のスタジオも多数あります。費用を抑えたい方におすすめです。
                </p>
                <ul className="space-y-2 text-sm">
                  <li className="text-warm-700">• zen place pilates（月4回 10,450円〜）</li>
                  <li className="text-warm-700">• lafimo 横浜東口店（デイ月4回 8,800円・月4回 10,560円）</li>
                  <li className="text-warm-700">• CLUB PILATES（月4回 13,090円）</li>
                </ul>
              </div>
              <div className="border border-warm-200 rounded-lg p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-warm-900 mb-4">マシン完備</h3>
                <p className="text-warm-600 text-sm mb-4">
                  最新のリフォーマーマシンを完備しています。マシンピラティスを本格的に学びたい方におすすめです。
                </p>
                <ul className="space-y-2 text-sm">
                  <li className="text-warm-700">• CLUB PILATES（15種類の器具完備）</li>
                  <li className="text-warm-700">• zen place pilates（Balanced Body製）</li>
                  <li className="text-warm-700">• ルルト（リフォーマー・キャデラック・チェア）</li>
                </ul>
              </div>
              <div className="border border-warm-200 rounded-lg p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-warm-900 mb-4">駅近アクセス</h3>
                <p className="text-warm-600 text-sm mb-4">
                  横浜駅から徒歩5分以内です。JR・東急・相鉄・市営地下鉄を利用でき、通いやすい立地です。
                </p>
                <ul className="space-y-2 text-sm">
                  <li className="text-warm-700">• ピラティスK（駅徒歩2分・地下街直結）</li>
                  <li className="text-warm-700">• zen place pilates（駅徒歩2〜4分）</li>
                  <li className="text-warm-700">• the SILK（駅徒歩3分）</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Frequency Guide */}
        <section className="py-16 bg-warm-50" id="frequency">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">
              おすすめの期間・頻度
            </h2>
            <div className="bg-white rounded-lg p-8 border border-warm-200">
              <h3 className="text-xl font-bold text-warm-900 mb-4">ピラティス初心者の方</h3>
              <p className="text-warm-600 leading-relaxed mb-6">
                週1〜2回（月4〜8回）からスタートするのがおすすめです。まずは身体を慣らすことが大切です。継続期間は最低でも2〜3ヶ月です。この期間で効果を実感される方が多くみられます。
              </p>
              <h3 className="text-xl font-bold text-warm-900 mb-4">ボディメイクが目的の方</h3>
              <p className="text-warm-600 leading-relaxed mb-6">
                週2〜3回（月8〜12回）がおすすめです。しっかりと身体を変えたい方は頻度を上げることで効果も早く現れます。3〜6ヶ月継続すると、周りからも「痩せた？」と言われるレベルの変化が期待できます。
              </p>
              <h3 className="text-xl font-bold text-warm-900 mb-4">体型維持・健康管理が目的の方</h3>
              <p className="text-warm-600 leading-relaxed">
                週1回（月4回）のペースで継続するのがおすすめです。無理なく長く続けられる頻度が理想です。ピラティスは継続が何より大切です。無理のないペースで通うことが大切です。
              </p>
            </div>
          </div>
        </section>

        {/* Price Guide */}
        <section className="py-16 bg-white" id="price-guide">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">
              予算別の料金相場
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="border-2 border-warm-300 rounded-lg p-6 text-center">
                <h3 className="text-lg font-bold text-warm-900 mb-2">予算 〜12,000円</h3>
                <p className="text-3xl font-bold text-warm-800 mb-4">月4回</p>
                <p className="text-sm text-warm-600 mb-4">
                  グループレッスンが中心です。マットピラティスやSPA付きプランなどです。
                </p>
                <ul className="text-sm text-warm-700 space-y-1">
                  <li>• zen place pilates（10,450円〜）</li>
                  <li>• lafimo 横浜東口（デイ 8,800円／10,560円）</li>
                </ul>
              </div>
              <div className="border-2 border-warm-500 rounded-lg p-6 text-center bg-warm-50">
                <div className="inline-block bg-warm-800 text-white text-xs px-3 py-1 rounded-full mb-2">人気</div>
                <h3 className="text-lg font-bold text-warm-900 mb-2">予算 13,000〜16,000円</h3>
                <p className="text-3xl font-bold text-warm-800 mb-4">月4回</p>
                <p className="text-sm text-warm-600 mb-4">
                  マシン完備の大手スタジオです。グループレッスンが充実しています。
                </p>
                <ul className="text-sm text-warm-700 space-y-1">
                  <li>• CLUB PILATES（月4回 13,090円）</li>
                  <li>• ピラティスK（13,420円〜）</li>
                  <li>• the SILK（13,280円〜）</li>
                </ul>
              </div>
              <div className="border-2 border-warm-300 rounded-lg p-6 text-center">
                <h3 className="text-lg font-bold text-warm-900 mb-2">予算 30,000円〜</h3>
                <p className="text-3xl font-bold text-warm-800 mb-4">月4回</p>
                <p className="text-sm text-warm-600 mb-4">
                  完全プライベートレッスンです。短期集中で成果を目指したい方向けです。
                </p>
                <ul className="text-sm text-warm-700 space-y-1">
                  <li>• ルルト（完全マンツーマン）</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* How to Choose */}
        <section className="py-16 bg-warm-50" id="how-to-choose">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">
              失敗しないピラティススタジオの選び方
            </h2>
            <div className="space-y-8">
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <div className="flex items-center mb-4">
                  <span className="bg-warm-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">1</span>
                  <h3 className="text-xl font-bold text-warm-900">目的を明確にする</h3>
                </div>
                <p className="text-warm-600 leading-relaxed">
                  まずは自分がピラティスで何を達成したいのかを明確にすることをおすすめします。ダイエット、姿勢改善、体幹強化、リラックスなど、目的によって最適なスタジオやプログラムは変わります。目的を明確にしておくと、スタジオを選びやすくなります。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <div className="flex items-center mb-4">
                  <span className="bg-warm-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">2</span>
                  <h3 className="text-xl font-bold text-warm-900">予算を決める</h3>
                </div>
                <p className="text-warm-600 leading-relaxed">
                  横浜の掲載店のグループ月4回は8,800円（lafimo のデイプラン）〜15,400円（zen place のマシン）です。無理なく継続できる予算を決めることをおすすめします。料金だけでなく、入会金やマット・ウェアのレンタル料などもご確認ください。長く続けるためには、金銭的な負担が少ないことも大切です。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <div className="flex items-center mb-4">
                  <span className="bg-warm-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">3</span>
                  <h3 className="text-xl font-bold text-warm-900">体験レッスンに行く</h3>
                </div>
                <p className="text-warm-600 leading-relaxed">
                  気になるスタジオを2-3つピックアップしたら、必ず体験レッスンに行くことをおすすめします。スタジオの雰囲気、インストラクターとの相性、設備の充実度などは実際に行ってみないとわかりません。ピラティスK・the SILK・CLUB PILATESなど無料体験を実施しているスタジオも多いので、体験レッスンをご利用ください。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <div className="flex items-center mb-4">
                  <span className="bg-warm-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">4</span>
                  <h3 className="text-xl font-bold text-warm-900">通いやすさを確認する</h3>
                </div>
                <p className="text-warm-600 leading-relaxed">
                  通いにくい場所にあるスタジオは、継続が難しくなります。横浜はJR・東急・相鉄・市営地下鉄が乗り入れ、複数路線が利用できます。今回紹介したスタジオはすべて横浜駅から徒歩10分以内です。ピラティスKは地下街直結で雨の日も便利です。
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Price Market Section */}
        <section className="py-16 bg-white" id="price-market">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">
              横浜のピラティス料金相場
            </h2>
            <div className="bg-warm-50 rounded-lg p-8 border border-warm-200 mb-8">
              <p className="text-warm-600 leading-relaxed mb-6">
                横浜は東京都外では最大級のピラティススタジオが多いエリアです。横浜駅西口・東口を中心に大手チェーンが揃い、みなとみらい線沿線にもスタジオが増えています。都内に比べて若干リーズナブルな傾向があり、料金を抑えられるスタジオが見つかりやすいエリアです。
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div className="bg-white rounded-lg p-5 border border-warm-200">
                  <h3 className="font-bold text-warm-900 mb-3">グループレッスン（月4回）</h3>
                  <p className="text-3xl font-bold text-warm-800 mb-2">8,800円〜15,400円</p>
                  <p className="text-sm text-warm-600">月4回の最安はlafimoのデイプラン（10:00〜18:00）8,800円です。時間を選ばない月4回では、zen placeのマット10,450円、lafimoのピラティス&amp;SPA 10,560円、CLUB PILATES 13,090円、ピラティスK 13,420円＋施設維持費825円、the SILK 15,280円＋施設利用料700円の順です。</p>
                </div>
                <div className="bg-white rounded-lg p-5 border border-warm-200">
                  <h3 className="font-bold text-warm-900 mb-3">パーソナルレッスン</h3>
                  <p className="text-3xl font-bold text-warm-800 mb-2">6,600円〜/回</p>
                  <p className="text-sm text-warm-600">ピラティス&ジム 1to1は40分1回6,600円からの都度払いです。ルルト横浜店は完全パーソナルで理学療法士監修のプログラムです。体験は期間限定5,000円（45分）です（公式の店舗ページ・2026年12月27日確認）。</p>
                </div>
              </div>
              <div className="bg-white rounded-lg p-5 border border-warm-200">
                <h3 className="font-bold text-warm-900 mb-3">入会金・体験レッスン費用</h3>
                <p className="text-sm text-warm-600">入会金は5,000円〜22,000円程度です。キャンペーン期間中は無料になる場合が少なくありません。体験レッスンは無料〜1,000円の店が多く、ルルト横浜2号店の土日祝と横浜店〈1号店〉は5,000円です（公式の店舗ページ・2026年12月27日確認）。ピラティスKは体験無料、zen placeのマットグループは500円〜（2027年1月のキャンペーン価格）です。横浜は駅周辺にスタジオが密集しているため、体験のはしごもしやすいエリアです。</p>
              </div>
            </div>
          </div>
        </section>

        {/* Cautions Section */}
        <section className="py-16 bg-warm-50" id="cautions">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">
              横浜でスタジオを選ぶ際の注意点
            </h2>
            <div className="space-y-6">
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">横浜駅の西口・東口・みなとみらいの使い分け</h3>
                <p className="text-warm-600 leading-relaxed">
                  横浜駅はJR・東急・京急・相鉄・横浜市営地下鉄・みなとみらい線と6路線が乗り入れる神奈川最大のターミナル駅です。西口（ジョイナス・高島屋方面）と東口（そごう・ベイクォーター方面）でスタジオの分布が異なります。ピラティスKは西口徒歩2分、zen placeも西口エリアです。自分の利用路線に近いスタジオをお選びください。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">施設維持費・設備費に要注意</h3>
                <p className="text-warm-600 leading-relaxed">
                  横浜エリアのスタジオはレッスン料金以外に施設維持費や設備費が月額で別途かかる場合があります。ピラティスKは月額825円、the SILKは施設利用料700円が追加です。入会前にトータルの月額コストをご確認ください。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">雨の日のアクセスも考慮して</h3>
                <p className="text-warm-600 leading-relaxed">
                  横浜は海に近いため天候が変わりやすい地域です。地下街（ジョイナスアンダーグラウンド等）から直結でアクセスできるスタジオなら、雨の日でもストレスなく通えます。続けやすさの面でも、駅から屋根付きルートで行けるかどうかを確認しておくと安心です。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">SPA・温浴施設付きスタジオも選択肢に</h3>
                <p className="text-warm-600 leading-relaxed">
                  横浜ならではの特徴として、lafimoのようにピラティス＆SPA一体型のスタジオがあります。レッスン後にリラクゼーションできるのは横浜エリアの魅力です。トータルでの満足度を考えて選ぶのもおすすめです。
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Trial Lesson Guide */}
        <section className="py-16 bg-white" id="trial-guide">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">
              体験レッスン当日の持ち物・服装ガイド
            </h2>
            <div className="bg-warm-50 rounded-lg p-8 border border-warm-200">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-lg font-bold text-warm-900 mb-4">必須の持ち物</h3>
                  <ul className="space-y-3 text-warm-600">
                    <li className="flex items-start"><span className="text-warm-400 mr-2 mt-0.5">&#9679;</span><span><strong>動きやすいウェア</strong>：Tシャツ＋レギンスが定番です。伸縮性のある素材をお選びください。</span></li>
                    <li className="flex items-start"><span className="text-warm-400 mr-2 mt-0.5">&#9679;</span><span><strong>水分（500ml以上）</strong>：レッスン中の水分補給用です。持参が安心です。</span></li>
                    <li className="flex items-start"><span className="text-warm-400 mr-2 mt-0.5">&#9679;</span><span><strong>フェイスタオル</strong>：汗拭き用です。マシン用タオルは、スタジオで用意されているのが一般的です。</span></li>
                    <li className="flex items-start"><span className="text-warm-400 mr-2 mt-0.5">&#9679;</span><span><strong>グリップソックス</strong>：マシンピラティスでは必須です。滑り止め付きをご持参ください。</span></li>
                  </ul>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-warm-900 mb-4">服装のポイント</h3>
                  <ul className="space-y-3 text-warm-600">
                    <li className="flex items-start"><span className="text-warm-400 mr-2 mt-0.5">&#9679;</span><span><strong>ストレッチ素材</strong>がマストです。ピラティスは全身の可動域を使うため、動きを制限しない服を選んでください。</span></li>
                    <li className="flex items-start"><span className="text-warm-400 mr-2 mt-0.5">&#9679;</span><span><strong>フィット感のある服</strong>が理想的です。インストラクターがフォームを確認しやすくなります。</span></li>
                    <li className="flex items-start"><span className="text-warm-400 mr-2 mt-0.5">&#9679;</span><span><strong>レンタルウェア対応</strong>のスタジオもあります。ピラティスKやthe SILKはウェアレンタルが利用できる場合があります。</span></li>
                    <li className="flex items-start"><span className="text-warm-400 mr-2 mt-0.5">&#9679;</span><span><strong>アクセサリーはロッカーに</strong>。指輪・ネックレス・ピアスはマシン操作の際に危険です。</span></li>
                  </ul>
                </div>
              </div>
              <div className="mt-6 p-4 bg-white rounded border border-warm-200">
                <p className="text-sm text-warm-600">
                  <strong>横浜エリアの豆知識：</strong>横浜駅周辺のスタジオはJR・私鉄各線から徒歩圏内でアクセス抜群です。レッスン後はベイエリアでの散歩やみなとみらいでのショッピングも楽しめます。lafimoはSPA付きでレッスン後のリラクゼーションまで一か所で完結です。週末は横浜ならではの開放的な雰囲気でリフレッシュすることをおすすめします。
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-16 bg-white" id="faq">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">
              よくある質問
            </h2>
            <div className="space-y-6">
              {faqs.map((faq, index) => (
                <div key={index} className="border border-warm-200 rounded-lg overflow-hidden">
                  <details className="group">
                    <summary className="flex items-center justify-between p-6 cursor-pointer hover:bg-warm-50 transition">
                      <h3 className="font-bold text-warm-900 pr-4">【質問{index + 1}】{faq.question}</h3>
                      <svg className="w-5 h-5 text-warm-400 group-open:rotate-180 transition-transform flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"/>
                      </svg>
                    </summary>
                    <div className="px-6 pb-6 text-warm-600 leading-relaxed">
                      {faq.answer}
                    </div>
                  </details>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Summary */}
        <section className="py-16 bg-warm-50" id="summary">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-6 text-center">
              まとめ
            </h2>
            <p className="text-warm-600 leading-relaxed mb-6">
              本ページでは、横浜のおすすめピラティススタジオについてご紹介しました。
            </p>
            <p className="text-warm-600 leading-relaxed mb-6">
              本ページでは、横浜に数多くあるピラティススタジオから選んだスタジオを掲載しています。スタジオ選びの際の候補としてご活用ください。
            </p>
            <p className="text-warm-600 leading-relaxed mb-6">
              本ページの情報を、スタジオ選びにお役立てください。
            </p>
            <p className="text-warm-700 font-medium text-center">
              本ページが、ピラティススタジオ選びの参考になれば幸いです。
            </p>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 bg-warm-800 text-white" id="contact">
          <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
            <h2 className="text-2xl md:text-3xl font-bold mb-4">
              体験レッスンのご予約
            </h2>
            <p className="text-warm-200 mb-8 leading-relaxed">
              初回限定の体験レッスンは無料〜5,000円です。<br />
              まずは体験レッスンへの参加をおすすめします。
            </p>
            <Link
              href="/#studios"
              className="inline-block bg-white text-warm-800 px-10 py-4 text-sm font-bold uppercase tracking-wider hover:bg-warm-100 transition-all rounded"
            >
              おすすめスタジオ一覧に戻る
            </Link>
          </div>
        </section>
      </main>

      {/* AIスタジオ相談（遅延ロード・エリア自動セット） */}
      <ConsultantSection areaKey="yokohama" areaName="横浜" />

      {/* g1-link-202609 */}

      <div className="my-8 bg-white border border-warm-200 p-5">

        <p className="text-xs text-warm-400 uppercase tracking-[0.15em] mb-2">店舗別ガイド</p>

        <p className="text-sm text-warm-700 font-light leading-relaxed mb-3">このエリアの店舗別に料金・体験レッスン・アクセスを整理した詳細ページがあります。</p>

        <div className="flex flex-wrap gap-2">

          <Link href="/brands/the-silk-yokohama/" className="text-xs text-warm-800 border border-warm-300 bg-white px-3 py-1.5 hover:border-warm-500 transition-colors">the SILK 横浜店の料金・体験を見る</Link>

        </div>

      </div>


      {/* g1-link-202609 */}


      <div className="my-8 bg-white border border-warm-200 p-5">


        <p className="text-xs text-warm-400 uppercase tracking-[0.15em] mb-2">店舗別ガイド</p>


        <p className="text-sm text-warm-700 font-light leading-relaxed mb-3">このエリアの店舗別に料金・体験レッスン・アクセスを整理した詳細ページがあります。</p>


        <div className="flex flex-wrap gap-2">


          <Link href="/brands/the-silk-yokohama-personal/" className="text-xs text-warm-800 border border-warm-300 bg-white px-3 py-1.5 hover:border-warm-500 transition-colors">the SILK 横浜パーソナル店の料金・体験を見る</Link>


        </div>


      </div>



      <RelatedAreas currentSlug="yokohama" />
      <SiteFooter />
      <Script src="https://unpkg.com/lucide@latest" strategy="lazyOnload" />
    </>
  )
}

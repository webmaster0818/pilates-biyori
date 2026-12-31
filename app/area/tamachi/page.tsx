import Link from 'next/link'
import { Navigation } from '@/components/Navigation'
import { SiteFooter } from '@/components/SiteFooter'
import { StudioCard } from '@/components/StudioCard'
import { RelatedAreas } from '@/components/RelatedAreas'
import { TableOfContents } from '@/components/TableOfContents'
import Script from 'next/script'
import { PriceComparisonTable } from '@/components/PriceComparisonTable'
import { AreaMarketComparison } from '@/components/AreaMarketComparison'
import { FAQSchema } from '@/components/FAQSchema'
import { BreadcrumbSchema } from '@/components/BreadcrumbSchema'
import ConsultantSection from '@/components/ConsultantSection'



export const metadata = {
  alternates: { canonical: 'https://biyori-pilates.com/area/tamachi/' },
  title: '田町のピラティス｜初心者可・無料体験で選ぶ料金比較',
  description: '田町エリアでおすすめのピラティススタジオを料金・無料体験・マシン対応で比較しています。初心者向けの選び方、駅近スタジオ、体験レッスンの有無までわかります。',
  keywords: 'ピラティス,田町,三田,芝浦,品川,港区,東京,スタジオ,おすすめ,マシンピラティス,体験レッスン,料金,比較',
}

const studios = [
  {
    name: 'zen place pilates 三田スタジオ',
    officialUrl: 'https://t.felmat.net/fmcl?ak=T98993.1.K142573W.U1357808',
    image: '/images/studios/zen-place-pilates.webp',
    price: 'マットグループ 月4回 10,450円〜',
    trial: 'マットグループ初回体験 500円（2027年1月の体験キャンペーン・通常最大3,300円）／マシングループ初回体験 1,000円（通常5,000円）／2026-12-29公式確認',
    features: ['マット&マシン', '三田駅直結', '田町駅徒歩1分', '男性利用可'],
    description: '全国100店舗以上展開の大手ピラティススタジオです。三田駅A3出口エレベーター直結、JR田町駅三田口から徒歩1分という田町エリア最高のアクセスです。マットグループ、マシングループ、プライベートレッスンと幅広いメニューです。',
    access: '都営三田線「三田駅」A3出口 エレベーター直結 / JR「田町駅」三田口 徒歩1分',
    address: '東京都港区芝5-31-7 三田ステーションビルアミタ902',
    popularPlan: {
      name: 'リフォーマーグループ（月4回）',
      description: 'マシン（リフォーマー）を使ったグループレッスンです。少人数制で丁寧な指導です。',
      price: '月4回 15,400円（税込）〜',
    },
    options: [
      'マットグループ（月4回 10,450円〜）',
      'リフォーマーグループ（月4回 15,400円〜）',
      'フリープラン（月16,940円〜）',
      'プライベートレッスン（1回 9,900円〜）',
    ],
    userProfile: {
      ageRange: '20代〜50代が中心',
      purpose: ['姿勢改善', '体幹強化', '仕事帰りのリフレッシュ', '健康維持'],
    },
    basicInfo: {
      hours: '平日 7:00〜21:30 / 土日祝 7:00〜18:00',
      closed: '月末不定休',
      facilities: ['シャワー', 'ロッカー', 'パウダールーム', 'Wi-Fi'],
    },
  },
  {
    name: 'the SILK 田町店',
    officialUrl: 'https://t.felmat.net/fmcl?ak=X10489B.1.E162842X.U1357808',
    image: '/images/studios/the-silk.webp',
    price: 'ライト3 13,280円〜（別途施設利用料 月700円・税込）',
    trial: '体験レッスン 無料',
    features: ['女性専用', 'マシンピラティス専門', '田町駅徒歩4分', '音楽×マシン'],
    description: '女性専用マシンピラティス専門スタジオです。JR田町駅芝浦口（東口）から徒歩約4分、都営三田線三田駅A4出口から徒歩約8分です。グループからパーソナルまで対応しています。音楽に合わせた独自プログラムで楽しくトレーニングです。無料体験レッスン実施中です。',
    access: 'JR「田町駅」芝浦口（東口）徒歩4分 / 都営三田線「三田駅」A4出口 徒歩8分',
    address: '東京都港区芝浦3丁目13−12 PhilPark 田町 Shibaura5F',
    popularPlan: {
      name: 'Standard4（月4回）',
      description: '女性専用マシンピラティスの基本プランです。音楽に合わせた50分のグループレッスンです。',
      price: '月4回 15,280円（税込）',
    },
    options: [
      'ライト3（月3回 13,280円）',
      'Standard4（月4回 15,280円）',
      'Full（通い放題 22,280円）',
      'パーソナル プライベート2（月2回 22,000円）',
    ],
    userProfile: {
      ageRange: '20代〜40代が中心',
      genderRatio: '女性100%（女性専用）',
      purpose: ['ボディメイク', '姿勢改善', 'ダイエット', 'リフレッシュ'],
    },
    basicInfo: {
      hours: '7:30〜21:00',
      closed: '年末年始（12/29〜1/3）',
      facilities: ['シャワー', 'ロッカー', 'パウダールーム', 'Wi-Fi', '女性専用'],
    },
  },
  {
    name: 'CLUB PILATES 田町店',
    officialUrl: 'https://af.moshimo.com/af/c/click?a_id=5805739&p_id=4728&pc_id=12432&pl_id=68438',
    image: '/images/studios/club-pilates.webp',
    price: '月4回 14,190円／月8回 26,290円／通い放題 40,590円（公式店舗ページ・税表記なし）',
    trial: '体験レッスン 無料',
    features: ['世界最大級', 'マシンピラティス', '田町駅徒歩6分', '男女共用'],
    description: '全世界800店舗以上展開の世界最大級マシンピラティススタジオです。リフォーマーをはじめ15種類以上の専用器具を完備しています。8つのプログラムと4段階のレベル分けで初心者から上級者まで対応しています。12名のグループレッスンで楽しく続けられます。',
    access: 'JR「田町駅」芝浦口 徒歩6分',
    address: '東京都港区芝浦3-14-15 タチバナビル2F',
    popularPlan: {
      name: 'グループレッスン（月4回）',
      description: '最大12名のグループレッスンです。リフォーマーなど多彩な器具を使用しています。4レベル8プログラムから選択です。',
      price: '月4回 14,190円（税表記なし）',
    },
    options: ['月8回 26,290円', '通い放題 40,590円', '入会金 5,500円（税込）', '料金は公式の店舗ページ（2026年10月14日確認）'],
    userProfile: {
      ageRange: '20代〜50代が中心',
      purpose: ['体幹強化', '姿勢改善', 'ボディメイク', 'スポーツパフォーマンス向上'],
    },
    basicInfo: {
      hours: '月〜金 7:00〜21:00 / 土日 7:00〜18:00',
      closed: '不定休',
      facilities: ['ロッカー', '更衣室', '男女共用'],
    },
  },
  {
    name: 'zen place pilates 田町スタジオ',
    officialUrl: 'https://t.felmat.net/fmcl?ak=T98993.1.K142573W.U1357808',
    image: '/images/studios/zen-place-pilates.webp',
    price: 'マットグループ 月4回 10,450円〜',
    trial: 'マットグループ初回体験 500円（2027年1月の体験キャンペーン・通常最大3,300円）／マシングループ初回体験 1,000円（通常5,000円）／2026-12-29公式確認',
    features: ['マット&マシン', '田町駅徒歩5分', '芝浦エリア', '男性利用可'],
    description: 'zen placeの田町エリア2店舗目です（芝浦側）。JR田町駅東口（芝浦口）から徒歩5分です。三田店と他店利用も可能です。マットグループ、マシングループ、プライベートレッスンに対応しています。',
    access: 'JR「田町駅」東口（芝浦口）徒歩5分',
    address: '東京都港区芝浦3-13-2 Yビル6階',
    popularPlan: {
      name: 'リフォーマーグループ（月4回）',
      description: 'マシン（リフォーマー）を使ったグループレッスンです。三田店と他店利用可能です。',
      price: '月4回 15,400円（税込）〜',
    },
    options: [
      'マットグループ（月4回 10,450円〜）',
      'リフォーマーグループ（月4回 15,400円〜）',
      'フリープラン（月16,940円〜）',
      'プライベートレッスン（1回 9,900円〜）',
    ],
    userProfile: {
      ageRange: '20代〜50代が中心',
      purpose: ['姿勢改善', '体幹強化', 'リフレッシュ', '健康維持'],
    },
    basicInfo: {
      hours: '平日 7:30〜21:30 / 土日祝 7:30〜18:00',
      closed: '月末不定休',
      facilities: ['シャワー', 'ロッカー', 'パウダールーム', 'Wi-Fi'],
    },
  },
  {
    name: 'ピラティススタジオB&B 田町店',
    image: '/images/studios/pilates-bb.webp',
    price: 'パーソナル 月4回 39,600円〜／1回 10,725円〜',
    trial: '体験レッスン（50分）5,500円',
    features: ['パーソナル専門', 'マシンピラティス', '田町駅徒歩4分', '口コミ高評価'],
    description: '2012年オープンのパーソナル専門マシンピラティススタジオです。Google口コミ500件以上で平均5.0という驚異的な評価です。キャデラック、リフォーマー、チェア、コアアラインなど豊富なマシンを完備し、一人ひとりに合わせたオーダーメイドレッスンを提供しています。',
    access: 'JR「田町駅」東口（芝浦口）徒歩4分',
    address: '東京都港区芝浦3-11-8 ミナトヤビル401',
    popularPlan: {
      name: 'パーソナルレッスン（月4回）',
      description: 'マンツーマンの完全オーダーメイドレッスンです。豊富なマシンを使い分けて効率的にボディメイクを目指せます。',
      price: '月4回 39,600円（税込・平日スタンダード）〜',
    },
    options: ['平日スタンダード 月4回 39,600円／月6回 57,750円／月8回 74,800円', '全日プレミアム 月4回 44,000円／月6回 64,350円／月8回 83,600円', '1回 10,725円（平日）／12,705円（全日）・20回の回数券は1回あたり9,075円', '入会金 11,000円'],
    userProfile: {
      ageRange: '30代〜50代が中心',
      purpose: ['姿勢改善', 'リハビリ', 'ボディメイク', '腰痛・肩こり改善'],
    },
    basicInfo: {
      hours: '10:00〜21:00',
      closed: '不定休',
      facilities: ['ロッカー', '更衣室', 'タオルレンタル'],
    },
  },
  {
    name: 'ELEMENT（エレメント）田町・三田店',
    officialUrl: 'https://t.felmat.net/fmcl?ak=U11199J.1.V154352I.U1357808',
    image: '/images/studios/element.webp',
    price: '月4回 22,000円〜／通い放題 月額 55,000円',
    trial: '体験トレーニング 3,300円（税込）',
    features: ['パーソナル通い放題', 'マシンピラティス', '田町駅徒歩5分', '手ぶらで参加可能'],
    description: '通い放題のプランもあるパーソナルマシンピラティスジムです。1回30分の短時間レッスンで忙しい方にも適しています。ウェア・タオル・ドリンク・プロテインはすべて無料レンタルで、手ぶらで通えます。',
    access: 'JR「田町駅」徒歩5分 / 都営三田線「三田駅」徒歩5分',
    address: '東京都港区三田3-3-2 2F',
    popularPlan: {
      name: '全日フルタイムプラン（通い放題）',
      description: 'パーソナルマシンピラティスに月何回でも通い放題です。1回30分の短時間集中レッスンです。',
      price: '月額 55,000円（税込）',
    },
    options: ['月4回フルタイム（22,000円）', '月8回フルタイム（40,000円）', '全日通い放題（55,000円）', '入会金 33,000円（体験後の入会は16,500円）'],
    userProfile: {
      ageRange: '20代〜40代が中心',
      purpose: ['ボディメイク', '姿勢改善', 'ダイエット', '仕事帰りのトレーニング'],
    },
    basicInfo: {
      hours: '10:00〜22:00',
      closed: '不定休',
      facilities: ['ウェアレンタル無料', 'タオル無料', 'ドリンク無料', 'プロテイン無料'],
    },
  },
  {
    name: 'STUDIO IVY 三田店',
    officialUrl: 'https://t.afi-b.com/visit.php?a=u15511L-8504149a&p=E9887623',
    image: '/images/studios/studio-ivy.webp',
    price: '月4回 28,000円〜（1回あたり6,250円〜は月12回の場合）',
    trial: '体験レッスン 4,500円（通常8,800円）',
    features: ['パーソナル専門', 'マシンピラティス', '完全プライベート空間', '全国展開'],
    description: '全国展開のパーソナルマシンピラティス専門スタジオです。完全プライベート空間でオーダーメイドのレッスンを提供しています。月謝制で、1回あたり6,250円になるのは月12回（75,000円）の場合です。初回体験は4,500円です。',
    access: '都営大江戸線「赤羽橋駅」徒歩5分',
    address: '東京都港区三田2-7-7 ザ・パームス三田302',
    popularPlan: {
      name: 'パーソナルレッスン（月4回）',
      description: '完全プライベート空間でのマンツーマンマシンピラティスです。オーダーメイドプログラムです。',
      price: '月4回 28,000円',
    },
    options: ['月2回 15,000円／月4回 28,000円', '月8回 52,000円／月12回 75,000円', '1回券 8,800円／4回券 32,000円／6回券 45,000円', '入会金 20,000円・事務手数料 3,300円'],
    userProfile: {
      ageRange: '20代〜40代が中心',
      purpose: ['ボディメイク', '姿勢改善', 'ダイエット', 'パフォーマンス向上'],
    },
    basicInfo: {
      hours: '8:00〜21:00',
      closed: '不定休',
      facilities: ['完全個室', 'ロッカー', '更衣室'],
    },
  },
  {
    name: 'パーソナルピラティススタジオ hibi',
    image: '/images/studios/pilates-hibi-tamachi.webp',
    price: 'パーソナル 1回 50分 11,000円／80分 16,500円',
    trial: '体験レッスン 50分 7,700円／80分 11,000円',
    features: ['女性専用', '完全プライベート', 'パーソナル専門', '三田店・田町店の2店'],
    description: '三田店と田町店がある女性専用のプライベートピラティススタジオです。三田店は三田駅から徒歩4分・田町駅から徒歩6分、田町店は田町駅から徒歩9分です。完全マンツーマンで一人ひとりの身体に寄り添った丁寧な指導です。',
    access: '三田店：都営線「三田駅」徒歩4分・JR「田町駅」徒歩6分 / 田町店：JR「田町駅」徒歩9分',
    address: '三田店：東京都港区芝4-18-3 JTM-26 72号室 / 田町店：東京都港区芝浦4-5-9 ザハーバーシバウラ302',
    popularPlan: {
      name: 'パーソナルレッスン（50分）',
      description: '完全マンツーマンのプライベートレッスンです。身体の状態に合わせたオーダーメイドプログラムです。',
      price: '1回 11,000円',
    },
    options: ['50分 1回 11,000円', '80分 1回 16,500円', '入会金 11,000円（体験当日の入会は5,500円）'],
    userProfile: {
      ageRange: '30代〜50代が中心',
      purpose: ['姿勢改善', '腰痛・肩こり改善', '健康維持', 'リハビリ'],
    },
    basicInfo: {
      hours: '10:00〜20:00',
      closed: '日曜・祝日',
      facilities: ['完全個室', '更衣スペース'],
    },
  },
  {
    name: 'Rintosull（リントスル）品川店',
    officialUrl: 'https://af.moshimo.com/af/c/click?a_id=5718892&p_id=5919&pc_id=16494&pl_id=75683',
    image: '/images/studios/rintosull.webp',
    price: 'マシンピラティス 月4回 8,800円〜',
    trial: '体験会 0円',
    features: ['女性専用', 'マシンピラティス', '品川駅徒歩2分', '2026年OPEN'],
    description: 'LAVA運営の女性専用マシンピラティススタジオです。2026年2月にオープンした新しい店舗です。品川駅港南口から徒歩2分、田町からもJRで1駅とアクセス良好です。月額は月4回8,800円、2店舗通い放題13,800円、全店通い放題16,800円です。',
    access: 'JR「品川駅」港南口 徒歩2分（田町駅からJRで1駅）',
    address: '東京都港区港南2-6-10 三矢ビル 6F',
    popularPlan: {
      name: 'マシンピラティス月4回プラン',
      description: 'リフォーマーを使ったグループマシンピラティスです。女性専用のため安心して通えます。',
      price: '月4回 8,800円（税込）',
    },
    options: ['月4回 8,800円', '2店舗通い放題 13,800円', '全店通い放題 16,800円', '別途 運営管理費 月680円（税込）'],
    userProfile: {
      ageRange: '20代〜40代が中心',
      genderRatio: '女性100%（女性専用）',
      purpose: ['ボディメイク', 'ダイエット', '姿勢改善', 'ヨガとの併用'],
    },
    basicInfo: {
      hours: '月〜金 8:40〜22:20 / 土祝 7:00〜19:30',
      closed: '毎週日曜・第4木曜',
      facilities: ['シャワー', 'ロッカー', 'パウダールーム', '女性専用'],
    },
  },
  {
    name: 'Stella Pilates style training',
    image: '/images/studios/stella-pilates-tamachi.webp',
    price: 'グループ 1回 4,400円〜／セミパーソナル 1回 5,500円〜／パーソナル 1回 9,900円〜',
    trial: '体験レッスン 4,400円〜',
    features: ['マシン&マット', '三田駅徒歩5分', '年中無休', 'セミパーソナル'],
    description: '港区三田にあるピラティス専門スタジオです。マシンピラティス、セミパーソナル、マットピラティスなど多彩なプログラムを提供しています。産前産後プログラムにも対応しています。年中無休のため、予定に合わせて通うことができます。',
    access: '都営三田線「三田駅」徒歩5分 / JR「田町駅」徒歩5分',
    address: '東京都港区三田3-1-3 M・Kビル 2F',
    popularPlan: {
      name: 'マシンセミパーソナルコース',
      description: '少人数制のマシンピラティスレッスンです。パーソナルに近い丁寧な指導をリーズナブルに通えます。',
      price: '1回 5,500円（税込）〜',
    },
    options: ['パーソナル（1回 9,900円〜）', 'セミパーソナル（1回 5,500円〜・Stella re.店）', 'グループ（1回 4,400円〜・Stella re.店）', '入会金 11,000円'],
    userProfile: {
      ageRange: '20代〜50代が中心',
      purpose: ['姿勢改善', '産前産後ケア', 'ボディメイク', '健康維持'],
    },
    basicInfo: {
      hours: '10:00〜21:00',
      closed: '年中無休',
      facilities: ['ロッカー', '更衣室'],
    },
  },
]

const faqs = [
  { question: 'ピラティス初心者でも大丈夫ですか？', answer: '問題ありません。田町・三田エリアのピラティススタジオのほとんどが初心者向けのレッスンを用意しています。CLUB PILATESは4段階のレベル分けがあり、未経験でも始められます。' },
  { question: 'マットピラティスとマシンピラティスの違いは？', answer: 'マットピラティスは自重を使ったエクササイズで、マシンピラティスは専用マシン（リフォーマーなど）を使ったトレーニングです。マシンは負荷調整がしやすく初心者におすすめです。田町エリアではマシンピラティス専門スタジオが多数あります。' },
  { question: '田町エリアのピラティススタジオの料金相場は？', answer: '掲載店の公式料金では、グループの月4回が10,450円（zen place）〜15,280円（the SILK）、品川駅のRintosullが8,800円です。パーソナルの月4回は、30分のELEMENTが22,000円、STUDIO IVYが28,000円、B&Bが39,600円からです。体験は0円〜7,700円です（2026年12月27日確認）。' },
  { question: 'どのくらいの頻度で通えばいいですか？', answer: '初心者は週1〜2回がおすすめです。慣れてきたら週2〜3回に増やすと効果を実感しやすくなります。ELEMENTの通い放題プランなら毎日でも通えます。' },
  { question: 'ピラティスで痩せますか？', answer: 'はい、インナーマッスルを鍛えることで基礎代謝が上がり、太りにくい体質づくりにつながります。最低2〜3ヶ月の継続が大切です。' },
  { question: '体験レッスンは何を持っていけばいいですか？', answer: '動きやすい服装と飲み物があれば問題ありません。マットやタオルは、レンタルできる場合が一般的です。ELEMENTはウェア・タオル・ドリンクすべて無料レンタルです。the SILKもウォーターサーバー完備です。' },
  { question: 'ピラティスとヨガの違いは何ですか？', answer: 'ピラティスは体幹を鍛えることに特化し、ヨガは柔軟性とリラックスを重視します。目的に合わせてお選びください。' },
  { question: 'ピラティスで肩こりや腰痛は改善しますか？', answer: 'はい、姿勢改善に効果的で、肩こりや腰痛の根本原因を解消できます。B&B田町やhibiなどのパーソナルスタジオは、個別の悩みに合わせた指導が受けられます。' },
  { question: 'ピラティスはどのくらいで効果が出ますか？', answer: '効果が表れだすのは「2ヶ月を過ぎた頃」からです。最低2ヶ月は継続することをおすすめします。通い放題プランを活用して頻度を上げると、より早く実感できます。' },
  { question: 'パーソナルとグループ、どちらがおすすめですか？', answer: 'パーソナルは効果が出やすく、グループは料金が安く楽しく続けられます。B&BやSTUDIO IVYはパーソナル専門、CLUB PILATESやzen placeはグループが充実しています。まずは体験で試してみてください。' },
]

export default function TamachiPage() {
  return (
    <>
      <FAQSchema faqs={faqs} />
      <Navigation />
      <BreadcrumbSchema items={[
        { name: 'ホーム', url: 'https://biyori-pilates.com/' },
        { name: '地域別', url: 'https://biyori-pilates.com/area/' },
        { name: '田町', url: 'https://biyori-pilates.com/area/tamachi/' },
      ]} />
      <main className="pt-20 bg-white">
        <section className="bg-gradient-to-br from-warm-50 to-warm-100 py-12 md:py-16">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="text-warm-400 text-xs mb-2">更新日 @2027年01月01日</p>
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-warm-900 mb-4">ピラティス田町・三田おすすめ10選<br className="hidden md:block" />料金・体験レッスン・マシン対応を比較</h1>
          </div>
        </section>
        <section className="bg-white py-3 border-b border-warm-100">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <nav className="text-sm text-warm-400"><Link href="/" className="hover:text-warm-800 transition">ホーム</Link>{' > '}<Link href="/area/" className="hover:text-warm-800 transition">地域別</Link>{' > '}<span className="text-warm-600">田町</span></nav>
          </div>
        </section>
        <section className="py-8 bg-white" id="quick-table"><div className="max-w-5xl mx-auto px-6 lg:px-8"><h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-4 text-center">田町・三田のピラティス早見表（料金・体験・場所）</h2><div className="bg-warm-50 border-l-4 border-warm-700 p-4 mb-5 text-sm text-warm-800 leading-relaxed space-y-2"><p className="font-bold">料金の答え（2026年12月27日に各公式ページで確認）</p><p>田町駅・三田駅周辺のグループレッスン月4回は、<strong>zen place pilates の10,450円から</strong>（マット）、CLUB PILATES 田町店が14,190円、the SILK 田町店が15,280円です。品川駅まで1駅のRintosull 品川店は8,800円です。</p><p>パーソナルの月4回は、30分のELEMENTが<strong>22,000円</strong>、STUDIO IVY 三田店が28,000円、B&Bが39,600円からです。体験は the SILK・CLUB PILATES・Rintosull が0円です。</p></div>
          <div className="overflow-x-auto"><table className="w-full min-w-[760px] text-sm border-collapse"><thead><tr className="bg-warm-800 text-white"><th className="px-4 py-3 text-left whitespace-nowrap">スタジオ</th><th className="px-4 py-3 text-left whitespace-nowrap">体験</th><th className="px-4 py-3 text-left whitespace-nowrap">月額・回数の料金</th><th className="px-4 py-3 text-left whitespace-nowrap">形式</th><th className="px-4 py-3 text-left whitespace-nowrap">場所・営業時間</th></tr></thead><tbody>
            <tr className="border-b border-warm-200"><td className="px-4 py-3 font-medium">zen place pilates 三田</td><td className="px-4 py-3">マット 500円／マシン 1,000円（2027年1月のキャンペーン価格）</td><td className="px-4 py-3">月4回 10,450円〜（税込）</td><td className="px-4 py-3">マット・マシンのグループ、プライベート・男女可</td><td className="px-4 py-3">三田駅A3出口直結・田町駅 徒歩1分／平日 7:00〜21:30・土日祝 7:00〜18:00</td></tr>
            <tr className="border-b border-warm-200 bg-warm-50"><td className="px-4 py-3 font-medium">zen place pilates 田町</td><td className="px-4 py-3">マット 500円／マシン 1,000円（2027年1月のキャンペーン価格）</td><td className="px-4 py-3">月4回 10,450円〜（税込）</td><td className="px-4 py-3">マット・マシンのグループ、プライベート・男女可</td><td className="px-4 py-3">田町駅東口 徒歩5分／平日 7:30〜21:30・土日祝 7:30〜18:00</td></tr>
            <tr className="border-b border-warm-200"><td className="px-4 py-3 font-medium">the SILK 田町店</td><td className="px-4 py-3">0円</td><td className="px-4 py-3">ライト3 13,280円／月4回 15,280円／フル 22,280円（税込）。別に施設利用料 月700円</td><td className="px-4 py-3">マシンのグループ・女性専用</td><td className="px-4 py-3">田町駅 徒歩4分・三田駅 徒歩8分／7:30〜21:00</td></tr>
            <tr className="border-b border-warm-200 bg-warm-50"><td className="px-4 py-3 font-medium">CLUB PILATES 田町店</td><td className="px-4 py-3">0円（30分）</td><td className="px-4 py-3">月4回 14,190円／月8回 26,290円／通い放題 40,590円（税表記なし）</td><td className="px-4 py-3">マシンのグループ・男女可</td><td className="px-4 py-3">田町駅 徒歩6分／平日 7:00〜21:00・土日 7:00〜18:00</td></tr>
            <tr className="border-b border-warm-200"><td className="px-4 py-3 font-medium">ELEMENT 田町・三田店</td><td className="px-4 py-3">3,300円</td><td className="px-4 py-3">30分 月4回 22,000円／月8回 40,000円／全日通い放題 55,000円（税込）</td><td className="px-4 py-3">マシンのパーソナル・男女可</td><td className="px-4 py-3">田町駅・三田駅 徒歩5分／10:00〜22:00</td></tr>
            <tr className="border-b border-warm-200 bg-warm-50"><td className="px-4 py-3 font-medium">STUDIO IVY 三田店</td><td className="px-4 py-3">4,500円（通常8,800円）</td><td className="px-4 py-3">月2回 15,000円／月4回 28,000円／月8回 52,000円</td><td className="px-4 py-3">マシンのパーソナル</td><td className="px-4 py-3">赤羽橋駅 徒歩5分／8:00〜21:00</td></tr>
            <tr className="border-b border-warm-200"><td className="px-4 py-3 font-medium">ピラティススタジオB&amp;B 田町店</td><td className="px-4 py-3">50分 5,500円</td><td className="px-4 py-3">平日 月4回 39,600円／月8回 74,800円、全日 月4回 44,000円／月8回 83,600円</td><td className="px-4 py-3">マシンのパーソナル</td><td className="px-4 py-3">田町駅 徒歩4分</td></tr>
            <tr className="border-b border-warm-200 bg-warm-50"><td className="px-4 py-3 font-medium">hibi（三田店・田町店）</td><td className="px-4 py-3">50分 7,700円</td><td className="px-4 py-3">1回 50分 11,000円／80分 16,500円</td><td className="px-4 py-3">パーソナル・女性専用</td><td className="px-4 py-3">三田店は三田駅 徒歩4分、田町店は田町駅 徒歩9分</td></tr>
            <tr className="border-b border-warm-200"><td className="px-4 py-3 font-medium">Stella Pilates style training</td><td className="px-4 py-3">4,400円〜</td><td className="px-4 py-3">パーソナル 1回 9,900円〜／セミパーソナル 1回 5,500円〜</td><td className="px-4 py-3">パーソナル、Stella re.店でセミパーソナルとグループ</td><td className="px-4 py-3">三田駅 徒歩約5分／10:00〜21:00</td></tr>
            <tr className="border-b border-warm-200 bg-warm-50"><td className="px-4 py-3 font-medium">Rintosull 品川店</td><td className="px-4 py-3">体験会 0円</td><td className="px-4 py-3">月4回 8,800円／2店舗通い放題 13,800円／全店通い放題 16,800円（税込）。別に運営管理費 月680円</td><td className="px-4 py-3">マシンのグループ・女性専用</td><td className="px-4 py-3">品川駅港南口 徒歩2分／月〜金 8:40〜22:20・土祝 7:00〜19:30</td></tr>
          </tbody></table></div>
          <p className="text-xs text-warm-500 mt-3 leading-relaxed">入会金や事務手数料は別にかかる店があります。出典：<a href="https://www.zenplace.co.jp/studios/pilates-mita" target="_blank" rel="noopener noreferrer" className="underline">zen place 三田</a>／<a href="https://www.zenplace.co.jp/studios/pilates-tamachi" target="_blank" rel="noopener noreferrer" className="underline">zen place 田町</a>／<a href="https://the-silk.co.jp/studios/tokyo/tamachi/" target="_blank" rel="noopener noreferrer" className="underline">the SILK 田町店</a>／<a href="https://clubpilates.co.jp/studio/tamachi/" target="_blank" rel="noopener noreferrer" className="underline">CLUB PILATES 田町店</a>／<a href="https://element-gym.com/element-top/pilates/pilates-all/tamachi-mita/" target="_blank" rel="noopener noreferrer" className="underline">ELEMENT 田町・三田店</a>／<a href="https://www.pilates-ivy.jp/price" target="_blank" rel="noopener noreferrer" className="underline">STUDIO IVY 料金</a>／<a href="https://www.pilates-bb.com/menu-price/" target="_blank" rel="noopener noreferrer" className="underline">B&amp;B 料金</a>／<a href="https://pilateshibi.jp/price" target="_blank" rel="noopener noreferrer" className="underline">hibi 料金</a>／<a href="http://www.stella-pilates.jp/16146868510560" target="_blank" rel="noopener noreferrer" className="underline">Stella</a>／<a href="https://rintosull.jp/shop/tokyo/shinagawa/" target="_blank" rel="noopener noreferrer" className="underline">Rintosull 品川店</a>（いずれも2026年12月27日確認）</p></div></section>
        <section className="py-12 bg-white">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="text-warm-600 leading-relaxed mb-8">本ページでは、田町・三田・芝浦・品川エリアでおすすめのピラティススタジオ10選をまとめました。JR山手線・京浜東北線「田町駅」や都営浅草線・三田線「三田駅」周辺のスタジオを中心に、オフィス街・港区エリアで通いやすいスタジオを厳選しています。</p>
            <div className="bg-warm-50 border-l-4 border-warm-400 p-6 mb-8">
              <h2 className="text-lg font-bold text-warm-900 mb-4">このような方におすすめです</h2>
              <ul className="space-y-2 text-warm-700">
                <li className="flex items-start"><span className="text-warm-400 mr-2">✓</span><span>田町・三田・芝浦でピラティススタジオを探している</span></li>
                <li className="flex items-start"><span className="text-warm-400 mr-2">✓</span><span>JR田町駅・都営三田駅から駅近で通いやすいスタジオがいい</span></li>
                <li className="flex items-start"><span className="text-warm-400 mr-2">✓</span><span>マシンピラティスを体験してみたい</span></li>
                <li className="flex items-start"><span className="text-warm-400 mr-2">✓</span><span>体験レッスンが安いスタジオを知りたい</span></li>
                <li className="flex items-start"><span className="text-warm-400 mr-2">✓</span><span>料金プランを比較したい</span></li>
              </ul>
            </div>
            <p className="text-warm-600 leading-relaxed">以下では、各スタジオの料金・体験レッスン・特徴をご紹介します。</p>
          </div>
        </section>

        <PriceComparisonTable studios={studios} areaName="田町・三田" />
        <AreaMarketComparison studios={studios} areaName="田町・三田" />
        <section className="py-16 bg-warm-50" id="studios">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">田町・三田のおすすめピラティススタジオ10選</h2>
            <div className="space-y-8">{[...studios].sort((a,b)=>(((b as any).officialUrl||'').includes('felmat')?1:0)-(((a as any).officialUrl||'').includes('felmat')?1:0)).map((studio, index) => (<StudioCard key={index} studio={studio} index={index} />))}</div>
          </div>
        </section>

        {/* Price Market Section */}
        <section className="py-16 bg-white" id="price-market">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">
              田町・三田のピラティス料金相場
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full text-sm border-collapse">
                <thead>
                  <tr className="bg-warm-800 text-white">
                    <th className="px-4 py-3 text-left">種別</th>
                    <th className="px-4 py-3 text-left">料金相場</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-warm-200">
                    <td className="px-4 py-3 font-medium">グループレッスン（月4回）</td>
                    <td className="px-4 py-3">10,450円〜15,280円（品川駅のRintosullは8,800円）</td>
                  </tr>
                  <tr className="border-b border-warm-200 bg-warm-50">
                    <td className="px-4 py-3 font-medium">パーソナルレッスン</td>
                    <td className="px-4 py-3">月4回 22,000円〜44,000円／1回 8,800円〜12,705円（50分前後）</td>
                  </tr>
                  <tr className="border-b border-warm-200">
                    <td className="px-4 py-3 font-medium">体験レッスン</td>
                    <td className="px-4 py-3">0円〜7,700円（50分）</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="text-warm-600 mt-4 text-sm leading-relaxed">
              田町・三田はビジネス街としての性格が強く、仕事帰りの利用を想定した夜間プランや回数券プランが充実しています。賃料が高めのエリアのため料金は全体的にやや高い傾向ですが、法人契約や福利厚生割引に対応しているスタジオもあるのでご確認ください。近隣の三田エリアと比較検討する方も多いので、両エリアの体験レッスンを受けてみるのも賢い選び方です。
            </p>
          </div>
        </section>

        {/* Cautions Section */}
        <section className="py-16 bg-warm-50" id="cautions">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">
              田町・三田でスタジオを選ぶ際の注意点
            </h2>
            <div className="space-y-6">
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">都営三田線「三田駅」からのアクセスを事前確認</h3>
                <p className="text-warm-600 leading-relaxed">
                  田町・三田エリアのスタジオは三田駅周辺に集中していますが、出口や改札によって徒歩時間が変わります。初回訪問時は余裕を持って10分前に到着できるよう、事前にルートをご確認ください。三田駅は複数路線が乗り入れるため、利用路線によって最適な出口が異なります。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">ビジネス街特有の予約傾向を把握</h3>
                <p className="text-warm-600 leading-relaxed">
                  田町・三田はオフィス街のため、平日ランチタイム（12時〜13時）と夕方以降（18時〜21時）に予約が集中する傾向があります。逆に土日は比較的空いているスタジオが多いので、平日に通いづらい方は週末を狙うのも手です。また、祝日は営業時間が変更になることがあるので事前にご確認ください。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">入会キャンペーンの条件と最低契約期間を確認</h3>
                <p className="text-warm-600 leading-relaxed">
                  田町・三田エリアの多くのスタジオでは、初月無料や入会金無料などの魅力的なキャンペーンを実施しています。ただし、3〜6ヶ月の最低契約期間が条件になっていることが大半です。途中解約すると違約金が発生するケースもあるため、契約前に期間と条件を必ずご確認ください。月の途中入会は日割り計算になるかもご確認ください。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">近隣エリアのスタジオもあわせて比較する</h3>
                <p className="text-warm-600 leading-relaxed">
                  田町・三田エリアだけでなく、近隣の<Link href="/area/mita/" className="text-warm-700 underline hover:text-warm-900">三田</Link>、<Link href="/area/shinagawa/" className="text-warm-700 underline hover:text-warm-900">品川</Link>、<Link href="/area/hamamatsucho/" className="text-warm-700 underline hover:text-warm-900">浜松町</Link>エリアにもピラティススタジオがあります。通勤経路や生活圏に合わせて複数エリアのスタジオを比較すると、より自分に合ったスタジオが見つかる可能性が高まります。エリアをまたいで通い放題が使えるチェーン店もご検討ください。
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
                    <li className="flex items-start"><span className="text-warm-400 mr-2 mt-0.5">&#9679;</span><span><strong>動きやすいウェア</strong>：Tシャツ＋レギンスが定番です。ジーンズやスカートは適していません。</span></li>
                    <li className="flex items-start"><span className="text-warm-400 mr-2 mt-0.5">&#9679;</span><span><strong>飲み物（水500ml程度）</strong>：レッスン中の水分補給に必要です。自動販売機がないスタジオもあるため、持参をおすすめします。</span></li>
                    <li className="flex items-start"><span className="text-warm-400 mr-2 mt-0.5">&#9679;</span><span><strong>フェイスタオル</strong>：汗拭き用です。マシンに敷くタオルは、スタジオで用意されている場合が一般的です。</span></li>
                    <li className="flex items-start"><span className="text-warm-400 mr-2 mt-0.5">&#9679;</span><span><strong>靴下（滑り止め付き推奨）</strong>：マシンピラティスでは、靴下の着用が必須のスタジオが多数あります。グリップソックスが適しています。</span></li>
                  </ul>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-warm-900 mb-4">服装のポイント</h3>
                  <ul className="space-y-3 text-warm-600">
                    <li className="flex items-start"><span className="text-warm-400 mr-2 mt-0.5">&#9679;</span><span><strong>伸縮性のある素材</strong>をお選びください。ピラティスは脚を大きく動かすエクササイズが多いため、伸縮性のある素材が適しています。</span></li>
                    <li className="flex items-start"><span className="text-warm-400 mr-2 mt-0.5">&#9679;</span><span><strong>体のラインが見える服</strong>の方が、インストラクターがフォームを確認しやすく、効果的な指導を受けられます。</span></li>
                    <li className="flex items-start"><span className="text-warm-400 mr-2 mt-0.5">&#9679;</span><span><strong>ウェアレンタル</strong>があるスタジオもあります。手ぶらで体験可能な場合もあるので事前にご確認ください。</span></li>
                    <li className="flex items-start"><span className="text-warm-400 mr-2 mt-0.5">&#9679;</span><span><strong>アクセサリー類は外して</strong>おくことをおすすめします。マシンに引っかかる恐れがあるため、ピアス・ネックレス・腕時計はロッカーに預けるのが安全です。</span></li>
                  </ul>
                </div>
              </div>
              <div className="mt-6 p-4 bg-white rounded border border-warm-200">
                <p className="text-sm text-warm-600">
                  <strong>田町・三田エリアの豆知識：</strong>田町・三田はビジネスパーソンの利用が多いエリアです。スーツやオフィスカジュアルで来てそのまま着替えたい方は、ロッカールームの広さやシャワーの有無を重視してスタジオをお選びください。ウェアレンタルがあれば、大きな荷物を持ち歩く必要がありません。
                </p>
              </div>
            </div>
          </div>
        </section>


        <section className="py-16 bg-white">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">目的別おすすめスタジオ</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="border border-warm-200 rounded-lg p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-warm-900 mb-4">料金重視</h3>
                <p className="text-warm-600 text-sm mb-4">月4回のグループレッスンを料金の低い順に並べています。</p>
                <ul className="space-y-2 text-sm">
                  <li className="text-warm-700">• Rintosull 品川（月4回 8,800円）</li>
                  <li className="text-warm-700">• zen place pilates（マット月4回 10,450円〜）</li>
                  <li className="text-warm-700">• the SILK 田町（ライト3 13,280円〜）</li>
                </ul>
              </div>
              <div className="border border-warm-200 rounded-lg p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-warm-900 mb-4">パーソナル重視</h3>
                <p className="text-warm-600 text-sm mb-4">マンツーマン指導で効率よく取り組めます。</p>
                <ul className="space-y-2 text-sm">
                  <li className="text-warm-700">• B&B 田町（口コミ5.0・パーソナル専門）</li>
                  <li className="text-warm-700">• ELEMENT 田町・三田（通い放題パーソナル）</li>
                  <li className="text-warm-700">• STUDIO IVY 三田（体験 4,500円）</li>
                  <li className="text-warm-700">• hibi（完全プライベート）</li>
                </ul>
              </div>
              <div className="border border-warm-200 rounded-lg p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-warm-900 mb-4">駅近・通いやすさ</h3>
                <p className="text-warm-600 text-sm mb-4">田町駅・三田駅から徒歩すぐです。</p>
                <ul className="space-y-2 text-sm">
                  <li className="text-warm-700">• zen place 三田（三田駅直結・田町駅徒歩1分）</li>
                  <li className="text-warm-700">• the SILK 田町（田町駅徒歩4分）</li>
                  <li className="text-warm-700">• hibi 三田店（三田駅徒歩4分）</li>
                </ul>
              </div>
            </div>
          </div>
        </section>
        <section className="py-16 bg-warm-50">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">おすすめの期間・頻度</h2>
            <div className="bg-white rounded-lg p-8 border border-warm-200">
              <h3 className="text-xl font-bold text-warm-900 mb-4">ピラティス初心者の方</h3>
              <p className="text-warm-600 leading-relaxed mb-6">週1〜2回からスタートがおすすめです。継続期間は最低2〜3ヶ月です。</p>
              <h3 className="text-xl font-bold text-warm-900 mb-4">ボディメイクが目的の方</h3>
              <p className="text-warm-600 leading-relaxed mb-6">週2〜3回が目安です。3〜6ヶ月で目に見える変化が期待できます。ELEMENTの通い放題プランなら毎日30分の短時間レッスンも可能です。</p>
              <h3 className="text-xl font-bold text-warm-900 mb-4">体型維持・健康管理が目的の方</h3>
              <p className="text-warm-600 leading-relaxed">週1回のペースで継続がおすすめです。zen placeのマット月4回プラン（10,450円〜）やRintosull 品川店の月4回プラン（8,800円）が割安です。</p>
            </div>
          </div>
        </section>
        <section className="py-16 bg-white">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">予算別の料金相場</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="border-2 border-warm-300 rounded-lg p-6 text-center">
                <h3 className="text-lg font-bold text-warm-900 mb-2">予算 〜11,000円/月</h3>
                <p className="text-3xl font-bold text-warm-800 mb-4">お手軽</p>
                <p className="text-sm text-warm-600 mb-4">料金重視で始めたい方におすすめです。</p>
                <ul className="text-sm text-warm-700 space-y-1"><li>• Rintosull 品川（月4回 8,800円）</li><li>• zen place マット（月4回 10,450円〜）</li></ul>
              </div>
              <div className="border-2 border-warm-500 rounded-lg p-6 text-center bg-warm-50">
                <div className="inline-block bg-warm-800 text-white text-xs px-3 py-1 rounded-full mb-2">人気</div>
                <h3 className="text-lg font-bold text-warm-900 mb-2">予算 12,000〜21,000円/月</h3>
                <p className="text-3xl font-bold text-warm-800 mb-4">グループ</p>
                <p className="text-sm text-warm-600 mb-4">マシンピラティスのグループレッスンです。</p>
                <ul className="text-sm text-warm-700 space-y-1"><li>• CLUB PILATES（月4回 14,190円）</li><li>• the SILK（月3回 13,280円〜）</li><li>• zen place リフォーマー（月4回 15,400円〜）</li><li>• the SILK Full（通い放題 22,280円）</li></ul>
              </div>
              <div className="border-2 border-warm-300 rounded-lg p-6 text-center">
                <h3 className="text-lg font-bold text-warm-900 mb-2">予算 25,000円〜/月</h3>
                <p className="text-3xl font-bold text-warm-800 mb-4">パーソナル</p>
                <p className="text-sm text-warm-600 mb-4">完全プライベートレッスンです。</p>
                <ul className="text-sm text-warm-700 space-y-1"><li>• STUDIO IVY（月4回 28,000円）</li><li>• B&B 田町（月4回 39,600円〜）</li><li>• ELEMENT（通い放題 55,000円）</li></ul>
              </div>
            </div>
          </div>
        </section>
        <section className="py-16 bg-warm-50">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">失敗しないスタジオの選び方</h2>
            <div className="space-y-8">
              <div className="bg-white rounded-lg p-6 border border-warm-200"><div className="flex items-center mb-4"><span className="bg-warm-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">1</span><h3 className="text-xl font-bold text-warm-900">目的を明確にする</h3></div><p className="text-warm-600 leading-relaxed">ダイエット、姿勢改善、体幹強化など、目的によって最適なスタジオは変わります。マンツーマンで受けたい方はB&BやSTUDIO IVY、ELEMENT、グループで通いたい方はzen placeやthe SILK、CLUB PILATESが候補になります。</p></div>
              <div className="bg-white rounded-lg p-6 border border-warm-200"><div className="flex items-center mb-4"><span className="bg-warm-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">2</span><h3 className="text-xl font-bold text-warm-900">予算を決める</h3></div><p className="text-warm-600 leading-relaxed">田町駅・三田駅周辺のグループは月4回10,450円〜15,280円、パーソナル通い放題のELEMENTは月額55,000円です。</p></div>
              <div className="bg-white rounded-lg p-6 border border-warm-200"><div className="flex items-center mb-4"><span className="bg-warm-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">3</span><h3 className="text-xl font-bold text-warm-900">体験レッスンに行く</h3></div><p className="text-warm-600 leading-relaxed">the SILKやCLUB PILATESは無料体験、zen placeのマットグループは500円〜（2027年1月のキャンペーン価格）、STUDIO IVYは4,500円で体験できます。2〜3ヶ所比較するのがおすすめです。</p></div>
              <div className="bg-white rounded-lg p-6 border border-warm-200"><div className="flex items-center mb-4"><span className="bg-warm-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">4</span><h3 className="text-xl font-bold text-warm-900">通いやすさを確認する</h3></div><p className="text-warm-600 leading-relaxed">田町はJR山手線・京浜東北線が利用でき、三田駅（都営三田線・浅草線）も隣接しています。品川・東京方面からもアクセス良好です。港区のオフィス街なので仕事帰りにも通いやすく、再開発が進む芝浦エリアは新しいスタジオも増えています。</p></div>
            </div>
          </div>
        </section>
        <section className="py-16 bg-white">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">よくある質問</h2>
            <div className="space-y-6">
              {faqs.map((faq, index) => (
                <div key={index} className="border border-warm-200 rounded-lg overflow-hidden">
                  <details className="group">
                    <summary className="flex items-center justify-between p-6 cursor-pointer hover:bg-warm-50 transition"><h3 className="font-bold text-warm-900 pr-4">【質問{index + 1}】{faq.question}</h3><svg className="w-5 h-5 text-warm-400 group-open:rotate-180 transition-transform flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"/></svg></summary>
                    <div className="px-6 pb-6 text-warm-600 leading-relaxed">{faq.answer}</div>
                  </details>
                </div>
              ))}
            </div>
          </div>
        </section>
        <section className="py-16 bg-warm-50">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-6 text-center">まとめ</h2>
            <p className="text-warm-600 leading-relaxed mb-6">本ページでは、田町・三田・芝浦エリアのおすすめピラティススタジオ10選をご紹介しました。</p>
            <p className="text-warm-600 leading-relaxed mb-6">田町はJR山手線・京浜東北線と都営三田線・浅草線が利用でき、港区のオフィス街として仕事帰りに通いやすいエリアです。zen placeが2店舗（三田・田町）あるほか、CLUB PILATESやthe SILKなどの大手チェーンも充実しています。B&BやSTUDIO IVY、hibiなどのパーソナル専門スタジオも豊富で、月4回10,450円からのzen placeから通い放題55,000円のELEMENTまで幅広い選択肢があります。</p>
            <p className="text-warm-600 leading-relaxed mb-6">本ページの情報を、スタジオ選びにお役立てください。</p>
            <p className="text-warm-700 font-medium text-center">本ページが、ピラティススタジオ選びの参考になれば幸いです。</p>
          </div>
        </section>
        <section className="py-16 bg-warm-800 text-white" id="contact">
          <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
            <h2 className="text-2xl md:text-3xl font-bold mb-4">体験レッスンのご予約</h2>
            <p className="text-warm-200 mb-8 leading-relaxed">掲載店の体験レッスンは0円〜7,700円（50分）です。<br />まずは体験レッスンへの参加をおすすめします。</p>
            <Link href="/#studios" className="inline-block bg-white text-warm-800 px-10 py-4 text-sm font-bold uppercase tracking-wider hover:bg-warm-100 transition-all rounded">おすすめスタジオ一覧に戻る</Link>
          </div>
        </section>
      </main>
      {/* AIスタジオ相談（遅延ロード・エリア自動セット） */}
      <ConsultantSection areaKey="tamachi" areaName="田町・三田" />

                  {/* g1-link-202607 */}
            <div className="my-8 bg-white border border-warm-200 p-5">
              <p className="text-xs text-warm-400 uppercase tracking-[0.15em] mb-2">店舗別ガイド</p>
              <p className="text-sm text-warm-700 font-light leading-relaxed mb-3">このエリアの店舗別に料金・体験レッスン・アクセスを整理した詳細ページがあります。</p>
              <div className="flex flex-wrap gap-2">
                <Link href="/brands/club-pilates-tamachi/" className="text-xs text-warm-800 border border-warm-300 bg-white px-3 py-1.5 hover:border-warm-500 transition-colors">CLUB PILATES 田町店の料金・体験を見る</Link>
              </div>
            </div>
      <RelatedAreas currentSlug="tamachi" />
      <SiteFooter />
      <Script src="https://unpkg.com/lucide@latest" strategy="lazyOnload" />
    </>
  )
}

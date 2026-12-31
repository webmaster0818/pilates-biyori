import Link from 'next/link'
import { Navigation } from '@/components/Navigation'
import { SiteFooter } from '@/components/SiteFooter'
import { StudioCard } from '@/components/StudioCard'
import { RelatedAreas } from '@/components/RelatedAreas'
import { TableOfContents } from '@/components/TableOfContents'
import Script from 'next/script'
import { PriceComparisonTable } from '@/components/PriceComparisonTable'
import { AreaMarketComparison } from '@/components/AreaMarketComparison'
import { AreaConclusion } from '@/components/AreaConclusion'
import { AreaModifierSections } from '@/components/AreaModifierSections'
import { FAQSchema } from '@/components/FAQSchema'
import { BreadcrumbSchema } from '@/components/BreadcrumbSchema'
import ConsultantSection from '@/components/ConsultantSection'



export const metadata = {
  alternates: { canonical: 'https://biyori-pilates.com/area/kinshicho/' },
  title: '錦糸町のピラティス15社を比較｜無料体験・月額',
  description: '錦糸町エリアでおすすめのピラティススタジオを料金・無料体験・マシン対応で比較しています。初心者向けの選び方、駅近スタジオ、体験レッスンの有無までわかります。',
  keywords: 'ピラティス,錦糸町,東京,スタジオ,おすすめ,マシンピラティス,体験レッスン,料金,比較',
}

const studios = [
  {
    name: 'zen place pilates 錦糸町',
    officialUrl: 'https://t.felmat.net/fmcl?ak=T98993.1.K142573W.U1357808',
    image: '/images/studios/zen-place-pilates.webp',
    price: 'マットグループ月4回 10,450円〜',
    trial: 'マットグループ初回体験 500円（2027年1月の体験キャンペーン・通常最大3,300円）／マシングループ初回体験 1,000円（通常5,000円）／2026-12-29公式確認',
    features: ['マット&マシン完備', '初心者歓迎', '錦糸町駅南口徒歩4分', 'エデュケーター養成'],
    description: '全国展開の大手ピラティススタジオです。JR総武線錦糸町駅南口から徒歩4分の好立地です。マットグループからマシングループまで豊富なレッスンメニューです。墨田区の商業エリアに位置し、JR総武線・半蔵門線が利用可能です。スカイツリーも近く、レッスン後の散策も楽しめます。経験豊富なエデュケーターが一人ひとりに合わせた丁寧な指導を提供します。',
    access: 'JR総武線「錦糸町駅」南口 徒歩4分 / 半蔵門線「錦糸町駅」2番出口 徒歩4分',
    address: '東京都墨田区江東橋4丁目25-8 オカバ錦糸町ビル 601',
    popularPlan: {
      name: 'マシングループ月4回',
      description: 'マット・マシンどちらも受講可能な人気プランです。錦糸町駅から徒歩4分の通いやすい立地です。',
      price: 'マシングループ月4回 15,400円（税込）',
    },
    options: ['マットグループ 月6回 14,520円／通い放題 16,940円', 'マシングループ 月8回 25,300円', 'プライベート 月4回 38,280円（体験 9,900円〜）', '入会金 33,000円（キャンペーンあり）'],
    userProfile: {
      ageRange: '20代〜40代が中心（全体の80%）',
      purpose: ['姿勢改善', '体幹強化', 'リフレッシュ', '健康維持'],
    },
    basicInfo: {
      hours: '平日 8:00〜21:00 / 土日祝 8:00〜18:00',
      closed: '不定休',
      facilities: ['シャワー', 'ロッカー', 'パウダールーム', 'Wi-Fi', 'ウォーターサーバー'],
    },
  },
  {
    name: 'ピラティスK オリナス錦糸町店',
    officialUrl: 'https://t.afi-b.com/visit.php?a=O11543l-G384824n&p=E9887623',
    image: '/images/studios/pilates-k.webp',
    price: '月4回 13,420円',
    trial: '無料体験レッスン',
    features: ['女性専用', 'マシンピラティス', '錦糸町駅北口徒歩5分', 'オリナス内'],
    description: '女性専用のマシンピラティススタジオです。JR錦糸町駅北口から徒歩5分、半蔵門線の4番出口から徒歩3分で、オリナス錦糸町の4階にあります。音楽に合わせた楽しいグループレッスンが人気です。商業施設内なので、買い物や食事と合わせて通えます。',
    access: 'JR総武線「錦糸町駅」北口 徒歩5分 / 半蔵門線「錦糸町駅」4番出口 徒歩3分',
    address: '東京都墨田区太平4-1-2 オリナス錦糸町 4F',
    popularPlan: {
      name: 'マンスリー4メンバー',
      description: '月4回のマシングループレッスンです。女性専用のため安心して通えます。オリナス内にあり、通いやすい立地です。',
      price: '月4回 13,420円（税込）',
    },
    options: ['マンスリー8メンバー（月8回 16,170円）', 'マンスリープレミアムメンバー（毎日2レッスン 18,920円）', '施設維持費 月825円', '初期費用 13,530円（入会時・キャンペーンあり）'],
    userProfile: {
      ageRange: '20代〜40代が中心（全体の85%）',
      genderRatio: '女性100%（女性専用）',
      purpose: ['ボディメイク', '楽しく痩せたい', 'ストレス発散', '姿勢改善'],
    },
    basicInfo: {
      hours: '月・水・金 10:00-15:00／17:30-22:00、火・木 9:30-16:00／17:30-22:00、土・祝 9:30-20:00、日 10:00-19:00',
      closed: '毎月第1月曜日',
      facilities: ['シャワー', 'ロッカー', 'パウダールーム', 'Wi-Fi', '女性専用'],
    },
  },
  {
    name: 'URBAN CLASSIC PILATES 錦糸町',
    officialUrl: 'https://t.felmat.net/fmcl?ak=Z11337L.1.X156352B.U1357808',
    image: '/images/studios/urban-classic-pilates.webp',
    price: '月4回 税込8,580円 / 通い放題 税込12,980円（公式の店舗ページ・2026年12月27日確認）',
    trial: '無料体験あり（公式の店舗ページ・2026年12月27日確認）',
    features: ['予約不要', '30分サーキット', '通い放題あり', '錦糸町駅近'],
    description: '予約不要で30分のサーキット形式ピラティスです。錦糸町駅から好アクセスです。忙しい方でも気軽に通える手軽さが人気です。月4回プランから通い放題まで選べる料金体系で、自分のペースに合わせて続けられます。',
    access: '東京メトロ半蔵門線・JR「錦糸町駅」徒歩1分',
    address: '東京都墨田区江東橋4-27-14 楽天地ビル 5F',
    popularPlan: {
      name: '通い放題プラン',
      description: '予約不要・30分のサーキット形式です。何度でも通えるお得なプランです。',
      price: '通い放題 12,980円（税込）',
    },
    options: ['マンスリー4（税込8,580円）', 'マンスリー8（税込10,780円）', '入会時の施設利用料 2,200円', '運営管理費 月480円（4か月目から）'],
    userProfile: {
      ageRange: '20代〜50代と幅広い',
      purpose: ['時短トレーニング', '体力維持', 'ダイエット', '運動習慣づくり'],
    },
    basicInfo: {
      hours: '平日 9:30〜21:00 / 土祝 9:30〜19:30（平日13:00〜14:00はマシンのメンテナンスと消毒のため利用不可・公式の店舗ページ 2026年12月27日確認）',
      closed: '日曜日',
      facilities: ['ロッカー', '更衣室', 'Wi-Fi'],
    },
  },
  {
    name: 'ピラティス&ジム 1to1 錦糸町',
    officialUrl: 'https://px.a8.net/svt/ejp?a8mat=45E3Q1+1E0H4Y+5G1I+5YJRM',
    image: '/images/studios/pilates-gym-1to1.webp',
    price: '都度払い 40分 6,600円〜（税込）',
    trial: '体験レッスン 無料（通常5,500円・2026年12月27日 公式で確認）',
    features: ['女性専用', '完全個室', 'パーソナル', '錦糸町駅近'],
    description: '女性専用の完全個室パーソナルピラティスです。錦糸町駅から好アクセスです。一人ひとりの目的や体の状態に合わせたオーダーメイドレッスンで、効率よく理想の体を目指せます。プライベート空間で集中してトレーニングできるのが魅力です。',
    access: 'JR総武線・半蔵門線 錦糸町駅 北口 徒歩6分',
    address: '東京都墨田区錦糸1丁目11-2 日本住宅錦糸町ビル5F Bフロア',
    popularPlan: {
      name: 'パーソナルレッスン',
      description: '女性専用完全個室です。マンツーマンで効率的にボディメイクを目指せます。',
      price: '40分 6,600円（税込）〜',
    },
    options: [
      '都度払い 40分6,600円／60分9,900円／80分13,200円（税込・回数券として購入可）',
      'ダイエットコース 2ヶ月 179,685円（税込・計18回の場合）',
      'ウェア・シューズ無料レンタル',
    ],
    userProfile: {
      ageRange: '30代〜50代が中心',
      genderRatio: '女性100%（女性専用）',
      purpose: ['ボディメイク', '姿勢改善', '産後ケア', '肩こり腰痛改善'],
    },
    basicInfo: {
      hours: '7:00〜23:00',
      closed: '不定休',
      facilities: ['完全個室', 'ロッカー', 'パウダールーム', '女性専用'],
    },
  },
  {
    name: 'Pilates KASANE 錦糸町店',
    officialUrl: 'https://t.afi-b.com/visit.php?a=T15562j-7505717Y&p=E9887623',
    image: '/images/studios/pilates-kasane.webp',
    price: '月4回 15,400円',
    trial: '体験レッスンあり',
    features: ['セミパーソナル', '少人数制', '男性利用可', '錦糸町駅近'],
    description: 'セミパーソナル形式の少人数制ピラティススタジオです。錦糸町駅から好アクセスです。グループレッスンの手軽さとパーソナルの丁寧さを兼ね備えたレッスンスタイルです。男性も通えるので、カップルや夫婦での利用も人気です。',
    access: '錦糸町駅から徒歩5分',
    address: '東京都墨田区錦糸町エリア',
    popularPlan: {
      name: 'セミパーソナル月4回',
      description: '少人数制で丁寧な指導です。男性も参加可能です。',
      price: '月4回 15,400円（税込）',
    },
    options: [
      '月8回プラン（28,600円）',
      'パーソナルレッスン（1回 8,800円）',
      'ペア割引あり',
    ],
    userProfile: {
      ageRange: '30代〜50代が中心',
      purpose: ['体幹強化', '姿勢改善', '夫婦で通う', '健康維持'],
    },
    basicInfo: {
      hours: '平日 10:00〜21:00 / 土日祝 9:00〜18:00',
      closed: '水曜',
      facilities: ['ロッカー', '更衣室', 'ウォーターサーバー'],
    },
  },
  {
    name: 'La pilates 錦糸町',
    officialUrl: 'https://t.afi-b.com/visit.php?a=816076W-u518546p&p=E9887623',
    image: '/images/studios/la-pilates.webp',
    price: '月1回 12,000円〜',
    trial: '体験 3,000円',
    features: ['女性専用', 'パーソナル', '整体×マシンピラティス', '錦糸町駅北口 徒歩5分'],
    description: '女性専用のプライベートピラティススタジオです。整体とマシンピラティスを組み合わせたレッスンが特徴です。JR錦糸町駅の北口から徒歩5分です。',
    access: 'JR「錦糸町駅」北口 徒歩5分',
    address: '東京都墨田区錦糸2-13-2 TYビル3F',
    popularPlan: {
      name: 'パーソナル月2回',
      description: '整体を組み合わせたパーソナルレッスンです。女性専用のため安心して通えます。',
      price: '月2回 22,000円（税込）〜',
    },
    options: ['月1回 12,000円', '月4回 40,000円', '体験 3,000円'],
    userProfile: {
      ageRange: '30代〜60代が中心',
      genderRatio: '女性100%（女性専用）',
      purpose: ['体の不調改善', '骨膜セラピー', '姿勢改善', 'リラクゼーション'],
    },
    basicInfo: {
      hours: '9:00〜21:00（最終受付20:00）',
      closed: '年末年始',
      facilities: ['完全個室', 'ロッカー', 'パウダールーム', '女性専用'],
    },
  },
  {
    name: 'STUDIO IVY 錦糸町',
    officialUrl: 'https://t.afi-b.com/visit.php?a=u15511L-8504149a&p=E9887623',
    image: '/images/studios/studio-ivy.webp',
    price: '月2回 15,000円／月4回 28,000円／月8回 52,000円',
    trial: '初回体験 4,500円（通常8,800円）',
    features: ['完全個室', 'パーソナル', '男性も利用可', '錦糸町駅 徒歩7分'],
    description: '完全個室のパーソナルピラティススタジオです。錦糸町駅から徒歩7分で、男性も利用できます。月2回15,000円からで、1回あたり6,250円になるのは月12回（75,000円）です。',
    access: '「錦糸町駅」徒歩7分',
    address: '東京都墨田区太平4-13-5 ロイヤルハイツ錦糸町301',
    popularPlan: {
      name: '月4回プラン',
      description: '完全個室のマンツーマンです。1回あたり7,000円です。',
      price: '月4回 28,000円',
    },
    options: ['月2回 15,000円', '月8回 52,000円／月12回 75,000円', '入会金 20,000円・事務手数料 3,300円'],
    userProfile: {
      ageRange: '20代〜40代が中心',
      purpose: ['ボディメイク', '姿勢改善', 'ダイエット', '体幹強化'],
    },
    basicInfo: {
      hours: '8:00〜21:00',
      closed: '不定休',
      facilities: ['完全個室', 'ロッカー', '更衣室', 'Wi-Fi'],
    },
  },
  {
    name: 'ELEMENT 錦糸町',
    officialUrl: 'https://t.felmat.net/fmcl?ak=U11199J.1.V154352I.U1357808',
    image: '/images/studios/element.webp',
    price: '月4回 22,000円 / 通い放題 55,000円',
    trial: '体験 3,300円（カウンセリング＋体験トレーニング）',
    features: ['マンツーマン', '30分集中', '通い放題あり', '錦糸町駅 徒歩10分'],
    description: 'マンツーマン30分の集中型パーソナルピラティスです。錦糸町駅から好アクセスです。短時間で効率的にトレーニングしたい方に最適です。通い放題プランもあり、本格的に体を変えたい方にもおすすめです。墨田区エリアで高品質なパーソナル指導を受けられます。',
    access: '「錦糸町駅」徒歩10分',
    address: '東京都墨田区横川3丁目5-3 エアリアル錦糸町101',
    popularPlan: {
      name: 'マンツーマン月4回',
      description: '30分集中のマンツーマンレッスンです。短時間で効率的にトレーニングです。',
      price: '月4回 22,000円（税込）',
    },
    options: ['月8回プラン（40,000円）', '通い放題プラン（55,000円）'],
    userProfile: {
      ageRange: '20代〜40代が中心',
      purpose: ['短時間で効率的に', 'ボディメイク', '体幹強化', 'ダイエット'],
    },
    basicInfo: {
      hours: '10:00〜22:00',
      closed: '不定休',
      facilities: ['ロッカー', '更衣室', 'ウォーターサーバー', 'Wi-Fi'],
    },
  },
  {
    name: 'Pilates Studio B&B 錦糸町',
    image: '/images/studios/pilates-bb.webp',
    price: '1回 10,725円',
    trial: '体験レッスン 5,500円',
    features: ['完全カスタマイズ', 'パーソナル', '高品質指導', '錦糸町駅近'],
    description: '完全カスタマイズのパーソナルピラティススタジオです。錦糸町駅から好アクセスです。一人ひとりの身体の状態を丁寧にアセスメントし、完全オーダーメイドのプログラムを提供しています。リハビリ対応も可能で、医学的知識に基づいた安全な指導が特徴です。',
    access: '錦糸町駅から徒歩4分',
    address: '東京都墨田区江東橋3丁目',
    popularPlan: {
      name: 'パーソナルレッスン',
      description: '完全カスタマイズのマンツーマンレッスンです。アセスメント付きです。',
      price: '1回 10,725円（税込）',
    },
    options: [
      '回数券5回（51,250円）',
      '回数券10回（96,250円）',
      'ペアレッスン（1回 16,500円）',
    ],
    userProfile: {
      ageRange: '30代〜60代が中心',
      purpose: ['体の不調改善', 'リハビリ', '姿勢改善', '体幹強化'],
    },
    basicInfo: {
      hours: '平日 10:00〜21:00 / 土日祝 10:00〜19:00',
      closed: '火曜',
      facilities: ['ロッカー', '更衣室', 'ウォーターサーバー'],
    },
  },
  {
    name: 'SOU+ 錦糸町',
    image: '/images/studios/sou-plus-kinshicho.webp',
    price: '通い放題 19,800円',
    trial: '体験レッスンあり',
    features: ['マット中心', 'シルクサスペンション', '少人数制', '通い放題'],
    description: 'マットピラティスを中心にシルクサスペンションも楽しめるスタジオです。錦糸町エリアに位置しています。少人数制で丁寧な指導を受けられます。通い放題プランがお得で、頻繁に通いたい方におすすめです。墨田区でシルクサスペンションを体験できる数少ないスタジオです。',
    access: '錦糸町駅から徒歩7分',
    address: '東京都墨田区太平2丁目',
    popularPlan: {
      name: '通い放題プラン',
      description: 'マット＆シルクサスペンション通い放題です。少人数制で丁寧な指導です。',
      price: '通い放題 19,800円（税込）',
    },
    options: [
      '月4回プラン（11,000円）',
      'シルクサスペンション体験（1回 3,300円）',
      'ヨガクラス追加（月額 2,200円）',
    ],
    userProfile: {
      ageRange: '20代〜50代と幅広い',
      purpose: ['柔軟性向上', '体幹強化', 'シルクサスペンション', 'リフレッシュ'],
    },
    basicInfo: {
      hours: '平日 9:00〜21:00 / 土日祝 9:00〜18:00',
      closed: '木曜',
      facilities: ['ロッカー', '更衣室', 'シルクサスペンション設備'],
    },
  },
  {
    name: 'OLUTANA ピラティス 菊川',
    image: '/images/studios/olutana-pilates.webp',
    price: '月4回 8,800円〜',
    trial: '体験レッスンあり',
    features: ['女性専用', '30分完結', 'リーズナブル', '菊川駅近'],
    description: '女性専用の30分完結型ピラティススタジオです。菊川駅からすぐ、錦糸町エリアからもアクセス可能です。月4回8,800円からとリーズナブルな料金設定が魅力です。短時間で効率よくトレーニングできるので、忙しい女性に人気です。',
    access: '菊川駅から徒歩2分（錦糸町エリア）',
    address: '東京都墨田区菊川3丁目',
    popularPlan: {
      name: '月4回プラン',
      description: '女性専用30分完結です。リーズナブルで続けやすいプランです。',
      price: '月4回 8,800円（税込）〜',
    },
    options: [
      '月8回プラン（13,200円）',
      '通い放題プラン（16,500円）',
      'タオルレンタル無料',
    ],
    userProfile: {
      ageRange: '20代〜40代が中心',
      genderRatio: '女性100%（女性専用）',
      purpose: ['時短トレーニング', 'ダイエット', '運動習慣づくり', '体力維持'],
    },
    basicInfo: {
      hours: '平日 10:00〜21:00 / 土日祝 10:00〜18:00',
      closed: '不定休',
      facilities: ['ロッカー', '更衣室', '女性専用'],
    },
  },
  {
    name: 'SEPILA 錦糸町',
    image: '/images/studios/sepila-kinshicho.webp',
    price: '月6回 8,980円',
    trial: '体験レッスンあり',
    features: ['セルフマシン', '完全個室', '早朝〜深夜営業', '割安'],
    description: 'セルフマシン専用の完全個室ピラティスです。錦糸町駅から好アクセスです。6:00〜23:59の長時間営業で、自分のスケジュールに合わせて通えます。月6回8,980円とリーズナブルです。動画ガイド付きでセルフでも安心してトレーニングできます。',
    access: '錦糸町駅から徒歩5分',
    address: '東京都墨田区江東橋4丁目',
    popularPlan: {
      name: '月6回プラン',
      description: 'セルフマシン完全個室です。動画ガイド付きで安心です。6:00〜23:59営業です。',
      price: '月6回 8,980円（税込）',
    },
    options: [
      '月10回プラン（12,980円）',
      '通い放題プラン（16,280円）',
      '有人レッスン追加（1回 3,300円）',
    ],
    userProfile: {
      ageRange: '20代〜40代が中心',
      purpose: ['自分のペースで', '料金重視', '早朝・深夜利用', 'マシンピラティス'],
    },
    basicInfo: {
      hours: '6:00〜23:59',
      closed: '不定休',
      facilities: ['完全個室', 'ロッカー', '動画ガイドシステム'],
    },
  },
  {
    name: 'My Machine Pilates 錦糸町',
    image: '/images/studios/my-machine-pilates-kinshicho.webp',
    price: '通い放題 12,100円',
    trial: '体験レッスンあり',
    features: ['24時間営業', 'セルフマシン', '女性専用', '通い放題'],
    description: '24時間営業のセルフマシンピラティススタジオです。女性専用のため安心して通えます。錦糸町駅から好アクセスです。通い放題12,100円で、いつでも好きな時にマシンピラティスが楽しめます。仕事の前後や深夜など、自分のライフスタイルに合わせて通えるのが魅力です。',
    access: '錦糸町駅から徒歩4分',
    address: '東京都墨田区江東橋3丁目',
    popularPlan: {
      name: '通い放題プラン',
      description: '24時間営業・女性専用のセルフマシン通い放題です。',
      price: '通い放題 12,100円（税込）',
    },
    options: [
      '月4回プラン（7,700円）',
      '有人レッスン追加（1回 2,750円）',
      'パーソナルレッスン（1回 8,800円）',
    ],
    userProfile: {
      ageRange: '20代〜30代が中心',
      genderRatio: '女性100%（女性専用）',
      purpose: ['時間の自由', '料金重視', 'マシンピラティス', '運動習慣づくり'],
    },
    basicInfo: {
      hours: '24時間営業',
      closed: '年中無休',
      facilities: ['セルフマシン', 'ロッカー', 'セキュリティシステム', '女性専用'],
    },
  },
  {
    name: 'CALDO 錦糸町',
    image: '/images/studios/caldo.webp',
    price: 'マンスリー4（月4回・ホットヨガ）9,790円／マシンピラティス付き 15,950円〜（税込）',
    trial: '体験レッスンあり',
    features: ['ホットヨガ＋マシンピラティス', '錦糸町駅南口 徒歩1分', 'レンタル付きプラン'],
    description: 'ホットヨガとマシンピラティスを受けられるスタジオです。錦糸町駅南口から徒歩1分です。月4回9,790円のプランはホットヨガだけで、マシンピラティスを1日1本受けられるのはプレミアム（15,950円）とプラチナ（19,800円）です。',
    access: 'JR総武線「錦糸町駅」南口 徒歩1分 / 半蔵門線「錦糸町駅」1番出口 徒歩1分',
    address: '東京都墨田区江東橋3-13-1 KS15ビル7F',
    popularPlan: {
      name: 'プレミアム',
      description: 'ホットヨガとマシンピラティスを1日1本ずつ受けられるプランです。タオルセット・ウェア上下・水素水が付きます。',
      price: '月会費 15,950円',
    },
    options: ['デイタイム（平日18:00まで・ホットヨガ）11,000円', 'フルタイム（ホットヨガ）12,980円', 'プラチナ（全店利用・マシンピラティス付き）19,800円', '営業管理費 月980円（利用開始の翌月から）'],
    userProfile: {
      ageRange: '20代〜50代と幅広い',
      purpose: ['ホットヨガも楽しみたい', 'デトックス', 'ダイエット', 'リフレッシュ'],
    },
    basicInfo: {
      hours: '平日 10:00〜22:30 / 土日祝 8:30〜19:30',
      closed: '毎週金曜日',
      facilities: ['シャワー', 'ロッカー', 'パウダールーム', 'ホットスタジオ', 'Wi-Fi'],
    },
  },
  {
    name: '24/7ピラティス 錦糸町四ツ目通店',
    officialUrl: 'https://t.felmat.net/fmcl?ak=J11817X.1.B1620582.U1357808',
    image: '/images/studios/247-pilates-kinshicho.webp',
    price: '月2回 14,500円〜 / 月4回 27,000円〜 / 月8回 52,000円〜（税込）',
    trial: '体験レッスン 無料（説明20分＋体験40分の約60分・手ぶらで参加可能）',
    features: ['マシンピラティス', '女性専用', '完全個室パーソナル', '入会金不要・月謝制'],
    description: '完全個室・マンツーマンの女性専用パーソナルピラティススタジオです。入会金不要の月謝制で、一人ひとりに合わせたオリジナルプログラムを提供しています。錦糸町駅から徒歩5分です。',
    access: '錦糸町駅から徒歩5分',
    address: '東京都墨田区江東橋4丁目15-1 第六小崎ビル1F',
    popularPlan: {
      name: '月4回プラン',
      description: '完全個室でマシンを使ったマンツーマン指導しています。入会金不要の月謝制です。',
      price: '月4回 27,000円〜（税込）',
    },
    options: [
      'なし',
    ],
    userProfile: {
      ageRange: '20代〜50代と幅広い',
      genderRatio: '女性専用',
      purpose: ['ボディメイク', 'ダイエット', '姿勢改善', '健康維持'],
    },
    basicInfo: {
      hours: '8:00〜21:00',
      closed: '年中無休',
      facilities: ['ロッカー', 'パウダールーム', 'Wi-Fi'],
    },
  },
]

const faqs = [
  {
    question: 'ピラティス初心者でも大丈夫ですか？',
    answer: '問題ありません。錦糸町エリアのピラティススタジオのほとんどが初心者向けのレッスンを用意しています。インストラクターが基礎から指導するため、運動が苦手な方でも始めやすい環境です。',
  },
  {
    question: 'マットピラティスとマシンピラティスの違いは？',
    answer: 'マットピラティスは自重を使ったエクササイズで、マシンピラティスは専用マシン（リフォーマーなど）を使ったトレーニングです。マシンは負荷を調整しやすく、初心者におすすめです。マットは場所を選ばず、自宅でも続けやすい点が特徴です。',
  },
  {
    question: '錦糸町のピラティススタジオの料金相場は？',
    answer: 'グループの月4回は、URBAN CLASSIC PILATES が8,580円、zen place のマットが10,450円、ピラティスK が13,420円、zen place のマシンが15,400円です。マンツーマンの月4回は、ELEMENT（30分）22,000円、STUDIO IVY 28,000円、La pilates 40,000円で、1to1 は40分6,600円の都度払いです（2026年12月27日 各公式で確認）。',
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
    answer: '基本的には、動きやすい服装（Tシャツ、レギンスなど）と飲み物があれば問題ありません。マットやタオルは、スタジオでレンタルできる場合が一般的です。詳細は各スタジオの体験レッスン案内でご確認ください。',
  },
  {
    question: 'ピラティスとヨガの違いは何ですか？',
    answer: 'ピラティスは体幹（コア）を鍛えることに特化したエクササイズです。ヨガは柔軟性と精神的なリラックスを重視します。ピラティスは筋力強化、ヨガは心身のバランスを整えることが主な目的です。目的に合わせてお選びください。',
  },
  {
    question: 'ピラティスで肩こりや腰痛は改善しますか？',
    answer: '改善が期待できます。ピラティスは姿勢改善に効果的で、正しい姿勢を身につけることで肩こりや腰痛の根本原因を解消できます。デスクワークが多い方や立ち仕事の方にもおすすめです。',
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

export default function KinshichoPage() {
  return (
    <>
      <FAQSchema faqs={faqs} />
      <Navigation />
      <BreadcrumbSchema items={[
        { name: 'ホーム', url: 'https://biyori-pilates.com/' },
        { name: '地域別', url: 'https://biyori-pilates.com/area/' },
        { name: '錦糸町', url: 'https://biyori-pilates.com/area/kinshicho/' },
      ]} />

      <main className="pt-20 bg-white">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-warm-50 to-warm-100 py-12 md:py-16">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="text-warm-400 text-xs mb-2">更新日 @2027年01月01日</p>
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-warm-900 mb-4">
              ピラティス錦糸町おすすめ15選<br className="hidden md:block" />
              料金・体験レッスン・マシン対応を比較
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
              <span className="text-warm-600">錦糸町</span>
            </nav>
          </div>
        </section>
        <AreaConclusion studios={studios} areaName="錦糸町" />


        <section className="py-8 bg-white" id="quick-table"><div className="max-w-5xl mx-auto px-6 lg:px-8"><h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-4 text-center">錦糸町のピラティス早見表（料金・体験・場所）</h2><div className="bg-warm-50 border-l-4 border-warm-700 p-4 mb-5 text-sm text-warm-800 leading-relaxed space-y-2"><p className="font-bold">料金の答え（2026年12月27日に各公式ページで確認）</p><p>公式ページで確認できた8店のうち、グループの月4回は <strong>URBAN CLASSIC PILATES 錦糸町の8,580円が最安</strong>です。zen place のマットが10,450円、ピラティスK が13,420円です（税込）。</p><p>体験が無料なのは、URBAN CLASSIC・ピラティスK・1to1 の3店です。マンツーマンは、1to1 の40分 6,600円（都度払い）、ELEMENT の30分 月4回 22,000円、STUDIO IVY の月2回 15,000円から選べます。</p></div>
          <div className="overflow-x-auto"><table className="w-full min-w-[760px] text-sm border-collapse"><thead><tr className="bg-warm-800 text-white"><th className="px-4 py-3 text-left whitespace-nowrap">スタジオ</th><th className="px-4 py-3 text-left whitespace-nowrap">体験</th><th className="px-4 py-3 text-left whitespace-nowrap">月額・回数の料金</th><th className="px-4 py-3 text-left whitespace-nowrap">形式</th><th className="px-4 py-3 text-left whitespace-nowrap">場所・営業時間</th></tr></thead><tbody>
            <tr className="border-b border-warm-200"><td className="px-4 py-3 font-medium">URBAN CLASSIC PILATES 錦糸町</td><td className="px-4 py-3">無料</td><td className="px-4 py-3">月4回 8,580円／月8回 10,780円／通い放題 12,980円（税込）。4か月目から運営管理費 月480円</td><td className="px-4 py-3">30分のマシン・予約不要・男女可</td><td className="px-4 py-3">錦糸町駅 徒歩1分／平日 9:30〜21:00・土祝 9:30〜19:30・日曜休</td></tr>
            <tr className="border-b border-warm-200 bg-warm-50"><td className="px-4 py-3 font-medium">CALDO 錦糸町</td><td className="px-4 py-3">公式サイトで確認</td><td className="px-4 py-3">ホットヨガ 月4回 9,790円、マシンピラティス付き 15,950円／19,800円。別に営業管理費 月980円</td><td className="px-4 py-3">ホットヨガ＋マシン</td><td className="px-4 py-3">南口 徒歩1分／平日 10:00〜22:30・土日祝 8:30〜19:30・金曜休</td></tr>
            <tr className="border-b border-warm-200"><td className="px-4 py-3 font-medium">zen place pilates 錦糸町</td><td className="px-4 py-3">マット 500円／マシン 1,000円（2027年1月のキャンペーン価格）</td><td className="px-4 py-3">マット 月4回 10,450円／通い放題 16,940円、マシン 月4回 15,400円（税込）</td><td className="px-4 py-3">マット・マシンのグループ、プライベート・男女可</td><td className="px-4 py-3">南口 徒歩4分／平日 8:00〜21:00・土日祝 8:00〜18:00</td></tr>
            <tr className="border-b border-warm-200 bg-warm-50"><td className="px-4 py-3 font-medium">ピラティスK オリナス錦糸町店</td><td className="px-4 py-3">0円</td><td className="px-4 py-3">月4回 13,420円／月8回 16,170円（税込）。別に施設維持費 月825円</td><td className="px-4 py-3">マシンのグループ・女性専用</td><td className="px-4 py-3">JR北口 徒歩5分・半蔵門線4番出口 徒歩3分／平日 〜22:00・土祝 9:30〜20:00・日 10:00〜19:00・第1月曜休</td></tr>
            <tr className="border-b border-warm-200"><td className="px-4 py-3 font-medium">ピラティス&amp;ジム 1to1 錦糸町</td><td className="px-4 py-3">0円（通常5,500円）</td><td className="px-4 py-3">40分 6,600円／60分 9,900円／80分 13,200円（税込・都度払い）</td><td className="px-4 py-3">マンツーマン・女性専用</td><td className="px-4 py-3">北口 徒歩6分／7:00〜23:00</td></tr>
            <tr className="border-b border-warm-200 bg-warm-50"><td className="px-4 py-3 font-medium">ELEMENT 錦糸町</td><td className="px-4 py-3">3,300円</td><td className="px-4 py-3">月4回 22,000円／月8回 40,000円／通い放題 55,000円（税込）</td><td className="px-4 py-3">30分のマンツーマン</td><td className="px-4 py-3">徒歩10分／10:00〜22:00</td></tr>
            <tr className="border-b border-warm-200"><td className="px-4 py-3 font-medium">STUDIO IVY 錦糸町</td><td className="px-4 py-3">4,500円</td><td className="px-4 py-3">月2回 15,000円／月4回 28,000円／月8回 52,000円／月12回 75,000円</td><td className="px-4 py-3">完全個室のマンツーマン・男女可</td><td className="px-4 py-3">徒歩7分／8:00〜21:00</td></tr>
            <tr className="border-b border-warm-200 bg-warm-50"><td className="px-4 py-3 font-medium">La pilates 錦糸町</td><td className="px-4 py-3">3,000円</td><td className="px-4 py-3">月1回 12,000円／月2回 22,000円／月4回 40,000円（税込）</td><td className="px-4 py-3">整体＋マシンのマンツーマン・女性専用</td><td className="px-4 py-3">北口 徒歩5分／9:00〜21:00</td></tr>
          </tbody></table></div>
          <p className="text-xs text-warm-500 mt-3 leading-relaxed">表は、この日に公式ページで料金を確認できた店だけです。ほかの掲載店の料金は、各店の公式サイトでご確認ください。出典：<a href="https://urbanclassic.jp/pilates-studio/kinshicho/" target="_blank" rel="noopener noreferrer" className="underline">URBAN CLASSIC PILATES 錦糸町</a>／<a href="https://www.hotyoga-caldo.com/kinshicho/" target="_blank" rel="noopener noreferrer" className="underline">CALDO 錦糸町</a>／<a href="https://www.zenplace.co.jp/studios/pilates-kinshicho" target="_blank" rel="noopener noreferrer" className="underline">zen place 錦糸町</a>／<a href="https://www.zenplace.co.jp/price" target="_blank" rel="noopener noreferrer" className="underline">zen place 料金</a>／<a href="https://pilates-k.jp/studio/tokyo/olinas-kinshicho" target="_blank" rel="noopener noreferrer" className="underline">ピラティスK オリナス錦糸町店</a>／<a href="https://azure-collaboration.co.jp/price/" target="_blank" rel="noopener noreferrer" className="underline">1to1 料金</a>／<a href="https://element-gym.com/element-top/pilates/pilates-all/kinshicho/" target="_blank" rel="noopener noreferrer" className="underline">ELEMENT 錦糸町</a>／<a href="https://www.pilates-ivy.jp/studio/kinshicho" target="_blank" rel="noopener noreferrer" className="underline">STUDIO IVY 錦糸町</a>／<a href="https://la-pilates.jp/studio/kinshicho/" target="_blank" rel="noopener noreferrer" className="underline">La pilates 錦糸町</a></p>
        </div></section>
        <TableOfContents areaName="錦糸町" studioNames={[...studios].sort((a,b)=>(((b as any).officialUrl||'').includes('felmat')?1:0)-(((a as any).officialUrl||'').includes('felmat')?1:0)).map((s) => s.name)} />

        {/* Introduction */}
        <section className="py-12 bg-white">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="text-warm-600 leading-relaxed mb-8">
              本ページでは、錦糸町エリアでおすすめのピラティススタジオ15選をまとめました。
            </p>
            <div className="bg-warm-50 border-l-4 border-warm-400 p-6 mb-8">
              <h2 className="text-lg font-bold text-warm-900 mb-4">このような方におすすめです</h2>
              <ul className="space-y-2 text-warm-700">
                <li className="flex items-start">
                  <span className="text-warm-400 mr-2">✓</span>
                  <span>錦糸町でピラティススタジオを探している</span>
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
                  <span>JR総武線・半蔵門線で通いやすいスタジオがいい</span>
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

        <PriceComparisonTable studios={studios} areaName="錦糸町" />
        <AreaMarketComparison studios={studios} areaName="錦糸町" />

        {/* Studios List */}
        <section className="py-16 bg-warm-50" id="studios">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">
              錦糸町のおすすめピラティススタジオ15選
            </h2>
            <div className="space-y-8">
              {[...studios].sort((a,b)=>(((b as any).officialUrl||'').includes('felmat')?1:0)-(((a as any).officialUrl||'').includes('felmat')?1:0)).map((studio, index) => (
                <StudioCard key={index} studio={studio} index={index} />
              ))}
            </div>
          </div>
        </section>


        {/* Price Market Section */}
        <section className="py-16 bg-white" id="price-market">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">
              錦糸町のピラティス料金相場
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
                    <td className="px-4 py-3">8,580円〜15,400円</td>
                  </tr>
                  <tr className="border-b border-warm-200 bg-warm-50">
                    <td className="px-4 py-3 font-medium">パーソナルレッスン</td>
                    <td className="px-4 py-3">1回 5,500円（30分）〜12,000円</td>
                  </tr>
                  <tr className="border-b border-warm-200">
                    <td className="px-4 py-3 font-medium">体験レッスン</td>
                    <td className="px-4 py-3">無料〜5,500円</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="text-warm-600 mt-4 text-sm leading-relaxed">
              錦糸町は下町の雰囲気が残る親しみやすいエリアで、個人経営の丁寧な指導が受けられるスタジオと大手チェーンが共存しています。都心の繁華街と比べて料金は控えめな傾向があり、初めてピラティスを始める方にも入りやすい価格帯です。近隣の押上エリアと比較検討する方も多いので、両エリアの体験レッスンを受けてみるのも賢い選び方です。
            </p>
          </div>
        </section>

        {/* Cautions Section */}
        <section className="py-16 bg-warm-50" id="cautions">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">
              錦糸町でスタジオを選ぶ際の注意点
            </h2>
            <div className="space-y-6">
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">JR総武線「JR総武線錦糸町駅」からのアクセスを事前確認</h3>
                <p className="text-warm-600 leading-relaxed">
                  錦糸町エリアのスタジオはJR総武線錦糸町駅周辺に集中していますが、出口や改札によって徒歩時間が変わります。初回訪問時は余裕を持って10分前に到着できるよう、事前にルートをご確認ください。JR総武線錦糸町駅は複数路線が乗り入れるため、利用路線によって最適な出口が異なります。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">地元密着型スタジオの予約方法を確認</h3>
                <p className="text-warm-600 leading-relaxed">
                  錦糸町エリアには大手チェーンだけでなく、個人経営のアットホームなスタジオもあります。個人スタジオはWeb予約に対応していない場合もあるため、予約方法（電話・LINE・専用アプリ等）を入会前にご確認ください。常連さんで枠が埋まりやすい人気スタジオもあるので早めの予約がおすすめです。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">料金プランの種類と契約条件をしっかり比較</h3>
                <p className="text-warm-600 leading-relaxed">
                  錦糸町エリアのスタジオは月額制・回数券制・チケット制など料金プランが多様です。入会キャンペーンを利用する場合は最低契約期間（通常3〜6ヶ月）が設定されることが多いので、自分のライフスタイルに合った期間かどうかをご確認ください。レッスン前日〜当日のキャンセル規定もスタジオごとに異なるため、事前にご確認ください。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">近隣エリアのスタジオもあわせて比較する</h3>
                <p className="text-warm-600 leading-relaxed">
                  錦糸町エリアだけでなく、近隣の<Link href="/area/oshiage/" className="text-warm-700 underline hover:text-warm-900">押上</Link>、<Link href="/area/kameido/" className="text-warm-700 underline hover:text-warm-900">亀戸</Link>、<Link href="/area/monzen-nakacho/" className="text-warm-700 underline hover:text-warm-900">門前仲町</Link>エリアにもピラティススタジオがあります。通勤経路や生活圏に合わせて複数エリアのスタジオを比較すると、より自分に合ったスタジオが見つかる可能性が高まります。エリアをまたいで通い放題が使えるチェーン店もご検討ください。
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
                  <strong>錦糸町エリアの豆知識：</strong>錦糸町はアットホームな雰囲気のスタジオが多く、気負わずに通えるのが魅力です。初回はシンプルなTシャツとレギンスで十分です。常連さんとも自然に仲良くなれる距離感が錦糸町ならではです。
                </p>
              </div>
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
                  月額10,000円以下で通える格安スタジオです。セルフマシンや30分完結型など、費用を抑えたい方におすすめです。
                </p>
                <ul className="space-y-2 text-sm">
                  <li className="text-warm-700">• URBAN CLASSIC PILATES 錦糸町（月4回 8,580円）</li>
                  <li className="text-warm-700">• OLUTANA ピラティス 菊川（月4回 8,800円〜）</li>
                  <li className="text-warm-700">• SEPILA 錦糸町（月6回 8,980円）</li>
                </ul>
              </div>
              <div className="border border-warm-200 rounded-lg p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-warm-900 mb-4">マシン完備</h3>
                <p className="text-warm-600 text-sm mb-4">
                  最新のリフォーマーマシンを完備しています。マシンピラティスを本格的に学びたい方におすすめです。
                </p>
                <ul className="space-y-2 text-sm">
                  <li className="text-warm-700">• zen place pilates 錦糸町</li>
                  <li className="text-warm-700">• ピラティスK オリナス錦糸町店</li>
                  <li className="text-warm-700">• My Machine Pilates 錦糸町</li>
                </ul>
              </div>
              <div className="border border-warm-200 rounded-lg p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-warm-900 mb-4">駅近・好アクセス</h3>
                <p className="text-warm-600 text-sm mb-4">
                  錦糸町駅から徒歩5分以内です。JR総武線・半蔵門線を利用でき、仕事帰りや休日にも通いやすい環境です。
                </p>
                <ul className="space-y-2 text-sm">
                  <li className="text-warm-700">• URBAN CLASSIC PILATES 錦糸町（駅徒歩1分）</li>
                  <li className="text-warm-700">• CALDO 錦糸町（駅徒歩1分）</li>
                  <li className="text-warm-700">• zen place pilates 錦糸町（駅徒歩4分）</li>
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
                <h3 className="text-lg font-bold text-warm-900 mb-2">予算 〜10,000円</h3>
                <p className="text-3xl font-bold text-warm-800 mb-4">月4〜6回</p>
                <p className="text-sm text-warm-600 mb-4">
                  グループレッスン・セルフマシン中心です。手軽に始めたい方向けです。
                </p>
                <ul className="text-sm text-warm-700 space-y-1">
                  <li>• URBAN CLASSIC PILATES（月4回 8,580円）</li>
                  <li>• OLUTANA 菊川（8,800円〜）</li>
                  <li>• SEPILA 錦糸町（8,980円）</li>
                </ul>
              </div>
              <div className="border-2 border-warm-500 rounded-lg p-6 text-center bg-warm-50">
                <div className="inline-block bg-warm-800 text-white text-xs px-3 py-1 rounded-full mb-2">人気</div>
                <h3 className="text-lg font-bold text-warm-900 mb-2">予算 10,000〜16,000円</h3>
                <p className="text-3xl font-bold text-warm-800 mb-4">月4回</p>
                <p className="text-sm text-warm-600 mb-4">
                  マシン完備の大手スタジオです。グループ・セミパーソナルです。
                </p>
                <ul className="text-sm text-warm-700 space-y-1">
                  <li>• zen place pilates（10,450円〜）</li>
                  <li>• ピラティスK（13,420円）</li>
                  <li>• Pilates KASANE（15,400円）</li>
                </ul>
              </div>
              <div className="border-2 border-warm-300 rounded-lg p-6 text-center">
                <h3 className="text-lg font-bold text-warm-900 mb-2">予算 20,000円〜</h3>
                <p className="text-3xl font-bold text-warm-800 mb-4">月4回</p>
                <p className="text-sm text-warm-600 mb-4">
                  完全パーソナルレッスンです。短期集中で成果を目指したい方向けです。
                </p>
                <ul className="text-sm text-warm-700 space-y-1">
                  <li>• ELEMENT 錦糸町（22,000円）</li>
                  <li>• Pilates Studio B&B（10,725円/回）</li>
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
                  錦糸町エリアの料金相場はグループの月4回で8,580円〜15,400円です。無理なく継続できる予算を決めることをおすすめします。料金だけでなく、入会金やマット・ウェアのレンタル料などもご確認ください。長く続けるためには、金銭的な負担が少ないことも大切です。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <div className="flex items-center mb-4">
                  <span className="bg-warm-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">3</span>
                  <h3 className="text-xl font-bold text-warm-900">体験レッスンに行く</h3>
                </div>
                <p className="text-warm-600 leading-relaxed">
                  気になるスタジオを2-3つピックアップしたら、必ず体験レッスンに行くことをおすすめします。スタジオの雰囲気、インストラクターとの相性、設備の充実度などは実際に行ってみないとわかりません。ピラティスK・URBAN CLASSIC PILATES・1to1は体験が無料、zen placeのマットは500円（2027年1月のキャンペーン価格）なので、体験レッスンをご利用ください。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <div className="flex items-center mb-4">
                  <span className="bg-warm-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">4</span>
                  <h3 className="text-xl font-bold text-warm-900">通いやすさを確認する</h3>
                </div>
                <p className="text-warm-600 leading-relaxed">
                  通いにくい場所にあるスタジオは、継続が難しくなります。錦糸町はJR総武線と半蔵門線が利用でき、墨田区の商業エリアの中心です。駅から近いスタジオを選ぶと、仕事帰りや休日のお出かけついでにも通えて便利です。スカイツリーも近く、レッスン後の散策も楽しめます。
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
              本ページでは、錦糸町のおすすめピラティススタジオについてご紹介しました。
            </p>
            <p className="text-warm-600 leading-relaxed mb-6">
              本ページでは、錦糸町に数多くあるピラティススタジオから選んだスタジオを掲載しています。スタジオ選びの際の候補としてご活用ください。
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
              体験は、ピラティスK・URBAN CLASSIC PILATES・1to1が無料です。<br />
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
              <AreaModifierSections studios={studios} areaName="錦糸町" />
      </main>

      {/* AIスタジオ相談（遅延ロード・エリア自動セット） */}
      <ConsultantSection areaKey="kinshicho" areaName="錦糸町" />

                  {/* g1-link-202607 */}
            <div className="my-8 bg-white border border-warm-200 p-5">
              <p className="text-xs text-warm-400 uppercase tracking-[0.15em] mb-2">店舗別ガイド</p>
              <p className="text-sm text-warm-700 font-light leading-relaxed mb-3">このエリアの店舗別に料金・体験レッスン・アクセスを整理した詳細ページがあります。</p>
              <div className="flex flex-wrap gap-2">
                <Link href="/brands/kasane-kinshicho/" className="text-xs text-warm-800 border border-warm-300 bg-white px-3 py-1.5 hover:border-warm-500 transition-colors">Pilates KASANE 錦糸町店の料金・体験を見る</Link>
              </div>
            </div>
      <RelatedAreas currentSlug="kinshicho" />
      <SiteFooter />
      <Script src="https://unpkg.com/lucide@latest" strategy="lazyOnload" />
    </>
  )
}

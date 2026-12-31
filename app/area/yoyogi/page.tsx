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
  alternates: { canonical: 'https://biyori-pilates.com/area/yoyogi/' },
  title: '代々木のピラティスおすすめ8選｜代々木駅徒歩5分以内の3店と新宿駅周辺の5店を料金・体験で比較',
  description: '代々木駅（JR・大江戸線）から徒歩5分以内のexeed・Studio Forward・ELEMENTと、新宿駅南口・新宿三丁目周辺のzen place・the SILK・ピラティスK・Mapila・Rintosullの8店を、料金・体験・男女の可否で比較しています。代々木上原駅で探す方向けのページも案内しています。',
  keywords: 'ピラティス,代々木,南新宿,新宿,東京,スタジオ,おすすめ,マシンピラティス,体験レッスン,料金,比較',
}

const studios = [
  {
    // 出典: 店舗責任者 北村様よりメールでご提供（2026-08-26）＋
    //       ELEMENT公式 https://element-gym.com/element-top/pilates/pilates-all/yoyogi/（2026-09-08 取得）で照合。
    //       両者は料金・営業時間・体験料まで一致。設備と電話番号は公式側で補完した。
    // ⚠️ 5タブは全て明示指定する（未設定だとStudioCardが架空のダミー値を描画する）。
    name: 'ELEMENT 代々木店',
    officialUrl: 'https://t.felmat.net/fmcl?ak=U11199J.1.V154352I.U1357808',
    image: '/images/studios/element.webp',
    price: '月4回 22,000円〜（税込）',
    trial: '体験トレーニング 3,300円（当日入会なら体験料なし）',
    features: ['マンツーマン', '1回30分', 'ウェイトトレーニング併用', '月1回カウンセリング', '女性トレーナー在籍日あり', '男女利用可'],
    description:
      'パーソナルマシンピラティスとウェイトトレーニングを組み合わせ、一人ひとりの目的に合わせたプログラムを提供するマンツーマン専門店です。姿勢改善や身体の使い方の改善といったコンディショニングにも対応しています。月1回のカウンセリングで目標設定と進捗を確認しながら継続できる仕組みがあり、女性トレーナーが在籍する曜日もあるため、初心者でも通いやすい環境です。1回30分のレッスンが中心で、月額制の通い放題プランにも対応しています。ウェア・靴・タオル・プロテイン・ドリンク・アメニティがすべて無料レンタルで手ぶらで通えます。JR「代々木駅」から徒歩5分、男女ともに利用できます。',
    access: 'JR山手線・中央総武線／都営大江戸線「代々木駅」徒歩5分 / 「南新宿駅」徒歩4分 / 「新宿駅」徒歩7分',
    address: '〒151-0053 東京都渋谷区代々木2丁目26-1 1桑野ビル 3階 3C号室',
    popularPlan: {
      name: '月4回フルタイムプラン',
      description: 'マンツーマンのマシンピラティスを月4回です。全時間帯で予約できるプランです。時間帯を限定したミックスプランや、回数の多いプランも選べます。',
      price: '月額 22,000円（税込）',
    },
    options: [
      '月4回ミックスプラン 25,500円（税込）',
      '月6回ミックスプラン 40,000円（税込）',
      '月8回フルタイムプラン 40,000円（税込）',
      '全日通い放題プラン 55,000円（税込）',
      'カウンセリングのみは無料',
    ],
    userProfile: {
      ageRange: '公式サイトでご確認ください',
      genderRatio: '男女利用可（男性の利用実績も多数）',
      purpose: ['ボディメイク', '姿勢改善', '運動習慣づくり'],
    },
    basicInfo: {
      hours: '月〜日・祝 10:00〜22:00',
      closed: 'なし',
      facilities: ['ウェアレンタル（無料）', '靴・タオル（無料）', 'プロテイン・ドリンク（無料）', 'アメニティ'],
    },
  },
  {
    name: 'zen place pilates 新宿南口スタジオ',
    officialUrl: 'https://t.felmat.net/fmcl?ak=T98993.1.K142573W.U1357808',
    image: '/images/studios/zen-place-pilates.webp',
    price: '月4回 10,450円〜',
    trial: 'マットグループ初回体験 500円（2027年1月の体験キャンペーン・通常最大3,300円）／2026-12-29公式確認',
    features: ['新宿駅徒歩3分', '代々木駅徒歩8分', '男性利用可', '全国他店利用'],
    description: 'ピラティス専門の大手スタジオです。新宿駅ミライナタワー改札から徒歩3分、代々木駅からも徒歩圏内です。マットグループ・マシングループ・プライベートの3タイプから選べます。全国150店舗以上で他店利用が可能なため、ライフスタイルに合わせて通うことができます。',
    access: 'JR「新宿駅」ミライナタワー改札 徒歩3分 / 東京メトロ「新宿三丁目駅」E6出口 徒歩1分 / JR「代々木駅」徒歩8分',
    address: '東京都新宿区新宿4丁目1-22 新宿コムロビル 2階',
    popularPlan: {
      name: 'フリープラン（マットグループ）',
      description: 'マットグループレッスン通い放題です。全国店舗で他店利用可能です。',
      price: '月額 16,940円（税込）',
    },
    options: [
      '月4回プラン（10,450円〜）',
      'マシングループ体験（3,000円）',
      'プライベートレッスン（体験 9,900円）',
      '体験当日入会で入会金無料',
    ],
    userProfile: {
      ageRange: '20代〜50代が中心',
      purpose: ['姿勢改善', '体幹強化', 'リフレッシュ', '健康維持'],
    },
    basicInfo: {
      hours: '平日 10:00〜22:00 / 土日祝 9:00〜18:00',
      closed: '不定休',
      facilities: ['リフォーマー', 'キャデラック', 'チェア', 'ラダーバレル', 'マット', 'ロッカー'],
    },
  },
  {
    name: 'the SILK 新宿店',
    officialUrl: 'https://t.felmat.net/fmcl?ak=X10489B.1.E162842X.U1357808',
    image: '/images/studios/the-silk.webp',
    price: '月3回 13,280円〜（別途施設利用料 月700円・税込）',
    trial: '体験レッスン 無料',
    features: ['女性専用', '新宿西口駅徒歩1分', '手ぶらで体験可能', '初心者歓迎'],
    description: '女性専用マシンピラティススタジオです。都営大江戸線新宿西口駅D5出口から徒歩1分です。音楽のリズムに合わせた独自のレッスンスタイルで、初心者でも楽しく続けられます。手ぶらで無料体験可能です。',
    access: '都営大江戸線「新宿西口駅」D5出口 徒歩1分 / JR「新宿駅」西口 徒歩5分',
    address: '東京都新宿区西新宿7-1-8 ヒノデビル6階',
    popularPlan: {
      name: 'Standard4（月4回）',
      description: '女性専用マシンピラティス月4回です。音楽に合わせた楽しいレッスンです。',
      price: '月4回 15,280円（税込）',
    },
    options: [
      'Light3（月3回 13,280円）',
      'Full（毎日1回 22,280円）',
      'Full Day（19,280円）',
      '体験・入会金・登録手数料 無料キャンペーンあり',
    ],
    userProfile: {
      ageRange: '20代〜40代が中心',
      genderRatio: '女性100%（女性専用）',
      purpose: ['ボディメイク', '姿勢改善', 'ダイエット', 'リフレッシュ'],
    },
    basicInfo: {
      hours: '7:30〜21:30',
      closed: '年末年始',
      facilities: ['リフォーマーマシン', '更衣室', 'ロッカー', 'パウダールーム', 'ウォーターサーバー'],
    },
  },
  {
    name: 'ピラティスK 新宿店',
    officialUrl: 'https://t.afi-b.com/visit.php?a=O11543l-G384824n&p=E9887623',
    image: '/images/studios/pilates-k.webp',
    price: '月4回 13,420円',
    trial: '体験レッスン 0円（公式の店舗ページ・2026年12月26日確認）',
    features: ['女性専用', '新宿三丁目駅徒歩1分', '部位別プログラム', 'マシン専門'],
    description: '女性専用マシンピラティス専門スタジオです。新宿三丁目駅から徒歩1分です。音楽に合わせた楽しいレッスンと部位別ボディメイクプログラムが充実しています。強度や目的に合わせて選べるクラスが豊富です。',
    access: '東京メトロ「新宿三丁目駅」徒歩1分 / 「新宿駅」徒歩6分（公式表記）',
    address: '東京都新宿区新宿3丁目（詳細は公式サイトでご確認ください）',
    popularPlan: {
      name: 'マンスリー4メンバー（月4回）',
      description: '女性専用マシンピラティス月4回です。部位別プログラムも選べます。',
      price: '月4回 13,420円（税込）',
    },
    options: [
      'マンスリー8メンバー（月8回 16,170円）',
      '追加受講（1回 2,200円）',
      '入会金 5,500円',
    ],
    userProfile: {
      ageRange: '20代〜40代が中心',
      genderRatio: '女性100%（女性専用）',
      purpose: ['ボディメイク', 'ダイエット', '姿勢改善', '運動不足解消'],
    },
    basicInfo: {
      hours: '月〜金 10:00-15:00,17:30-22:00 / 土祝 10:00-19:00 / 日 10:00-17:30',
      closed: '不定休',
      facilities: ['リフォーマーマシン', '更衣室', 'ロッカー', 'パウダールーム'],
    },
  },
  {
    name: 'Mapila（マピラ）新宿店',
    officialUrl: 'https://af.moshimo.com/af/c/click?a_id=5912521&p_id=6687&pc_id=19098&pl_id=85402',
    image: '/images/studios/mapila-shinjuku.webp',
    price: '月額 8,800円〜',
    trial: '体験レッスン 0円',
    features: ['新宿三丁目駅直結', '月額8,800円〜', 'ホットヨガ併設', '手ぶらで体験可能'],
    description: 'マシンピラティスとホットヨガを併設したスタジオです。新宿三丁目駅E6出口直結という抜群のアクセスです。月額8,800円〜と代々木・新宿エリアでは最安クラスの料金設定です。体験はウェア・タオル・靴下付きで手ぶらで参加可能です。',
    access: '東京メトロ「新宿三丁目駅」E6出口直結 / JR「新宿駅」東南口 徒歩5分',
    address: '東京都新宿区新宿4-2-23 新四curumuビルB2F',
    popularPlan: {
      name: 'マシンピラティス月4回',
      description: 'マシンピラティスのグループレッスン月4回です。ホットヨガも利用可能です。',
      price: '月額 8,800円〜（税込）',
    },
    options: [
      '月4回プラン（8,800円〜）',
      '通い放題プランあり',
      '体験当日入会で事務手数料無料',
      '利用開始月の翌月から営業管理費 月980円（公式の新宿店ページ 2026年11月28日確認）',
    ],
    userProfile: {
      ageRange: '20代〜40代が中心',
      purpose: ['ボディメイク', 'ダイエット', 'リフレッシュ', '運動不足解消'],
    },
    basicInfo: {
      hours: '平日 10:00-22:30 / 土日 8:30-19:30 / 祝日 10:00-19:30',
      closed: '毎月1日・6日・16日・26日',
      facilities: ['リフォーマーマシン', 'ホットヨガスタジオ', '更衣室', 'ロッカー'],
    },
  },
  {
    name: 'Rintosull（リントスル）新宿西口駅前店',
    officialUrl: 'https://af.moshimo.com/af/c/click?a_id=5718892&p_id=5919&pc_id=16494&pl_id=75683',
    image: '/images/studios/rintosull.webp',
    price: '4・フルタイム 月10,800円〜（税込）',
    trial: '体験レッスン 無料（姿勢診断付き）',
    features: ['新宿駅徒歩3分', '姿勢診断付き体験', '多彩なクラス', 'LAVA系列'],
    description: 'LAVA系列のマシンピラティススタジオです。新宿駅から徒歩3分です。マシンピラティスに加え、ホットヨガやキックボクシングなど多彩なクラスを提供しています。姿勢診断付きの無料体験レッスンで自分の体の状態を知ることから始められます。',
    access: 'JR「新宿駅」西口 徒歩3分 / 都営大江戸線「新宿西口駅」徒歩2分',
    address: '東京都新宿区西新宿1-5-11 新宿三葉ビル4F',
    popularPlan: {
      name: 'マシンピラティス月4回',
      description: 'マシンピラティスのグループレッスン月4回です。姿勢診断付きです。',
      price: '4・フルタイム 10,800円／ライト・フルタイム 15,800円（税込・公式の店舗ページ 2026年11月13日確認）',
    },
    options: [
      '4・フルタイム（10,800円）',
      '通い放題プランあり',
      'ホットヨガ・キックボクシングも利用可能',
      '体験当日入会で入会金無料',
    ],
    userProfile: {
      ageRange: '20代〜40代が中心',
      genderRatio: '女性100%（女性専用）',
      purpose: ['姿勢改善', 'ボディメイク', 'ダイエット', '運動不足解消'],
    },
    basicInfo: {
      hours: '公式サイトでご確認ください',
      closed: '不定休',
      facilities: ['リフォーマーマシン', 'ホットヨガスタジオ', '更衣室', 'ロッカー', 'シャワー'],
    },
  },
  {
    name: 'exeed Pilates studio 新宿・代々木店',
    image: '/images/studios/exeed-pilates-yoyogi.webp',
    price: 'パーソナル 月2回 16,500円／月4回 32,000円（税込・50分）',
    trial: '体験レッスン 0円（「今だけ体験料無料」・通常 5,500円）',
    features: ['完全個室', '代々木駅徒歩4分', '理学療法士監修', '23時まで営業'],
    description: '完全個室のマシンピラティス専門パーソナルスタジオです。代々木駅から徒歩4分、南新宿駅から徒歩2分です。理学療法士が監修した安心のプログラムです。ピラティスとパーソナルトレーニングの両方に対応しています。朝8時から夜23時まで営業しています。',
    access: 'JR「代々木駅」北口 徒歩4分 / 小田急線「南新宿駅」徒歩2分 / JR「新宿駅」南口 徒歩5分',
    address: '東京都渋谷区代々木2-26-2 第2桑野ビル3-C',
    popularPlan: {
      name: 'パーソナル月4回プラン',
      description: '完全個室でのマンツーマンマシンピラティス（1回50分）を月4回受けるプランです。最低利用期間は3ヶ月です。',
      price: '月4回 32,000円（税込・1回あたり 8,000円）',
    },
    options: [
      '月2回 16,500円／月3回 24,300円（最低3ヶ月）',
      '都度払い 1回 8,800円',
      '4回券 32,800円／8回券 64,800円',
      '入会金 0円',
    ],
    userProfile: {
      ageRange: '30代〜50代が中心',
      purpose: ['姿勢改善', 'リハビリ', '体幹強化', 'ボディメイク'],
    },
    basicInfo: {
      hours: '8:00〜23:00',
      closed: '公式サイトに記載なし',
      facilities: ['リフォーマー', '完全個室', '更衣室'],
    },
  },
  {
    name: 'Studio Forward（スタジオフォワード）代々木',
    image: '/images/studios/studio-forward-yoyogi.webp',
    price: 'プライベート 60分 8,800円',
    trial: '初回体験レッスン 60分 4,400円（ペアは初回 3,300円）',
    features: ['代々木駅北口徒歩4分', '男性ピラティス専門（女性も可・公式表記）', '男性インストラクター', '加圧トレーニング併設'],
    description: '40代以上の方に人気のプライベート・少人数制ピラティススタジオです。代々木駅北口から徒歩4分です。公式サイトでは「40代以上の方が通いやすい、男性ピラティス専門のスタジオ」（女性の参加も歓迎）と案内され、男性インストラクターがレッスンを担当します。加圧トレーニングも併設しています。料金はプライベート60分 8,800円、ペアレッスン50分 4,400円（1人あたり）で、営業時間は9:00〜22:00です（公式サイト studioforward.jp・2026年11月13日確認）。',
    access: 'JR「代々木駅」北口 徒歩4分 / 小田急線「南新宿駅」徒歩2分 / 都営新宿線「新宿駅」8番出口 徒歩6分',
    address: '東京都渋谷区代々木2-27-13 オカダマンション5E',
    popularPlan: {
      name: 'プライベートレッスン',
      description: 'マンツーマンでのピラティスレッスンです。一人ひとりに合わせたプログラムです。',
      price: '60分 8,800円（公式サイトに税表記なし）',
    },
    options: [
      'プライベートレッスン（60分 8,800円）',
      'ペアレッスン（50分 1人 4,400円・初回 3,300円）',
      '加圧トレーニング併設',
      '初回体験レッスン 60分 4,400円',
      '回数券あり',
    ],
    userProfile: {
      ageRange: '40代〜60代が中心',
      purpose: ['腰痛改善', '肩こり改善', '健康維持', '体幹強化'],
    },
    basicInfo: {
      hours: '9:00〜22:00（公式サイトの表記）',
      closed: '公式サイトに記載なし',
      facilities: ['リフォーマー', '加圧トレーニング器具', '更衣室'],
    },
  },
]

const faqs = [
  {
    question: 'ピラティス初心者でも大丈夫ですか？',
    answer: '問題ありません。代々木エリアのスタジオはほとんどが初心者歓迎です。the SILKは体験者の約8割がピラティス未経験者です。zen placeも4段階のレベル分けで安心です。',
  },
  {
    question: 'マットピラティスとマシンピラティスの違いは？',
    answer: 'マットは自重エクササイズ、マシンはリフォーマー等の専用マシンを使用しています。マシンは負荷調整しやすく初心者におすすめです。代々木エリアはマシン専門スタジオが充実しています。',
  },
  {
    question: '代々木のピラティスの料金相場は？',
    answer: 'グループレッスンは月4回で8,800円〜15,280円程度です。Mapilaが月額8,800円〜で最安、zen placeが月4回10,450円〜、ピラティスKが月4回13,420円〜です。マンツーマンの月4回は ELEMENT 代々木店が22,000円（30分）、exeedが32,000円（50分）です（税込・2026年12月26日に公式で確認）。',
  },
  {
    question: 'どのくらいの頻度で通えばいいですか？',
    answer: '初心者は週1〜2回がおすすめです。慣れてきたら週2〜3回が目安です。大切なのは継続することです。',
  },
  {
    question: 'ピラティスで痩せますか？',
    answer: 'インナーマッスルを鍛えることで基礎代謝が上がり、太りにくい体質づくりにつながります。2〜3ヶ月の継続が大切です。',
  },
  {
    question: '体験レッスンは何を持っていけばいいですか？',
    answer: '動きやすい服装と飲み物があれば問題ありません。the SILKは手ぶらで体験可能です（ウェア・タオル無料貸出）。Mapilaもウェア・タオル・靴下付き体験セットがあります。',
  },
  {
    question: 'ピラティスとヨガの違いは何ですか？',
    answer: 'ピラティスは体幹強化・姿勢改善に特化しています。ヨガは柔軟性とリラックス重視です。Mapilaはマシンピラティスとホットヨガの両方が楽しめます。',
  },
  {
    question: '男性でも通えるスタジオはありますか？',
    answer: 'zen place新宿南口、exeed代々木、Studio Forward代々木は男性も可能です。the SILK、ピラティスK、Rintosull 新宿西口駅前店（公式の店舗ページで「女性専用」）は女性専用です。',
  },
  {
    question: '無料で体験できるスタジオは？',
    answer: 'the SILKとRintosullは無料体験があります。zen placeはマットグループ体験500円（2027年1月のキャンペーン価格）です。ピラティスK 新宿店と Mapila 新宿店も体験0円、exeed は「今だけ体験料無料」（通常5,500円）です（各公式・2026年12月26日確認）。',
  },
  {
    question: 'ピラティスはどのくらいで効果が出ますか？',
    answer: '2ヶ月を過ぎた頃から効果を実感される方が多くなっています。最低2ヶ月は継続することをおすすめします。',
  },
]

export default function YoyogiPage() {
  return (
    <>
      <FAQSchema faqs={faqs} />
      <Navigation />
      <BreadcrumbSchema items={[
        { name: 'ホーム', url: 'https://biyori-pilates.com/' },
        { name: '地域別', url: 'https://biyori-pilates.com/area/' },
        { name: '代々木', url: 'https://biyori-pilates.com/area/yoyogi/' },
      ]} />

      <main className="pt-20 bg-white">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-warm-50 to-warm-100 py-12 md:py-16">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="text-warm-400 text-xs mb-2">更新日 @2027年01月01日</p>
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-warm-900 mb-4">
              代々木のピラティスおすすめ8選<br className="hidden md:block" />
              代々木駅・南新宿駅・新宿駅南口から通えるスタジオを料金と体験で比較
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
              <span className="text-warm-600">代々木</span>
            </nav>
          </div>
        </section>
        {/* 2026-10-28 自社カニバリ「代々木 ピラティス」: 代々木駅側の主ページはこのページ。代々木上原駅は /area/yoyogi-uehara/ */}
        <section className="bg-white pt-6"><div className="max-w-4xl mx-auto px-6 lg:px-8"><p className="border border-warm-300 bg-warm-50 px-4 py-3 text-sm text-warm-800 leading-relaxed">🔀 このページはJR・都営大江戸線の<strong>代々木駅</strong>と、隣接する南新宿駅・新宿駅南口から通うスタジオの比較です。代々木駅から徒歩5分以内は、exeed Pilates studio 新宿・代々木店（北口 徒歩4分）、Studio Forward 代々木（北口 徒歩4分）、ELEMENT 代々木店（徒歩5分）の3店です（各カードのアクセス欄の表記）。小田急線・千代田線の<strong>代々木上原駅</strong>で探す方は、駅周辺の9店を比べた<Link href="/area/yoyogi-uehara/" className="underline decoration-warm-400 hover:text-warm-900 font-medium">代々木上原のピラティス比較</Link>をご覧ください（代々木駅とは路線も場所も異なります）。</p></div></section>

        <section className="py-8 bg-white" id="quick-table"><div className="max-w-5xl mx-auto px-6 lg:px-8"><h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-4 text-center">代々木のピラティス早見表（料金・体験・駅徒歩分）</h2><div className="bg-warm-50 border-l-4 border-warm-700 p-4 mb-5 text-sm text-warm-800 leading-relaxed"><p className="font-bold mb-1">料金の答え（税込・2026年12月26日に各公式ページで確認）</p><p>代々木駅から徒歩5分以内の3店はいずれもマンツーマンで、月4回は ELEMENT 代々木店 <strong>22,000円</strong>（1回30分）、exeed Pilates studio 32,000円（1回50分）です。Studio Forward は1回60分 8,800円の都度払いです。</p><p className="mt-2">グループで月4回なら新宿駅側が候補で、Mapila 新宿店 8,800円〜、zen place 新宿南口（マット）10,450円、Rintosull 新宿西口駅前店 10,800円、ピラティスK 新宿店 13,420円、the SILK 新宿店 15,280円です。体験は Mapila・Rintosull・ピラティスK・the SILK が無料です。</p></div><div className="overflow-x-auto"><table className="w-full text-sm border-collapse"><thead><tr className="bg-warm-800 text-white"><th className="px-4 py-3 text-left">スタジオ</th><th className="px-4 py-3 text-left">アクセス</th><th className="px-4 py-3 text-left">形式</th><th className="px-4 py-3 text-left">料金</th><th className="px-4 py-3 text-left">体験</th></tr></thead><tbody>
          <tr className="border-b border-warm-200"><td className="px-4 py-3 font-medium">ELEMENT 代々木店</td><td className="px-4 py-3">代々木駅 徒歩5分</td><td className="px-4 py-3">マンツーマン30分</td><td className="px-4 py-3">月4回 22,000円／月8回 40,000円／通い放題 55,000円（入会金 33,000円・体験後の入会で 16,500円）</td><td className="px-4 py-3">3,300円</td></tr>
          <tr className="border-b border-warm-200 bg-warm-50"><td className="px-4 py-3 font-medium">exeed Pilates studio 新宿・代々木店</td><td className="px-4 py-3">代々木駅 徒歩4分・南新宿駅 徒歩2分</td><td className="px-4 py-3">マンツーマン50分・完全個室</td><td className="px-4 py-3">1回 8,800円／月2回 16,500円／月3回 24,300円／月4回 32,000円（月額は最低3ヶ月・入会金 0円）</td><td className="px-4 py-3">0円（「今だけ」の表記・通常 5,500円）</td></tr>
          <tr className="border-b border-warm-200"><td className="px-4 py-3 font-medium">Studio Forward 代々木</td><td className="px-4 py-3">代々木駅 北口 徒歩4分・南新宿駅 徒歩2分</td><td className="px-4 py-3">マンツーマン60分・ペア50分</td><td className="px-4 py-3">1回 8,800円／ペア 1人 4,400円（税表記なし）</td><td className="px-4 py-3">4,400円（ペア 3,300円）</td></tr>
          <tr className="border-b border-warm-200 bg-warm-50"><td className="px-4 py-3 font-medium">Mapila 新宿店</td><td className="px-4 py-3">新宿三丁目駅 E6出口</td><td className="px-4 py-3">マシンのグループ</td><td className="px-4 py-3">月4回 8,800円〜（公式の料金表は店舗により 7,700〜8,800円）</td><td className="px-4 py-3">0円</td></tr>
          <tr className="border-b border-warm-200"><td className="px-4 py-3 font-medium">zen place pilates 新宿南口（グレード01）</td><td className="px-4 py-3">新宿駅 ミライナタワー改札 徒歩3分</td><td className="px-4 py-3">マット・マシンのグループ、プライベート</td><td className="px-4 py-3">マット 月4回 10,450円／マシン 月4回 15,400円（別途 設備運営管理費 月550円）</td><td className="px-4 py-3">マット 500円／マシン 1,000円（2027年1月の体験予約が対象）</td></tr>
          <tr className="border-b border-warm-200 bg-warm-50"><td className="px-4 py-3 font-medium">Rintosull 新宿西口駅前店</td><td className="px-4 py-3">新宿駅 中央西口 徒歩3分</td><td className="px-4 py-3">マシンのグループ・女性専用</td><td className="px-4 py-3">月4回 10,800円／ライト・フルタイム 15,800円（別途 運営管理費 月680円）</td><td className="px-4 py-3">無料体験会</td></tr>
          <tr className="border-b border-warm-200"><td className="px-4 py-3 font-medium">ピラティスK 新宿店</td><td className="px-4 py-3">新宿三丁目駅 C4出口 徒歩1分</td><td className="px-4 py-3">マシンのグループ・女性専用</td><td className="px-4 py-3">月4回 13,420円／月8回 16,170円（別途 施設維持費 月825円。2027年2月度会費から東京23区は 1,210円）</td><td className="px-4 py-3">0円</td></tr>
          <tr className="border-b border-warm-200 bg-warm-50"><td className="px-4 py-3 font-medium">the SILK 新宿店</td><td className="px-4 py-3">新宿西口駅 D5出口 徒歩1分</td><td className="px-4 py-3">マシンのグループ・女性専用</td><td className="px-4 py-3">月3回 13,280円／月4回 15,280円（別途 施設利用料 月700円）</td><td className="px-4 py-3">無料</td></tr>
        </tbody></table></div><p className="text-warm-500 leading-relaxed mt-3 text-xs">確認した公式ページ: <a href="https://element-gym.com/element-top/pilates/pilates-all/yoyogi/" target="_blank" rel="noopener" className="underline">ELEMENT 代々木店</a>／<a href="https://exeed-pilates.com/" target="_blank" rel="noopener" className="underline">exeed Pilates studio</a>／<a href="https://studioforward.jp/" target="_blank" rel="noopener" className="underline">Studio Forward</a>／<a href="https://pilates-mapila.jp/" target="_blank" rel="noopener" className="underline">Mapila</a>／<a href="https://www.zenplace.co.jp/studios/pilates-shinjuku" target="_blank" rel="noopener" className="underline">zen place 新宿南口</a>／<a href="https://www.zenplace.co.jp/price" target="_blank" rel="noopener" className="underline">zen place 料金</a>／<a href="https://rintosull.jp/shop/tokyo/shinjukunishi/" target="_blank" rel="noopener" className="underline">Rintosull</a>／<a href="https://www.pilates-k.jp/" target="_blank" rel="noopener" className="underline">ピラティスK</a>／<a href="https://the-silk.co.jp/studios/tokyo/shinjuku/" target="_blank" rel="noopener" className="underline">the SILK 新宿店</a>。</p></div></section>

        <TableOfContents areaName="代々木" studioNames={[...studios].sort((a,b)=>(((b as any).officialUrl||'').includes('felmat')?1:0)-(((a as any).officialUrl||'').includes('felmat')?1:0)).map((s) => s.name)} />

        {/* Introduction */}
        <section className="py-12 bg-white">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="text-warm-600 leading-relaxed mb-8">
              本ページでは、代々木・南新宿エリアでおすすめのピラティススタジオ8選をまとめました。
            </p>
            <div className="bg-warm-50 border-l-4 border-warm-400 p-6 mb-8">
              <h2 className="text-lg font-bold text-warm-900 mb-4">このような方におすすめです</h2>
              <ul className="space-y-2 text-warm-700">
                <li className="flex items-start">
                  <span className="text-warm-400 mr-2">✓</span>
                  <span>代々木・南新宿エリアでピラティススタジオを探している</span>
                </li>
                <li className="flex items-start">
                  <span className="text-warm-400 mr-2">✓</span>
                  <span>マシンピラティスを体験してみたい</span>
                </li>
                <li className="flex items-start">
                  <span className="text-warm-400 mr-2">✓</span>
                  <span>無料体験や格安体験のスタジオを知りたい</span>
                </li>
                <li className="flex items-start">
                  <span className="text-warm-400 mr-2">✓</span>
                  <span>駅近で通いやすいスタジオがいい</span>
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

        <PriceComparisonTable studios={studios} areaName="代々木" />

        {/* Studios List */}
        <section className="py-16 bg-warm-50" id="studios">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">
              代々木のおすすめピラティススタジオ8選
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
              代々木のピラティス料金相場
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
                    <td className="px-4 py-3">8,800円〜15,280円</td>
                  </tr>
                  <tr className="border-b border-warm-200 bg-warm-50">
                    <td className="px-4 py-3 font-medium">パーソナルレッスン</td>
                    <td className="px-4 py-3">月4回 22,000円（ELEMENT・30分）〜32,000円（exeed・50分）／都度 1回 8,800円</td>
                  </tr>
                  <tr className="border-b border-warm-200">
                    <td className="px-4 py-3 font-medium">体験レッスン</td>
                    <td className="px-4 py-3">無料〜4,400円</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="text-warm-600 mt-4 text-sm leading-relaxed">
              代々木は商業施設やオフィスが集まる繁華街エリアのため、駅近の好立地スタジオが多く、やや高めの料金設定が目立ちます。一方で大手チェーンの進出も多いため、キャンペーンや月額通い放題プランを上手に活用すれば、実質的なコストを抑えることも可能です。近隣の新宿エリアと比較検討する方も多いので、両エリアの体験レッスンを受けてみるのも賢い選び方です。
            </p>
          </div>
        </section>

        {/* Cautions Section */}
        <section className="py-16 bg-warm-50" id="cautions">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">
              代々木でスタジオを選ぶ際の注意点
            </h2>
            <div className="space-y-6">
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">JR「新宿駅」からのアクセスを事前確認</h3>
                <p className="text-warm-600 leading-relaxed">
                  代々木エリアのスタジオは新宿駅周辺に集中していますが、出口や改札によって徒歩時間が変わります。初回訪問時は余裕を持って10分前に到着できるよう、事前にルートをご確認ください。新宿駅は複数路線が乗り入れるため、利用路線によって最適な出口が異なります。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">繁華街ならではの予約混雑に注意</h3>
                <p className="text-warm-600 leading-relaxed">
                  代々木は人が集まる繁華街のため、平日夜（18時〜21時）と土日午前中はレッスン予約が特に集中します。人気クラスは1週間以上前に満席になることもあります。アプリやWebで空き状況をこまめに確認し、キャンセル待ち機能があるスタジオでは積極的にご活用ください。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">入会キャンペーンの条件と最低契約期間を確認</h3>
                <p className="text-warm-600 leading-relaxed">
                  代々木エリアの多くのスタジオでは、初月無料や入会金無料などの魅力的なキャンペーンを実施しています。ただし、3〜6ヶ月の最低契約期間が条件になっていることが大半です。途中解約すると違約金が発生するケースもあるため、契約前に期間と条件を必ずご確認ください。月の途中入会は日割り計算になるかもご確認ください。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">近隣エリアのスタジオもあわせて比較する</h3>
                <p className="text-warm-600 leading-relaxed">
                  代々木エリアだけでなく、近隣の<Link href="/area/shinjuku/" className="text-warm-700 underline hover:text-warm-900">新宿</Link>、<Link href="/area/yoyogi-uehara/" className="text-warm-700 underline hover:text-warm-900">代々木上原</Link>、<Link href="/area/harajuku/" className="text-warm-700 underline hover:text-warm-900">原宿</Link>エリアにもピラティススタジオがあります。通勤経路や生活圏に合わせて複数エリアのスタジオを比較すると、より自分に合ったスタジオが見つかる可能性が高まります。エリアをまたいで通い放題が使えるチェーン店もご検討ください。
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
                  <strong>代々木エリアの豆知識：</strong>代々木は仕事帰りに立ち寄る方が多いエリアです。荷物が多くなりがちなので、ロッカーの広さやシャワー設備の有無を事前に確認しておくと安心です。ウェアレンタルがあるスタジオなら手ぶらで通えて便利です。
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
                  月4回 11,000円以下で通えるスタジオです。
                </p>
                <ul className="space-y-2 text-sm">
                  <li className="text-warm-700">• Mapila（月額 8,800円〜）</li>
                  <li className="text-warm-700">• Rintosull（月額 10,800円〜）</li>
                </ul>
              </div>
              <div className="border border-warm-200 rounded-lg p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-warm-900 mb-4">女性専用</h3>
                <p className="text-warm-600 text-sm mb-4">
                  女性だけの安心空間です。
                </p>
                <ul className="space-y-2 text-sm">
                  <li className="text-warm-700">• the SILK 新宿（体験無料）</li>
                  <li className="text-warm-700">• ピラティスK 新宿（月4回 13,420円〜）</li>
                </ul>
              </div>
              <div className="border border-warm-200 rounded-lg p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-warm-900 mb-4">駅近アクセス</h3>
                <p className="text-warm-600 text-sm mb-4">
                  駅から徒歩3分以内です。
                </p>
                <ul className="space-y-2 text-sm">
                  <li className="text-warm-700">• the SILK（新宿西口駅 徒歩1分）</li>
                  <li className="text-warm-700">• ピラティスK（新宿三丁目駅 徒歩1分）</li>
                  <li className="text-warm-700">• Rintosull（新宿西口駅 徒歩2分）</li>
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
                週1〜2回から始めることをおすすめします。最低2〜3ヶ月継続で効果を実感できます。
              </p>
              <h3 className="text-xl font-bold text-warm-900 mb-4">ボディメイクが目的の方</h3>
              <p className="text-warm-600 leading-relaxed mb-6">
                週2〜3回が目安です。3〜6ヶ月で目に見える変化が期待できます。
              </p>
              <h3 className="text-xl font-bold text-warm-900 mb-4">体型維持・健康管理</h3>
              <p className="text-warm-600 leading-relaxed">
                週1回のペースで無理なく継続することをおすすめします。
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
                <h3 className="text-lg font-bold text-warm-900 mb-2">予算 〜11,000円</h3>
                <p className="text-3xl font-bold text-warm-800 mb-4">月4回</p>
                <p className="text-sm text-warm-600 mb-4">
                  グループレッスンが中心です。
                </p>
                <ul className="text-sm text-warm-700 space-y-1">
                  <li>• Mapila（8,800円〜/月4回）</li>
                  <li>• Rintosull（10,800円〜/4・フルタイム）</li>
                </ul>
              </div>
              <div className="border-2 border-warm-500 rounded-lg p-6 text-center bg-warm-50">
                <div className="inline-block bg-warm-800 text-white text-xs px-3 py-1 rounded-full mb-2">人気</div>
                <h3 className="text-lg font-bold text-warm-900 mb-2">予算 10,000〜15,000円</h3>
                <p className="text-3xl font-bold text-warm-800 mb-4">月4回</p>
                <p className="text-sm text-warm-600 mb-4">
                  マシン専門スタジオです。
                </p>
                <ul className="text-sm text-warm-700 space-y-1">
                  <li>• zen place（10,450円〜）</li>
                  <li>• the SILK（13,280円〜/月3回）</li>
                  <li>• ピラティスK（13,420円〜）</li>
                </ul>
              </div>
              <div className="border-2 border-warm-300 rounded-lg p-6 text-center">
                <h3 className="text-lg font-bold text-warm-900 mb-2">予算 15,000〜20,000円</h3>
                <p className="text-3xl font-bold text-warm-800 mb-4">月8回〜通い放題</p>
                <p className="text-sm text-warm-600 mb-4">
                  毎日通いたい方向けです。
                </p>
                <ul className="text-sm text-warm-700 space-y-1">
                  <li>• Rintosull（15,800円/ライト・フルタイム）</li>
                  <li>• ピラティスK（16,170円/月8回）</li>
                  <li>• zen place（マットのフリー 16,940円）</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* How to Choose */}
        <section className="py-16 bg-warm-50" id="how-to-choose">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">
              失敗しないスタジオの選び方
            </h2>
            <div className="space-y-8">
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <div className="flex items-center mb-4">
                  <span className="bg-warm-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">1</span>
                  <h3 className="text-xl font-bold text-warm-900">目的を明確にする</h3>
                </div>
                <p className="text-warm-600 leading-relaxed">
                  ダイエット、姿勢改善、体幹強化など目的によって最適なスタジオは変わります。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <div className="flex items-center mb-4">
                  <span className="bg-warm-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">2</span>
                  <h3 className="text-xl font-bold text-warm-900">予算を決める</h3>
                </div>
                <p className="text-warm-600 leading-relaxed">
                  代々木エリアの料金相場はグループ月4回で8,800円〜15,280円、マンツーマン月4回で22,000円〜32,000円です。入会金やキャンペーンもご確認ください。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <div className="flex items-center mb-4">
                  <span className="bg-warm-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">3</span>
                  <h3 className="text-xl font-bold text-warm-900">体験レッスンに行く</h3>
                </div>
                <p className="text-warm-600 leading-relaxed">
                  the SILKとRintosullは無料体験があります。zen placeのマットグループは500円（2027年1月のキャンペーン価格）、ピラティスK 新宿店と Mapila 新宿店は0円で体験可能です。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <div className="flex items-center mb-4">
                  <span className="bg-warm-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">4</span>
                  <h3 className="text-xl font-bold text-warm-900">通いやすさを確認する</h3>
                </div>
                <p className="text-warm-600 leading-relaxed">
                  代々木はJR・小田急線・都営大江戸線・都営新宿線が利用可能です。新宿駅からも徒歩圏内のスタジオが多く、通勤帰りにも便利です。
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
              本ページでは、代々木エリアのおすすめピラティススタジオについてご紹介しました。
            </p>
            <p className="text-warm-600 leading-relaxed mb-6">
              本ページでは、代々木・南新宿エリアにあるピラティススタジオから選んだスタジオを掲載しています。スタジオ選びの際の候補としてご活用ください。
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
              初回限定の体験レッスン無料〜4,400円です。<br />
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
        {/* boost-nav-202606 */}
        <section className="py-12 bg-white">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <div className="bg-warm-50 border border-warm-200 rounded-lg p-6">
              <h2 className="text-lg font-bold text-warm-900 mb-3">📍 近隣エリア・料金データで比較する</h2>
              <p className="text-warm-600 text-sm mb-4">通勤・生活圏のスタジオもあわせて比べると、自分に合った1校が見つかりやすくなります。</p>
              <div className="flex flex-wrap gap-3">
                <Link href="/area/yoyogi-uehara/" className="inline-block bg-white border border-warm-200 rounded-full px-4 py-2 text-sm text-warm-700 hover:border-warm-400 hover:text-warm-900 transition">代々木上原</Link>
                <Link href="/articles/pilates-ryokin-hakusho/" className="inline-block bg-white border border-warm-200 rounded-full px-4 py-2 text-sm text-warm-700 hover:border-warm-400 hover:text-warm-900 transition">全国ピラティス料金白書2026</Link>
              </div>
            </div>
          </div>
        </section>


      {/* AIスタジオ相談（遅延ロード・エリア自動セット） */}
      <ConsultantSection areaKey="yoyogi" areaName="代々木" />

      <RelatedAreas currentSlug="yoyogi" />
      <SiteFooter />
      <Script src="https://unpkg.com/lucide@latest" strategy="lazyOnload" />
    </>
  )
}

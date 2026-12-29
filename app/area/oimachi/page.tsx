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
  alternates: { canonical: 'https://biyori-pilates.com/area/oimachi/' },
  title: '大井町のピラティス｜初心者可・無料体験で選ぶ料金比較',
  description: '大井町エリアでおすすめのピラティススタジオを料金・無料体験・マシン対応で比較しています。初心者向けの選び方、駅近スタジオ、体験レッスンの有無までわかります。',
  keywords: 'ピラティス,大井町,品川,スタジオ,おすすめ,マシンピラティス,体験レッスン,料金,比較',
}

const studios = [
  {
    name: 'zen place pilates 大井町スタジオ',
    officialUrl: 'https://t.felmat.net/fmcl?ak=T98993.1.K142573W.U1357808',
    image: '/images/studios/zen-place-pilates.webp',
    price: '月4回 10,450円〜',
    trial: 'マットグループ初回体験 500円（2027年1月の体験キャンペーン・通常最大3,300円）／2026-12-29公式確認',
    features: ['大井町駅徒歩3分', 'balanced body製マシン', '男性利用可', '全国他店利用'],
    description: 'ピラティス専門の大手スタジオです。大井町駅C出口から徒歩3分です。balanced body製のリフォーマー・キャデラック・チェアなど充実のマシン設備です。マットグループ・マシングループ・プライベートの3タイプです。全国150店舗以上で他店利用可能です。',
    access: 'JR京浜東北線・東急大井町線・りんかい線「大井町駅」C出口 徒歩3分',
    address: '東京都品川区大井1丁目22-5 八木ビル 5階',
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
      hours: '平日 7:00〜21:00 / 土日祝 7:00〜18:00',
      closed: '不定休',
      facilities: ['リフォーマー', 'キャデラック', 'チェア', 'ラダーバレル', 'マット', 'ロッカー'],
    },
  },
  {
    name: 'Rintosull 大井町店',
    officialUrl: 'https://af.moshimo.com/af/c/click?a_id=5718892&p_id=5919&pc_id=16494&pl_id=75683',
    image: '/images/studios/rintosull.webp',
    price: '月4回 8,800円〜',
    trial: '体験レッスンあり',
    features: ['女性専用', '大井町駅徒歩3分', 'LAVA系列', '姿勢診断あり'],
    description: '女性専用マシンピラティススタジオです。LAVA系列のRintosullが大井町にも展開しています。大画面モニターを見ながらリフォーマーを使ったグループレッスンです。姿勢診断で個々の課題を把握してからレッスンに臨めます。月4回8,800円〜とリーズナブルです。',
    access: 'JR京浜東北線・東急大井町線・りんかい線「大井町駅」徒歩3分',
    address: '東京都品川区大井1-11-3YK-6ビル ８F',
    popularPlan: {
      name: 'マシンピラティス月4回プラン',
      description: '女性専用マシンピラティス月4回です。姿勢診断付きです。',
      price: '月4回 8,800円（税込）',
    },
    options: [
      '月4回プラン（8,800円）',
      '通い放題プラン（16,800円）',
      '初月キャンペーンあり',
      'LAVA会員特典あり',
    ],
    userProfile: {
      ageRange: '20代〜40代が中心',
      genderRatio: '女性100%（女性専用）',
      purpose: ['ボディメイク', '姿勢改善', 'ダイエット', '運動不足解消'],
    },
    basicInfo: {
      hours: '公式サイトでご確認ください',
      closed: '不定休',
      facilities: ['リフォーマー', '大画面モニター', '更衣室', 'ロッカー'],
    },
  },
  {
    name: 'Pilates Mee 大井町店',
    officialUrl: 'https://t.felmat.net/fmcl?ak=F10273P.1.9146255O.U1357808',
    image: '/images/studios/pilates-mee.webp',
    price: '1回あたり3,750円 ※37,500円の通い放題コースを月10回利用した場合・公式の算出',
    priceList: ['体験レッスン無料', 'セミパーソナル：月2回 11,000円／月4回 19,800円／通い放題 37,500円（税込）', 'パーソナル：月2回 22,000円／月4回 39,600円／月8回 70,400円（税込）'],
    trial: '体験レッスン無料',
    features: ['女性専用', 'マシンピラティス専門', '最大3名セミパーソナル＋完全パーソナル'],
    description: '1インストラクターにつき最大3名のセミパーソナル方式のマシンピラティススタジオです。1回あたり3,750円（※37,500円の通い放題コースを月10回利用した場合・公式の算出）と手頃な価格でリフォーマーを使った本格レッスンを受けられます。グループより丁寧、パーソナルより手頃な価格帯です。',
    access: '大井町駅 徒歩2分',
    address: '〒140-0014 東京都品川区大井1丁目11−6 寺崎ビル 6階',
    popularPlan: {
      name: 'セミパーソナルプラン',
      description: '最大3名のセミパーソナルマシンピラティスです。',
      price: '1回あたり3,750円 ※37,500円の通い放題コースを月10回利用した場合・公式の算出',
    },
    userProfile: {
      ageRange: '20代〜40代が中心',
      genderRatio: '女性100%（女性専用）',
      purpose: ['ボディメイク', 'ダイエット', '姿勢改善', '運動不足解消'],
    },
    basicInfo: {
      hours: '9:00〜21:15',
      closed: '不定休',
      facilities: ['女性専用トイレ', '着替えスペース', '全身鏡'],
    },
  },
  {
    name: 'SAKURA 大井町店',
    image: '/images/studios/sakura-pilates-gotanda.webp',
    price: '1回 7,975円〜',
    trial: '体験レッスンあり',
    features: ['女性専用', '完全個室', 'パーソナル', '大井町駅徒歩4分'],
    description: '女性専用パーソナルマシンピラティススタジオです。大井町駅から徒歩4分です。完全個室でマンツーマンのリフォーマーレッスンです。ダイエット・姿勢改善・むくみ・冷え性など、完全パーソナルで目的に合わせたサポートしています。1回7,975円〜です。',
    access: 'JR京浜東北線・東急大井町線・りんかい線「大井町駅」徒歩4分',
    address: '東京都品川区大井4-2-9 第一大井町ハイツ 301',
    popularPlan: {
      name: 'パーソナルレッスン',
      description: '女性専用・完全個室のマンツーマンマシンピラティスです。',
      price: '1回 7,975円（税込）',
    },
    options: [
      'パーソナルレッスン（1回7,975円〜）',
      '回数券あり',
      '体験レッスンあり',
      '入会金あり（キャンペーンで無料の場合あり）',
    ],
    userProfile: {
      ageRange: '20代〜50代が中心',
      genderRatio: '女性100%（女性専用）',
      purpose: ['ダイエット', '姿勢改善', 'むくみ改善', 'ボディメイク'],
    },
    basicInfo: {
      hours: '公式サイトでご確認ください',
      closed: '不定休',
      facilities: ['リフォーマー', '完全個室', '更衣室'],
    },
  },
  {
    name: 'STUDIO MUNI 大井町',
    image: '/images/studios/pilates-muni-shimokitazawa.webp',
    price: 'パーソナル 要問合せ',
    trial: '体験レッスンあり',
    features: ['パーソナル', '少人数制', '整形外科医監修', 'ヨガも可能'],
    description: '品川大井町にあるパーソナル＆少人数制の常温ヨガ・ピラティススタジオです。2026年4月よりヨガ・ピラティスに精通した整形外科医によるコンディショニングクラスも開講しています。医学的アプローチとピラティスを融合した専門性の高いレッスンです。',
    access: 'JR京浜東北線・東急大井町線・りんかい線「大井町駅」徒歩圏内',
    address: '東京都品川区大井町付近（詳細は公式サイトでご確認ください）',
    popularPlan: {
      name: 'パーソナルレッスン',
      description: 'パーソナル＆少人数制のヨガ・ピラティスレッスンです。',
      price: '詳細は公式サイトでご確認ください',
    },
    options: [
      'パーソナルレッスン',
      '少人数制グループレッスン',
      'ヨガクラス',
      '整形外科医コンディショニングクラス（2026年4月〜）',
    ],
    userProfile: {
      ageRange: '30代〜50代が中心',
      purpose: ['姿勢改善', '体のケア', 'リハビリ', 'リラックス'],
    },
    basicInfo: {
      hours: '公式サイトでご確認ください',
      closed: '不定休',
      facilities: ['マット', 'プロップス', '更衣室'],
    },
  },
  {
    name: 'LIFE LOG pilates 大井町店',
    officialUrl: 'https://lifelogpilates.com/',
    image: '/images/studios/lifelog-pilates.webp',
    price: '月2回 22,000円／月4回 35,200円（税込）',
    priceList: ['月2回 22,000円／月3回 29,700円／月4回 35,200円／月6回 51,480円（税込）', '8回券 88,000円（有効期限4ヶ月）／ビジター1回 11,880円（税込）'],
    trial: '初回体験 0円（通常11,000円）・入会金 0円（通常22,000円）のキャンペーン',
    features: ['女性専用', '完全個室のマンツーマン', 'ピラティスマシン3台', 'ウェア無料・シャワー完備'],
    description: '女性専用・完全個室のピラティススタジオです。姿勢・呼吸・体の使い方を分析する「BODY ANALYSIS PILATES」を掲げ、毎回その日の状態に合わせてマンツーマンでレッスンを組み立てます。独立型のピラティスマシンを3台備え、レンタルウェアは無料、シャワーとアメニティもあります。同じ運営会社のLIFE LOG GYM（パーソナルトレーニング）と併用できるプランがあります。情報引用元：LIFE LOG pilates公式サイト（2026年11月21日確認）。',
    access: 'JR大井町駅 東口から徒歩約4分',
    address: '東京都品川区南品川6-11-9 アイテラス101',
    popularPlan: {
      name: '月4回コース',
      description: '完全個室・マンツーマンのマシンピラティス。月4回で1回あたり8,800円です。',
      price: '月4回 35,200円（税込）',
    },
    options: [
      '月2回 22,000円／月3回 29,700円／月6回 51,480円（税込）',
      '8回券 88,000円（有効期限4ヶ月）／ビジター1回 11,880円（税込）',
      'キャンペーン：初回体験 0円（通常11,000円）・入会金 0円（通常22,000円）・体験当日入会でトレーニングチケット2枚',
      '支払い方法：クレジットカード・PayPay・現金',
    ],
    userProfile: {
      ageRange: '20代から50代まで',
      ageRangeVerified: true,
      genderRatio: '女性100%（女性専用）',
      purpose: ['姿勢改善', '運動習慣', 'シェイプアップ', '肩こり・腰痛のケア'],
    },
    basicInfo: {
      hours: '公式サイトに記載なし',
      closed: '公式サイトに記載なし',
      facilities: ['完全個室', 'ピラティスマシン3台', 'シャワー', 'レンタルウェア（無料）', 'アメニティ'],
    },
  },
  {
    name: 'LIFE LOG pilates 西大井店（近隣）',
    officialUrl: 'https://lifelogpilates.com/nishioi',
    image: '/images/studios/lifelog-pilates.webp',
    price: '月2回 22,000円／月4回 35,200円（税込）',
    priceList: ['月2回 22,000円／月3回 29,700円／月4回 35,200円／月6回 51,480円（税込）', '8回券 88,000円（有効期限4ヶ月）／ビジター1回 11,880円（税込）'],
    trial: '初回体験 0円（通常11,000円）・入会金 0円（通常22,000円）のキャンペーン',
    features: ['女性専用', '完全個室のマンツーマン', 'JR西大井駅から徒歩約5分'],
    description: 'LIFE LOG pilatesの西大井店です。大井町店と同じく、女性専用・完全個室のマンツーマンでピラティスのレッスンを受けられます。最寄りは大井町駅ではなくJR西大井駅（徒歩約5分）です。料金は公式サイトの料金表（大井町店と共通の掲載）に基づきます。情報引用元：LIFE LOG pilates公式サイト（2026年11月21日確認）。',
    access: 'JR西大井駅から徒歩約5分',
    address: '東京都品川区豊町4-20-11 油惣ビル1F',
    popularPlan: {
      name: '月4回コース',
      description: '完全個室・マンツーマンのピラティス。月4回で1回あたり8,800円です。',
      price: '月4回 35,200円（税込）',
    },
    options: [
      '月2回 22,000円／月3回 29,700円／月6回 51,480円（税込）',
      '8回券 88,000円（有効期限4ヶ月）／ビジター1回 11,880円（税込）',
      'キャンペーン：初回体験 0円（通常11,000円）・入会金 0円（通常22,000円）',
    ],
    basicInfo: {
      hours: '公式サイトに記載なし',
      closed: '公式サイトに記載なし',
      facilities: ['完全個室'],
    },
  },
  {
    name: 'BODY TERRACE 大井町店',
    officialUrl: 'https://bodyterrace.com/',
    image: '/images/studios/body-terrace-oimachi.webp',
    price: 'ピラティスプラン 月2回 22,000円／月4回 37,000円（税込・入会金込み）',
    priceList: ['ピラティスプラン（マンツーマン・マット＋マシン・1回50分・入会金込み）：1回 11,000円／月2回 22,000円／月4回 37,000円／回数券10回 99,000円（税込）'],
    trial: '体験ピラティス（カウンセリング込み60分）通常 5,500円（キャンペーン時は異なる）',
    features: ['女性専用', '完全個室', '女性トレーナーのみ在籍', 'マシン＋マットのマンツーマン'],
    description: '女性専用・完全個室のパーソナルジム＆ピラティススタジオです。女性トレーナーのみが在籍し、ピラティスプランはリフォーマーなどのマシンとマットを組み合わせた1回50分のマンツーマンレッスンです。パーソナルトレーニングとピラティスを併用するプランもあります。青物横丁にも店舗があります。情報引用元：BODY TERRACE公式サイト（2026年11月21日確認）。',
    access: '大井町駅から徒歩3分',
    address: '東京都品川区南品川6-11-9 アイテラス102',
    popularPlan: {
      name: 'ピラティスプラン 月4回コース',
      description: 'マット＋マシンのマンツーマンピラティス（1回50分・入会金込み）です。',
      price: '月4回 37,000円（税込）',
    },
    options: [
      'ピラティスプラン：1回 11,000円／月2回 22,000円／回数券10回 99,000円（税込）',
      'トレーニング×ピラティスプラン：月4回 38,000円／月6回 53,000円／月8回 69,000円（税込）',
      '体験トレーニング・体験ピラティス（各60分）通常 5,500円',
    ],
    basicInfo: {
      hours: '9:00〜22:00',
      closed: '公式サイトに記載なし',
      facilities: ['完全個室', 'リフォーマーなどのピラティスマシン'],
    },
  },
]

const faqs = [
  {
    question: 'ピラティス初心者でも大丈夫ですか？',
    answer: '問題ありません。大井町エリアのスタジオはほとんどが初心者歓迎です。Rintosullは姿勢診断付きのため、初心者でもご自身の課題を把握しやすくなっています。zen placeはマットグループの体験500円（2027年1月のキャンペーン価格）で気軽に試せます。',
  },
  {
    question: 'マットピラティスとマシンピラティスの違いは？',
    answer: 'マットは自重エクササイズ、マシンはリフォーマー等の専用マシンを使用しています。マシンは負荷調整しやすく初心者におすすめです。大井町はマシン専門スタジオが充実しています。',
  },
  {
    question: '大井町のピラティスの料金相場は？',
    answer: 'グループ月4回で8,800円〜10,450円程度です。Rintosullが月4回8,800円〜で最もリーズナブルです。セミパーソナルのPilates Meeは1回あたり3,750円です（※37,500円の通い放題コースを月10回利用した場合・公式の算出）。',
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
    answer: '動きやすい服装と飲み物があれば問題ありません。zen placeはマットグループ体験500円（2027年1月のキャンペーン価格）です。各スタジオの公式サイトで持ち物を確認してください。',
  },
  {
    question: 'ピラティスとヨガの違いは何ですか？',
    answer: 'ピラティスは体幹強化・姿勢改善に特化しています。ヨガは柔軟性とリラックス重視です。STUDIO MUNIはヨガとピラティスの両方を提供しています。',
  },
  {
    question: '男性でも通えるスタジオはありますか？',
    answer: 'zen place大井町とSTUDIO MUNIは男性も通えます。Rintosull、SAKURA、Pilates Mee、LIFE LOG pilates、BODY TERRACEは女性専用です。',
  },
  {
    question: '女性専用のスタジオはどこですか？',
    answer: 'Rintosull大井町、SAKURA大井町、Pilates Mee大井町、LIFE LOG pilates大井町店、BODY TERRACE大井町店は女性専用です。LIFE LOG pilatesとBODY TERRACEは完全個室のマンツーマンです。',
  },
  {
    question: 'ピラティスはどのくらいで効果が出ますか？',
    answer: '2ヶ月を過ぎた頃から効果を実感される方が多くなっています。最低2ヶ月は継続することをおすすめします。',
  },
]

export default function OimachiPage() {
  return (
    <>
      <FAQSchema faqs={faqs} />
      <Navigation />
      <BreadcrumbSchema items={[
        { name: 'ホーム', url: 'https://biyori-pilates.com/' },
        { name: '地域別', url: 'https://biyori-pilates.com/area/' },
        { name: '大井町', url: 'https://biyori-pilates.com/area/oimachi/' },
      ]} />

      <main className="pt-20 bg-white">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-warm-50 to-warm-100 py-12 md:py-16">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="text-warm-400 text-xs mb-2">更新日 @2026年12月01日</p>
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-warm-900 mb-4">
              ピラティス大井町おすすめ8選<br className="hidden md:block" />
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
              <span className="text-warm-600">大井町</span>
            </nav>
          </div>
        </section>

        <TableOfContents areaName="大井町" studioNames={[...studios].sort((a,b)=>(((b as any).officialUrl||'').includes('felmat')?1:0)-(((a as any).officialUrl||'').includes('felmat')?1:0)).map((s) => s.name)} />

        {/* Introduction */}
        <section className="py-12 bg-white">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="text-warm-600 leading-relaxed mb-8">
              本ページでは、大井町エリアでおすすめのピラティススタジオ8選をまとめました。
            </p>
            <div className="bg-warm-50 border-l-4 border-warm-400 p-6 mb-8">
              <h2 className="text-lg font-bold text-warm-900 mb-4">このような方におすすめです</h2>
              <ul className="space-y-2 text-warm-700">
                <li className="flex items-start">
                  <span className="text-warm-400 mr-2">✓</span>
                  <span>大井町でピラティススタジオを探している</span>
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

        <PriceComparisonTable studios={studios} areaName="大井町" />

        {/* Studios List */}
        <section className="py-16 bg-warm-50" id="studios">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">
              大井町のおすすめピラティススタジオ8選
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
              大井町のピラティス料金相場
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
                    <td className="px-4 py-3">1回あたり3,750円〜16,940円（※Pilates Meeは37,500円の通い放題コースを月10回利用した場合・公式の算出）</td>
                  </tr>
                  <tr className="border-b border-warm-200 bg-warm-50">
                    <td className="px-4 py-3 font-medium">パーソナルレッスン</td>
                    <td className="px-4 py-3">1回あたり3,750円〜11,880円（※Pilates Meeは37,500円の通い放題コースを月10回利用した場合・公式の算出。上限はLIFE LOG pilatesのビジター1回）</td>
                  </tr>
                  <tr className="border-b border-warm-200">
                    <td className="px-4 py-3 font-medium">体験レッスン</td>
                    <td className="px-4 py-3">無料〜5,500円</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="text-warm-600 mt-4 text-sm leading-relaxed">
              大井町はビジネス街としての性格が強く、仕事帰りの利用を想定した夜間プランや回数券プランが充実しています。賃料が高めのエリアのため料金は全体的にやや高い傾向ですが、法人契約や福利厚生割引に対応しているスタジオもあるのでご確認ください。近隣の品川エリアと比較検討する方も多いので、両エリアの体験レッスンを受けてみるのも賢い選び方です。
            </p>
          </div>
        </section>

        {/* Cautions Section */}
        <section className="py-16 bg-warm-50" id="cautions">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">
              大井町でスタジオを選ぶ際の注意点
            </h2>
            <div className="space-y-6">
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">JR京浜東北線・東急大井町線・りんかい線「大井町駅」からのアクセスを事前確認</h3>
                <p className="text-warm-600 leading-relaxed">
                  大井町エリアのスタジオは大井町駅周辺に集中していますが、出口や改札によって徒歩時間が変わります。初回訪問時は余裕を持って10分前に到着できるよう、事前にルートをご確認ください。大井町駅は複数路線が乗り入れるため、利用路線によって最適な出口が異なります。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">ビジネス街特有の予約傾向を把握</h3>
                <p className="text-warm-600 leading-relaxed">
                  大井町はオフィス街のため、平日ランチタイム（12時〜13時）と夕方以降（18時〜21時）に予約が集中する傾向があります。逆に土日は比較的空いているスタジオが多いので、平日に通いづらい方は週末を狙うのも手です。また、祝日は営業時間が変更になることがあるので事前にご確認ください。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">入会キャンペーンの条件と最低契約期間を確認</h3>
                <p className="text-warm-600 leading-relaxed">
                  大井町エリアの多くのスタジオでは、初月無料や入会金無料などの魅力的なキャンペーンを実施しています。ただし、3〜6ヶ月の最低契約期間が条件になっていることが大半です。途中解約すると違約金が発生するケースもあるため、契約前に期間と条件を必ずご確認ください。月の途中入会は日割り計算になるかもご確認ください。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">近隣エリアのスタジオもあわせて比較する</h3>
                <p className="text-warm-600 leading-relaxed">
                  大井町エリアだけでなく、近隣の<Link href="/area/shinagawa/" className="text-warm-700 underline hover:text-warm-900">品川</Link>、<Link href="/area/gotanda/" className="text-warm-700 underline hover:text-warm-900">五反田</Link>、<Link href="/area/kamata/" className="text-warm-700 underline hover:text-warm-900">蒲田</Link>エリアにもピラティススタジオがあります。通勤経路や生活圏に合わせて複数エリアのスタジオを比較すると、より自分に合ったスタジオが見つかる可能性が高まります。エリアをまたいで通い放題が使えるチェーン店もご検討ください。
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
                  <strong>大井町エリアの豆知識：</strong>大井町はビジネスパーソンの利用が多いエリアです。スーツやオフィスカジュアルで来てそのまま着替えたい方は、ロッカールームの広さやシャワーの有無を重視してスタジオをお選びください。ウェアレンタルがあれば、大きな荷物を持ち歩く必要がありません。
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
                  月額2万円未満で通えるスタジオです（店舗カードの料金）。
                </p>
                <ul className="space-y-2 text-sm">
                  <li className="text-warm-700">• Rintosull 大井町店（月4回 8,800円〜）</li>
                  <li className="text-warm-700">• zen place pilates 大井町スタジオ（月4回 10,450円〜）</li>
                </ul>
              </div>
              <div className="border border-warm-200 rounded-lg p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-warm-900 mb-4">女性専用</h3>
                <p className="text-warm-600 text-sm mb-4">
                  女性だけの安心空間です。
                </p>
                <ul className="space-y-2 text-sm">
                  <li className="text-warm-700">• Rintosull 大井町店</li>
                  <li className="text-warm-700">• Pilates Mee 大井町店</li>
                  <li className="text-warm-700">• SAKURA 大井町店</li>
                  <li className="text-warm-700">• LIFE LOG pilates 大井町店（完全個室）</li>
                  <li className="text-warm-700">• BODY TERRACE 大井町店（完全個室）</li>
                </ul>
              </div>
              <div className="border border-warm-200 rounded-lg p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-warm-900 mb-4">駅近アクセス</h3>
                <p className="text-warm-600 text-sm mb-4">
                  駅から徒歩2分以内です。
                </p>
                <ul className="space-y-2 text-sm">
                  <li className="text-warm-700">• Pilates Mee 大井町店（大井町駅 徒歩2分）</li>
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
                <h3 className="text-lg font-bold text-warm-900 mb-2">予算 〜13,000円</h3>
                <p className="text-3xl font-bold text-warm-800 mb-4">月3〜4回</p>
                <p className="text-sm text-warm-600 mb-4">
                  グループレッスンが中心です。
                </p>
                <ul className="text-sm text-warm-700 space-y-1">
                  <li>• zen place（10,450円〜/月4回）</li>
                </ul>
              </div>
              <div className="border-2 border-warm-500 rounded-lg p-6 text-center bg-warm-50">
                <div className="inline-block bg-warm-800 text-white text-xs px-3 py-1 rounded-full mb-2">人気</div>
                <h3 className="text-lg font-bold text-warm-900 mb-2">予算 13,000〜15,000円</h3>
                <p className="text-3xl font-bold text-warm-800 mb-4">月4回</p>
                <p className="text-sm text-warm-600 mb-4">
                  マシン専門スタジオです。
                </p>
                <ul className="text-sm text-warm-700 space-y-1">
                  <li>• このページの掲載スタジオでは該当なし（各スタジオの料金は上の店舗カードを参照）</li>
                </ul>
              </div>
              <div className="border-2 border-warm-300 rounded-lg p-6 text-center">
                <h3 className="text-lg font-bold text-warm-900 mb-2">予算 16,000〜29,000円</h3>
                <p className="text-3xl font-bold text-warm-800 mb-4">通い放題</p>
                <p className="text-sm text-warm-600 mb-4">
                  毎日通いたい方向けです。
                </p>
                <ul className="text-sm text-warm-700 space-y-1">
                  <li>• このページの掲載スタジオでは該当なし（各スタジオの料金は上の店舗カードを参照）</li>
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
                  大井町の掲載店のうち、公式サイトで料金を確認できた店舗のグループ月4回は8,800円〜10,450円（zen place pilates 大井町スタジオ（マット）・Rintosull 大井町店・2026年10月確認）です。入会金やキャンペーンもご確認ください。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <div className="flex items-center mb-4">
                  <span className="bg-warm-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">3</span>
                  <h3 className="text-xl font-bold text-warm-900">体験レッスンに行く</h3>
                </div>
                <p className="text-warm-600 leading-relaxed">
                  体験料金は、zen place pilates 大井町スタジオが「マットグループ体験 500円（2027年1月のキャンペーン価格）」、Pilates Mee 大井町店が「体験レッスン無料」です（店舗カードの記載）。最新の条件は各公式サイトでご確認ください。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <div className="flex items-center mb-4">
                  <span className="bg-warm-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">4</span>
                  <h3 className="text-xl font-bold text-warm-900">通いやすさを確認する</h3>
                </div>
                <p className="text-warm-600 leading-relaxed">
                  大井町の掲載スタジオでは、Pilates Mee 大井町店（大井町駅 徒歩2分）、zen place pilates 大井町スタジオ（JR京浜東北線・東急大井町線・りんかい線「大井町駅」C出口 徒歩3分）、Rintosull 大井町店（JR京浜東北線・東急大井町線・りんかい線「大井町駅」徒歩3分）、BODY TERRACE 大井町店（大井町駅から徒歩3分）が駅から近いスタジオです。通う時間帯の経路もご確認ください。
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
              本ページでは、大井町エリアのおすすめピラティススタジオについてご紹介しました。
            </p>
            <p className="text-warm-600 leading-relaxed mb-6">
              本ページでは、大井町にあるピラティススタジオから選んだスタジオを掲載しています。スタジオ選びの際の候補としてご活用ください。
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
              初回限定の体験レッスン無料〜5,500円です。<br />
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
      <ConsultantSection areaKey="oimachi" areaName="大井町" />

                  {/* g1-link-202607 */}
            <div className="my-8 bg-white border border-warm-200 p-5">
              <p className="text-xs text-warm-400 uppercase tracking-[0.15em] mb-2">店舗別ガイド</p>
              <p className="text-sm text-warm-700 font-light leading-relaxed mb-3">このエリアの店舗別に料金・体験レッスン・アクセスを整理した詳細ページがあります。</p>
              <div className="flex flex-wrap gap-2">
                <Link href="/brands/rintosull-oimachi/" className="text-xs text-warm-800 border border-warm-300 bg-white px-3 py-1.5 hover:border-warm-500 transition-colors">Rintosull 大井町店の料金・体験を見る</Link>
                <Link href="/brands/pilates-mee-oimachi/" className="text-xs text-warm-800 border border-warm-300 bg-white px-3 py-1.5 hover:border-warm-500 transition-colors">Pilates Mee大井町店の料金・体験を見る</Link>
              </div>
            </div>
      <RelatedAreas currentSlug="oimachi" />
      <SiteFooter />
      <Script src="https://unpkg.com/lucide@latest" strategy="lazyOnload" />
    </>
  )
}

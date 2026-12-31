import Link from 'next/link'
import { Navigation } from '@/components/Navigation'
import { AreaModifierSections } from '@/components/AreaModifierSections'
import { SiteFooter } from '@/components/SiteFooter'
import { StudioCard } from '@/components/StudioCard'
import { RelatedAreas } from '@/components/RelatedAreas'
import { TableOfContents } from '@/components/TableOfContents'
import Script from 'next/script'
import { PriceComparisonTable } from '@/components/PriceComparisonTable'
import { AreaMarketComparison } from '@/components/AreaMarketComparison'
import { AreaConclusion } from '@/components/AreaConclusion'
import { FAQSchema } from '@/components/FAQSchema'
import { BreadcrumbSchema } from '@/components/BreadcrumbSchema'
import ConsultantSection from '@/components/ConsultantSection'



export const metadata = {
  alternates: { canonical: 'https://biyori-pilates.com/area/shonan/' },
  title: '湘南のピラティス7社を比較｜無料体験4社・月額最安8,800円〜',
  description: '湘南エリアでおすすめのピラティススタジオを料金・無料体験・マシン対応で比較しています。初心者向けの選び方、駅近スタジオ、体験レッスンの有無までわかります。',
  keywords: 'ピラティス,湘南,辻堂,藤沢,神奈川,スタジオ,おすすめ,マシンピラティス,体験レッスン,料金,比較',
}

const studios = [
  {
    name: 'CLUB PILATES 辻堂店',
    officialUrl: 'https://af.moshimo.com/af/c/click?a_id=5805739&p_id=4728&pc_id=12432&pl_id=76281',
    image: '/images/studios/club-pilates.webp',
    price: '月4回 14,190円／月8回 26,290円／通い放題 40,590円（公式店舗ページ・税表記なし）',
    trial: '体験レッスン 無料（30分イントロクラス）',
    features: ['辻堂駅直結', '世界最大級', '15種類の器具', '男性利用可'],
    description: '世界最大級のマシンピラティスブランドです。テラスモール湘南ヴィレッジ1Fに位置し、辻堂駅直結でアクセス抜群です。リフォーマー・スプリングボード・TRX・チェアなど15種類のマシン・器具を完備しています。8つのプログラムと4段階のレベル分けで初心者から上級者まで対応しています。',
    access: 'JR東海道線・湘南新宿ライン「辻堂駅」直結 テラスモール湘南ヴィレッジ1F',
    address: '神奈川県藤沢市辻堂神台1-3-1 テラスモール湘南 湘南ヴィレッジ1F',
    popularPlan: {
      name: 'グループ月4回プラン',
      description: '15種類の器具を使った本格グループレッスンです。4段階のレベル分けで安心です。',
      price: '月4回 14,190円（税表記なし）',
    },
    options: ['月8回 26,290円', '通い放題 40,590円', '入会金 5,500円（税込）', '料金は公式の店舗ページ（2026年12月27日確認）'],
    userProfile: {
      ageRange: '20代〜50代が中心',
      purpose: ['体幹強化', '姿勢改善', 'ボディメイク', 'パフォーマンス向上'],
    },
    basicInfo: {
      hours: '平日 7:00〜21:00 / 土日 7:00〜18:00',
      closed: '不定休',
      facilities: ['リフォーマー', 'スプリングボード', 'TRX', 'チェア', 'Bosu'],
    },
  },
  {
    name: 'Rintosull（リントスル）辻堂店',
    officialUrl: 'https://af.moshimo.com/af/c/click?a_id=5718892&p_id=5919&pc_id=16494&pl_id=75683',
    image: '/images/studios/rintosull.webp',
    price: '月4回 8,800円',
    trial: '無料体験会 0円',
    features: ['女性専用', '辻堂駅徒歩3分', 'LAVA運営', 'リーズナブル'],
    description: 'ホットヨガ大手LAVAが運営する女性専用マシンピラティススタジオです。Luz湘南辻堂6Fに位置し、辻堂駅北口から徒歩3分です。大画面映像を見ながらリフォーマーでトレーニングです。インストラクターが巡回しフォームをご確認ください。',
    access: 'JR東海道本線・湘南新宿ライン「辻堂駅」北口 徒歩3分',
    address: '神奈川県藤沢市辻堂神台1-2-12 Luz湘南辻堂6F',
    popularPlan: {
      name: 'マシンピラティス月4回プラン',
      description: '映像を見ながらリフォーマーでトレーニングです。女性専用の安心空間です。',
      price: '月4回 8,800円（税込）',
    },
    options: ['ライト・フルタイム（2店舗通い放題 13,800円）', 'プレミアム フリー・フルタイム（全店通い放題 16,800円）', '運営管理費 月680円', '入会時の施設使用料 2,500円'],
    userProfile: {
      ageRange: '20代〜40代が中心',
      genderRatio: '女性100%（女性専用）',
      purpose: ['ボディメイク', 'ダイエット', '姿勢改善', '運動不足解消'],
    },
    basicInfo: {
      hours: '月〜金 8:45〜22:20 / 土・祝 7:30〜19:30',
      closed: '毎週日曜・第4木曜',
      facilities: ['リフォーマー', '大画面モニター', '更衣室', 'ロッカー'],
    },
  },
  {
    name: 'VIE PILATES STUDIO 湘南辻堂',
    image: '/images/studios/vie-pilates-shonan.webp',
    price: 'グループ月4回 13,860円／月6回 18,680円／月12回 28,380円（税込）',
    trial: '体験レッスンあり（料金は公式サイトでご確認ください）',
    features: ['少人数制', '3プログラム', 'STOTT認定', '養成コース併設'],
    description: '資格保有の経験豊富なインストラクターによる少人数制グループレッスンとプライベートレッスンを提供しています。ピラティス・ヨガ・TRXの3プログラムでインナーマッスルを強化しています。STOTT PILATES認定インストラクター養成コースも併設しています。',
    access: 'JR東海道線「辻堂駅」西口 徒歩2分（西口店） / 南口 徒歩2分（南口店）',
    address: '神奈川県藤沢市辻堂2-3-1 マリス湘南3F（西口店） / 辻堂2-9-3 辻堂プルミエビル8F（南口店）',
    popularPlan: {
      name: 'グループレッスン月4回',
      description: '最大5〜8名の少人数制です。ピラティス・ヨガ・TRXから選べます。',
      price: '月4回 13,860円（税込）',
    },
    options: ['チケット 1回 3,850円', 'プライベート 月2回 18,700円／月4回 35,850円／月8回 68,640円', '入会金 11,000円', 'STOTT PILATES養成コースあり'],
    userProfile: {
      ageRange: '30代〜50代が中心',
      purpose: ['姿勢改善', '体幹強化', 'リハビリ', 'インストラクター養成'],
    },
    basicInfo: {
      hours: '平日 9:00〜21:00 / 土日 8:00〜19:00',
      closed: '不定休',
      facilities: ['リフォーマー', 'マット', 'TRX', '更衣室'],
    },
  },
  {
    name: 'TSUTAYA Conditioning PILATES 湘南T-SITE店',
    image: '/images/studios/tsutaya-conditioning-pilates-shonan.webp',
    price: '月4回 13,200円／月8回 19,800円（税込）',
    trial: '体験レッスン 0円（お一人様1回まで）',
    features: ['女性専用', '少人数制', '初心者向け', '湘南T-SITE 1号館2F'],
    description: '初心者向けの女性専用マシンピラティス専門店で、少人数制のレッスンです。カルチュア・エクスペリエンス株式会社（CX）が展開する「TSUTAYA Conditioning PILATES」の店舗で、2025年10月1日に湘南T-SITE 1号館2Fにオープンしました。会員は駐車場が2時間無料で、レッスン当日は対象区間のバス無料チケットがもらえます（公式の店舗ページ 2026年11月28日確認）。',
    access: '小田急江ノ島線「本鵠沼駅」徒歩約15分 / 「藤沢駅」北口2番バスのりばからバス約15分・「藤沢SST前」徒歩約1分',
    address: '神奈川県藤沢市辻堂元町6丁目20番1 湘南T-SITE（1号館 2F）',
    popularPlan: {
      name: '通常会員 月4回まで',
      description: '月内に4回までレッスンを受けられる会員プランです。初月は利用開始日に応じて日割りです。',
      price: '月会費 13,200円（税込）',
    },
    options: ['月8回まで 19,800円（税込）', '会員の回数追加受講 3,850円／回', '会員登録料 2,200円（初回のみ・キャンペーンで変わる場合あり）', '料金は公式の店舗ページ（2026年12月27日確認）'],
    userProfile: {
      ageRange: '30代〜50代が中心',
      genderRatio: '女性100%（女性専用）',
      purpose: ['姿勢改善', '健康維持', 'リフレッシュ', 'ボディメイク'],
    },
    basicInfo: {
      hours: '8:00〜21:00',
      closed: '年中無休（年末年始を除く）',
      facilities: ['リフォーマー', '更衣室', 'ブックラウンジ', '駐車場（会員2時間無料）'],
    },
  },
  {
    name: 'zen place pilates 藤沢スタジオ',
    officialUrl: 'https://t.felmat.net/fmcl?ak=T98993.1.K142573W.U1357808',
    image: '/images/studios/zen-place-pilates.webp',
    price: '月4回 10,450円〜',
    trial: 'マットグループ初回体験 500円（2027年1月の体験キャンペーン・通常最大3,300円）／マシングループ初回体験 1,000円（通常5,000円）／2026-12-29公式確認',
    features: ['藤沢駅徒歩2分', '全国他店利用', '男性利用可', '2003年創業（公式）'],
    description: 'ピラティス専門の大手スタジオです。藤沢駅から徒歩2分です。マットグループ・マシングループ・プライベートの3タイプです。全国150店舗以上で他店利用可能です。運営元のzen placeは公式サイトで2003年創業・「20年以上、日本のピラティスをリードしてきました」と案内しています（2026年11月3日確認）。',
    access: 'JR東海道線・小田急江ノ島線「藤沢駅」南口 徒歩2分',
    address: '神奈川県藤沢市南藤沢2-8 2002K&Sビルディング 4階',
    popularPlan: {
      name: 'フリープラン（マットグループ）',
      description: 'マットグループレッスン通い放題です。全国店舗で他店利用可能です。',
      price: '月額 16,940円（税込）',
    },
    options: ['マットグループ 月4回 10,450円／月6回 14,520円', 'リフォーマーグループ 月4回 15,400円／月8回 25,300円', 'プライベート 月4回 38,280円（体験 9,900円〜）', '入会金 33,000円（キャンペーンあり）'],
    userProfile: {
      ageRange: '20代〜50代が中心',
      purpose: ['姿勢改善', '体幹強化', 'リフレッシュ', '健康維持'],
    },
    basicInfo: {
      hours: '平日 7:30〜21:05 / 土日祝 7:30〜20:25',
      closed: '不定休',
      facilities: ['リフォーマー', 'マット', 'ロッカー', '更衣室'],
    },
  },
  {
    name: 'RINNE 辻堂スタジオ',
    officialUrl: 'https://af.moshimo.com/af/c/click?a_id=5912520&p_id=7756&pc_id=22482&pl_id=96671',
    price: 'パーソナル月4回 34,800円（最初の3ヶ月 29,800円）',
    trial: '体験40分 8,800円（体験当日に入会すると体験料0円）',
    features: ['マンツーマン（最初の3ヶ月）', '4ヶ月目からセミパーソナル可', '完全予約制', '辻堂駅徒歩2分'],
    description: 'パーソナルマシンピラティスのスタジオです。入会から3ヶ月は全員マンツーマン（1対1）で、基本の動きを身につけた人は4ヶ月目から最大3名のセミパーソナル（月4回 19,800円）に切り替えられます。体験はマンツーマン40分で、相談・姿勢確認・説明を含みます。料金は税込です（公式の辻堂スタジオページ 2026年11月28日確認）。',
    access: '「辻堂駅」から徒歩2分（車は近隣のコインパーキングを利用）',
    address: '神奈川県茅ヶ崎市本宿町12-11 辻堂NWビル 3F 11号',
    popularPlan: {
      name: 'パーソナルレッスン',
      description: 'マンツーマンのマシンピラティスを月4回受けるプランです。最初の3ヶ月は月5,000円引きです。',
      price: '月4回 34,800円（税込・最初の3ヶ月は29,800円）',
    },
    options: [
      'パーソナル 月6回 49,800円／月8回 59,800円／月12回 85,800円（税込）',
      'セミパーソナル（4ヶ月目から） 月4回 19,800円／月6回 27,800円／月8回 34,800円／月12回 49,800円（税込）',
      '7ヶ月目から月2回プランも選択可（パーソナル 17,800円／セミパーソナル 11,800円）',
      '体験 40分 8,800円（税込）・体験当日に入会すると体験料0円',
    ],
    userProfile: {
      purpose: ['姿勢改善', 'ボディメイク', '体幹強化'],
    },
    basicInfo: {
      hours: '9:00〜21:30（完全予約制）',
      closed: '不定休',
      facilities: ['更衣室', 'ソックス販売・レンタル', '近隣に無料駐輪所'],
    },
  },
  {
    name: 'Pilates Mee 辻堂店',
    officialUrl: 'https://t.felmat.net/fmcl?ak=F10273P.1.9146255O.U1357808',
    image: '/images/studios/pilates-mee.webp',
    price: 'セミパーソナル月4回 19,800円 / パーソナル月4回 39,600円（税込）',
    priceList: ['体験レッスン無料', 'セミパーソナル：月2回 11,000円／月4回 19,800円／通い放題 37,500円（税込）', 'パーソナル：月2回 22,000円／月4回 39,600円／月8回 70,400円（税込）'],
    trial: '体験レッスン無料',
    features: ['女性専用', 'マシンピラティス専門', '最大3名セミパーソナル＋完全パーソナル', '辻堂駅徒歩6分'],
    description: 'インストラクターも全員女性の女性専用マシンピラティススタジオです。セミパーソナルと完全パーソナルから選べます。当日予約ができ、日程変更・キャンセルはレッスン開始3時間前までスマホから操作できます（3時間前を過ぎるとチケット1枚分を消化）。料金は税込です（公式の辻堂店ページ 2026年11月29日確認）。',
    access: '「辻堂駅」から徒歩6分（JR辻堂駅の東改札を出て南口側へ）',
    address: '〒251-0043 神奈川県藤沢市辻堂元町1丁目5-6 102',
    popularPlan: {
      name: 'セミパーソナルプラン',
      description: '1人のインストラクターにつき最大3名のセミパーソナル型マシンピラティスです。月2回・月4回・通い放題から選べます。',
      price: '月4回 19,800円（税込）',
    },
    userProfile: {
      genderRatio: '女性100%（女性専用）',
    },
    basicInfo: {
      hours: '9:00〜21:15',
      closed: '不定休',
      facilities: ['女性専用トイレ', '着替えスペース', '全身鏡', 'WiFi', 'タワーリフォーマー×3'],
    },
  },
]

const faqs = [
  {
    question: 'ピラティス初心者でも大丈夫ですか？',
    answer: '問題ありません。湘南・辻堂エリアのスタジオはほとんどが初心者歓迎です。CLUB PILATESは4段階のレベル分け、Rintosullは映像ガイドで初心者でも安心です。',
  },
  {
    question: 'マットピラティスとマシンピラティスの違いは？',
    answer: 'マットは自重エクササイズ、マシンはリフォーマー等の専用マシンを使用しています。マシンは負荷調整しやすく初心者におすすめです。湘南エリアはマシン専門スタジオが充実しています。',
  },
  {
    question: '湘南エリアのピラティスの料金相場は？',
    answer: 'グループ月4回は、Rintosull 辻堂店が8,800円、zen place 藤沢のマットが10,450円、TSUTAYA Conditioning PILATESが13,200円、VIE PILATES STUDIOが13,860円、CLUB PILATES 辻堂店が14,190円です。セミパーソナルはPilates Mee 辻堂店が月4回19,800円、パーソナルはRINNE 辻堂スタジオが月4回34,800円（最初の3ヶ月は29,800円）です（2026年12月27日 各公式で確認）。',
  },
  {
    question: 'どのくらいの頻度で通えばいいですか？',
    answer: '初心者は週1〜2回がおすすめです。慣れたら週2〜3回に増やすことをおすすめします。大切なのは継続することです。',
  },
  {
    question: 'ピラティスで痩せますか？',
    answer: 'インナーマッスルを鍛えることで基礎代謝が上がり、太りにくい体質づくりにつながります。2〜3ヶ月の継続が大切です。',
  },
  {
    question: '体験レッスンは何を持っていけばいいですか？',
    answer: '動きやすい服装と飲み物があれば問題ありません。CLUB PILATESは無料イントロクラスがあります。各スタジオの持ち物は事前にご確認ください。',
  },
  {
    question: 'ピラティスとヨガの違いは何ですか？',
    answer: 'ピラティスは体幹強化・姿勢改善に特化しています。ヨガは柔軟性とリラックス重視です。VIE PILATESではヨガクラスも受講できます。',
  },
  {
    question: '男性でも通えるスタジオはありますか？',
    answer: 'CLUB PILATES辻堂、zen place藤沢、VIE PILATESは男性も通えます。Rintosull、TSUTAYA Conditioning PILATES、Pilates Meeは女性専用です。',
  },
  {
    question: '無料で体験できるスタジオは？',
    answer: 'CLUB PILATES 辻堂店（30分のイントロクラス）、Rintosull 辻堂店、TSUTAYA Conditioning PILATES（お一人様1回まで）、Pilates Mee 辻堂店の4店は体験が0円です。RINNE 辻堂スタジオは8,800円ですが、体験当日に入会すると0円になります。zen place 藤沢はマット500円・マシン1,000円（2027年1月のキャンペーン価格・12月29日確認）です（2026年12月27日 各公式で確認）。',
  },
  {
    question: 'ピラティスはどのくらいで効果が出ますか？',
    answer: '2ヶ月を過ぎた頃から効果を実感される方が多くなっています。最低2ヶ月は継続することをおすすめします。',
  },
]

export default function ShonanPage() {
  return (
    <>
      <FAQSchema faqs={faqs} />
      <Navigation />
      <BreadcrumbSchema items={[
        { name: 'ホーム', url: 'https://biyori-pilates.com/' },
        { name: '地域別', url: 'https://biyori-pilates.com/area/' },
        { name: '湘南・辻堂', url: 'https://biyori-pilates.com/area/shonan/' },
      ]} />

      <main className="pt-20 bg-white">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-warm-50 to-warm-100 py-12 md:py-16">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="text-warm-400 text-xs mb-2">更新日 @2027年01月01日</p>
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-warm-900 mb-4">
              ピラティス湘南・辻堂おすすめ7選<br className="hidden md:block" />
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
              <span className="text-warm-600">湘南・辻堂</span>
            </nav>
          </div>
        </section>
        <AreaConclusion studios={studios} areaName="湘南・辻堂" />


        <section className="py-8 bg-white" id="quick-table"><div className="max-w-5xl mx-auto px-6 lg:px-8"><h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-4 text-center">湘南・辻堂のピラティス早見表（料金・体験・場所）</h2><div className="bg-warm-50 border-l-4 border-warm-700 p-4 mb-5 text-sm text-warm-800 leading-relaxed space-y-2"><p className="font-bold">料金の答え（2026年12月27日に各公式ページで確認）</p><p>グループレッスン月4回は、<strong>Rintosull 辻堂店の8,800円が最安</strong>です。zen place 藤沢のマットが10,450円、TSUTAYA Conditioning PILATES が13,200円、VIE PILATES STUDIO が13,860円、CLUB PILATES 辻堂店が14,190円です。</p><p>体験が0円なのは、Rintosull・CLUB PILATES・TSUTAYA Conditioning PILATES・Pilates Mee の4店です。マンツーマンは RINNE の月4回 34,800円（最初の3ヶ月 29,800円）、3名までのセミパーソナルは Pilates Mee の月4回 19,800円からです。</p></div>
          <div className="overflow-x-auto"><table className="w-full min-w-[760px] text-sm border-collapse"><thead><tr className="bg-warm-800 text-white"><th className="px-4 py-3 text-left whitespace-nowrap">スタジオ</th><th className="px-4 py-3 text-left whitespace-nowrap">体験</th><th className="px-4 py-3 text-left whitespace-nowrap">月額・回数の料金</th><th className="px-4 py-3 text-left whitespace-nowrap">形式</th><th className="px-4 py-3 text-left whitespace-nowrap">場所・営業時間</th></tr></thead><tbody>
            <tr className="border-b border-warm-200"><td className="px-4 py-3 font-medium">Rintosull 辻堂店</td><td className="px-4 py-3">0円</td><td className="px-4 py-3">月4回 8,800円／2店舗通い放題 13,800円／全店通い放題 16,800円（税込）。別に運営管理費 月680円</td><td className="px-4 py-3">マシンのグループ・女性専用</td><td className="px-4 py-3">辻堂駅北口 徒歩3分／月〜金 8:45〜22:20・土祝 7:30〜19:30・日曜と第4木曜休</td></tr>
            <tr className="border-b border-warm-200 bg-warm-50"><td className="px-4 py-3 font-medium">zen place pilates 藤沢</td><td className="px-4 py-3">マット 500円／マシン 1,000円（2027年1月のキャンペーン価格）</td><td className="px-4 py-3">マット 月4回 10,450円／通い放題 16,940円、マシン 月4回 15,400円（税込）</td><td className="px-4 py-3">マット・マシンのグループ、プライベート・男女可</td><td className="px-4 py-3">藤沢駅南口 徒歩2分／平日 7:30〜21:05・土日祝 7:30〜20:25</td></tr>
            <tr className="border-b border-warm-200"><td className="px-4 py-3 font-medium">TSUTAYA Conditioning PILATES 湘南T-SITE店</td><td className="px-4 py-3">0円（1人1回）</td><td className="px-4 py-3">月4回 13,200円／月8回 19,800円（税込）</td><td className="px-4 py-3">マシンの少人数制・女性専用</td><td className="px-4 py-3">藤沢駅北口からバス約15分／8:00〜21:00・年末年始休</td></tr>
            <tr className="border-b border-warm-200 bg-warm-50"><td className="px-4 py-3 font-medium">VIE PILATES STUDIO（西口店・南口店）</td><td className="px-4 py-3">公式サイトで確認</td><td className="px-4 py-3">グループ 月4回 13,860円／月6回 18,680円、プライベート 月4回 35,850円（税込）</td><td className="px-4 py-3">少人数グループ・プライベート</td><td className="px-4 py-3">辻堂駅 西口・南口 各徒歩2分／平日 9:00〜21:00・土日 8:00〜19:00</td></tr>
            <tr className="border-b border-warm-200"><td className="px-4 py-3 font-medium">CLUB PILATES 辻堂店</td><td className="px-4 py-3">0円（30分）</td><td className="px-4 py-3">月4回 14,190円／月8回 26,290円／通い放題 40,590円（公式に税表記なし）</td><td className="px-4 py-3">マシンのグループ・男女可</td><td className="px-4 py-3">辻堂駅直結（テラスモール湘南ヴィレッジ1F）／平日 7:00〜21:00・土日 7:00〜18:00</td></tr>
            <tr className="border-b border-warm-200 bg-warm-50"><td className="px-4 py-3 font-medium">Pilates Mee 辻堂店</td><td className="px-4 py-3">0円</td><td className="px-4 py-3">セミパーソナル 月2回 11,000円／月4回 19,800円／通い放題 37,500円、パーソナル 月4回 39,600円（税込）</td><td className="px-4 py-3">3名までのセミパーソナル・個別・女性専用</td><td className="px-4 py-3">辻堂駅 徒歩6分／9:00〜21:15</td></tr>
            <tr className="border-b border-warm-200"><td className="px-4 py-3 font-medium">RINNE 辻堂スタジオ</td><td className="px-4 py-3">8,800円（当日入会で0円）</td><td className="px-4 py-3">パーソナル 月4回 34,800円（最初の3ヶ月 29,800円）、セミパーソナル 月4回 19,800円（4ヶ月目から・税込）</td><td className="px-4 py-3">マンツーマン・完全予約制</td><td className="px-4 py-3">辻堂駅 徒歩2分／9:00〜21:30</td></tr>
          </tbody></table></div>
          <p className="text-xs text-warm-500 mt-3 leading-relaxed">入会金や初期費用は別にかかる店があります。出典：<a href="https://rintosull.jp/shop/kanagawa/tsujido/" target="_blank" rel="noopener noreferrer" className="underline">Rintosull 辻堂店</a>／<a href="https://www.zenplace.co.jp/studios/pilates-fujisawa" target="_blank" rel="noopener noreferrer" className="underline">zen place 藤沢</a>／<a href="https://www.zenplace.co.jp/price" target="_blank" rel="noopener noreferrer" className="underline">zen place 料金</a>／<a href="https://tc.tsite.jp/store/kanagawa/1981-shonan-t-site/" target="_blank" rel="noopener noreferrer" className="underline">TSUTAYA Conditioning PILATES 湘南T-SITE店</a>／<a href="https://viepilatesstudio.com/price/" target="_blank" rel="noopener noreferrer" className="underline">VIE PILATES STUDIO 料金</a>／<a href="https://clubpilates.co.jp/studio/tsujido/" target="_blank" rel="noopener noreferrer" className="underline">CLUB PILATES 辻堂店</a>／<a href="https://rinne-pilates.com/studio/tsujido" target="_blank" rel="noopener noreferrer" className="underline">RINNE 辻堂スタジオ</a></p>
        </div></section>
        <TableOfContents areaName="湘南・辻堂" studioNames={[...studios].sort((a,b)=>(((b as any).officialUrl||'').includes('felmat')?1:0)-(((a as any).officialUrl||'').includes('felmat')?1:0)).map((s) => s.name)} />

        {/* Introduction */}
        <section className="py-12 bg-white">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="text-warm-600 leading-relaxed mb-8">
              本ページでは、湘南・辻堂エリアでおすすめのピラティススタジオ7選をまとめました。
            </p>
            <div className="bg-warm-50 border-l-4 border-warm-400 p-6 mb-8">
              <h2 className="text-lg font-bold text-warm-900 mb-4">このような方におすすめです</h2>
              <ul className="space-y-2 text-warm-700">
                <li className="flex items-start">
                  <span className="text-warm-400 mr-2">✓</span>
                  <span>湘南・辻堂でピラティススタジオを探している</span>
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

        <PriceComparisonTable studios={studios} areaName="湘南・辻堂" />
        <AreaMarketComparison studios={studios} areaName="湘南・辻堂" />

        {/* Studios List */}
        <section className="py-16 bg-warm-50" id="studios">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">
              湘南・辻堂のおすすめピラティススタジオ7選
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
              湘南・辻堂のピラティス料金相場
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
                    <td className="px-4 py-3">8,800円〜15,400円</td>
                  </tr>
                  <tr className="border-b border-warm-200 bg-warm-50">
                    <td className="px-4 py-3 font-medium">パーソナルレッスン</td>
                    <td className="px-4 py-3">月4回 34,800円〜39,600円</td>
                  </tr>
                  <tr className="border-b border-warm-200">
                    <td className="px-4 py-3 font-medium">体験レッスン</td>
                    <td className="px-4 py-3">無料〜8,800円</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="text-warm-600 mt-4 text-sm leading-relaxed">
              湘南・辻堂は海に近い開放的な雰囲気が魅力のエリアです。観光客向けの体験クラスからしっかり通える月額プランまで幅広く、リゾート感覚で通えるスタジオもあります。地元密着型スタジオは料金も良心的なのでご確認ください。近隣の藤沢エリアと比較検討する方も多いので、両エリアの体験レッスンを受けてみるのも賢い選び方です。
            </p>
          </div>
        </section>

        {/* Cautions Section */}
        <section className="py-16 bg-warm-50" id="cautions">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">
              湘南・辻堂でスタジオを選ぶ際の注意点
            </h2>
            <div className="space-y-6">
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">JR東海道線・湘南新宿ライン「辻堂駅」からのアクセスを事前確認</h3>
                <p className="text-warm-600 leading-relaxed">
                  湘南・辻堂エリアのスタジオは辻堂駅周辺に集中していますが、出口や改札によって徒歩時間が変わります。初回訪問時は余裕を持って10分前に到着できるよう、事前にルートをご確認ください。辻堂駅は複数路線が乗り入れるため、利用路線によって最適な出口が異なります。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">観光シーズンの混雑に備えた予約を</h3>
                <p className="text-warm-600 leading-relaxed">
                  湘南・辻堂は観光エリアとしても人気のため、GW・夏休み・年末年始は体験レッスンの申し込みが増加します。地元の方は観光シーズンを避けた平日昼間が快適に通える時間帯です。ビジター利用を受け付けるスタジオもあるので、旅行のついでに体験するのもおすすめです。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">季節による料金プランの違いに注意</h3>
                <p className="text-warm-600 leading-relaxed">
                  湘南・辻堂エリアでは季節限定のキャンペーンや、夏季限定の短期集中プランを提供するスタジオもあります。年間を通して通うなら月額制が割安ですが、特定の時期だけ通いたい方は回数券をご検討ください。入会時のキャンペーンは時期によって内容が変わるので、タイミングを見計らうのもポイントです。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">近隣エリアのスタジオもあわせて比較する</h3>
                <p className="text-warm-600 leading-relaxed">
                  湘南・辻堂エリアだけでなく、近隣の<Link href="/area/fujisawa/" className="text-warm-700 underline hover:text-warm-900">藤沢</Link>、<Link href="/area/kamakura/" className="text-warm-700 underline hover:text-warm-900">鎌倉</Link>、<Link href="/area/yokohama/" className="text-warm-700 underline hover:text-warm-900">横浜</Link>エリアにもピラティススタジオがあります。通勤経路や生活圏に合わせて複数エリアのスタジオを比較すると、より自分に合ったスタジオが見つかる可能性が高まります。エリアをまたいで通い放題が使えるチェーン店もご検討ください。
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
                  <strong>湘南・辻堂エリアの豆知識：</strong>湘南・辻堂は海沿いのエリアならではの開放感が魅力です。特に夏場は汗をかきやすいので、制汗スプレーや替えのTシャツを持参すると快適です。海風で髪が乱れやすい時期は、ヘアバンドやヘアゴムも忘れずにご用意ください。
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
                  <li className="text-warm-700">• Rintosull（リントスル）辻堂店（月4回 8,800円）</li>
                  <li className="text-warm-700">• zen place pilates 藤沢スタジオ（月4回 10,450円〜）</li>
                  <li className="text-warm-700">• TSUTAYA Conditioning PILATES 湘南T-SITE店（月4回 13,200円）</li>
                  <li className="text-warm-700">• VIE PILATES STUDIO（グループ月4回 13,860円）</li>
                  <li className="text-warm-700">• CLUB PILATES 辻堂店（月4回 14,190円）</li>
                </ul>
              </div>
              <div className="border border-warm-200 rounded-lg p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-warm-900 mb-4">女性専用</h3>
                <p className="text-warm-600 text-sm mb-4">
                  女性だけの安心空間です。
                </p>
                <ul className="space-y-2 text-sm">
                  <li className="text-warm-700">• Rintosull（リントスル）辻堂店</li>
                  <li className="text-warm-700">• TSUTAYA Conditioning PILATES 湘南T-SITE店</li>
                </ul>
              </div>
              <div className="border border-warm-200 rounded-lg p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-warm-900 mb-4">駅近アクセス</h3>
                <p className="text-warm-600 text-sm mb-4">
                  駅から徒歩2分以内です。
                </p>
                <ul className="space-y-2 text-sm">
                  <li className="text-warm-700">• CLUB PILATES 辻堂店（JR東海道線・湘南新宿ライン「辻堂駅」直結 テラスモール湘南ヴィレッジ1F）</li>
                  <li className="text-warm-700">• zen place pilates 藤沢スタジオ（JR東海道線・小田急江ノ島線「藤沢駅」南口 徒歩2分）</li>
                  <li className="text-warm-700">• RINNE 辻堂スタジオ（「辻堂駅」から徒歩2分）</li>
                  <li className="text-warm-700">• VIE PILATES STUDIO（「辻堂駅」西口・南口から各徒歩2分）</li>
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
                  <li>• Rintosull（8,800円/月4回）</li>
                  <li>• zen place（マット 10,450円/月4回）</li>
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
                  <li>• TSUTAYA Conditioning PILATES（月4回 13,200円）</li>
                  <li>• CLUB PILATES（月4回 14,190円）</li>
                </ul>
              </div>
              <div className="border-2 border-warm-300 rounded-lg p-6 text-center">
                <h3 className="text-lg font-bold text-warm-900 mb-2">予算 16,800円〜</h3>
                <p className="text-3xl font-bold text-warm-800 mb-4">通い放題</p>
                <p className="text-sm text-warm-600 mb-4">
                  毎日通いたい方向けです。
                </p>
                <ul className="text-sm text-warm-700 space-y-1">
                  <li>• Rintosull（全店通い放題 16,800円）</li>
                  <li>• zen place（マット通い放題 16,940円）</li>
                  <li>• Pilates Mee（セミパーソナル通い放題 37,500円）</li>
                  <li>• CLUB PILATES（通い放題 40,590円）</li>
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
                  湘南・辻堂の掲載店のグループ月4回は8,800円〜15,400円です（2026年12月27日 各公式で確認）。最安はRintosull 辻堂店の8,800円です。入会金や管理費、キャンペーンもご確認ください。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <div className="flex items-center mb-4">
                  <span className="bg-warm-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">3</span>
                  <h3 className="text-xl font-bold text-warm-900">体験レッスンに行く</h3>
                </div>
                <p className="text-warm-600 leading-relaxed">
                  体験が0円なのは、CLUB PILATES 辻堂店、Rintosull 辻堂店、TSUTAYA Conditioning PILATES 湘南T-SITE店、Pilates Mee 辻堂店です。zen place 藤沢はマット500円・マシン1,000円（2027年1月のキャンペーン価格・12月29日確認）、RINNE 辻堂スタジオは8,800円（当日入会で0円）です（2026年12月27日 各公式で確認）。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <div className="flex items-center mb-4">
                  <span className="bg-warm-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">4</span>
                  <h3 className="text-xl font-bold text-warm-900">通いやすさを確認する</h3>
                </div>
                <p className="text-warm-600 leading-relaxed">
                  湘南・辻堂の掲載スタジオでは、CLUB PILATES 辻堂店（JR東海道線・湘南新宿ライン「辻堂駅」直結 テラスモール湘南ヴィレッジ1F）、zen place pilates 藤沢スタジオ（JR東海道線・小田急江ノ島線「藤沢駅」南口 徒歩2分）、RINNE 辻堂スタジオ（「辻堂駅」から徒歩2分）、Rintosull（リントスル）辻堂店（JR東海道本線・湘南新宿ライン「辻堂駅」北口 徒歩3分）、VIE PILATES STUDIO（「辻堂駅」西口・南口から各徒歩2分）が駅から近いスタジオです。通う時間帯の経路もご確認ください。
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
              本ページでは、湘南・辻堂エリアのおすすめピラティススタジオについてご紹介しました。
            </p>
            <p className="text-warm-600 leading-relaxed mb-6">
              本ページでは、湘南・辻堂にあるピラティススタジオから選んだスタジオを掲載しています。スタジオ選びの際の候補としてご活用ください。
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
              初回限定の体験レッスンは無料〜8,800円です（店舗カードの記載）。<br />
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
              <AreaModifierSections studios={studios} areaName="湘南・辻堂" />
      </main>

      {/* AIスタジオ相談（遅延ロード・エリア自動セット） */}
      <ConsultantSection areaKey="shonan" areaName="湘南・辻堂" />

                  {/* g1-link-202607 */}
            <div className="my-8 bg-white border border-warm-200 p-5">
              <p className="text-xs text-warm-400 uppercase tracking-[0.15em] mb-2">店舗別ガイド</p>
              <p className="text-sm text-warm-700 font-light leading-relaxed mb-3">このエリアの店舗別に料金・体験レッスン・アクセスを整理した詳細ページがあります。</p>
              <div className="flex flex-wrap gap-2">
                <Link href="/brands/club-pilates-tsujido/" className="text-xs text-warm-800 border border-warm-300 bg-white px-3 py-1.5 hover:border-warm-500 transition-colors">CLUB PILATES 辻堂店の料金・体験を見る</Link>
              </div>
            </div>
      <RelatedAreas currentSlug="shonan" />
      <SiteFooter />
      <Script src="https://unpkg.com/lucide@latest" strategy="lazyOnload" />
    </>
  )
}

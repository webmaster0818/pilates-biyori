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
import { AreaQuickAnswer } from '@/components/AreaQuickAnswer'
import { AreaModifierSections } from '@/components/AreaModifierSections'
import { FAQSchema } from '@/components/FAQSchema'
import { BreadcrumbSchema } from '@/components/BreadcrumbSchema'
import ConsultantSection from '@/components/ConsultantSection'



export const metadata = {
  alternates: { canonical: 'https://biyori-pilates.com/area/iidabashi/' },
  title: '飯田橋のピラティス6社を比較｜飯田橋駅徒歩1分が2社・無料体験4社・月4回8,580円〜',
  description: '飯田橋駅から通えるピラティス6社を比較。駅徒歩1分はzen place（B4b出口）とURBAN CLASSIC PILATES、体験無料はURBAN・CLUB PILATES・Repilates・Dr.ピラティスの4社、月4回は8,580円〜（各公式・2026年11月23日確認）。',
  keywords: 'ピラティス,飯田橋,神楽坂,東京,スタジオ,おすすめ,マシンピラティス,体験レッスン,料金,比較',
}

const studios = [
  {
    name: 'zen place pilates 飯田橋スタジオ',
    officialUrl: 'https://t.felmat.net/fmcl?ak=T98993.1.K142573W.U1357808',
    image: '/images/studios/zen-place-pilates.webp',
    price: '月4回 10,450円〜',
    trial: 'マットグループ初回体験 500円（2027年1月の体験キャンペーン・通常3,300円〜）／マシングループ初回体験 1,000円（通常5,000円）／2026-12-29公式確認',
    trialSource: { url: 'https://www.zenplace.co.jp/studios/pilates-iidabashi', checkedAt: '2026-11-12' },
    features: ['飯田橋駅徒歩1分', '男性利用可', 'マット&マシン', '全国他店利用'],
    description: 'ピラティス専門の大手スタジオです。飯田橋駅B4b出口から徒歩1分、JR西口から徒歩3分です。東西線・南北線・有楽町線・大江戸線の4路線利用可能です。マットグループ・マシングループ・プライベートの3タイプから選べます。全国150店舗以上で他店利用可能です。',
    access: '東京メトロ「飯田橋駅」B4b出口 徒歩1分 / JR「飯田橋駅」西口 徒歩3分',
    address: '東京都新宿区揚場町1-1 揚場ビル 4F',
    popularPlan: {
      name: 'フリープラン（マットグループ）',
      description: 'マットグループレッスン通い放題です。全国店舗で他店利用可能です。',
      price: '月額 16,940円（税込）',
    },
    options: [
      '月4回プラン（10,450円〜）',
      'マシングループ体験（3,000円）',
      'プライベートレッスン（体験 9,900円）',
      '体験当日入会で入会金33,000円→無料',
    ],
    userProfile: {
      ageRange: '20代〜50代が中心',
      purpose: ['姿勢改善', '体幹強化', 'リフレッシュ', '健康維持'],
    },
    basicInfo: {
      hours: '平日 9:00〜21:00 / 土日祝 7:30〜17:00',
      closed: '不定休',
      facilities: ['リフォーマー', 'マット', 'ロッカー', '更衣室', 'Wi-Fi'],
    },
  },
  {
    name: 'URBAN CLASSIC PILATES 飯田橋店',
    officialUrl: 'https://t.felmat.net/fmcl?ak=Z11337L.1.X156352B.U1357808',
    image: '/images/studios/urban-classic-pilates.webp',
    price: 'マンスリー4（月4回）8,580円〜（税込）',
    trial: '無料体験（公式の店舗ページ・2026年11月23日確認）',
    trialSource: { url: 'https://urbanclassic.jp/pilates-studio/iidabashi/', checkedAt: '2026-11-23' },
    features: ['飯田橋駅徒歩1分', '予約不要', '30分サーキット', 'マシンピラティス'],
    description: 'マシンピラティスとファンクショナルトレーニングを組み合わせた30分のサーキット形式のスタジオです（レッスンは予約不要）。公式の店舗ページでは「飯田橋駅」（JR・東京メトロ・都営大江戸線）から徒歩1分と案内されています。入会時のみ施設利用料2,200円（税込）、4か月目の月会費から運営管理費 月480円（税込）がかかります。',
    access: 'JR・東京メトロ・都営大江戸線「飯田橋駅」徒歩1分（公式表記）',
    address: '東京都新宿区揚場町2-16 第2東文堂ビル 8F',
    popularPlan: {
      name: 'レギュラー（通い放題）',
      description: '予約不要の30分サーキットに通い放題（1日1回まで）です。',
      price: '月額 12,980円（税込）',
    },
    options: [
      'マンスリー4（月4回）8,580円（税込）',
      'マンスリー8（月8回）10,780円（税込）',
      'レギュラー（通い放題）12,980円（税込）',
      '入会時の施設利用料 2,200円（税込）・4か月目から運営管理費 月480円（税込）',
    ],
    userProfile: {
      ageRange: '20代〜50代が中心',
      purpose: ['時短トレーニング', 'ボディメイク', '運動習慣づくり', '料金重視'],
    },
    basicInfo: {
      hours: '平日 9:30〜21:30 / 土祝 9:30〜19:30（フロント受付 平日11:00〜20:00・土祝11:00〜17:00）',
      closed: '日曜日',
      facilities: ['リフォーマー', 'ファンクショナルマシン', '更衣室'],
    },
  },
  {
    name: 'CLUB PILATES 神楽坂店',
    officialUrl: 'https://af.moshimo.com/af/c/click?a_id=5805739&p_id=4728&pc_id=12432&pl_id=62397',
    image: '/images/studios/club-pilates.webp',
    price: '月4回 14,190円／月8回 26,290円／通い放題 40,590円（公式店舗ページ・税表記なし）',
    trial: '体験レッスン 無料（30分イントロクラス）',
    features: ['世界最大級', '神楽坂駅徒歩30秒', '15種類の器具', '男性利用可'],
    description: '世界最大級のマシンピラティスブランドです。神楽坂駅1A出口から徒歩30秒です。最大12名の少人数制グループレッスンで、リフォーマー・スプリングボード・TRX・チェアなど15種類のマシン・器具を1人1台完備しています。8つのプログラムと4段階のレベル分けです。',
    access: '東京メトロ東西線「神楽坂駅」1A出口 徒歩30秒',
    address: '東京都新宿区神楽坂6-48 トモスビル 2F',
    popularPlan: {
      name: 'グループ月4回プラン',
      description: '15種類の器具を使った本格グループレッスンです。4段階のレベル分けで安心です。',
      price: '月4回 14,190円（税表記なし）',
    },
    options: ['月8回 26,290円', '通い放題 40,590円', '入会金 5,500円（税込）', '料金は公式の店舗ページ（2026年10月14日確認）'],
    userProfile: {
      ageRange: '20代〜50代が中心',
      purpose: ['体幹強化', '姿勢改善', 'ボディメイク', 'パフォーマンス向上'],
    },
    basicInfo: {
      hours: '月〜金 7:00-21:00 / 土 7:00-17:30 / 日 7:00-17:00（公式の店舗ページ・2026年11月23日確認）',
      closed: '不定休',
      facilities: ['リフォーマー', 'スプリングボード', 'TRX', 'チェア', 'Bosu'],
    },
  },
  {
    name: 'ルルト 飯田橋・神楽坂店', officialUrl: 'https://t.felmat.net/fmcl?ak=L12015F.1.E165311J.U1357808',
    image: '/images/studios/luluto.webp',
    price: '月3回 29,700円〜',
    trial: '公式の店舗一覧で体験受付停止中と表示（公式サイトでご確認ください）',
    features: ['理学療法士指導', '完全マンツーマン', '月3回 29,700円〜', '男性も可（公式FAQ）'],
    description: '理学療法士が監修・指導する完全マンツーマンのパーソナルマシンピラティススタジオです。医学的根拠に基づいた指導で、怪我予防やリハビリにも対応しています。飯田橋・神楽坂店は公式の店舗一覧で体験受付停止中と表示されています（公式サイトでご確認ください）。',
    access: '東京メトロ「飯田橋駅」B1出口 徒歩6分 / JR東口 徒歩7分 / 都営大江戸線「牛込神楽坂駅」徒歩5分',
    address: '東京都新宿区筑土八幡町5-12 相川ビル 2F',
    popularPlan: {
      name: '月4回コース',
      description: '理学療法士による完全マンツーマンのマシンピラティスです。',
      price: '月4回 38,400円（税込）',
    },
    options: [
      '月3回コース（29,700円）',
      '月6回コース（55,800円）',
      '月8回コース（72,000円）',
      '入会金 22,000円（体験当日入会で無料）',
    ],
    userProfile: {
      ageRange: '20代〜50代が中心',
      purpose: ['姿勢改善', 'リハビリ', '怪我予防', 'パフォーマンス向上'],
    },
    basicInfo: {
      hours: '9:00〜21:00（公式の店舗ページ・店舗により異なる場合あり）',
      closed: '不定休',
      facilities: ['リフォーマー', 'キャデラック', 'チェア', '完全プライベート空間'],
    },
  },
  {
    name: 'Repilates 飯田橋神楽坂店',
    officialUrl: 'https://px.a8.net/svt/ejp?a8mat=4B650J+3TJ72A+5FZU+5YJRM',
    image: '/images/studios/repilates.webp',
    price: '月3回 12,900円〜（公式表記・税表記なし）',
    trial: '体験レッスン 無料（期間限定キャンペーン・通常3,300円のグループ体験・50分・初回1回・公式の店舗ページ 2026年10月29日確認）',
    features: ['女性専用', '飯田橋駅エリア', '月3回12,900円〜', 'マシン専門'],
    description: '女性専用マシンピラティス専門スタジオです。スタジオは飯田橋駅がある新宿区下宮比町にあります。マシンを使ったグループレッスンで、月3回12,900円からです（公式表記・税表記なし）。月3回・4回・6回・8回・通い放題から選べます。',
    access: '「飯田橋駅」周辺（新宿区下宮比町。公式の店舗ページに徒歩分の記載なし）',
    address: '東京都新宿区下宮比町1-4 飯田橋御幸ビル B1F',
    popularPlan: {
      name: '月4回プラン',
      description: 'マシンピラティスのグループレッスン月4回です（公式トップの表記。価格は店舗により異なる場合があります）。',
      price: '月4回 14,190円（税表記なし）',
    },
    options: [
      '月3回 12,900円／月6回 19,650円／月8回 23,000円／通い放題 28,490円',
      'プライベートチケット 1回 9,900円',
      'ドロップイン 4,500円',
      '入会金 5,000円・事務手数料 5,000円（体験当日の入会で無料）',
    ],
    userProfile: {
      ageRange: '20代〜40代が中心',
      genderRatio: '女性100%（女性専用）',
      purpose: ['ボディメイク', 'ダイエット', '姿勢改善', '運動不足解消'],
    },
    basicInfo: {
      hours: '8:00〜21:00（水曜は7:30〜）',
      closed: '不定休',
      facilities: ['リフォーマーマシン', '更衣室', 'ロッカー'],
    },
  },
  {
    name: 'Dr.ピラティス 神楽坂・飯田橋店',
    officialUrl: 'https://t.felmat.net/fmcl?ak=Z11979O.1.Z164554L.U1357808',
    image: '/images/studios/dr-pilates.webp',
    price: '月4回(45分) 29,700円〜 / 月4回(60分) 39,600円〜',
    trial: '体験トレーニング 無料（入会金も0円・公式の店舗ページ表示・2026年10月23日確認）',
    features: ['マンツーマン（パーソナル）', 'マシン・マット両対応', '医師推奨パーソナルジムNo.1受賞'],
    description: '医師推奨のパーソナルジム受賞歴を持つDr.トレーニング系列のパーソナルピラティススタジオです。マシン・マット両対応のマンツーマン指導で、姿勢改善やボディメイクを目指せます。公式の店舗ページでは飯田橋駅B3出口から徒歩3分・JR飯田橋駅西口から徒歩5分と案内されています。',
    access: '東京メトロ「飯田橋駅」B3出口 徒歩3分 / JR「飯田橋駅」西口 徒歩5分 / 大江戸線「牛込神楽坂駅」A3出口 徒歩3分（公式表記）',
    address: '東京都新宿区神楽坂3-2-9 八洋神楽坂ビル 3F',
    basicInfo: {
      hours: '9:00〜22:00（公式の店舗ページ・2026年11月23日確認）',
      closed: '公式の店舗ページに記載なし',
      facilities: ['マシン', 'マット'],
    },
  },
]

const faqs = [
  {
    question: 'ピラティス初心者でも大丈夫ですか？',
    answer: '問題ありません。飯田橋・神楽坂エリアのスタジオはほとんどが初心者歓迎です。CLUB PILATESは4段階のレベル分けがあります。',
  },
  {
    question: 'マットピラティスとマシンピラティスの違いは？',
    answer: 'マットは自重エクササイズ、マシンはリフォーマー等の専用マシンを使用しています。マシンは負荷調整しやすく初心者におすすめです。飯田橋エリアはマシン対応スタジオが充実しています。',
  },
  {
    question: '飯田橋・神楽坂エリアの料金相場は？',
    answer: 'グループ月4回で8,580円〜14,190円程度です（各公式・2026年11月23日確認）。URBAN CLASSIC PILATES（予約不要の30分サーキット）がマンスリー4 8,580円（税込）、zen placeが月4回10,450円〜、CLUB PILATES・Repilatesが14,190円です。マンツーマンはDr.ピラティスが月4回29,700円（45分）、ルルトが月3回29,700円〜です。',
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
    answer: '動きやすい服装と飲み物があれば問題ありません。CLUB PILATESは無料イントロクラスがあります。',
  },
  {
    question: 'ピラティスとヨガの違いは何ですか？',
    answer: 'ピラティスは体幹強化・姿勢改善に特化しています。ヨガは柔軟性とリラックス重視です。zen placeはヨガスタジオも運営しており、両方楽しめます。',
  },
  {
    question: '男性でも通えるスタジオはありますか？',
    answer: 'zen place飯田橋とCLUB PILATES神楽坂は男性も通えます。Repilatesは女性専用です。',
  },
  {
    question: '理学療法士のレッスンを受けられるスタジオは？',
    answer: 'ルルトは理学療法士が監修・指導するパーソナルスタジオです。医学的根拠に基づいた指導で怪我予防やリハビリにも対応しています。',
  },
  {
    question: 'ピラティスはどのくらいで効果が出ますか？',
    answer: '2ヶ月を過ぎた頃から効果を実感される方が多くなっています。最低2ヶ月は継続することをおすすめします。',
  },
]

export default function IidabashiPage() {
  return (
    <>
      <FAQSchema faqs={faqs} />
      <Navigation />
      <BreadcrumbSchema items={[
        { name: 'ホーム', url: 'https://biyori-pilates.com/' },
        { name: '地域別', url: 'https://biyori-pilates.com/area/' },
        { name: '飯田橋', url: 'https://biyori-pilates.com/area/iidabashi/' },
      ]} />

      <main className="pt-20 bg-white">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-warm-50 to-warm-100 py-12 md:py-16">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="text-warm-400 text-xs mb-2">更新日 @2026年12月27日</p>
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-warm-900 mb-4">
              ピラティス飯田橋おすすめ6選<br className="hidden md:block" />
              飯田橋駅からの徒歩分・料金・体験レッスンを比較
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
              <span className="text-warm-600">飯田橋</span>
            </nav>
          </div>
        </section>
        <section className="bg-white pt-6"><div className="max-w-4xl mx-auto px-6 lg:px-8"><p className="border border-warm-300 bg-warm-50 px-4 py-3 text-sm text-warm-800 leading-relaxed">🔀 このページは<strong>飯田橋駅</strong>（JR・東西線・有楽町線・南北線・大江戸線）から通うスタジオの比較です。東西線の<strong>神楽坂駅</strong>・大江戸線の牛込神楽坂駅側（the SILK 神楽坂店・Pilates Meeなど）で探す方は<Link href="/area/kagurazaka/" className="underline decoration-warm-400 hover:text-warm-900 font-medium">神楽坂のピラティス比較</Link>をご覧ください。</p></div></section>
        <AreaQuickAnswer areaName="飯田橋" rows={[
          { label: '店舗数', text: '飯田橋駅から通えるスタジオを6社掲載しています。駅徒歩1分はzen place pilates 飯田橋スタジオ（メトロB4b出口・JR西口は徒歩3分）とURBAN CLASSIC PILATES 飯田橋店。Dr.ピラティス 神楽坂・飯田橋店はB3出口から徒歩3分、ルルト 飯田橋・神楽坂店はB1出口から徒歩6分、CLUB PILATES 神楽坂店は東西線神楽坂駅1A出口から徒歩30秒です（各公式の表記）。' },
          { label: '料金', text: '月4回の目安は、URBAN CLASSIC PILATES 8,580円（税込・予約不要の30分サーキット）、zen place 10,450円〜（マットグループ）、Repilates・CLUB PILATES 14,190円。マンツーマンはDr.ピラティス 月4回29,700円（45分）、ルルト 月4回38,400円（税込）です。' },
          { label: '体験', text: 'URBAN CLASSIC PILATES・CLUB PILATES（30分）・Repilates（期間限定・通常3,300円）・Dr.ピラティスが無料。zen placeはマットグループ初回体験 500円（2027年1月のキャンペーン価格・通常3,300円〜）、ルルトは公式の店舗ページで「定員満了のため新規受付を停止」と表示されています（2026年11月23日確認）。' },
          { label: '神楽坂駅側', text: '東西線神楽坂駅・大江戸線牛込神楽坂駅の近く（the SILK 神楽坂店・Pilates Mee 神楽坂・飯田橋店など6社）は、神楽坂のピラティス比較ページで比べられます。' },
        ]} note="値は下の早見表・各スタジオカードと同じ公式サイトの表記（2026年11月23日確認）。" />
        <section className="py-8 bg-white" id="by-station"><div className="max-w-5xl mx-auto px-6 lg:px-8"><h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-4 text-center">飯田橋のピラティス早見表（駅徒歩・形式・月額の下限・体験）</h2><p className="text-warm-600 leading-relaxed mb-6 text-sm">掲載6社を、飯田橋駅から近い順に並べました。徒歩分・月額・体験料金は各スタジオの公式サイトの表記です（2026年11月23日確認・特記のないものは税込）。</p><div className="overflow-x-auto"><table className="w-full text-sm border-collapse"><thead><tr className="bg-warm-800 text-white"><th className="px-4 py-3 text-left">スタジオ（住所）</th><th className="px-4 py-3 text-left">飯田橋駅から</th><th className="px-4 py-3 text-left">形式</th><th className="px-4 py-3 text-left">月額の下限</th><th className="px-4 py-3 text-left">体験</th></tr></thead><tbody>
          <tr className="border-b border-warm-200"><td className="px-4 py-3 font-medium">zen place pilates 飯田橋スタジオ（揚場町1-1）</td><td className="px-4 py-3">B4b出口 徒歩1分／JR西口 徒歩3分</td><td className="px-4 py-3">マット・マシンのグループ、プライベート（男女可）</td><td className="px-4 py-3">マットグループ月4回 10,450円</td><td className="px-4 py-3">マットグループ 500円・マシングループ 1,000円（2027年1月のキャンペーン価格）</td></tr>
          <tr className="border-b border-warm-200 bg-warm-50"><td className="px-4 py-3 font-medium">URBAN CLASSIC PILATES 飯田橋店（揚場町2-16）</td><td className="px-4 py-3">徒歩1分</td><td className="px-4 py-3">マシン＋ファンクショナルの30分サーキット（予約不要）</td><td className="px-4 py-3">マンスリー4 8,580円（入会時に施設利用料2,200円）</td><td className="px-4 py-3">無料</td></tr>
          <tr className="border-b border-warm-200"><td className="px-4 py-3 font-medium">Dr.ピラティス 神楽坂・飯田橋店（神楽坂3-2-9）</td><td className="px-4 py-3">B3出口 徒歩3分／JR西口 徒歩5分</td><td className="px-4 py-3">マンツーマン（マシン・マット）</td><td className="px-4 py-3">月4回（45分）29,700円・入会金0円</td><td className="px-4 py-3">無料</td></tr>
          <tr className="border-b border-warm-200 bg-warm-50"><td className="px-4 py-3 font-medium">ルルト 飯田橋・神楽坂店</td><td className="px-4 py-3">B1出口 徒歩6分／JR東口 徒歩7分</td><td className="px-4 py-3">マンツーマン（理学療法士監修）</td><td className="px-4 py-3">月3回 29,700円</td><td className="px-4 py-3">定員満了のため新規受付停止中（公式の店舗ページ）</td></tr>
          <tr className="border-b border-warm-200"><td className="px-4 py-3 font-medium">Repilates 飯田橋神楽坂店（下宮比町1-4）</td><td className="px-4 py-3">公式に徒歩分の記載なし</td><td className="px-4 py-3">マシンのグループ（女性専用）</td><td className="px-4 py-3">月3回 12,900円・月4回 14,190円（税表記なし）</td><td className="px-4 py-3">無料（期間限定・通常3,300円・50分）</td></tr>
          <tr className="border-b border-warm-200 bg-warm-50"><td className="px-4 py-3 font-medium">CLUB PILATES 神楽坂店（神楽坂6-48）</td><td className="px-4 py-3">—（東西線で1駅・神楽坂駅1A出口 徒歩30秒）</td><td className="px-4 py-3">マシンのグループ（最大12名）</td><td className="px-4 py-3">月4回 14,190円・入会金5,500円（税表記なし）</td><td className="px-4 py-3">無料（30分）</td></tr>
        </tbody></table></div><p className="text-warm-600 leading-relaxed mt-4 text-sm">月額をいちばん抑えられるのは URBAN CLASSIC PILATES（マンスリー4 8,580円・予約不要）で、マットとマシンのグループを選びたい場合は zen place（月4回 10,450円〜）、マンツーマンなら Dr.ピラティス（体験・入会金とも0円）が候補です。zen place の駅徒歩分は東京メトロ B4b出口から、Dr.ピラティス は B3出口からの公式表記です。</p></div></section>
        <AreaConclusion studios={studios} areaName="飯田橋" />


        <TableOfContents areaName="飯田橋・神楽坂" studioNames={[...studios].sort((a,b)=>(((b as any).officialUrl||'').includes('felmat')?1:0)-(((a as any).officialUrl||'').includes('felmat')?1:0)).map((s) => s.name)} />

        {/* Introduction */}
        <section className="py-12 bg-white">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="text-warm-600 leading-relaxed mb-8">
              本ページでは、飯田橋・神楽坂エリアでおすすめのピラティススタジオ6選をまとめました。
            </p>
            <div className="bg-warm-50 border-l-4 border-warm-400 p-6 mb-8">
              <h2 className="text-lg font-bold text-warm-900 mb-4">このような方におすすめです</h2>
              <ul className="space-y-2 text-warm-700">
                <li className="flex items-start">
                  <span className="text-warm-400 mr-2">✓</span>
                  <span>飯田橋・神楽坂でピラティススタジオを探している</span>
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

        <PriceComparisonTable studios={studios} areaName="飯田橋・神楽坂" />
        <AreaMarketComparison studios={studios} areaName="飯田橋・神楽坂" />

        {/* Studios List */}
        <section className="py-16 bg-warm-50" id="studios">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">
              飯田橋・神楽坂のおすすめピラティススタジオ6選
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
              飯田橋・神楽坂のピラティス料金相場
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
                    <td className="px-4 py-3">3,300円〜29,700円</td>
                  </tr>
                  <tr className="border-b border-warm-200 bg-warm-50">
                    <td className="px-4 py-3 font-medium">パーソナルレッスン</td>
                    <td className="px-4 py-3">月3〜4回 29,700円〜39,600円</td>
                  </tr>
                  <tr className="border-b border-warm-200">
                    <td className="px-4 py-3 font-medium">体験レッスン</td>
                    <td className="px-4 py-3">無料〜3,300円</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="text-warm-600 mt-4 text-sm leading-relaxed">
              飯田橋・神楽坂は商業施設やオフィスが集まる繁華街エリアのため、駅近の好立地スタジオが多く、やや高めの料金設定が目立ちます。一方で大手チェーンの進出も多いため、キャンペーンや月額通い放題プランを上手に活用すれば、実質的なコストを抑えることも可能です。近隣の神楽坂エリアと比較検討する方も多いので、両エリアの体験レッスンを受けてみるのも賢い選び方です。
            </p>
          </div>
        </section>

        {/* Cautions Section */}
        <section className="py-16 bg-warm-50" id="cautions">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">
              飯田橋・神楽坂でスタジオを選ぶ際の注意点
            </h2>
            <div className="space-y-6">
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">東京メトロ「飯田橋駅」からのアクセスを事前確認</h3>
                <p className="text-warm-600 leading-relaxed">
                  飯田橋・神楽坂エリアのスタジオは飯田橋駅周辺に集中していますが、出口や改札によって徒歩時間が変わります。初回訪問時は余裕を持って10分前に到着できるよう、事前にルートをご確認ください。飯田橋駅は複数路線が乗り入れるため、利用路線によって最適な出口が異なります。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">繁華街ならではの予約混雑に注意</h3>
                <p className="text-warm-600 leading-relaxed">
                  飯田橋・神楽坂は人が集まる繁華街のため、平日夜（18時〜21時）と土日午前中はレッスン予約が特に集中します。人気クラスは1週間以上前に満席になることもあります。アプリやWebで空き状況をこまめに確認し、キャンセル待ち機能があるスタジオでは積極的にご活用ください。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">入会キャンペーンの条件と最低契約期間を確認</h3>
                <p className="text-warm-600 leading-relaxed">
                  飯田橋・神楽坂エリアの多くのスタジオでは、初月無料や入会金無料などの魅力的なキャンペーンを実施しています。ただし、3〜6ヶ月の最低契約期間が条件になっていることが大半です。途中解約すると違約金が発生するケースもあるため、契約前に期間と条件を必ずご確認ください。月の途中入会は日割り計算になるかもご確認ください。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">近隣エリアのスタジオもあわせて比較する</h3>
                <p className="text-warm-600 leading-relaxed">
                  飯田橋・神楽坂エリアだけでなく、近隣の<Link href="/area/kagurazaka/" className="text-warm-700 underline hover:text-warm-900">神楽坂</Link>、<Link href="/area/korakuen/" className="text-warm-700 underline hover:text-warm-900">後楽園</Link>、<Link href="/area/suidobashi/" className="text-warm-700 underline hover:text-warm-900">水道橋</Link>エリアにもピラティススタジオがあります。通勤経路や生活圏に合わせて複数エリアのスタジオを比較すると、より自分に合ったスタジオが見つかる可能性が高まります。エリアをまたいで通い放題が使えるチェーン店もご検討ください。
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
                  <strong>飯田橋・神楽坂エリアの豆知識：</strong>飯田橋・神楽坂は仕事帰りに立ち寄る方が多いエリアです。荷物が多くなりがちなので、ロッカーの広さやシャワー設備の有無を事前に確認しておくと安心です。ウェアレンタルがあるスタジオなら手ぶらで通えて便利です。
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
                  月額1万円台で通えるスタジオです。
                </p>
                <ul className="space-y-2 text-sm">
                  <li className="text-warm-700">• URBAN CLASSIC PILATES（マンスリー4 8,580円）</li>
                  <li className="text-warm-700">• zen place（月4回 10,450円〜）</li>
                </ul>
              </div>
              <div className="border border-warm-200 rounded-lg p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-warm-900 mb-4">パーソナル重視</h3>
                <p className="text-warm-600 text-sm mb-4">
                  理学療法士のマンツーマンです。
                </p>
                <ul className="space-y-2 text-sm">
                  <li className="text-warm-700">• ルルト（月3回 29,700円〜）</li>
                </ul>
              </div>
              <div className="border border-warm-200 rounded-lg p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-warm-900 mb-4">駅近アクセス</h3>
                <p className="text-warm-600 text-sm mb-4">
                  駅から徒歩1分以内です。
                </p>
                <ul className="space-y-2 text-sm">
                  <li className="text-warm-700">• CLUB PILATES（神楽坂駅 徒歩30秒）</li>
                  <li className="text-warm-700">• zen place（飯田橋駅 徒歩1分）</li>
                  <li className="text-warm-700">• URBAN CLASSIC PILATES（飯田橋駅 徒歩1分）</li>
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
                  <li>• URBAN CLASSIC PILATES（8,580円/月4回）</li>
                  <li>• zen place（10,450円〜/月4回）</li>
                </ul>
              </div>
              <div className="border-2 border-warm-500 rounded-lg p-6 text-center bg-warm-50">
                <div className="inline-block bg-warm-800 text-white text-xs px-3 py-1 rounded-full mb-2">人気</div>
                <h3 className="text-lg font-bold text-warm-900 mb-2">予算 14,000〜16,000円</h3>
                <p className="text-3xl font-bold text-warm-800 mb-4">月4回</p>
                <p className="text-sm text-warm-600 mb-4">
                  大手マシン専門です。
                </p>
                <ul className="text-sm text-warm-700 space-y-1">
                  <li>• CLUB PILATES（月4回 14,190円）</li>
                </ul>
              </div>
              <div className="border-2 border-warm-300 rounded-lg p-6 text-center">
                <h3 className="text-lg font-bold text-warm-900 mb-2">予算 29,700円〜</h3>
                <p className="text-3xl font-bold text-warm-800 mb-4">パーソナル月3回</p>
                <p className="text-sm text-warm-600 mb-4">
                  理学療法士の指導です。
                </p>
                <ul className="text-sm text-warm-700 space-y-1">
                  <li>• ルルト（29,700円〜/月3回）</li>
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
                  ダイエット、姿勢改善、体幹強化、リハビリなど目的によって最適なスタジオは変わります。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <div className="flex items-center mb-4">
                  <span className="bg-warm-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">2</span>
                  <h3 className="text-xl font-bold text-warm-900">予算を決める</h3>
                </div>
                <p className="text-warm-600 leading-relaxed">
                  飯田橋・神楽坂の料金相場はグループ月4回で8,580円〜14,190円です。入会金やキャンペーンもご確認ください。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <div className="flex items-center mb-4">
                  <span className="bg-warm-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">3</span>
                  <h3 className="text-xl font-bold text-warm-900">体験レッスンに行く</h3>
                </div>
                <p className="text-warm-600 leading-relaxed">
                  CLUB PILATES・Dr.ピラティス・Repilates（期間限定キャンペーン）は無料体験を実施しています。ルルト飯田橋・神楽坂店は公式の店舗一覧で体験受付停止中と表示されています（公式サイトでご確認ください）。体験レッスンで実際の雰囲気をご確認ください。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <div className="flex items-center mb-4">
                  <span className="bg-warm-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">4</span>
                  <h3 className="text-xl font-bold text-warm-900">通いやすさを確認する</h3>
                </div>
                <p className="text-warm-600 leading-relaxed">
                  飯田橋は東西線・南北線・有楽町線・大江戸線・JRの5路線利用可能です。CLUB PILATESは神楽坂駅徒歩30秒、zen placeとURBAN CLASSIC PILATESは飯田橋駅徒歩1分です。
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
              本ページでは、飯田橋・神楽坂エリアのおすすめピラティススタジオについてご紹介しました。
            </p>
            <p className="text-warm-600 leading-relaxed mb-6">
              本ページでは、飯田橋・神楽坂エリアにあるピラティススタジオから選んだスタジオを掲載しています。スタジオ選びの際の候補としてご活用ください。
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
              初回限定の体験レッスン無料〜3,300円です。<br />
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
              <AreaModifierSections studios={studios} areaName="飯田橋・神楽坂" />
      </main>
        {/* boost-nav-202606 */}
        <section className="py-12 bg-white">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <div className="bg-warm-50 border border-warm-200 rounded-lg p-6">
              <h2 className="text-lg font-bold text-warm-900 mb-3">📍 料金相場・近隣エリアと比べる</h2>
              <p className="text-warm-600 text-sm mb-4">全国の料金データや他エリアの人気スタジオも見ると、自分に合った1校が選びやすくなります。</p>
              <div className="flex flex-wrap gap-3">
                <Link href="/articles/pilates-ryokin-hakusho/" className="inline-block bg-white border border-warm-200 rounded-full px-4 py-2 text-sm text-warm-700 hover:border-warm-400 hover:text-warm-900 transition">全国の料金相場</Link>
                <Link href="/area/" className="inline-block bg-white border border-warm-200 rounded-full px-4 py-2 text-sm text-warm-700 hover:border-warm-400 hover:text-warm-900 transition">全国のエリア一覧</Link>
                <Link href="/area/asakusa/" className="inline-block bg-white border border-warm-200 rounded-full px-4 py-2 text-sm text-warm-700 hover:border-warm-400 hover:text-warm-900 transition">浅草のピラティス</Link>
                <Link href="/area/shibuya/" className="inline-block bg-white border border-warm-200 rounded-full px-4 py-2 text-sm text-warm-700 hover:border-warm-400 hover:text-warm-900 transition">渋谷のピラティス</Link>
                <Link href="/area/oji/" className="inline-block bg-white border border-warm-200 rounded-full px-4 py-2 text-sm text-warm-700 hover:border-warm-400 hover:text-warm-900 transition">王子のピラティス</Link>
              </div>
            </div>
          </div>
        </section>


      {/* AIスタジオ相談（遅延ロード・エリア自動セット） */}
      <ConsultantSection areaKey="iidabashi" areaName="飯田橋・神楽坂" />

      <RelatedAreas currentSlug="iidabashi" />
      <SiteFooter />
      <Script src="https://unpkg.com/lucide@latest" strategy="lazyOnload" />
    </>
  )
}

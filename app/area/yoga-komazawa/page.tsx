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
  alternates: { canonical: 'https://biyori-pilates.com/area/yoga-komazawa/' },
  title: '駒沢大学のピラティス6選｜駒沢大学駅からの徒歩分・体験料金・女性専用を比較（用賀も）',
  description: '駒沢大学 ピラティスを駅から近い順に比較。Pilates Mee（徒歩1分）・noa・zen place・ELEMENT に、Floria・FLATTE・STUDIO IVY 用賀店も加えた早見表で、体験料金・営業時間・女性専用か男性可かを各公式サイトで確認（2026年10月25〜26日）。',
  keywords: 'ピラティス,駒沢大学,用賀,駒沢,世田谷,スタジオ,おすすめ,マシンピラティス,体験レッスン,料金,比較',
}

const studios = [
  {
    name: 'zen place pilates 用賀スタジオ',
    officialUrl: 'https://t.felmat.net/fmcl?ak=T98993.1.K142573W.U1357808',
    image: '/images/studios/zen-place-pilates.webp',
    price: '月4回 10,450円〜',
    trial: 'マットグループ初回体験 500円（2027年1月の体験キャンペーン・通常最大3,300円）／2026-12-29公式確認',
    features: ['用賀駅徒歩3分', 'BASI認定', '男性利用可', '全国他店利用'],
    description: 'ピラティス専門の大手スタジオです。用賀駅東口から徒歩3分です。BASIピラティス認定エデュケーターが在籍し、AIによる姿勢分析も導入しています。マットグループ・マシングループ・プライベートの3タイプです。全国150店舗以上で他店利用可能です。',
    access: '東急田園都市線「用賀駅」東口 徒歩3分',
    address: '東京都世田谷区用賀4丁目3-3 ブァイデビル 3階',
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
      // 営業時間・住所・体験: 公式 https://zenplace.co.jp/studios/pilates-youga で確認（2026-10-25）。休館日は公式に記載なし
      hours: '平日 7:30〜20:15 / 土日祝 7:15〜17:30',
      closed: '公式に記載なし',
      facilities: ['リフォーマー', 'キャデラック', 'チェア', 'ラダーバレル', 'マット', 'ロッカー'],
    },
  },
  {
    name: 'zen place pilates 駒沢スタジオ',
    officialUrl: 'https://t.felmat.net/fmcl?ak=T98993.1.K142573W.U1357808',
    image: '/images/studios/zen-place-pilates.webp',
    price: '月4回 10,450円〜',
    trial: 'マットグループ初回体験 500円（2027年1月の体験キャンペーン・通常最大3,300円）／2026-12-29公式確認',
    features: ['駒沢大学駅徒歩4分', '駒沢公園近く', '男性利用可', '全国他店利用'],
    description: '駒沢大学駅駒沢公園口から徒歩4分のピラティス専門スタジオです。駒沢公園の近くで落ち着いた環境です。マットグループ・マシングループ・プライベートの3タイプのレッスンを提供しています。全国のzen place店舗で他店利用可能です。',
    access: '東急田園都市線「駒沢大学駅」駒沢公園口 徒歩4分',
    address: '東京都目黒区東が丘2丁目12-20 リュウ フランシュビル B1階',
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
      // 営業時間・住所・体験: 公式 https://zenplace.co.jp/studios/pilates-komazawa で確認（2026-10-25）。休館日は公式に記載なし
      hours: '平日 7:00〜21:30 / 土日祝 7:00〜19:00',
      closed: '公式に記載なし',
      facilities: ['リフォーマー', 'マット', '更衣室', 'ロッカー'],
    },
  },
  {
    name: 'ピラティススタジオnoa 駒沢',
    image: '/images/studios/pilates-studio-noa.webp',
    price: '月2回 6,600円〜',
    trial: '体験レッスン 0円（通常3,850円・税込。公式「12月のキャンペーン」12/31まで・新規の方1回のみ。体験当日の入会で入会金0円〈通常16,500円〉・初月月謝0円〈3ヶ月以上の在籍が条件〉も同時実施・2026年12月2日公式確認）',
    features: ['駒沢大学駅徒歩3分', 'マシン専門', '月6,600円〜', '繰越無制限'],
    description: 'マシンピラティス専門スタジオです。駒沢大学駅西口から徒歩3分です。採光の良い明るい空間で、リフォーマーを使った本格的なマシンピラティスを月6,600円〜のリーズナブルな価格で提供しています。月2回〜8回の回数制で在籍中はレッスン繰越が無制限です。',
    access: '東急田園都市線「駒沢大学駅」西口 徒歩3分',
    address: '東京都世田谷区上馬4-2-7 8F（受付）',
    popularPlan: {
      name: '月4回プラン',
      description: 'マシンピラティス月4回です。在籍中はレッスン繰越が無制限です。',
      price: '月4回 11,000円（税込）',
    },
    options: [
      '月2回プラン（6,600円）',
      '月4回プラン（11,000円）',
      '月6回プラン（14,300円）',
      '月8回プラン（16,700円）',
      'コース料金のほかにシステム手数料 660円＋マシン利用料 550円（月額・公式の料金ページ）',
      '入会金 16,500円（キャンペーン中 0円・公式 2026年11月9日確認）',
    ],
    userProfile: {
      ageRange: '20代〜40代が中心',
      genderRatio: '女性専用',
      purpose: ['ボディメイク', '姿勢改善', '体幹強化', '運動不足解消'],
    },
    basicInfo: {
      // 住所・女性専用: 公式 https://www.noapilates.jp/studio/komazawa/ で確認（2026-10-25）。営業時間・定休日は公式に記載なし
      hours: '公式サイトでご確認ください',
      closed: '公式に記載なし',
      facilities: ['リフォーマー', '更衣室', 'ロッカー'],
    },
  },
  {
    name: 'I_PILATES',
    image: '/images/studios/i-pilates-komazawa.webp',
    price: 'パーソナル 要問合せ',
    trial: '体験レッスンあり',
    features: ['駒沢公園徒歩1分', '完全パーソナル', '一軒家スタジオ', '専門家在籍'],
    description: '駒沢公園から徒歩1分の一軒家スタジオです。スポーツや身体表現の場で活躍するインストラクターがパーソナルレッスンを提供しています。ピラティスをメインに身体・心・食のスペシャリストが心身の健康にトータルアプローチです。',
    access: '駒沢公園から徒歩1分（公式の表記。駅からの徒歩分は公式に記載なし）',
    address: '〒158-0081 東京都世田谷区深沢2-19-21 ガーデンハウス駒沢公園',
    popularPlan: {
      name: 'パーソナルレッスン',
      description: '完全マンツーマンのパーソナルピラティスレッスンです。',
      price: '詳細は公式サイトでご確認ください',
    },
    options: [
      'パーソナルレッスン',
      '体験レッスンあり',
      '身体・心・食のトータルサポート',
    ],
    userProfile: {
      ageRange: '30代〜50代が中心',
      purpose: ['姿勢改善', 'パフォーマンス向上', '心身のケア', 'リハビリ'],
    },
    basicInfo: {
      hours: '月〜日 8:00〜20:00（公式 2026年11月9日確認）',
      closed: '公式に記載なし',
      facilities: ['リフォーマー', 'キャデラック', 'チェア', 'マット'],
    },
  },
  {
    name: 'Pilates Mee 駒沢大学店',
    officialUrl: 'https://t.felmat.net/fmcl?ak=F10273P.1.9146255O.U1357808',
    image: '/images/studios/pilates-mee.webp',
    price: '1回あたり3,750円 ※37,500円の通い放題コースを月10回利用した場合・公式の算出',
    priceList: ['初回体験レッスン 0円（公式の店舗ページ表示・2026年10月25日確認）', 'セミパーソナル：月2回 11,000円／月4回 19,800円／通い放題 37,500円（税込）', 'パーソナル：月2回 22,000円／月4回 39,600円／月8回 70,400円（税込）'],
    trial: '初回体験レッスン 0円（公式の店舗ページ表示・2026年10月25日確認）',
    features: ['女性専用', 'マシンピラティス専門', '最大3名セミパーソナル＋完全パーソナル'],
    description: '1インストラクターにつき最大3名のセミパーソナル方式のマシンピラティススタジオです。1回あたり3,750円（※37,500円の通い放題コースを月10回利用した場合・公式の算出）と手頃な価格でリフォーマーを使った本格レッスンを受けられます。国道246号線沿いのビル4階です。',
    access: '駒沢大学駅 徒歩1分',
    address: '〒154-0012 東京都世田谷区駒沢1丁目4-14　4階',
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
    name: 'ELEMENT 駒沢大学店',
    officialUrl: 'https://t.felmat.net/fmcl?ak=U11199J.1.V154352I.U1357808',
    image: '/images/studios/element.webp',
    price: '月4回 22,000円〜（税込）',
    trial: '体験トレーニング 3,300円（当日入会で体験費用は免除）',
    features: ['駒沢大学駅徒歩5分', 'マンツーマン', '通い放題', '30分レッスン'],
    description: 'マンツーマン専門のマシンピラティスジムです。駒沢大学駅東口から徒歩5分です。1回30分の短時間レッスンを通い放題で利用可能です。完全マンツーマンで一人ひとりの体の状態に合わせたオーダーメイドレッスンです。',
    access: '東急田園都市線「駒沢大学駅」東口 徒歩5分',
    address: '東京都世田谷区野沢4丁目22-11 アトラス駒沢大学 1F',
    popularPlan: {
      name: '月4回フルタイムプラン',
      description: '1対1のマンツーマンのマシンピラティスです。1回30分・月4回・全日10:00〜22:00に利用できます。',
      price: '月4回 22,000円（税込）',
    },
    options: [
      '月4回ミックスプラン（25,500円）',
      '月8回フルタイムプラン（40,000円・デイタイム 36,000円）／月6回ミックスプラン（40,000円）',
      '全日通い放題プラン（55,000円）',
      'ハイブリッド月8回プラン（43,100円）',
      '料金は公式の駒沢大学店ページ（税込・2026年11月9日確認）',
    ],
    userProfile: {
      ageRange: '30代〜50代が中心',
      purpose: ['ボディメイク', '姿勢改善', 'ダイエット', '体幹強化'],
    },
    basicInfo: {
      // 住所・料金・営業時間・体験: 公式 https://element-gym.com/element-top/pilates/pilates-all/komazawadaigaku/ で確認（2026-11-09。旧値の平日通い放題 38,280円等は今日の公式に無い）
      hours: '10:00〜22:00',
      closed: '公式に記載なし',
      facilities: ['リフォーマー', '更衣室', 'ロッカー'],
    },
  },
]

const faqs = [
  {
    question: 'ピラティス初心者でも大丈夫ですか？',
    answer: '問題ありません。用賀・駒沢エリアのスタジオはほとんどが初心者歓迎です。zen placeはマットグループの体験500円（2027年1月のキャンペーン価格）、ピラティススタジオnoaは月6,600円〜の手頃な価格で始められます。',
  },
  {
    question: 'マットピラティスとマシンピラティスの違いは？',
    answer: 'マットは自重エクササイズ、マシンはリフォーマー等の専用マシンを使用しています。マシンは負荷調整しやすく初心者におすすめです。用賀・駒沢はマシン専門スタジオが充実しています。',
  },
  {
    question: '用賀・駒沢のピラティスの料金相場は？',
    answer: 'グループ月4回で10,450円〜11,000円程度です。zen placeが月4回10,450円〜、noaが月4回11,000円です。セミパーソナルのPilates Meeは1回あたり3,750円（※37,500円の通い放題コースを月10回利用した場合・公式の算出）と格安です。',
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
    answer: '動きやすい服装と飲み物があれば問題ありません。zen placeはマットグループ体験500円（2027年1月のキャンペーン価格）、I_PILATESはパーソナル体験があります。各スタジオの公式サイトで詳細をご確認ください。',
  },
  {
    question: 'ピラティスとヨガの違いは何ですか？',
    answer: 'ピラティスは体幹強化・姿勢改善に特化しています。ヨガは柔軟性とリラックス重視です。zen placeはヨガスタジオも運営しており、両方楽しめます。',
  },
  {
    question: '男性でも通えるスタジオはありますか？',
    answer: 'zen place用賀・駒沢、I_PILATES、ELEMENTは男性も通えます。',
  },
  {
    question: '無料で体験できるスタジオは？',
    answer: 'Pilates Mee 駒沢大学店は公式の店舗ページで「初回体験レッスン 0円」と表示しています。ELEMENT 駒沢大学店はカウンセリングのみなら無料（体験トレーニング付きは3,300円・当日入会で体験費用は免除・2027年1月の体験は無料。2026年12月27日確認）、zen place pilates 駒沢・用賀はマットグループの初回体験キャンペーンが500円です（各公式サイト・2026年10月25日確認）。',
  },
  {
    question: 'ピラティスはどのくらいで効果が出ますか？',
    answer: '2ヶ月を過ぎた頃から効果を実感される方が多くなっています。最低2ヶ月は継続することをおすすめします。',
  },
]

export default function YogaKomazawaPage() {
  return (
    <>
      <FAQSchema faqs={faqs} />
      <Navigation />
      <BreadcrumbSchema items={[
        { name: 'ホーム', url: 'https://biyori-pilates.com/' },
        { name: '地域別', url: 'https://biyori-pilates.com/area/' },
        { name: '用賀・駒沢', url: 'https://biyori-pilates.com/area/yoga-komazawa/' },
      ]} />

      <main className="pt-20 bg-white">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-warm-50 to-warm-100 py-12 md:py-16">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="text-warm-400 text-xs mb-2">更新日 @2026年12月27日</p>
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-warm-900 mb-4">
              駒沢大学・用賀のピラティスおすすめ6選<br className="hidden md:block" />
              駅徒歩分・体験料金・マシン対応を比較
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
              <span className="text-warm-600">用賀・駒沢</span>
            </nav>
          </div>
        </section>
        <section className="py-12 bg-white" id="by-station"><div className="max-w-4xl mx-auto px-6 lg:px-8"><h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-4 text-center">駒沢大学駅からの徒歩分・体験・月額の早見表</h2><p className="text-warm-600 leading-relaxed mb-6 text-sm">「駒沢大学 ピラティス」で探す方向けに、掲載店を駒沢大学駅から近い順に並べました。住所・徒歩分・体験料金・月額・営業時間は各スタジオの公式サイトの表記です（2026年11月9日確認・特記のない金額は税込）。公式に記載がない項目は「記載なし」としています。</p><div className="overflow-x-auto"><table className="w-full text-sm border-collapse"><thead><tr className="bg-warm-800 text-white"><th className="px-4 py-3 text-left">スタジオ（住所）</th><th className="px-4 py-3 text-left">駒沢大学駅から</th><th className="px-4 py-3 text-left">形式（マシン/マット）</th><th className="px-4 py-3 text-left">体験</th><th className="px-4 py-3 text-left">月額（代表的なプラン）</th><th className="px-4 py-3 text-left">営業時間・定休日</th></tr></thead><tbody>
          <tr className="border-b border-warm-200 bg-warm-50"><td className="px-4 py-3 font-medium">Pilates Mee 駒沢大学店（駒沢1-4-14 4階）</td><td className="px-4 py-3">徒歩1分</td><td className="px-4 py-3">マシン（最大3名のセミパーソナル・パーソナル）</td><td className="px-4 py-3">初回体験レッスン 0円</td><td className="px-4 py-3">セミパーソナル 月4回 19,800円（月2回 11,000円〜・通い放題 37,500円）</td><td className="px-4 py-3">9:00〜21:15・不定休</td></tr>
          <tr className="border-b border-warm-200"><td className="px-4 py-3 font-medium">Floria（世田谷区上馬3-14-11 YSDビル7階）<br /><span className="text-xs text-warm-500">※下のカードには未掲載。住所は10月26日確認（11月9日の公式には住所の記載なし）</span></td><td className="px-4 py-3">東口 徒歩2分</td><td className="px-4 py-3">女性専用のパーソナル</td><td className="px-4 py-3">3,300円（通常 6,240円）</td><td className="px-4 py-3">月2回 15,840円・月4回 29,920円（入会金 17,600円）</td><td className="px-4 py-3">10:00〜21:00・定休日は記載なし</td></tr>
          <tr className="border-b border-warm-200 bg-warm-50"><td className="px-4 py-3 font-medium">ピラティススタジオnoa 駒沢（上馬4-2-7 8F）</td><td className="px-4 py-3">西口 徒歩2分（公式ページ内に徒歩3分の表記もあり）</td><td className="px-4 py-3">マシン（女性専用）</td><td className="px-4 py-3">0円（通常3,850円・12/31までのキャンペーン・12月2日確認）</td><td className="px-4 py-3">月4回 11,000円（月2回 6,600円〜・月8回 16,700円）＋システム手数料 660円・マシン利用料 550円／月（入会金 16,500円→キャンペーン中 0円）</td><td className="px-4 py-3">店舗の営業時間・定休日は記載なし（電話受付 平日10:00〜23:00・土日10:00〜21:00）</td></tr>
          <tr className="border-b border-warm-200"><td className="px-4 py-3 font-medium">zen place pilates 駒沢スタジオ（目黒区東が丘2-12-20 B1階）</td><td className="px-4 py-3">駒沢公園口 徒歩4分</td><td className="px-4 py-3">マットグループ・マシングループ（リフォーマー）・プライベート</td><td className="px-4 py-3">初回体験キャンペーン マット500円・マシン1,000円（2027年1月のキャンペーン価格）／プライベート 5,000円（通常9,900円）</td><td className="px-4 py-3">GRADE 01：マットグループ 月4回 10,450円・リフォーマーグループ 月4回 15,400円＋設備運営管理費 550円／月（入会金 33,000円）</td><td className="px-4 py-3">平日 7:00〜21:30・土日祝 7:00〜19:00（休館日は記載なし）</td></tr>
          <tr className="border-b border-warm-200 bg-warm-50"><td className="px-4 py-3 font-medium">ELEMENT 駒沢大学店（野沢4-22-11 アトラス駒沢大学 1F）</td><td className="px-4 py-3">東口 徒歩約5分（公式ページ内に徒歩8分の表記もあり）</td><td className="px-4 py-3">マシン（1回30分のマンツーマン）</td><td className="px-4 py-3">カウンセリング＋体験 3,300円（当日入会で免除・カウンセリングのみ無料・2027年1月の体験は無料）</td><td className="px-4 py-3">月4回フルタイム 22,000円（月4回ミックス 25,500円〜全日通い放題 55,000円）</td><td className="px-4 py-3">10:00〜22:00・定休日は記載なし</td></tr>
          <tr className="border-b border-warm-200"><td className="px-4 py-3 font-medium">FLATTE パーソナルマシンピラティス 駒沢大学店（世田谷区駒沢2-6-16-101）<br /><span className="text-xs text-warm-500">※下のカードには未掲載</span></td><td className="px-4 py-3">徒歩分の記載なし</td><td className="px-4 py-3">マシンのパーソナル</td><td className="px-4 py-3">0円（約50分）</td><td className="px-4 py-3">月2回 17,600円・月4回 31,900円・月8回 61,600円（入会金 10,000円・税抜）</td><td className="px-4 py-3">営業時間の記載なし・不定休</td></tr>
          <tr className="border-b border-warm-200 bg-warm-50"><td className="px-4 py-3 font-medium">zen place pilates 用賀スタジオ（世田谷区用賀4-3-3 ブァイデビル 3階）</td><td className="px-4 py-3">—（田園都市線で1駅・用賀駅 東口 徒歩3分）</td><td className="px-4 py-3">マットグループ・マシングループ（リフォーマー）・プライベート</td><td className="px-4 py-3">初回体験キャンペーン マット500円・マシン1,000円（2027年1月のキャンペーン価格）／プライベート 5,000円（通常9,900円）</td><td className="px-4 py-3">GRADE 01：駒沢スタジオと同じ</td><td className="px-4 py-3">平日 7:30〜20:15・土日祝 7:15〜17:30（休館日は記載なし）</td></tr>
          <tr className="border-b border-warm-200"><td className="px-4 py-3 font-medium">STUDIO IVY 用賀店（世田谷区用賀4-12-5 Y&amp;Gパディオ202）<br /><span className="text-xs text-warm-500">※下のカードには未掲載</span></td><td className="px-4 py-3">—（田園都市線で1駅・用賀駅 徒歩3分）</td><td className="px-4 py-3">マシンのマンツーマン（男性も可）</td><td className="px-4 py-3">4,500円（通常 8,800円）</td><td className="px-4 py-3">月2回 15,000円・月4回 28,000円（月8回 52,000円・月12回 75,000円）</td><td className="px-4 py-3">8:00〜21:00・定休日は記載なし</td></tr>
        </tbody></table></div><p className="text-warm-600 leading-relaxed mt-4 text-sm">駅からの行き方（各公式サイトの案内）: Pilates Mee 駒沢大学店は改札を出て駒沢公園口方面へ進み、国道246号沿いのビル4階です。zen place pilates 駒沢スタジオは東口を出て左へ進み、自由通りを駒沢公園方面へ直進します。I_PILATES（世田谷区深沢2-19-21 ガーデンハウス駒沢公園・8:00〜20:00）は公式サイトに駅からの徒歩分と料金の記載がなく（「駒沢公園から徒歩1分」の表記のみ・11月9日確認）、表に含めていません。</p><p className="text-warm-600 leading-relaxed mt-2 text-sm">駅のすぐそばでマシンを少人数で受けたい場合は Pilates Mee、女性専用のマシンスタジオなら noa、マットのグループで安く始めたい場合や早朝に通いたい場合は zen place、短時間のマンツーマンを高頻度で受けたい場合は ELEMENT が候補です。</p><p className="text-warm-500 leading-relaxed mt-2 text-xs">表の確認元（2026年11月9日）: <a href="https://m-pilates.com/shop/tokyo/komazawadaigaku/" target="_blank" rel="noopener" className="underline">Pilates Mee 駒沢大学店</a>／<a href="https://www.noapilates.jp/system/" target="_blank" rel="noopener" className="underline">noa 料金</a>／<a href="https://www.zenplace.co.jp/price" target="_blank" rel="noopener" className="underline">zen place 料金</a>／<a href="https://element-gym.com/element-top/pilates/pilates-all/komazawadaigaku/" target="_blank" rel="noopener" className="underline">ELEMENT 駒沢大学店</a>／カード未掲載の3店: <a href="https://floria-pilates.jp/" target="_blank" rel="noopener" className="underline">Floria</a>／<a href="https://flatte.jp/location/komazawadaigaku-pilates/" target="_blank" rel="noopener" className="underline">FLATTE 駒沢大学店</a>／<a href="https://www.pilates-ivy.jp/studio/youga" target="_blank" rel="noopener" className="underline">STUDIO IVY 用賀店</a></p></div></section>
        <AreaConclusion studios={studios} areaName="用賀・駒沢" />


        <TableOfContents areaName="用賀・駒沢" studioNames={[...studios].sort((a,b)=>(((b as any).officialUrl||'').includes('felmat')?1:0)-(((a as any).officialUrl||'').includes('felmat')?1:0)).map((s) => s.name)} />

        {/* Introduction */}
        <section className="py-12 bg-white">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="text-warm-600 leading-relaxed mb-8">
              本ページでは、用賀・駒沢エリアでおすすめのピラティススタジオ6選をまとめました。
            </p>
            <div className="bg-warm-50 border-l-4 border-warm-400 p-6 mb-8">
              <h2 className="text-lg font-bold text-warm-900 mb-4">このような方におすすめです</h2>
              <ul className="space-y-2 text-warm-700">
                <li className="flex items-start">
                  <span className="text-warm-400 mr-2">✓</span>
                  <span>用賀・駒沢でピラティススタジオを探している</span>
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


        <PriceComparisonTable studios={studios} areaName="用賀・駒沢" />
        <AreaMarketComparison studios={studios} areaName="用賀・駒沢" />

        {/* Studios List */}
        <section className="py-16 bg-warm-50" id="studios">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">
              用賀・駒沢のおすすめピラティススタジオ6選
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
              用賀・駒沢のピラティス料金相場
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
                    <td className="px-4 py-3">6,600円〜16,940円</td>
                  </tr>
                  <tr className="border-b border-warm-200 bg-warm-50">
                    <td className="px-4 py-3 font-medium">パーソナルレッスン</td>
                    <td className="px-4 py-3">1回あたり3,750円〜（※Pilates Meeの37,500円の通い放題コースを月10回利用した場合・公式の算出）／月4回では ELEMENT 22,000円〜・Pilates Mee 19,800円（セミパーソナル）</td>
                  </tr>
                  <tr className="border-b border-warm-200">
                    <td className="px-4 py-3 font-medium">体験レッスン</td>
                    <td className="px-4 py-3">無料〜3,300円</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="text-warm-600 mt-4 text-sm leading-relaxed">
              用賀・駒沢は住宅地としての人気が高く、地元在住の方が徒歩や自転車で通えるスタジオが充実しています。繁華街ほど料金は高くなく、かつ都心へのアクセスも良いバランスの取れたエリアです。平日昼間のクラスは比較的空いている傾向があります。近隣の二子玉川エリアと比較検討する方も多いので、両エリアの体験レッスンを受けてみるのも賢い選び方です。
            </p>
          </div>
        </section>

        {/* Cautions Section */}
        <section className="py-16 bg-warm-50" id="cautions">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">
              用賀・駒沢でスタジオを選ぶ際の注意点
            </h2>
            <div className="space-y-6">
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">東急田園都市線「用賀駅」からのアクセスを事前確認</h3>
                <p className="text-warm-600 leading-relaxed">
                  掲載6店のうち5店は駒沢大学駅側、zen place pilates 用賀スタジオのみ用賀駅（東口 徒歩3分）側です。駒沢大学駅は出口によって距離が変わり、公式表記ではnoaは西口、ELEMENTは東口、zen place 駒沢は駒沢公園口が基準です。初回訪問時は余裕を持って10分前に到着できるよう、<a href="#by-station" className="text-warm-700 underline hover:text-warm-900">駅からの徒歩分の早見表</a>で出口をご確認ください。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">住宅地ならではの予約の特徴を把握</h3>
                <p className="text-warm-600 leading-relaxed">
                  用賀・駒沢は住宅地のため、主婦・ママ層が多い平日午前中と、仕事帰りの平日夜が予約のピークタイムです。土日は意外と空いているスタジオも多いので、比較的空いている時間帯を把握しておくと通いやすくなります。子連れ可のクラスがあるスタジオもあるので、お子さまがいる方はご確認ください。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">料金プランの種類と契約条件をしっかり比較</h3>
                <p className="text-warm-600 leading-relaxed">
                  用賀・駒沢エリアのスタジオは月額制・回数券制・チケット制など料金プランが多様です。入会キャンペーンを利用する場合は最低契約期間（通常3〜6ヶ月）が設定されることが多いので、自分のライフスタイルに合った期間かどうかをご確認ください。レッスン前日〜当日のキャンセル規定もスタジオごとに異なるため、事前にご確認ください。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">近隣エリアのスタジオもあわせて比較する</h3>
                <p className="text-warm-600 leading-relaxed">
                  用賀・駒沢エリアだけでなく、近隣の<Link href="/area/futakotamagawa/" className="text-warm-700 underline hover:text-warm-900">二子玉川</Link>、<Link href="/area/sangenjaya/" className="text-warm-700 underline hover:text-warm-900">三軒茶屋</Link>、<Link href="/area/shibuya/" className="text-warm-700 underline hover:text-warm-900">渋谷</Link>エリアにもピラティススタジオがあります。通勤経路や生活圏に合わせて複数エリアのスタジオを比較すると、より自分に合ったスタジオが見つかる可能性が高まります。エリアをまたいで通い放題が使えるチェーン店もご検討ください。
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
                  <strong>用賀・駒沢エリアの豆知識：</strong>用賀・駒沢は地元の方が徒歩や自転車で通うケースが多いエリアです。自転車の方はスタジオ近くの駐輪スペースの有無をご確認ください。近場なら荷物も最小限で済むので、気軽に続けやすいのが用賀・駒沢の良さです。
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
                  <li className="text-warm-700">• ピラティススタジオnoa 駒沢（月2回 6,600円〜）</li>
                  <li className="text-warm-700">• zen place pilates 用賀スタジオ（月4回 10,450円〜）</li>
                  <li className="text-warm-700">• zen place pilates 駒沢スタジオ（月4回 10,450円〜）</li>
                </ul>
              </div>
              <div className="border border-warm-200 rounded-lg p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-warm-900 mb-4">女性専用</h3>
                <p className="text-warm-600 text-sm mb-4">
                  女性だけの安心空間です。
                </p>
                <ul className="space-y-2 text-sm">
                  <li className="text-warm-700">• Pilates Mee 駒沢大学店</li>
                </ul>
              </div>
              <div className="border border-warm-200 rounded-lg p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-warm-900 mb-4">駅近アクセス</h3>
                <p className="text-warm-600 text-sm mb-4">
                  駅から徒歩2分以内です。
                </p>
                <ul className="space-y-2 text-sm">
                  <li className="text-warm-700">• Pilates Mee 駒沢大学店（駒沢大学駅 徒歩1分）</li>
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
                  用賀・駒沢の掲載店のうち、公式サイトで料金を確認できた店舗のグループ月4回は10,450円（zen place pilates 用賀スタジオ（マット）・zen place pilates 駒沢スタジオ（マット）・2026年10月確認）です。入会金やキャンペーンもご確認ください。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <div className="flex items-center mb-4">
                  <span className="bg-warm-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">3</span>
                  <h3 className="text-xl font-bold text-warm-900">体験レッスンに行く</h3>
                </div>
                <p className="text-warm-600 leading-relaxed">
                  体験料金は、zen place pilates 用賀スタジオが「マットグループ体験 500円（2027年1月のキャンペーン価格）」、zen place pilates 駒沢スタジオが「マットグループ体験 500円（2027年1月のキャンペーン価格）」、Pilates Mee 駒沢大学店が「体験レッスン無料」です（店舗カードの記載）。最新の条件は各公式サイトでご確認ください。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <div className="flex items-center mb-4">
                  <span className="bg-warm-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">4</span>
                  <h3 className="text-xl font-bold text-warm-900">通いやすさを確認する</h3>
                </div>
                <p className="text-warm-600 leading-relaxed">
                  用賀・駒沢の掲載スタジオでは、Pilates Mee 駒沢大学店（駒沢大学駅 徒歩1分）、zen place pilates 用賀スタジオ（東急田園都市線「用賀駅」東口 徒歩3分）、ピラティススタジオnoa 駒沢（東急田園都市線「駒沢大学駅」西口 徒歩3分）が駅から近いスタジオです。通う時間帯の経路もご確認ください。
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
              本ページでは、用賀・駒沢エリアのおすすめピラティススタジオについてご紹介しました。
            </p>
            <p className="text-warm-600 leading-relaxed mb-6">
              本ページでは、用賀・駒沢にあるピラティススタジオから選んだスタジオを掲載しています。スタジオ選びの際の候補としてご活用ください。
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
              初回限定の体験レッスン無料〜3,850円です。<br />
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
              <AreaModifierSections studios={studios} areaName="用賀・駒沢" />
      </main>

      {/* AIスタジオ相談（遅延ロード・エリア自動セット） */}
      <ConsultantSection areaKey="yoga-komazawa" areaName="用賀・駒沢" />

      <RelatedAreas currentSlug="yoga-komazawa" />
      <SiteFooter />
      <Script src="https://unpkg.com/lucide@latest" strategy="lazyOnload" />
    </>
  )
}

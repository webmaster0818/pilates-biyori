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
  alternates: { canonical: 'https://biyori-pilates.com/area/kawagoe/' },
  title: '川越のピラティス｜初心者可・無料体験で選ぶ料金比較',
  description: '川越エリアでおすすめのピラティススタジオを料金・無料体験・マシン対応で比較しています。初心者向けの選び方、駅近スタジオ、体験レッスンの有無までわかります。',
  keywords: 'ピラティス,川越,埼玉,スタジオ,おすすめ,マシンピラティス,体験レッスン,料金,比較',
}

const studios = [
  {
    name: 'ピラティスK 川越店',
    officialUrl: 'https://t.afi-b.com/visit.php?a=O11543l-G384824n&p=E9887623',
    image: '/images/studios/pilates-k.webp',
    price: '月4回 13,420円',
    trial: '体験レッスン 0円',
    features: ['女性専用', '音楽レッスン', 'トライアル0円', '部位別プログラム'],
    description: '女性専用マシンピラティス専門スタジオです。2024年5月川越にオープンしています。音楽に合わせた楽しいリフォーマーレッスンと部位別ボディメイクプログラムが充実しています。トライアルレッスン0円で気軽に体験可能です。',
    access: '西武新宿線「本川越駅」徒歩6分 / 東武東上線・JR埼京線「川越駅」徒歩7分',
    address: '埼玉県川越市脇田町12-4 平和ビル脇田町2階',
    popularPlan: {
      name: 'マンスリー4メンバー（月4回）',
      description: '女性専用マシンピラティス月4回です。部位別プログラムも選べます。',
      price: '月4回 13,420円（税込）',
    },
    options: [
      'マンスリー4メンバー（月4回 13,420円）',
      'マンスリー8メンバー（月8回 16,170円）',
      '施設維持費 月825円・入会時の初期費用 13,530円（税込）',
      '追加受講あり',
      'トライアルレッスン0円',
    ],
    userProfile: {
      ageRange: '20代〜40代が中心',
      genderRatio: '女性100%（女性専用）',
      purpose: ['ボディメイク', 'ダイエット', '姿勢改善', '運動不足解消'],
    },
    basicInfo: {
      hours: '火・金 10:00〜15:00／17:30〜22:00、水 10:00〜14:00／17:30〜22:00、木 17:30〜22:00、土・祝 10:00〜18:30、日 10:00〜17:30',
      closed: '月曜日',
      facilities: ['リフォーマーマシン', '更衣室', 'ロッカー', 'パウダールーム'],
    },
  },
  {
    name: 'URBAN CLASSIC PILATES 川越店',
    officialUrl: 'https://t.felmat.net/fmcl?ak=Z11337L.1.X156352B.U1357808',
    image: '/images/studios/urban-classic-pilates.webp',
    price: '月4回 8,580円（税込）',
    trial: '体験会 無料',
    features: ['川越駅徒歩1分', '予約不要', 'サーキット形式', '30分レッスン'],
    description: '川越駅西口から徒歩1分のマシンピラティス＆ファンクショナルトレーニングスタジオです。予約不要のセミパーソナル形式で、マシンピラティスとワークアウトを組み合わせたサーキットトレーニングです。1レッスン30分で効率的です。',
    access: '東武東上線・JR埼京線「川越駅」西口 徒歩1分',
    address: '埼玉県川越市脇田本町1-3 グランベル川越ビル 5F',
    popularPlan: {
      name: '月4回プラン',
      description: 'マシンピラティス＆ワークアウト月4回です。予約不要です。',
      price: '月4回 8,580円（税込）',
    },
    options: [
      '月4回プラン（8,580円）',
      '月8回プラン（10,780円）',
      '通い放題プラン（12,980円・1日1回まで）',
      '体験会 無料',
    ],
    userProfile: {
      ageRange: '20代〜50代が中心',
      purpose: ['ボディメイク', '体幹強化', 'ダイエット', '運動不足解消'],
    },
    basicInfo: {
      hours: '平日 9:30〜21:30 / 土祝 9:30〜19:30',
      closed: '日曜日',
      facilities: ['リフォーマー', 'ファンクショナルトレーニング機器', '更衣室', 'ロッカー'],
    },
  },
  {
    name: 'Rintosull 本川越店',
    officialUrl: 'https://af.moshimo.com/af/c/click?a_id=5718892&p_id=5919&pc_id=16494&pl_id=75683',
    image: '/images/studios/rintosull.webp',
    price: '月4回 8,800円〜（税込）',
    trial: '体験会 0円',
    features: ['女性専用', '本川越駅徒歩3分', '2026年1月OPEN', 'LAVA系列'],
    description: '女性専用マシンピラティススタジオです。2026年1月4日に本川越駅近くにオープンしています。LAVA系列のRintosullで大画面モニターを見ながらグループレッスンです。姿勢診断付きです。',
    access: '西武新宿線「本川越駅」徒歩3分',
    address: '埼玉県川越市新富町2-4-2 太陽ビル 3F',
    popularPlan: {
      name: 'マシンピラティス月4回プラン',
      description: '女性専用マシンピラティス月4回です。姿勢診断付きです。',
      price: '月4回 8,800円（税込）',
    },
    options: [
      '月4回プラン（8,800円）',
      '系列全店の通い放題（16,800円）',
      '1店舗の通い放題（13,800円）・運営管理費 月680円',
      'LAVA会員特典あり',
    ],
    userProfile: {
      ageRange: '20代〜40代が中心',
      genderRatio: '女性100%（女性専用）',
      purpose: ['ボディメイク', '姿勢改善', 'ダイエット', '運動不足解消'],
    },
    basicInfo: {
      hours: '月〜金 8:50〜22:20／土・祝 7:40〜19:10',
      closed: '日曜・第4水曜',
      facilities: ['リフォーマー', '大画面モニター', '更衣室', 'ロッカー'],
    },
  },
  {
    name: 'La pilates 川越店',
    officialUrl: 'https://t.afi-b.com/visit.php?a=816076W-u518546p&p=E9887623',
    image: '/images/studios/la-pilates.webp',
    price: '月1回 12,000円／月2回 22,000円／月4回 40,000円（税込）',
    trial: '初回トライアル 3,000円（90分・通常14,000円）',
    features: ['整体×ピラティス', '川越駅徒歩6分', '体のケア重視', '資格保持者'],
    description: '整体とマシンピラティスを融合させたスタジオです。川越駅東口から徒歩5分の女性専用スタジオです。整体師の資格を持つインストラクターが体の歪みやコリを見ながらマシンピラティスのレッスンを提供しています。体のケアとトレーニングを同時に行えます。',
    access: '川越駅 東口 徒歩5分',
    address: '埼玉県川越市脇田町33-1 アイシンビル 6F',
    popularPlan: {
      name: '整体×マシンピラティス',
      description: '整体の知識を活かしたマシンピラティスレッスンです。',
      price: '月4回 40,000円（1回 10,000円・税込）',
    },
    options: [
      '初回トライアル（90分 3,000円）',
      '月1回 12,000円／月2回 22,000円／月6回 54,000円（税込）',
      '整体メニューあり',
    ],
    userProfile: {
      ageRange: '30代〜50代が中心',
      purpose: ['体のケア', '姿勢改善', '肩こり・腰痛改善', 'リハビリ'],
    },
    basicInfo: {
      hours: '9:00〜21:00',
      closed: '年末年始',
      facilities: ['リフォーマー', '整体ベッド', '更衣室'],
    },
  },
  {
    name: 'Pilates Mee川越店',
    officialUrl: 'https://t.felmat.net/fmcl?ak=F10273P.1.9146255O.U1357808',
    image: '/images/studios/pilates-mee.webp',
    price: 'セミパーソナル月4回 19,800円 / パーソナル月4回 39,600円（税込）',
    priceList: ['体験レッスン無料', 'セミパーソナル：月2回 11,000円／月4回 19,800円／通い放題 37,500円（税込）', 'パーソナル：月2回 22,000円／月4回 39,600円／月8回 70,400円（税込）'],
    trial: '体験レッスン無料',
    features: ['女性専用', 'マシンピラティス専門', '最大3名セミパーソナル＋完全パーソナル'],
    description: '女性専用のマシンピラティス専門スタジオです。1セッション最大3名のセミパーソナル形式で、グループより手厚くパーソナルより通いやすい価格帯が特徴です。川越駅から徒歩2分です。',
    access: '川越駅 徒歩2分',
    address: '〒350-1123 埼玉県川越市脇田本町15−１８ ニューパレスビル本館 304号室',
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
]

const faqs = [
  {
    question: 'ピラティス初心者でも大丈夫ですか？',
    answer: '問題ありません。川越エリアのスタジオはほとんどが初心者歓迎です。ピラティスKはトライアルレッスン0円、URBAN CLASSICは予約不要で気軽に始められます。',
  },
  {
    question: 'マットピラティスとマシンピラティスの違いは？',
    answer: 'マットは自重エクササイズ、マシンはリフォーマー等の専用マシンを使用しています。マシンは負荷調整しやすく初心者におすすめです。川越はマシン専門スタジオが充実しています。',
  },
  {
    question: '川越のピラティスの料金相場は？',
    answer: 'グループの月4回は、URBAN CLASSIC PILATES が8,580円、Rintosull 本川越店が8,800円、ピラティスK が13,420円です。少人数制の Pilates Mee は月4回 19,800円、マンツーマンの La pilates は月4回 40,000円です（いずれも税込・各公式・2026年12月28日確認）。',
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
    answer: '動きやすい服装と飲み物があれば問題ありません。ピラティスKはトライアルレッスン0円、La pilatesは初回トライアルが3,000円（90分）です。各スタジオの公式サイトで確認してください。',
  },
  {
    question: '川越駅と本川越駅、どちらが便利ですか？',
    answer: 'URBAN CLASSIC PILATESは川越駅西口徒歩1分で最もアクセスが便利です。Rintosullは本川越駅徒歩3分です。ピラティスKは両駅から徒歩6-7分です。',
  },
  {
    question: '男性でも通えるスタジオはありますか？',
    answer: 'URBAN CLASSIC PILATES 川越店は男性も入会できます（公式の店舗ページ・2026年12月28日確認）。ピラティスK・Rintosull・La pilates・Pilates Mee は女性専用です。',
  },
  {
    question: '無料で体験できるスタジオは？',
    answer: 'ピラティスK・Rintosull・URBAN CLASSIC PILATES・Pilates Mee の4社です。La pilates は初回トライアルが3,000円（90分・税込）です（各公式・2026年12月28日確認）。',
  },
  {
    question: 'ピラティスはどのくらいで効果が出ますか？',
    answer: '2ヶ月を過ぎた頃から効果を実感される方が多くなっています。最低2ヶ月は継続することをおすすめします。',
  },
]

export default function KawagoePage() {
  return (
    <>
      <FAQSchema faqs={faqs} />
      <Navigation />
      <BreadcrumbSchema items={[
        { name: 'ホーム', url: 'https://biyori-pilates.com/' },
        { name: '地域別', url: 'https://biyori-pilates.com/area/' },
        { name: '川越', url: 'https://biyori-pilates.com/area/kawagoe/' },
      ]} />

      <main className="pt-20 bg-white">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-warm-50 to-warm-100 py-12 md:py-16">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="text-warm-400 text-xs mb-2">更新日 @2026年12月28日</p>
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-warm-900 mb-4">
              ピラティス川越おすすめ5選<br className="hidden md:block" />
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
              <span className="text-warm-600">川越</span>
            </nav>
          </div>
        </section>

        <section className="py-8 bg-white" id="quick-table"><div className="max-w-5xl mx-auto px-6 lg:px-8"><h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-4 text-center">川越のピラティス早見表（料金・体験・場所）</h2><div className="bg-warm-50 border-l-4 border-warm-700 p-4 mb-5 text-sm text-warm-800 leading-relaxed space-y-2"><p className="font-bold">料金の答え（2026年12月28日に各公式ページで確認）</p><p>川越で月額が一番低いのは、川越駅西口から徒歩1分の <strong>URBAN CLASSIC PILATES 川越店で、月4回 8,580円</strong>（税込）です。次が本川越駅から徒歩3分の Rintosull 本川越店の月4回 8,800円（税込）です。</p><p>体験は5社のうち4社が無料で、La pilates 川越店だけ 3,000円（90分）です。マンツーマンは La pilates が月1回 12,000円から、Pilates Mee が月2回 22,000円から（税込）です。</p></div>
          <div className="overflow-x-auto"><table className="w-full min-w-[760px] text-sm border-collapse"><thead><tr className="bg-warm-800 text-white"><th className="px-4 py-3 text-left whitespace-nowrap">スタジオ</th><th className="px-4 py-3 text-left whitespace-nowrap">体験</th><th className="px-4 py-3 text-left whitespace-nowrap">月額・回数の料金</th><th className="px-4 py-3 text-left whitespace-nowrap">形式</th><th className="px-4 py-3 text-left whitespace-nowrap">場所・営業時間</th></tr></thead><tbody>
            <tr className="border-b border-warm-200"><td className="px-4 py-3 font-medium">URBAN CLASSIC PILATES 川越店</td><td className="px-4 py-3">0円（体験会）</td><td className="px-4 py-3">月4回 8,580円／月8回 10,780円／通い放題 12,980円（税込）。別に運営管理費 月480円（4か月目以降）</td><td className="px-4 py-3">30分のサーキット形式</td><td className="px-4 py-3">川越駅 西口 徒歩1分／平日 9:30〜21:30・土祝 9:30〜19:30・日曜休</td></tr>
            <tr className="border-b border-warm-200 bg-warm-50"><td className="px-4 py-3 font-medium">Rintosull 本川越店</td><td className="px-4 py-3">0円（体験会）</td><td className="px-4 py-3">月4回 8,800円／1店舗通い放題 13,800円／系列全店通い放題 16,800円（税込）。別に運営管理費 月680円</td><td className="px-4 py-3">マシンのグループ・女性専用</td><td className="px-4 py-3">本川越駅 東口 徒歩3分／月〜金 8:50〜22:20・土祝 7:40〜19:10・日曜と第4水曜休</td></tr>
            <tr className="border-b border-warm-200"><td className="px-4 py-3 font-medium">ピラティスK 川越店</td><td className="px-4 py-3">0円</td><td className="px-4 py-3">月4回 13,420円／月8回 16,170円／毎日2レッスン 18,920円（税込）。別に施設維持費 月825円</td><td className="px-4 py-3">マシンのグループ・女性専用</td><td className="px-4 py-3">本川越駅 徒歩6分・川越駅 徒歩7分／火・金 10:00〜15:00／17:30〜22:00、水 10:00〜14:00／17:30〜22:00、木 17:30〜22:00、土・祝 10:00〜18:30、日 10:00〜17:30・月曜休</td></tr>
            <tr className="border-b border-warm-200 bg-warm-50"><td className="px-4 py-3 font-medium">Pilates Mee 川越店</td><td className="px-4 py-3">0円</td><td className="px-4 py-3">セミパーソナル 月2回 11,000円／月4回 19,800円／通い放題 37,500円、パーソナル 月2回 22,000円／月4回 39,600円（税込）</td><td className="px-4 py-3">最大3名のセミパーソナル、パーソナル・女性専用</td><td className="px-4 py-3">川越駅 徒歩2分／9:00〜21:15</td></tr>
            <tr className="border-b border-warm-200"><td className="px-4 py-3 font-medium">La pilates 川越店</td><td className="px-4 py-3">3,000円（90分）</td><td className="px-4 py-3">月1回 12,000円／月2回 22,000円／月4回 40,000円／月6回 54,000円（税込）</td><td className="px-4 py-3">整体とマシンのマンツーマン・女性専用</td><td className="px-4 py-3">川越駅 東口 徒歩5分／9:00〜21:00</td></tr>
          </tbody></table></div>
          <p className="text-xs text-warm-500 mt-3 leading-relaxed">入会金などの初期費用は店舗ごとに違います。出典：<a href="https://urbanclassic.jp/pilates-studio/kawagoe/" target="_blank" rel="noopener noreferrer" className="underline">URBAN CLASSIC 川越店</a>／<a href="https://rintosull.jp/shop/saitama/honkawagoe/" target="_blank" rel="noopener noreferrer" className="underline">Rintosull 本川越店</a>／<a href="https://pilates-k.jp/studio/saitama/kawagoe" target="_blank" rel="noopener noreferrer" className="underline">ピラティスK 川越店</a>／<a href="https://m-pilates.com/shop/saitama/kawagoe/" target="_blank" rel="noopener noreferrer" className="underline">Pilates Mee 川越店</a>／<a href="https://la-pilates.jp/studio/kawagoe/" target="_blank" rel="noopener noreferrer" className="underline">La pilates 川越店</a></p>
        </div></section>

        <TableOfContents areaName="川越" studioNames={[...studios].sort((a,b)=>(((b as any).officialUrl||'').includes('felmat')?1:0)-(((a as any).officialUrl||'').includes('felmat')?1:0)).map((s) => s.name)} />

        {/* Introduction */}
        <section className="py-12 bg-white">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="text-warm-600 leading-relaxed mb-8">
              本ページでは、川越エリアでおすすめのピラティススタジオ5選をまとめました。
            </p>
            <div className="bg-warm-50 border-l-4 border-warm-400 p-6 mb-8">
              <h2 className="text-lg font-bold text-warm-900 mb-4">このような方におすすめです</h2>
              <ul className="space-y-2 text-warm-700">
                <li className="flex items-start">
                  <span className="text-warm-400 mr-2">✓</span>
                  <span>川越でピラティススタジオを探している</span>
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

        <PriceComparisonTable studios={studios} areaName="川越" />
        <AreaMarketComparison studios={studios} areaName="川越" />

        {/* Studios List */}
        <section className="py-16 bg-warm-50" id="studios">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">
              川越のおすすめピラティススタジオ5選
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
              川越のピラティス料金相場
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
                    <td className="px-4 py-3">8,580円〜13,420円</td>
                  </tr>
                  <tr className="border-b border-warm-200 bg-warm-50">
                    <td className="px-4 py-3 font-medium">パーソナルレッスン</td>
                    <td className="px-4 py-3">月2回 22,000円、月4回 39,600円〜40,000円</td>
                  </tr>
                  <tr className="border-b border-warm-200">
                    <td className="px-4 py-3 font-medium">体験レッスン</td>
                    <td className="px-4 py-3">無料〜3,000円</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="text-warm-600 mt-4 text-sm leading-relaxed">
              川越エリアは都心部と比較してテナント賃料が抑えめのため、同じ内容のレッスンでも料金がリーズナブルな傾向があります。通い放題プランの割安感が大きいエリアのため、週2回以上通える方には月額制プランをおすすめします。近隣の大宮エリアと比較検討する方も多いので、両エリアの体験レッスンを受けてみるのも賢い選び方です。
            </p>
          </div>
        </section>

        {/* Cautions Section */}
        <section className="py-16 bg-warm-50" id="cautions">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">
              川越でスタジオを選ぶ際の注意点
            </h2>
            <div className="space-y-6">
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">西武新宿線「本川越駅」からのアクセスを事前確認</h3>
                <p className="text-warm-600 leading-relaxed">
                  川越エリアのスタジオは本川越駅周辺に集中していますが、出口や改札によって徒歩時間が変わります。初回訪問時は余裕を持って10分前に到着できるよう、事前にルートをご確認ください。本川越駅は複数路線が乗り入れるため、利用路線によって最適な出口が異なります。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">スタジオ数が限られるため早めの予約を</h3>
                <p className="text-warm-600 leading-relaxed">
                  川越エリアは都心と比べてスタジオの選択肢が限られるため、人気のスタジオ・時間帯は予約が埋まりやすい傾向があります。特に土曜午前は混み合うことが多いので、1週間前には予約を入れておくのがおすすめです。車で通う方は駐車場の有無もご確認ください。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">通い放題プランと回数制プランを比較検討</h3>
                <p className="text-warm-600 leading-relaxed">
                  川越エリアでは、通い放題プランが都心部より割安に設定されている傾向があります。週2回以上通う場合は通い放題が割安ですが、月1〜2回のペースであれば回数券やドロップインの方が割安な場合もあります。自分の通う頻度を想定してプランをお選びください。初月は回数制で様子を見る方法もあります。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">近隣エリアのスタジオもあわせて比較する</h3>
                <p className="text-warm-600 leading-relaxed">
                  川越エリアだけでなく、近隣の<Link href="/area/omiya/" className="text-warm-700 underline hover:text-warm-900">大宮</Link>、<Link href="/area/ikebukuro/" className="text-warm-700 underline hover:text-warm-900">池袋</Link>、<Link href="/area/tokorozawa/" className="text-warm-700 underline hover:text-warm-900">所沢</Link>エリアにもピラティススタジオがあります。通勤経路や生活圏に合わせて複数エリアのスタジオを比較すると、より自分に合ったスタジオが見つかる可能性が高まります。エリアをまたいで通い放題が使えるチェーン店もご検討ください。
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
                  <strong>川越エリアの豆知識：</strong>川越エリアは車で通う方も多いため、駐車場の有無や提携コインパーキングを事前にご確認ください。車なら荷物の心配が少ないので、シャワー後の着替えやヘアドライヤーなども余裕を持って準備できます。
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
                  <li className="text-warm-700">• URBAN CLASSIC PILATES 川越店（月4回 8,580円）</li>
                  <li className="text-warm-700">• Rintosull 本川越店（月4回 8,800円〜）</li>
                  <li className="text-warm-700">• ピラティスK 川越店（月4回 13,420円）</li>
                </ul>
              </div>
              <div className="border border-warm-200 rounded-lg p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-warm-900 mb-4">女性専用</h3>
                <p className="text-warm-600 text-sm mb-4">
                  女性だけの安心空間です。
                </p>
                <ul className="space-y-2 text-sm">
                  <li className="text-warm-700">• ピラティスK 川越店</li>
                  <li className="text-warm-700">• Rintosull 本川越店</li>
                  <li className="text-warm-700">• Pilates Mee川越店</li>
                </ul>
              </div>
              <div className="border border-warm-200 rounded-lg p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-warm-900 mb-4">駅近アクセス</h3>
                <p className="text-warm-600 text-sm mb-4">
                  駅から徒歩2分以内です。
                </p>
                <ul className="space-y-2 text-sm">
                  <li className="text-warm-700">• URBAN CLASSIC PILATES 川越店（東武東上線・JR埼京線「川越駅」西口 徒歩1分）</li>
                  <li className="text-warm-700">• Pilates Mee川越店（川越駅 徒歩2分）</li>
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
                  <li>• URBAN CLASSIC PILATES 川越店（月4回 8,580円）</li>
                  <li>• Rintosull 本川越店（月4回 8,800円〜）</li>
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
                  <li>• ピラティスK 川越店（月4回 13,420円）</li>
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
                  川越の掲載店のうち、公式サイトで料金を確認できた店舗のグループ月4回は8,580円〜13,420円（ピラティスK 川越店・URBAN CLASSIC PILATES 川越店・Rintosull 本川越店・2026年12月28日確認）です。入会金やキャンペーンもご確認ください。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <div className="flex items-center mb-4">
                  <span className="bg-warm-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">3</span>
                  <h3 className="text-xl font-bold text-warm-900">体験レッスンに行く</h3>
                </div>
                <p className="text-warm-600 leading-relaxed">
                  体験料金は、ピラティスK・Rintosull・URBAN CLASSIC PILATES・Pilates Mee が無料、La pilates 川越店が3,000円（90分）です（2026年12月28日確認）。最新の条件は各公式サイトでご確認ください。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <div className="flex items-center mb-4">
                  <span className="bg-warm-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">4</span>
                  <h3 className="text-xl font-bold text-warm-900">通いやすさを確認する</h3>
                </div>
                <p className="text-warm-600 leading-relaxed">
                  川越の掲載スタジオでは、URBAN CLASSIC PILATES 川越店（東武東上線・JR埼京線「川越駅」西口 徒歩1分）、Pilates Mee川越店（川越駅 徒歩2分）、Rintosull 本川越店（西武新宿線「本川越駅」徒歩3分）が駅から近いスタジオです。通う時間帯の経路もご確認ください。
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
              本ページでは、川越エリアのおすすめピラティススタジオについてご紹介しました。
            </p>
            <p className="text-warm-600 leading-relaxed mb-6">
              本ページでは、川越にあるピラティススタジオから選んだスタジオを掲載しています。スタジオ選びの際の候補としてご活用ください。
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
              初回限定の体験レッスン無料〜3,000円です。<br />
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
      <ConsultantSection areaKey="kawagoe" areaName="川越" />

      <RelatedAreas currentSlug="kawagoe" />
      <SiteFooter />
      <Script src="https://unpkg.com/lucide@latest" strategy="lazyOnload" />
    </>
  )
}

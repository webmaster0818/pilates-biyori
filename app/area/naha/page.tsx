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
  alternates: { canonical: 'https://biyori-pilates.com/area/naha/' },
  title: 'ピラティス那覇おすすめ5選料金・体験レッスン・マシン対応を比較',
  description: '那覇エリアのおすすめピラティススタジオ5選を比較しています。マシンピラティス、体験レッスン、料金相場、選び方まで詳しくご案内します。初心者でも安心して通えるスタジオが見つかります。',
  keywords: 'ピラティス,那覇,沖縄,スタジオ,おすすめ,マシンピラティス,体験レッスン,料金,比較',
}

const studios = [
  {
    name: 'Rintosull（リントスル）那覇新都心店',
    officialUrl: 'https://af.moshimo.com/af/c/click?a_id=5718892&p_id=5919&pc_id=16494&pl_id=75683',
    image: '/images/studios/rintosull.webp',
    price: '月4回 8,800円〜',
    trial: '無料体験会 0円（公式の店舗ページ・2026年12月27日確認）',
    features: ['おもろまち駅徒歩3分', '女性専用', 'LAVA系列', '割安'],
    description: 'ホットヨガLAVA系列のマシンピラティススタジオです。おもろまち駅から徒歩3分です。女性専用でリフォーマーを使ったレッスンが月4回8,800円〜とリーズナブルです。初心者でも安心のサポート体制です。',
    access: 'ゆいレール「おもろまち駅」徒歩3分',
    address: '沖縄県那覇市おもろまち4-2-8 2F',
    popularPlan: {
      name: '月4回プラン',
      description: 'リフォーマーを使ったマシンピラティスグループレッスン月4回です。',
      price: '月4回 8,800円（税込）',
    },
    options: [
      '月4回プラン（8,800円）',
      '通い放題プラン',
      'キャンペーン：利用開始月を含む3ヶ月間、全店通い放題コース（通常 月16,800円）が月1,980円（来店当日の登録・特別価格終了後12ヶ月の継続が条件・公式 2026年11月12日確認）',
      '入会金0円キャンペーンあり',
    ],
    userProfile: {
      ageRange: '20代〜40代が中心',
      genderRatio: '女性100%（女性専用）',
      purpose: ['ボディメイク', 'ダイエット', '姿勢改善', '運動不足解消'],
    },
    basicInfo: {
      hours: '月〜金 8:30〜22:20 / 土祝 8:00〜19:50',
      closed: '毎週日曜・第4木曜',
      facilities: ['リフォーマーマシン', '更衣室', 'ロッカー', 'パウダールーム'],
    },
  },
  {
    name: 'ピラティススタジオ ルキナ那覇新都心',
    officialUrl: 'https://t.felmat.net/fmcl?ak=Q113418.1.21564097.U1357808',
    image: '/images/studios/lucina-naha.webp',
    price: '要問い合わせ',
    trial: '体験料金は公式の店舗ページに記載なし（公式の予約ページでご確認ください）',
    features: ['女性専用', 'コラーゲンスタジオ', 'パーソナルあり', 'レベル別'],
    description: '女性専用マシンピラティス・コラーゲンスタジオです。コラーゲントリートメントランプを使用した美容効果の高いスタジオです。グループとプライベートの両方を提供しています。初級〜中級のレベル別プログラムです。',
    access: '那覇新都心エリア',
    address: '沖縄県那覇市上之屋1-20-9 富士家オーシャンビル103',
    popularPlan: {
      name: 'グループレッスン',
      description: 'コラーゲンランプ付きのマシンピラティスグループレッスンです。',
      price: '詳細は公式サイトでご確認ください',
    },
    options: [
      '体験レッスン（料金は公式の予約ページで案内）',
      'グループレッスン',
      'パーソナルレッスン',
      '体験当日入会で入会金0円',
    ],
    userProfile: {
      ageRange: '20代〜40代が中心',
      genderRatio: '女性100%（女性専用）',
      purpose: ['ボディメイク', '美容', '姿勢改善', 'ダイエット'],
    },
    basicInfo: {
      hours: '平日 10:00-22:00／土日祝 10:00-19:00（公式サイト・2026年10月9日確認）',
      closed: '毎週月曜日',
      facilities: ['リフォーマー', 'コラーゲンランプ', '更衣室', 'ロッカー', '個室'],
    },
  },
  {
    name: 'Pilates isM（ピラティスイズム）那覇店',
    image: '/images/studios/pilates-ism-naha.webp',
    price: '月2回 18,000円〜（税込）',
    trial: '体験レッスン 通常5,000円→1,000円（沖縄県民限定・公式 2026年12月27日確認）',
    features: ['韓国式', '完全パーソナル', '手ぶらで参加可能', 'オンラインあり'],
    description: '韓国式マシンピラティスの完全パーソナルレッスンです。一人ひとりの理想のボディラインに合わせたオーダーメイド指導しています。ウェア・タオル・水も完備で手ぶらで通えます。オンラインレッスンも無料で受け放題です。',
    access: 'ゆいレール「県庁前駅」徒歩2分・徒歩6分（2か所）',
    address: '沖縄県那覇市久茂地1-2-1 Y’sビル4F／久茂地2-11-8',
    popularPlan: {
      name: 'パーソナルレッスン',
      description: '韓国式マシンピラティスの完全パーソナルレッスンです。',
      price: '月2回 18,000円／月4回 30,000円／月8回 57,000円／都度 15,000円（税込・公式 2026年12月27日確認）',
    },
    options: [
      '体験レッスン（通常5,000円→1,000円・沖縄県民限定）',
      'パーソナル 月2回 18,000円・月4回 30,000円・都度 15,000円（税込）',
      '回数券あり',
      'オンラインレッスン（無料・週3回）',
    ],
    userProfile: {
      ageRange: '20代〜40代が中心',
      purpose: ['ボディメイク', 'ダイエット', '姿勢改善', '体幹強化'],
    },
    basicInfo: {
      hours: '公式サイトでご確認ください',
      closed: '不定休',
      facilities: ['リフォーマー', '完全個室', '更衣室', 'ウェア・タオル貸出'],
    },
  },
  {
    name: 'ピラティスAXE（アクス）那覇新都心店',
    image: '/images/studios/pilates-axe.webp',
    price: '月4回 10,780円〜',
    trial: 'グループ体験 通常2,750円（1,000円のキャンペーンは2026年12月29日まで）／パーソナル体験 4,400円（税込・公式 2027年1月1日確認）',
    features: ['おもろまち駅徒歩8分', 'グループ＆パーソナル', 'ビジター利用可', '乗り換え割'],
    description: 'グループとパーソナルの両方を提供するマシンピラティススタジオです。おもろまち駅から徒歩8分です。グループスタジオとパーソナルスタジオを別棟で運営しています。1回ごとのビジター料金（グループ 4,180円・パーソナル 10,450円・税込）もあります（公式店舗ページ・2026年11月12日確認）。',
    access: 'ゆいレール「おもろまち駅」徒歩8分',
    address: '沖縄県那覇市おもろまち4-9-3-1 CREビル4F（グループスタジオ）',
    popularPlan: {
      name: '月4回プラン',
      description: 'マシンピラティスのグループレッスン月4回です。',
      price: '月4回 10,780円（税込）',
    },
    options: [
      'グループ月8回（18,400円）',
      'パーソナル月2回（16,500円）・月4回（30,800円）・月8回（52,800円）',
      'ビジター 1回 グループ 4,180円／パーソナル 10,450円',
      '入会金 11,000円・事務手数料 3,300円（乗り換えキャンペーンあり・6か月の在籍が条件）',
    ],
    userProfile: {
      ageRange: '20代〜50代が中心',
      purpose: ['姿勢改善', 'ボディメイク', '体幹強化', '健康維持'],
    },
    basicInfo: {
      hours: '平日 10:00-20:00 / 土日祝 10:00-16:00',
      closed: '毎週月曜日',
      facilities: ['リフォーマー', 'マット', '更衣室', 'ロッカー', '個室（パーソナル）'],
    },
  },
  {
    name: 'ヒーレストピラティス 那覇首里',
    image: '/images/studios/healest-pilates-naha.webp',
    price: '月2回 20,000円〜',
    trial: 'ピラティス体験55分 5,000円→1,980円（毎月先着5名）／姿勢改善コース体験55分・ダイエットコース体験90分 12,000円→1,980円（公式 2026年12月27日確認）',
    features: ['理学療法士在籍', '完全個室', 'パーソナル専門', '駐車場あり'],
    description: '理学療法士が在籍する完全個室のパーソナルマシンピラティススタジオです。儀保駅から徒歩7分です。ピラティスコースは月2回20,000円、月3回30,000円、月4回40,000円です。無料駐車場が2台分あり、車でも通うことができます。',
    access: 'ゆいレール「儀保駅」徒歩7分',
    address: '沖縄県那覇市首里久場川町1-20 マンション春101号室',
    popularPlan: {
      name: 'パーソナルレッスン',
      description: '理学療法士によるマシンピラティスのパーソナルレッスンです。',
      price: '月2回 20,000円〜',
    },
    options: ['ピラティスコース 月2回 20,000円／月3回 30,000円／月4回 40,000円', '姿勢改善コース 月2回 24,000円／月3回 36,000円／月4回 48,000円', '入会金・事務手数料 0円', '無料駐車場 2台'],
    userProfile: {
      ageRange: '30代〜60代が中心',
      purpose: ['姿勢改善', '腰痛改善', 'リハビリ', '健康維持'],
    },
    basicInfo: {
      hours: '月〜金 10:00〜21:00 / 土 〜19:00',
      closed: '日曜・祝日',
      facilities: ['リフォーマー', 'マット', '完全個室', '駐車場'],
    },
  },
]

const faqs = [
  {
    question: 'ピラティス初心者でも大丈夫ですか？',
    answer: '問題ありません。那覇エリアのスタジオはほとんどが初心者歓迎です。Rintosullは月4回8,800円〜で気軽に始められます。ルキナはレベル別プログラムで安心です。',
  },
  {
    question: 'マットピラティスとマシンピラティスの違いは？',
    answer: 'マットは自重エクササイズ、マシンはリフォーマー等の専用マシンを使用しています。マシンは負荷調整しやすく初心者におすすめです。那覇はマシン専門スタジオが充実しています。',
  },
  {
    question: '那覇のピラティスの料金相場は？',
    answer: 'グループ月4回で8,800円〜10,780円程度です。Rintosullが月4回8,800円〜で最もリーズナブルです。パーソナルの月2回は、ピラティスAXEが16,500円、Pilates isMが18,000円、ヒーレストピラティスが20,000円です（各公式・2026年12月27日確認）。',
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
    answer: '動きやすい服装と飲み物があれば問題ありません。Pilates isMは手ぶらで体験可能です（ウェア・タオル・水完備）。',
  },
  {
    question: 'ピラティスとヨガの違いは何ですか？',
    answer: 'ピラティスは体幹強化・姿勢改善に特化しています。ヨガは柔軟性とリラックス重視です。Rintosullの運営元LAVAはヨガスタジオも展開しています。',
  },
  {
    question: '男性でも通えるスタジオはありますか？',
    answer: 'ヒーレストピラティスとPilates isMは男性も通えます。ピラティスAXEはグループレッスンが女性限定で、男性はパーソナルレッスン（男女とも対象）のみ利用できます（公式・2026年11月12日確認）。Rintosullとルキナは女性専用です。',
  },
  {
    question: '車で通えるスタジオは？',
    answer: 'ヒーレストピラティスは店舗前に駐車場完備しています。おもろまち周辺のスタジオは近隣にコインパーキングがあります。',
  },
  {
    question: 'ピラティスはどのくらいで効果が出ますか？',
    answer: '2ヶ月を過ぎた頃から効果を実感される方が多くなっています。最低2ヶ月は継続することをおすすめします。',
  },
]

export default function NahaPage() {
  return (
    <>
      <FAQSchema faqs={faqs} />
      <Navigation />
      <BreadcrumbSchema items={[
        { name: 'ホーム', url: 'https://biyori-pilates.com/' },
        { name: '地域別', url: 'https://biyori-pilates.com/area/' },
        { name: '那覇', url: 'https://biyori-pilates.com/area/naha/' },
      ]} />

      <main className="pt-20 bg-white">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-warm-50 to-warm-100 py-12 md:py-16">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="text-warm-400 text-xs mb-2">更新日 @2027年01月01日</p>
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-warm-900 mb-4">
              ピラティス那覇おすすめ5選<br className="hidden md:block" />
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
              <span className="text-warm-600">那覇</span>
            </nav>
          </div>
        </section>

        <section className="py-8 bg-white" id="quick-table"><div className="max-w-5xl mx-auto px-6 lg:px-8"><h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-4 text-center">那覇のピラティス早見表（料金・体験・場所）</h2><div className="bg-warm-50 border-l-4 border-warm-700 p-4 mb-5 text-sm text-warm-800 leading-relaxed space-y-2"><p className="font-bold">料金の答え（2026年12月27日に各公式ページで確認）</p><p>グループレッスンの月4回は、<strong>Rintosull 那覇新都心店の8,800円</strong>（女性専用・税込）、ピラティスAXE 那覇新都心店の10,780円（グループは女性限定）です。どちらもおもろまち駅から歩けます。</p><p>パーソナルは<strong>月2回16,500円</strong>のピラティスAXE（男女とも対象）、18,000円の Pilates isM、20,000円のヒーレストピラティスが候補です。体験は Rintosull が0円です。</p></div>
          <div className="overflow-x-auto"><table className="w-full min-w-[760px] text-sm border-collapse"><thead><tr className="bg-warm-800 text-white"><th className="px-4 py-3 text-left whitespace-nowrap">スタジオ</th><th className="px-4 py-3 text-left whitespace-nowrap">体験</th><th className="px-4 py-3 text-left whitespace-nowrap">月額・回数の料金</th><th className="px-4 py-3 text-left whitespace-nowrap">形式</th><th className="px-4 py-3 text-left whitespace-nowrap">場所・営業時間</th></tr></thead><tbody>
            <tr className="border-b border-warm-200"><td className="px-4 py-3 font-medium">Rintosull 那覇新都心店</td><td className="px-4 py-3">体験会 0円</td><td className="px-4 py-3">月4回 8,800円／2店舗通い放題 13,800円／全店通い放題 16,800円（税込）。別に運営管理費 月680円</td><td className="px-4 py-3">マシンのグループ・女性専用</td><td className="px-4 py-3">おもろまち駅 徒歩3分／月〜金 8:30〜22:20・土祝 8:00〜19:50</td></tr>
            <tr className="border-b border-warm-200 bg-warm-50"><td className="px-4 py-3 font-medium">ピラティスAXE 那覇新都心店</td><td className="px-4 py-3">グループ 通常2,750円（1,000円のキャンペーンは2026年12月29日まで・1月1日確認）／パーソナル 4,400円</td><td className="px-4 py-3">グループ 月4回 10,780円／月8回 18,400円、パーソナル 月2回 16,500円／月4回 30,800円／月8回 52,800円（税込）</td><td className="px-4 py-3">グループ（女性限定）・パーソナル（男女）</td><td className="px-4 py-3">おもろまち駅 徒歩8分／月曜休み</td></tr>
            <tr className="border-b border-warm-200"><td className="px-4 py-3 font-medium">Pilates isM 那覇店</td><td className="px-4 py-3">1,000円（沖縄県民限定・通常5,000円）</td><td className="px-4 py-3">月2回 18,000円／月4回 30,000円／月8回 57,000円／1回 15,000円</td><td className="px-4 py-3">マシンのパーソナル</td><td className="px-4 py-3">県庁前駅 徒歩2分・6分（2か所）</td></tr>
            <tr className="border-b border-warm-200 bg-warm-50"><td className="px-4 py-3 font-medium">ヒーレストピラティス</td><td className="px-4 py-3">55分 1,980円（毎月先着5名・通常5,000円）</td><td className="px-4 py-3">月2回 20,000円／月3回 30,000円／月4回 40,000円</td><td className="px-4 py-3">マシンのパーソナル・個室</td><td className="px-4 py-3">儀保駅 徒歩7分・無料駐車場2台／月〜金 10:00〜21:00・土 〜19:00、日祝休み</td></tr>
            <tr className="border-b border-warm-200"><td className="px-4 py-3 font-medium">ピラティススタジオ ルキナ那覇新都心</td><td className="px-4 py-3">公式の店舗ページに記載なし</td><td className="px-4 py-3">公式の店舗ページに記載なし</td><td className="px-4 py-3">マシン・コラーゲンスタジオ・女性専用</td><td className="px-4 py-3">おもろまち駅 車で5分／月曜休み</td></tr>
          </tbody></table></div>
          <p className="text-xs text-warm-500 mt-3 leading-relaxed">出典：<a href="https://rintosull.jp/shop/okinawa/nahashintoshin/" target="_blank" rel="noopener noreferrer" className="underline">Rintosull 那覇新都心店</a>／<a href="https://pilatesaxe.jp/naha-shintoshin/" target="_blank" rel="noopener noreferrer" className="underline">ピラティスAXE</a>／<a href="https://pilates-ism.com/naha/" target="_blank" rel="noopener noreferrer" className="underline">Pilates isM 那覇店</a>／<a href="https://healest-pilates.com/service/personal/" target="_blank" rel="noopener noreferrer" className="underline">ヒーレストピラティス 料金</a>／<a href="https://www.collagenstudio-lucina.jp/studio.html" target="_blank" rel="noopener noreferrer" className="underline">ルキナ 店舗一覧</a>（いずれも2026年12月27日確認）</p></div></section>
        <TableOfContents areaName="那覇" studioNames={[...studios].sort((a,b)=>(((b as any).officialUrl||'').includes('felmat')?1:0)-(((a as any).officialUrl||'').includes('felmat')?1:0)).map((s) => s.name)} />

        {/* Introduction */}
        <section className="py-12 bg-white">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="text-warm-600 leading-relaxed mb-8">
              本ページでは、那覇エリアでおすすめのピラティススタジオ5選をまとめました。
            </p>
            <div className="bg-warm-50 border-l-4 border-warm-400 p-6 mb-8">
              <h2 className="text-lg font-bold text-warm-900 mb-4">このような方におすすめです</h2>
              <ul className="space-y-2 text-warm-700">
                <li className="flex items-start">
                  <span className="text-warm-400 mr-2">✓</span>
                  <span>那覇でピラティススタジオを探している</span>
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

        <PriceComparisonTable studios={studios} areaName="那覇" />
        <AreaMarketComparison studios={studios} areaName="那覇" />

        {/* Studios List */}
        <section className="py-16 bg-warm-50" id="studios">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">
              那覇のおすすめピラティススタジオ5選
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
              那覇のピラティス料金相場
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
                    <td className="px-4 py-3">8,800円〜10,780円</td>
                  </tr>
                  <tr className="border-b border-warm-200 bg-warm-50">
                    <td className="px-4 py-3 font-medium">パーソナルレッスン</td>
                    <td className="px-4 py-3">月2回 16,500円〜20,000円／月4回 30,000円〜40,000円（掲載店の公式値）</td>
                  </tr>
                  <tr className="border-b border-warm-200">
                    <td className="px-4 py-3 font-medium">体験レッスン</td>
                    <td className="px-4 py-3">0円〜4,400円（掲載店の公式値・2026年12月27日確認）</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="text-warm-600 mt-4 text-sm leading-relaxed">
              那覇は海に近い開放的な雰囲気が魅力のエリアです。観光客向けの体験クラスからしっかり通える月額プランまで幅広く、リゾート感覚で通えるスタジオもあります。地元密着型スタジオは料金も良心的なのでご確認ください。近隣の沖縄エリアと比較検討する方も多いので、両エリアの体験レッスンを受けてみるのも賢い選び方です。
            </p>
          </div>
        </section>

        {/* Cautions Section */}
        <section className="py-16 bg-warm-50" id="cautions">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">
              那覇でスタジオを選ぶ際の注意点
            </h2>
            <div className="space-y-6">
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">ゆいレール「おもろまち駅」からのアクセスを事前確認</h3>
                <p className="text-warm-600 leading-relaxed">
                  那覇エリアのスタジオはおもろまち駅周辺に集中していますが、出口や改札によって徒歩時間が変わります。初回訪問時は余裕を持って10分前に到着できるよう、事前にルートをご確認ください。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">観光シーズンの混雑に備えた予約を</h3>
                <p className="text-warm-600 leading-relaxed">
                  那覇は観光エリアとしても人気のため、GW・夏休み・年末年始は体験レッスンの申し込みが増加します。地元の方は観光シーズンを避けた平日昼間が快適に通える時間帯です。ビジター利用を受け付けるスタジオもあるので、旅行のついでに体験するのもおすすめです。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">季節による料金プランの違いに注意</h3>
                <p className="text-warm-600 leading-relaxed">
                  那覇エリアでは季節限定のキャンペーンや、夏季限定の短期集中プランを提供するスタジオもあります。年間を通して通うなら月額制が割安ですが、特定の時期だけ通いたい方は回数券をご検討ください。入会時のキャンペーンは時期によって内容が変わるので、タイミングを見計らうのもポイントです。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">近隣エリアのスタジオもあわせて比較する</h3>
                <p className="text-warm-600 leading-relaxed">
                  那覇エリアだけでなく、近隣の<Link href="/area/okinawa/" className="text-warm-700 underline hover:text-warm-900">沖縄</Link>、<Link href="/area/kagoshima/" className="text-warm-700 underline hover:text-warm-900">鹿児島</Link>、<Link href="/area/fukuoka/" className="text-warm-700 underline hover:text-warm-900">福岡</Link>エリアにもピラティススタジオがあります。通勤経路や生活圏に合わせて複数エリアのスタジオを比較すると、より自分に合ったスタジオが見つかる可能性が高まります。エリアをまたいで通い放題が使えるチェーン店もご検討ください。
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
                  <strong>那覇エリアの豆知識：</strong>那覇は海沿いのエリアならではの開放感が魅力です。特に夏場は汗をかきやすいので、制汗スプレーや替えのTシャツを持参すると快適です。海風で髪が乱れやすい時期は、ヘアバンドやヘアゴムも忘れずにご用意ください。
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
                  <li className="text-warm-700">• Rintosull（リントスル）那覇新都心店（月4回 8,800円〜）</li>
                  <li className="text-warm-700">• ピラティスAXE（アクス）那覇新都心店（月4回 10,780円〜）</li>
                </ul>
              </div>
              <div className="border border-warm-200 rounded-lg p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-warm-900 mb-4">女性専用</h3>
                <p className="text-warm-600 text-sm mb-4">
                  女性だけの安心空間です。
                </p>
                <ul className="space-y-2 text-sm">
                  <li className="text-warm-700">• Rintosull（リントスル）那覇新都心店</li>
                  <li className="text-warm-700">• ピラティススタジオ ルキナ那覇新都心</li>
                </ul>
              </div>
              <div className="border border-warm-200 rounded-lg p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-warm-900 mb-4">駅近アクセス</h3>
                <p className="text-warm-600 text-sm mb-4">
                  駅から徒歩2分以内です。
                </p>
                <ul className="space-y-2 text-sm">
                  <li className="text-warm-700">• このページの掲載スタジオでは該当なし</li>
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
                  <li>• Rintosull 那覇新都心店（月4回 8,800円〜）</li>
                  <li>• ピラティスAXE 那覇新都心店（月4回 10,780円〜）</li>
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
                  那覇の掲載店のうち、公式サイトで料金を確認できた店舗のグループ月4回は8,800円（Rintosull 那覇新都心店）と10,780円（ピラティスAXE 那覇新都心店）です（2026年12月27日確認）。入会金やキャンペーンもご確認ください。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <div className="flex items-center mb-4">
                  <span className="bg-warm-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">3</span>
                  <h3 className="text-xl font-bold text-warm-900">体験レッスンに行く</h3>
                </div>
                <p className="text-warm-600 leading-relaxed">
                  体験料金は、Rintosull 那覇新都心店が無料体験会 0円、ピラティスAXE 那覇新都心店がグループ通常2,750円（1,000円のキャンペーンは2026年12月29日まで）・パーソナル4,400円、Pilates isM 那覇店が1,000円（沖縄県民限定・通常5,000円）、ヒーレストピラティスが55分1,980円（毎月先着5名・通常5,000円）です（2026年12月27日 各公式）。ルキナ那覇新都心は公式の店舗ページに体験料金の記載がありません。最新の条件は各公式サイトでご確認ください。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <div className="flex items-center mb-4">
                  <span className="bg-warm-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">4</span>
                  <h3 className="text-xl font-bold text-warm-900">通いやすさを確認する</h3>
                </div>
                <p className="text-warm-600 leading-relaxed">
                  那覇の掲載スタジオでは、Rintosull（リントスル）那覇新都心店（ゆいレール「おもろまち駅」徒歩3分）が駅から近いスタジオです。通う時間帯の経路もご確認ください。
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
              本ページでは、那覇エリアのおすすめピラティススタジオについてご紹介しました。
            </p>
            <p className="text-warm-600 leading-relaxed mb-6">
              本ページでは、那覇にあるピラティススタジオから選んだスタジオを掲載しています。スタジオ選びの際の候補としてご活用ください。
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
              掲載店の体験レッスンは0円〜4,400円です（2026年12月27日 各公式。ルキナは公式の店舗ページに記載なし）。<br />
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
      <ConsultantSection areaKey="naha" areaName="那覇" />

      <RelatedAreas currentSlug="naha" />
      <SiteFooter />
      <Script src="https://unpkg.com/lucide@latest" strategy="lazyOnload" />
    </>
  )
}

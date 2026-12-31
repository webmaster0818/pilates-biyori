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
  alternates: { canonical: 'https://biyori-pilates.com/area/shirokanedai/' },
  title: '白金高輪のピラティス｜初心者可・無料体験で選ぶ料金比較',
  description: '白金高輪エリアでおすすめのピラティススタジオを料金・無料体験・マシン対応で比較しています。初心者向けの選び方、駅近スタジオ、体験レッスンの有無までわかります。',
  keywords: 'ピラティス,白金高輪,白金台,東京,スタジオ,おすすめ,マシンピラティス,体験レッスン,料金,比較',
}

const studios = [
  {
    name: 'Habit Pilates studio 白金高輪店',
    image: '/images/studios/habit-pilates.webp',
    price: '月2回 9,800円／月4回 18,000円／通い放題 29,800円（税込）',
    trial: '体験レッスン 0円（期間限定・通常 1,980円）',
    features: ['最大5名のグループ', '白金高輪駅 徒歩5分', 'マシンピラティス', 'パーソナルあり'],
    description: '最大5名の少人数グループを中心にしたマシンピラティススタジオです。白金高輪駅から徒歩5分です。月4回は18,000円（1回あたり4,500円）、都度払いは1回5,500円、パーソナルは8,980円です（税込）。ウェアのレンタルは無料です。',
    access: '南北線・三田線「白金高輪駅」徒歩5分',
    address: '東京都港区三田5-11-14 AS ONE白金高輪1F',
    popularPlan: {
      name: 'グループレッスン',
      description: '最大5名のマシンピラティスのグループレッスンです。',
      price: '月4回 18,000円（税込）',
    },
    options: [
      '月2回 9,800円／月4回 18,000円（税込）',
      '通い放題 29,800円／デイタイム（11:00〜17:00）24,980円（税込）',
      '都度払い 5,500円／パーソナル 8,980円（税込）',
      '入会金 30,000円（体験当日の入会で0円のキャンペーン中）',
    ],
    userProfile: {
      ageRange: '20代〜40代が中心',
      purpose: ['ボディメイク', '姿勢改善', 'ダイエット', '運動不足解消'],
    },
    basicInfo: {
      hours: '月〜土 9:00〜21:00 / 日祝 9:00〜18:00',
      closed: '公式サイトでご確認ください',
      facilities: ['リフォーマーマシン', 'ロッカー', '更衣室'],
    },
  },
  {
    name: 'Premium Yoga&Pilates 白金高輪駅前店',
    image: '/images/studios/premium-yoga-shirokanedai.webp',
    price: '月2回 22,110円／月4回 40,150円／月8回 77,550円（税込）',
    trial: '体験レッスン 5,500円（50分）',
    features: ['完全個室のマンツーマン', '白金高輪駅徒歩1分', '男性可', 'ウェア・タオル無料'],
    description: '白金高輪駅から徒歩1分の、完全個室のマンツーマンのマシンピラティスです。公式の店名は「Premium Machine Pilates 白金高輪駅前店」です。年末年始は12月29日〜1月3日が休業です（公式・2026年12月28日確認）。',
    access: '南北線・三田線「白金高輪駅」徒歩1分',
    address: '東京都港区高輪1-2-16 フラットウェル高輪 3F-C・7F-C',
    popularPlan: { name: '月会費コース（月4回）', description: '完全個室のマンツーマンレッスンです。1回50分です。', price: '月4回 40,150円（税込）' },
    options: ['月2回 22,110円／月3回 31,570円／月4回 40,150円（税込）', '月6回 58,750円／月8回 77,550円（税込）', 'チケット 1回 12,650円／4回 44,550円／8回 86,350円（税込）', '入会金 11,000円（体験当日の入会で0円・6ヶ月の継続が条件）'],
    userProfile: { ageRange: '20代〜50代が中心', purpose: ['姿勢改善', 'ボディメイク', '体幹強化', '健康維持'] },
    basicInfo: { hours: '月〜土 9:00〜21:00 / 日祝 9:00〜20:00', closed: 'なし（年末年始は休業あり）', facilities: ['リフォーマー', 'キャデラック', 'チェア', 'タワー'] },
  },
  {
    name: 'SOU PILATES STUDIO 高輪台店',
    image: '/images/studios/sou-pilates-takanawadai.webp',
    price: '月1回 11,000円／月2回 20,900円／月4回 37,400円（税込）',
    trial: '体験レッスン 5,500円（約90分）',
    features: ['マンツーマン', 'マシンピラティス', '高輪台駅徒歩1分', '男性歓迎'],
    description: 'マシンピラティス専門のマンツーマンのスタジオです。都営浅草線の高輪台駅から徒歩1分です。都度払いは1回11,000円、月4回は37,400円です（税込・公式・2026年12月28日確認）。',
    access: '都営浅草線「高輪台駅」A2出口 徒歩1分',
    address: '東京都港区白金台2-26-10 グリーンオーク高輪台8F',
    popularPlan: { name: '月額制プラン（月4回）', description: 'マンツーマンのマシンピラティスです。1回55分です。', price: '月4回 37,400円（税込）' },
    options: ['月1回 11,000円／月2回 20,900円／月3回 29,700円／月4回 37,400円（税込）', '都度払い 11,000円（55分・税込）', '5回チケット 52,250円／10回チケット 99,000円（税込）', '入会金 11,000円（体験当日の入会で無料）'],
    userProfile: { ageRange: '20代〜50代が中心', purpose: ['姿勢改善', 'ボディメイク', '体幹強化', '健康維持'] },
    basicInfo: { hours: '平日 9:00〜21:00 / 土日 9:00〜19:00', closed: 'なし（不定休）', facilities: ['リフォーマー', 'キャデラック', 'チェア'] },
  },
  {
    name: 'zen place pilates 高輪',
    officialUrl: 'https://t.felmat.net/fmcl?ak=T98993.1.K142573W.U1357808',
    image: '/images/studios/zenplace.webp',
    price: 'マットグループ月4回 10,450円/フリープラン 16,940円（グレード01・税込）',
    trial: 'マットグループ初回体験 500円（2027年1月の体験キャンペーン・通常3,300円〜）／マシングループ初回体験 1,000円（通常5,000円）／2026-12-29公式確認',
    trialSource: { url: 'https://www.zenplace.co.jp/studios/pilates-takanawa', checkedAt: '2026-12-28' },
    features: ['マット＋マシン（リフォーマー）', 'グループ＋プライベート', '男性も利用可'],
    description: '全国100店舗以上を展開するピラティス専門スタジオです。マットグループ・マシン（リフォーマー）グループ・プライベートを提供し、男性も利用可能です。全国の系列スタジオを他店利用できます。都営浅草線「泉岳寺駅」A2出口から徒歩4分、JR「高輪ゲートウェイ駅」から徒歩6分です。',
    access: '都営浅草線「泉岳寺駅」A2出口 徒歩4分 / JR「高輪ゲートウェイ駅」徒歩6分',
    address: '東京都港区高輪2丁目14-17 グレイス高輪4階',
  },
]

const faqs = [
  {
    question: 'ピラティス初心者でも大丈夫ですか？',
    answer: '問題ありません。白金高輪エリアのスタジオは初心者歓迎です。丁寧な指導で安心です。',
  },
  {
    question: 'マットピラティスとマシンピラティスの違いは？',
    answer: 'マットは自重エクササイズ、マシンは専用マシンを使ったトレーニングです。マシンは初心者におすすめです。',
  },
  {
    question: '白金高輪エリアの料金相場は？',
    answer: 'グループの月4回は、Habit Pilates 白金高輪店（マシン）が18,000円、zen place 高輪がマット10,450円・マシン15,400円です。パーソナルは、Habit が1回8,980円、zen place が月4回38,280円、SOU PILATES 高輪台が月4回37,400円、Premium Machine Pilates 白金高輪駅前店が月4回40,150円です（税込・各公式・2026年12月28日確認）。',
  },
  {
    question: 'どのくらいの頻度で通えばいいですか？',
    answer: '初心者は週1〜2回がおすすめです。慣れてきたら週2〜3回が目安です。',
  },
  {
    question: 'ピラティスで痩せますか？',
    answer: '基礎代謝が上がり、太りにくい体質づくりにつながります。最低2〜3ヶ月は継続することをおすすめします。',
  },
  {
    question: '体験レッスンは何を持っていけばいいですか？',
    answer: '動きやすい服装と飲み物があれば問題ありません。',
  },
  {
    question: 'ピラティスとヨガの違いは？',
    answer: 'ピラティスは体幹強化、ヨガは柔軟性とリラックスが中心です。',
  },
  {
    question: '肩こりや腰痛は改善しますか？',
    answer: '姿勢の改善により、肩こりや腰痛の原因へのアプローチが期待できます。',
  },
  {
    question: 'どのくらいで効果が出ますか？',
    answer: '2ヶ月を過ぎた頃から効果を実感される方が多くなっています。',
  },
  {
    question: 'パーソナルとグループ、どちらがおすすめ？',
    answer: 'パーソナルは効果が出やすく、グループは安く楽しく続けられます。',
  },
]

export default function ShirokanedaiPage() {
  return (
    <>
      <FAQSchema faqs={faqs} />
      <Navigation />
      <BreadcrumbSchema items={[
        { name: 'ホーム', url: 'https://biyori-pilates.com/' },
        { name: '地域別', url: 'https://biyori-pilates.com/area/' },
        { name: '白金高輪', url: 'https://biyori-pilates.com/area/shirokanedai/' },
      ]} />

      <main className="pt-20 bg-white">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-warm-50 to-warm-100 py-12 md:py-16">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="text-warm-400 text-xs mb-2">更新日 @2027年01月01日</p>
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-warm-900 mb-4">
              ピラティス白金高輪・白金台おすすめ4選<br className="hidden md:block" />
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
              <span className="text-warm-600">白金高輪</span>
            </nav>
          </div>
        </section>

        <section className="py-8 bg-white" id="quick-table"><div className="max-w-5xl mx-auto px-6 lg:px-8"><h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-4 text-center">白金高輪・高輪のピラティス早見表（料金・体験・場所）</h2><div className="bg-warm-50 border-l-4 border-warm-700 p-4 mb-5 text-sm text-warm-800 leading-relaxed space-y-2"><p className="font-bold">料金の答え（2026年12月28日に各公式ページで確認）</p><p>白金高輪駅から徒歩5分の <strong>Habit Pilates studio 白金高輪店は月2回 9,800円・月4回 18,000円（税込）</strong>です。最大5名のマシンのグループで、都度払いは1回 5,500円です。体験は、公式で期間限定の0円（通常 1,980円）と案内されています。</p><p>マットのグループなら、zen place pilates 高輪が月4回 10,450円（税込）です。体験はマットのグループが500円、マシンのグループが1,000円です（キャンペーン価格）。</p></div>
          <div className="overflow-x-auto"><table className="w-full min-w-[760px] text-sm border-collapse"><thead><tr className="bg-warm-800 text-white"><th className="px-4 py-3 text-left whitespace-nowrap">スタジオ</th><th className="px-4 py-3 text-left whitespace-nowrap">体験</th><th className="px-4 py-3 text-left whitespace-nowrap">月額・回数の料金</th><th className="px-4 py-3 text-left whitespace-nowrap">形式</th><th className="px-4 py-3 text-left whitespace-nowrap">場所・営業時間</th></tr></thead><tbody>
            <tr className="border-b border-warm-200"><td className="px-4 py-3 font-medium">Habit Pilates studio 白金高輪店</td><td className="px-4 py-3">0円（期間限定・通常 1,980円）</td><td className="px-4 py-3">月2回 9,800円／月4回 18,000円／デイタイム通い放題 24,980円／通い放題 29,800円／1回 5,500円（税込）</td><td className="px-4 py-3">マシンのグループ（最大5名）。パーソナル 8,980円</td><td className="px-4 py-3">白金高輪駅 徒歩5分（三田5-11-14）／月〜土 9:00〜21:00・日祝 9:00〜18:00</td></tr>
            <tr className="border-b border-warm-200 bg-warm-50"><td className="px-4 py-3 font-medium">zen place pilates 高輪</td><td className="px-4 py-3">マット 500円／マシン 1,000円（2027年1月のキャンペーン価格）</td><td className="px-4 py-3">マット 月4回 10,450円／通い放題 16,940円、マシン 月4回 15,400円、プライベート 月4回 38,280円（税込）。別に設備運営管理費 月550円</td><td className="px-4 py-3">マット・マシンのグループ、プライベート</td><td className="px-4 py-3">泉岳寺駅A2出口 徒歩4分・高輪ゲートウェイ駅 徒歩6分／平日 10:00〜21:10・土日祝 9:30〜18:10</td></tr>
            <tr className="border-b border-warm-200"><td className="px-4 py-3 font-medium">Premium Machine Pilates 白金高輪駅前店</td><td className="px-4 py-3">5,500円（50分）</td><td className="px-4 py-3">月2回 22,110円／月3回 31,570円／月4回 40,150円／月8回 77,550円、1回 12,650円（税込）。入会金 11,000円</td><td className="px-4 py-3">マシンのマンツーマン・完全個室・男性可</td><td className="px-4 py-3">白金高輪駅 徒歩1分（高輪1-2-16）／月〜土 9:00〜21:00・日祝 9:00〜20:00</td></tr>
            <tr className="border-b border-warm-200 bg-warm-50"><td className="px-4 py-3 font-medium">SOU PILATES STUDIO 高輪台</td><td className="px-4 py-3">5,500円（約90分）</td><td className="px-4 py-3">月1回 11,000円／月2回 20,900円／月4回 37,400円、都度 11,000円（55分・税込）。入会金 11,000円</td><td className="px-4 py-3">マシンのマンツーマン・男性歓迎</td><td className="px-4 py-3">高輪台駅 徒歩1分（白金台2-26-10）／平日 9:00〜21:00・土日 9:00〜19:00</td></tr>
          </tbody></table></div>
          <p className="text-xs text-warm-500 mt-3 leading-relaxed">Habit の入会金は30,000円で、体験当日の入会で0円になるキャンペーン中です。Premium は、体験当日の入会で入会金が0円になる特典があります（6ヶ月の継続が条件）。出典：<a href="https://www.premium-yoga-pilates.com/machine/shirokanetakanawaekimae" target="_blank" rel="noopener noreferrer" className="underline">Premium Machine Pilates 白金高輪駅前店</a>／<a href="https://sou-pilates.com/personal-price/" target="_blank" rel="noopener noreferrer" className="underline">SOU PILATES STUDIO 料金</a>／<a href="https://www.habit-pilates.com/studio/shirokanetakanawa" target="_blank" rel="noopener noreferrer" className="underline">Habit Pilates 白金高輪店</a>／<a href="https://www.zenplace.co.jp/studios/pilates-takanawa" target="_blank" rel="noopener noreferrer" className="underline">zen place 高輪</a>／<a href="https://www.zenplace.co.jp/price" target="_blank" rel="noopener noreferrer" className="underline">zen place 料金</a></p>
        </div></section>

        <TableOfContents areaName="白金高輪" studioNames={[...studios].sort((a,b)=>(((b as any).officialUrl||'').includes('felmat')?1:0)-(((a as any).officialUrl||'').includes('felmat')?1:0)).map((s) => s.name)} />

        {/* Introduction */}
        <section className="py-12 bg-white">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="text-warm-600 leading-relaxed mb-8">
              本ページでは、白金高輪・白金台エリアでおすすめのピラティススタジオ4選をまとめました。
            </p>
            <div className="bg-warm-50 border-l-4 border-warm-400 p-6 mb-8">
              <h2 className="text-lg font-bold text-warm-900 mb-4">このような方におすすめです</h2>
              <ul className="space-y-2 text-warm-700">
                <li className="flex items-start">
                  <span className="text-warm-400 mr-2">✓</span>
                  <span>白金高輪・白金台でピラティススタジオを探している</span>
                </li>
                <li className="flex items-start">
                  <span className="text-warm-400 mr-2">✓</span>
                  <span>上質な空間でトレーニングしたい</span>
                </li>
                <li className="flex items-start">
                  <span className="text-warm-400 mr-2">✓</span>
                  <span>マシンピラティスを体験してみたい</span>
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

        <PriceComparisonTable studios={studios} areaName="白金高輪・白金台" />

        {/* Studios List */}
        <section className="py-16 bg-warm-50" id="studios">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">
              白金高輪・白金台のおすすめピラティススタジオ4選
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
              白金高輪のピラティス料金相場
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
                    <td className="px-4 py-3">マット 10,450円／マシン 15,400円〜18,000円</td>
                  </tr>
                  <tr className="border-b border-warm-200 bg-warm-50">
                    <td className="px-4 py-3 font-medium">パーソナルレッスン</td>
                    <td className="px-4 py-3">1回 8,980円（Habit）／月4回 38,280円（zen place）</td>
                  </tr>
                  <tr className="border-b border-warm-200">
                    <td className="px-4 py-3 font-medium">体験レッスン</td>
                    <td className="px-4 py-3">0円（期間限定）〜3,000円</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="text-warm-600 mt-4 text-sm leading-relaxed">
              白金高輪・白金台はビジネス街としての性格が強く、仕事帰りの利用を想定した夜間プランや回数券プランが充実しています。賃料が高めのエリアのため料金は全体的にやや高い傾向ですが、法人契約や福利厚生割引に対応しているスタジオもあるのでご確認ください。近隣の白金高輪エリアと比較検討する方も多いので、両エリアの体験レッスンを受けてみるのも賢い選び方です。
            </p>
          </div>
        </section>

        {/* Cautions Section */}
        <section className="py-16 bg-warm-50" id="cautions">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">
              白金高輪・白金台でスタジオを選ぶ際の注意点
            </h2>
            <div className="space-y-6">
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">南北線・三田線「白金高輪駅」からのアクセスを事前確認</h3>
                <p className="text-warm-600 leading-relaxed">
                  白金高輪・白金台エリアのスタジオは白金高輪駅周辺に集中していますが、出口や改札によって徒歩時間が変わります。初回訪問時は余裕を持って10分前に到着できるよう、事前にルートをご確認ください。白金高輪駅は複数路線が乗り入れるため、利用路線によって最適な出口が異なります。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">ビジネス街特有の予約傾向を把握</h3>
                <p className="text-warm-600 leading-relaxed">
                  白金高輪・白金台はオフィス街のため、平日ランチタイム（12時〜13時）と夕方以降（18時〜21時）に予約が集中する傾向があります。逆に土日は比較的空いているスタジオが多いので、平日に通いづらい方は週末を狙うのも手です。また、祝日は営業時間が変更になることがあるので事前にご確認ください。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">入会キャンペーンの条件と最低契約期間を確認</h3>
                <p className="text-warm-600 leading-relaxed">
                  白金高輪・白金台エリアの多くのスタジオでは、初月無料や入会金無料などの魅力的なキャンペーンを実施しています。ただし、3〜6ヶ月の最低契約期間が条件になっていることが大半です。途中解約すると違約金が発生するケースもあるため、契約前に期間と条件を必ずご確認ください。月の途中入会は日割り計算になるかもご確認ください。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">近隣エリアのスタジオもあわせて比較する</h3>
                <p className="text-warm-600 leading-relaxed">
                  白金高輪・白金台エリアだけでなく、近隣の<Link href="/area/shirokanatakanawa/" className="text-warm-700 underline hover:text-warm-900">白金高輪</Link>、<Link href="/area/meguro/" className="text-warm-700 underline hover:text-warm-900">目黒</Link>、<Link href="/area/mita/" className="text-warm-700 underline hover:text-warm-900">三田</Link>エリアにもピラティススタジオがあります。通勤経路や生活圏に合わせて複数エリアのスタジオを比較すると、より自分に合ったスタジオが見つかる可能性が高まります。エリアをまたいで通い放題が使えるチェーン店もご検討ください。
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
                  <strong>白金高輪・白金台エリアの豆知識：</strong>白金高輪・白金台はビジネスパーソンの利用が多いエリアです。スーツやオフィスカジュアルで来てそのまま着替えたい方は、ロッカールームの広さやシャワーの有無を重視してスタジオをお選びください。ウェアレンタルがあれば、大きな荷物を持ち歩く必要がありません。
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
                  リーズナブルに通えるスタジオです。
                </p>
                <ul className="space-y-2 text-sm">
                  <li className="text-warm-700">• Habit Pilates（月2回 9,800円）</li>
                  <li className="text-warm-700">• zen place pilates 高輪（マット 月4回 10,450円）</li>
                </ul>
              </div>
              <div className="border border-warm-200 rounded-lg p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-warm-900 mb-4">パーソナル重視</h3>
                <p className="text-warm-600 text-sm mb-4">
                  マンツーマン指導で効率よく取り組めます。
                </p>
                <ul className="space-y-2 text-sm">
                  <li className="text-warm-700">• SOU PILATES 高輪台（月4回 37,400円）</li>
                  <li className="text-warm-700">• Premium Machine Pilates（月4回 40,150円）</li>
                </ul>
              </div>
              <div className="border border-warm-200 rounded-lg p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-warm-900 mb-4">駅近・通いやすさ</h3>
                <p className="text-warm-600 text-sm mb-4">
                  白金高輪駅から徒歩圏内です。
                </p>
                <ul className="space-y-2 text-sm">
                  <li className="text-warm-700">• Habit Pilates（白金高輪駅 徒歩5分）</li>
                  <li className="text-warm-700">• Premium Machine Pilates 白金高輪駅前店（徒歩1分）</li>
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
              <h3 className="text-xl font-bold text-warm-900 mb-4">初心者の方</h3>
              <p className="text-warm-600 leading-relaxed mb-6">
                週1〜2回から始めることをおすすめします。最低2〜3ヶ月で効果を実感できます。
              </p>
              <h3 className="text-xl font-bold text-warm-900 mb-4">ボディメイク目的の方</h3>
              <p className="text-warm-600 leading-relaxed mb-6">
                週2〜3回が目安です。3〜6ヶ月で目に見える変化が期待できます。
              </p>
              <h3 className="text-xl font-bold text-warm-900 mb-4">健康管理目的の方</h3>
              <p className="text-warm-600 leading-relaxed">
                週1回のペースで無理なく継続することをおすすめします。
              </p>
            </div>
          </div>
        </section>

        {/* How to Choose */}
        <section className="py-16 bg-white" id="how-to-choose">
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
                  ダイエット、姿勢改善、体幹強化など、目的に応じてスタジオをお選びください。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <div className="flex items-center mb-4">
                  <span className="bg-warm-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">2</span>
                  <h3 className="text-xl font-bold text-warm-900">予算を決める</h3>
                </div>
                <p className="text-warm-600 leading-relaxed">
                  グループの月4回は10,450円〜18,000円、パーソナルは1回8,980円からです（Habit Pilates と zen place の公式料金）。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <div className="flex items-center mb-4">
                  <span className="bg-warm-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">3</span>
                  <h3 className="text-xl font-bold text-warm-900">体験レッスンに行く</h3>
                </div>
                <p className="text-warm-600 leading-relaxed">
                  Habit Pilates は期間限定で0円、zen place 高輪はマットのグループが500円（2027年1月のキャンペーン価格）で体験できます。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <div className="flex items-center mb-4">
                  <span className="bg-warm-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">4</span>
                  <h3 className="text-xl font-bold text-warm-900">通いやすさを確認する</h3>
                </div>
                <p className="text-warm-600 leading-relaxed">
                  白金高輪は南北線・三田線が利用可能です。麻布十番・目黒も近く、閑静な高級住宅街で落ち着いた雰囲気です。上質な空間でピラティスを楽しめます。
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-16 bg-warm-50" id="faq">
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
        <section className="py-16 bg-white" id="summary">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-6 text-center">
              まとめ
            </h2>
            <p className="text-warm-600 leading-relaxed mb-6">
              今回は白金高輪・白金台のおすすめピラティススタジオをご紹介しました。
            </p>
            <p className="text-warm-600 leading-relaxed mb-6">
              白金高輪は南北線・三田線が利用でき、閑静な高級住宅街ならではの上質なスタジオが揃っています。費用対効果の良いグループレッスンから、40代以上対応のパーソナルスタジオまで多彩な選択肢があります。
            </p>
            <p className="text-warm-600 leading-relaxed mb-6">
              本ページの情報を、スタジオ選びにお役立てください。
            </p>
            <p className="text-warm-700 font-medium text-center">
              本ページが、スタジオ選びの参考になれば幸いです。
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
              体験は Habit Pilates が0円（期間限定）、zen place 高輪のマットが500円（2027年1月のキャンペーン価格）です。<br />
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
      <ConsultantSection areaKey="shirokanedai" areaName="白金高輪" />

      <RelatedAreas currentSlug="shirokanedai" />
      <SiteFooter />
      <Script src="https://unpkg.com/lucide@latest" strategy="lazyOnload" />
    </>
  )
}

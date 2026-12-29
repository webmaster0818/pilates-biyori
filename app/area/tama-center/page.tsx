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
  alternates: { canonical: 'https://biyori-pilates.com/area/tama-center/' },
  title: 'ピラティス多摩センターおすすめ3選料金・体験レッスン・マシン対応を比較',
  description: '多摩センターエリアのおすすめピラティススタジオ3選を比較しています。マシンピラティス、体験レッスン、料金相場、選び方まで詳しくご案内します。初心者でも安心して通えるスタジオが見つかります。',
  keywords: 'ピラティス,多摩センター,東京都多摩市,スタジオ,おすすめ,マシンピラティス,体験レッスン,料金,比較',
}

const studios = [
  {
    name: 'zen place pilates 多摩センター',
    officialUrl: 'https://t.felmat.net/fmcl?ak=T98993.1.K142573W.U1357808',
    price: '月4回 9,625円〜',
    trial: 'マットグループ初回体験 500円（2027年1月の体験キャンペーン・通常最大3,300円）／2026-12-29公式確認',
    features: ["全国150店舗", "マット&マシン", "男性利用可", "AI姿勢分析"],
    description: '多摩センター駅東口徒歩2分です。全国150店舗以上展開です。マット・マシン・グループ・プライベートすべてに対応しています。',
    access: '多摩センター駅東口徒歩2分',
    address: '東京都多摩市落合1丁目5-11 小林ビル201号',
    popularPlan: { name: 'グループ月4回プラン', description: 'マットグループレッスンです。', price: '月4回 9,625円〜（税込）' },
    options: ['マットグループ フリー 14,960円', 'リフォーマーグループ月4回 15,400円', 'プライベート月4回 33,880円', '設備運営管理費 月550円'],
    userProfile: { ageRange: '20代〜50代が中心', purpose: ['姿勢改善', 'ボディメイク', '体幹強化', '健康維持'] },
    basicInfo: { hours: '平日 8:45〜20:55／土日祝 8:45〜16:55', closed: '不定休', facilities: ['リフォーマー', 'マット', '更衣室'] },
  },
  {
    name: 'URBAN CLASSIC PILATES 多摩センター',
    officialUrl: 'https://t.felmat.net/fmcl?ak=Z11337L.1.X156352B.U1357808',
    price: '月4回 8,580円／月8回 10,780円／通い放題 12,980円（税込）',
    trial: '体験レッスン 無料',
    features: ["駅徒歩1分", "30分サーキット", "2024年オープン", "予約不要"],
    description: '2024年9月オープンです。小田急線・京王線の多摩センター駅から徒歩1分です。30分サーキット形式のマシンピラティスで、予約は不要です。男性も利用できます。',
    access: '小田急線・京王線 多摩センター駅 徒歩1分／多摩モノレール 多摩センター駅 徒歩3分',
    address: '東京都多摩市落合1-39-1 マグレブEAST 7F',
    popularPlan: { name: 'サーキットレッスン', description: '30分で完結のサーキット形式です。', price: '月4回 8,580円／月8回 10,780円／通い放題 12,980円（税込）' },
    options: ['施設利用料 2,200円', '運営管理費 月480円（4か月目以降）', '予約不要の30分サーキット'],
    userProfile: { ageRange: '20代〜50代が中心', purpose: ['姿勢改善', 'ボディメイク', '体幹強化', '健康維持'] },
    basicInfo: { hours: '平日 9:30〜21:30／土・祝 9:30〜19:30', closed: '日曜', facilities: ['リフォーマー', 'マット', '更衣室'] },
  },
  {
    name: 'Pilates studio NARERU',
    price: '要問合せ',
    trial: '体験レッスンあり',
    features: ["落ち着いた照明", "水素水無料", "スパエリア", "個別対応"],
    description: '落ち着いた照明のスタジオです。水素水を自由に飲め、レッスン後にスパエリアも利用可能です。丁寧な個別指導です。',
    access: '多摩センター駅徒歩1分',
    address: '東京都多摩市（多摩センター駅徒歩1分）',
    popularPlan: { name: 'ピラティスレッスン', description: 'スパ付きの贅沢なスタジオです。', price: '要問合せ（公式サイト参照）' },
    options: ['体験レッスンあり', '各種プラン', '詳細は公式サイト参照'],
    userProfile: { ageRange: '20代〜50代が中心', purpose: ['姿勢改善', 'ボディメイク', '体幹強化', '健康維持'] },
    basicInfo: { hours: '公式サイトでご確認ください', closed: '不定休', facilities: ['リフォーマー', 'マット', '更衣室'] },
  },
]

const faqs = [
  { question: '多摩センターで初心者におすすめは？', answer: 'zen placeは4段階レベル分けです。' },
  { question: '多摩センターの料金相場は？', answer: 'グループレッスンの月4回は、URBAN CLASSIC PILATESが8,580円、zen place pilatesがマット9,625円・リフォーマー15,400円です。個別指導は、zen place pilatesのプライベートが月4回33,880円です（税込・2026年12月29日 各公式サイトで確認）。' },
  { question: 'マシンピラティスが受けられるスタジオは？', answer: 'zen place、URBAN CLASSIC、NARERUがマシン対応です。' },
  { question: '男性が通えるスタジオは？', answer: 'zen placeとURBAN CLASSICは男性利用可能です。' },
  { question: '駅から近いスタジオは？', answer: 'URBAN CLASSICとNARERUは駅徒歩1分です。zen placeは東口徒歩2分です。' },
  { question: '体験レッスンの持ち物は？', answer: '動きやすい服装、飲み物、タオル、靴下です。' },
  { question: 'どのくらいの頻度で通えばいい？', answer: '初心者は週1〜2回が目安です。2〜3ヶ月継続が大切です。' },
  { question: 'スパ付きのスタジオは？', answer: 'NARERUはレッスン後にスパエリアが利用可能です。水素水も無料です。' },
  { question: 'ピラティスの効果は？', answer: '姿勢改善、体幹強化、ボディメイクなどです。2ヶ月を過ぎた頃から効果を実感される方が多くなっています。' },
]

export default function TamacenterPage() {
  return (
    <>
      <FAQSchema faqs={faqs} />
      <Navigation />
      <BreadcrumbSchema items={[
        { name: 'ホーム', url: 'https://biyori-pilates.com/' },
        { name: '地域別', url: 'https://biyori-pilates.com/area/' },
        { name: '多摩センター', url: 'https://biyori-pilates.com/area/tama-center/' },
      ]} />
      <main className="pt-20 bg-white">
        <section className="bg-gradient-to-br from-warm-50 to-warm-100 py-12 md:py-16"><div className="max-w-4xl mx-auto px-6 lg:px-8"><p className="text-warm-400 text-xs mb-2">更新日 @2026年12月29日</p><h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-warm-900 mb-4">ピラティス多摩センターおすすめ3選<br className="hidden md:block" />人気スタジオの料金プランの比較</h1></div></section>
        <section className="bg-white py-3 border-b border-warm-100"><div className="max-w-6xl mx-auto px-6 lg:px-8"><nav className="text-sm text-warm-400"><Link href="/" className="hover:text-warm-800 transition">ホーム</Link>{' > '}<Link href="/area/" className="hover:text-warm-800 transition">地域別</Link>{' > '}<span className="text-warm-600">多摩センター</span></nav></div></section>
        <section className="py-8 bg-white" id="quick-table"><div className="max-w-5xl mx-auto px-6 lg:px-8"><h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-4 text-center">多摩センターのピラティス早見表（料金・体験・場所）</h2><div className="bg-warm-50 border-l-4 border-warm-700 p-4 mb-5 text-sm text-warm-800 leading-relaxed space-y-2"><p className="font-bold">料金の答え（2026年12月29日に各公式ページで確認）</p><p><strong>月4回で最も安いのはURBAN CLASSIC PILATES 多摩センターの8,580円</strong>（税込）です。zen place pilatesはマットグループ月4回 9,625円、リフォーマーグループ月4回 15,400円です。</p><p>体験が無料なのはURBAN CLASSICです。個別指導はzen place pilatesのプライベートが月4回 33,880円です。</p></div>
        <div className="overflow-x-auto"><table className="w-full min-w-[640px] text-sm border-collapse"><thead><tr className="bg-warm-800 text-white"><th className="px-4 py-3 text-left">スタジオ</th><th className="px-4 py-3 text-left">体験</th><th className="px-4 py-3 text-left">月額・回数の料金</th><th className="px-4 py-3 text-left">形式</th><th className="px-4 py-3 text-left">場所</th></tr></thead><tbody>
          <tr className="border-b border-warm-200"><td className="px-4 py-3 font-medium">URBAN CLASSIC PILATES 多摩センター</td><td className="px-4 py-3">無料</td><td className="px-4 py-3">月4回 8,580円／月8回 10,780円／通い放題 12,980円<br />施設利用料 2,200円・運営管理費 月480円（4か月目以降）</td><td className="px-4 py-3">マシンの30分サーキット（予約不要・男性可）</td><td className="px-4 py-3">小田急線・京王線 多摩センター駅 徒歩1分<br />日曜休</td></tr>
          <tr className="border-b border-warm-200 bg-warm-50"><td className="px-4 py-3 font-medium">zen place pilates 多摩センター</td><td className="px-4 py-3">マット 500円・マシン 1,000円（2027年1月のキャンペーン価格）<br />通常はマット 2,200円〜・マシン 5,000円〜</td><td className="px-4 py-3">マット月4回 9,625円／フリー 14,960円<br />リフォーマー月4回 15,400円<br />プライベート月4回 33,880円<br />設備運営管理費 月550円</td><td className="px-4 py-3">マット・マシンのグループ、プライベート</td><td className="px-4 py-3">小田急線・京王線 多摩センター駅 東口 徒歩2分</td></tr>
          <tr className="border-b border-warm-200"><td className="px-4 py-3 font-medium">Pilates studio NARERU</td><td className="px-4 py-3">公式ページを確認できず</td><td className="px-4 py-3">公式ページを確認できず</td><td className="px-4 py-3">—</td><td className="px-4 py-3">掲載情報は多摩センター駅 徒歩1分</td></tr>
        </tbody></table></div>
        <p className="text-xs text-warm-500 mt-3 leading-relaxed">出典：<a href="https://urbanclassic.jp/pilates-studio/tamacenter/" target="_blank" rel="noopener noreferrer" className="underline">URBAN CLASSIC PILATES 多摩センター</a>／<a href="https://www.zenplace.co.jp/studios/pilates-tamacenter" target="_blank" rel="noopener noreferrer" className="underline">zen place pilates 多摩センター</a>／<a href="https://www.zenplace.co.jp/price" target="_blank" rel="noopener noreferrer" className="underline">zen place 料金</a>（いずれも2026年12月29日確認）。NARERUは公式ページが見つからなかったため、料金を載せていません。料金やキャンペーンは変わることがあるため、申し込む前に公式サイトでご確認ください。</p>
        </div></section>
        <TableOfContents areaName="多摩センター" studioNames={[...studios].sort((a,b)=>(((b as any).officialUrl||'').includes('felmat')?1:0)-(((a as any).officialUrl||'').includes('felmat')?1:0)).map((s) => s.name)} />
        <section className="py-12 bg-white"><div className="max-w-4xl mx-auto px-6 lg:px-8"><p className="text-warm-600 leading-relaxed mb-8">本ページでは、多摩センターエリアでおすすめのピラティススタジオ3選をまとめました。</p><div className="bg-warm-50 border-l-4 border-warm-400 p-6 mb-8"><h2 className="text-lg font-bold text-warm-900 mb-4">このような方におすすめです</h2><ul className="space-y-2 text-warm-700"><li className="flex items-start"><span className="text-warm-400 mr-2">✓</span><span>多摩センターでピラティススタジオを探している</span></li><li className="flex items-start"><span className="text-warm-400 mr-2">✓</span><span>マシンピラティスを体験してみたい</span></li><li className="flex items-start"><span className="text-warm-400 mr-2">✓</span><span>料金を抑えられるスタジオを知りたい</span></li><li className="flex items-start"><span className="text-warm-400 mr-2">✓</span><span>駅近で通いやすいスタジオがいい</span></li><li className="flex items-start"><span className="text-warm-400 mr-2">✓</span><span>料金プランを比較したい</span></li></ul></div><p className="text-warm-600 leading-relaxed">以下では、各スタジオの料金・体験レッスン・特徴をご紹介します。</p></div></section>
        <PriceComparisonTable studios={studios} areaName="多摩センター" />
        <AreaMarketComparison studios={studios} areaName="多摩センター" />
        <section className="py-16 bg-warm-50" id="studios"><div className="max-w-6xl mx-auto px-6 lg:px-8"><h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">多摩センターのおすすめピラティススタジオ3選</h2><div className="space-y-8">{[...studios].sort((a,b)=>(((b as any).officialUrl||'').includes('felmat')?1:0)-(((a as any).officialUrl||'').includes('felmat')?1:0)).map((studio, index) => (<StudioCard key={index} studio={studio} index={index} />))}</div></div></section>
        <section className="py-16 bg-white" id="price-market"><div className="max-w-4xl mx-auto px-6 lg:px-8"><h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">多摩センターのピラティス料金相場</h2><div className="overflow-x-auto"><table className="w-full text-sm border-collapse"><thead><tr className="bg-warm-800 text-white"><th className="px-4 py-3 text-left">種別</th><th className="px-4 py-3 text-left">料金相場</th></tr></thead><tbody><tr className="border-b border-warm-200"><td className="px-4 py-3 font-medium">グループレッスン（月4回）</td><td className="px-4 py-3">8,580円〜15,400円</td></tr><tr className="border-b border-warm-200 bg-warm-50"><td className="px-4 py-3 font-medium">パーソナルレッスン</td><td className="px-4 py-3">月4回 33,880円（zen place）</td></tr><tr className="border-b border-warm-200"><td className="px-4 py-3 font-medium">体験レッスン</td><td className="px-4 py-3">無料〜（有料の店もあり）</td></tr></tbody></table></div><p className="text-warm-600 mt-4 text-sm leading-relaxed">多摩センターは京王線・小田急線・多摩モノレールが交差する交通の要衝です。駅徒歩1〜2分にスタジオが集中し、通いやすさ抜群です。</p></div></section>
        <section className="py-16 bg-warm-50" id="cautions"><div className="max-w-4xl mx-auto px-6 lg:px-8"><h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">多摩センターでスタジオを選ぶ際の注意点</h2><div className="space-y-6"><div className="bg-white rounded-lg p-6 border border-warm-200"><h3 className="text-lg font-bold text-warm-900 mb-3">3路線が交差する便利な駅</h3><p className="text-warm-600 leading-relaxed">京王線・小田急線・多摩モノレールが使えます。複数路線からのアクセスをご確認ください。</p></div><div className="bg-white rounded-lg p-6 border border-warm-200"><h3 className="text-lg font-bold text-warm-900 mb-3">駅周辺にスタジオ集中</h3><p className="text-warm-600 leading-relaxed">スタジオは駅徒歩1〜2分に集中しています。体験をハシゴしやすい環境です。</p></div><div className="bg-white rounded-lg p-6 border border-warm-200"><h3 className="text-lg font-bold text-warm-900 mb-3">ココリアやクロスガーデン近く</h3><p className="text-warm-600 leading-relaxed">レッスン前後にショッピングも楽しめる便利な立地です。</p></div><div className="bg-white rounded-lg p-6 border border-warm-200"><h3 className="text-lg font-bold text-warm-900 mb-3">入会キャンペーンの条件確認</h3><p className="text-warm-600 leading-relaxed">キャンペーン利用時の最低契約期間を事前にご確認ください。</p></div></div></div></section>
        <section className="py-16 bg-white" id="trial-guide"><div className="max-w-4xl mx-auto px-6 lg:px-8"><h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">体験レッスン当日の持ち物・服装ガイド</h2><div className="bg-warm-50 rounded-lg p-8 border border-warm-200"><div className="grid grid-cols-1 md:grid-cols-2 gap-8"><div><h3 className="text-lg font-bold text-warm-900 mb-4">必須の持ち物</h3><ul className="space-y-3 text-warm-600"><li className="flex items-start"><span className="text-warm-400 mr-2 mt-0.5">&#9679;</span><span><strong>動きやすいウェア</strong>：Tシャツ＋レギンスが定番です。</span></li><li className="flex items-start"><span className="text-warm-400 mr-2 mt-0.5">&#9679;</span><span><strong>飲み物（水500ml程度）</strong>：水分補給用です。</span></li><li className="flex items-start"><span className="text-warm-400 mr-2 mt-0.5">&#9679;</span><span><strong>フェイスタオル</strong>：汗拭き用です。</span></li><li className="flex items-start"><span className="text-warm-400 mr-2 mt-0.5">&#9679;</span><span><strong>靴下（滑り止め付き推奨）</strong>：グリップソックスが適しています。</span></li></ul></div><div><h3 className="text-lg font-bold text-warm-900 mb-4">服装のポイント</h3><ul className="space-y-3 text-warm-600"><li className="flex items-start"><span className="text-warm-400 mr-2 mt-0.5">&#9679;</span><span><strong>伸縮性のある素材</strong>をお選びください。</span></li><li className="flex items-start"><span className="text-warm-400 mr-2 mt-0.5">&#9679;</span><span><strong>体のラインが見える服</strong>でフォームを確認しやすくなります。</span></li><li className="flex items-start"><span className="text-warm-400 mr-2 mt-0.5">&#9679;</span><span><strong>ウェアレンタル</strong>対応のスタジオもあります。事前にご確認ください。</span></li><li className="flex items-start"><span className="text-warm-400 mr-2 mt-0.5">&#9679;</span><span><strong>アクセサリー類は外して</strong>おくことをおすすめします。</span></li></ul></div></div><div className="mt-6 p-4 bg-white rounded border border-warm-200"><p className="text-sm text-warm-600"><strong>多摩センターエリアの豆知識：</strong>多摩センターは3路線が交差するターミナル駅です。レッスン後はココリアやクロスガーデンでショッピングも楽しめます。</p></div></div></div></section>
        <section className="py-16 bg-white" id="kodawari"><div className="max-w-6xl mx-auto px-6 lg:px-8"><h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">目的別おすすめスタジオ</h2><div className="grid grid-cols-1 md:grid-cols-3 gap-8"><div className="border border-warm-200 rounded-lg p-6 hover:shadow-lg transition"><h3 className="text-xl font-bold text-warm-900 mb-4">料金重視</h3><p className="text-warm-600 text-sm mb-4">おすすめスタジオ</p><ul className="space-y-2 text-sm"><li>• URBAN CLASSIC（月4回 8,580円・税込）</li></ul></div><div className="border border-warm-200 rounded-lg p-6 hover:shadow-lg transition"><h3 className="text-xl font-bold text-warm-900 mb-4">駅チカ</h3><p className="text-warm-600 text-sm mb-4">おすすめスタジオ</p><ul className="space-y-2 text-sm"><li className="text-warm-700">• URBAN CLASSIC（駅徒歩1分）</li><li className="text-warm-700">• NARERU（駅徒歩1分・スパ付き）</li></ul></div><div className="border border-warm-200 rounded-lg p-6 hover:shadow-lg transition"><h3 className="text-xl font-bold text-warm-900 mb-4">本格派</h3><p className="text-warm-600 text-sm mb-4">おすすめスタジオ</p><ul className="space-y-2 text-sm"><li className="text-warm-700">• zen place（全国150店舗・マシン&マット）</li></ul></div></div></div></section>
        <section className="py-16 bg-warm-50" id="frequency"><div className="max-w-4xl mx-auto px-6 lg:px-8"><h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">おすすめの期間・頻度</h2><div className="bg-white rounded-lg p-8 border border-warm-200"><h3 className="text-xl font-bold text-warm-900 mb-4">ピラティス初心者の方</h3><p className="text-warm-600 leading-relaxed mb-6">週1〜2回から始めることをおすすめします。最低2〜3ヶ月継続で効果を実感できます。</p><h3 className="text-xl font-bold text-warm-900 mb-4">ボディメイクが目的の方</h3><p className="text-warm-600 leading-relaxed mb-6">週2〜3回が目安です。3〜6ヶ月で目に見える変化が期待できます。</p><h3 className="text-xl font-bold text-warm-900 mb-4">体型維持・健康管理</h3><p className="text-warm-600 leading-relaxed">週1回のペースで無理なく継続することをおすすめします。</p></div></div></section>
        <section className="py-16 bg-white" id="price-guide"><div className="max-w-6xl mx-auto px-6 lg:px-8"><h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">予算別の料金相場</h2><div className="grid grid-cols-1 md:grid-cols-3 gap-6"><div className="border-2 border-warm-300 rounded-lg p-6 text-center"><h3 className="text-lg font-bold text-warm-900 mb-2">グループ</h3><p className="text-3xl font-bold text-warm-800 mb-4">月4回</p><p className="text-sm text-warm-600 mb-4">8,580円〜</p></div><div className="border-2 border-warm-500 rounded-lg p-6 text-center bg-warm-50"><div className="inline-block bg-warm-800 text-white text-xs px-3 py-1 rounded-full mb-2">人気</div><h3 className="text-lg font-bold text-warm-900 mb-2">パーソナル</h3><p className="text-3xl font-bold text-warm-800 mb-4">個別指導</p><p className="text-sm text-warm-600 mb-4">月4回 33,880円</p></div><div className="border-2 border-warm-300 rounded-lg p-6 text-center"><h3 className="text-lg font-bold text-warm-900 mb-2">体験</h3><p className="text-3xl font-bold text-warm-800 mb-4">まずはここから</p><p className="text-sm text-warm-600 mb-4">無料〜</p></div></div></div></section>
        <section className="py-16 bg-warm-50" id="how-to-choose"><div className="max-w-4xl mx-auto px-6 lg:px-8"><h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">失敗しないスタジオの選び方</h2><div className="space-y-8"><div className="bg-white rounded-lg p-6 border border-warm-200"><div className="flex items-center mb-4"><span className="bg-warm-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">1</span><h3 className="text-xl font-bold text-warm-900">目的を明確にする</h3></div><p className="text-warm-600 leading-relaxed">ダイエット、姿勢改善、体幹強化など目的によって最適なスタジオは変わります。</p></div><div className="bg-white rounded-lg p-6 border border-warm-200"><div className="flex items-center mb-4"><span className="bg-warm-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">2</span><h3 className="text-xl font-bold text-warm-900">予算を決める</h3></div><p className="text-warm-600 leading-relaxed">URBAN CLASSICは月4回8,580円、zen placeは月4回9,625円〜です（税込）。</p></div><div className="bg-white rounded-lg p-6 border border-warm-200"><div className="flex items-center mb-4"><span className="bg-warm-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">3</span><h3 className="text-xl font-bold text-warm-900">体験レッスンに行く</h3></div><p className="text-warm-600 leading-relaxed">zen placeのマットグループは500円（2027年1月のキャンペーン価格）で体験できます。各スタジオも体験を実施中です。</p></div><div className="bg-white rounded-lg p-6 border border-warm-200"><div className="flex items-center mb-4"><span className="bg-warm-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">4</span><h3 className="text-xl font-bold text-warm-900">通いやすさを確認する</h3></div><p className="text-warm-600 leading-relaxed">多摩センター駅徒歩1〜2分にスタジオ集中しています。3路線利用可能です。</p></div></div></div></section>
        <section className="py-16 bg-white" id="faq"><div className="max-w-4xl mx-auto px-6 lg:px-8"><h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">よくある質問</h2><div className="space-y-6">{faqs.map((faq, index) => (<div key={index} className="border border-warm-200 rounded-lg overflow-hidden"><details className="group"><summary className="flex items-center justify-between p-6 cursor-pointer hover:bg-warm-50 transition"><h3 className="font-bold text-warm-900 pr-4">【質問{index + 1}】{faq.question}</h3><svg className="w-5 h-5 text-warm-400 group-open:rotate-180 transition-transform flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"/></svg></summary><div className="px-6 pb-6 text-warm-600 leading-relaxed">{faq.answer}</div></details></div>))}</div></div></section>
        <section className="py-16 bg-warm-50" id="summary"><div className="max-w-4xl mx-auto px-6 lg:px-8"><h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-6 text-center">まとめ</h2><p className="text-warm-600 leading-relaxed mb-6">本ページでは、多摩センターエリアのおすすめピラティススタジオについてご紹介しました。</p><p className="text-warm-600 leading-relaxed mb-6">本ページでは、多摩センターにあるピラティススタジオから選んだスタジオを掲載しています。スタジオ選びの際の候補としてご活用ください。</p><p className="text-warm-600 leading-relaxed mb-6">本ページの情報を、スタジオ選びにお役立てください。</p><p className="text-warm-700 font-medium text-center">本ページが、ピラティススタジオ選びの参考になれば幸いです。</p></div></section>
        <section className="py-16 bg-warm-800 text-white" id="contact"><div className="max-w-4xl mx-auto px-6 lg:px-8 text-center"><h2 className="text-2xl md:text-3xl font-bold mb-4">体験レッスンのご予約</h2><p className="text-warm-200 mb-8 leading-relaxed">初回限定の体験レッスン無料〜です。<br />まずは体験レッスンへの参加をおすすめします。</p><Link href="/#studios" className="inline-block bg-white text-warm-800 px-10 py-4 text-sm font-bold uppercase tracking-wider hover:bg-warm-100 transition-all rounded">おすすめスタジオ一覧に戻る</Link></div></section>
      </main>
      {/* AIスタジオ相談（遅延ロード・エリア自動セット） */}
      <ConsultantSection areaKey="tama-center" areaName="多摩センター" />

      <RelatedAreas currentSlug="tama-center" />
      <SiteFooter />
      <Script src="https://unpkg.com/lucide@latest" strategy="lazyOnload" />
    </>
  )
}

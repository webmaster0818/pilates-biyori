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
  alternates: { canonical: 'https://biyori-pilates.com/area/nagano/' },
  title: 'ピラティス長野おすすめ3選人気スタジオの料金プランの比較',
  description: '長野エリアのおすすめピラティススタジオ3選を比較しています。マシンピラティス、体験レッスン、料金相場、選び方まで詳しくご案内します。JR「長野駅」/ しなの鉄道「長野駅」周辺の初心者でも安心して通えるスタジオが見つかります。',
  keywords: 'ピラティス,長野,長野県,スタジオ,おすすめ,マシンピラティス,体験レッスン,料金,比較',
}

const studios = [
  {
    name: 'ピラティスK MEGAドン・キホーテ長野店', image: '/images/studios/pilates-k.webp', rating: 4.6, reviewCount: 55,
    officialUrl: 'https://t.afi-b.com/visit.php?a=O11543l-G384824n&p=E9887623',
    price: '月4回 11,220円〜', trial: '体験レッスン 無料', features: ['女性専用','MEGAドンキ1F','マシン専門','体験無料'],
    description: '女性専用マシンピラティス専門スタジオです。MEGAドン・キホーテ長野店1Fに位置し駐車場完備しています。音楽に合わせた楽しいレッスン',
    access: 'バス停「高田」徒歩2分・駐車場あり', address: '長野県長野市高田1758番地 MEGAドン・キホーテ長野店 1階',
    popularPlan: { name: '人気プラン', description: '女性専用マシンピラティス専門スタジオです。MEGAドン・キホーテ長野店1F', price: '月4回 11,220円〜' },
    options: ['月8回 15,070円／プレミアム 17,820円（税込）', '施設維持費 月825円', '入会時の初期費用 13,530円'],
    userProfile: { ageRange: '20代〜50代が中心', purpose: ['姿勢改善', 'ボディメイク', 'ダイエット', '健康維持'] },
    basicInfo: { hours: '公式サイトでご確認ください', closed: '月曜日', facilities: ['リフォーマー', 'マット', '更衣室', 'ロッカー'] },
  },
  {
    name: 'K Plus Pilates', rating: 4.7, reviewCount: 20,
    price: 'グループ 月4回 9,980円 / パーソナル 4回券 32,000円（税込）', trial: 'グループ体験 2,000円／パーソナル体験 4,000円（税込）', features: ['長野駅徒歩5分','完全個室のパーソナル','マット・マシン','少人数制グループ'],
    description: '長野駅から徒歩5分のスタジオです。完全個室のパーソナル（マット・マシン）と、少人数制のマットのグループレッスンがあります。男性はペアレッスンのみ受講できます。',
    access: 'JR「長野駅」徒歩5分', address: '長野県長野市南千歳1丁目6-1 梅豊ビル北棟3F',
    popularPlan: { name: 'グループ会員 月4回', description: 'マットのグループレッスンを月4回受けられる月額会員です。', price: '月4回 9,980円（税込）' },
    options: ['グループ会員 月6回 14,500円', 'パーソナル 1回 11,000円／8回券 60,000円', 'グループ 1回 3,500円／4回券 12,000円', 'ペアレッスン 1回 10,000円／4回券 32,000円'],
    userProfile: { ageRange: '20代〜50代が中心', purpose: ['姿勢改善', 'ボディメイク', 'ダイエット', '健康維持'] },
    basicInfo: { hours: '公式サイトでご確認ください', closed: '不定休', facilities: ['リフォーマー', 'マット', '更衣室', 'ロッカー'] },
  },
  {
    name: 'luluto（ルルト）長野店', officialUrl: 'https://t.felmat.net/fmcl?ak=L12015F.1.E165311J.U1357808', image: '/images/studios/luluto.webp', rating: 4.8, reviewCount: 18,
    price: '月3回 29,700円〜', trial: '新規の受付を停止中（公式の店舗ページ・2026年12月30日確認）', features: ['完全マンツーマン','理学療法士監修','長野駅車10分','カスタマイズ'],
    description: '長野市高田に位置する完全マンツーマンマシンピラティスです。長野駅から車で10分です。理学療法士が考案した医学的アプローチ',
    access: '長野駅から車で約10分・駐車場3台（公式の店舗一覧）',
    address: '長野県長野市高田五分一427−5 ヤナビル2F西',
    popularPlan: { name: '月4回プラン', description: '理学療法士監修のマンツーマンレッスンです（公式の店舗ページの「おすすめ」）。', price: '月4回 38,400円（税込・1回9,600円）' },
    options: ['月3回 29,700円／月4回 38,400円／月6回 55,800円／月8回 72,000円（税込・公式の店舗ページ）', '入会金 22,000円（体験当日入会で無料）'],
    userProfile: { ageRange: '20代〜50代が中心', purpose: ['姿勢改善', 'ボディメイク', 'ダイエット', '健康維持'] },
    basicInfo: { hours: '9:00〜21:00（公式の店舗ページ・店舗により異なる場合あり）', closed: '不定休', facilities: ['リフォーマー', 'マット', '更衣室', 'ロッカー'] },
  },
]

const faqs = [
  { question: 'ピラティス初心者でも大丈夫ですか？', answer: '問題ありません。長野エリアのスタジオはほとんどが初心者歓迎です。体験レッスンから気軽に始められます。' },
  { question: 'マットピラティスとマシンピラティスの違いは？', answer: 'マットは自重エクササイズ、マシンはリフォーマー等の専用マシンを使用しています。マシンは負荷を調整しやすく、初心者におすすめです。' },
  { question: '長野のピラティスの料金相場は？', answer: 'グループの月4回は、K Plus Pilates（マット）が9,980円、ピラティスK 長野店（マシン）が11,220円です。マンツーマンは、K Plus Pilates が4回券 32,000円、ルルト長野店が月4回 38,400円です（2026年12月30日に公式で確認）。' },
  { question: 'どのくらいの頻度で通えばいいですか？', answer: '初心者は週1〜2回がおすすめです。慣れてきたら週2〜3回が目安です。大切なのは継続することです。' },
  { question: 'ピラティスで痩せますか？', answer: 'インナーマッスルを鍛えることで基礎代謝が上がり、太りにくい体質づくりにつながります。2〜3ヶ月の継続が大切です。' },
  { question: '体験レッスンは何を持っていけばいいですか？', answer: '動きやすい服装と飲み物があれば問題ありません。靴下（滑り止め付き推奨）も用意しておくと安心です。' },
  { question: 'ピラティスとヨガの違いは何ですか？', answer: 'ピラティスは体幹強化・姿勢改善に特化しています。ヨガは柔軟性とリラックス重視です。目的に合わせてお選びください。' },
  { question: '男性でも通えるスタジオはありますか？', answer: 'K Plus Pilates は、男性はペアレッスンのみ受講できると案内しています。ピラティスK 長野店は女性専用です。' },
  { question: '無料で体験できるスタジオは？', answer: 'ピラティスK 長野店の体験が0円です。K Plus Pilates はグループ体験が2,000円、パーソナル体験が4,000円です。ルルト長野店は新規の受付を停止しています（2026年12月30日に公式で確認）。' },
  { question: 'ピラティスはどのくらいで効果が出ますか？', answer: '2ヶ月を過ぎた頃から効果を実感される方が多くなっています。最低2ヶ月は継続することをおすすめします。' },
]

export default function NaganoPage() {
  return (
    <>
      <FAQSchema faqs={faqs} />
      <Navigation />
      <BreadcrumbSchema items={[
        { name: 'ホーム', url: 'https://biyori-pilates.com/' },
        { name: '地域別', url: 'https://biyori-pilates.com/area/' },
        { name: '長野', url: 'https://biyori-pilates.com/area/nagano/' },
      ]} />
      <main className="pt-20 bg-white">
        <section className="bg-gradient-to-br from-warm-50 to-warm-100 py-12 md:py-16"><div className="max-w-4xl mx-auto px-6 lg:px-8"><p className="text-warm-400 text-xs mb-2">更新日 @2027年01月01日</p><h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-warm-900 mb-4">ピラティス長野おすすめ3選<br className="hidden md:block" />人気スタジオの料金プランの比較</h1></div></section>
        <section className="bg-white py-3 border-b border-warm-100"><div className="max-w-6xl mx-auto px-6 lg:px-8"><nav className="text-sm text-warm-400"><Link href="/" className="hover:text-warm-800 transition">ホーム</Link>{' > '}<Link href="/area/" className="hover:text-warm-800 transition">地域別</Link>{' > '}<span className="text-warm-600">長野</span></nav></div></section>
        <section className="py-8 bg-white" id="quick-table"><div className="max-w-5xl mx-auto px-6 lg:px-8"><h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-4 text-center">長野のピラティス早見表（料金・体験・場所）</h2><div className="bg-warm-50 border-l-4 border-warm-700 p-4 mb-5 text-sm text-warm-800 leading-relaxed space-y-2"><p className="font-bold">料金の答え（2026年12月30日に各公式ページで確認）</p><p><strong>マシンのグループに月4回通うなら、ピラティスK 長野店が11,220円</strong>（税込・ほかに施設維持費 月825円）で、体験は0円です。マットのグループなら、長野駅から徒歩5分の K Plus Pilates が月4回 9,980円です。</p><p>マンツーマンは、K Plus Pilates が4回券 32,000円（1回あたり8,000円）です。ルルト長野店は、定員に達したため新規の受付を停止しています。</p></div>
        <div className="overflow-x-auto"><table className="w-full min-w-[640px] text-sm border-collapse"><thead><tr className="bg-warm-800 text-white"><th className="px-4 py-3 text-left">スタジオ</th><th className="px-4 py-3 text-left">体験</th><th className="px-4 py-3 text-left">月額・回数の料金</th><th className="px-4 py-3 text-left">形式</th><th className="px-4 py-3 text-left">場所</th></tr></thead><tbody>
          <tr className="border-b border-warm-200"><td className="px-4 py-3 font-medium">ピラティスK 長野店</td><td className="px-4 py-3">0円</td><td className="px-4 py-3">月4回 11,220円／月8回 15,070円／プレミアム（毎日2回まで）17,820円<br />施設維持費 月825円・入会時の初期費用 13,530円</td><td className="px-4 py-3">マシンのグループ（女性専用）</td><td className="px-4 py-3">バス停「高田」徒歩2分（MEGAドン・キホーテ長野店 1階）<br />駐車場あり・月曜休</td></tr>
          <tr className="border-b border-warm-200 bg-warm-50"><td className="px-4 py-3 font-medium">K Plus Pilates</td><td className="px-4 py-3">パーソナル 4,000円／グループ 2,000円</td><td className="px-4 py-3">パーソナル 1回 11,000円・4回券 32,000円・8回券 60,000円<br />グループ会員 月4回 9,980円／月6回 14,500円</td><td className="px-4 py-3">マット・マシンの個別指導とマットのグループ（男性はペアレッスンのみ）</td><td className="px-4 py-3">長野駅 徒歩5分</td></tr>
          <tr className="border-b border-warm-200"><td className="px-4 py-3 font-medium">ルルト長野店</td><td className="px-4 py-3">新規の受付を停止中</td><td className="px-4 py-3">月3回 29,700円／月4回 38,400円／月6回 55,800円／月8回 72,000円<br />入会金 22,000円（体験日の入会で無料）</td><td className="px-4 py-3">マシンの個別指導</td><td className="px-4 py-3">長野駅から車で10分<br />9:00〜21:00</td></tr>
        </tbody></table></div>
        <p className="text-xs text-warm-500 mt-3 leading-relaxed">出典：<a href="https://pilates-k.jp/studio/nagano-ken/nagano" target="_blank" rel="noopener noreferrer" className="underline">ピラティスK 長野店</a>／<a href="https://k-plus-pilates.com/price/" target="_blank" rel="noopener noreferrer" className="underline">K Plus Pilates 料金</a>／<a href="https://k-plus-pilates.com/faq/" target="_blank" rel="noopener noreferrer" className="underline">K Plus Pilates よくある質問</a>／<a href="https://luluto.kabushikigaisya-rigakubody.co.jp/tenpo/pilates_nagano/" target="_blank" rel="noopener noreferrer" className="underline">ルルト長野店</a>（いずれも2026年12月30日確認）。ピラティスKとK Plus Pilatesの料金は税込です。料金やキャンペーンは変わることがあるため、申し込む前に公式サイトでご確認ください。</p>
        </div></section>
        <TableOfContents areaName="長野" studioNames={[...studios].sort((a,b)=>(((b as any).officialUrl||'').includes('felmat')?1:0)-(((a as any).officialUrl||'').includes('felmat')?1:0)).map((s) => s.name)} />
        <section className="py-12 bg-white"><div className="max-w-4xl mx-auto px-6 lg:px-8"><p className="text-warm-600 leading-relaxed mb-8">本ページでは、長野エリアでおすすめのピラティススタジオ3選をまとめました。</p><div className="bg-warm-50 border-l-4 border-warm-400 p-6 mb-8"><h2 className="text-lg font-bold text-warm-900 mb-4">このような方におすすめです</h2><ul className="space-y-2 text-warm-700"><li className="flex items-start"><span className="text-warm-400 mr-2">✓</span><span>長野でピラティススタジオを探している</span></li><li className="flex items-start"><span className="text-warm-400 mr-2">✓</span><span>マシンピラティスを体験してみたい</span></li><li className="flex items-start"><span className="text-warm-400 mr-2">✓</span><span>無料体験や格安体験のスタジオを知りたい</span></li><li className="flex items-start"><span className="text-warm-400 mr-2">✓</span><span>JR「長野駅」/ しなの鉄道「長野駅」から通いやすいスタジオがいい</span></li><li className="flex items-start"><span className="text-warm-400 mr-2">✓</span><span>料金プランを比較したい</span></li></ul></div><p className="text-warm-600 leading-relaxed">以下では、各スタジオの料金・体験レッスン・特徴をご紹介します。</p></div></section>
        <PriceComparisonTable studios={studios} areaName="長野" />
        <section className="py-16 bg-warm-50" id="studios"><div className="max-w-6xl mx-auto px-6 lg:px-8"><h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">長野のおすすめピラティススタジオ3選</h2><div className="space-y-8">{[...studios].sort((a,b)=>(((b as any).officialUrl||'').includes('felmat')?1:0)-(((a as any).officialUrl||'').includes('felmat')?1:0)).map((studio, index) => (<StudioCard key={index} studio={studio} index={index} />))}</div></div></section>
        <section className="py-16 bg-white" id="kodawari"><div className="max-w-6xl mx-auto px-6 lg:px-8"><h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">目的別おすすめスタジオ</h2><div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="border border-warm-200 rounded-lg p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-warm-900 mb-4">料金重視</h3>
                <p className="text-warm-600 text-sm mb-4">料金重視で選ぶ方におすすめです。</p>
                <ul className="space-y-2 text-sm"><li className="text-warm-700">• K Plus Pilates（グループ 月4回 9,980円）</li><li className="text-warm-700">• ピラティスK（月4回 11,220円〜・体験無料）</li></ul>
              </div>
              <div className="border border-warm-200 rounded-lg p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-warm-900 mb-4">パーソナル</h3>
                <p className="text-warm-600 text-sm mb-4">パーソナルで選ぶ方におすすめです。</p>
                <ul className="space-y-2 text-sm"><li className="text-warm-700">• K Plus Pilates（長野駅徒歩5分）</li><li className="text-warm-700">• luluto（理学療法士監修・新規の受付は停止中）</li></ul>
              </div>
              <div className="border border-warm-200 rounded-lg p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-warm-900 mb-4">大手ブランド</h3>
                <p className="text-warm-600 text-sm mb-4">大手ブランドで選ぶ方におすすめです。</p>
                <ul className="space-y-2 text-sm"><li className="text-warm-700">• ピラティスK（女性専用）</li></ul>
              </div>
            </div></div></section>
        <section className="py-16 bg-warm-50" id="price-market"><div className="max-w-4xl mx-auto px-6 lg:px-8"><h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">長野のピラティス料金相場</h2><div className="overflow-x-auto"><table className="w-full text-sm border-collapse"><thead><tr className="bg-warm-800 text-white"><th className="px-4 py-3 text-left">種別</th><th className="px-4 py-3 text-left">料金相場</th></tr></thead><tbody><tr className="border-b border-warm-200"><td className="px-4 py-3 font-medium">グループレッスン（月4回）</td><td className="px-4 py-3">9,980円〜11,220円</td></tr><tr className="border-b border-warm-200 bg-warm-50"><td className="px-4 py-3 font-medium">パーソナルレッスン</td><td className="px-4 py-3">1回あたり 7,500円〜11,000円</td></tr><tr className="border-b border-warm-200"><td className="px-4 py-3 font-medium">体験レッスン</td><td className="px-4 py-3">無料〜4,000円</td></tr></tbody></table></div><p className="text-warm-600 mt-4 text-sm leading-relaxed">長野は善光寺で知られる県都です。2025年にピラティスK・K Plus Pilates・lulutoが相次いでオープンし、スタジオの選択肢が一気に広がりました。車社会のため駐車場完備のスタジオが人気です。</p></div></section>
        <section className="py-16 bg-white" id="cautions"><div className="max-w-4xl mx-auto px-6 lg:px-8"><h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">長野でスタジオを選ぶ際の注意点</h2><div className="space-y-6">
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">車移動が主流のエリア</h3>
                <p className="text-warm-600 leading-relaxed">長野は車社会です。ピラティスKのMEGAドンキは駐車場完備で車通いに最適です。K Plus Pilatesは長野駅徒歩5分で電車通いにも対応しています。</p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">2025年新規オープンのスタジオが多い</h3>
                <p className="text-warm-600 leading-relaxed">ピラティスK・K Plus Pilates・lulutoは2025年に長野にオープンしています。最新の設備と環境でレッスンを受けられます。</p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">冬場は積雪に注意</h3>
                <p className="text-warm-600 leading-relaxed">長野は冬場に積雪があります。冬の通いやすさも考慮してスタジオをお選びください。駅近や駐車場完備のスタジオが安心です。</p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">松本エリアにもスタジオあり</h3>
                <p className="text-warm-600 leading-relaxed">長野県内では松本にもピラティススタジオがあります。お住まいの地域に合わせてお選びください。</p>
              </div>
            </div></div></section>
        <section className="py-16 bg-warm-50" id="trial-guide"><div className="max-w-4xl mx-auto px-6 lg:px-8"><h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">体験レッスン当日の持ち物・服装ガイド</h2><div className="bg-warm-50 rounded-lg p-8 border border-warm-200"><div className="grid grid-cols-1 md:grid-cols-2 gap-8"><div><h3 className="text-lg font-bold text-warm-900 mb-4">必須の持ち物</h3><ul className="space-y-3 text-warm-600"><li className="flex items-start"><span className="text-warm-400 mr-2 mt-0.5">&#9679;</span><span><strong>動きやすいウェア</strong>：Tシャツ＋レギンスが定番です。</span></li><li className="flex items-start"><span className="text-warm-400 mr-2 mt-0.5">&#9679;</span><span><strong>飲み物（水500ml程度）</strong>：水分補給に必要です。</span></li><li className="flex items-start"><span className="text-warm-400 mr-2 mt-0.5">&#9679;</span><span><strong>フェイスタオル</strong>：汗拭き用です。</span></li><li className="flex items-start"><span className="text-warm-400 mr-2 mt-0.5">&#9679;</span><span><strong>靴下（滑り止め付き推奨）</strong>：マシンピラティスでは、着用が必須のスタジオが多くあります。</span></li></ul></div><div><h3 className="text-lg font-bold text-warm-900 mb-4">服装のポイント</h3><ul className="space-y-3 text-warm-600"><li className="flex items-start"><span className="text-warm-400 mr-2 mt-0.5">&#9679;</span><span><strong>伸縮性のある素材</strong>をお選びください。</span></li><li className="flex items-start"><span className="text-warm-400 mr-2 mt-0.5">&#9679;</span><span><strong>体のラインが見える服</strong>がフォーム確認に効果的です。</span></li><li className="flex items-start"><span className="text-warm-400 mr-2 mt-0.5">&#9679;</span><span><strong>ウェアレンタル</strong>があるスタジオもあります。</span></li><li className="flex items-start"><span className="text-warm-400 mr-2 mt-0.5">&#9679;</span><span><strong>アクセサリー類は外して</strong>おくことをおすすめします。</span></li></ul></div></div><div className="mt-6 p-4 bg-white rounded border border-warm-200"><p className="text-sm text-warm-600"><strong>長野エリアの豆知識：</strong>長野は善光寺の門前町として栄える県都です。2025年に新スタジオが続々オープンし、ピラティスの選択肢が充実してきました。冬はウィンタースポーツのコンディショニングとしてピラティスを始める方も多いエリアです。</p></div></div></div></section>
        <section className="py-16 bg-white" id="how-to-choose"><div className="max-w-4xl mx-auto px-6 lg:px-8"><h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">失敗しないスタジオの選び方</h2><div className="space-y-8"><div className="bg-white rounded-lg p-6 border border-warm-200"><div className="flex items-center mb-4"><span className="bg-warm-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">1</span><h3 className="text-xl font-bold text-warm-900">目的を明確にする</h3></div><p className="text-warm-600 leading-relaxed">ダイエット、姿勢改善、体幹強化など目的によって最適なスタジオは変わります。</p></div><div className="bg-white rounded-lg p-6 border border-warm-200"><div className="flex items-center mb-4"><span className="bg-warm-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">2</span><h3 className="text-xl font-bold text-warm-900">予算を決める</h3></div><p className="text-warm-600 leading-relaxed">長野の掲載店のグループ月4回は9,980円〜11,220円です。入会金やキャンペーンもご確認ください。</p></div><div className="bg-white rounded-lg p-6 border border-warm-200"><div className="flex items-center mb-4"><span className="bg-warm-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">3</span><h3 className="text-xl font-bold text-warm-900">体験レッスンに行く</h3></div><p className="text-warm-600 leading-relaxed">複数のスタジオで体験レッスンを受けて比較することをおすすめします。</p></div><div className="bg-white rounded-lg p-6 border border-warm-200"><div className="flex items-center mb-4"><span className="bg-warm-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">4</span><h3 className="text-xl font-bold text-warm-900">通いやすさを確認する</h3></div><p className="text-warm-600 leading-relaxed">自宅や職場からの距離、駅からの徒歩時間をご確認ください。継続するには通いやすさが最も重要です。</p></div></div></div></section>
        <section className="py-16 bg-warm-50" id="faq"><div className="max-w-4xl mx-auto px-6 lg:px-8"><h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">よくある質問</h2><div className="space-y-6">{faqs.map((faq, index) => (<div key={index} className="border border-warm-200 rounded-lg overflow-hidden"><details className="group"><summary className="flex items-center justify-between p-6 cursor-pointer hover:bg-warm-50 transition"><h3 className="font-bold text-warm-900 pr-4">【質問{index + 1}】{faq.question}</h3><svg className="w-5 h-5 text-warm-400 group-open:rotate-180 transition-transform flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"/></svg></summary><div className="px-6 pb-6 text-warm-600 leading-relaxed">{faq.answer}</div></details></div>))}</div></div></section>
        <section className="py-16 bg-white" id="summary"><div className="max-w-4xl mx-auto px-6 lg:px-8"><h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-6 text-center">まとめ</h2><p className="text-warm-600 leading-relaxed mb-6">本ページでは、長野エリアのおすすめピラティススタジオについてご紹介しました。</p><p className="text-warm-600 leading-relaxed mb-6">本ページでは、長野にあるピラティススタジオから選んだスタジオを掲載しています。スタジオ選びの際の候補としてご活用ください。</p><p className="text-warm-600 leading-relaxed mb-6">本ページの情報を、スタジオ選びにお役立てください。</p><p className="text-warm-700 font-medium text-center">本ページが、ピラティススタジオ選びの参考になれば幸いです。</p></div></section>
        <section className="py-16 bg-warm-800 text-white" id="contact"><div className="max-w-4xl mx-auto px-6 lg:px-8 text-center"><h2 className="text-2xl md:text-3xl font-bold mb-4">体験レッスンのご予約</h2><p className="text-warm-200 mb-8 leading-relaxed">掲載店の体験は無料〜4,000円です。<br />まずは体験レッスンへの参加をおすすめします。</p><Link href="/#studios" className="inline-block bg-white text-warm-800 px-10 py-4 text-sm font-bold uppercase tracking-wider hover:bg-warm-100 transition-all rounded">おすすめスタジオ一覧に戻る</Link></div></section>
      </main>
      {/* AIスタジオ相談（遅延ロード・エリア自動セット） */}
      <ConsultantSection areaKey="nagano" areaName="長野" />

      <RelatedAreas currentSlug="nagano" />
      <SiteFooter />
      <Script src="https://unpkg.com/lucide@latest" strategy="lazyOnload" />
    </>
  )
}

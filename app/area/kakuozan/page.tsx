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
  alternates: { canonical: 'https://biyori-pilates.com/area/kakuozan/' },
  title: '覚王山のピラティススタジオおすすめ4選｜無料体験・料金で比較',
  description: '覚王山のピラティススタジオ4社の料金・無料体験・マシン対応を比較しています。初心者向けの選び方、駅近スタジオ、体験レッスン当日の流れまでわかります。',
  keywords: 'ピラティス,覚王山,愛知県,スタジオ,おすすめ,マシンピラティス,体験レッスン,料金,比較',
}

const studios = [
  {
    name: 'Pilates Plus Kakuozan', rating: 4.7, reviewCount: 25,
    price: '月2回 7,800円・月4回 13,800円（デイタイム）／フルタイム 月4回 16,800円・月8回 29,800円', trial: '2,000円（体験当日の入会なら0円）', features: ['28歳以上女性限定','少人数制5名','覚王山駅徒歩6分','デイタイム割引'],
    description: '28歳以上の女性に特化したマシンピラティススタジオです。最大5名の少人数制グループレッスンです。平日16:30開始までのデイタイムは月2回 7,800円・月4回 13,800円、フルタイムは月4回 16,800円です。施設維持費が月550円かかります。',
    access: '東山線「覚王山駅」3番出口 徒歩6分', address: '名古屋市千種区田代本通2-1 X-OVER21 2F',
    popularPlan: { name: 'フルタイム 月4回', description: '平日・土曜とも通えるグループレッスンです。', price: '月4回 16,800円' },
    options: ['デイタイム 月2回（7,800円）・月4回（13,800円）', 'フルタイム 月8回（29,800円）', '入会金 5,500円・登録料 5,500円（体験当日の入会で0円）', '施設維持費 月550円'],
    userProfile: { ageRange: '20代〜50代が中心', purpose: ['姿勢改善', 'ボディメイク', 'ダイエット', '健康維持'] },
    basicInfo: { hours: '9:00〜22:00', closed: '日曜', facilities: ['リフォーマー', 'マット', '更衣室', 'ロッカー'] },
  },
  {
    name: 'ATLAS pilates&yoga studio', rating: 4.6, reviewCount: 18,
    price: '月2回 マシン 12,600円・マット 7,200円／月4回 マシン 24,400円・マット 12,000円', trial: 'マシン 5,000円・マット 3,000円（約60分）', features: ['覚王山駅徒歩1分','女性専用','肩こり・腰痛対応','自律神経調整'],
    description: '覚王山駅より徒歩1分の女性専用スタジオです。肩こりや腰痛の緩和・自律神経の調整に合わせた丁寧な指導',
    access: '東山線「覚王山駅」1番出口 徒歩1分', address: '名古屋市千種区覚王山',
    popularPlan: { name: 'マシン 月4回', description: '最大2名のマシンピラティスです。', price: '月4回 24,400円' },
    options: ['マシン 1回（6,500円）', 'マット 1回（3,800円）', 'マット 月4回（12,000円）', 'ペアマット体験（6,000円）'],
    userProfile: { ageRange: '20代〜50代が中心', purpose: ['姿勢改善', 'ボディメイク', 'ダイエット', '健康維持'] },
    basicInfo: { hours: '公式サイトでご確認ください', closed: '不定休', facilities: ['リフォーマー', 'マット', '更衣室', 'ロッカー'] },
  },
  {
    name: 'POLARIS Beauty', rating: 4.5, reviewCount: 15,
    price: '月額制（詳細は公式サイト）', trial: '体験レッスンあり', features: ['ヨガ＆ピラティス','医療従事者監修','覚王山エリア','心身ケア'],
    description: '身体と呼吸を整えるヨガとピラティスの両方が選べるスタジオです。医療従事者監修のメニューで心身をケア',
    access: '覚王山エリア', address: '名古屋市千種区覚王山',
    popularPlan: { name: '人気プラン', description: '身体と呼吸を整えるヨガとピラティスの両方が選べるスタジオです。医療従事者監', price: '月額制（詳細は公式サイト）' },
    options: ['体験レッスン', '月額プラン', '回数券', '入会金キャンペーン'],
    userProfile: { ageRange: '20代〜50代が中心', purpose: ['姿勢改善', 'ボディメイク', 'ダイエット', '健康維持'] },
    basicInfo: { hours: '公式サイトでご確認ください', closed: '不定休', facilities: ['リフォーマー', 'マット', '更衣室', 'ロッカー'] },
  },
  {
    name: 'Pilates Nag Studio 星が丘テラス店', rating: 4.5, reviewCount: 45,
    price: '月4回 11,880円・月8回 14,960円・フリー 18,260円', trial: '体験 1,100円', features: ['東海エリア初','全店相互利用','マシングループ専門','男女共用'],
    description: '東海エリア初のマシンピラティスグループレッスン専門スタジオです。覚王山から東山線1駅の星が丘テラス内',
    access: '東山線「星ヶ丘駅」6番出口 徒歩1分（星が丘テラス内）', address: '名古屋市千種区星が丘元町14-25 WEST 2F',
    popularPlan: { name: '月4回プラン', description: 'マシンのグループレッスンです。入会から6か月の継続が条件です。', price: '月4回 11,880円' },
    options: ['月8回（14,960円）', 'フリー（18,260円）', 'プレミアム（28,600円）', '入会金 5,500円・登録料 5,500円・施設利用料 2,200円'],
    userProfile: { ageRange: '20代〜50代が中心', purpose: ['姿勢改善', 'ボディメイク', 'ダイエット', '健康維持'] },
    basicInfo: { hours: '平日 9:00〜21:00（水曜 19:00まで）/ 土日 9:00〜19:30', closed: '不定休', facilities: ['リフォーマー', 'マット', '更衣室', 'ロッカー'] },
  },
]

const faqs = [
  { question: 'ピラティス初心者でも大丈夫ですか？', answer: '問題ありません。覚王山エリアのスタジオはほとんどが初心者歓迎です。体験レッスンから気軽に始められます。' },
  { question: 'マットピラティスとマシンピラティスの違いは？', answer: 'マットは自重エクササイズ、マシンはリフォーマー等の専用マシンを使用しています。マシンは負荷を調整しやすく、初心者におすすめです。' },
  { question: '覚王山のピラティスの料金相場は？', answer: 'マシンのグループは Pilates Plus が月4回 13,800円（デイタイム）・16,800円（フルタイム）、星ヶ丘の Nag Studio が月4回 11,880円です。最大2名の ATLAS はマシン月4回 24,400円・マット月4回 12,000円です（2026年12月26日・各公式サイトで確認）。' },
  { question: 'どのくらいの頻度で通えばいいですか？', answer: '初心者は週1〜2回がおすすめです。慣れてきたら週2〜3回が目安です。大切なのは継続することです。' },
  { question: 'ピラティスで痩せますか？', answer: 'インナーマッスルを鍛えることで基礎代謝が上がり、太りにくい体質づくりにつながります。2〜3ヶ月の継続が大切です。' },
  { question: '体験レッスンは何を持っていけばいいですか？', answer: '動きやすい服装と飲み物があれば問題ありません。靴下（滑り止め付き推奨）も用意しておくと安心です。' },
  { question: 'ピラティスとヨガの違いは何ですか？', answer: 'ピラティスは体幹強化・姿勢改善に特化しています。ヨガは柔軟性とリラックス重視です。目的に合わせてお選びください。' },
  { question: '男性でも通えるスタジオはありますか？', answer: '覚王山エリアには男性利用可のスタジオもあります。各スタジオの詳細は公式サイトでご確認ください。' },
  { question: '無料で体験できるスタジオは？', answer: 'Pilates Plus の体験は 2,000円で、当日の入会なら0円になります。Nag Studio は 1,100円、ATLAS はマット 3,000円・マシン 5,000円です（2026年12月26日確認）。' },
  { question: 'ピラティスはどのくらいで効果が出ますか？', answer: '2ヶ月を過ぎた頃から効果を実感される方が多くなっています。最低2ヶ月は継続することをおすすめします。' },
]

export default function KakuozanPage() {
  return (
    <>
      <FAQSchema faqs={faqs} />
      <Navigation />
      <BreadcrumbSchema items={[
        { name: 'ホーム', url: 'https://biyori-pilates.com/' },
        { name: '地域別', url: 'https://biyori-pilates.com/area/' },
        { name: '覚王山', url: 'https://biyori-pilates.com/area/kakuozan/' },
      ]} />
      <main className="pt-20 bg-white">
        <section className="bg-gradient-to-br from-warm-50 to-warm-100 py-12 md:py-16"><div className="max-w-4xl mx-auto px-6 lg:px-8"><p className="text-warm-400 text-xs mb-2">更新日 @2026年12月26日</p><h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-warm-900 mb-4">ピラティス覚王山おすすめ4選<br className="hidden md:block" />人気スタジオの料金プランの比較</h1></div></section>
        <section className="bg-white py-3 border-b border-warm-100"><div className="max-w-6xl mx-auto px-6 lg:px-8"><nav className="text-sm text-warm-400"><Link href="/" className="hover:text-warm-800 transition">ホーム</Link>{' > '}<Link href="/area/" className="hover:text-warm-800 transition">地域別</Link>{' > '}<span className="text-warm-600">覚王山</span></nav></div></section>
        <section className="py-8 bg-white" id="quick-table"><div className="max-w-5xl mx-auto px-6 lg:px-8"><h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-4 text-center">覚王山のピラティス早見表（料金・体験・場所）</h2><div className="bg-warm-50 border-l-4 border-warm-700 p-4 mb-5 text-sm text-warm-800 leading-relaxed space-y-2"><p className="font-bold">料金の答え（2026年12月26日に各公式ページで確認）</p><p>覚王山駅の近くで月額がいちばん低いのは、マシンなら Pilates Plus の<strong>デイタイム 月2回 7,800円・月4回 13,800円</strong>、マットなら ATLAS の<strong>月2回 7,200円・月4回 12,000円</strong>です。</p><p>1駅先の星ヶ丘まで広げると、Nag Studio のマシングループが<strong>月4回 11,880円</strong>です。</p><p>体験は Nag Studio 1,100円、Pilates Plus 2,000円（当日の入会なら0円）、ATLAS はマット 3,000円・マシン 5,000円です。</p></div>
        <div className="overflow-x-auto"><table className="w-full text-sm border-collapse"><thead><tr className="bg-warm-800 text-white"><th className="px-4 py-3 text-left whitespace-nowrap">スタジオ</th><th className="px-4 py-3 text-left whitespace-nowrap">体験</th><th className="px-4 py-3 text-left whitespace-nowrap">月額・回数の料金</th><th className="px-4 py-3 text-left whitespace-nowrap">形式</th><th className="px-4 py-3 text-left whitespace-nowrap">場所・営業時間</th></tr></thead><tbody>
<tr className="border-b border-warm-200"><td className="px-4 py-3 font-medium">Pilates Plus Kakuozan</td><td className="px-4 py-3">2,000円（当日の入会なら0円）</td><td className="px-4 py-3">デイタイム（平日16:30開始まで）：月2回 7,800円・月4回 13,800円／フルタイム：月4回 16,800円・月8回 29,800円（施設維持費 月550円）</td><td className="px-4 py-3">マシン・最大5名・女性専用</td><td className="px-4 py-3">覚王山駅 3番出口 徒歩6分／9:00〜22:00・日曜休み</td></tr><tr className="border-b border-warm-200 bg-warm-50"><td className="px-4 py-3 font-medium">ATLAS pilates&yoga studio</td><td className="px-4 py-3">マシン 5,000円・マット 3,000円</td><td className="px-4 py-3">マシン：1回 6,500円・月2回 12,600円・月4回 24,400円／マット：1回 3,800円・月2回 7,200円・月4回 12,000円</td><td className="px-4 py-3">マシン・マット・最大2名</td><td className="px-4 py-3">覚王山駅 1番出口 徒歩1分</td></tr><tr className="border-b border-warm-200"><td className="px-4 py-3 font-medium">Pilates Nag Studio 星が丘テラス店</td><td className="px-4 py-3">1,100円</td><td className="px-4 py-3">月4回 11,880円・月8回 14,960円・フリー 18,260円（入会から6か月継続）</td><td className="px-4 py-3">マシン・グループ・男女共用</td><td className="px-4 py-3">星ヶ丘駅 6番出口 徒歩1分／平日 9:00〜21:00（水曜 19:00まで）</td></tr><tr className="border-b border-warm-200 bg-warm-50"><td className="px-4 py-3 font-medium">POLARIS Beauty</td><td className="px-4 py-3">要問合せ</td><td className="px-4 py-3">要問合せ（公式ページを確認できず）</td><td className="px-4 py-3">ヨガ・ピラティス</td><td className="px-4 py-3">覚王山エリア</td></tr>
</tbody></table></div>
        <p className="text-xs text-warm-500 mt-3 leading-relaxed">ATLAS は公式サイトの Instagram 欄に、マシンが満席で体験を一時停止しているという告知があります（日付の記載なし）。マシンの体験は事前にお問い合わせください。出典：<a href="https://pilates-plus-kakuozan.jp/fee" target="_blank" rel="noopener noreferrer" className="underline">Pilates Plus 覚王山</a>／<a href="https://atlas-2229.com/pricelist/" target="_blank" rel="noopener noreferrer" className="underline">ATLAS</a>／<a href="https://pilates-nag.com/%E6%96%99%E9%87%91%E8%A1%A8/" target="_blank" rel="noopener noreferrer" className="underline">Pilates Nag Studio</a>。料金やキャンペーンは変わることがあるため、申し込む前に公式サイトでご確認ください。</p></div></section>
        <TableOfContents areaName="覚王山" studioNames={[...studios].sort((a,b)=>(((b as any).officialUrl||'').includes('felmat')?1:0)-(((a as any).officialUrl||'').includes('felmat')?1:0)).map((s) => s.name)} />
        <section className="py-12 bg-white"><div className="max-w-4xl mx-auto px-6 lg:px-8"><p className="text-warm-600 leading-relaxed mb-8">本ページでは、覚王山エリアでおすすめのピラティススタジオ4選をまとめました。</p><div className="bg-warm-50 border-l-4 border-warm-400 p-6 mb-8"><h2 className="text-lg font-bold text-warm-900 mb-4">このような方におすすめです</h2><ul className="space-y-2 text-warm-700"><li className="flex items-start"><span className="text-warm-400 mr-2">✓</span><span>覚王山でピラティススタジオを探している</span></li><li className="flex items-start"><span className="text-warm-400 mr-2">✓</span><span>マシンピラティスを体験してみたい</span></li><li className="flex items-start"><span className="text-warm-400 mr-2">✓</span><span>無料体験や格安体験のスタジオを知りたい</span></li><li className="flex items-start"><span className="text-warm-400 mr-2">✓</span><span>名古屋市営地下鉄東山線「覚王山駅」から通いやすいスタジオがいい</span></li><li className="flex items-start"><span className="text-warm-400 mr-2">✓</span><span>料金プランを比較したい</span></li></ul></div><p className="text-warm-600 leading-relaxed">以下では、各スタジオの料金・体験レッスン・特徴をご紹介します。</p></div></section>
        <PriceComparisonTable studios={studios} areaName="覚王山" />
        <section className="py-16 bg-warm-50" id="studios"><div className="max-w-6xl mx-auto px-6 lg:px-8"><h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">覚王山のおすすめピラティススタジオ4選</h2><div className="space-y-8">{[...studios].sort((a,b)=>(((b as any).officialUrl||'').includes('felmat')?1:0)-(((a as any).officialUrl||'').includes('felmat')?1:0)).map((studio, index) => (<StudioCard key={index} studio={studio} index={index} />))}</div></div></section>
        <section className="py-16 bg-white" id="kodawari"><div className="max-w-6xl mx-auto px-6 lg:px-8"><h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">目的別おすすめスタジオ</h2><div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="border border-warm-200 rounded-lg p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-warm-900 mb-4">大人の女性向け</h3>
                <p className="text-warm-600 text-sm mb-4">大人の女性向けで選ぶ方におすすめです。</p>
                <ul className="space-y-2 text-sm"><li className="text-warm-700">• Pilates Plus Kakuozan（28歳以上・月2回 7,800円〜）</li><li className="text-warm-700">• ATLAS（覚王山駅徒歩1分）</li></ul>
              </div>
              <div className="border border-warm-200 rounded-lg p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-warm-900 mb-4">心身ケア</h3>
                <p className="text-warm-600 text-sm mb-4">心身ケアで選ぶ方におすすめです。</p>
                <ul className="space-y-2 text-sm"><li className="text-warm-700">• POLARIS Beauty（ヨガ＆ピラティス）</li><li className="text-warm-700">• ATLAS（自律神経調整）</li></ul>
              </div>
              <div className="border border-warm-200 rounded-lg p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-warm-900 mb-4">大手ブランド</h3>
                <p className="text-warm-600 text-sm mb-4">大手ブランドで選ぶ方におすすめです。</p>
                <ul className="space-y-2 text-sm"><li className="text-warm-700">• Pilates Nag Studio（星が丘テラス）</li></ul>
              </div>
            </div></div></section>
        <section className="py-16 bg-warm-50" id="price-market"><div className="max-w-4xl mx-auto px-6 lg:px-8"><h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">覚王山のピラティス料金相場</h2><div className="overflow-x-auto"><table className="w-full text-sm border-collapse"><thead><tr className="bg-warm-800 text-white"><th className="px-4 py-3 text-left">種別</th><th className="px-4 py-3 text-left">料金相場</th></tr></thead><tbody><tr className="border-b border-warm-200"><td className="px-4 py-3 font-medium">グループレッスン</td><td className="px-4 py-3">月2回 7,200円〜・月4回 11,880円〜</td></tr><tr className="border-b border-warm-200 bg-warm-50"><td className="px-4 py-3 font-medium">パーソナルレッスン</td><td className="px-4 py-3">マシン 1回 6,500円・月4回 24,400円（ATLAS・最大2名）</td></tr><tr className="border-b border-warm-200"><td className="px-4 py-3 font-medium">体験レッスン</td><td className="px-4 py-3">1,100円〜5,000円</td></tr></tbody></table></div><p className="text-warm-600 mt-4 text-sm leading-relaxed">覚王山は名古屋屈指のおしゃれエリアで大人の女性向けスタジオが充実しています。Pilates Plus Kakuozanの月2回7,800円〜は始めやすい価格設定です。28歳以上限定など独自のコンセプトを持つスタジオが多いのが特徴です。</p></div></section>
        <section className="py-16 bg-white" id="cautions"><div className="max-w-4xl mx-auto px-6 lg:px-8"><h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">覚王山でスタジオを選ぶ際の注意点</h2><div className="space-y-6">
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">覚王山は落ち着いた大人のエリア</h3>
                <p className="text-warm-600 leading-relaxed">覚王山は名古屋でも人気の高級住宅地です。スタジオも大人の女性向けが多く、落ち着いた雰囲気で通えます。</p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">28歳以上限定のスタジオがある</h3>
                <p className="text-warm-600 leading-relaxed">Pilates Plus Kakuozanは28歳以上の女性向けです。公式のFAQでは、28歳未満でも年齢で制限することはないと案内しています。同世代と一緒にレッスンを受けたい方におすすめです。</p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">星が丘テラスは東山線1駅</h3>
                <p className="text-warm-600 leading-relaxed">覚王山から星ヶ丘は東山線1駅です。Nag Studioは星が丘テラス直結で買い物ついでに通えます。</p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">池下・千種エリアも合わせて検討</h3>
                <p className="text-warm-600 leading-relaxed">覚王山から東山線で1-2駅の池下・千種エリアにもスタジオが充実しています。合わせて比較のうえご検討ください。</p>
              </div>
            </div></div></section>
        <section className="py-16 bg-warm-50" id="trial-guide"><div className="max-w-4xl mx-auto px-6 lg:px-8"><h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">体験レッスン当日の持ち物・服装ガイド</h2><div className="bg-warm-50 rounded-lg p-8 border border-warm-200"><div className="grid grid-cols-1 md:grid-cols-2 gap-8"><div><h3 className="text-lg font-bold text-warm-900 mb-4">必須の持ち物</h3><ul className="space-y-3 text-warm-600"><li className="flex items-start"><span className="text-warm-400 mr-2 mt-0.5">&#9679;</span><span><strong>動きやすいウェア</strong>：Tシャツ＋レギンスが定番です。</span></li><li className="flex items-start"><span className="text-warm-400 mr-2 mt-0.5">&#9679;</span><span><strong>飲み物（水500ml程度）</strong>：水分補給に必要です。</span></li><li className="flex items-start"><span className="text-warm-400 mr-2 mt-0.5">&#9679;</span><span><strong>フェイスタオル</strong>：汗拭き用です。</span></li><li className="flex items-start"><span className="text-warm-400 mr-2 mt-0.5">&#9679;</span><span><strong>靴下（滑り止め付き推奨）</strong>：マシンピラティスでは、着用が必須のスタジオが多くあります。</span></li></ul></div><div><h3 className="text-lg font-bold text-warm-900 mb-4">服装のポイント</h3><ul className="space-y-3 text-warm-600"><li className="flex items-start"><span className="text-warm-400 mr-2 mt-0.5">&#9679;</span><span><strong>伸縮性のある素材</strong>をお選びください。</span></li><li className="flex items-start"><span className="text-warm-400 mr-2 mt-0.5">&#9679;</span><span><strong>体のラインが見える服</strong>がフォーム確認に効果的です。</span></li><li className="flex items-start"><span className="text-warm-400 mr-2 mt-0.5">&#9679;</span><span><strong>ウェアレンタル</strong>があるスタジオもあります。</span></li><li className="flex items-start"><span className="text-warm-400 mr-2 mt-0.5">&#9679;</span><span><strong>アクセサリー類は外して</strong>おくことをおすすめします。</span></li></ul></div></div><div className="mt-6 p-4 bg-white rounded border border-warm-200"><p className="text-sm text-warm-600"><strong>覚王山エリアの豆知識：</strong>覚王山は日泰寺の参道沿いにカフェや雑貨店が並ぶ名古屋屈指のおしゃれスポットです。スタジオもおしゃれな雰囲気のところが多く、レッスン後に参道散策を楽しむのも覚王山ならではの楽しみ方です。</p></div></div></div></section>
        <section className="py-16 bg-white" id="how-to-choose"><div className="max-w-4xl mx-auto px-6 lg:px-8"><h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">失敗しないスタジオの選び方</h2><div className="space-y-8"><div className="bg-white rounded-lg p-6 border border-warm-200"><div className="flex items-center mb-4"><span className="bg-warm-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">1</span><h3 className="text-xl font-bold text-warm-900">目的を明確にする</h3></div><p className="text-warm-600 leading-relaxed">ダイエット、姿勢改善、体幹強化など目的によって最適なスタジオは変わります。</p></div><div className="bg-white rounded-lg p-6 border border-warm-200"><div className="flex items-center mb-4"><span className="bg-warm-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">2</span><h3 className="text-xl font-bold text-warm-900">予算を決める</h3></div><p className="text-warm-600 leading-relaxed">覚王山の掲載店はマシンのグループが月2回 7,800円〜です。入会金やキャンペーンもご確認ください。</p></div><div className="bg-white rounded-lg p-6 border border-warm-200"><div className="flex items-center mb-4"><span className="bg-warm-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">3</span><h3 className="text-xl font-bold text-warm-900">体験レッスンに行く</h3></div><p className="text-warm-600 leading-relaxed">複数のスタジオで体験レッスンを受けて比較することをおすすめします。</p></div><div className="bg-white rounded-lg p-6 border border-warm-200"><div className="flex items-center mb-4"><span className="bg-warm-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">4</span><h3 className="text-xl font-bold text-warm-900">通いやすさを確認する</h3></div><p className="text-warm-600 leading-relaxed">自宅や職場からの距離、駅からの徒歩時間をご確認ください。継続するには通いやすさが最も重要です。</p></div></div></div></section>
        <section className="py-16 bg-warm-50" id="faq"><div className="max-w-4xl mx-auto px-6 lg:px-8"><h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">よくある質問</h2><div className="space-y-6">{faqs.map((faq, index) => (<div key={index} className="border border-warm-200 rounded-lg overflow-hidden"><details className="group"><summary className="flex items-center justify-between p-6 cursor-pointer hover:bg-warm-50 transition"><h3 className="font-bold text-warm-900 pr-4">【質問{index + 1}】{faq.question}</h3><svg className="w-5 h-5 text-warm-400 group-open:rotate-180 transition-transform flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"/></svg></summary><div className="px-6 pb-6 text-warm-600 leading-relaxed">{faq.answer}</div></details></div>))}</div></div></section>
        <section className="py-16 bg-white" id="summary"><div className="max-w-4xl mx-auto px-6 lg:px-8"><h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-6 text-center">まとめ</h2><p className="text-warm-600 leading-relaxed mb-6">本ページでは、覚王山エリアのおすすめピラティススタジオについてご紹介しました。</p><p className="text-warm-600 leading-relaxed mb-6">本ページでは、覚王山にあるピラティススタジオから選んだスタジオを掲載しています。スタジオ選びの際の候補としてご活用ください。</p><p className="text-warm-600 leading-relaxed mb-6">本ページの情報を、スタジオ選びにお役立てください。</p><p className="text-warm-700 font-medium text-center">本ページが、ピラティススタジオ選びの参考になれば幸いです。</p></div></section>
        <section className="py-16 bg-warm-800 text-white" id="contact"><div className="max-w-4xl mx-auto px-6 lg:px-8 text-center"><h2 className="text-2xl md:text-3xl font-bold mb-4">体験レッスンのご予約</h2><p className="text-warm-200 mb-8 leading-relaxed">掲載店の体験レッスンは1,100円〜5,000円です。<br />まずは体験レッスンへの参加をおすすめします。</p><Link href="/#studios" className="inline-block bg-white text-warm-800 px-10 py-4 text-sm font-bold uppercase tracking-wider hover:bg-warm-100 transition-all rounded">おすすめスタジオ一覧に戻る</Link></div></section>
      </main>
      {/* AIスタジオ相談（遅延ロード・エリア自動セット） */}
      <ConsultantSection areaKey="kakuozan" areaName="覚王山" />

      <RelatedAreas currentSlug="kakuozan" />
      <SiteFooter />
      <Script src="https://unpkg.com/lucide@latest" strategy="lazyOnload" />
    </>
  )
}

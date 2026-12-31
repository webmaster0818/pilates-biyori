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
  alternates: { canonical: 'https://biyori-pilates.com/area/chikusa/' },
  title: '千種のピラティス｜初心者可・無料体験で選ぶ料金比較',
  description: '千種エリアでおすすめのピラティススタジオを料金・無料体験・マシン対応で比較しています。初心者向けの選び方、駅近スタジオ、体験レッスンの有無までわかります。',
  keywords: 'ピラティス,千種,愛知県,スタジオ,おすすめ,マシンピラティス,体験レッスン,料金,比較',
}

const studios = [
  {
    name: 'STUDIO LUNA', rating: 4.7, reviewCount: 35,
    price: 'グループ月4回 8,500円／マシングループ月4回 19,600円／パーソナル月4回 34,000円（税込）', trial: 'マットグループ 1,980円／マシングループ 2,980円／パーソナル 4,980円', features: ['池下駅徒歩1分','女性専用','マシンピラティス','パーソナル','助産師・看護師監修','託児あり'],
    description: '池下駅徒歩1分の女性専用ピラティススタジオです。マットのグループ、少人数のマシングループ、パーソナルから選べます。レッスンは助産師・看護師が監修し、託児サービスを利用できます。入会金は15,000円で、体験当日の入会なら0円です。',
    access: '名古屋市営地下鉄東山線「池下駅」徒歩1分', address: '愛知県名古屋市千種区池下町2-28 カルチェ・ラタン 3F',
    popularPlan: { name: 'グループ月4回', description: 'マットピラティスなどのグループレッスンを月4回まで受けられるプランです。', price: '8,500円（税込）' },
    options: ['体験レッスン', '月額プラン', '回数券', '入会金キャンペーン'],
    userProfile: { ageRange: '20代〜50代が中心', purpose: ['姿勢改善', 'ボディメイク', 'ダイエット', '健康維持'] },
    basicInfo: { hours: '公式サイトでご確認ください', closed: '不定休', facilities: ['リフォーマー', 'マット', '更衣室', 'ロッカー'] },
  },
  {
    name: 'Rintosull（リントスル）イオンタウン千種店', image: '/images/studios/rintosull.webp', rating: 4.5, reviewCount: 70,
    officialUrl: 'https://af.moshimo.com/af/c/click?a_id=5718892&p_id=5919&pc_id=16494&pl_id=75683',
    price: '月4回 8,800円／通い放題 13,800円〜（税込）', trial: '体験会0円', features: ['女性専用','LAVA相互利用','イオンタウン内','マシン専門'],
    description: 'ホットヨガLAVAの姉妹ブランドの女性専用マシンピラティスです。イオンタウン千種の2Fにあります。月会費とは別に、運営管理費が毎月680円かかります。',
    access: 'イオンタウン千種内',
    address: '愛知県名古屋市千種区千種2-16-13 イオンタウン千種 2F',
    popularPlan: { name: '人気プラン', description: 'イオンタウン千種店を月4回まで利用できるプランです。', price: '月4回 8,800円（税込）' },
    options: ['体験レッスン', '月額プラン', '回数券', '入会金キャンペーン'],
    userProfile: { ageRange: '20代〜50代が中心', purpose: ['姿勢改善', 'ボディメイク', 'ダイエット', '健康維持'] },
    basicInfo: { hours: '公式サイトでご確認ください', closed: '不定休', facilities: ['リフォーマー', 'マット', '更衣室', 'ロッカー'] },
  },
  {
    name: 'luluto（ルルト）名古屋大曽根店', officialUrl: 'https://t.felmat.net/fmcl?ak=L12015F.1.E165311J.U1357808', image: '/images/studios/luluto.webp', rating: 4.8, reviewCount: 18,
    price: '月3回 29,700円／月4回 38,400円', trial: '3,000円（平日限定・45分）', features: ['完全マンツーマン','マシンピラティス','理学療法士監修','東区・大曽根駅'],
    description: '完全マンツーマンのマシンピラティスで、理学療法士が監修しています。東区の大曽根駅が最寄りです。土日祝日は新規の体験受付を停止しています（2026年12月31日時点）。入会金は22,000円で、体験当日の入会なら0円です。',
    access: 'JR「大曽根駅」徒歩5分',
    address: '愛知県名古屋市東区東大曽根町41-1 EASTビル2階',
    popularPlan: { name: '人気プラン', description: 'マンツーマンのレッスンを月3回受けられるプランです。', price: '月3回 29,700円' },
    options: ['体験レッスン', '月額プラン', '回数券', '入会金キャンペーン'],
    userProfile: { ageRange: '20代〜50代が中心', purpose: ['姿勢改善', 'ボディメイク', 'ダイエット', '健康維持'] },
    basicInfo: { hours: '公式サイトでご確認ください', closed: '不定休', facilities: ['リフォーマー', 'マット', '更衣室', 'ロッカー'] },
  },
  {
    name: 'Pilates Arts（ピラティスアーツ）', rating: 4.7, reviewCount: 20,
    price: '月2回 19,800円〜／月4回 39,600円〜（税込）', trial: '初回40分 6,600円〜8,800円', features: ['プライベート','マシンピラティス','完全予約制','男性は紹介のみ'],
    description: '池下町にあるマンツーマンのピラティス専門スタジオです。レッスンは50分で、料金は担当インストラクターの資格と経験によって異なります。入会金は11,000円です。男性の利用は紹介の方に限られます。',
    access: '東山線「池下駅」1番出口 徒歩1分', address: '愛知県名古屋市千種区池下町2-22 TSK2F',
    popularPlan: { name: '月謝制 月4回', description: 'マンツーマンのレッスンを月4回受けられるプランです。', price: '39,600円〜（税込）' },
    options: ['体験レッスン', '月額プラン', '回数券', '入会金キャンペーン'],
    userProfile: { ageRange: '20代〜50代が中心', purpose: ['姿勢改善', 'ボディメイク', 'ダイエット', '健康維持'] },
    basicInfo: { hours: '公式サイトでご確認ください', closed: '不定休', facilities: ['リフォーマー', 'マット', '更衣室', 'ロッカー'] },
  },
  {
    name: 'Atelier Arl（アトリエアール）', rating: 4.5, reviewCount: 15,
    price: '月額制（詳細は公式サイト）', trial: '体験レッスンあり', features: ['マシンピラティス','サウナ併設','今池駅近く','リラクゼーション'],
    description: 'マシンピラティスとサウナを備えたスタジオです。今池駅近くでピラティスとリラクゼーションの両方を楽しめる',
    access: '東山線「今池駅」徒歩圏内', address: '名古屋市千種区（詳細は公式サイトでご確認ください）',
    popularPlan: { name: '人気プラン', description: 'マシンピラティスとサウナを備えたスタジオです。今池駅近くでピラティスとリラ', price: '月額制（詳細は公式サイト）' },
    options: ['体験レッスン', '月額プラン', '回数券', '入会金キャンペーン'],
    userProfile: { ageRange: '20代〜50代が中心', purpose: ['姿勢改善', 'ボディメイク', 'ダイエット', '健康維持'] },
    basicInfo: { hours: '公式サイトでご確認ください', closed: '不定休', facilities: ['リフォーマー', 'マット', '更衣室', 'ロッカー'] },
  }
]

const faqs = [
  { question: 'ピラティス初心者でも大丈夫ですか？', answer: '問題ありません。千種エリアのスタジオはほとんどが初心者歓迎です。体験レッスンから気軽に始められます。' },
  { question: 'マットピラティスとマシンピラティスの違いは？', answer: 'マットは自重エクササイズ、マシンはリフォーマー等の専用マシンを使用しています。マシンは負荷を調整しやすく、初心者におすすめです。' },
  { question: '千種のピラティスの料金相場は？', answer: '月4回の料金は、マットなどのグループがSTUDIO LUNAの8,500円、マシンのグループがRintosull イオンタウン千種店の8,800円とSTUDIO LUNAの19,600円です。パーソナルはSTUDIO LUNAの34,000円、ルルト大曽根店の38,400円、Pilates Artsの39,600円〜です（2026年12月31日に各公式ページで確認）。' },
  { question: 'どのくらいの頻度で通えばいいですか？', answer: '初心者は週1〜2回がおすすめです。慣れてきたら週2〜3回が目安です。大切なのは継続することです。' },
  { question: 'ピラティスで痩せますか？', answer: '過体重・肥満の成人を対象にした11件の試験のまとめでは、体重が平均2.4kg減ったと報告されています。体重を減らすことが目的の場合は、食事の見直しと組み合わせることをおすすめします。' },
  { question: '体験レッスンは何を持っていけばいいですか？', answer: '動きやすい服装と飲み物があれば問題ありません。靴下（滑り止め付き推奨）も用意しておくと安心です。' },
  { question: 'ピラティスとヨガの違いは何ですか？', answer: 'ピラティスは体幹強化・姿勢改善に特化しています。ヨガは柔軟性とリラックス重視です。目的に合わせてお選びください。' },
  { question: '男性でも通えるスタジオはありますか？', answer: 'Pilates Artsは、男性の利用を紹介の方に限っています。STUDIO LUNA 池下店とRintosull イオンタウン千種店は女性専用です。ほかのスタジオは、予約の前に公式サイトでご確認ください。' },
  { question: '無料で体験できるスタジオは？', answer: 'Rintosull イオンタウン千種店の体験会は0円です。有料の体験は、STUDIO LUNAが1,980円から、ルルト大曽根店が3,000円（平日限定）、Pilates Artsが6,600円からです。' },
  { question: 'ピラティスはどのくらいで効果が出ますか？', answer: '目的や体の状態によって異なります。研究では、6〜12週間ほど続けて効果を調べたものが多くあります。体験で動きや通いやすさを確かめ、続けられる回数のプランから始めてください。' },
]

export default function ChikusaPage() {
  return (
    <>
      <FAQSchema faqs={faqs} />
      <Navigation />
      <BreadcrumbSchema items={[
        { name: 'ホーム', url: 'https://biyori-pilates.com/' },
        { name: '地域別', url: 'https://biyori-pilates.com/area/' },
        { name: '千種', url: 'https://biyori-pilates.com/area/chikusa/' },
      ]} />
      <main className="pt-20 bg-white">
        <section className="bg-gradient-to-br from-warm-50 to-warm-100 py-12 md:py-16"><div className="max-w-4xl mx-auto px-6 lg:px-8"><p className="text-warm-400 text-xs mb-2">更新日 @2026年12月31日</p><h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-warm-900 mb-4">ピラティス千種おすすめ5選<br className="hidden md:block" />人気スタジオの料金プランの比較</h1></div></section>
        <section className="bg-white py-3 border-b border-warm-100"><div className="max-w-6xl mx-auto px-6 lg:px-8"><nav className="text-sm text-warm-400"><Link href="/" className="hover:text-warm-800 transition">ホーム</Link>{' > '}<Link href="/area/" className="hover:text-warm-800 transition">地域別</Link>{' > '}<span className="text-warm-600">千種</span></nav></div></section>
        <section className="py-8 bg-white" id="quick-table"><div className="max-w-5xl mx-auto px-6 lg:px-8"><h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-4 text-center">千種・池下のピラティス早見表（料金・体験・場所）</h2><div className="bg-warm-50 border-l-4 border-warm-700 p-4 mb-5 text-sm text-warm-800 leading-relaxed space-y-2"><p className="font-bold">料金の答え（2026年12月31日に各公式ページで確認）</p><p>月4回で通う場合、<strong>マシンのグループはRintosull イオンタウン千種店が8,800円</strong>（別に運営管理費680円）、<strong>マットなどのグループはSTUDIO LUNA 池下店が8,500円</strong>です（税込）。</p><p>マンツーマンの月4回は、STUDIO LUNAが34,000円、ルルト大曽根店が38,400円、Pilates Artsが39,600円〜です。体験が0円なのは、Rintosullの体験会です。</p></div>
          <div className="overflow-x-auto"><table className="w-full min-w-[760px] text-sm border-collapse"><thead><tr className="bg-warm-800 text-white"><th className="px-4 py-3 text-left whitespace-nowrap">スタジオ</th><th className="px-4 py-3 text-left whitespace-nowrap">体験</th><th className="px-4 py-3 text-left whitespace-nowrap">月額・回数の料金</th><th className="px-4 py-3 text-left whitespace-nowrap">形式</th><th className="px-4 py-3 text-left whitespace-nowrap">場所</th></tr></thead><tbody>
            <tr className="border-b border-warm-200"><td className="px-4 py-3 font-medium">Rintosull イオンタウン千種店</td><td className="px-4 py-3">体験会 0円</td><td className="px-4 py-3">月4回 8,800円／通い放題 13,800円（1店舗追加可）・16,800円（系列全店）。別に運営管理費 毎月680円（税込）</td><td className="px-4 py-3">マシンのグループ・女性専用</td><td className="px-4 py-3">イオンタウン千種 2F（千種2-16-13）／月〜土・祝 10:00〜21:20</td></tr>
            <tr className="border-b border-warm-200 bg-warm-50"><td className="px-4 py-3 font-medium">STUDIO LUNA 池下店</td><td className="px-4 py-3">マットグループ 1,980円／マシングループ 2,980円／パーソナル 4,980円</td><td className="px-4 py-3">グループ 月2回 5,500円・月4回 8,500円・フリー 13,800円／マシングループ 月2回 11,400円・月4回 19,600円／パーソナル 月2回 17,800円・月4回 34,000円（税込）</td><td className="px-4 py-3">マット・少人数のマシングループ・パーソナル・女性専用。託児あり</td><td className="px-4 py-3">池下駅 徒歩1分（池下町2-28）</td></tr>
            <tr className="border-b border-warm-200"><td className="px-4 py-3 font-medium">Pilates Arts</td><td className="px-4 py-3">初回40分 6,600円〜8,800円</td><td className="px-4 py-3">月2回 19,800円〜／月3回 29,700円〜／月4回 39,600円〜（税込）。入会金 11,000円</td><td className="px-4 py-3">マシンのマンツーマン（50分）・男性は紹介の方のみ</td><td className="px-4 py-3">池下駅1番出口 徒歩1分（池下町2-22）</td></tr>
            <tr className="border-b border-warm-200 bg-warm-50"><td className="px-4 py-3 font-medium">ルルト 大曽根店</td><td className="px-4 py-3">3,000円（平日限定・45分）</td><td className="px-4 py-3">月3回 29,700円／月4回 38,400円／月6回 55,800円／月8回 72,000円</td><td className="px-4 py-3">マシンのマンツーマン・理学療法士監修</td><td className="px-4 py-3">JR大曽根駅 徒歩5分（東区）／9:00〜21:00</td></tr>
            <tr className="border-b border-warm-200"><td className="px-4 py-3 font-medium">Atelier Arl（アトリエアール）</td><td className="px-4 py-3">公式サイトを確認</td><td className="px-4 py-3">公式サイトを確認</td><td className="px-4 py-3">マシンピラティスとサウナ</td><td className="px-4 py-3">今池駅周辺</td></tr>
          </tbody></table></div>
          <p className="text-xs text-warm-500 mt-3 leading-relaxed">ルルト大曽根店は、土日祝日の新規の体験受付を停止しています。Atelier Arl は公式サイトの料金ページを確認できなかったため、金額を載せていません。出典：<a href="https://rintosull.jp/shop/aichi/aeon_chikusa/" target="_blank" rel="noopener noreferrer" className="underline">Rintosull イオンタウン千種店</a>／<a href="https://studioluna-nagoya.com/price" target="_blank" rel="noopener noreferrer" className="underline">STUDIO LUNA 料金</a>／<a href="https://pilatesarts.com/nagoya/pricing/" target="_blank" rel="noopener noreferrer" className="underline">Pilates Arts 料金</a>／<a href="https://luluto.kabushikigaisya-rigakubody.co.jp/tenpo/pilates_osone/" target="_blank" rel="noopener noreferrer" className="underline">ルルト大曽根店</a>（いずれも2026年12月31日確認）</p></div></section>
        <TableOfContents areaName="千種" studioNames={[...studios].sort((a,b)=>(((b as any).officialUrl||'').includes('felmat')?1:0)-(((a as any).officialUrl||'').includes('felmat')?1:0)).map((s) => s.name)} />
        <section className="py-12 bg-white"><div className="max-w-4xl mx-auto px-6 lg:px-8"><p className="text-warm-600 leading-relaxed mb-8">本ページでは、千種エリアでおすすめのピラティススタジオ5選をまとめました。</p><div className="bg-warm-50 border-l-4 border-warm-400 p-6 mb-8"><h2 className="text-lg font-bold text-warm-900 mb-4">このような方におすすめです</h2><ul className="space-y-2 text-warm-700"><li className="flex items-start"><span className="text-warm-400 mr-2">✓</span><span>千種でピラティススタジオを探している</span></li><li className="flex items-start"><span className="text-warm-400 mr-2">✓</span><span>マシンピラティスを体験してみたい</span></li><li className="flex items-start"><span className="text-warm-400 mr-2">✓</span><span>無料体験や格安体験のスタジオを知りたい</span></li><li className="flex items-start"><span className="text-warm-400 mr-2">✓</span><span>名古屋市営地下鉄「千種駅」/ JR「千種駅」から通いやすいスタジオがいい</span></li><li className="flex items-start"><span className="text-warm-400 mr-2">✓</span><span>料金プランを比較したい</span></li></ul></div><p className="text-warm-600 leading-relaxed">以下では、各スタジオの料金・体験レッスン・特徴をご紹介します。</p></div></section>
        <PriceComparisonTable studios={studios} areaName="千種" />
        <section className="py-16 bg-warm-50" id="studios"><div className="max-w-6xl mx-auto px-6 lg:px-8"><h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">千種のおすすめピラティススタジオ5選</h2><div className="space-y-8">{[...studios].sort((a,b)=>(((b as any).officialUrl||'').includes('felmat')?1:0)-(((a as any).officialUrl||'').includes('felmat')?1:0)).map((studio, index) => (<StudioCard key={index} studio={studio} index={index} />))}</div></div></section>
        <section className="py-16 bg-white" id="kodawari"><div className="max-w-6xl mx-auto px-6 lg:px-8"><h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">目的別おすすめスタジオ</h2><div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="border border-warm-200 rounded-lg p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-warm-900 mb-4">料金重視</h3>
                <p className="text-warm-600 text-sm mb-4">料金重視で選ぶ方におすすめです。</p>
                <ul className="space-y-2 text-sm"><li className="text-warm-700">• STUDIO LUNA（グループ月4回 8,500円）</li><li className="text-warm-700">• Rintosull（マシン月4回 8,800円）</li></ul>
              </div>
              <div className="border border-warm-200 rounded-lg p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-warm-900 mb-4">女性専用</h3>
                <p className="text-warm-600 text-sm mb-4">女性専用で選ぶ方におすすめです。</p>
                <ul className="space-y-2 text-sm"><li className="text-warm-700">• STUDIO LUNA（助産師・看護師監修）</li><li className="text-warm-700">• Rintosull（イオンタウン千種 2F）</li></ul>
              </div>
              <div className="border border-warm-200 rounded-lg p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-warm-900 mb-4">マンツーマン</h3>
                <p className="text-warm-600 text-sm mb-4">マンツーマンで選ぶ方におすすめです。</p>
                <ul className="space-y-2 text-sm"><li className="text-warm-700">• Pilates Arts（月4回 39,600円〜）</li><li className="text-warm-700">• ルルト大曽根店（理学療法士監修）</li></ul>
              </div>
            </div></div></section>
        <section className="py-16 bg-warm-50" id="price-market"><div className="max-w-4xl mx-auto px-6 lg:px-8"><h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">千種のピラティス料金相場</h2><div className="overflow-x-auto"><table className="w-full text-sm border-collapse"><thead><tr className="bg-warm-800 text-white"><th className="px-4 py-3 text-left">種別</th><th className="px-4 py-3 text-left">料金相場</th></tr></thead><tbody><tr className="border-b border-warm-200"><td className="px-4 py-3 font-medium">グループレッスン（月4回）</td><td className="px-4 py-3">8,500円〜19,600円</td></tr><tr className="border-b border-warm-200 bg-warm-50"><td className="px-4 py-3 font-medium">パーソナルレッスン（月4回）</td><td className="px-4 py-3">34,000円〜</td></tr><tr className="border-b border-warm-200"><td className="px-4 py-3 font-medium">体験レッスン</td><td className="px-4 py-3">0円〜8,800円</td></tr></tbody></table></div><p className="text-warm-600 mt-4 text-sm leading-relaxed">千種区は名古屋の文教地区で東山線沿線にスタジオが点在しています。池下・今池エリアに個性的なスタジオが集まっています。STUDIO LUNAは助産師・看護師が監修しています。上の金額は、早見表の4スタジオの公式料金（2026年12月31日確認）をまとめたものです。</p></div></section>
        <section className="py-16 bg-white" id="cautions"><div className="max-w-4xl mx-auto px-6 lg:px-8"><h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">千種でスタジオを選ぶ際の注意点</h2><div className="space-y-6">
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">千種・池下・今池はそれぞれ駅が異なる</h3>
                <p className="text-warm-600 leading-relaxed">千種区内でも千種駅・池下駅・今池駅はそれぞれ別の駅です。東山線で1-2駅の距離ですが、最寄り駅をご確認ください。</p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">産前産後の方はSTUDIO LUNAを検討</h3>
                <p className="text-warm-600 leading-relaxed">STUDIO LUNAは助産師・看護師が監修し、マタニティピラティスと産後ピラティスを案内しています。妊娠中の方は、主治医に相談してからご予約ください。</p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">サウナ×ピラティスの新しい組み合わせ</h3>
                <p className="text-warm-600 leading-relaxed">Atelier Arlはサウナ併設です。ピラティス後にサウナでリフレッシュする新しい体験ができます。</p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">栄・名古屋駅エリアも検討</h3>
                <p className="text-warm-600 leading-relaxed">東山線で栄・名古屋駅まで数分です。千種エリアと合わせて市内中心部のスタジオも比較のうえご検討ください。</p>
              </div>
            </div></div></section>
        <section className="py-16 bg-warm-50" id="trial-guide"><div className="max-w-4xl mx-auto px-6 lg:px-8"><h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">体験レッスン当日の持ち物・服装ガイド</h2><div className="bg-warm-50 rounded-lg p-8 border border-warm-200"><div className="grid grid-cols-1 md:grid-cols-2 gap-8"><div><h3 className="text-lg font-bold text-warm-900 mb-4">必須の持ち物</h3><ul className="space-y-3 text-warm-600"><li className="flex items-start"><span className="text-warm-400 mr-2 mt-0.5">&#9679;</span><span><strong>動きやすいウェア</strong>：Tシャツ＋レギンスが定番です。</span></li><li className="flex items-start"><span className="text-warm-400 mr-2 mt-0.5">&#9679;</span><span><strong>飲み物（水500ml程度）</strong>：水分補給に必要です。</span></li><li className="flex items-start"><span className="text-warm-400 mr-2 mt-0.5">&#9679;</span><span><strong>フェイスタオル</strong>：汗拭き用です。</span></li><li className="flex items-start"><span className="text-warm-400 mr-2 mt-0.5">&#9679;</span><span><strong>靴下（滑り止め付き推奨）</strong>：マシンピラティスでは、着用が必須のスタジオが多くあります。</span></li></ul></div><div><h3 className="text-lg font-bold text-warm-900 mb-4">服装のポイント</h3><ul className="space-y-3 text-warm-600"><li className="flex items-start"><span className="text-warm-400 mr-2 mt-0.5">&#9679;</span><span><strong>伸縮性のある素材</strong>をお選びください。</span></li><li className="flex items-start"><span className="text-warm-400 mr-2 mt-0.5">&#9679;</span><span><strong>体のラインが見える服</strong>がフォーム確認に効果的です。</span></li><li className="flex items-start"><span className="text-warm-400 mr-2 mt-0.5">&#9679;</span><span><strong>ウェアレンタル</strong>があるスタジオもあります。</span></li><li className="flex items-start"><span className="text-warm-400 mr-2 mt-0.5">&#9679;</span><span><strong>アクセサリー類は外して</strong>おくことをおすすめします。</span></li></ul></div></div><div className="mt-6 p-4 bg-white rounded border border-warm-200"><p className="text-sm text-warm-600"><strong>千種エリアの豆知識：</strong>千種は名古屋の東部に位置する文教地区です。覚王山・池下・今池など個性的な街が連なるエリアで、おしゃれなカフェやギャラリーも点在しています。レッスン後に街歩きを楽しむのもおすすめです。</p></div></div></div></section>
        <section className="py-16 bg-white" id="how-to-choose"><div className="max-w-4xl mx-auto px-6 lg:px-8"><h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">失敗しないスタジオの選び方</h2><div className="space-y-8"><div className="bg-white rounded-lg p-6 border border-warm-200"><div className="flex items-center mb-4"><span className="bg-warm-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">1</span><h3 className="text-xl font-bold text-warm-900">目的を明確にする</h3></div><p className="text-warm-600 leading-relaxed">ダイエット、姿勢改善、体幹強化など目的によって最適なスタジオは変わります。</p></div><div className="bg-white rounded-lg p-6 border border-warm-200"><div className="flex items-center mb-4"><span className="bg-warm-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">2</span><h3 className="text-xl font-bold text-warm-900">予算を決める</h3></div><p className="text-warm-600 leading-relaxed">千種のグループレッスンは月4回8,500円〜です。入会金やキャンペーンもご確認ください。</p></div><div className="bg-white rounded-lg p-6 border border-warm-200"><div className="flex items-center mb-4"><span className="bg-warm-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">3</span><h3 className="text-xl font-bold text-warm-900">体験レッスンに行く</h3></div><p className="text-warm-600 leading-relaxed">複数のスタジオで体験レッスンを受けて比較することをおすすめします。</p></div><div className="bg-white rounded-lg p-6 border border-warm-200"><div className="flex items-center mb-4"><span className="bg-warm-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">4</span><h3 className="text-xl font-bold text-warm-900">通いやすさを確認する</h3></div><p className="text-warm-600 leading-relaxed">自宅や職場からの距離、駅からの徒歩時間をご確認ください。継続するには通いやすさが最も重要です。</p></div></div></div></section>
        <section className="py-16 bg-warm-50" id="faq"><div className="max-w-4xl mx-auto px-6 lg:px-8"><h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">よくある質問</h2><div className="space-y-6">{faqs.map((faq, index) => (<div key={index} className="border border-warm-200 rounded-lg overflow-hidden"><details className="group"><summary className="flex items-center justify-between p-6 cursor-pointer hover:bg-warm-50 transition"><h3 className="font-bold text-warm-900 pr-4">【質問{index + 1}】{faq.question}</h3><svg className="w-5 h-5 text-warm-400 group-open:rotate-180 transition-transform flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"/></svg></summary><div className="px-6 pb-6 text-warm-600 leading-relaxed">{faq.answer}</div></details></div>))}</div></div></section>
        <section className="py-16 bg-white" id="summary"><div className="max-w-4xl mx-auto px-6 lg:px-8"><h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-6 text-center">まとめ</h2><p className="text-warm-600 leading-relaxed mb-6">本ページでは、千種エリアのおすすめピラティススタジオについてご紹介しました。</p><p className="text-warm-600 leading-relaxed mb-6">本ページでは、千種にあるピラティススタジオから選んだスタジオを掲載しています。スタジオ選びの際の候補としてご活用ください。</p><p className="text-warm-600 leading-relaxed mb-6">本ページの情報を、スタジオ選びにお役立てください。</p><p className="text-warm-700 font-medium text-center">本ページが、ピラティススタジオ選びの参考になれば幸いです。</p></div></section>
        <section className="py-16 bg-warm-800 text-white" id="contact"><div className="max-w-4xl mx-auto px-6 lg:px-8 text-center"><h2 className="text-2xl md:text-3xl font-bold mb-4">体験レッスンのご予約</h2><p className="text-warm-200 mb-8 leading-relaxed">体験レッスンは0円〜8,800円です（2026年12月31日確認）。<br />まずは体験レッスンへの参加をおすすめします。</p><Link href="/#studios" className="inline-block bg-white text-warm-800 px-10 py-4 text-sm font-bold uppercase tracking-wider hover:bg-warm-100 transition-all rounded">おすすめスタジオ一覧に戻る</Link></div></section>
      </main>
      {/* AIスタジオ相談（遅延ロード・エリア自動セット） */}
      <ConsultantSection areaKey="chikusa" areaName="千種" />

      <RelatedAreas currentSlug="chikusa" />
      <SiteFooter />
      <Script src="https://unpkg.com/lucide@latest" strategy="lazyOnload" />
    </>
  )
}

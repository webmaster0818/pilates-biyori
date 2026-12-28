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
  alternates: { canonical: 'https://biyori-pilates.com/area/sakai/' },
  title: 'ピラティス堺おすすめ5選人気スタジオの料金プランの比較',
  description: '堺エリアのおすすめピラティススタジオ5選を比較しています。マシンピラティス、体験レッスン、料金相場、選び方まで詳しくご案内します。南海高野線「堺東駅」/ JR「堺市駅」周辺の初心者でも安心して通えるスタジオが見つかります。',
  keywords: 'ピラティス,堺,大阪府,スタジオ,おすすめ,マシンピラティス,体験レッスン,料金,比較',
}

const studios = [
  {
    name: 'ピラティスK 堺東店',
    officialUrl: 'https://t.afi-b.com/visit.php?a=O11543l-G384824n&p=E9887623',
    image: '/images/studios/pilates-k.webp',
    price: '月4回 13,420円（税込）',
    trial: '体験レッスン 0円',
    features: ['女性専用', '堺東駅徒歩1分', 'マシン専門', '体験無料'],
    description: '女性専用マシンピラティス専門スタジオです。南海高野線「堺東駅」より徒歩1分です。音楽に合わせた楽しいレッスンとボディメイクに特化したプログラムが充実しています。',
    access: '南海高野線「堺東駅」北西口 徒歩1分',
    address: '大阪府堺市堺区北瓦町2-4-16 堺富士ビル8F',
    popularPlan: { name: '人気プラン', description: '女性専用マシンピラティス専門スタジオです。南海高野線「堺東駅」より徒歩1分です。音楽に合', price: '月4回 13,420円（税込）' },
    options: ['月8回 16,170円／毎日2レッスン 18,920円（税込）', '施設維持費 月825円・入会時の初期費用 13,530円（税込）'],
    userProfile: { ageRange: '20代〜50代が中心', purpose: ['姿勢改善', 'ボディメイク', 'ダイエット', '健康維持'] },
    basicInfo: { hours: '公式サイトでご確認ください', closed: '不定休', facilities: ['リフォーマー', 'マット', '更衣室', 'ロッカー'] },
  },
  {
    name: 'スリールピラティス',
    price: 'パーソナル制（詳細は公式サイト）',
    trial: '体験レッスンあり',
    features: ['完全個室', '女性専用', '堺駅徒歩2分', 'マンツーマン'],
    description: '南海堺駅南口より徒歩2分の完全個室・女性専用マシンピラティススタジオです。マンツーマンのパーソナルトレーニング形式で初心者も安心です。',
    access: '南海本線「堺駅」南口 徒歩2分',
    address: '大阪府堺市堺区竜神橋町',
    popularPlan: { name: '人気プラン', description: '南海堺駅南口より徒歩2分の完全個室・女性専用マシンピラティススタジオです。マンツーマ', price: 'パーソナル制（詳細は公式サイト）' },
    options: ['体験レッスン', '月額プラン', '回数券', '入会金キャンペーン'],
    userProfile: { ageRange: '20代〜50代が中心', purpose: ['姿勢改善', 'ボディメイク', 'ダイエット', '健康維持'] },
    basicInfo: { hours: '公式サイトでご確認ください', closed: '不定休', facilities: ['リフォーマー', 'マット', '更衣室', 'ロッカー'] },
  },
  {
    name: 'Ciao! Pilates アクロスモール泉北店',
    price: '月額制（詳細は公式サイト）',
    trial: '体験レッスンあり',
    features: ['女性専用', '加圧BFR', 'マシンピラティス', 'アクロスモール内'],
    description: '女性専用のマシンピラティススタジオです。加圧BFRを組み合わせた独自のプログラムでエクササイズ効果を高めます。',
    access: '泉北高速鉄道「光明池駅」徒歩圏内（アクロスモール泉北内）',
    address: '大阪府堺市南区 アクロスモール泉北内',
    popularPlan: { name: '人気プラン', description: '女性専用のマシンピラティススタジオです。加圧BFRを組み合わせた独自のプログラムでエ', price: '月額制（詳細は公式サイト）' },
    options: ['体験レッスン', '月額プラン', '回数券', '入会金キャンペーン'],
    userProfile: { ageRange: '20代〜50代が中心', purpose: ['姿勢改善', 'ボディメイク', 'ダイエット', '健康維持'] },
    basicInfo: { hours: '公式サイトでご確認ください', closed: '不定休', facilities: ['リフォーマー', 'マット', '更衣室', 'ロッカー'] },
  },
  {
    name: 'Rintosull（リントスル）堺東店',
    officialUrl: 'https://af.moshimo.com/af/c/click?a_id=5718892&p_id=5919&pc_id=16494&pl_id=75683',
    image: '/images/studios/rintosull.webp',
    price: '月4回 8,800円〜（税込）',
    trial: '体験会 0円',
    features: ['低価格', 'LAVA相互利用', '堺東駅徒歩30秒', 'マシン専門'],
    description: 'ホットヨガLAVAの姉妹ブランドです。堺東駅から徒歩30秒の好立地です。月4回8,800円〜と低価格で系列全店の通い放題は16,800円（税込）です。',
    access: '南海高野線「堺東駅」徒歩30秒',
    address: '大阪府堺市堺区北瓦町2-4-12岡本ビル6F',
    popularPlan: { name: '人気プラン', description: 'ホットヨガLAVAの姉妹ブランドです。堺東駅から徒歩30秒の好立地です。月4回8,800', price: '月4回 8,800円〜' },
    options: ['1店舗通い放題 13,800円／系列全店通い放題 16,800円（税込）', '運営管理費 月680円（税込）'],
    userProfile: { ageRange: '20代〜50代が中心', genderRatio: '女性100%（女性専用）', purpose: ['姿勢改善', 'ボディメイク', 'ダイエット', '健康維持'] },
    basicInfo: { hours: '公式サイトでご確認ください', closed: '不定休', facilities: ['リフォーマー', 'マット', '更衣室', 'ロッカー'] },
  },
  {
    name: 'Pilates Studio Lusso',
    price: 'パーソナル制（詳細は公式サイト）',
    trial: '体験レッスンあり',
    features: ['完全予約制', '女性専用', 'マンツーマン', '鍼灸院併設'],
    description: '完全予約制の女性専用スタジオです。マシンを使用したマンツーマンプライベートレッスンです。鍼灸院が併設されており体のトータルケアが可能です。',
    access: '堺市北区（詳細は公式サイトでご確認ください）',
    address: '大阪府堺市北区（詳細は公式サイトでご確認ください）',
    popularPlan: { name: '人気プラン', description: '完全予約制の女性専用スタジオです。マシンを使用したマンツーマンプライベートレッスンです。', price: 'パーソナル制（詳細は公式サイト）' },
    options: ['体験レッスン', '月額プラン', '回数券', '入会金キャンペーン'],
    userProfile: { ageRange: '20代〜50代が中心', purpose: ['姿勢改善', 'ボディメイク', 'ダイエット', '健康維持'] },
    basicInfo: { hours: '公式サイトでご確認ください', closed: '不定休', facilities: ['リフォーマー', 'マット', '更衣室', 'ロッカー'] },
  }
]

const faqs = [
  { question: 'ピラティス初心者でも大丈夫ですか？', answer: '問題ありません。堺エリアのスタジオはほとんどが初心者歓迎です。体験レッスンから気軽に始められます。' },
  { question: 'マットピラティスとマシンピラティスの違いは？', answer: 'マットは自重エクササイズ、マシンはリフォーマー等の専用マシンを使用しています。マシンは負荷を調整しやすく、初心者におすすめです。' },
  { question: '堺のピラティスの料金相場は？', answer: 'マシンのグループの月4回は、Rintosull 堺東店が8,800円、ピラティスK 堺東店が13,420円です（税込・各公式・2026年12月28日確認）。1店舗の通い放題は Rintosull が13,800円です。' },
  { question: 'どのくらいの頻度で通えばいいですか？', answer: '初心者は週1〜2回がおすすめです。慣れてきたら週2〜3回が目安です。大切なのは継続することです。' },
  { question: 'ピラティスで痩せますか？', answer: 'インナーマッスルを鍛えることで基礎代謝が上がり、太りにくい体質づくりにつながります。2〜3ヶ月の継続が大切です。' },
  { question: '体験レッスンは何を持っていけばいいですか？', answer: '動きやすい服装と飲み物があれば問題ありません。靴下（滑り止め付き推奨）も用意しておくと安心です。' },
  { question: 'ピラティスとヨガの違いは何ですか？', answer: 'ピラティスは体幹強化・姿勢改善に特化しています。ヨガは柔軟性とリラックス重視です。目的に合わせてお選びください。' },
  { question: '男性でも通えるスタジオはありますか？', answer: '堺エリアには男性利用可のスタジオもあります。各スタジオの詳細は公式サイトでご確認ください。' },
  { question: '無料で体験できるスタジオは？', answer: 'ピラティスK 堺東店の体験レッスンと、Rintosull 堺東店の体験会が0円です（各公式・2026年12月28日確認）。' },
  { question: 'ピラティスはどのくらいで効果が出ますか？', answer: '2ヶ月を過ぎた頃から効果を実感される方が多くなっています。最低2ヶ月は継続することをおすすめします。' },
]

export default function SakaiPage() {
  return (
    <>
      <FAQSchema faqs={faqs} />
      <Navigation />
      <BreadcrumbSchema items={[
        { name: 'ホーム', url: 'https://biyori-pilates.com/' },
        { name: '地域別', url: 'https://biyori-pilates.com/area/' },
        { name: '堺', url: 'https://biyori-pilates.com/area/sakai/' },
      ]} />
      <main className="pt-20 bg-white">
        <section className="bg-gradient-to-br from-warm-50 to-warm-100 py-12 md:py-16">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="text-warm-400 text-xs mb-2">更新日 @2026年12月28日</p>
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-warm-900 mb-4">ピラティス堺おすすめ5選<br className="hidden md:block" />人気スタジオの料金プランの比較</h1>
          </div>
        </section>
        <section className="bg-white py-3 border-b border-warm-100">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <nav className="text-sm text-warm-400">
              <Link href="/" className="hover:text-warm-800 transition">ホーム</Link>{' > '}<Link href="/area/" className="hover:text-warm-800 transition">地域別</Link>{' > '}<span className="text-warm-600">堺</span>
            </nav>
          </div>
        </section>
        <section className="py-8 bg-white" id="quick-table"><div className="max-w-5xl mx-auto px-6 lg:px-8"><h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-4 text-center">堺のピラティス早見表（料金・体験・場所）</h2><div className="bg-warm-50 border-l-4 border-warm-700 p-4 mb-5 text-sm text-warm-800 leading-relaxed space-y-2"><p className="font-bold">料金の答え（2026年12月28日に各公式ページで確認）</p><p>公式で料金を確認できた店のうち、堺で月額が一番低いのは、堺東駅から徒歩30秒の <strong>Rintosull 堺東店で、マシンのグループが月4回 8,800円</strong>（税込）です。1店舗の通い放題は 13,800円（税込）です。</p><p>堺東駅から徒歩1分のピラティスK 堺東店は月4回 13,420円・月8回 16,170円（税込）です。体験はどちらも0円です。</p></div>
          <div className="overflow-x-auto"><table className="w-full min-w-[760px] text-sm border-collapse"><thead><tr className="bg-warm-800 text-white"><th className="px-4 py-3 text-left whitespace-nowrap">スタジオ</th><th className="px-4 py-3 text-left whitespace-nowrap">体験</th><th className="px-4 py-3 text-left whitespace-nowrap">月額・回数の料金</th><th className="px-4 py-3 text-left whitespace-nowrap">形式</th><th className="px-4 py-3 text-left whitespace-nowrap">場所・営業時間</th></tr></thead><tbody>
            <tr className="border-b border-warm-200"><td className="px-4 py-3 font-medium">Rintosull 堺東店</td><td className="px-4 py-3">0円（体験会）</td><td className="px-4 py-3">月4回 8,800円／1店舗通い放題 13,800円／系列全店通い放題 16,800円（税込）。別に運営管理費 月680円</td><td className="px-4 py-3">マシンのグループ・女性専用</td><td className="px-4 py-3">堺東駅 北西口 徒歩30秒／月〜金 8:50〜22:10・土祝 7:30〜19:10・日曜と第4水曜休</td></tr>
            <tr className="border-b border-warm-200 bg-warm-50"><td className="px-4 py-3 font-medium">ピラティスK 堺東店</td><td className="px-4 py-3">0円</td><td className="px-4 py-3">月4回 13,420円／月8回 16,170円／毎日2レッスン 18,920円（税込）。別に施設維持費 月825円</td><td className="px-4 py-3">マシンのグループ・女性専用</td><td className="px-4 py-3">堺東駅 北西口 徒歩1分／火・金 10:00〜15:00／17:30〜22:00、水 10:00〜14:00／17:30〜22:00、木 17:30〜22:00、土・祝 10:00〜18:30、日 10:00〜17:30・月曜休</td></tr>
          </tbody></table></div>
          <p className="text-xs text-warm-500 mt-3 leading-relaxed">スリールピラティス・Ciao! Pilates・Pilates Studio Lusso は、今回公式ページで料金を確認できなかったため、表に入れていません。出典：<a href="https://rintosull.jp/shop/osaka/sakaihigashi/" target="_blank" rel="noopener noreferrer" className="underline">Rintosull 堺東店</a>／<a href="https://pilates-k.jp/studio/osaka/sakaihigashi" target="_blank" rel="noopener noreferrer" className="underline">ピラティスK 堺東店</a></p>
        </div></section>

        <TableOfContents areaName="堺" studioNames={[...studios].sort((a,b)=>(((b as any).officialUrl||'').includes('felmat')?1:0)-(((a as any).officialUrl||'').includes('felmat')?1:0)).map((s) => s.name)} />
        <section className="py-12 bg-white">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="text-warm-600 leading-relaxed mb-8">本ページでは、堺エリアでおすすめのピラティススタジオ5選をまとめました。</p>
            <div className="bg-warm-50 border-l-4 border-warm-400 p-6 mb-8">
              <h2 className="text-lg font-bold text-warm-900 mb-4">このような方におすすめです</h2>
              <ul className="space-y-2 text-warm-700">
                <li className="flex items-start"><span className="text-warm-400 mr-2">✓</span><span>堺でピラティススタジオを探している</span></li>
                <li className="flex items-start"><span className="text-warm-400 mr-2">✓</span><span>マシンピラティスを体験してみたい</span></li>
                <li className="flex items-start"><span className="text-warm-400 mr-2">✓</span><span>無料体験や格安体験のスタジオを知りたい</span></li>
                <li className="flex items-start"><span className="text-warm-400 mr-2">✓</span><span>南海高野線「堺東駅」/ JR「堺市駅」から通いやすいスタジオがいい</span></li>
                <li className="flex items-start"><span className="text-warm-400 mr-2">✓</span><span>料金プランを比較したい</span></li>
              </ul>
            </div>
            <p className="text-warm-600 leading-relaxed">以下では、各スタジオの料金・体験レッスン・特徴をご紹介します。</p>
          </div>
        </section>
        <PriceComparisonTable studios={studios} areaName="堺" />
        <section className="py-16 bg-warm-50" id="studios">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">堺のおすすめピラティススタジオ5選</h2>
            <div className="space-y-8">{[...studios].sort((a,b)=>(((b as any).officialUrl||'').includes('felmat')?1:0)-(((a as any).officialUrl||'').includes('felmat')?1:0)).map((studio, index) => (<StudioCard key={index} studio={studio} index={index} />))}</div>
          </div>
        </section>
        <section className="py-16 bg-white" id="kodawari">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">目的別おすすめスタジオ</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="border border-warm-200 rounded-lg p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-warm-900 mb-4">料金重視</h3>
                <p className="text-warm-600 text-sm mb-4">料金重視で選ぶ方におすすめです。</p>
                <ul className="space-y-2 text-sm"><li className="text-warm-700">• Rintosull（月4回 8,800円〜）</li><li className="text-warm-700">• ピラティスK（月4回 13,420円）</li></ul>
              </div>
              <div className="border border-warm-200 rounded-lg p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-warm-900 mb-4">女性専用</h3>
                <p className="text-warm-600 text-sm mb-4">女性専用で選ぶ方におすすめです。</p>
                <ul className="space-y-2 text-sm"><li className="text-warm-700">• ピラティスK 堺東店</li><li className="text-warm-700">• スリールピラティス（完全個室）</li><li className="text-warm-700">• Ciao! Pilates</li></ul>
              </div>
              <div className="border border-warm-200 rounded-lg p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-warm-900 mb-4">駅近アクセス</h3>
                <p className="text-warm-600 text-sm mb-4">駅近アクセスで選ぶ方におすすめです。</p>
                <ul className="space-y-2 text-sm"><li className="text-warm-700">• Rintosull（堺東駅 徒歩30秒）</li><li className="text-warm-700">• ピラティスK（堺東駅 徒歩1分）</li><li className="text-warm-700">• スリールピラティス（堺駅 徒歩2分）</li></ul>
              </div>
            </div>
          </div>
        </section>
        <section className="py-16 bg-warm-50" id="price-market">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">堺のピラティス料金相場</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-sm border-collapse">
                <thead><tr className="bg-warm-800 text-white"><th className="px-4 py-3 text-left">種別</th><th className="px-4 py-3 text-left">料金相場</th></tr></thead>
                <tbody>
                  <tr className="border-b border-warm-200"><td className="px-4 py-3 font-medium">グループレッスン（月4回）</td><td className="px-4 py-3">8,800円〜13,420円</td></tr>
                  <tr className="border-b border-warm-200 bg-warm-50"><td className="px-4 py-3 font-medium">パーソナルレッスン</td><td className="px-4 py-3">各スタジオの公式サイトでご確認ください</td></tr>
                  <tr className="border-b border-warm-200"><td className="px-4 py-3 font-medium">体験レッスン</td><td className="px-4 py-3">無料（ピラティスK・Rintosull）</td></tr>
                </tbody>
              </table>
            </div>
            <p className="text-warm-600 mt-4 text-sm leading-relaxed">堺エリアは南海沿線の主要都市で、堺東駅周辺にスタジオが集中しています。大阪市内と比べて料金はリーズナブルで、女性専用の完全個室スタジオや鍼灸院併設スタジオなど個性的な選択肢が揃っています。</p>
          </div>
        </section>
        <section className="py-16 bg-white" id="cautions">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">堺でスタジオを選ぶ際の注意点</h2>
            <div className="space-y-6">
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">南海とJRで最寄り駅が異なる</h3>
                <p className="text-warm-600 leading-relaxed">堺エリアは南海堺東駅・南海堺駅・JR堺市駅など複数の主要駅があります。スタジオの最寄り駅を事前に確認し、自分の利用路線に合った立地をお選びください。</p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">泉北エリアも選択肢に入れよう</h3>
                <p className="text-warm-600 leading-relaxed">堺市南区の泉北ニュータウンエリアにもピラティススタジオがあります。車で通う方はアクロスモール泉北など駐車場完備の施設内スタジオも検討してみてください。</p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">女性専用スタジオが多い</h3>
                <p className="text-warm-600 leading-relaxed">堺エリアは女性専用スタジオが多い傾向です。Rintosull 堺東店も公式の店舗ページで「女性専用」と案内されています。男性の方は各スタジオの公式サイトで利用可否をご確認ください。</p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">近隣エリアも検討</h3>
                <p className="text-warm-600 leading-relaxed">天王寺やなんばエリアも電車で20分圏内です。通勤経路に合わせて広く検討すると選択肢が広がります。</p>
              </div>
            </div>
          </div>
        </section>
        <section className="py-16 bg-warm-50" id="trial-guide">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">体験レッスン当日の持ち物・服装ガイド</h2>
            <div className="bg-warm-50 rounded-lg p-8 border border-warm-200">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-lg font-bold text-warm-900 mb-4">必須の持ち物</h3>
                  <ul className="space-y-3 text-warm-600">
                    <li className="flex items-start"><span className="text-warm-400 mr-2 mt-0.5">&#9679;</span><span><strong>動きやすいウェア</strong>：Tシャツ＋レギンスが定番です。</span></li>
                    <li className="flex items-start"><span className="text-warm-400 mr-2 mt-0.5">&#9679;</span><span><strong>飲み物（水500ml程度）</strong>：水分補給に必要です。</span></li>
                    <li className="flex items-start"><span className="text-warm-400 mr-2 mt-0.5">&#9679;</span><span><strong>フェイスタオル</strong>：汗拭き用です。</span></li>
                    <li className="flex items-start"><span className="text-warm-400 mr-2 mt-0.5">&#9679;</span><span><strong>靴下（滑り止め付き推奨）</strong>：マシンピラティスでは、着用が必須のスタジオが多くあります。</span></li>
                  </ul>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-warm-900 mb-4">服装のポイント</h3>
                  <ul className="space-y-3 text-warm-600">
                    <li className="flex items-start"><span className="text-warm-400 mr-2 mt-0.5">&#9679;</span><span><strong>伸縮性のある素材</strong>をお選びください。</span></li>
                    <li className="flex items-start"><span className="text-warm-400 mr-2 mt-0.5">&#9679;</span><span><strong>体のラインが見える服</strong>がフォーム確認に効果的です。</span></li>
                    <li className="flex items-start"><span className="text-warm-400 mr-2 mt-0.5">&#9679;</span><span><strong>ウェアレンタル</strong>があるスタジオもあります。</span></li>
                    <li className="flex items-start"><span className="text-warm-400 mr-2 mt-0.5">&#9679;</span><span><strong>アクセサリー類は外して</strong>おくことをおすすめします。</span></li>
                  </ul>
                </div>
              </div>
              <div className="mt-6 p-4 bg-white rounded border border-warm-200">
                <p className="text-sm text-warm-600"><strong>堺エリアの豆知識：</strong>堺は南海沿線のベッドタウンで、堺東駅周辺にスタジオが集中しています。Rintosullは駅から徒歩30秒と駅から近い立地です。車で通う場合は駐車場の有無を事前にご確認ください。</p>
              </div>
            </div>
          </div>
        </section>
        <section className="py-16 bg-white" id="how-to-choose">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">失敗しないスタジオの選び方</h2>
            <div className="space-y-8">
              <div className="bg-white rounded-lg p-6 border border-warm-200"><div className="flex items-center mb-4"><span className="bg-warm-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">1</span><h3 className="text-xl font-bold text-warm-900">目的を明確にする</h3></div><p className="text-warm-600 leading-relaxed">ダイエット、姿勢改善、体幹強化など目的によって最適なスタジオは変わります。</p></div>
              <div className="bg-white rounded-lg p-6 border border-warm-200"><div className="flex items-center mb-4"><span className="bg-warm-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">2</span><h3 className="text-xl font-bold text-warm-900">予算を決める</h3></div><p className="text-warm-600 leading-relaxed">堺の料金相場はグループ月4回で8,800円〜13,420円です。入会金やキャンペーンもご確認ください。</p></div>
              <div className="bg-white rounded-lg p-6 border border-warm-200"><div className="flex items-center mb-4"><span className="bg-warm-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">3</span><h3 className="text-xl font-bold text-warm-900">体験レッスンに行く</h3></div><p className="text-warm-600 leading-relaxed">複数のスタジオで体験レッスンを受けて比較することをおすすめします。体験当日の入会で特典を用意しているスタジオもあります。</p></div>
              <div className="bg-white rounded-lg p-6 border border-warm-200"><div className="flex items-center mb-4"><span className="bg-warm-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">4</span><h3 className="text-xl font-bold text-warm-900">通いやすさを確認する</h3></div><p className="text-warm-600 leading-relaxed">自宅や職場からの距離、駅からの徒歩時間、営業時間をご確認ください。継続するには通いやすさが最も重要です。</p></div>
            </div>
          </div>
        </section>
        <section className="py-16 bg-warm-50" id="faq">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">よくある質問</h2>
            <div className="space-y-6">{faqs.map((faq, index) => (<div key={index} className="border border-warm-200 rounded-lg overflow-hidden"><details className="group"><summary className="flex items-center justify-between p-6 cursor-pointer hover:bg-warm-50 transition"><h3 className="font-bold text-warm-900 pr-4">【質問{index + 1}】{faq.question}</h3><svg className="w-5 h-5 text-warm-400 group-open:rotate-180 transition-transform flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"/></svg></summary><div className="px-6 pb-6 text-warm-600 leading-relaxed">{faq.answer}</div></details></div>))}</div>
          </div>
        </section>
        <section className="py-16 bg-white" id="summary">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-6 text-center">まとめ</h2>
            <p className="text-warm-600 leading-relaxed mb-6">本ページでは、堺エリアのおすすめピラティススタジオについてご紹介しました。</p>
            <p className="text-warm-600 leading-relaxed mb-6">本ページでは、堺にあるピラティススタジオから選んだスタジオを掲載しています。スタジオ選びの際の候補としてご活用ください。</p>
            <p className="text-warm-600 leading-relaxed mb-6">本ページの情報を、スタジオ選びにお役立てください。</p>
            <p className="text-warm-700 font-medium text-center">本ページが、ピラティススタジオ選びの参考になれば幸いです。</p>
          </div>
        </section>
        <section className="py-16 bg-warm-800 text-white" id="contact">
          <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
            <h2 className="text-2xl md:text-3xl font-bold mb-4">体験レッスンのご予約</h2>
            <p className="text-warm-200 mb-8 leading-relaxed">ピラティスK 堺東店と Rintosull 堺東店は、初回の体験が無料です。<br />まずは体験レッスンへの参加をおすすめします。</p>
            <Link href="/#studios" className="inline-block bg-white text-warm-800 px-10 py-4 text-sm font-bold uppercase tracking-wider hover:bg-warm-100 transition-all rounded">おすすめスタジオ一覧に戻る</Link>
          </div>
        </section>
      </main>
      {/* AIスタジオ相談（遅延ロード・エリア自動セット） */}
      <ConsultantSection areaKey="sakai" areaName="堺" />

            {/* boost-p1-izumi-202607 */}
            <div className="my-8 bg-white border border-warm-200 p-5">
              <p className="text-xs text-warm-400 uppercase tracking-[0.15em] mb-2">近隣エリア</p>
              <p className="text-sm text-warm-700 font-light leading-relaxed">
                近隣の<Link href="/area/izumi/" className="text-warm-800 underline decoration-warm-300 hover:text-warm-900">和泉中央エリアのピラティススタジオ比較</Link>もあわせて検討できます。無料体験・料金・アクセスをまとめて確認できます。
              </p>
            </div>
      <RelatedAreas currentSlug="sakai" />
      <SiteFooter />
      <Script src="https://unpkg.com/lucide@latest" strategy="lazyOnload" />
    </>
  )
}

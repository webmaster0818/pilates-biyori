import Link from 'next/link'
import { Navigation } from '@/components/Navigation'
import { SiteFooter } from '@/components/SiteFooter'
import { StudioCard } from '@/components/StudioCard'
import { RelatedAreas } from '@/components/RelatedAreas'
import { TableOfContents } from '@/components/TableOfContents'
import { PriceComparisonTable } from '@/components/PriceComparisonTable'
import { AreaMarketComparison } from '@/components/AreaMarketComparison'
import { FAQSchema } from '@/components/FAQSchema'
import { BreadcrumbSchema } from '@/components/BreadcrumbSchema'
import { areaStudios } from '@/data/area-studios'
import ConsultantSection from '@/components/ConsultantSection'

export const metadata = {
  alternates: { canonical: 'https://biyori-pilates.com/area/hankyu-itami/' },
  title: 'ピラティス阪急伊丹おすすめスタジオ｜料金プランの比較',
  description: '阪急伊丹（兵庫県）のおすすめピラティススタジオを比較しています。阪急伊丹駅周辺の料金相場、マシン・パーソナル・女性専用の特徴、体験レッスン情報をまとめて掲載しています。',
  keywords: 'ピラティス,阪急伊丹,兵庫県,スタジオ,おすすめ,マシンピラティス,体験レッスン,料金,比較',
}

const faqs = [
  {
    question: '阪急伊丹でピラティス、いくらから始められる？',
    answer: 'グループはスターピラティス阪急伊丹駅前スタジオが月2回 5,500円・月4回 8,800円です。マンツーマンはネコノビが月4回 20,000円、Pilates Mee が月4回 39,600円、ラピラティスが月4回 40,000円です（2026年12月26日・各公式サイトで確認）。',
  },
  {
    question: '阪急伊丹の駅近でおすすめのスタジオは？',
    answer: 'スターピラティスが阪急伊丹駅2階の東通路直結、ネコノビとラピラティスが徒歩1分、Pilates Mee・emovere・REVEARTH が徒歩3分です。Rintosull はJR伊丹駅直結のイオンモール伊丹にあります。',
  },
  {
    question: '阪急伊丹でマシンピラティスができるスタジオは？',
    answer: 'はい、阪急伊丹にもマシンピラティス（リフォーマー）対応のスタジオがあります。本ページの料金比較表で「マシン」マーク付きのスタジオが該当します。マシンピラティスは初心者でも正しいフォームで効率よくトレーニングできるのが魅力です。',
  },
  {
    question: '阪急伊丹に体験レッスン無料スタジオはある？',
    answer: 'Pilates Mee 伊丹店、emovere、Rintosull イオンモール伊丹店の体験は0円です。REVEARTH PILATES もグランドオープンキャンペーンで体験0円です。スターピラティスは1,100円、ネコノビとラピラティスは3,000円です（2026年12月26日確認・emovere は店舗回答）。',
  },
  {
    question: '阪急伊丹近隣のエリアは？',
    answer: '阪急伊丹周辺の都道府県内には他にもピラティススタジオがあります。本ページ下部の「関連エリア」セクションから近隣エリアの情報もご覧いただけます。複数エリアを比較して、ご自身に合うスタジオをお探しください。',
  },
]

export default function Page() {
  const area = areaStudios['hankyu-itami']
  if (!area) return null
  const studios = area.studios

  return (
    <>
      <FAQSchema faqs={faqs} />
      <BreadcrumbSchema items={[
        { name: 'ホーム', url: 'https://biyori-pilates.com/' },
        { name: '地域別', url: 'https://biyori-pilates.com/area/' },
        { name: '阪急伊丹', url: 'https://biyori-pilates.com/area/hankyu-itami/' },
      ]} />
      <Navigation />

      <main className="pt-20 bg-white">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-warm-50 to-warm-100 py-12 md:py-16">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="text-warm-400 text-xs mb-2">更新日 @2026年12月26日</p>
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-warm-900 mb-4">
              ピラティス阪急伊丹おすすめスタジオ<br className="hidden md:block" />
              人気スタジオの料金プランの比較
            </h1>
            <p className="text-warm-700 text-sm md:text-base leading-relaxed mt-4">
              阪急伊丹線の阪急伊丹は兵庫県伊丹市の中心駅です。駅直結・徒歩1〜3分にリフォーマー専門の低価格スタジオから整体融合、全国チェーン、完全個室まで揃う充実エリアです。主要駅は阪急伊丹駅です。本ページでは阪急伊丹エリアで公式情報をもとに比較できるピラティススタジオをまとめました。
            </p>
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
              <span className="text-warm-600">阪急伊丹</span>
            </nav>
          </div>
        </section>

        <section className="bg-white pt-6"><div className="max-w-4xl mx-auto px-6 lg:px-8"><p className="border border-warm-300 bg-warm-50 px-4 py-3 text-sm text-warm-800 leading-relaxed">🔀 このページは<strong>阪急伊丹駅から歩けるスタジオ</strong>に絞った料金一覧です。JR伊丹駅直結のRintosull イオンモール伊丹店の料金・駐車場、伊丹市全体の比較は<Link href="/area/itami/" className="underline decoration-warm-400 hover:text-warm-900 font-medium">伊丹のピラティス比較</Link>（主ページ）をご覧ください。</p></div></section>
        <section className="py-8 bg-white" id="quick-table"><div className="max-w-5xl mx-auto px-6 lg:px-8"><h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-4 text-center">阪急伊丹駅のピラティス早見表（料金・体験・場所）</h2><div className="bg-warm-50 border-l-4 border-warm-700 p-4 mb-5 text-sm text-warm-800 leading-relaxed space-y-2"><p className="font-bold">料金の答え（2026年12月26日に各公式ページで確認）</p><p>月額がいちばん低いのは、駅2階の東通路直結の<strong>スターピラティス（月2回 5,500円・月4回 8,800円）</strong>です。</p><p>マンツーマンの月4回は ネコノビ <strong>20,000円</strong>、Pilates Mee 39,600円、ラピラティス 40,000円です。</p><p>体験は Pilates Mee・emovere・Rintosull・REVEARTH が0円、スターピラティスが1,100円です。</p></div>
        <div className="overflow-x-auto"><table className="w-full text-sm border-collapse"><thead><tr className="bg-warm-800 text-white"><th className="px-4 py-3 text-left whitespace-nowrap">スタジオ</th><th className="px-4 py-3 text-left whitespace-nowrap">体験</th><th className="px-4 py-3 text-left whitespace-nowrap">月額・回数の料金</th><th className="px-4 py-3 text-left whitespace-nowrap">形式</th><th className="px-4 py-3 text-left whitespace-nowrap">場所・営業時間</th></tr></thead><tbody>
<tr className="border-b border-warm-200"><td className="px-4 py-3 font-medium">スターピラティス 阪急伊丹駅前スタジオ</td><td className="px-4 py-3">1,100円（公式トップに550円のキャンペーン表記あり）</td><td className="px-4 py-3">月2回 5,500円・月4回 8,800円（登録料 5,500円・追加 2,200円/回）</td><td className="px-4 py-3">マシン・グループ30分・女性専用</td><td className="px-4 py-3">2階東通路直結／平日 10〜20時・土日祝 10〜15時</td></tr><tr className="border-b border-warm-200 bg-warm-50"><td className="px-4 py-3 font-medium">姿勢改善専門スタジオ ネコノビ</td><td className="px-4 py-3">3,000円</td><td className="px-4 py-3">月1回 6,600円・月2回 12,000円・月4回 20,000円／1回 7,700円</td><td className="px-4 py-3">マシン・マット・整体の個別</td><td className="px-4 py-3">阪急伊丹駅 徒歩1分</td></tr><tr className="border-b border-warm-200"><td className="px-4 py-3 font-medium">ラピラティス伊丹店</td><td className="px-4 py-3">3,000円</td><td className="px-4 py-3">月1回 12,000円・月2回 22,000円・月4回 40,000円</td><td className="px-4 py-3">整体＋マシンの個別・女性専用</td><td className="px-4 py-3">徒歩1分／中央1-5-5 ボントンビル</td></tr><tr className="border-b border-warm-200 bg-warm-50"><td className="px-4 py-3 font-medium">Pilates Mee 伊丹店</td><td className="px-4 py-3">0円</td><td className="px-4 py-3">セミパーソナル 月2回 11,000円・月4回 19,800円・通い放題 37,500円／パーソナル 月4回 39,600円</td><td className="px-4 py-3">マシン（最大3名・個別）</td><td className="px-4 py-3">阪急 徒歩3分・JR 徒歩7分</td></tr><tr className="border-b border-warm-200"><td className="px-4 py-3 font-medium">emovere（エモベーレ）</td><td className="px-4 py-3">0円</td><td className="px-4 py-3">25分 月2回 8,000円〜／50分 月2回 15,200円〜／グループ 月2回 6,200円〜（店舗回答・2026年10月）</td><td className="px-4 py-3">マシン＋トレーニング</td><td className="px-4 py-3">阪急伊丹駅 徒歩3分</td></tr><tr className="border-b border-warm-200 bg-warm-50"><td className="px-4 py-3 font-medium">REVEARTH PILATES</td><td className="px-4 py-3">0円（グランドオープンキャンペーン）</td><td className="px-4 py-3">1回 9,000円・8回券 69,200円・16回券 132,800円・24回券 190,800円</td><td className="px-4 py-3">マシン・個室の個別・女性専用</td><td className="px-4 py-3">阪急伊丹駅 徒歩3分／中央4-4-8</td></tr><tr className="border-b border-warm-200"><td className="px-4 py-3 font-medium">Rintosull イオンモール伊丹店</td><td className="px-4 py-3">0円</td><td className="px-4 py-3">月4回 8,800円・通い放題 13,800円（運営管理費 月680円）</td><td className="px-4 py-3">マシン・グループ・女性専用</td><td className="px-4 py-3">JR伊丹駅 デッキ直結1分（JR側の店です）</td></tr>
</tbody></table></div>
        <p className="text-xs text-warm-500 mt-3 leading-relaxed">税込の金額です（emovere のみ店舗からの回答）。JR伊丹側も含めた市内全体の比較は<Link href="/area/itami/" className="underline">伊丹のピラティス</Link>をご覧ください。出典：<a href="https://starpilates.jp/itami/" target="_blank" rel="noopener noreferrer" className="underline">スターピラティス</a>／<a href="https://nekonobi.online/" target="_blank" rel="noopener noreferrer" className="underline">ネコノビ</a>／<a href="https://la-pilates.jp/studio/itami/" target="_blank" rel="noopener noreferrer" className="underline">ラピラティス</a>／<a href="https://m-pilates.com/" target="_blank" rel="noopener noreferrer" className="underline">Pilates Mee</a>／<a href="https://revearth-pilates.com/" target="_blank" rel="noopener noreferrer" className="underline">REVEARTH</a>／<a href="https://rintosull.jp/shop/hyogo/aeon_itami/" target="_blank" rel="noopener noreferrer" className="underline">Rintosull</a>。料金やキャンペーンは変わることがあるため、申し込む前に公式サイトでご確認ください。</p></div></section>
        <TableOfContents areaName="阪急伊丹" studioNames={[...studios].sort((a,b)=>(((b as any).officialUrl||'').includes('felmat')?1:0)-(((a as any).officialUrl||'').includes('felmat')?1:0)).map((s) => s.name)} />

        {/* Introduction */}
        <section className="py-12 bg-white">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="text-warm-600 leading-relaxed mb-6">
              本ページでは、阪急伊丹エリアのピラティススタジオをまとめてご紹介します。
            </p>
            <div className="bg-warm-50 border-l-4 border-warm-400 p-6 mb-8">
              <h2 className="text-lg font-bold text-warm-900 mb-4">このような方におすすめです</h2>
              <ul className="space-y-2 text-warm-700">
                <li className="flex items-start"><span className="text-warm-400 mr-2">✓</span><span>阪急伊丹でピラティススタジオを探している</span></li>
                <li className="flex items-start"><span className="text-warm-400 mr-2">✓</span><span>マシンピラティスを体験してみたい</span></li>
                <li className="flex items-start"><span className="text-warm-400 mr-2">✓</span><span>体験レッスンが受けられるスタジオを知りたい</span></li>
                <li className="flex items-start"><span className="text-warm-400 mr-2">✓</span><span>阪急伊丹駅付近で通いやすいスタジオを探している</span></li>
                <li className="flex items-start"><span className="text-warm-400 mr-2">✓</span><span>料金プランを比較したい</span></li>
              </ul>
            </div>
            <p className="text-warm-600 leading-relaxed">以下では、各スタジオの料金・体験レッスン・特徴をご紹介します。</p>
          </div>
        </section>

        <PriceComparisonTable studios={studios} areaName="阪急伊丹" />
        <AreaMarketComparison studios={studios} areaName="阪急伊丹" />

        {/* Studios List */}
        <section className="py-16 bg-warm-50" id="studios">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">
              阪急伊丹のおすすめピラティススタジオ
            </h2>
            <div className="space-y-8">
              {[...studios].sort((a,b)=>(((b as any).officialUrl||'').includes('felmat')?1:0)-(((a as any).officialUrl||'').includes('felmat')?1:0)).map((studio, index) => (
                <StudioCard key={index} studio={studio} index={index} />
              ))}
            </div>
          </div>
        </section>

        {/* Price Market */}
        <section className="py-16 bg-white" id="price-market"><div className="max-w-4xl mx-auto px-6 lg:px-8"><h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">阪急伊丹のピラティス料金（掲載店の公式料金）</h2>
        <div className="overflow-x-auto"><table className="w-full text-sm border-collapse"><thead><tr className="bg-warm-800 text-white"><th className="px-4 py-3 text-left whitespace-nowrap">種別</th><th className="px-4 py-3 text-left whitespace-nowrap">掲載店の公式料金</th></tr></thead><tbody>
<tr className="border-b border-warm-200"><td className="px-4 py-3 font-medium">グループ（月4回）</td><td className="px-4 py-3">8,800円（スターピラティス・Rintosull）</td></tr><tr className="border-b border-warm-200 bg-warm-50"><td className="px-4 py-3 font-medium">セミパーソナル（月4回）</td><td className="px-4 py-3">19,800円（Pilates Mee 最大3名）</td></tr><tr className="border-b border-warm-200"><td className="px-4 py-3 font-medium">マンツーマン（月4回）</td><td className="px-4 py-3">20,000円（ネコノビ）・39,600円（Pilates Mee）・40,000円（ラピラティス）</td></tr><tr className="border-b border-warm-200 bg-warm-50"><td className="px-4 py-3 font-medium">体験</td><td className="px-4 py-3">0円〜3,000円</td></tr>
</tbody></table></div>
        <p className="text-warm-600 mt-4 text-sm leading-relaxed">2026年12月26日に各公式サイトで確認した税込の金額です。</p></div></section>

        {/* How to Choose */}
        <section className="py-16 bg-warm-50" id="how-to-choose">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">
              阪急伊丹でピラティススタジオを選ぶポイント
            </h2>
            <div className="space-y-6">
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <div className="flex items-center mb-3">
                  <span className="bg-warm-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">1</span>
                  <h3 className="text-lg font-bold text-warm-900">目的を明確にする</h3>
                </div>
                <p className="text-warm-600 leading-relaxed">ダイエット・姿勢改善・体幹強化・肩こり腰痛改善など、目的に応じて最適なスタジオは変わります。阪急伊丹エリアにもマシン専門・女性専用・パーソナル特化など特徴の異なるスタジオがあるので、目的を整理してから選ぶのがおすすめです。</p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <div className="flex items-center mb-3">
                  <span className="bg-warm-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">2</span>
                  <h3 className="text-lg font-bold text-warm-900">通いやすさを最優先に</h3>
                </div>
                <p className="text-warm-600 leading-relaxed">阪急伊丹では阪急伊丹駅周辺にスタジオが集中しています。「駅から徒歩何分か」「自宅・職場からのアクセス」「営業時間が自分のライフスタイルに合うか」を必ずご確認ください。継続のしやすさが効果を大きく左右します。</p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <div className="flex items-center mb-3">
                  <span className="bg-warm-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">3</span>
                  <h3 className="text-lg font-bold text-warm-900">体験レッスンで実際に確認</h3>
                </div>
                <p className="text-warm-600 leading-relaxed">公式サイトの情報だけでなく、必ず体験レッスンに行ってスタジオの雰囲気・インストラクターとの相性・設備の清潔感をご確認ください。複数スタジオで体験して比較することをおすすめします。</p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <div className="flex items-center mb-3">
                  <span className="bg-warm-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">4</span>
                  <h3 className="text-lg font-bold text-warm-900">料金プランの内訳を確認</h3>
                </div>
                <p className="text-warm-600 leading-relaxed">月会費だけでなく、入会金・施設利用料・ウェアレンタル代などの追加費用も含めて比較することをおすすめします。阪急伊丹でも入会金無料キャンペーンを実施するスタジオがあるので、タイミングを見計らうのも有効です。</p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <div className="flex items-center mb-3">
                  <span className="bg-warm-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">5</span>
                  <h3 className="text-lg font-bold text-warm-900">マシンorマットを選ぶ</h3>
                </div>
                <p className="text-warm-600 leading-relaxed">初心者はマシンピラティス（リフォーマー）の方が正しいフォームを習得しやすいと言われています。マットは自重トレーニング中心で道具不要なため、自宅でも続けられます。目的に応じてお選びください。</p>
              </div>
            </div>
          </div>
        </section>

        {/* Access Guide */}
        <section className="py-16 bg-white" id="access">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">
              阪急伊丹のアクセス・通勤導線
            </h2>
            <div className="bg-warm-50 rounded-lg p-6 md:p-8 border border-warm-200">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white rounded-lg p-5 border border-warm-200">
                  <h3 className="font-bold text-warm-900 mb-3">主要駅</h3>
                  <p className="text-warm-700">阪急伊丹駅</p>
                  <p className="text-warm-500 text-xs mt-2">本ページのスタジオはこの駅周辺を中心に掲載しています。</p>
                </div>
                <div className="bg-white rounded-lg p-5 border border-warm-200">
                  <h3 className="font-bold text-warm-900 mb-3">徒歩・電車でのアクセス</h3>
                  <p className="text-warm-700 text-sm leading-relaxed">阪急伊丹駅周辺は徒歩圏内にスタジオが集まっています。仕事帰りや買い物のついでに通いやすいのが魅力です。詳しいアクセス情報は各スタジオの公式サイトでご確認ください。</p>
                </div>
                <div className="bg-white rounded-lg p-5 md:col-span-2 border border-warm-200">
                  <h3 className="font-bold text-warm-900 mb-3">車でのアクセス</h3>
                  <p className="text-warm-700 text-sm leading-relaxed">スタジオによっては駐車場が併設されていない場合もあります。車での来店を予定している方は、事前に駐車場の有無をスタジオに確認しておくと安心です。</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-16 bg-warm-50" id="faq">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">
              阪急伊丹のピラティスに関するよくある質問
            </h2>
            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <div key={index} className="border border-warm-200 rounded-lg overflow-hidden bg-white">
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
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-6 text-center">まとめ</h2>
            <p className="text-warm-600 leading-relaxed mb-6">
              今回は阪急伊丹（兵庫県）のおすすめピラティススタジオをご紹介しました。阪急伊丹エリアにはマシンピラティス専門・パーソナル・女性専用など、特徴の異なる選択肢があります。
            </p>
            <p className="text-warm-600 leading-relaxed mb-6">
              料金や設備はスタジオによって異なります。気になるスタジオがあれば、まずは公式サイトで最新情報を確認し、体験レッスンへの参加をご検討ください。
            </p>
            <p className="text-warm-700 font-medium text-center">本ページが、スタジオ選びの参考になれば幸いです。
            </p>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 bg-warm-800 text-white" id="contact">
          <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
            <h2 className="text-2xl md:text-3xl font-bold mb-4">体験レッスンのご予約</h2>
            <p className="text-warm-200 mb-8 leading-relaxed">
              阪急伊丹のスタジオで体験レッスンを実施中です。<br />
              体験レッスンへの参加をおすすめします。
            </p>
            <Link
              href="#studios"
              className="inline-block bg-white text-warm-800 px-10 py-4 text-sm font-bold uppercase tracking-wider hover:bg-warm-100 transition-all rounded"
            >
              おすすめスタジオ一覧に戻る
            </Link>
          </div>
        </section>
      </main>

      {/* AIスタジオ相談（遅延ロード・エリア自動セット） */}
      <ConsultantSection areaKey="hankyu-itami" areaName="阪急伊丹" />

      <RelatedAreas currentSlug="hankyu-itami" />
      <SiteFooter />
    </>
  )
}

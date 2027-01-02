import Link from 'next/link'
import { Navigation } from '@/components/Navigation'
import { SiteFooter } from '@/components/SiteFooter'
import { StudioCard } from '@/components/StudioCard'
import { RelatedAreas } from '@/components/RelatedAreas'
import { TableOfContents } from '@/components/TableOfContents'
import { PriceComparisonTable } from '@/components/PriceComparisonTable'
import { FAQSchema } from '@/components/FAQSchema'
import { BreadcrumbSchema } from '@/components/BreadcrumbSchema'
import { areaStudios } from '@/data/area-studios'
import ConsultantSection from '@/components/ConsultantSection'

export const metadata = {
  alternates: { canonical: 'https://biyori-pilates.com/area/kakamigahara/' },
  title: 'ピラティス各務原おすすめスタジオ｜料金プランの比較',
  description: '各務原（岐阜県）のピラティススタジオ3店を比較しています。Rintosull イオンモール各務原店は月4回8,800円、LIFEMAKE 各務原鵜沼店は月2回11,000円〜、ロイブ各務原店は月4回8,910円です。体験料金・場所・営業時間も掲載しています。',
  keywords: 'ピラティス,各務原,岐阜県,スタジオ,おすすめ,マシンピラティス,体験レッスン,料金,比較',
}

const faqs = [
  {
    question: '各務原でピラティス、いくらから始められる？',
    answer: '月額で一番低いのは、Rintosull イオンモール各務原店の月4回8,800円です（別途 運営管理費 月680円）。ホットヨガロイブ各務原店は月4回8,910円（別途 施設維持費 月825円）です。マンツーマンのLIFEMAKE 各務原鵜沼店は、30分が月2回11,000円・月4回22,000円、50分が月2回17,600円・月4回33,000円です（いずれも税込・2027年1月2日に各公式サイトで確認）。',
  },
  {
    question: '各務原の駅から歩いて通えるスタジオは？',
    answer: 'Rintosull イオンモール各務原店は名鉄各務原線の新加納駅から徒歩12分、ホットヨガロイブ各務原店はJR・名鉄の各務ヶ原駅から徒歩約12分です。LIFEMAKE 各務原鵜沼店は鵜沼羽場町にあり、店舗ページに最寄り駅からの徒歩分数の記載はありません。',
  },
  {
    question: '各務原でマシンピラティスができるスタジオは？',
    answer: 'Rintosull イオンモール各務原店（女性専用・グループ）と、LIFEMAKE 各務原鵜沼店（マンツーマン）です。ホットヨガロイブ各務原店はホットヨガのスタジオで、プログラムの一つにピラティスがあります。',
  },
  {
    question: '各務原に体験レッスン無料スタジオはある？',
    answer: 'Rintosull イオンモール各務原店の体験会と、ホットヨガロイブ各務原店の手ぶら体験が0円です。LIFEMAKE 各務原鵜沼店の体験（90分）は通常11,000円で、1月末まで先着10名は1,000円です（2027年1月2日に各公式サイトで確認）。',
  },
  {
    question: '各務原で車で通えるスタジオは？',
    answer: '3店とも無料の駐車場があります。Rintosullはイオンモール各務原、ホットヨガロイブはアピタ各務原店の駐車場を利用でき、LIFEMAKE 各務原鵜沼店は店舗前に2台分あります。',
  },
  {
    question: '各務原近隣のエリアは？',
    answer: '岐阜県内では、岐阜・大垣・多治見のページでもスタジオを紹介しています。複数のエリアを比較して、ご自身に合うスタジオをお探しください。',
  },
]

export default function Page() {
  const area = areaStudios['kakamigahara']
  if (!area) return null
  const studios = area.studios

  return (
    <>
      <FAQSchema faqs={faqs} />
      <BreadcrumbSchema items={[
        { name: 'ホーム', url: 'https://biyori-pilates.com/' },
        { name: '地域別', url: 'https://biyori-pilates.com/area/' },
        { name: '各務原', url: 'https://biyori-pilates.com/area/kakamigahara/' },
      ]} />
      <Navigation />

      <main className="pt-20 bg-white">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-warm-50 to-warm-100 py-12 md:py-16">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="text-warm-400 text-xs mb-2">更新日 @2027年01月02日</p>
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-warm-900 mb-4">
              ピラティス各務原おすすめスタジオ<br className="hidden md:block" />
              人気スタジオの料金プランの比較
            </h1>
            <p className="text-warm-700 text-sm md:text-base leading-relaxed mt-4">
              岐阜県南部、岐阜市と犬山市の間の航空産業の街です。掲載している3店は、イオンモール各務原、鵜沼羽場町、アピタ各務原店にあります。本ページでは各務原エリアで公式情報をもとに比較できるピラティススタジオをまとめました。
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
              <span className="text-warm-600">各務原</span>
            </nav>
          </div>
        </section>

        {/* 早見表（2027-01-02 に各公式ページで確認） */}
        <section className="py-8 bg-white" id="quick-table"><div className="max-w-5xl mx-auto px-6 lg:px-8"><h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-4 text-center">各務原のピラティス早見表（料金・体験・場所）</h2><div className="bg-warm-50 border-l-4 border-warm-700 p-4 mb-5 text-sm text-warm-800 leading-relaxed space-y-2"><p className="font-bold">料金の答え（2027年1月2日に各公式ページで確認）</p><p>月額が一番低いのは、<strong>Rintosull イオンモール各務原店のマシンのグループで、月4回 8,800円</strong>です（税込・女性専用）。マンツーマンで受けるなら、<strong>LIFEMAKE 各務原鵜沼店が30分 月2回 11,000円から</strong>です。</p><p>体験は Rintosull とホットヨガロイブが0円、LIFEMAKE は1月末まで先着10名が1,000円（通常11,000円）です。</p></div>
          <div className="overflow-x-auto"><table className="w-full min-w-[760px] text-sm border-collapse"><thead><tr className="bg-warm-800 text-white"><th className="px-4 py-3 text-left whitespace-nowrap">スタジオ</th><th className="px-4 py-3 text-left whitespace-nowrap">体験</th><th className="px-4 py-3 text-left whitespace-nowrap">月額の料金（税込）</th><th className="px-4 py-3 text-left whitespace-nowrap">形式</th><th className="px-4 py-3 text-left whitespace-nowrap">場所・営業時間</th></tr></thead><tbody>
            <tr className="border-b border-warm-200"><td className="px-4 py-3 font-medium">Rintosull イオンモール各務原店</td><td className="px-4 py-3">0円（体験会）</td><td className="px-4 py-3">月4回 8,800円／通い放題（1店舗追加可） 13,800円／系列全店通い放題 16,800円。別に運営管理費 月680円</td><td className="px-4 py-3">マシンのグループ・女性専用</td><td className="px-4 py-3">新加納駅 徒歩12分・無料駐車場／月〜金 9:00〜21:20・土祝 9:00〜21:00・日曜と第4水曜休</td></tr>
            <tr className="border-b border-warm-200 bg-warm-50"><td className="px-4 py-3 font-medium">LIFEMAKE 各務原鵜沼店</td><td className="px-4 py-3">90分 1,000円（通常11,000円・1月末まで先着10名）</td><td className="px-4 py-3">30分 月2回 11,000円／月4回 22,000円、50分 月2回 17,600円／月4回 33,000円。入会金 22,000円（体験当日の入会で無料）</td><td className="px-4 py-3">マシンのマンツーマン・半個室</td><td className="px-4 py-3">鵜沼羽場町・無料駐車場2台／9:00〜20:00・不定休</td></tr>
            <tr className="border-b border-warm-200"><td className="px-4 py-3 font-medium">ホットヨガロイブ各務原店</td><td className="px-4 py-3">0円（手ぶら体験）</td><td className="px-4 py-3">月4回 8,910円／デイタイム 10,450円／フルタイム 12,320円。別に施設維持費 月825円</td><td className="px-4 py-3">ホットヨガのスタジオ・女性専用（ピラティスのプログラムあり）</td><td className="px-4 py-3">各務ヶ原駅 徒歩約12分・無料駐車場／火水金 10:00〜16:30／17:00〜21:50、木 17:00〜21:50、土祝 10:00〜20:00、日 10:00〜16:45・月曜休</td></tr>
          </tbody></table></div>
          <p className="text-xs text-warm-500 mt-3 leading-relaxed">出典：<a href="https://rintosull.jp/shop/gifu/aeon_kakamigahara/" target="_blank" rel="noopener noreferrer" className="underline">Rintosull イオンモール各務原店</a>／<a href="https://personalkoba2019.com/kakamigahara/kakamigaharaunumaten/" target="_blank" rel="noopener noreferrer" className="underline">LIFEMAKE 各務原鵜沼店</a>／<a href="https://personalkoba2019.com/kakamigahara/price/" target="_blank" rel="noopener noreferrer" className="underline">同・料金</a>／<a href="https://www.hotyoga-loive.com/studio/kakamigahara/" target="_blank" rel="noopener noreferrer" className="underline">ホットヨガロイブ各務原店</a></p>
        </div></section>

        <TableOfContents areaName="各務原" studioNames={[...studios].sort((a,b)=>(((b as any).officialUrl||'').includes('felmat')?1:0)-(((a as any).officialUrl||'').includes('felmat')?1:0)).map((s) => s.name)} />

        {/* Introduction */}
        <section className="py-12 bg-white">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="text-warm-600 leading-relaxed mb-6">
              本ページでは、各務原エリアのピラティススタジオをまとめてご紹介します。
            </p>
            <div className="bg-warm-50 border-l-4 border-warm-400 p-6 mb-8">
              <h2 className="text-lg font-bold text-warm-900 mb-4">このような方におすすめです</h2>
              <ul className="space-y-2 text-warm-700">
                <li className="flex items-start"><span className="text-warm-400 mr-2">✓</span><span>各務原でピラティススタジオを探している</span></li>
                <li className="flex items-start"><span className="text-warm-400 mr-2">✓</span><span>マシンピラティスを体験してみたい</span></li>
                <li className="flex items-start"><span className="text-warm-400 mr-2">✓</span><span>体験レッスンが受けられるスタジオを知りたい</span></li>
                <li className="flex items-start"><span className="text-warm-400 mr-2">✓</span><span>車や名鉄・JRで通いやすいスタジオを探している</span></li>
                <li className="flex items-start"><span className="text-warm-400 mr-2">✓</span><span>料金プランを比較したい</span></li>
              </ul>
            </div>
            <p className="text-warm-600 leading-relaxed">以下では、各スタジオの料金・体験レッスン・特徴をご紹介します。</p>
          </div>
        </section>

        <PriceComparisonTable studios={studios} areaName="各務原" />

        {/* Studios List */}
        <section className="py-16 bg-warm-50" id="studios">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">
              各務原のおすすめピラティススタジオ
            </h2>
            <div className="space-y-8">
              {[...studios].sort((a,b)=>(((b as any).officialUrl||'').includes('felmat')?1:0)-(((a as any).officialUrl||'').includes('felmat')?1:0)).map((studio, index) => (
                <StudioCard key={index} studio={studio} index={index} />
              ))}
            </div>
          </div>
        </section>

        {/* Price Market */}
        <section className="py-16 bg-white" id="price-market">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">
              各務原のピラティス料金相場【業界一般の目安】
            </h2>
            <div className="bg-warm-50 rounded-lg p-6 md:p-8 border border-warm-200 mb-6">
              <p className="text-warm-600 leading-relaxed mb-6">
                各務原エリアのピラティス料金は、レッスン形態や設備によって幅があります。以下は業界一般の目安として参考にしてください。<strong>正確な料金は各スタジオの公式サイトで必ずご確認ください。</strong>
              </p>
              <div className="overflow-x-auto">
                <table className="w-full text-sm border-collapse">
                  <thead>
                    <tr className="bg-warm-800 text-white">
                      <th className="px-4 py-3 text-left">種別</th>
                      <th className="px-4 py-3 text-left">料金相場の目安</th>
                      <th className="px-4 py-3 text-left">特徴</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-warm-200">
                      <td className="px-4 py-3 font-medium">グループレッスン（月4回）</td>
                      <td className="px-4 py-3">8,000円〜15,000円</td>
                      <td className="px-4 py-3 text-warm-600">マット中心です。ほかの参加者と一緒に続けたい方に適しています。</td>
                    </tr>
                    <tr className="border-b border-warm-200 bg-warm-50">
                      <td className="px-4 py-3 font-medium">マシンピラティス（月4回）</td>
                      <td className="px-4 py-3">12,000円〜18,000円</td>
                      <td className="px-4 py-3 text-warm-600">リフォーマー等を使用しています。正しいフォームの習得に適しています。</td>
                    </tr>
                    <tr className="border-b border-warm-200">
                      <td className="px-4 py-3 font-medium">パーソナルレッスン</td>
                      <td className="px-4 py-3">1回 8,000円〜12,000円</td>
                      <td className="px-4 py-3 text-warm-600">マンツーマンで集中的に指導を受けられます。短期間で成果を目指したい方に適しています。</td>
                    </tr>
                    <tr className="border-b border-warm-200">
                      <td className="px-4 py-3 font-medium">体験レッスン</td>
                      <td className="px-4 py-3">無料〜3,300円</td>
                      <td className="px-4 py-3 text-warm-600">スタジオごとに料金は異なります。</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="text-warm-500 text-xs mt-4">※ 上記は業界一般の目安です。実際の料金・キャンペーンは各スタジオ公式サイトで必ずご確認ください。</p>
            </div>
          </div>
        </section>

        {/* How to Choose */}
        <section className="py-16 bg-warm-50" id="how-to-choose">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">
              各務原でピラティススタジオを選ぶポイント
            </h2>
            <div className="space-y-6">
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <div className="flex items-center mb-3">
                  <span className="bg-warm-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">1</span>
                  <h3 className="text-lg font-bold text-warm-900">目的を明確にする</h3>
                </div>
                <p className="text-warm-600 leading-relaxed">ダイエット・姿勢改善・体幹強化・肩こり腰痛改善など、目的に応じて最適なスタジオは変わります。各務原エリアには、女性専用のマシン専門店、マンツーマンのスタジオ、ホットヨガのスタジオがあるので、目的を整理してから選ぶのがおすすめです。</p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <div className="flex items-center mb-3">
                  <span className="bg-warm-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">2</span>
                  <h3 className="text-lg font-bold text-warm-900">通いやすさを最優先に</h3>
                </div>
                <p className="text-warm-600 leading-relaxed">掲載店の最寄り駅は、Rintosullが新加納駅（徒歩12分）、ホットヨガロイブが各務ヶ原駅（徒歩約12分）です。「駅から徒歩何分か」「自宅・職場からのアクセス」「営業時間が自分のライフスタイルに合うか」を必ずご確認ください。継続のしやすさが効果を大きく左右します。</p>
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
                <p className="text-warm-600 leading-relaxed">月会費だけでなく、入会金・施設利用料・ウェアレンタル代などの追加費用も含めて比較することをおすすめします。LIFEMAKE 各務原鵜沼店の入会金22,000円は、体験当日に入会すると無料です。Rintosullは運営管理費（月680円）、ホットヨガロイブは施設維持費（月825円）が別にかかります。</p>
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
              各務原のアクセス・通勤導線
            </h2>
            <div className="bg-warm-50 rounded-lg p-6 md:p-8 border border-warm-200">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white rounded-lg p-5 border border-warm-200">
                  <h3 className="font-bold text-warm-900 mb-3">主要駅</h3>
                  <p className="text-warm-700">名鉄 新加納駅／JR・名鉄 各務ヶ原駅</p>
                  <p className="text-warm-500 text-xs mt-2">新加納駅はRintosull、各務ヶ原駅はホットヨガロイブの最寄り駅です。</p>
                </div>
                <div className="bg-white rounded-lg p-5 border border-warm-200">
                  <h3 className="font-bold text-warm-900 mb-3">エリアの特徴</h3>
                  <p className="text-warm-700 text-sm leading-relaxed">岐阜県南部、岐阜市と犬山市の間の航空産業の街です。</p>
                </div>
                <div className="bg-white rounded-lg p-5 border border-warm-200">
                  <h3 className="font-bold text-warm-900 mb-3">徒歩・電車でのアクセス</h3>
                  <p className="text-warm-700 text-sm leading-relaxed">Rintosullは新加納駅から、ホットヨガロイブは各務ヶ原駅から、それぞれ徒歩約12分です。どちらも商業施設の中にあり、買い物のついでに通えます。</p>
                </div>
                <div className="bg-white rounded-lg p-5 border border-warm-200">
                  <h3 className="font-bold text-warm-900 mb-3">車でのアクセス</h3>
                  <p className="text-warm-700 text-sm leading-relaxed">3店とも無料の駐車場があります。Rintosullは岐阜各務原ICから車で5分です。LIFEMAKE 各務原鵜沼店の駐車場は2台分です。</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-16 bg-warm-50" id="faq">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">
              各務原のピラティスに関するよくある質問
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
              今回は各務原（岐阜県）のおすすめピラティススタジオをご紹介しました。各務原エリアには女性専用のマシン専門店（Rintosull）、マンツーマンのマシンピラティス（LIFEMAKE）、ピラティスのプログラムもあるホットヨガスタジオ（ロイブ）があります。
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
              各務原のスタジオで体験レッスンを実施中です。<br />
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
      <ConsultantSection areaKey="kakamigahara" areaName="各務原" />

      <RelatedAreas currentSlug="kakamigahara" />
      <SiteFooter />
    </>
  )
}

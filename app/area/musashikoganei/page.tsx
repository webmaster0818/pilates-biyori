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
  alternates: { canonical: 'https://biyori-pilates.com/area/musashikoganei/' },
  title: 'ピラティス武蔵小金井おすすめスタジオ｜料金プランの比較',
  description: '武蔵小金井（小金井市）のピラティススタジオ4店を比較しています。CLUB PILATES・ウェルピラティス・N PILATES&FITNESS・YUZUの料金、体験レッスン、駅からの距離を2026年12月29日に各公式サイトで確認して掲載しています。',
  keywords: 'ピラティス,武蔵小金井,東京,小金井市,スタジオ,おすすめ,マシンピラティス,パーソナル,体験レッスン,料金,比較',
}

const faqs = [
  {
    question: '武蔵小金井でピラティス、いくらから始められる？',
    answer: '本ページに掲載している4店のうち、月会費制のスタジオでは、CLUB PILATES 武蔵小金井店が月4回 13,090円（公式店舗ページの表記）、パーソナルマシンピラティスYUZU 武蔵小金井店が月4プラン 31,200円（税込）、ウェルピラティス 武蔵小金井店がレギュラー 月4回 39,920円（税込・適用条件付きの価格 36,520円）です。N PILATES&FITNESSは60分 8,800円で、4回券は33,400円です（2026年12月29日 各店舗の公式ページで確認）。料金は変更されることがあるため、お申し込み前に公式サイトでご確認ください。',
  },
  {
    question: '武蔵小金井駅から近いスタジオは？',
    answer: 'CLUB PILATES 武蔵小金井店が武蔵小金井駅から徒歩1分、パーソナルマシンピラティスYUZU 武蔵小金井店が徒歩3分、ウェルピラティス 武蔵小金井店が徒歩6分、N PILATES&FITNESSが徒歩10分です（2026年12月29日 各店舗の公式ページで確認）。',
  },
  {
    question: '武蔵小金井でグループレッスンを受けられるスタジオは？',
    answer: '本ページの掲載店では、CLUB PILATES 武蔵小金井店がマシンを使ったグループレッスンを行っています。ほかの3店（YUZU・ウェルピラティス・N PILATES&FITNESS）はマンツーマンのパーソナルレッスンです（2026年12月29日 各店舗の公式ページで確認）。',
  },
  {
    question: '武蔵小金井に体験レッスン無料のスタジオはある？',
    answer: 'はい。CLUB PILATES 武蔵小金井店は30分の体験レッスンが無料です。パーソナルマシンピラティスYUZU 武蔵小金井店は体験レッスン 500円（税込）、ウェルピラティス 武蔵小金井店は50分の体験レッスンが980円（通常 11,000円）、N PILATES&FITNESSは60分の初回体験が5,500円です（2026年12月29日 各店舗の公式ページで確認）。',
  },
  {
    question: '武蔵小金井近隣のエリアは？',
    answer: '同じJR中央線沿いでは、武蔵境・三鷹・吉祥寺・国分寺のページもあります。本ページ下部の「関連エリア」から近隣エリアの情報をご覧いただけます。',
  },
]

export default function Page() {
  const area = areaStudios['musashikoganei']
  if (!area) return null
  const studios = area.studios

  return (
    <>
      <FAQSchema faqs={faqs} />
      <BreadcrumbSchema items={[
        { name: 'ホーム', url: 'https://biyori-pilates.com/' },
        { name: '地域別', url: 'https://biyori-pilates.com/area/' },
        { name: '武蔵小金井', url: 'https://biyori-pilates.com/area/musashikoganei/' },
      ]} />
      <Navigation />

      <main className="pt-20 bg-white">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-warm-50 to-warm-100 py-12 md:py-16">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="text-warm-400 text-xs mb-2">更新日 @2026年12月29日</p>
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-warm-900 mb-4">
              ピラティス武蔵小金井おすすめスタジオ<br className="hidden md:block" />
              人気スタジオの料金プランの比較
            </h1>
            <p className="text-warm-700 text-sm md:text-base leading-relaxed mt-4">
              JR中央線の武蔵小金井駅（小金井市）から徒歩1〜10分の範囲にある、マシンピラティスを受けられるスタジオ4店をまとめました。料金・体験・営業時間は2026年12月29日に各店舗の公式サイトで確認した内容です。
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
              <span className="text-warm-600">武蔵小金井</span>
            </nav>
          </div>
        </section>

        <section className="py-8 bg-white" id="quick-table"><div className="max-w-5xl mx-auto px-6 lg:px-8"><h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-4 text-center">武蔵小金井のピラティス早見表（料金・体験・場所）</h2><div className="bg-warm-50 border-l-4 border-warm-700 p-4 mb-5 text-sm text-warm-800 leading-relaxed space-y-2"><p className="font-bold">料金の答え（2026年12月29日に各公式ページで確認）</p><p><strong>月4回で最も安いのはCLUB PILATES 武蔵小金井店の13,090円</strong>です。30分の体験は無料で、武蔵小金井駅から徒歩1分です。</p><p>マンツーマンなら、YUZU 武蔵小金井店が月4回 31,200円、N PILATES&amp;FITNESSが60分4回券 33,400円、ウェルピラティス 武蔵小金井店が月4回 39,920円です。</p></div>
        <div className="overflow-x-auto"><table className="w-full min-w-[640px] text-sm border-collapse"><thead><tr className="bg-warm-800 text-white"><th className="px-4 py-3 text-left">スタジオ</th><th className="px-4 py-3 text-left">体験</th><th className="px-4 py-3 text-left">月額・回数の料金</th><th className="px-4 py-3 text-left">形式</th><th className="px-4 py-3 text-left">場所</th></tr></thead><tbody>
          <tr className="border-b border-warm-200"><td className="px-4 py-3 font-medium">CLUB PILATES 武蔵小金井店</td><td className="px-4 py-3">30分 無料</td><td className="px-4 py-3">月4回 13,090円／月8回 24,090円／通い放題 37,290円<br />入会金 5,500円</td><td className="px-4 py-3">マシンのグループ</td><td className="px-4 py-3">武蔵小金井駅 徒歩1分</td></tr>
          <tr className="border-b border-warm-200 bg-warm-50"><td className="px-4 py-3 font-medium">YUZU 武蔵小金井店</td><td className="px-4 py-3">500円</td><td className="px-4 py-3">月4回 31,200円／月6回 43,200円<br />入会金 22,000円（体験当日の入会で無料）</td><td className="px-4 py-3">マシンの個別指導</td><td className="px-4 py-3">武蔵小金井駅 徒歩3分</td></tr>
          <tr className="border-b border-warm-200"><td className="px-4 py-3 font-medium">ウェルピラティス 武蔵小金井店</td><td className="px-4 py-3">50分 980円（通常 11,000円）</td><td className="px-4 py-3">月2回 19,960円／月4回 39,920円／月6回 59,880円<br />入会金 22,000円（体験当日の入会で無料）</td><td className="px-4 py-3">マシンの個別指導（男性可）</td><td className="px-4 py-3">武蔵小金井駅 徒歩6分</td></tr>
          <tr className="border-b border-warm-200 bg-warm-50"><td className="px-4 py-3 font-medium">N PILATES&amp;FITNESS</td><td className="px-4 py-3">60分 5,500円</td><td className="px-4 py-3">60分 8,800円／4回券 33,400円／8回券 63,360円<br />入会金 無料</td><td className="px-4 py-3">マシンの個別指導</td><td className="px-4 py-3">武蔵小金井駅 徒歩10分</td></tr>
        </tbody></table></div>
        <p className="text-xs text-warm-500 mt-3 leading-relaxed">出典：<a href="https://clubpilates.co.jp/studio/musashikoganei/" target="_blank" rel="noopener noreferrer" className="underline">CLUB PILATES 武蔵小金井店</a>／<a href="https://yuzu-pilates.com/studios/musashi-koganei/" target="_blank" rel="noopener noreferrer" className="underline">YUZU 武蔵小金井店</a>／<a href="https://well-pilates.jp/location/musashikoganei/" target="_blank" rel="noopener noreferrer" className="underline">ウェルピラティス 武蔵小金井店</a>／<a href="https://www.npilafit.com/営業時間-料金" target="_blank" rel="noopener noreferrer" className="underline">N PILATES&amp;FITNESS 料金</a>（いずれも2026年12月29日確認）。料金やキャンペーンは変わることがあるため、申し込む前に公式サイトでご確認ください。</p>
        </div></section>
        <TableOfContents areaName="武蔵小金井" studioNames={[...studios].sort((a,b)=>(((b as any).officialUrl||'').includes('felmat')?1:0)-(((a as any).officialUrl||'').includes('felmat')?1:0)).map((s) => s.name)} />

        {/* Introduction */}
        <section className="py-12 bg-white">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="text-warm-600 leading-relaxed mb-6">
              本ページでは、武蔵小金井エリアのピラティススタジオをまとめてご紹介します。
            </p>
            <div className="bg-warm-50 border-l-4 border-warm-400 p-6 mb-8">
              <h2 className="text-lg font-bold text-warm-900 mb-4">このような方におすすめです</h2>
              <ul className="space-y-2 text-warm-700">
                <li className="flex items-start"><span className="text-warm-400 mr-2">✓</span><span>武蔵小金井でピラティススタジオを探している</span></li>
                <li className="flex items-start"><span className="text-warm-400 mr-2">✓</span><span>マシンピラティスを体験してみたい</span></li>
                <li className="flex items-start"><span className="text-warm-400 mr-2">✓</span><span>体験レッスンが受けられるスタジオを知りたい</span></li>
                <li className="flex items-start"><span className="text-warm-400 mr-2">✓</span><span>武蔵小金井駅の近くで通いやすいスタジオを探している</span></li>
                <li className="flex items-start"><span className="text-warm-400 mr-2">✓</span><span>料金プランを比較したい</span></li>
              </ul>
            </div>
            <p className="text-warm-600 leading-relaxed">以下では、各スタジオの料金・体験レッスン・特徴をご紹介します。</p>
          </div>
        </section>

        <PriceComparisonTable studios={studios} areaName="武蔵小金井" />

        {/* Studios List */}
        <section className="py-16 bg-warm-50" id="studios">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">
              武蔵小金井のおすすめピラティススタジオ
            </h2>
            <div className="space-y-8">
              {[...studios].sort((a,b)=>(((b as any).officialUrl||'').includes('felmat')?1:0)-(((a as any).officialUrl||'').includes('felmat')?1:0)).map((studio, index) => (
                <StudioCard key={index} studio={studio} index={index} />
              ))}
            </div>
          </div>
        </section>

        {/* How to Choose */}
        <section className="py-16 bg-white" id="how-to-choose">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">
              武蔵小金井でピラティススタジオを選ぶポイント
            </h2>
            <div className="space-y-6">
              <div className="bg-warm-50 rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">1. グループか、マンツーマンか</h3>
                <p className="text-warm-600 leading-relaxed">月会費を抑えたい場合は、マシンのグループレッスンを行うCLUB PILATES 武蔵小金井店（月4回 13,090円）が候補です。マンツーマンの指導を受けたい場合は、パーソナルマシンピラティスYUZU 武蔵小金井店（月4プラン 31,200円）、ウェルピラティス 武蔵小金井店（レギュラー 月4回 39,920円）、回数券制のN PILATES&FITNESS（60分4回券 33,400円）があります。</p>
              </div>
              <div className="bg-warm-50 rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">2. 駅からの距離を確認する</h3>
                <p className="text-warm-600 leading-relaxed">CLUB PILATES 武蔵小金井店は徒歩1分、パーソナルマシンピラティスYUZU 武蔵小金井店は徒歩3分です。ウェルピラティス 武蔵小金井店は徒歩6分、N PILATES&FITNESSは徒歩10分と、駅から少し歩きます（いずれも各公式サイトの表記）。</p>
              </div>
              <div className="bg-warm-50 rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">3. 営業時間を確認する</h3>
                <p className="text-warm-600 leading-relaxed">CLUB PILATES 武蔵小金井店の営業時間は月〜金曜 7:00〜21:00・土日 7:00〜18:00、パーソナルマシンピラティスYUZU 武蔵小金井店は8:15〜21:45、ウェルピラティス 武蔵小金井店は月〜日曜 8:00〜22:00、N PILATES&FITNESSは9:00〜21:00（完全予約制）です。通いたい曜日・時間帯にレッスンがあるかを、各公式サイトでご確認ください。</p>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-16 bg-warm-50" id="faq">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">
              武蔵小金井のピラティスに関するよくある質問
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
              武蔵小金井（小金井市）のピラティススタジオ4店をご紹介しました。駅から徒歩1分のグループ型のスタジオと、徒歩3〜10分の範囲にあるマンツーマンのパーソナルスタジオがあります。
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
              武蔵小金井の掲載スタジオでは体験レッスンを受け付けています。<br />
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
      <ConsultantSection areaKey="musashikoganei" areaName="武蔵小金井" />

      <RelatedAreas currentSlug="musashikoganei" />
      <SiteFooter />
    </>
  )
}

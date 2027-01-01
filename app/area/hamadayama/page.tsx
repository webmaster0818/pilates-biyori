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
  alternates: { canonical: 'https://biyori-pilates.com/area/hamadayama/' },
  title: 'ピラティス浜田山おすすめスタジオ｜料金プランの比較',
  description: '浜田山（杉並区）のピラティススタジオ5店を比較しています。zen place・ピラティスミラー・COCOLANCE・LAVA・YUZUの料金、体験レッスン、駅からの距離、定休日を2027年1月1日に各公式店舗ページで確認して掲載しています。',
  keywords: 'ピラティス,浜田山,東京,杉並区,スタジオ,おすすめ,マシンピラティス,体験レッスン,料金,比較',
}

const faqs = [
  {
    question: '浜田山でピラティス、いくらから始められる？',
    answer: '本ページに掲載している5店の料金（税込）は、LAVA 浜田山店が月4回 8,800円（別途 運営管理費 月680円）、ピラティスミラー 浜田山が月6回まで 12,100円（入会金 11,000円）、COCOLANCE 浜田山店が月4回 35,200円、パーソナルマシンピラティスYUZU 浜田山店が月4プラン 31,200円です。zen place pilates 浜田山はマットグループ 月4回 9,625円、マシングループ 月4回 15,400円、プライベート 月4回 33,880円です（別途 設備運営管理費 月550円）（2027年1月1日 各店舗の公式ページで確認）。料金は変更されることがあるため、お申し込み前に公式サイトでご確認ください。',
  },
  {
    question: '浜田山駅から近いスタジオは？',
    answer: 'ピラティスミラー 浜田山とパーソナルマシンピラティスYUZU 浜田山店が浜田山駅から徒歩1分、COCOLANCE 浜田山店が徒歩2分、zen place pilates 浜田山とLAVA 浜田山店が徒歩3分です（2027年1月1日 各店舗の公式ページで確認）。',
  },
  {
    question: '浜田山で女性専用のピラティススタジオは？',
    answer: 'ピラティスミラー 浜田山（18歳以上の女性が対象・最大6名の少人数制）と、COCOLANCE 浜田山店（女性専門・完全個室のパーソナル）があります。zen place pilates 浜田山は男性も利用でき、LAVA 浜田山店は男女共用です（2027年1月1日 各店舗の公式ページで確認）。',
  },
  {
    question: '浜田山に体験レッスン無料のスタジオはある？',
    answer: 'はい。ピラティスミラー 浜田山（お一人様1回まで）、COCOLANCE 浜田山店（初回限定）、LAVA 浜田山店は体験が0円です。zen place pilates 浜田山は初回体験キャンペーンでマットグループ 500円・マシングループ 1,000円（2027年1月のキャンペーン価格）、パーソナルマシンピラティスYUZU 浜田山店は体験レッスン 500円（税込）です（2027年1月1日 各店舗の公式ページで確認）。キャンペーンは変更されることがあるため、お申し込み前に公式サイトでご確認ください。',
  },
  {
    question: '浜田山近隣のエリアは？',
    answer: '同じ京王井の頭線沿いでは、久我山・明大前・吉祥寺のページもあります。本ページ下部の「関連エリア」から近隣エリアの情報をご覧いただけます。',
  },
]

export default function Page() {
  const area = areaStudios['hamadayama']
  if (!area) return null
  const studios = area.studios

  return (
    <>
      <FAQSchema faqs={faqs} />
      <BreadcrumbSchema items={[
        { name: 'ホーム', url: 'https://biyori-pilates.com/' },
        { name: '地域別', url: 'https://biyori-pilates.com/area/' },
        { name: '浜田山', url: 'https://biyori-pilates.com/area/hamadayama/' },
      ]} />
      <Navigation />

      <main className="pt-20 bg-white">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-warm-50 to-warm-100 py-12 md:py-16">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="text-warm-400 text-xs mb-2">更新日 @2027年01月01日</p>
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-warm-900 mb-4">
              ピラティス浜田山おすすめスタジオ<br className="hidden md:block" />
              人気スタジオの料金プランの比較
            </h1>
            <p className="text-warm-700 text-sm md:text-base leading-relaxed mt-4">
              京王井の頭線の浜田山駅（杉並区）から徒歩1〜3分の範囲にある、マシンピラティスを受けられるスタジオ5店をまとめました。料金・体験・営業時間は2027年1月1日に各店舗の公式ページで確認した内容です。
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
              <span className="text-warm-600">浜田山</span>
            </nav>
          </div>
        </section>

        <section className="py-8 bg-white" id="quick-table"><div className="max-w-5xl mx-auto px-6 lg:px-8"><h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-4 text-center">浜田山のピラティス早見表（料金・体験・場所）</h2><div className="bg-warm-50 border-l-4 border-warm-700 p-4 mb-5 text-sm text-warm-800 leading-relaxed space-y-2"><p className="font-bold">料金の答え（2027年1月1日に各公式ページで確認）</p><p>月4回で通う場合、<strong>掲載5店でいちばん安いのはLAVA 浜田山店の8,800円</strong>（ホットヨガとマシンピラティスの併設・別に運営管理費 月680円）です。マシンピラティス専門では、ピラティスミラー 浜田山が月6回まで12,100円です。</p><p>zen place 浜田山はマットのグループが月4回 9,625円、マシンのグループが月4回 15,400円です。マンツーマンの月4回は、YUZU 浜田山店が31,200円、zen place が33,880円、COCOLANCE 浜田山店が35,200円です。</p></div>
        <div className="overflow-x-auto"><table className="w-full min-w-[760px] text-sm border-collapse"><thead><tr className="bg-warm-800 text-white"><th className="px-4 py-3 text-left whitespace-nowrap">スタジオ</th><th className="px-4 py-3 text-left whitespace-nowrap">体験</th><th className="px-4 py-3 text-left whitespace-nowrap">月額・回数の料金（税込）</th><th className="px-4 py-3 text-left whitespace-nowrap">形式</th><th className="px-4 py-3 text-left whitespace-nowrap">場所・営業時間</th></tr></thead><tbody>
          <tr className="border-b border-warm-200"><td className="px-4 py-3 font-medium">LAVA 浜田山店</td><td className="px-4 py-3">0円</td><td className="px-4 py-3">月4回 8,800円／ライト・デイタイム（平日17時まで）11,800円／ライト・フルタイム 13,800円／プレミアムフリー 16,800円<br />別に運営管理費 月680円</td><td className="px-4 py-3">ホットヨガとマシンのグループ・男女共用</td><td className="px-4 py-3">浜田山駅 徒歩3分（浜田山3-35-38 2F）／月〜金 8:30〜22:55・土日祝 7:30〜18:55／金曜定休の表記</td></tr>
          <tr className="border-b border-warm-200 bg-warm-50"><td className="px-4 py-3 font-medium">ピラティスミラー 浜田山</td><td className="px-4 py-3">0円（1人1回まで）</td><td className="px-4 py-3">月6回まで 12,100円／1回 2,750円<br />入会金 11,000円</td><td className="px-4 py-3">最大6名のマシンのグループ（30分）・18歳以上の女性</td><td className="px-4 py-3">浜田山駅 徒歩1分（浜田山3-33-18）／金曜休館</td></tr>
          <tr className="border-b border-warm-200"><td className="px-4 py-3 font-medium">zen place pilates 浜田山</td><td className="px-4 py-3">マット 500円・マシン 1,000円・プライベート 5,000円（2027年1月のキャンペーン。通常 2,200円・5,000円・8,250円）</td><td className="px-4 py-3">マット 月4回 9,625円・月6回 13,200円・通い放題 14,960円／マシン 月4回 15,400円・月8回 25,300円／プライベート 月4回 33,880円<br />別に設備運営管理費 月550円</td><td className="px-4 py-3">マットとマシンのグループ・マンツーマン・男性も可</td><td className="px-4 py-3">浜田山駅 徒歩3分（浜田山2-20-16 2階）／平日 8:10〜21:05・土日祝 7:00〜20:35</td></tr>
          <tr className="border-b border-warm-200 bg-warm-50"><td className="px-4 py-3 font-medium">YUZU 浜田山店</td><td className="px-4 py-3">500円</td><td className="px-4 py-3">月4回 31,200円／月6回 43,200円。月2回 16,800円は月4回か月6回を3か月続けた後<br />入会金 22,000円（体験当日・クーポン利用で0円）</td><td className="px-4 py-3">マシンのマンツーマン・完全個室</td><td className="px-4 py-3">浜田山駅 徒歩1分（浜田山3-33-18 205）／9:15〜21:45</td></tr>
          <tr className="border-b border-warm-200"><td className="px-4 py-3 font-medium">COCOLANCE 浜田山店</td><td className="px-4 py-3">0円（初回限定・通常7,700円）</td><td className="px-4 py-3">月4回 35,200円／月8回 68,640円／月12回 100,320円（1回55分）<br />入会金 33,000円（体験当日の入会で16,500円）</td><td className="px-4 py-3">マシンのマンツーマン・完全個室・女性専門</td><td className="px-4 py-3">浜田山駅 徒歩2分（浜田山3-23-6 302号室）／9:00〜21:45</td></tr>
        </tbody></table></div>
        <p className="text-xs text-warm-500 mt-3 leading-relaxed">zen place 浜田山は「グレード02」の料金です。体験料金は公式のキャンペーンページの額で、店舗ページにはマット1,000円・マシン3,000円の表示もあります。予約のときに金額をご確認ください。出典：<a href="https://yoga-lava.com/shop/tokyo/hamadayama/" target="_blank" rel="noopener noreferrer" className="underline">LAVA 浜田山店</a>／<a href="https://www.konami.com/sportsclub/pilatesmirror/hamadayama/" target="_blank" rel="noopener noreferrer" className="underline">ピラティスミラー 浜田山</a>／<a href="https://www.zenplace.co.jp/price" target="_blank" rel="noopener noreferrer" className="underline">zen place 料金</a>／<a href="https://www.zenplace.co.jp/campaign" target="_blank" rel="noopener noreferrer" className="underline">zen place 体験キャンペーン</a>／<a href="https://www.zenplace.co.jp/studios/pilates-hamadayama" target="_blank" rel="noopener noreferrer" className="underline">zen place 浜田山</a>／<a href="https://yuzu-pilates.com/studios/hamadayama/" target="_blank" rel="noopener noreferrer" className="underline">YUZU 浜田山店</a>／<a href="https://cocolance.jp/location/hamadayama/" target="_blank" rel="noopener noreferrer" className="underline">COCOLANCE 浜田山店</a>（いずれも2027年1月1日確認）。料金やキャンペーンは変わることがあるため、申し込む前に公式サイトでご確認ください。</p></div></section>

        <TableOfContents areaName="浜田山" studioNames={[...studios].sort((a,b)=>(((b as any).officialUrl||'').includes('felmat')?1:0)-(((a as any).officialUrl||'').includes('felmat')?1:0)).map((s) => s.name)} />

        {/* Introduction */}
        <section className="py-12 bg-white">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="text-warm-600 leading-relaxed mb-6">
              本ページでは、浜田山エリアのピラティススタジオをまとめてご紹介します。
            </p>
            <div className="bg-warm-50 border-l-4 border-warm-400 p-6 mb-8">
              <h2 className="text-lg font-bold text-warm-900 mb-4">このような方におすすめです</h2>
              <ul className="space-y-2 text-warm-700">
                <li className="flex items-start"><span className="text-warm-400 mr-2">✓</span><span>浜田山でピラティススタジオを探している</span></li>
                <li className="flex items-start"><span className="text-warm-400 mr-2">✓</span><span>マシンピラティスを体験してみたい</span></li>
                <li className="flex items-start"><span className="text-warm-400 mr-2">✓</span><span>体験レッスンが受けられるスタジオを知りたい</span></li>
                <li className="flex items-start"><span className="text-warm-400 mr-2">✓</span><span>浜田山駅の近くで通いやすいスタジオを探している</span></li>
                <li className="flex items-start"><span className="text-warm-400 mr-2">✓</span><span>料金プランを比較したい</span></li>
              </ul>
            </div>
            <p className="text-warm-600 leading-relaxed">以下では、各スタジオの料金・体験レッスン・特徴をご紹介します。</p>
          </div>
        </section>

        <PriceComparisonTable studios={studios} areaName="浜田山" />

        {/* Studios List */}
        <section className="py-16 bg-warm-50" id="studios">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">
              浜田山のおすすめピラティススタジオ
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
              浜田山でピラティススタジオを選ぶポイント
            </h2>
            <div className="space-y-6">
              <div className="bg-warm-50 rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">1. 女性専用か、男性も利用できるか</h3>
                <p className="text-warm-600 leading-relaxed">ピラティスミラー 浜田山は18歳以上の女性が対象で、COCOLANCE 浜田山店は女性専門のスタジオです。zen place pilates 浜田山は男性も利用でき、LAVA 浜田山店は男女共用です（2027年1月1日 各店舗の公式ページで確認）。</p>
              </div>
              <div className="bg-warm-50 rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">2. グループ・少人数制・完全個室のどれで受けるか</h3>
                <p className="text-warm-600 leading-relaxed">月会費を抑えたい場合は、LAVA 浜田山店（月4回 8,800円・運営管理費 月680円別）やピラティスミラー 浜田山（月6回まで 12,100円）が候補です。マンツーマンの指導を受けたい場合は、完全個室のCOCOLANCE 浜田山店（月4回 35,200円）・パーソナルマシンピラティスYUZU 浜田山店（月4プラン 31,200円）や、zen place pilates 浜田山・ピラティスミラー 浜田山のプライベートレッスンがあります（いずれも税込）。</p>
              </div>
              <div className="bg-warm-50 rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">3. 定休日と営業時間を確認する</h3>
                <p className="text-warm-600 leading-relaxed">ピラティスミラー 浜田山は毎週金曜日が休館日です。LAVA 浜田山店の公式店舗ページには、定休日として毎週金曜と記載されています。COCOLANCE 浜田山店の営業時間は9:00〜21:45で、定休は年末年始です。パーソナルマシンピラティスYUZU 浜田山店の営業時間は9:15〜21:45です（定休日は公式の店舗ページに記載がありません）。通いたい曜日・時間帯にレッスンがあるかを、各公式サイトのスケジュールでご確認ください。</p>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-16 bg-warm-50" id="faq">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">
              浜田山のピラティスに関するよくある質問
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
              浜田山（杉並区）のピラティススタジオ5店をご紹介しました。駅から徒歩3分以内に、女性専用の少人数制、完全個室のパーソナル、男性も利用できるグループ型のスタジオがあります。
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
              浜田山の掲載スタジオでは体験レッスンを受け付けています。<br />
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
      <ConsultantSection areaKey="hamadayama" areaName="浜田山" />

      <RelatedAreas currentSlug="hamadayama" />
      <SiteFooter />
    </>
  )
}

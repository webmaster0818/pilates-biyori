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
  alternates: { canonical: 'https://biyori-pilates.com/area/eifukucho/' },
  title: 'ピラティス永福町おすすめスタジオ｜料金プランの比較',
  description: '永福町（杉並区）のピラティススタジオ5店を比較しています。ピラティスミラー・COCOLANCE・ととのう・B-Wave・YUZUの料金、体験レッスン、駅からの距離、定休日を2026年12月13日に各公式サイトで確認して掲載しています。',
  keywords: 'ピラティス,永福町,東京,杉並区,スタジオ,おすすめ,マシンピラティス,パーソナル,体験レッスン,料金,比較',
}

const faqs = [
  {
    question: '永福町でピラティス、いくらから始められる？',
    answer: '本ページに掲載している5店の料金（税込）は、ピラティスミラー 永福町が月6回まで 12,100円（入会金 11,000円）、ととのうが定着月3コース 24,000円・育成月4コース 30,800円、パーソナルマシンピラティスYUZU 永福町店が月4プラン 31,200円、COCOLANCE 永福町店が月4回 35,200円です。B-Wave Dance&Pilatesは1回ごとの料金で、グループリフォーマークラスが会員 4,400円・マシンピラティスのパーソナルが会員 8,800円です（入会金 5,500円）（2026年12月13日 各店舗の公式ページで確認）。料金は変更されることがあるため、お申し込み前に公式サイトでご確認ください。',
  },
  {
    question: '永福町駅から近いスタジオは？',
    answer: 'ピラティスミラー 永福町が永福町駅北口から徒歩1分、パーソナルマシンピラティスYUZU 永福町店が徒歩2分、ととのうが北口より徒歩3分、COCOLANCE 永福町店が徒歩4分、B-Wave Dance&Pilatesが永福町駅・西永福町駅から徒歩5分です（2026年12月13日 各店舗の公式ページで確認）。',
  },
  {
    question: '永福町で女性専用のピラティススタジオは？',
    answer: 'ピラティスミラー 永福町（18歳以上の女性が対象・最大7名の少人数制）と、COCOLANCE 永福町店（女性専門・完全個室のパーソナル）があります。B-Wave Dance&Pilatesは、男性の受講を紹介またはパートナー様とご一緒の場合に限ると案内しています（2026年12月13日 各店舗の公式ページで確認）。',
  },
  {
    question: '永福町に体験レッスン無料のスタジオはある？',
    answer: 'はい。ピラティスミラー 永福町（お一人様1回まで）とCOCOLANCE 永福町店（初回限定）は体験が0円です。パーソナルマシンピラティスYUZU 永福町店は体験レッスン 500円、ととのうは初回体験（50分）9,000円で、公式LINE登録で受けられるキャンペーンがあります。B-Wave Dance&Pilatesの初回体験の料金は公式サイトに記載がありません（2026年12月13日 各店舗の公式ページで確認）。',
  },
  {
    question: '永福町近隣のエリアは？',
    answer: '同じ京王井の頭線沿いでは、永福町・明大前・久我山・吉祥寺のページもあります。本ページ下部の「関連エリア」から近隣エリアの情報をご覧いただけます。',
  },
]

export default function Page() {
  const area = areaStudios['eifukucho']
  if (!area) return null
  const studios = area.studios

  return (
    <>
      <FAQSchema faqs={faqs} />
      <BreadcrumbSchema items={[
        { name: 'ホーム', url: 'https://biyori-pilates.com/' },
        { name: '地域別', url: 'https://biyori-pilates.com/area/' },
        { name: '永福町', url: 'https://biyori-pilates.com/area/eifukucho/' },
      ]} />
      <Navigation />

      <main className="pt-20 bg-white">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-warm-50 to-warm-100 py-12 md:py-16">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="text-warm-400 text-xs mb-2">更新日 @2026年12月13日</p>
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-warm-900 mb-4">
              ピラティス永福町おすすめスタジオ<br className="hidden md:block" />
              人気スタジオの料金プランの比較
            </h1>
            <p className="text-warm-700 text-sm md:text-base leading-relaxed mt-4">
              京王井の頭線の永福町駅（杉並区）から徒歩1〜5分の範囲にある、マシンピラティスを受けられるスタジオ5店をまとめました。料金・体験・営業時間は2026年12月13日に各店舗の公式サイトで確認した内容です。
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
              <span className="text-warm-600">永福町</span>
            </nav>
          </div>
        </section>

        <TableOfContents areaName="永福町" studioNames={[...studios].sort((a,b)=>(((b as any).officialUrl||'').includes('felmat')?1:0)-(((a as any).officialUrl||'').includes('felmat')?1:0)).map((s) => s.name)} />

        {/* Introduction */}
        <section className="py-12 bg-white">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="text-warm-600 leading-relaxed mb-6">
              本ページでは、永福町エリアのピラティススタジオをまとめてご紹介します。
            </p>
            <div className="bg-warm-50 border-l-4 border-warm-400 p-6 mb-8">
              <h2 className="text-lg font-bold text-warm-900 mb-4">このような方におすすめです</h2>
              <ul className="space-y-2 text-warm-700">
                <li className="flex items-start"><span className="text-warm-400 mr-2">✓</span><span>永福町でピラティススタジオを探している</span></li>
                <li className="flex items-start"><span className="text-warm-400 mr-2">✓</span><span>マシンピラティスを体験してみたい</span></li>
                <li className="flex items-start"><span className="text-warm-400 mr-2">✓</span><span>体験レッスンが受けられるスタジオを知りたい</span></li>
                <li className="flex items-start"><span className="text-warm-400 mr-2">✓</span><span>永福町駅の近くで通いやすいスタジオを探している</span></li>
                <li className="flex items-start"><span className="text-warm-400 mr-2">✓</span><span>料金プランを比較したい</span></li>
              </ul>
            </div>
            <p className="text-warm-600 leading-relaxed">以下では、各スタジオの料金・体験レッスン・特徴をご紹介します。</p>
          </div>
        </section>

        <PriceComparisonTable studios={studios} areaName="永福町" />

        {/* Studios List */}
        <section className="py-16 bg-warm-50" id="studios">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">
              永福町のおすすめピラティススタジオ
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
              永福町でピラティススタジオを選ぶポイント
            </h2>
            <div className="space-y-6">
              <div className="bg-warm-50 rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">1. 少人数グループか、マンツーマンか</h3>
                <p className="text-warm-600 leading-relaxed">月会費を抑えたい場合は、ピラティスミラー 永福町（月6回まで 12,100円・最大7名）や、B-Wave Dance&Pilatesのグループリフォーマークラス（最大3名・会員 1回4,400円）が候補です。マンツーマンの指導を受けたい場合は、ととのう（育成月4コース 30,800円）、パーソナルマシンピラティスYUZU 永福町店（月4プラン 31,200円）、COCOLANCE 永福町店（月4回 35,200円）があります（いずれも税込）。</p>
              </div>
              <div className="bg-warm-50 rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">2. 女性専用か、男性も利用できるか</h3>
                <p className="text-warm-600 leading-relaxed">ピラティスミラー 永福町は18歳以上の女性が対象で、COCOLANCE 永福町店は女性専門のスタジオです。B-Wave Dance&Pilatesは、男性の受講を紹介またはパートナー様とご一緒の場合に限ると案内しています。</p>
              </div>
              <div className="bg-warm-50 rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">3. 定休日と営業時間を確認する</h3>
                <p className="text-warm-600 leading-relaxed">ピラティスミラー 永福町は毎週火曜日が休館日です。COCOLANCE 永福町店の営業時間は9:00〜21:45で、定休は年末年始です。パーソナルマシンピラティスYUZU 永福町店の営業時間は8:15〜21:45です。ととのうは月によって営業日が異なると案内されています。通いたい曜日・時間帯にレッスンがあるかを、各公式サイトでご確認ください。</p>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-16 bg-warm-50" id="faq">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">
              永福町のピラティスに関するよくある質問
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
              永福町（杉並区）のピラティススタジオ5店をご紹介しました。駅から徒歩5分以内に、女性専用の少人数制、完全個室のパーソナル、少人数のグループリフォーマークラスがあるスタジオがあります。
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
              永福町の掲載スタジオでは体験レッスンを受け付けています。<br />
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
      <ConsultantSection areaKey="eifukucho" areaName="永福町" />

      <RelatedAreas currentSlug="eifukucho" />
      <SiteFooter />
    </>
  )
}

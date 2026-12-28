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
  alternates: { canonical: 'https://biyori-pilates.com/area/higashi-osaka/' },
  title: 'ピラティス東大阪おすすめスタジオ｜料金プランの比較',
  description: '東大阪市のピラティススタジオ2店（Rintosull 布施店・Pilates Synergy 河内小阪スタジオ）を比較しています。月4回8,800円〜34,100円の料金、体験、所在地、営業時間を2026年12月28日に各公式サイトで確認して掲載しています。',
  keywords: 'ピラティス,東大阪,大阪府,スタジオ,おすすめ,マシンピラティス,体験レッスン,料金,比較',
}

const faqs = [
  {
    question: '東大阪でピラティス、いくらから始められる？',
    answer: '掲載している2店の月4回プランは、Rintosull 布施店（グループ）が8,800円、Pilates Synergy 河内小阪スタジオ（マンツーマン50分）が34,100円です。Rintosullは毎月の運営管理費680円と入会時の施設使用料2,500円、Pilates Synergyは入会金11,000円が別にかかります（いずれも税込・2026年12月28日 各公式サイトで確認）。',
  },
  {
    question: '東大阪の駅近でおすすめのスタジオは？',
    answer: 'Rintosull 布施店は近鉄「布施駅」東北出口から徒歩2分、Pilates Synergy 河内小阪スタジオは近鉄奈良線「河内小阪駅」から徒歩4分です。',
  },
  {
    question: '東大阪でマシンピラティスができるスタジオは？',
    answer: '掲載している2店のいずれでも受けられます。Rintosull 布施店はリフォーマーを使うグループレッスン、Pilates Synergy 河内小阪スタジオはリフォーマー・チェアー・アークバレルを備えたマンツーマンレッスンです。',
  },
  {
    question: '東大阪のスタジオの体験レッスンはいくら？',
    answer: 'Rintosull 布施店の体験会は無料です。Pilates Synergy 河内小阪スタジオの体験は約50分で、公式の店舗ページでは2,980円、Q&Aでは6,600円（税込）と案内が分かれているため、予約時に金額をご確認ください（2026年12月28日確認）。',
  },
  {
    question: '男性も通える東大阪のスタジオは？',
    answer: 'Pilates Synergy 河内小阪スタジオは男女とも利用できます。Rintosull 布施店は女性専用です。',
  },
  {
    question: '東大阪近隣のエリアは？',
    answer: '東大阪の近くでは、八尾のページでもスタジオを掲載しています。本ページ下部の「関連エリア」から、近隣エリアの情報もご覧いただけます。',
  },
]

export default function Page() {
  const area = areaStudios['higashi-osaka']
  if (!area) return null
  const studios = area.studios

  return (
    <>
      <FAQSchema faqs={faqs} />
      <BreadcrumbSchema items={[
        { name: 'ホーム', url: 'https://biyori-pilates.com/' },
        { name: '地域別', url: 'https://biyori-pilates.com/area/' },
        { name: '東大阪', url: 'https://biyori-pilates.com/area/higashi-osaka/' },
      ]} />
      <Navigation />

      <main className="pt-20 bg-white">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-warm-50 to-warm-100 py-12 md:py-16">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="text-warm-400 text-xs mb-2">更新日 @2026年12月28日</p>
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-warm-900 mb-4">
              ピラティス東大阪おすすめスタジオ<br className="hidden md:block" />
              人気スタジオの料金プランの比較
            </h1>
            <p className="text-warm-700 text-sm md:text-base leading-relaxed mt-4">
              東大阪市は大阪府東部にあり、近鉄大阪線・奈良線が通っています。本ページでは、布施駅と河内小阪駅の近くにあるピラティススタジオ2店について、2026年12月28日に各公式サイトで確認した料金・体験・所在地・営業時間をまとめました。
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
              <span className="text-warm-600">東大阪</span>
            </nav>
          </div>
        </section>

        <TableOfContents areaName="東大阪" studioNames={[...studios].sort((a,b)=>(((b as any).officialUrl||'').includes('felmat')?1:0)-(((a as any).officialUrl||'').includes('felmat')?1:0)).map((s) => s.name)} />

        {/* Introduction */}
        <section className="py-12 bg-white">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="text-warm-600 leading-relaxed mb-6">
              本ページでは、東大阪エリアのピラティススタジオをまとめてご紹介します。
            </p>
            <div className="bg-warm-50 border-l-4 border-warm-400 p-6 mb-8">
              <h2 className="text-lg font-bold text-warm-900 mb-4">このような方におすすめです</h2>
              <ul className="space-y-2 text-warm-700">
                <li className="flex items-start"><span className="text-warm-400 mr-2">✓</span><span>東大阪でピラティススタジオを探している</span></li>
                <li className="flex items-start"><span className="text-warm-400 mr-2">✓</span><span>マシンピラティスを体験してみたい</span></li>
                <li className="flex items-start"><span className="text-warm-400 mr-2">✓</span><span>体験レッスンが受けられるスタジオを知りたい</span></li>
                <li className="flex items-start"><span className="text-warm-400 mr-2">✓</span><span>布施駅・河内小阪駅の近くで通いやすいスタジオを探している</span></li>
                <li className="flex items-start"><span className="text-warm-400 mr-2">✓</span><span>料金プランを比較したい</span></li>
              </ul>
            </div>
            <p className="text-warm-600 leading-relaxed">以下では、各スタジオの料金・体験レッスン・特徴をご紹介します。</p>
          </div>
        </section>

        <PriceComparisonTable studios={studios} areaName="東大阪" />

        {/* Studios List */}
        <section className="py-16 bg-warm-50" id="studios">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">
              東大阪のおすすめピラティススタジオ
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
              東大阪のピラティス料金相場【掲載2店の公式料金】
            </h2>
            <div className="bg-warm-50 rounded-lg p-6 md:p-8 border border-warm-200 mb-6">
              <p className="text-warm-600 leading-relaxed mb-6">
                掲載している2店の公式料金を、レッスンの形式別にまとめました（税込・2026年12月28日確認）。<strong>最新の料金は各スタジオの公式サイトでご確認ください。</strong>
              </p>
              <div className="overflow-x-auto">
                <table className="w-full text-sm border-collapse">
                  <thead>
                    <tr className="bg-warm-800 text-white">
                      <th className="px-4 py-3 text-left">種別</th>
                      <th className="px-4 py-3 text-left">公式料金</th>
                      <th className="px-4 py-3 text-left">特徴</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-warm-200">
                      <td className="px-4 py-3 font-medium">グループレッスン（Rintosull 布施店）</td>
                      <td className="px-4 py-3">月4回 8,800円／通い放題 13,800円・16,800円</td>
                      <td className="px-4 py-3 text-warm-600">13,800円は布施店ともう1店舗、16,800円はRintosull全店とLAVAなどの系列ブランドを利用できます。別途、運営管理費が月680円かかります。</td>
                    </tr>
                    <tr className="border-b border-warm-200 bg-warm-50">
                      <td className="px-4 py-3 font-medium">マンツーマンの月会員（Pilates Synergy 河内小阪）</td>
                      <td className="px-4 py-3">月4回 34,100円／月6回 49,500円／月8回 63,800円</td>
                      <td className="px-4 py-3 text-warm-600">1回50分で、1回あたり7,975円〜8,525円です。入会金は11,000円です。</td>
                    </tr>
                    <tr className="border-b border-warm-200">
                      <td className="px-4 py-3 font-medium">マンツーマンの1回券・回数券（Pilates Synergy 河内小阪）</td>
                      <td className="px-4 py-3">1回券 9,625円／5回券 46,750円／10回券 90,750円</td>
                      <td className="px-4 py-3 text-warm-600">15回券132,000円、20回券170,500円もあります。回数券の有効期限は6か月です。</td>
                    </tr>
                    <tr className="border-b border-warm-200">
                      <td className="px-4 py-3 font-medium">体験レッスン</td>
                      <td className="px-4 py-3">無料〜6,600円</td>
                      <td className="px-4 py-3 text-warm-600">Rintosull 布施店は無料、Pilates Synergy 河内小阪は店舗ページで2,980円、Q&Aで6,600円と案内されています。</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="text-warm-500 text-xs mt-4">※ 出典：<a href="https://rintosull.jp/shop/osaka/fuse/" target="_blank" rel="noopener noreferrer" className="underline">Rintosull 布施店</a>、<a href="https://pilates-synergy.com/studio/osaka-kawachikosaka/" target="_blank" rel="noopener noreferrer" className="underline">Pilates Synergy 河内小阪スタジオ</a>の各公式ページ（2026年12月28日確認）</p>
            </div>
          </div>
        </section>

        {/* How to Choose */}
        <section className="py-16 bg-warm-50" id="how-to-choose">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">
              東大阪でピラティススタジオを選ぶポイント
            </h2>
            <div className="space-y-6">
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <div className="flex items-center mb-3">
                  <span className="bg-warm-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">1</span>
                  <h3 className="text-lg font-bold text-warm-900">目的を明確にする</h3>
                </div>
                <p className="text-warm-600 leading-relaxed">ダイエット・姿勢改善・体幹強化・肩こり腰痛改善など、目的に応じて最適なスタジオは変わります。掲載している2店は、女性専用のグループレッスンを行うRintosull 布施店と、男女とも利用できるマンツーマン専門のPilates Synergy 河内小阪スタジオに分かれます。目的を整理してから選ぶのがおすすめです。</p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <div className="flex items-center mb-3">
                  <span className="bg-warm-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">2</span>
                  <h3 className="text-lg font-bold text-warm-900">通いやすさを最優先に</h3>
                </div>
                <p className="text-warm-600 leading-relaxed">掲載している2店は、布施駅から徒歩2分と河内小阪駅から徒歩4分の場所にあります。「駅から徒歩何分か」「自宅・職場からのアクセス」「営業時間が自分のライフスタイルに合うか」を必ずご確認ください。継続のしやすさが効果を大きく左右します。</p>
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
                <p className="text-warm-600 leading-relaxed">月会費だけでなく、入会金・施設利用料・ウェアレンタル代などの追加費用も含めて比較することをおすすめします。たとえば、Rintosull 布施店は毎月の運営管理費680円、Pilates Synergy 河内小阪スタジオは入会金11,000円がかかります。</p>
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
              東大阪のアクセス・通勤導線
            </h2>
            <div className="bg-warm-50 rounded-lg p-6 md:p-8 border border-warm-200">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white rounded-lg p-5 border border-warm-200">
                  <h3 className="font-bold text-warm-900 mb-3">主要駅</h3>
                  <p className="text-warm-700">近鉄布施駅・河内小阪駅</p>
                  <p className="text-warm-500 text-xs mt-2">それぞれの駅の近くに、掲載スタジオが1店ずつあります。</p>
                </div>
                <div className="bg-white rounded-lg p-5 border border-warm-200">
                  <h3 className="font-bold text-warm-900 mb-3">エリアの特徴</h3>
                  <p className="text-warm-700 text-sm leading-relaxed">大阪府東部にあり、掲載している2店はいずれも近鉄の駅から徒歩圏内です。</p>
                </div>
                <div className="bg-white rounded-lg p-5 border border-warm-200">
                  <h3 className="font-bold text-warm-900 mb-3">徒歩・電車でのアクセス</h3>
                  <p className="text-warm-700 text-sm leading-relaxed">Rintosull 布施店は布施駅東北出口から徒歩2分、Pilates Synergy 河内小阪スタジオは近鉄奈良線の河内小阪駅から徒歩4分です。</p>
                </div>
                <div className="bg-white rounded-lg p-5 border border-warm-200">
                  <h3 className="font-bold text-warm-900 mb-3">車でのアクセス</h3>
                  <p className="text-warm-700 text-sm leading-relaxed">Rintosull 布施店に駐車場はなく、駐輪場は1時間以内無料・以降12時間ごとに200円です。Pilates Synergy 河内小阪スタジオは、駐車場・駐輪場の利用についてLINEでの事前の問い合わせを案内しています。</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-16 bg-warm-50" id="faq">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">
              東大阪のピラティスに関するよくある質問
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
              東大阪市のピラティススタジオ2店をご紹介しました。費用を抑えてグループで続けたい女性の方はRintosull 布施店、1対1で指導を受けたい方はPilates Synergy 河内小阪スタジオが候補になります。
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
              東大阪のスタジオで体験レッスンを実施中です。<br />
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
      <ConsultantSection areaKey="higashi-osaka" areaName="東大阪" />

      <RelatedAreas currentSlug="higashi-osaka" />
      <SiteFooter />
    </>
  )
}

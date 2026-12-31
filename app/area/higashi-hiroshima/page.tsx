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
  alternates: { canonical: 'https://biyori-pilates.com/area/higashi-hiroshima/' },
  title: 'ピラティス東広島おすすめスタジオ｜料金プランの比較',
  description: '東広島市のピラティススタジオ6店（pilates K・ELEMENT・La pilates・A8Pilates・SteadyGo・Mana Pilates Studio）を比較しています。月4回11,220円〜の料金、体験0円〜4,800円、所在地と営業時間を公式サイトで確認して掲載しています。',
  keywords: 'ピラティス,東広島,広島県,スタジオ,おすすめ,マシンピラティス,体験レッスン,料金,比較',
}

const faqs = [
  {
    question: '東広島でピラティス、いくらから始められる？',
    answer: '月額制では、pilates K ゆめタウン東広島店が月4回11,220円（税込・ほかに施設維持費 月825円）です。マンツーマンの月4回は、ELEMENT 西条店が22,000円（1回30分）、La pilates 東広島店が40,000円（いずれも税込）です。1回ごとに払う場合は、Mana Pilates Studioのグループレッスンが1回3,000円、4回券10,000円です。SteadyGoは、八本松と豊栄の地域センターで1回1,500円からのグループ教室を開いています。1対1のレッスンは、A8Pilatesが1回7,000円、Mana Pilates Studioが1回8,000円、SteadyGoが1回8,800円です（この3店の料金表に税込・税抜の記載はありません。月額制の3店は2026年12月31日、ほかの3店は2026年12月27日に公式サイトで確認）。',
  },
  {
    question: '東広島の駅近でおすすめのスタジオは？',
    answer: 'JR西条駅からの所要時間は、公式サイトの案内でMana Pilates Studioが徒歩3分、A8Pilatesが徒歩4分です。SteadyGoは西条町寺家にあり、JR寺家駅から徒歩30分・タクシーで5分です。ELEMENT 西条店は西条駅発のバス「助実」停留所から徒歩3分、pilates K はバス停「ゆめタウン東広島前」から徒歩2分、La pilates 東広島店は東広島駅から車で7分です。',
  },
  {
    question: '東広島でマシンピラティスができるスタジオは？',
    answer: '掲載している6店のいずれでも受けられます。pilates K はグループレッスン、ELEMENT 西条店とLa pilates 東広島店はマンツーマンのマシンピラティスです。A8Pilatesはリフォーマーとキャデラックなど、SteadyGoはリフォーマー・チェア・キャデラック、Mana Pilates Studioはパーソナルレッスンでリフォーマー・タワー・チェアを使います。',
  },
  {
    question: '東広島のスタジオの体験レッスンはいくら？',
    answer: 'pilates K ゆめタウン東広島店は0円、La pilates 東広島店は3,000円（90分）、ELEMENT 西条店は3,300円（体験当日に入会した場合は免除）です（2026年12月31日 公式サイトで確認）。Mana Pilates Studioはグループ1,500円・パーソナル4,800円、A8Pilatesは4,000円（50分）、SteadyGoはパーソナル4,000円（税込・60分）・グループ2,000円（4名以上は1,000円）です。A8Pilatesの初回体験は、当面の間は平日のみの受付です（この3店は2026年12月27日に確認）。',
  },
  {
    question: '男性も通える東広島のスタジオは？',
    answer: 'SteadyGo・Mana Pilates Studio・ELEMENT 西条店は、男性も利用できると公式サイトで案内しています。pilates K は女性専用です。La pilates 東広島店も女性専用で、男性は紹介がある場合のみ利用できます。A8Pilatesは、2026年12月27日に確認した料金・店舗案内のページに性別の条件の記載がないため、予約時にご確認ください。',
  },
  {
    question: '車で通える東広島のスタジオは？',
    answer: 'SteadyGoはスタジオ前に4台分、Mana Pilates Studioは向かいに1台分、A8Pilatesは店舗から徒歩3分の場所に1台分の駐車場があります（2026年12月27日確認）。pilates K ゆめタウン東広島店には無料駐車場があり、La pilates 東広島店も駐車場ありと案内しています（2026年12月31日確認）。',
  },
]

export default function Page() {
  const area = areaStudios['higashi-hiroshima']
  if (!area) return null
  const studios = area.studios

  return (
    <>
      <FAQSchema faqs={faqs} />
      <BreadcrumbSchema items={[
        { name: 'ホーム', url: 'https://biyori-pilates.com/' },
        { name: '地域別', url: 'https://biyori-pilates.com/area/' },
        { name: '東広島', url: 'https://biyori-pilates.com/area/higashi-hiroshima/' },
      ]} />
      <Navigation />

      <main className="pt-20 bg-white">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-warm-50 to-warm-100 py-12 md:py-16">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="text-warm-400 text-xs mb-2">更新日 @2027年01月01日</p>
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-warm-900 mb-4">
              ピラティス東広島おすすめスタジオ<br className="hidden md:block" />
              人気スタジオの料金プランの比較
            </h1>
            <p className="text-warm-700 text-sm md:text-base leading-relaxed mt-4">
              東広島市は広島県の中央部にあり、広島大学や西条の酒蔵通りで知られています。本ページでは、市内のピラティススタジオ6店について、2026年12月27日と12月31日に各公式サイトで確認した料金・体験・所在地・営業時間をまとめました。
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
              <span className="text-warm-600">東広島</span>
            </nav>
          </div>
        </section>

        <TableOfContents areaName="東広島" studioNames={[...studios].sort((a,b)=>(((b as any).officialUrl||'').includes('felmat')?1:0)-(((a as any).officialUrl||'').includes('felmat')?1:0)).map((s) => s.name)} />

        {/* Introduction */}
        <section className="py-12 bg-white">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="text-warm-600 leading-relaxed mb-6">
              本ページでは、東広島エリアのピラティススタジオをまとめてご紹介します。
            </p>
            <div className="bg-warm-50 border-l-4 border-warm-400 p-6 mb-8">
              <h2 className="text-lg font-bold text-warm-900 mb-4">このような方におすすめです</h2>
              <ul className="space-y-2 text-warm-700">
                <li className="flex items-start"><span className="text-warm-400 mr-2">✓</span><span>東広島でピラティススタジオを探している</span></li>
                <li className="flex items-start"><span className="text-warm-400 mr-2">✓</span><span>マシンピラティスを体験してみたい</span></li>
                <li className="flex items-start"><span className="text-warm-400 mr-2">✓</span><span>体験レッスンが受けられるスタジオを知りたい</span></li>
                <li className="flex items-start"><span className="text-warm-400 mr-2">✓</span><span>JR西条駅付近で通いやすいスタジオを探している</span></li>
                <li className="flex items-start"><span className="text-warm-400 mr-2">✓</span><span>料金プランを比較したい</span></li>
              </ul>
            </div>
            <p className="text-warm-600 leading-relaxed">以下では、各スタジオの料金・体験レッスン・特徴をご紹介します。</p>
          </div>
        </section>

        <PriceComparisonTable studios={studios} areaName="東広島" />

        {/* Studios List */}
        <section className="py-16 bg-warm-50" id="studios">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">
              東広島のおすすめピラティススタジオ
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
              東広島のピラティス料金相場【掲載6店の公式料金】
            </h2>
            <div className="bg-warm-50 rounded-lg p-6 md:p-8 border border-warm-200 mb-6">
              <p className="text-warm-600 leading-relaxed mb-6">
                掲載している6店の公式料金を、レッスンの形式別にまとめました（pilates K・ELEMENT・La pilatesは2026年12月31日、ほかの3店は2026年12月27日確認）。前の3店は月額制、ほかの3店は都度払いまたは回数券で受けられます。<strong>最新の料金は各スタジオの公式サイトでご確認ください。</strong>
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
                    <tr className="border-b border-warm-200 bg-warm-50">
                      <td className="px-4 py-3 font-medium">月額制のグループ（月4回）</td>
                      <td className="px-4 py-3">11,220円</td>
                      <td className="px-4 py-3 text-warm-600">pilates K ゆめタウン東広島店（税込・施設維持費 月825円）。月8回は15,070円、マンスリープレミアムは17,820円</td>
                    </tr>
                    <tr className="border-b border-warm-200">
                      <td className="px-4 py-3 font-medium">月額制のマンツーマン（月4回）</td>
                      <td className="px-4 py-3">22,000円〜40,000円</td>
                      <td className="px-4 py-3 text-warm-600">ELEMENT 西条店 22,000円（1回30分）／La pilates 東広島店 40,000円（いずれも税込）</td>
                    </tr>
                    <tr className="border-b border-warm-200">
                      <td className="px-4 py-3 font-medium">グループレッスン（1回）</td>
                      <td className="px-4 py-3">1,500円〜3,850円</td>
                      <td className="px-4 py-3 text-warm-600">Mana Pilates Studio 3,000円（4回券は1回あたり2,500円）／SteadyGo 地域センターの教室1,500円〜、グループピラティス2〜5名で1名2,000〜3,500円／pilates K 3,850円</td>
                    </tr>
                    <tr className="border-b border-warm-200 bg-warm-50">
                      <td className="px-4 py-3 font-medium">パーソナルレッスン（1回）</td>
                      <td className="px-4 py-3">7,000円〜14,000円</td>
                      <td className="px-4 py-3 text-warm-600">A8Pilates 7,000円（50分）／Mana Pilates Studio 8,000円（60分）／SteadyGo 8,800円（60分）／La pilates 14,000円（一般通常コース）</td>
                    </tr>
                    <tr className="border-b border-warm-200">
                      <td className="px-4 py-3 font-medium">ペア・セミプライベート（1回・1名あたり）</td>
                      <td className="px-4 py-3">3,500円〜4,000円</td>
                      <td className="px-4 py-3 text-warm-600">Mana Pilates Studio 3,500円（2〜5名）／A8Pilates 4,000円（2名）</td>
                    </tr>
                    <tr className="border-b border-warm-200 bg-warm-50">
                      <td className="px-4 py-3 font-medium">体験レッスン</td>
                      <td className="px-4 py-3">0円〜4,800円</td>
                      <td className="px-4 py-3 text-warm-600">pilates K 0円／La pilates 3,000円／ELEMENT 3,300円／Mana Pilates Studio グループ1,500円・パーソナル4,800円／A8Pilates 4,000円／SteadyGo パーソナル4,000円・グループ2,000円（4名以上は1,000円）</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="text-warm-500 text-xs mt-4">※ 上記は掲載6店の公式料金です。A8Pilates・Mana Pilates Studio・SteadyGoは、SteadyGoの初回体験（税込）を除き、公式サイトに税込・税抜の記載がありません。</p>
            </div>
          </div>
        </section>

        {/* How to Choose */}
        <section className="py-16 bg-warm-50" id="how-to-choose">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">
              東広島でピラティススタジオを選ぶポイント
            </h2>
            <div className="space-y-6">
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <div className="flex items-center mb-3">
                  <span className="bg-warm-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">1</span>
                  <h3 className="text-lg font-bold text-warm-900">目的を明確にする</h3>
                </div>
                <p className="text-warm-600 leading-relaxed">ダイエット・姿勢改善・体幹強化・肩こり腰痛改善など、目的に応じて最適なスタジオは変わります。掲載している6店では、1対1を中心とするA8Pilates・SteadyGo・ELEMENT・La pilates、グループレッスンのpilates K、少人数のグループと1対1の両方を選べるMana Pilates Studioに分かれます。目的を整理してから選ぶのがおすすめです。</p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <div className="flex items-center mb-3">
                  <span className="bg-warm-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">2</span>
                  <h3 className="text-lg font-bold text-warm-900">通いやすさを最優先に</h3>
                </div>
                <p className="text-warm-600 leading-relaxed">掲載している6店のうち2店はJR西条駅から徒歩圏内にあり、ほかの4店はバスか車での来店が中心です。「駅から徒歩何分か」「自宅・職場からのアクセス」「営業時間が自分のライフスタイルに合うか」を必ずご確認ください。継続のしやすさが効果を大きく左右します。</p>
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
                <p className="text-warm-600 leading-relaxed">1回あたりの料金だけでなく、回数券の有効期限やキャンセル料も含めて比較することをおすすめします。たとえば、Mana Pilates Studioの4回券は2か月、SteadyGoの3回券Aは2か月が有効期限です。</p>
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
              東広島のアクセス・通勤導線
            </h2>
            <div className="bg-warm-50 rounded-lg p-6 md:p-8 border border-warm-200">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white rounded-lg p-5 border border-warm-200">
                  <h3 className="font-bold text-warm-900 mb-3">主要駅</h3>
                  <p className="text-warm-700">JR西条駅</p>
                  <p className="text-warm-500 text-xs mt-2">掲載6店のうち2店が、この駅から徒歩圏内です。</p>
                </div>
                <div className="bg-white rounded-lg p-5 border border-warm-200">
                  <h3 className="font-bold text-warm-900 mb-3">エリアの特徴</h3>
                  <p className="text-warm-700 text-sm leading-relaxed">広島県の中央部にあり、広島大学や西条の酒蔵通りで知られています。</p>
                </div>
                <div className="bg-white rounded-lg p-5 border border-warm-200">
                  <h3 className="font-bold text-warm-900 mb-3">徒歩・電車でのアクセス</h3>
                  <p className="text-warm-700 text-sm leading-relaxed">JR西条駅からMana Pilates Studioまで徒歩3分、A8Pilatesまで徒歩4分です。SteadyGoはJR寺家駅から徒歩30分、タクシーで5分です。ELEMENT 西条店はバス停「助実」から徒歩3分、pilates K はバス停「ゆめタウン東広島前」から徒歩2分です。詳しい道順は各スタジオの公式サイトでご確認ください。</p>
                </div>
                <div className="bg-white rounded-lg p-5 border border-warm-200">
                  <h3 className="font-bold text-warm-900 mb-3">車でのアクセス</h3>
                  <p className="text-warm-700 text-sm leading-relaxed">駐車場は、pilates K ゆめタウン東広島店（無料）とLa pilates 東広島店にあります。SteadyGoがスタジオ前に4台分、Mana Pilates Studioが向かいに1台分、A8Pilatesが店舗から徒歩3分の場所に1台分あります。A8Pilatesは、大型車の場合は予約時の連絡を案内しています。</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-16 bg-warm-50" id="faq">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">
              東広島のピラティスに関するよくある質問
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
              東広島市のピラティススタジオ6店をご紹介しました。1対1で受けたい方はA8Pilates・SteadyGo・ELEMENT・La pilates、グループから始めたい方はpilates KとMana Pilates Studioが候補になります。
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
              東広島のスタジオで体験レッスンを実施中です。<br />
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
      <ConsultantSection areaKey="higashi-hiroshima" areaName="東広島" />

      <RelatedAreas currentSlug="higashi-hiroshima" />
      <SiteFooter />
    </>
  )
}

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
  alternates: { canonical: 'https://biyori-pilates.com/area/gamo/' },
  title: 'ピラティス蒲生おすすめスタジオ｜料金プランの比較',
  description: '蒲生駅から電車で1駅の新越谷・南越谷駅前にあるマシンピラティス3店を比較しています。月4回8,800円〜の料金、体験0円〜5,500円、営業時間を2026年12月29日に各公式サイトで確認して掲載しています。',
  keywords: 'ピラティス,蒲生,埼玉県,スタジオ,おすすめ,マシンピラティス,体験レッスン,料金,比較',
}

const faqs = [
  {
    question: '蒲生でピラティス、いくらから始められる？',
    answer: '掲載している3店では、女性専用グループレッスンのRintosull 南越谷店が月4回8,800円です（税込・ほかに運営管理費680円/月）。マンツーマンのスタジオは、exeed pilates 南越谷店が月2回16,500円・月4回32,000円、パーソナルマシンピラティスSAKURA 越谷店が月4回33,000円です（税込・2026年12月29日 各公式サイトで確認）。',
  },
  {
    question: '蒲生の駅近でおすすめのスタジオは？',
    answer: '掲載している3店は、いずれも蒲生駅の隣の新越谷駅から徒歩1分です。JR武蔵野線の南越谷駅からは、Rintosull 南越谷店とSAKURA 越谷店が徒歩1分、exeed pilates 南越谷店が徒歩2分です。',
  },
  {
    question: '蒲生でマシンピラティスができるスタジオは？',
    answer: '掲載している3店は、すべてマシンピラティスに対応しています。Rintosull 南越谷店はリフォーマーを使う女性専用のグループレッスン、SAKURA 越谷店は女性専用のマンツーマン、exeed pilates 南越谷店は筋力トレーニングや整体ストレッチも組み合わせるマンツーマンです。',
  },
  {
    question: '蒲生に体験レッスン無料スタジオはある？',
    answer: 'Rintosull 南越谷店の体験会は0円です。exeed pilates 南越谷店は3,300円で、体験当日に入会すると0円になります。SAKURA 越谷店は5,500円で、体験時のレンタルウェアは無料です（税込・2026年12月29日 各公式サイトで確認）。',
  },
  {
    question: '早朝や夜に通えるスタジオは？',
    answer: '公式サイトの営業時間は、Rintosull 南越谷店が月〜金8:20〜22:30・土祝7:20〜20:00（日曜・第4木曜定休）、SAKURA 越谷店が8:00〜21:30（12/29〜1/3は休業）、exeed pilates 南越谷店が平日8:00〜23:00・土日8:00〜20:00（不定休）です。',
  },
  {
    question: '蒲生近隣のエリアは？',
    answer: '本ページ下部の「関連エリア」から、近隣エリアのスタジオ情報をご覧いただけます。複数のエリアを比較して、通いやすいスタジオをお探しください。',
  },
]

export default function Page() {
  const area = areaStudios['gamo']
  if (!area) return null
  const studios = area.studios

  return (
    <>
      <FAQSchema faqs={faqs} />
      <BreadcrumbSchema items={[
        { name: 'ホーム', url: 'https://biyori-pilates.com/' },
        { name: '地域別', url: 'https://biyori-pilates.com/area/' },
        { name: '蒲生', url: 'https://biyori-pilates.com/area/gamo/' },
      ]} />
      <Navigation />

      <main className="pt-20 bg-white">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-warm-50 to-warm-100 py-12 md:py-16">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="text-warm-400 text-xs mb-2">更新日 @2027年01月01日</p>
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-warm-900 mb-4">
              ピラティス蒲生おすすめスタジオ<br className="hidden md:block" />
              人気スタジオの料金プランの比較
            </h1>
            <p className="text-warm-700 text-sm md:text-base leading-relaxed mt-4">
              東武スカイツリーラインの蒲生駅は埼玉県越谷市にあり、JR武蔵野線の南越谷駅に接続する新越谷駅の隣の駅です。本ページでは、蒲生駅から電車で1駅の新越谷・南越谷駅前にあるマシンピラティス3店について、2026年12月29日に各公式サイトで確認した料金・体験・営業時間をまとめました。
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
              <span className="text-warm-600">蒲生</span>
            </nav>
          </div>
        </section>

        <section className="py-8 bg-white" id="quick-table"><div className="max-w-5xl mx-auto px-6 lg:px-8"><h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-4 text-center">蒲生から通えるピラティス早見表（料金・体験・場所）</h2><div className="bg-warm-50 border-l-4 border-warm-700 p-4 mb-5 text-sm text-warm-800 leading-relaxed space-y-2"><p className="font-bold">料金の答え（2026年12月29日に各公式ページで確認）</p><p><strong>月4回で最も安いのはRintosull 南越谷店の8,800円</strong>（税込・ほかに運営管理費 月680円）です。体験会は0円です。</p><p>マンツーマンなら、exeed pilates 南越谷店が月2回 16,500円から、SAKURA 越谷店が月4回 33,000円です。3店とも蒲生駅の隣の新越谷駅・南越谷駅の駅前にあります。</p></div>
        <div className="overflow-x-auto"><table className="w-full min-w-[640px] text-sm border-collapse"><thead><tr className="bg-warm-800 text-white"><th className="px-4 py-3 text-left">スタジオ</th><th className="px-4 py-3 text-left">体験</th><th className="px-4 py-3 text-left">月額・回数の料金</th><th className="px-4 py-3 text-left">形式</th><th className="px-4 py-3 text-left">場所</th></tr></thead><tbody>
          <tr className="border-b border-warm-200"><td className="px-4 py-3 font-medium">Rintosull 南越谷店</td><td className="px-4 py-3">0円</td><td className="px-4 py-3">月4回 8,800円／ライト 13,800円／プレミアムフリー 16,800円<br />運営管理費 月680円</td><td className="px-4 py-3">マシンのグループ（女性専用）</td><td className="px-4 py-3">南越谷駅南口・新越谷駅北口 徒歩1分<br />日曜・第4木曜休</td></tr>
          <tr className="border-b border-warm-200 bg-warm-50"><td className="px-4 py-3 font-medium">exeed pilates 南越谷店</td><td className="px-4 py-3">3,300円（当日入会で0円）</td><td className="px-4 py-3">月2回 16,500円／月3回 24,500円／月4回 32,000円<br />入会金 0円</td><td className="px-4 py-3">マシンの個別指導</td><td className="px-4 py-3">新越谷駅 徒歩1分・南越谷駅 徒歩2分</td></tr>
          <tr className="border-b border-warm-200"><td className="px-4 py-3 font-medium">SAKURA 越谷店</td><td className="px-4 py-3">5,500円</td><td className="px-4 py-3">月4回 33,000円／月8回 63,800円<br />回数券8枚 70,400円・入会金 33,000円</td><td className="px-4 py-3">マシンの個別指導（女性専用）</td><td className="px-4 py-3">新越谷駅西口・南越谷駅南口 徒歩1分</td></tr>
        </tbody></table></div>
        <p className="text-xs text-warm-500 mt-3 leading-relaxed">出典：<a href="https://rintosull.jp/shop/saitama/minami-koshigaya/" target="_blank" rel="noopener noreferrer" className="underline">Rintosull 南越谷店</a>／<a href="https://www.exeed-pilates-minamikoshigaya.com/" target="_blank" rel="noopener noreferrer" className="underline">exeed pilates 南越谷店</a>／<a href="https://sakura-pilates.jp/studios/koshigaya/" target="_blank" rel="noopener noreferrer" className="underline">SAKURA 越谷店</a>（いずれも2026年12月29日確認）。価格は税込です。料金やキャンペーンは変わることがあるため、申し込む前に公式サイトでご確認ください。</p>
        </div></section>
        <TableOfContents areaName="蒲生" studioNames={[...studios].sort((a,b)=>(((b as any).officialUrl||'').includes('felmat')?1:0)-(((a as any).officialUrl||'').includes('felmat')?1:0)).map((s) => s.name)} />

        {/* Introduction */}
        <section className="py-12 bg-white">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="text-warm-600 leading-relaxed mb-6">
              本ページでは、蒲生エリアのピラティススタジオをまとめてご紹介します。
            </p>
            <div className="bg-warm-50 border-l-4 border-warm-400 p-6 mb-8">
              <h2 className="text-lg font-bold text-warm-900 mb-4">このような方におすすめです</h2>
              <ul className="space-y-2 text-warm-700">
                <li className="flex items-start"><span className="text-warm-400 mr-2">✓</span><span>蒲生でピラティススタジオを探している</span></li>
                <li className="flex items-start"><span className="text-warm-400 mr-2">✓</span><span>マシンピラティスを体験してみたい</span></li>
                <li className="flex items-start"><span className="text-warm-400 mr-2">✓</span><span>体験レッスンが受けられるスタジオを知りたい</span></li>
                <li className="flex items-start"><span className="text-warm-400 mr-2">✓</span><span>蒲生駅から電車で1駅の範囲で通えるスタジオを探している</span></li>
                <li className="flex items-start"><span className="text-warm-400 mr-2">✓</span><span>料金プランを比較したい</span></li>
              </ul>
            </div>
            <p className="text-warm-600 leading-relaxed">以下では、各スタジオの料金・体験レッスン・特徴をご紹介します。</p>
          </div>
        </section>

        <PriceComparisonTable studios={studios} areaName="蒲生" />
        <AreaMarketComparison studios={studios} areaName="蒲生" />

        {/* Studios List */}
        <section className="py-16 bg-warm-50" id="studios">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">
              蒲生のおすすめピラティススタジオ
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
              蒲生から通えるピラティススタジオの料金の目安
            </h2>
            <div className="bg-warm-50 rounded-lg p-6 md:p-8 border border-warm-200 mb-6">
              <p className="text-warm-600 leading-relaxed mb-6">
                掲載している3店の公式料金を、レッスンの形式別にまとめました（税込・2026年12月29日確認）。<strong>最新の料金は各スタジオの公式サイトでご確認ください。</strong>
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
                      <td className="px-4 py-3">8,800円</td>
                      <td className="px-4 py-3 text-warm-600">Rintosull 南越谷店の料金です。ほかに運営管理費が月680円かかります。</td>
                    </tr>
                    <tr className="border-b border-warm-200 bg-warm-50">
                      <td className="px-4 py-3 font-medium">パーソナルレッスン（月4回）</td>
                      <td className="px-4 py-3">32,000円〜33,000円</td>
                      <td className="px-4 py-3 text-warm-600">exeed pilates 南越谷店とSAKURA 越谷店の料金です。</td>
                    </tr>
                    <tr className="border-b border-warm-200">
                      <td className="px-4 py-3 font-medium">回数券</td>
                      <td className="px-4 py-3">8回 70,400円／10回 84,000円</td>
                      <td className="px-4 py-3 text-warm-600">8回はSAKURA 越谷店、10回はexeed pilates 南越谷店（有効期限なし）の料金です。</td>
                    </tr>
                    <tr className="border-b border-warm-200 bg-warm-50">
                      <td className="px-4 py-3 font-medium">体験レッスン</td>
                      <td className="px-4 py-3">0円〜5,500円</td>
                      <td className="px-4 py-3 text-warm-600">Rintosullは0円、exeed pilatesは3,300円（当日入会で0円）、SAKURAは5,500円です。</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="text-warm-500 text-xs mt-4">※ 上記は掲載3店の公式料金です。キャンペーンの内容は各スタジオの公式サイトでご確認ください。</p>
            </div>
          </div>
        </section>

        {/* How to Choose */}
        <section className="py-16 bg-warm-50" id="how-to-choose">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">
              蒲生でピラティススタジオを選ぶポイント
            </h2>
            <div className="space-y-6">
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <div className="flex items-center mb-3">
                  <span className="bg-warm-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">1</span>
                  <h3 className="text-lg font-bold text-warm-900">目的を明確にする</h3>
                </div>
                <p className="text-warm-600 leading-relaxed">ダイエット・姿勢改善・体幹強化・肩こり腰痛改善など、目的に応じて最適なスタジオは変わります。掲載している3店には、女性専用のグループレッスンと、マンツーマンのスタジオがあります。目的を整理してから選ぶことをおすすめします。</p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <div className="flex items-center mb-3">
                  <span className="bg-warm-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">2</span>
                  <h3 className="text-lg font-bold text-warm-900">通いやすさを最優先に</h3>
                </div>
                <p className="text-warm-600 leading-relaxed">掲載している3店は、蒲生駅から電車で1駅の新越谷駅の駅前にあります。「駅から徒歩何分か」「自宅・職場からのアクセス」「営業時間が自分のライフスタイルに合うか」を必ずご確認ください。継続のしやすさが効果を大きく左右します。</p>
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
                <p className="text-warm-600 leading-relaxed">月会費だけでなく、入会金・施設利用料・ウェアレンタル代などの追加費用も含めて比較することをおすすめします。入会金は、exeed pilates 南越谷店が0円、Rintosull 南越谷店が体験当日の入会で0円、SAKURA 越谷店が33,000円です。</p>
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
              蒲生のアクセス・通勤導線
            </h2>
            <div className="bg-warm-50 rounded-lg p-6 md:p-8 border border-warm-200">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white rounded-lg p-5 border border-warm-200">
                  <h3 className="font-bold text-warm-900 mb-3">主要駅</h3>
                  <p className="text-warm-700">蒲生駅</p>
                  <p className="text-warm-500 text-xs mt-2">掲載しているスタジオの最寄り駅は、隣の新越谷駅とJR武蔵野線の南越谷駅です。</p>
                </div>
                <div className="bg-white rounded-lg p-5 border border-warm-200">
                  <h3 className="font-bold text-warm-900 mb-3">徒歩・電車でのアクセス</h3>
                  <p className="text-warm-700 text-sm leading-relaxed">蒲生駅から新越谷駅までは、東武スカイツリーラインで1駅です。掲載している3店は、いずれも新越谷駅から徒歩1分です。詳しい道順は各スタジオの公式サイトでご確認ください。</p>
                </div>
                <div className="bg-white rounded-lg p-5 md:col-span-2 border border-warm-200">
                  <h3 className="font-bold text-warm-900 mb-3">車でのアクセス</h3>
                  <p className="text-warm-700 text-sm leading-relaxed">Rintosull 南越谷店には駐車場・駐輪場がありません。exeed pilates 南越谷店は、店舗周辺のコインパーキングの利用を案内しています。SAKURA 越谷店は、道路の向かい側にコインパーキングがあると案内しています。</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-16 bg-warm-50" id="faq">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">
              蒲生のピラティスに関するよくある質問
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
              今回は蒲生（埼玉県）のおすすめピラティススタジオをご紹介しました。掲載している3店は、いずれも蒲生駅から電車で1駅の新越谷・南越谷駅前にあります。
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
              掲載している3店では、いずれも体験レッスンを受けられます。<br />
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
      <ConsultantSection areaKey="gamo" areaName="蒲生" />

      <RelatedAreas currentSlug="gamo" />
      <SiteFooter />
    </>
  )
}

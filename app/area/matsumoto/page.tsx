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
  alternates: { canonical: 'https://biyori-pilates.com/area/matsumoto/' },
  title: 'ピラティス松本おすすめスタジオ｜料金プランの比較',
  description: '松本（長野県）のおすすめピラティススタジオを比較しています。JR松本駅周辺の料金相場、マシン・パーソナル・女性専用の特徴、体験レッスン情報をまとめて掲載しています。',
  keywords: 'ピラティス,松本,長野県,スタジオ,おすすめ,マシンピラティス,体験レッスン,料金,比較',
}

const faqs = [
  {
    question: '松本でピラティス、いくらから始められる？',
    answer: 'グループは Pilates Studio L の月2回 8,600円・月4回 16,000円、FLEXI の1回 2,000円です。マンツーマンは FLEXI が1回 8,850円（55分）、DEP 長野松本店が月2回 17,000円からです（2026年12月26日・各公式サイトで確認）。',
  },
  {
    question: '松本の駅近でおすすめのスタジオは？',
    answer: '掲載店で松本駅から歩ける距離なのは DEP 長野松本店 Noah（お城口から1.2km・徒歩16分）です。FLEXI は塩尻北ICから車で10分、Pilates Studio L は筑摩にあり、3店とも駐車場があるため車で通う方に向いています。',
  },
  {
    question: '松本でマシンピラティスができるスタジオは？',
    answer: 'はい、松本にもマシンピラティス（リフォーマー）対応のスタジオがあります。本ページの料金比較表で「マシン」マーク付きのスタジオが該当します。マシンピラティスは初心者でも正しいフォームで効率よくトレーニングできるのが魅力です。',
  },
  {
    question: '松本に体験レッスン無料スタジオはある？',
    answer: '掲載店には体験無料の案内は見当たりませんでした（2026年12月26日確認）。DEP は初回体験 2,980円（通常 9,900円・LINE予約限定）、FLEXI はマシン体験60分 5,500円・グループ初回 1,500円です。Pilates Studio L は公式サイトに体験料金の記載がありません。',
  },
  {
    question: '松本近隣のエリアは？',
    answer: '松本周辺の都道府県内には他にもピラティススタジオがあります。本ページ下部の「関連エリア」セクションから近隣エリアの情報もご覧いただけます。複数エリアを比較して、ご自身に合うスタジオをお探しください。',
  },
]

export default function Page() {
  const area = areaStudios['matsumoto']
  if (!area) return null
  const studios = area.studios

  return (
    <>
      <FAQSchema faqs={faqs} />
      <BreadcrumbSchema items={[
        { name: 'ホーム', url: 'https://biyori-pilates.com/' },
        { name: '地域別', url: 'https://biyori-pilates.com/area/' },
        { name: '松本', url: 'https://biyori-pilates.com/area/matsumoto/' },
      ]} />
      <Navigation />

      <main className="pt-20 bg-white">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-warm-50 to-warm-100 py-12 md:py-16">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="text-warm-400 text-xs mb-2">更新日 @2026年12月26日</p>
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-warm-900 mb-4">
              ピラティス松本おすすめスタジオ<br className="hidden md:block" />
              人気スタジオの料金プランの比較
            </h1>
            <p className="text-warm-700 text-sm md:text-base leading-relaxed mt-4">
              長野県中部の信州中心都市、松本城と観光客も多い文化的エリアです。主要駅はJR松本駅です。本ページでは松本エリアで公式情報をもとに比較できるピラティススタジオをまとめました。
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
              <span className="text-warm-600">松本</span>
            </nav>
          </div>
        </section>

        <section className="py-8 bg-white" id="quick-table"><div className="max-w-5xl mx-auto px-6 lg:px-8"><h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-4 text-center">松本のピラティス早見表（料金・体験・場所）</h2><div className="bg-warm-50 border-l-4 border-warm-700 p-4 mb-5 text-sm text-warm-800 leading-relaxed space-y-2"><p className="font-bold">料金の答え（2026年12月26日に各公式ページで確認）</p><p>グループは Pilates Studio L が<strong>月2回 8,600円・月4回 16,000円</strong>（最大4名）、FLEXI のグループが1回 2,000円です。</p><p>マンツーマンは FLEXI が<strong>1回 8,850円・4回 31,100円</strong>（55分）、DEP が<strong>月2回 17,000円・月4回 32,000円</strong>（50分）です。</p><p>体験は DEP 2,980円、FLEXI のマシン体験 5,500円です。車で通う方は3店とも駐車場があります。</p></div>
        <div className="overflow-x-auto"><table className="w-full text-sm border-collapse"><thead><tr className="bg-warm-800 text-white"><th className="px-4 py-3 text-left whitespace-nowrap">スタジオ</th><th className="px-4 py-3 text-left whitespace-nowrap">体験</th><th className="px-4 py-3 text-left whitespace-nowrap">月額・回数の料金</th><th className="px-4 py-3 text-left whitespace-nowrap">形式</th><th className="px-4 py-3 text-left whitespace-nowrap">場所・営業時間</th></tr></thead><tbody>
<tr className="border-b border-warm-200"><td className="px-4 py-3 font-medium">ピラティススタジオDEP 長野松本店 Noah</td><td className="px-4 py-3">2,980円（通常 9,900円・LINE予約限定）</td><td className="px-4 py-3">月2回 17,000円・月4回 32,000円・月7回 54,600円</td><td className="px-4 py-3">マシン・個別50分</td><td className="px-4 py-3">松本駅お城口から徒歩16分・車5分／駐車場4台</td></tr><tr className="border-b border-warm-200 bg-warm-50"><td className="px-4 py-3 font-medium">ピラティススタジオFLEXI 松本店</td><td className="px-4 py-3">マシン体験60分 5,500円／グループ初回 1,500円</td><td className="px-4 py-3">パーソナル55分：1回 8,850円・4回 31,100円・8回 55,600円・12回 80,100円／75分：1回 10,600円・4回 38,100円／グループ60分：1回 2,000円（入会事務手数料 5,500円）</td><td className="px-4 py-3">マシン・個別／グループ</td><td className="px-4 py-3">神林2948-7（塩尻北ICから車10分・村井駅から車12分）／平日 9〜21時・土 9〜20時・日祝 9〜18時</td></tr><tr className="border-b border-warm-200"><td className="px-4 py-3 font-medium">Pilates Studio L</td><td className="px-4 py-3">公式に金額の記載なし</td><td className="px-4 py-3">グループ：1回 4,500円・月2回 8,600円・月4回 16,000円</td><td className="px-4 py-3">マシン・最大4名</td><td className="px-4 py-3">筑摩2-14-3 2F／駐車場4台／木・日・祝休み（火・金は隔週休み）</td></tr>
</tbody></table></div>
        <p className="text-xs text-warm-500 mt-3 leading-relaxed">FLEXI の回数券は有効期限180日です。出典：<a href="https://dep-pilates.com/shop/chubu/naganomatsumoto-noah/" target="_blank" rel="noopener noreferrer" className="underline">DEP 長野松本店</a>／<a href="https://flexi-pilates.com/course/personalp/" target="_blank" rel="noopener noreferrer" className="underline">FLEXI パーソナル</a>／<a href="https://flexi-pilates.com/course/grouptwo/" target="_blank" rel="noopener noreferrer" className="underline">FLEXI グループ</a>／<a href="https://flexi-pilates.com/trial/" target="_blank" rel="noopener noreferrer" className="underline">FLEXI 体験</a>／<a href="https://www.pilates-studio-l.com/" target="_blank" rel="noopener noreferrer" className="underline">Pilates Studio L</a>。料金やキャンペーンは変わることがあるため、申し込む前に公式サイトでご確認ください。</p></div></section>
        <TableOfContents areaName="松本" studioNames={[...studios].sort((a,b)=>(((b as any).officialUrl||'').includes('felmat')?1:0)-(((a as any).officialUrl||'').includes('felmat')?1:0)).map((s) => s.name)} />

        {/* Introduction */}
        <section className="py-12 bg-white">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="text-warm-600 leading-relaxed mb-6">
              本ページでは、松本エリアのピラティススタジオをまとめてご紹介します。
            </p>
            <div className="bg-warm-50 border-l-4 border-warm-400 p-6 mb-8">
              <h2 className="text-lg font-bold text-warm-900 mb-4">このような方におすすめです</h2>
              <ul className="space-y-2 text-warm-700">
                <li className="flex items-start"><span className="text-warm-400 mr-2">✓</span><span>松本でピラティススタジオを探している</span></li>
                <li className="flex items-start"><span className="text-warm-400 mr-2">✓</span><span>マシンピラティスを体験してみたい</span></li>
                <li className="flex items-start"><span className="text-warm-400 mr-2">✓</span><span>体験レッスンが受けられるスタジオを知りたい</span></li>
                <li className="flex items-start"><span className="text-warm-400 mr-2">✓</span><span>JR松本駅付近で通いやすいスタジオを探している</span></li>
                <li className="flex items-start"><span className="text-warm-400 mr-2">✓</span><span>料金プランを比較したい</span></li>
              </ul>
            </div>
            <p className="text-warm-600 leading-relaxed">以下では、各スタジオの料金・体験レッスン・特徴をご紹介します。</p>
          </div>
        </section>

        <PriceComparisonTable studios={studios} areaName="松本" />

        {/* Studios List */}
        <section className="py-16 bg-warm-50" id="studios">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">
              松本のおすすめピラティススタジオ
            </h2>
            <div className="space-y-8">
              {[...studios].sort((a,b)=>(((b as any).officialUrl||'').includes('felmat')?1:0)-(((a as any).officialUrl||'').includes('felmat')?1:0)).map((studio, index) => (
                <StudioCard key={index} studio={studio} index={index} />
              ))}
            </div>
          </div>
        </section>

        {/* Price Market */}
        <section className="py-16 bg-white" id="price-market"><div className="max-w-4xl mx-auto px-6 lg:px-8"><h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">松本のピラティス料金（掲載店の公式料金）</h2>
        <div className="overflow-x-auto"><table className="w-full text-sm border-collapse"><thead><tr className="bg-warm-800 text-white"><th className="px-4 py-3 text-left whitespace-nowrap">種別</th><th className="px-4 py-3 text-left whitespace-nowrap">掲載店の公式料金</th></tr></thead><tbody>
<tr className="border-b border-warm-200"><td className="px-4 py-3 font-medium">グループ（月額）</td><td className="px-4 py-3">月2回 8,600円・月4回 16,000円（Pilates Studio L）</td></tr><tr className="border-b border-warm-200 bg-warm-50"><td className="px-4 py-3 font-medium">グループ（1回）</td><td className="px-4 py-3">2,000円（FLEXI）・4,500円（Pilates Studio L）</td></tr><tr className="border-b border-warm-200"><td className="px-4 py-3 font-medium">マンツーマン</td><td className="px-4 py-3">1回 8,850円〜（FLEXI 55分）／月2回 17,000円〜（DEP 50分）</td></tr><tr className="border-b border-warm-200 bg-warm-50"><td className="px-4 py-3 font-medium">体験</td><td className="px-4 py-3">1,500円〜5,500円</td></tr>
</tbody></table></div>
        <p className="text-warm-600 mt-4 text-sm leading-relaxed">2026年12月26日に各公式サイトで確認した金額です。1回あたりで比べると、マンツーマンは DEP の月4回が 8,000円、FLEXI の4回券が 7,775円です。</p></div></section>

        {/* How to Choose */}
        <section className="py-16 bg-warm-50" id="how-to-choose">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">
              松本でピラティススタジオを選ぶポイント
            </h2>
            <div className="space-y-6">
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <div className="flex items-center mb-3">
                  <span className="bg-warm-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">1</span>
                  <h3 className="text-lg font-bold text-warm-900">目的を明確にする</h3>
                </div>
                <p className="text-warm-600 leading-relaxed">ダイエット・姿勢改善・体幹強化・肩こり腰痛改善など、目的に応じて最適なスタジオは変わります。松本エリアにもマシン専門・女性専用・パーソナル特化など特徴の異なるスタジオがあるので、目的を整理してから選ぶのがおすすめです。</p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <div className="flex items-center mb-3">
                  <span className="bg-warm-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">2</span>
                  <h3 className="text-lg font-bold text-warm-900">通いやすさを最優先に</h3>
                </div>
                <p className="text-warm-600 leading-relaxed">掲載店は松本駅から徒歩16分の店と、車で通う郊外の店に分かれます。「駅から徒歩何分か」「自宅・職場からのアクセス」「営業時間が自分のライフスタイルに合うか」を必ずご確認ください。継続のしやすさが効果を大きく左右します。</p>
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
                <p className="text-warm-600 leading-relaxed">月会費だけでなく、入会金・施設利用料・ウェアレンタル代などの追加費用も含めて比較することをおすすめします。松本でも入会金無料キャンペーンを実施するスタジオがあるので、タイミングを見計らうのも有効です。</p>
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
              松本のアクセス・通勤導線
            </h2>
            <div className="bg-warm-50 rounded-lg p-6 md:p-8 border border-warm-200">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white rounded-lg p-5 border border-warm-200">
                  <h3 className="font-bold text-warm-900 mb-3">主要駅</h3>
                  <p className="text-warm-700">JR松本駅</p>
                  <p className="text-warm-500 text-xs mt-2">本ページのスタジオはこの駅周辺を中心に掲載しています。</p>
                </div>
                <div className="bg-white rounded-lg p-5 border border-warm-200">
                  <h3 className="font-bold text-warm-900 mb-3">エリアの特徴</h3>
                  <p className="text-warm-700 text-sm leading-relaxed">長野県中部の信州中心都市、松本城と観光客も多い文化的エリアです。</p>
                </div>
                <div className="bg-white rounded-lg p-5 border border-warm-200">
                  <h3 className="font-bold text-warm-900 mb-3">徒歩・電車でのアクセス</h3>
                  <p className="text-warm-700 text-sm leading-relaxed">掲載店で松本駅から歩けるのは DEP 長野松本店（徒歩16分）です。FLEXI と Pilates Studio L は駐車場があり、車で通う方に向いています。詳しいアクセス情報は各スタジオの公式サイトでご確認ください。</p>
                </div>
                <div className="bg-white rounded-lg p-5 border border-warm-200">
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
              松本のピラティスに関するよくある質問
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
              今回は松本（長野県）のおすすめピラティススタジオをご紹介しました。松本エリアにはマシンピラティス専門・パーソナル・女性専用など、特徴の異なる選択肢があります。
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
              松本のスタジオで体験レッスンを実施中です。<br />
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
      <ConsultantSection areaKey="matsumoto" areaName="松本" />

      <RelatedAreas currentSlug="matsumoto" />
      <SiteFooter />
    </>
  )
}

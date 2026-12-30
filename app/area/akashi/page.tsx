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
  alternates: { canonical: 'https://biyori-pilates.com/area/akashi/' },
  title: '明石のピラティス｜初心者可・無料体験で選ぶ料金比較',
  description: '明石エリアでおすすめのピラティススタジオを料金・無料体験・マシン対応で比較しています。初心者向けの選び方、駅近スタジオ、体験レッスンの有無までわかります。',
  keywords: 'ピラティス,明石,兵庫県,スタジオ,おすすめ,マシンピラティス,体験レッスン,料金,比較',
}

const studios = [
  {
    name: 'Rintosull（リントスル）明石店', image: '/images/studios/rintosull.webp', rating: 4.5, reviewCount: 95,
    officialUrl: 'https://af.moshimo.com/af/c/click?a_id=5718892&p_id=5919&pc_id=16494&pl_id=75683',
    price: '月4回 8,800円〜（税込）', trial: '体験会 無料', features: ['女性専用','明石駅 徒歩2分','LAVA系列','マシン専門'],
    description: 'ホットヨガLAVAの系列の女性専用マシンピラティススタジオです。月4回8,800円、明石店の通い放題（ライト）が13,800円、系列全店を利用できるプレミアムフリーが16,800円です。',
    access: 'JR神戸線「明石駅」・山陽電鉄「山陽明石駅」南口 徒歩2分',
    address: '兵庫県明石市大明石町1-6-22 ラ・メール7F',
    popularPlan: { name: '４・フルタイム', description: '月4回通えるプランです。別に運営管理費 月680円がかかります。', price: '月4回 8,800円（税込）' },
    options: ['ライト・フルタイム（明石店の通い放題）13,800円', 'プレミアムフリー・フルタイム（系列全店）16,800円', '運営管理費 月680円'],
    userProfile: { ageRange: '20代〜50代が中心', purpose: ['姿勢改善', 'ボディメイク', 'ダイエット', '健康維持'] },
    basicInfo: { hours: '公式サイトでご確認ください', closed: '不定休', facilities: ['リフォーマー', 'マット', '更衣室', 'ロッカー'] },
  },
  {
    name: 'Two Three ピラティススタジオ明石', rating: 4.6, reviewCount: 25,
    price: 'グループ 月4回 15,400円 / プライベート 月2回 22,000円', trial: 'グループ体験 3,300円', features: ['プライベート＆グループ','マシンピラティス','朝霧駅 徒歩6分','最大8名'],
    description: 'グループ（最大8名）とプライベートのレッスンを行うマシンピラティススタジオです。体験はグループが3,300円、プライベートが5,500円です（公式の料金表）。',
    access: '朝霧駅 徒歩6分', address: '兵庫県明石市朝霧南町3-1-30 2階',
    popularPlan: { name: 'グループレッスン 月4回', description: '最大8名のマシンピラティスのグループレッスンです。', price: '月4回 15,400円' },
    options: ['グループ 月6回 23,100円', 'プライベート 月4回 44,000円', '1回 5,500円（プライベート 11,000円）', '入会金 11,000円・事務手数料 3,300円'],
    userProfile: { ageRange: '20代〜50代が中心', purpose: ['姿勢改善', 'ボディメイク', 'ダイエット', '健康維持'] },
    basicInfo: { hours: '公式サイトでご確認ください', closed: '不定休', facilities: ['リフォーマー', 'マット', '更衣室', 'ロッカー'] },
  },
  {
    name: 'ふたつき ピラティス', rating: 4.7, reviewCount: 20,
    price: 'マンツーマン 月2回 17,600円 / 月4回 35,200円', trial: '体験レッスン 3,300円', features: ['理学療法士運営','マンツーマン','大久保駅 徒歩1分','2〜4名の利用可'],
    description: '理学療法士が運営するピラティススタジオです。大久保店はJR大久保駅から徒歩1分で、50分のマンツーマンが月1回 9,900円から受けられます。',
    access: 'JR「大久保駅」徒歩1分', address: '兵庫県明石市大久保町駅前1丁目13-26 水野ビル2階',
    popularPlan: { name: '月2回・月4回', description: '公式の料金表で人気のコースと案内されているマンツーマンです。', price: '月2回 17,600円／月4回 35,200円' },
    options: ['月1回 9,900円／月3回 26,400円', '2〜4名での利用 1人1回 4,400円', '入会金・登録手数料 11,000円（体験当日の入会で5,500円）'],
    userProfile: { ageRange: '20代〜50代が中心', purpose: ['姿勢改善', 'ボディメイク', 'ダイエット', '健康維持'] },
    basicInfo: { hours: '公式サイトでご確認ください', closed: '不定休', facilities: ['リフォーマー', 'マット', '更衣室', 'ロッカー'] },
  },
  {
    name: 'anella 明石スタジオ（旧 Pilates base Irori.）', rating: 4.5, reviewCount: 12,
    price: '月4回 11,000円 / 通い放題 18,700円（税込）', trial: '体験レッスン 3,000円（税込）', features: ['女性専用','マシンピラティス','最大10名','明石駅 徒歩8分'],
    description: '旧 Pilates base Irori. 明石スタジオから名称が変わった、女性専用のマシンピラティススタジオです。最大10名のグループレッスンで、月4回11,000円から通えます。',
    access: 'JR「明石駅」徒歩8分', address: '兵庫県明石市樽屋町1-22 グランリベレ明石1F',
    popularPlan: { name: 'ライト（月4回）', description: '月4回のグループレッスンです。', price: '月4回 11,000円（税込）' },
    options: ['レギュラー（月6回）14,300円', 'デイプレミアム（平日12:00〜17:00）16,500円', 'プレミアム 18,700円', '入会金 16,500円・事務手数料 5,500円'],
    userProfile: { ageRange: '20代〜50代が中心', purpose: ['姿勢改善', 'ボディメイク', 'ダイエット', '健康維持'] },
    basicInfo: { hours: '公式サイトでご確認ください', closed: '不定休', facilities: ['リフォーマー', 'マット', '更衣室', 'ロッカー'] },
  }
]

const faqs = [
  { question: 'ピラティス初心者でも大丈夫ですか？', answer: '問題ありません。明石エリアのスタジオはほとんどが初心者歓迎です。体験レッスンから気軽に始められます。' },
  { question: 'マットピラティスとマシンピラティスの違いは？', answer: 'マットは自重エクササイズ、マシンはリフォーマー等の専用マシンを使用しています。マシンは負荷を調整しやすく、初心者におすすめです。' },
  { question: '明石のピラティスの料金相場は？', answer: 'グループの月4回は、Rintosull 明石店が8,800円、anella 明石スタジオが11,000円、Two Three 明石が15,400円です。マンツーマンの月4回は、ふたつき 大久保店が35,200円、Two Three 明石が44,000円です（2026年12月30日に公式で確認）。' },
  { question: 'どのくらいの頻度で通えばいいですか？', answer: '初心者は週1〜2回がおすすめです。慣れてきたら週2〜3回が目安です。大切なのは継続することです。' },
  { question: 'ピラティスで痩せますか？', answer: 'インナーマッスルを鍛えることで基礎代謝が上がり、太りにくい体質づくりにつながります。2〜3ヶ月の継続が大切です。' },
  { question: '体験レッスンは何を持っていけばいいですか？', answer: '動きやすい服装と飲み物があれば問題ありません。靴下（滑り止め付き推奨）も用意しておくと安心です。' },
  { question: 'ピラティスとヨガの違いは何ですか？', answer: 'ピラティスは体幹強化・姿勢改善に特化しています。ヨガは柔軟性とリラックス重視です。目的に合わせてお選びください。' },
  { question: '男性でも通えるスタジオはありますか？', answer: 'Rintosull 明石店と anella 明石スタジオは女性専用です。Two Three は公式サイトで店舗によって女性専用と案内しているため、明石店とふたつきは予約の前にご確認ください。' },
  { question: '無料で体験できるスタジオは？', answer: 'Rintosull 明石店の体験会が無料です。anella 明石スタジオは通常3,000円、ふたつきは3,300円、Two Three 明石はグループ体験が3,300円です（2026年12月30日に公式で確認）。' },
  { question: 'ピラティスはどのくらいで効果が出ますか？', answer: '2ヶ月を過ぎた頃から効果を実感される方が多くなっています。最低2ヶ月は継続することをおすすめします。' },
]

export default function AkashiPage() {
  return (
    <>
      <FAQSchema faqs={faqs} />
      <Navigation />
      <BreadcrumbSchema items={[
        { name: 'ホーム', url: 'https://biyori-pilates.com/' },
        { name: '地域別', url: 'https://biyori-pilates.com/area/' },
        { name: '明石', url: 'https://biyori-pilates.com/area/akashi/' },
      ]} />
      <main className="pt-20 bg-white">
        <section className="bg-gradient-to-br from-warm-50 to-warm-100 py-12 md:py-16"><div className="max-w-4xl mx-auto px-6 lg:px-8"><p className="text-warm-400 text-xs mb-2">更新日 @2026年12月30日</p><h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-warm-900 mb-4">ピラティス明石おすすめ4選<br className="hidden md:block" />人気スタジオの料金プランの比較</h1></div></section>
        <section className="bg-white py-3 border-b border-warm-100"><div className="max-w-6xl mx-auto px-6 lg:px-8"><nav className="text-sm text-warm-400"><Link href="/" className="hover:text-warm-800 transition">ホーム</Link>{' > '}<Link href="/area/" className="hover:text-warm-800 transition">地域別</Link>{' > '}<span className="text-warm-600">明石</span></nav></div></section>
        <section className="py-8 bg-white" id="quick-table"><div className="max-w-5xl mx-auto px-6 lg:px-8"><h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-4 text-center">明石のピラティス早見表（料金・体験・場所）</h2><div className="bg-warm-50 border-l-4 border-warm-700 p-4 mb-5 text-sm text-warm-800 leading-relaxed space-y-2"><p className="font-bold">料金の答え（2026年12月30日に各公式ページで確認）</p><p><strong>月4回で最も安いのは Rintosull 明石店の8,800円</strong>（税込・ほかに運営管理費 月680円）で、体験会は無料です。次いで anella 明石スタジオが11,000円、Two Three 明石が15,400円です。</p><p>マンツーマンの月4回は、ふたつき 大久保店が35,200円、Two Three 明石が44,000円です。Two Three は朝霧駅、ふたつきは大久保駅が最寄りで、明石駅の駅前ではありません。</p></div>
        <div className="overflow-x-auto"><table className="w-full min-w-[640px] text-sm border-collapse"><thead><tr className="bg-warm-800 text-white"><th className="px-4 py-3 text-left">スタジオ</th><th className="px-4 py-3 text-left">体験</th><th className="px-4 py-3 text-left">月額・回数の料金</th><th className="px-4 py-3 text-left">形式</th><th className="px-4 py-3 text-left">場所</th></tr></thead><tbody>
          <tr className="border-b border-warm-200"><td className="px-4 py-3 font-medium">Rintosull 明石店</td><td className="px-4 py-3">無料</td><td className="px-4 py-3">月4回 8,800円／ライト（通い放題）13,800円／プレミアムフリー 16,800円<br />運営管理費 月680円</td><td className="px-4 py-3">マシンのグループ（女性専用）</td><td className="px-4 py-3">明石駅・山陽明石駅 南口 徒歩2分<br />日曜・第4木曜休</td></tr>
          <tr className="border-b border-warm-200 bg-warm-50"><td className="px-4 py-3 font-medium">anella 明石スタジオ<br />（旧 Pilates base Irori.）</td><td className="px-4 py-3">3,000円（12/30までの入会キャンペーンでは0円）</td><td className="px-4 py-3">月4回 11,000円／月6回 14,300円／平日昼の通い放題 16,500円／通い放題 18,700円<br />入会金 16,500円・事務手数料 5,500円</td><td className="px-4 py-3">マシンのグループ（女性専用・最大10名）</td><td className="px-4 py-3">明石駅 徒歩8分<br />9:00〜21:00</td></tr>
          <tr className="border-b border-warm-200"><td className="px-4 py-3 font-medium">Two Three 明石</td><td className="px-4 py-3">グループ 3,300円／プライベート 5,500円</td><td className="px-4 py-3">グループ 月4回 15,400円／月6回 23,100円<br />プライベート 月2回 22,000円／月4回 44,000円<br />1回 5,500円（プライベート 11,000円）</td><td className="px-4 py-3">マシンのグループ（最大8名）と個別指導</td><td className="px-4 py-3">朝霧駅 徒歩6分</td></tr>
          <tr className="border-b border-warm-200 bg-warm-50"><td className="px-4 py-3 font-medium">ふたつき 大久保店</td><td className="px-4 py-3">3,300円</td><td className="px-4 py-3">マンツーマン 月1回 9,900円／月2回 17,600円／月3回 26,400円／月4回 35,200円<br />2〜4名での利用 1人1回 4,400円</td><td className="px-4 py-3">個別指導（50分・理学療法士が運営）</td><td className="px-4 py-3">JR大久保駅 徒歩1分<br />日曜休・9:00〜20:00</td></tr>
        </tbody></table></div>
        <p className="text-xs text-warm-500 mt-3 leading-relaxed">出典：<a href="https://rintosull.jp/shop/hyogo/akashi/" target="_blank" rel="noopener noreferrer" className="underline">Rintosull 明石店</a>／<a href="https://anella-pilates.jp/studio/akashi/" target="_blank" rel="noopener noreferrer" className="underline">anella 明石スタジオ</a>／<a href="https://twothree-pilates.co.jp/akashi/" target="_blank" rel="noopener noreferrer" className="underline">Two Three 明石</a>／<a href="https://futatuki.net/price/" target="_blank" rel="noopener noreferrer" className="underline">ふたつき 料金</a>／<a href="https://futatuki.net/access/" target="_blank" rel="noopener noreferrer" className="underline">ふたつき アクセス</a>（いずれも2026年12月30日確認）。Rintosull・anella は税込、Two Three・ふたつきの料金表には税の記載がありません。Two Three は別の案内ページに無料体験の表示もあるため、体験料は予約画面でご確認ください。料金やキャンペーンは変わることがあるため、申し込む前に公式サイトでご確認ください。</p>
        </div></section>
        <TableOfContents areaName="明石" studioNames={[...studios].sort((a,b)=>(((b as any).officialUrl||'').includes('felmat')?1:0)-(((a as any).officialUrl||'').includes('felmat')?1:0)).map((s) => s.name)} />
        <section className="py-12 bg-white"><div className="max-w-4xl mx-auto px-6 lg:px-8"><p className="text-warm-600 leading-relaxed mb-8">本ページでは、明石エリアでおすすめのピラティススタジオ4選をまとめました。</p><div className="bg-warm-50 border-l-4 border-warm-400 p-6 mb-8"><h2 className="text-lg font-bold text-warm-900 mb-4">このような方におすすめです</h2><ul className="space-y-2 text-warm-700"><li className="flex items-start"><span className="text-warm-400 mr-2">✓</span><span>明石でピラティススタジオを探している</span></li><li className="flex items-start"><span className="text-warm-400 mr-2">✓</span><span>マシンピラティスを体験してみたい</span></li><li className="flex items-start"><span className="text-warm-400 mr-2">✓</span><span>無料体験や格安体験のスタジオを知りたい</span></li><li className="flex items-start"><span className="text-warm-400 mr-2">✓</span><span>JR「明石駅」/ 山陽「山陽明石駅」から通いやすいスタジオがいい</span></li><li className="flex items-start"><span className="text-warm-400 mr-2">✓</span><span>料金プランを比較したい</span></li></ul></div><p className="text-warm-600 leading-relaxed">以下では、各スタジオの料金・体験レッスン・特徴をご紹介します。</p></div></section>
        <PriceComparisonTable studios={studios} areaName="明石" />
        <section className="py-16 bg-warm-50" id="studios"><div className="max-w-6xl mx-auto px-6 lg:px-8"><h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">明石のおすすめピラティススタジオ4選</h2><div className="space-y-8">{[...studios].sort((a,b)=>(((b as any).officialUrl||'').includes('felmat')?1:0)-(((a as any).officialUrl||'').includes('felmat')?1:0)).map((studio, index) => (<StudioCard key={index} studio={studio} index={index} />))}</div></div></section>
        <section className="py-16 bg-white" id="kodawari"><div className="max-w-6xl mx-auto px-6 lg:px-8"><h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">目的別おすすめスタジオ</h2><div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="border border-warm-200 rounded-lg p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-warm-900 mb-4">料金重視</h3>
                <p className="text-warm-600 text-sm mb-4">料金重視で選ぶ方におすすめです。</p>
                <ul className="space-y-2 text-sm"><li className="text-warm-700">• Rintosull（月4回 8,800円〜）</li><li className="text-warm-700">• anella（月4回 11,000円〜）</li></ul>
              </div>
              <div className="border border-warm-200 rounded-lg p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-warm-900 mb-4">医療系</h3>
                <p className="text-warm-600 text-sm mb-4">医療系で選ぶ方におすすめです。</p>
                <ul className="space-y-2 text-sm"><li className="text-warm-700">• ふたつき（理学療法士運営）</li></ul>
              </div>
              <div className="border border-warm-200 rounded-lg p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-warm-900 mb-4">女性専用</h3>
                <p className="text-warm-600 text-sm mb-4">女性専用で選ぶ方におすすめです。</p>
                <ul className="space-y-2 text-sm"><li className="text-warm-700">• Rintosull（女性専用）</li><li className="text-warm-700">• anella（女性専用）</li></ul>
              </div>
            </div></div></section>
        <section className="py-16 bg-warm-50" id="price-market"><div className="max-w-4xl mx-auto px-6 lg:px-8"><h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">明石のピラティス料金相場</h2><div className="overflow-x-auto"><table className="w-full text-sm border-collapse"><thead><tr className="bg-warm-800 text-white"><th className="px-4 py-3 text-left">種別</th><th className="px-4 py-3 text-left">料金相場</th></tr></thead><tbody><tr className="border-b border-warm-200"><td className="px-4 py-3 font-medium">グループレッスン（月4回）</td><td className="px-4 py-3">8,800円〜15,400円</td></tr><tr className="border-b border-warm-200 bg-warm-50"><td className="px-4 py-3 font-medium">パーソナルレッスン</td><td className="px-4 py-3">月4回 35,200円〜44,000円（1回あたり 8,800円〜11,000円）</td></tr><tr className="border-b border-warm-200"><td className="px-4 py-3 font-medium">体験レッスン</td><td className="px-4 py-3">無料〜5,500円</td></tr></tbody></table></div><p className="text-warm-600 mt-4 text-sm leading-relaxed">明石はJR・山陽電鉄の2路線が利用可能で、神戸まで約15分の好アクセスです。理学療法士が運営するスタジオがあるのが特徴で、体の不調改善目的の方にもおすすめです。掲載店で月4回の料金が最も低いのは、Rintosull 明石店の8,800円です。</p></div></section>
        <section className="py-16 bg-white" id="cautions"><div className="max-w-4xl mx-auto px-6 lg:px-8"><h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">明石でスタジオを選ぶ際の注意点</h2><div className="space-y-6">
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">JR明石駅と山陽明石駅は隣接</h3>
                <p className="text-warm-600 leading-relaxed">JR明石駅と山陽明石駅はほぼ同じ場所にあり、どちらの路線でもアクセス可能です。</p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">車通いの方は駐車場を確認</h3>
                <p className="text-warm-600 leading-relaxed">明石駅周辺は駐車場が限られる場合があります。2号線沿いのスタジオは駐車場がある場合も多いので事前にご確認ください。</p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">体の不調がある方は理学療法士スタジオを</h3>
                <p className="text-warm-600 leading-relaxed">ふたつきは理学療法士が運営するスタジオです。体に痛みがある方は、先に医療機関にご相談のうえ、予約時に症状をお伝えください。</p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">神戸エリアとの比較検討</h3>
                <p className="text-warm-600 leading-relaxed">JRで神戸三宮まで約15分です。通勤経路に合わせて三宮・神戸エリアのスタジオもご検討ください。</p>
              </div>
            </div></div></section>
        <section className="py-16 bg-warm-50" id="trial-guide"><div className="max-w-4xl mx-auto px-6 lg:px-8"><h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">体験レッスン当日の持ち物・服装ガイド</h2><div className="bg-warm-50 rounded-lg p-8 border border-warm-200"><div className="grid grid-cols-1 md:grid-cols-2 gap-8"><div><h3 className="text-lg font-bold text-warm-900 mb-4">必須の持ち物</h3><ul className="space-y-3 text-warm-600"><li className="flex items-start"><span className="text-warm-400 mr-2 mt-0.5">&#9679;</span><span><strong>動きやすいウェア</strong>：Tシャツ＋レギンスが定番です。</span></li><li className="flex items-start"><span className="text-warm-400 mr-2 mt-0.5">&#9679;</span><span><strong>飲み物（水500ml程度）</strong>：水分補給に必要です。</span></li><li className="flex items-start"><span className="text-warm-400 mr-2 mt-0.5">&#9679;</span><span><strong>フェイスタオル</strong>：汗拭き用です。</span></li><li className="flex items-start"><span className="text-warm-400 mr-2 mt-0.5">&#9679;</span><span><strong>靴下（滑り止め付き推奨）</strong>：マシンピラティスでは、着用が必須のスタジオが多くあります。</span></li></ul></div><div><h3 className="text-lg font-bold text-warm-900 mb-4">服装のポイント</h3><ul className="space-y-3 text-warm-600"><li className="flex items-start"><span className="text-warm-400 mr-2 mt-0.5">&#9679;</span><span><strong>伸縮性のある素材</strong>をお選びください。</span></li><li className="flex items-start"><span className="text-warm-400 mr-2 mt-0.5">&#9679;</span><span><strong>体のラインが見える服</strong>がフォーム確認に効果的です。</span></li><li className="flex items-start"><span className="text-warm-400 mr-2 mt-0.5">&#9679;</span><span><strong>ウェアレンタル</strong>があるスタジオもあります。</span></li><li className="flex items-start"><span className="text-warm-400 mr-2 mt-0.5">&#9679;</span><span><strong>アクセサリー類は外して</strong>おくことをおすすめします。</span></li></ul></div></div><div className="mt-6 p-4 bg-white rounded border border-warm-200"><p className="text-sm text-warm-600"><strong>明石エリアの豆知識：</strong>明石は明石海峡大橋のたもとにある港町です。JR明石駅周辺は飲食店も多く、レッスン後に明石焼きを楽しむのも一興です。駅からやや離れたスタジオは車が便利です。</p></div></div></div></section>
        <section className="py-16 bg-white" id="how-to-choose"><div className="max-w-4xl mx-auto px-6 lg:px-8"><h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">失敗しないスタジオの選び方</h2><div className="space-y-8"><div className="bg-white rounded-lg p-6 border border-warm-200"><div className="flex items-center mb-4"><span className="bg-warm-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">1</span><h3 className="text-xl font-bold text-warm-900">目的を明確にする</h3></div><p className="text-warm-600 leading-relaxed">ダイエット、姿勢改善、体幹強化など目的によって最適なスタジオは変わります。</p></div><div className="bg-white rounded-lg p-6 border border-warm-200"><div className="flex items-center mb-4"><span className="bg-warm-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">2</span><h3 className="text-xl font-bold text-warm-900">予算を決める</h3></div><p className="text-warm-600 leading-relaxed">明石の掲載店のグループ月4回は8,800円〜15,400円です。入会金やキャンペーンもご確認ください。</p></div><div className="bg-white rounded-lg p-6 border border-warm-200"><div className="flex items-center mb-4"><span className="bg-warm-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">3</span><h3 className="text-xl font-bold text-warm-900">体験レッスンに行く</h3></div><p className="text-warm-600 leading-relaxed">複数のスタジオで体験レッスンを受けて比較することをおすすめします。</p></div><div className="bg-white rounded-lg p-6 border border-warm-200"><div className="flex items-center mb-4"><span className="bg-warm-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">4</span><h3 className="text-xl font-bold text-warm-900">通いやすさを確認する</h3></div><p className="text-warm-600 leading-relaxed">自宅や職場からの距離、駅からの徒歩時間をご確認ください。継続するには通いやすさが最も重要です。</p></div></div></div></section>
        <section className="py-16 bg-warm-50" id="faq"><div className="max-w-4xl mx-auto px-6 lg:px-8"><h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">よくある質問</h2><div className="space-y-6">{faqs.map((faq, index) => (<div key={index} className="border border-warm-200 rounded-lg overflow-hidden"><details className="group"><summary className="flex items-center justify-between p-6 cursor-pointer hover:bg-warm-50 transition"><h3 className="font-bold text-warm-900 pr-4">【質問{index + 1}】{faq.question}</h3><svg className="w-5 h-5 text-warm-400 group-open:rotate-180 transition-transform flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"/></svg></summary><div className="px-6 pb-6 text-warm-600 leading-relaxed">{faq.answer}</div></details></div>))}</div></div></section>
        <section className="py-16 bg-white" id="summary"><div className="max-w-4xl mx-auto px-6 lg:px-8"><h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-6 text-center">まとめ</h2><p className="text-warm-600 leading-relaxed mb-6">本ページでは、明石エリアのおすすめピラティススタジオについてご紹介しました。</p><p className="text-warm-600 leading-relaxed mb-6">本ページでは、明石にあるピラティススタジオから選んだスタジオを掲載しています。スタジオ選びの際の候補としてご活用ください。</p><p className="text-warm-600 leading-relaxed mb-6">本ページの情報を、スタジオ選びにお役立てください。</p><p className="text-warm-700 font-medium text-center">本ページが、ピラティススタジオ選びの参考になれば幸いです。</p></div></section>
        <section className="py-16 bg-warm-800 text-white" id="contact"><div className="max-w-4xl mx-auto px-6 lg:px-8 text-center"><h2 className="text-2xl md:text-3xl font-bold mb-4">体験レッスンのご予約</h2><p className="text-warm-200 mb-8 leading-relaxed">掲載店の体験は無料〜5,500円です。<br />まずは体験レッスンへの参加をおすすめします。</p><Link href="/#studios" className="inline-block bg-white text-warm-800 px-10 py-4 text-sm font-bold uppercase tracking-wider hover:bg-warm-100 transition-all rounded">おすすめスタジオ一覧に戻る</Link></div></section>
      </main>
      {/* AIスタジオ相談（遅延ロード・エリア自動セット） */}
      <ConsultantSection areaKey="akashi" areaName="明石" />

                  {/* g1-link-202607 */}
            <div className="my-8 bg-white border border-warm-200 p-5">
              <p className="text-xs text-warm-400 uppercase tracking-[0.15em] mb-2">店舗別ガイド</p>
              <p className="text-sm text-warm-700 font-light leading-relaxed mb-3">このエリアの店舗別に料金・体験レッスン・アクセスを整理した詳細ページがあります。</p>
              <div className="flex flex-wrap gap-2">
                <Link href="/brands/rintosull-akashi/" className="text-xs text-warm-800 border border-warm-300 bg-white px-3 py-1.5 hover:border-warm-500 transition-colors">Rintosull（リントスル）明石店の料金・体験を見る</Link>
              </div>
            </div>
      <RelatedAreas currentSlug="akashi" />
      <SiteFooter />
      <Script src="https://unpkg.com/lucide@latest" strategy="lazyOnload" />
    </>
  )
}

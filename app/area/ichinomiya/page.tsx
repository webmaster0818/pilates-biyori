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
import { AreaConclusion } from '@/components/AreaConclusion'

export const metadata = {
  alternates: { canonical: 'https://biyori-pilates.com/area/ichinomiya/' },
  title: '一宮のピラティススタジオおすすめ6選｜無料体験・料金で比較',
  description: '一宮のピラティススタジオ6社を無料体験・料金・マシン対応で比較しています。各スタジオの料金プラン・アクセス・選び方のポイントを実データでまとめました。',
  keywords: 'ピラティス,一宮,愛知県,スタジオ,おすすめ,マシンピラティス,体験レッスン,料金,比較',
}

const studios = [
  {
    name: 'Pilates Mee 一宮店',
    officialUrl: 'https://t.felmat.net/fmcl?ak=F10273P.1.9146255O.U1357808',
    image: '/images/studios/pilates-mee.webp',
    price: 'セミパーソナル 月4回 19,800円〜（税込）',
    priceList: ['体験レッスン無料', 'セミパーソナル：月2回 11,000円／月4回 19,800円／通い放題 37,500円（税込）', 'パーソナル：月2回 22,000円／月4回 39,600円／月8回 70,400円（税込）'],
    trial: '体験レッスン無料',
    features: ['女性専用', 'マシンピラティス専門', '最大3名セミパーソナル＋完全パーソナル'],
    description: '女性専用のマシンピラティス専門スタジオです。1セッション最大3名のセミパーソナル形式で、グループより手厚くパーソナルより通いやすい価格帯が特徴です。尾張一宮駅 徒歩4分／名鉄本線 名鉄一宮駅 徒歩5分です。',
    access: '尾張一宮駅 徒歩4分／名鉄本線 名鉄一宮駅 徒歩5分',
    address: '〒491-0859 愛知県一宮市本町４丁目３−１ ルボテンサンビル 504',
    userProfile: {
      ageRange: '20代〜40代が中心',
      genderRatio: '女性100%（女性専用）',
      purpose: ['姿勢改善', 'ボディメイク', '体幹強化', '運動習慣づくり'],
    },
    basicInfo: {
      hours: '9:00〜21:15',
      closed: '不定休',
      facilities: ['女性専用トイレ', '着替えスペース', '全身鏡'],
    },
  },
  {
    name: 'ピラティス&ジム 1to1 一宮店',
    officialUrl: 'https://px.a8.net/svt/ejp?a8mat=45E3Q1+1E0H4Y+5G1I+5YJRM',
    image: '/images/studios/pilates-gym-1to1.webp',
    price: '都度払い 40分 6,600円〜（税込）', trial: '体験レッスン 無料（カウンセリング＋20分・通常5,500円・2026年12月28日 公式で確認）', features: ['40分6,600円〜','完全個室','女性専用','マシンピラティス×ゆるトレ'],
    description: '女性専用完全個室のボディメイクスタジオです。マシンピラティスと「ゆるトレ」を融合しています。都度払いは40分6,600円（税込）から、2ヶ月のダイエットコース（LINE食事指導つき）もあります',
    access: 'JR尾張一宮駅・名鉄一宮駅 徒歩1分', address: '愛知県一宮市栄4-1-5 aaaビル6F Bフロア',
    popularPlan: { name: 'ダイエットコース', description: '60分×16回（体験当日の入会で2回追加・計18回）、LINEでの食事指導つきです。', price: '2ヶ月 179,685円（税込・計18回の場合）' },
    options: ['体験レッスン無料（20分）', '都度払い 40分6,600円／60分9,900円／80分13,200円（税込・回数券として購入可）', 'ダイエットコース（2ヶ月）', '入会金無料'],
    userProfile: { ageRange: '20代〜50代が中心', genderRatio: '女性100%（女性専用）', purpose: ['姿勢改善', 'ボディメイク', 'ダイエット', '健康維持'] },
    basicInfo: { hours: '7:00〜23:00', closed: '不定休', facilities: ['リフォーマー', 'マット', '更衣室', 'ロッカー'] },
  },
  {
    name: 'Pilates cocowa',
    price: 'グループ 1回 1,500円／パーソナル 1回 4,500円〜',
    trial: '体験は公式LINEで問い合わせ',
    features: ['1回1,500円', '子連れ可', '60分のグループ', '女性向けの教室'],
    description: '江南市・小牧市・一宮市で開かれている、子連れで参加できるピラティス教室です。一宮では、九品町4丁目のエコ建築考房で「整えクラス」（60分）が案内されています。グループは1回1,500円、ヨガマットのレンタルは100円です（公式・2026年12月28日確認）。開催日は、公式サイトのカレンダーか公式LINEでご確認ください。',
    access: '一宮市九品町4丁目（エコ建築考房）',
    address: '愛知県一宮市九品町4丁目（エコ建築考房内）',
    popularPlan: { name: '整えクラス', description: '初心者や産後の方も参加できる60分のグループレッスンです。', price: '1回 1,500円' },
    options: ['グループ 1回 1,500円（60分）', 'パーソナル 1回 4,500円〜（60分・初回75分）', '出張ピラティス 1,500円〜（60分）', 'ヨガマットのレンタル 100円'],
    userProfile: { ageRange: '20代〜50代が中心', purpose: ['姿勢改善', 'ボディメイク', '体幹強化', '健康維持'] },
    basicInfo: { hours: '公式カレンダーでご確認ください', closed: '開催日のみ', facilities: ['ヨガマット（レンタル）'] },
  },
  {
    name: 'ピラティスK 木曽川店', image: '/images/studios/pilates-k.webp', rating: 4.6, reviewCount: 80,
    officialUrl: 'https://t.afi-b.com/visit.php?a=O11543l-G384824n&p=E9887623',
    price: '月4回 11,220円／月8回 15,070円（税込）', trial: '体験レッスン 無料', features: ['女性専用','平和堂木曽川2階','無料駐車場','体験無料'],
    description: '女性専用のマシンピラティス専門スタジオです。平和堂木曽川の2階にあり、無料の駐車場があります。最寄りはバス停「中起」（徒歩3分）です。',
    access: 'バス停「中起」徒歩3分（平和堂木曽川2階・無料駐車場あり）', address: '愛知県一宮市木曽川町里小牧字清水52 平和堂木曽川2階',
    popularPlan: { name: '人気プラン', description: '月4回のマシンのグループレッスンです。', price: '月4回 11,220円（税込）' },
    options: ['月8回 15,070円／プレミアム（毎日2レッスンまで）17,820円（税込）', '施設維持費 月825円（税込）', '入会時の初期費用 13,530円（税込）', '料金は公式の店舗ページ（2026年12月28日確認）'],
    userProfile: { ageRange: '20代〜50代が中心', purpose: ['姿勢改善', 'ボディメイク', 'ダイエット', '健康維持'] },
    basicInfo: { hours: '公式サイトでご確認ください', closed: '不定休', facilities: ['リフォーマー', 'マット', '更衣室', 'ロッカー'] },
  },
  {
    name: 'パーソナルマシンピラティス 一宮',
    price: '公式サイトを確認できず、料金は不明（12/28時点）',
    trial: '公式で確認できない（12/28時点）',
    features: ['公式情報を確認中'],
    description: '2026年12月28日に店名と市名で探しましたが、公式サイトを見つけられませんでした。料金・体験・営業時間・設備は、公式の情報では確認できていません。行く前に、営業しているかどうかも含めて店舗に直接ご確認ください。',
    access: '愛知県一宮市（公式で確認できない）',
    address: '愛知県一宮市（詳しい住所は公式で確認できない）',
    popularPlan: { name: '確認できない', description: '公式の料金表を確認できていません。', price: '公式サイトを確認できず、料金は不明（12/28時点）' },
    options: ['公式の料金表は確認できない（12/28時点）'],
    userProfile: { ageRange: '20代〜50代が中心', purpose: ['姿勢改善', 'ボディメイク', '体幹強化', '健康維持'] },
    basicInfo: { hours: '公式サイトでご確認ください', closed: '公式サイトでご確認ください', facilities: [] },
  },
  {
    name: '24/7ピラティス 一宮店',
    officialUrl: 'https://t.felmat.net/fmcl?ak=J11817X.1.B1620582.U1357808',
    image: '/images/studios/247-pilates.webp',
    price: '月2回 14,500円〜 / 月4回 27,000円〜 / 月8回 52,000円〜（税込）',
    trial: '体験レッスン 無料（説明含め約60分・手ぶらで参加可能）',
    features: ['マシンピラティス', '女性専用', '完全個室パーソナル', '入会金不要・月謝制'],
    description: '完全個室・マンツーマンの女性専用パーソナルピラティススタジオです。入会金不要の月謝制で、一人ひとりに合わせたオリジナルプログラムを提供しています。尾張一宮駅から駅直結です。※一部のご案内やサポート対応は、男性スタッフが行う場合がございます。※24/7Workout併設店舗のため、パーソナルトレーニングの男性会員様がご来店される場合もございます。',
    access: '尾張一宮駅から駅直結',
    address: '愛知県一宮市新生1-1-1 イチ＊ビル本館7F',
    popularPlan: {
      name: '月4回プラン',
      description: '完全個室でマシンを使ったマンツーマン指導しています。入会金不要の月謝制です。',
      price: '月4回 27,000円〜（税込）',
    },
    options: [
      'なし',
    ],
    userProfile: {
      ageRange: '20代〜50代と幅広い',
      genderRatio: '女性専用',
      purpose: ['ボディメイク', 'ダイエット', '姿勢改善', '健康維持'],
    },
    basicInfo: {
      hours: '10:00〜21:00',
      closed: '年中無休',
      facilities: ['ロッカー', 'パウダールーム', 'Wi-Fi'],
    },
  },
]

const faqs = [
  { question: 'ピラティス初心者でも大丈夫ですか？', answer: '問題ありません。一宮エリアのスタジオはほとんどが初心者歓迎です。体験レッスンから気軽に始められます。' },
  { question: 'マットピラティスとマシンピラティスの違いは？', answer: 'マットは自重エクササイズ、マシンはリフォーマー等の専用マシンを使用しています。マシンは負荷を調整しやすく、初心者におすすめです。' },
  { question: '一宮のピラティスの料金相場は？', answer: 'マシンの月4回は、ピラティスK 木曽川店のグループが11,220円、Pilates Mee 一宮店のセミパーソナルが19,800円です。マンツーマンは、24/7ピラティスが月4回 27,000円〜、Pilates Mee が月4回 39,600円、1to1 が1回 6,600円（40分）です（税込・各公式・2026年12月28日確認）。' },
  { question: 'どのくらいの頻度で通えばいいですか？', answer: '初心者は週1〜2回がおすすめです。慣れてきたら週2〜3回が目安です。大切なのは継続することです。' },
  { question: 'ピラティスで痩せますか？', answer: 'インナーマッスルを鍛えることで基礎代謝が上がり、太りにくい体質づくりにつながります。2〜3ヶ月の継続が大切です。' },
  { question: '体験レッスンは何を持っていけばいいですか？', answer: '動きやすい服装と飲み物があれば問題ありません。靴下（滑り止め付き推奨）も用意しておくと安心です。' },
  { question: 'ピラティスとヨガの違いは何ですか？', answer: 'ピラティスは体幹強化・姿勢改善に特化しています。ヨガは柔軟性とリラックス重視です。目的に合わせてお選びください。' },
  { question: '男性でも通えるスタジオはありますか？', answer: '掲載店のうち Pilates Mee・ピラティスK・24/7ピラティス・1to1 の4店は女性専用です。Pilates cocowa は公式サイトで女性向けの教室と案内されています。パーソナルマシンピラティス 一宮は公式サイトを確認できないため、直接お問い合わせください。' },
  { question: '無料で体験できるスタジオは？', answer: 'Pilates Mee 一宮店・ピラティスK 木曽川店・24/7ピラティス 一宮店・1to1 一宮店の4店は、体験が0円です（各公式・2026年12月28日確認）。' },
  { question: 'ピラティスはどのくらいで効果が出ますか？', answer: '2ヶ月を過ぎた頃から効果を実感される方が多くなっています。最低2ヶ月は継続することをおすすめします。' },
]

export default function IchinomiyaPage() {
  return (
    <>
      <FAQSchema faqs={faqs} />
      <Navigation />
      <BreadcrumbSchema items={[
        { name: 'ホーム', url: 'https://biyori-pilates.com/' },
        { name: '地域別', url: 'https://biyori-pilates.com/area/' },
        { name: '一宮', url: 'https://biyori-pilates.com/area/ichinomiya/' },
      ]} />
      <main className="pt-20 bg-white">
        <section className="bg-gradient-to-br from-warm-50 to-warm-100 py-12 md:py-16"><div className="max-w-4xl mx-auto px-6 lg:px-8"><p className="text-warm-400 text-xs mb-2">更新日 @2027年01月01日</p><h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-warm-900 mb-4">ピラティス一宮おすすめ6選<br className="hidden md:block" />人気スタジオの料金プランの比較</h1></div></section>
        <section className="bg-white py-3 border-b border-warm-100"><div className="max-w-6xl mx-auto px-6 lg:px-8"><nav className="text-sm text-warm-400"><Link href="/" className="hover:text-warm-800 transition">ホーム</Link>{' > '}<Link href="/area/" className="hover:text-warm-800 transition">地域別</Link>{' > '}<span className="text-warm-600">一宮</span></nav></div></section>
        <AreaConclusion studios={studios} areaName="一宮" />


        <section className="py-8 bg-white" id="quick-table"><div className="max-w-5xl mx-auto px-6 lg:px-8"><h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-4 text-center">一宮のピラティス早見表（料金・体験・場所）</h2><div className="bg-warm-50 border-l-4 border-warm-700 p-4 mb-5 text-sm text-warm-800 leading-relaxed space-y-2"><p className="font-bold">料金の答え（2026年12月28日に各公式ページで確認）</p><p>一宮駅の近くで月額が一番低いのは <strong>Pilates Mee 一宮店のセミパーソナル 月2回 11,000円（月4回 19,800円・税込）</strong>です。車で通うなら、木曽川のピラティスK が月4回 11,220円（税込）で、無料の駐車場があります。</p><p>体験は、下の4店とも0円です。マンツーマンは、1to1 が1回 6,600円（40分）、24/7ピラティスが月2回 14,500円からです。4店とも女性専用です。</p></div>
          <div className="overflow-x-auto"><table className="w-full min-w-[760px] text-sm border-collapse"><thead><tr className="bg-warm-800 text-white"><th className="px-4 py-3 text-left whitespace-nowrap">スタジオ</th><th className="px-4 py-3 text-left whitespace-nowrap">体験</th><th className="px-4 py-3 text-left whitespace-nowrap">月額・回数の料金</th><th className="px-4 py-3 text-left whitespace-nowrap">形式</th><th className="px-4 py-3 text-left whitespace-nowrap">場所・営業時間</th></tr></thead><tbody>
            <tr className="border-b border-warm-200"><td className="px-4 py-3 font-medium">Pilates Mee 一宮店</td><td className="px-4 py-3">0円</td><td className="px-4 py-3">セミパーソナル 月2回 11,000円／月4回 19,800円／通い放題 37,500円、パーソナル 月4回 39,600円（税込）</td><td className="px-4 py-3">マシン・最大3名／マンツーマン</td><td className="px-4 py-3">尾張一宮駅 徒歩4分・名鉄一宮駅 徒歩5分／9:00〜21:15</td></tr>
            <tr className="border-b border-warm-200 bg-warm-50"><td className="px-4 py-3 font-medium">ピラティスK 木曽川店</td><td className="px-4 py-3">0円</td><td className="px-4 py-3">月4回 11,220円／月8回 15,070円／プレミアム 17,820円（税込）。別に施設維持費 月825円、入会時 13,530円</td><td className="px-4 py-3">マシンのグループ</td><td className="px-4 py-3">平和堂木曽川2階・バス停「中起」徒歩3分・無料駐車場／日月休み</td></tr>
            <tr className="border-b border-warm-200"><td className="px-4 py-3 font-medium">24/7ピラティス 一宮店</td><td className="px-4 py-3">0円</td><td className="px-4 py-3">月2回 14,500円〜／月4回 27,000円〜／月8回 52,000円〜（税込）。入会金なし</td><td className="px-4 py-3">マシンのマンツーマン・個室</td><td className="px-4 py-3">尾張一宮駅 直結（イチ＊ビル本館7F）／10:00〜21:00</td></tr>
            <tr className="border-b border-warm-200 bg-warm-50"><td className="px-4 py-3 font-medium">ピラティス&amp;ジム 1to1 一宮店</td><td className="px-4 py-3">0円（20分・通常 5,500円）</td><td className="px-4 py-3">40分 6,600円／60分 9,900円／80分 13,200円（税込）</td><td className="px-4 py-3">マシンのマンツーマン・個室</td><td className="px-4 py-3">尾張一宮駅・名鉄一宮駅 徒歩1分／7:00〜23:00</td></tr>
          </tbody></table></div>
          <p className="text-xs text-warm-500 mt-3 leading-relaxed">Pilates cocowa は開催日が決まっているグループの教室（1回 1,500円）のため、表に入れていません。パーソナルマシンピラティス 一宮は、公式ページを確認できませんでした（12月28日時点）。出典：<a href="https://m-pilates.com/shop/aichi/ichinomiya/" target="_blank" rel="noopener noreferrer" className="underline">Pilates Mee 一宮店</a>／<a href="https://pilates-k.jp/studio/aichi/kisogawa" target="_blank" rel="noopener noreferrer" className="underline">pilates K 木曽川店</a>／<a href="https://247-sports.jp/pilates/studio/toukai/aichi/ichinomiya.html" target="_blank" rel="noopener noreferrer" className="underline">24/7 Pilates 一宮店</a>／<a href="https://azure-collaboration.co.jp/studios/ichinomiya/" target="_blank" rel="noopener noreferrer" className="underline">1to1 一宮店</a>／<a href="https://azure-collaboration.co.jp/price/" target="_blank" rel="noopener noreferrer" className="underline">1to1 料金</a></p>
        </div></section>

        <TableOfContents areaName="一宮" studioNames={[...studios].sort((a,b)=>(((b as any).officialUrl||'').includes('felmat')?1:0)-(((a as any).officialUrl||'').includes('felmat')?1:0)).map((s) => s.name)} />
        <section className="py-12 bg-white"><div className="max-w-4xl mx-auto px-6 lg:px-8"><p className="text-warm-600 leading-relaxed mb-8">本ページでは、一宮エリアでおすすめのピラティススタジオ6選をまとめました。</p><div className="bg-warm-50 border-l-4 border-warm-400 p-6 mb-8"><h2 className="text-lg font-bold text-warm-900 mb-4">このような方におすすめです</h2><ul className="space-y-2 text-warm-700"><li className="flex items-start"><span className="text-warm-400 mr-2">✓</span><span>一宮でピラティススタジオを探している</span></li><li className="flex items-start"><span className="text-warm-400 mr-2">✓</span><span>マシンピラティスを体験してみたい</span></li><li className="flex items-start"><span className="text-warm-400 mr-2">✓</span><span>無料体験や格安体験のスタジオを知りたい</span></li><li className="flex items-start"><span className="text-warm-400 mr-2">✓</span><span>JR「尾張一宮駅」/ 名鉄「名鉄一宮駅」から通いやすいスタジオがいい</span></li><li className="flex items-start"><span className="text-warm-400 mr-2">✓</span><span>料金プランを比較したい</span></li></ul></div><p className="text-warm-600 leading-relaxed">以下では、各スタジオの料金・体験レッスン・特徴をご紹介します。</p></div></section>
        <PriceComparisonTable studios={studios} areaName="一宮" />
        <section className="py-16 bg-warm-50" id="studios"><div className="max-w-6xl mx-auto px-6 lg:px-8"><h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">一宮のおすすめピラティススタジオ6選</h2><div className="space-y-8">{[...studios].sort((a,b)=>(((b as any).officialUrl||'').includes('felmat')?1:0)-(((a as any).officialUrl||'').includes('felmat')?1:0)).map((studio, index) => (<StudioCard key={index} studio={studio} index={index} />))}</div></div></section>
        <section className="py-16 bg-white" id="kodawari"><div className="max-w-6xl mx-auto px-6 lg:px-8"><h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">目的別おすすめスタジオ</h2><div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="border border-warm-200 rounded-lg p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-warm-900 mb-4">料金重視</h3>
                <p className="text-warm-600 text-sm mb-4">料金重視で選ぶ方におすすめです。</p>
                <ul className="space-y-2 text-sm"><li className="text-warm-700">• Pilates cocowa（1回 1,500円）</li><li className="text-warm-700">• 1to1（40分 6,600円〜）</li></ul>
              </div>
              <div className="border border-warm-200 rounded-lg p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-warm-900 mb-4">女性専用</h3>
                <p className="text-warm-600 text-sm mb-4">女性専用で選ぶ方におすすめです。</p>
                <ul className="space-y-2 text-sm"><li className="text-warm-700">• ピラティスK（体験無料）</li><li className="text-warm-700">• 1to1（完全個室）</li></ul>
              </div>
              <div className="border border-warm-200 rounded-lg p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-warm-900 mb-4">大手ブランド</h3>
                <p className="text-warm-600 text-sm mb-4">大手ブランドで選ぶ方におすすめです。</p>
                <ul className="space-y-2 text-sm"><li className="text-warm-700">• ピラティスK（平和堂木曽川2階）</li></ul>
              </div>
            </div></div></section>
        <section className="py-16 bg-warm-50" id="price-market"><div className="max-w-4xl mx-auto px-6 lg:px-8"><h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">一宮のピラティス料金相場</h2><div className="overflow-x-auto"><table className="w-full text-sm border-collapse"><thead><tr className="bg-warm-800 text-white"><th className="px-4 py-3 text-left">種別</th><th className="px-4 py-3 text-left">料金相場</th></tr></thead><tbody><tr className="border-b border-warm-200"><td className="px-4 py-3 font-medium">グループレッスン（月4回）</td><td className="px-4 py-3">11,220円（ピラティスK）／セミパーソナル 19,800円（Pilates Mee）</td></tr><tr className="border-b border-warm-200 bg-warm-50"><td className="px-4 py-3 font-medium">パーソナルレッスン</td><td className="px-4 py-3">1回 6,600円（1to1・40分）／月4回 27,000円〜39,600円</td></tr><tr className="border-b border-warm-200"><td className="px-4 py-3 font-medium">体験レッスン</td><td className="px-4 py-3">0円（Pilates Mee・ピラティスK・24/7・1to1）</td></tr></tbody></table></div><p className="text-warm-600 mt-4 text-sm leading-relaxed">一宮はJR・名鉄の2路線が利用可能で名古屋まで約15分です。マットの Pilates cocowa は1回1,500円です（開催日のみ）。平和堂木曽川2階のピラティスKは駐車場が無料で、車で通えます。</p></div></section>
        <section className="py-16 bg-white" id="cautions"><div className="max-w-4xl mx-auto px-6 lg:px-8"><h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">一宮でスタジオを選ぶ際の注意点</h2><div className="space-y-6">
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">JR尾張一宮駅と名鉄一宮駅は隣接</h3>
                <p className="text-warm-600 leading-relaxed">JR尾張一宮駅と名鉄名鉄一宮駅はほぼ同じ場所にあります。どちらの路線でもアクセス可能です。</p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">木曽川のピラティスKは車かバスで</h3>
                <p className="text-warm-600 leading-relaxed">ピラティスK 木曽川店は平和堂木曽川の2階にあります（イオンモール木曽川ではありません）。公式の案内はバス停「中起」から徒歩3分で、無料の駐車場があります。</p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">子連れの方はPilates cocowaを検討</h3>
                <p className="text-warm-600 leading-relaxed">Pilates cocowaは、公式サイトで子連れで参加できると案内されています。一宮での開催日は、公式サイトのカレンダーでご確認ください。</p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">名古屋市内も検討</h3>
                <p className="text-warm-600 leading-relaxed">JR新快速で名古屋まで約15分です。名古屋市内のスタジオも通勤経路に合わせてご検討ください。</p>
              </div>
            </div></div></section>
        <section className="py-16 bg-warm-50" id="trial-guide"><div className="max-w-4xl mx-auto px-6 lg:px-8"><h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">体験レッスン当日の持ち物・服装ガイド</h2><div className="bg-warm-50 rounded-lg p-8 border border-warm-200"><div className="grid grid-cols-1 md:grid-cols-2 gap-8"><div><h3 className="text-lg font-bold text-warm-900 mb-4">必須の持ち物</h3><ul className="space-y-3 text-warm-600"><li className="flex items-start"><span className="text-warm-400 mr-2 mt-0.5">&#9679;</span><span><strong>動きやすいウェア</strong>：Tシャツ＋レギンスが定番です。</span></li><li className="flex items-start"><span className="text-warm-400 mr-2 mt-0.5">&#9679;</span><span><strong>飲み物（水500ml程度）</strong>：水分補給に必要です。</span></li><li className="flex items-start"><span className="text-warm-400 mr-2 mt-0.5">&#9679;</span><span><strong>フェイスタオル</strong>：汗拭き用です。</span></li><li className="flex items-start"><span className="text-warm-400 mr-2 mt-0.5">&#9679;</span><span><strong>靴下（滑り止め付き推奨）</strong>：マシンピラティスでは、着用が必須のスタジオが多くあります。</span></li></ul></div><div><h3 className="text-lg font-bold text-warm-900 mb-4">服装のポイント</h3><ul className="space-y-3 text-warm-600"><li className="flex items-start"><span className="text-warm-400 mr-2 mt-0.5">&#9679;</span><span><strong>伸縮性のある素材</strong>をお選びください。</span></li><li className="flex items-start"><span className="text-warm-400 mr-2 mt-0.5">&#9679;</span><span><strong>体のラインが見える服</strong>がフォーム確認に効果的です。</span></li><li className="flex items-start"><span className="text-warm-400 mr-2 mt-0.5">&#9679;</span><span><strong>ウェアレンタル</strong>があるスタジオもあります。</span></li><li className="flex items-start"><span className="text-warm-400 mr-2 mt-0.5">&#9679;</span><span><strong>アクセサリー類は外して</strong>おくことをおすすめします。</span></li></ul></div></div><div className="mt-6 p-4 bg-white rounded border border-warm-200"><p className="text-sm text-warm-600"><strong>一宮エリアの豆知識：</strong>一宮は愛知県北西部の主要都市で繊維産業の街として知られています。JR・名鉄が隣接する駅前にスタジオが集まるほか、郊外の平和堂木曽川にもスタジオがあり、車でも通えます。</p></div></div></div></section>
        <section className="py-16 bg-white" id="how-to-choose"><div className="max-w-4xl mx-auto px-6 lg:px-8"><h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">失敗しないスタジオの選び方</h2><div className="space-y-8"><div className="bg-white rounded-lg p-6 border border-warm-200"><div className="flex items-center mb-4"><span className="bg-warm-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">1</span><h3 className="text-xl font-bold text-warm-900">目的を明確にする</h3></div><p className="text-warm-600 leading-relaxed">ダイエット、姿勢改善、体幹強化など目的によって最適なスタジオは変わります。</p></div><div className="bg-white rounded-lg p-6 border border-warm-200"><div className="flex items-center mb-4"><span className="bg-warm-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">2</span><h3 className="text-xl font-bold text-warm-900">予算を決める</h3></div><p className="text-warm-600 leading-relaxed">一宮の料金相場はグループの月4回が11,220円（ピラティスK）、セミパーソナルの月4回が19,800円（Pilates Mee）です。入会金やキャンペーンもご確認ください。</p></div><div className="bg-white rounded-lg p-6 border border-warm-200"><div className="flex items-center mb-4"><span className="bg-warm-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">3</span><h3 className="text-xl font-bold text-warm-900">体験レッスンに行く</h3></div><p className="text-warm-600 leading-relaxed">複数のスタジオで体験レッスンを受けて比較することをおすすめします。</p></div><div className="bg-white rounded-lg p-6 border border-warm-200"><div className="flex items-center mb-4"><span className="bg-warm-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">4</span><h3 className="text-xl font-bold text-warm-900">通いやすさを確認する</h3></div><p className="text-warm-600 leading-relaxed">自宅や職場からの距離、駅からの徒歩時間をご確認ください。継続するには通いやすさが最も重要です。</p></div></div></div></section>
        <section className="py-16 bg-warm-50" id="faq"><div className="max-w-4xl mx-auto px-6 lg:px-8"><h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">よくある質問</h2><div className="space-y-6">{faqs.map((faq, index) => (<div key={index} className="border border-warm-200 rounded-lg overflow-hidden"><details className="group"><summary className="flex items-center justify-between p-6 cursor-pointer hover:bg-warm-50 transition"><h3 className="font-bold text-warm-900 pr-4">【質問{index + 1}】{faq.question}</h3><svg className="w-5 h-5 text-warm-400 group-open:rotate-180 transition-transform flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"/></svg></summary><div className="px-6 pb-6 text-warm-600 leading-relaxed">{faq.answer}</div></details></div>))}</div></div></section>
        <section className="py-16 bg-white" id="summary"><div className="max-w-4xl mx-auto px-6 lg:px-8"><h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-6 text-center">まとめ</h2><p className="text-warm-600 leading-relaxed mb-6">本ページでは、一宮エリアのおすすめピラティススタジオについてご紹介しました。</p><p className="text-warm-600 leading-relaxed mb-6">本ページでは、一宮にあるピラティススタジオから選んだスタジオを掲載しています。スタジオ選びの際の候補としてご活用ください。</p><p className="text-warm-600 leading-relaxed mb-6">本ページの情報を、スタジオ選びにお役立てください。</p><p className="text-warm-700 font-medium text-center">本ページが、ピラティススタジオ選びの参考になれば幸いです。</p></div></section>
        <section className="py-16 bg-warm-800 text-white" id="contact"><div className="max-w-4xl mx-auto px-6 lg:px-8 text-center"><h2 className="text-2xl md:text-3xl font-bold mb-4">体験レッスンのご予約</h2><p className="text-warm-200 mb-8 leading-relaxed">初回限定の体験レッスン0円（Pilates Mee・ピラティスK・24/7・1to1）です。<br />まずは体験レッスンへの参加をおすすめします。</p><Link href="/#studios" className="inline-block bg-white text-warm-800 px-10 py-4 text-sm font-bold uppercase tracking-wider hover:bg-warm-100 transition-all rounded">おすすめスタジオ一覧に戻る</Link></div></section>
      </main>
      {/* AIスタジオ相談（遅延ロード・エリア自動セット） */}
      <ConsultantSection areaKey="ichinomiya" areaName="一宮" />

      <RelatedAreas currentSlug="ichinomiya" />
      <SiteFooter />
      <Script src="https://unpkg.com/lucide@latest" strategy="lazyOnload" />
    </>
  )
}

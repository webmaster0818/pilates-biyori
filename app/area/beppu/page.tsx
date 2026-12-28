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
  alternates: { canonical: 'https://biyori-pilates.com/area/beppu/' },
  title: 'ピラティス別府おすすめ5選｜体験0円〜・別府駅徒歩7〜8分の料金を早見表で比較',
  description: '別府のピラティス5選。別府駅徒歩7分のスタジオ インテグレ（体験1,500円・4回8,800円・月フリー11,000円）、徒歩8分のロイブ トキハ別府店（手ぶら体験0円・月4回8,910円）、個人指導のCLUB30（体験5,500円・4回48,400円）などの体験・月額・営業時間の早見表（12月28日確認）。',
  keywords: 'ピラティス,別府,大分県,スタジオ,おすすめ,マシンピラティス,体験レッスン,料金,比較',
}

const studios = [
  {
    name: 'スタジオ インテグレ',
    price: 'ピラティス/TRX 月フリー 11,000円',
    trial: '体験レッスン 1,500円',
    features: ["ピラティス（グループ）", "TRX", "Animal Flow", "別府駅徒歩7分"],
    description: '別府駅から徒歩7分のパーソナルトレーニングスタジオです。ピラティスのグループレッスンに加え、TRXやAnimal Flowのレッスン、パーソナルレッスンがあります。体験1,500円です。',
    access: 'JR「別府駅」徒歩7分',
    address: '大分県別府市秋葉町7-24 センチュリーハイツ日名子2F',
    popularPlan: { name: 'ピラティス/TRX 月フリー', description: 'ピラティスとTRXのグループレッスンに月内は回数制限なく参加できるプランです。', price: '月 11,000円（公式に税表記なし）' },
    options: ['ピラティス 1回 3,300円／4回 8,800円', 'アニマルフロー 1回 3,300円／3回 6,600円', '体験レッスン 1,500円', '料金・営業時間は公式サイト（2026年12月28日確認）'],
    userProfile: { ageRange: '20代〜50代が中心', purpose: ['姿勢改善', 'ボディメイク', '体幹強化', '健康維持'] },
    basicInfo: { hours: '11:00〜22:00', closed: '毎週日曜日', facilities: ['マット', 'TRX'] },
  },
  {
    name: 'ホットヨガロイブ トキハ別府店',
    price: '月4回 8,910円〜（税込）',
    trial: '手ぶら体験 0円',
    features: ["女性専用", "ホットヨガ", "ピラティスプログラム", "シャワー完備"],
    description: '女性専用ホットヨガスタジオです。ピラティスやエクササイズなどプログラム豊富です。シャワー・パウダールーム完備です。手ぶら体験0円です。',
    access: 'JR「別府駅」東口 徒歩8分／バス停「別府北浜」徒歩0分',
    address: '〒874-0920 大分県別府市北浜2-9-1 トキハ別府店 5階',
    popularPlan: { name: '月4回会員', description: 'ホットヨガ・ホットピラティスのレッスンを全店舗で月4回まで受けられます。', price: '月 8,910円（税込）' },
    options: ['フルタイム 12,320円／フルタイムプラス 17,600円／デイタイム 10,450円（税込）', '施設維持費 月825円（税込）', 'マシンピラティスは店内になく、系列の pilates K を相互利用（登録料 3,300円・1回 2,750円、税込）', '料金・営業時間は公式の店舗ページ（2026年12月28日確認）'],
    userProfile: { ageRange: '20代〜50代が中心', purpose: ['姿勢改善', 'ボディメイク', '体幹強化', '健康維持'] },
    basicInfo: { hours: '火水金 10:00〜15:30・17:00〜22:00 / 木 17:00〜22:00 / 土祝 10:00〜20:00 / 日 10:00〜16:45', closed: '毎週月曜日', facilities: ['ホットスタジオ', 'シャワー', 'パウダールーム', '駐車場（トキハ別府店・3時間無料）'] },
  },
  {
    name: 'CLUB 30',
    price: '個人指導 1回 15,400円／4回 48,400円／12回 132,000円（税込・各50分）',
    trial: 'カウンセリング・体験トレーニング 5,500円（税込・50分）',
    features: ["パーソナルジム", "ピラティス", "オンライン対応", "体が硬い方も可"],
    description: '別府市中央町のわかあゆスイミングクラブ内2Fにある、ピラティスのプライベートレッスンが受けられるパーソナルトレーニングスタジオです。オンラインとスタジオの両方に対応しています。',
    access: '駅からの徒歩分は公式に記載なし（駐車場32台）',
    address: '〒874-0936 大分県別府市中央町1-31 わかあゆスイミングクラブ内2F',
    popularPlan: { name: 'パーソナルレッスン', description: '1回50分の個人指導です。4回は1ヶ月、12回は4ヶ月の有効期限があります。', price: '4回 48,400円（税込）' },
    options: ['入会金 44,000円（体験当日の入会で22,000円・税込）', 'カウンセリングのみなら無料', '支払いは現金のみ・前納制', '料金は公式の料金ページ（2026年12月28日確認）'],
    userProfile: { ageRange: '20代〜50代が中心', purpose: ['姿勢改善', 'ボディメイク', '体幹強化', '健康維持'] },
    basicInfo: { hours: '受付 平日・土 10:30〜18:30 / 日 9:00〜14:00（公式 2026年12月28日確認）', closed: '公式に記載なし', facilities: ['駐車場32台'] },
  },
  {
    name: 'BALANS',
    price: '公式サイトを確認できず、料金は不明（12/28時点）',
    trial: '公式で確認できない（12/28時点）',
    features: ['公式情報を確認中'],
    description: '2026年12月28日に店名と市名で探しましたが、公式サイトを見つけられませんでした。料金・体験・営業時間・設備は、公式の情報では確認できていません。行く前に、営業しているかどうかも含めて店舗に直接ご確認ください。',
    access: '大分県別府市（公式で確認できない）',
    address: '大分県別府市（詳しい住所は公式で確認できない）',
    popularPlan: { name: '確認できない', description: '公式の料金表を確認できていません。', price: '公式サイトを確認できず、料金は不明（12/28時点）' },
    options: ['公式の料金表は確認できない（12/28時点）'],
    userProfile: { ageRange: '20代〜50代が中心', purpose: ['姿勢改善', 'ボディメイク', '体幹強化', '健康維持'] },
    basicInfo: { hours: '公式サイトでご確認ください', closed: '公式サイトでご確認ください', facilities: [] },
  },
  {
    name: 'seuse（セウス）大分',
    price: '公式サイトを確認できず、料金は不明（12/28時点）',
    trial: '公式で確認できない（12/28時点）',
    features: ['公式情報を確認中'],
    description: '2026年12月28日に店名と市名で探しましたが、公式サイトを見つけられませんでした。料金・体験・営業時間・設備は、公式の情報では確認できていません。行く前に、営業しているかどうかも含めて店舗に直接ご確認ください。',
    access: '大分県大分市（公式で確認できない）',
    address: '大分県大分市（詳しい住所は公式で確認できない）',
    popularPlan: { name: '確認できない', description: '公式の料金表を確認できていません。', price: '公式サイトを確認できず、料金は不明（12/28時点）' },
    options: ['公式の料金表は確認できない（12/28時点）'],
    userProfile: { ageRange: '20代〜50代が中心', purpose: ['姿勢改善', 'ボディメイク', '体幹強化', '健康維持'] },
    basicInfo: { hours: '公式サイトでご確認ください', closed: '公式サイトでご確認ください', facilities: [] },
  },
]

const faqs = [
  { question: '別府でピラティス初心者におすすめは？', answer: 'ロイブトキハ別府店は手ぶら体験0円で気軽です。スタジオ インテグレは体験1,500円です。' },
  { question: '別府のピラティス料金相場は？', answer: 'グループは、スタジオ インテグレのピラティスが4回 8,800円（月フリー 11,000円・税表記なし）、ホットヨガロイブ トキハ別府店が月4回 8,910円（税込・別に施設維持費 月825円）です。個人指導は、インテグレが1回 7,700円・4回 28,600円（60分・税表記なし）、CLUB30が1回 15,400円・4回 48,400円（50分・税込）です（各公式・2026年12月28日確認）。' },
  { question: '温泉とピラティスの組み合わせは？', answer: '別府は温泉地のため、レッスンのあとに温泉へ寄ることもできます。運動の直後は、水分をとり、体調が落ち着いてから入浴してください。' },
  { question: '男性が通えるスタジオは？', answer: 'スタジオインテグレ、CLUB 30は男性利用可能です。ロイブは女性専用です。' },
  { question: '別府駅から近いスタジオは？', answer: 'スタジオ インテグレは別府駅から徒歩7分、ホットヨガロイブ トキハ別府店は別府駅東口から徒歩8分です（各公式・2026年12月28日確認）。' },
  { question: '体験レッスンの持ち物は？', answer: '動きやすい服装、飲み物、タオル、靴下です。ロイブは手ぶらで体験可能です。' },
  { question: 'どのくらいの頻度で通えばいい？', answer: '初心者は週1〜2回が目安です。2〜3ヶ月継続することをおすすめします。' },
  { question: 'オンラインレッスンは？', answer: 'CLUB 30はオンライン対応です。自宅でもレッスンが受けられます。' },
  { question: '大分市内のスタジオも通える？', answer: '別府〜大分は電車約15分です。大分市内の店は、大分のページでご紹介しています。' },
  { question: 'ピラティスの効果はいつ頃？', answer: '2ヶ月を過ぎた頃から効果を実感される方が多くなっています。継続が大切です。' },
]

export default function BeppuPage() {
  return (
    <>
      <FAQSchema faqs={faqs} />
      <Navigation />
      <BreadcrumbSchema items={[
        { name: 'ホーム', url: 'https://biyori-pilates.com/' },
        { name: '地域別', url: 'https://biyori-pilates.com/area/' },
        { name: '別府', url: 'https://biyori-pilates.com/area/beppu/' },
      ]} />
      <main className="pt-20 bg-white">
        <section className="bg-gradient-to-br from-warm-50 to-warm-100 py-12 md:py-16"><div className="max-w-4xl mx-auto px-6 lg:px-8"><p className="text-warm-400 text-xs mb-2">更新日 @2026年12月28日</p><h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-warm-900 mb-4">ピラティス別府おすすめ5選<br className="hidden md:block" />人気スタジオの料金プランの比較</h1></div></section>
        <section className="bg-white py-3 border-b border-warm-100"><div className="max-w-6xl mx-auto px-6 lg:px-8"><nav className="text-sm text-warm-400"><Link href="/" className="hover:text-warm-800 transition">ホーム</Link>{' > '}<Link href="/area/" className="hover:text-warm-800 transition">地域別</Link>{' > '}<span className="text-warm-600">別府</span></nav></div></section>
        <section className="py-12 bg-white" id="by-station"><div className="max-w-4xl mx-auto px-6 lg:px-8"><h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-4 text-center">別府駅から通えるピラティスの早見表（駅徒歩・体験・月額）</h2><p className="text-warm-600 leading-relaxed mb-6 text-sm">「ピラティス 別府」で探す方向けに、大分県別府市内で公式サイトを確認できた3店を並べました。住所・徒歩分・体験・月額・営業時間は各公式サイトの表記です（2026年12月28日確認）。別府市内でマシン（リフォーマー）を店内に置いていると公式で確認できた店は、今回の3店にはありません。</p><div className="overflow-x-auto"><table className="w-full text-sm border-collapse"><thead><tr className="bg-warm-800 text-white"><th className="px-4 py-3 text-left">スタジオ（住所）</th><th className="px-4 py-3 text-left">別府駅から</th><th className="px-4 py-3 text-left">形式</th><th className="px-4 py-3 text-left">体験</th><th className="px-4 py-3 text-left">月額</th><th className="px-4 py-3 text-left">営業時間・定休日</th></tr></thead><tbody><tr className="border-b border-warm-200 bg-warm-50"><td className="px-4 py-3 font-medium">スタジオ インテグレ（別府市秋葉町7-24 センチュリーハイツ日名子2F）</td><td className="px-4 py-3">別府駅 徒歩7分</td><td className="px-4 py-3">ピラティスのグループ（マシンの記載なし）・TRX・パーソナル</td><td className="px-4 py-3">1,500円</td><td className="px-4 py-3">ピラティス/TRX 月フリー 11,000円（ピラティス 1回 3,300円・4回 8,800円）。個人指導は60分 1回 7,700円・4回 28,600円</td><td className="px-4 py-3">11:00〜22:00・日曜定休</td></tr><tr className="border-b border-warm-200"><td className="px-4 py-3 font-medium">ホットヨガロイブ トキハ別府店（別府市北浜2-9-1 トキハ別府店5階）</td><td className="px-4 py-3">別府駅 東口 徒歩8分</td><td className="px-4 py-3">女性専用のホットヨガ・ホットピラティス（マシンは系列の pilates K を相互利用）</td><td className="px-4 py-3">手ぶら体験 0円</td><td className="px-4 py-3">月4回 8,910円〜（＋施設維持費 月825円）</td><td className="px-4 py-3">火水金 10:00〜22:00（15:30〜17:00は休み）ほか・月曜定休</td></tr><tr className="border-b border-warm-200 bg-warm-50"><td className="px-4 py-3 font-medium">CLUB30（別府市中央町1-31 わかあゆスイミングクラブ内2F）</td><td className="px-4 py-3">駅からの徒歩分は記載なし（駐車場32台）</td><td className="px-4 py-3">ピラティスのプライベートレッスン</td><td className="px-4 py-3">5,500円（50分・税込。カウンセリングのみなら無料）</td><td className="px-4 py-3">月額なし。1回 15,400円・4回 48,400円・12回 132,000円（税込）＋入会金 44,000円</td><td className="px-4 py-3">受付 平日・土 10:30〜18:30・日 9:00〜14:00</td></tr></tbody></table></div><p className="text-warm-500 leading-relaxed mt-4 text-xs">確認元（2026年12月28日）: <a href="https://studio-integrate.com/studio.php" target="_blank" rel="noopener" className="underline">studio integrate（別府店）</a>／<a href="https://hotyoga-loive.com/studio/tokiwa-beppu/" target="_blank" rel="noopener" className="underline">ホットヨガロイブ トキハ別府店</a>／<a href="https://kaatsu-bfive.com/access/" target="_blank" rel="noopener" className="underline">CLUB30</a>（<a href="https://www.kaatsu-bfive.com/price/" target="_blank" rel="noopener" className="underline">料金ページ</a>）。下のスタジオ紹介の BALANS・seuse は今回公式サイトを確認できず、表に含めていません。</p></div></section>
        <TableOfContents areaName="別府" studioNames={[...studios].sort((a,b)=>(((b as any).officialUrl||'').includes('felmat')?1:0)-(((a as any).officialUrl||'').includes('felmat')?1:0)).map((s) => s.name)} />
        <section className="py-12 bg-white"><div className="max-w-4xl mx-auto px-6 lg:px-8"><p className="text-warm-600 leading-relaxed mb-8">本ページでは、別府・大分エリアでおすすめのピラティススタジオ5選をまとめました。</p><div className="bg-warm-50 border-l-4 border-warm-400 p-6 mb-8"><h2 className="text-lg font-bold text-warm-900 mb-4">このような方におすすめです</h2><ul className="space-y-2 text-warm-700"><li className="flex items-start"><span className="text-warm-400 mr-2">✓</span><span>別府でピラティススタジオを探している</span></li><li className="flex items-start"><span className="text-warm-400 mr-2">✓</span><span>マシンピラティスを体験してみたい</span></li><li className="flex items-start"><span className="text-warm-400 mr-2">✓</span><span>料金を抑えられるスタジオを知りたい</span></li><li className="flex items-start"><span className="text-warm-400 mr-2">✓</span><span>駅近で通いやすいスタジオがいい</span></li><li className="flex items-start"><span className="text-warm-400 mr-2">✓</span><span>料金プランを比較したい</span></li></ul></div><p className="text-warm-600 leading-relaxed">以下では、各スタジオの料金・体験レッスン・特徴をご紹介します。</p></div></section>
        <PriceComparisonTable studios={studios} areaName="別府" />
        <section className="py-16 bg-warm-50" id="studios"><div className="max-w-6xl mx-auto px-6 lg:px-8"><h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">別府のおすすめピラティススタジオ5選</h2><div className="space-y-8">{[...studios].sort((a,b)=>(((b as any).officialUrl||'').includes('felmat')?1:0)-(((a as any).officialUrl||'').includes('felmat')?1:0)).map((studio, index) => (<StudioCard key={index} studio={studio} index={index} />))}</div></div></section>
        <section className="py-16 bg-white" id="price-market"><div className="max-w-4xl mx-auto px-6 lg:px-8"><h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">別府のピラティス料金相場</h2><div className="overflow-x-auto"><table className="w-full text-sm border-collapse"><thead><tr className="bg-warm-800 text-white"><th className="px-4 py-3 text-left">種別</th><th className="px-4 py-3 text-left">料金相場</th></tr></thead><tbody><tr className="border-b border-warm-200"><td className="px-4 py-3 font-medium">グループレッスン（月4回）</td><td className="px-4 py-3">8,800円（インテグレ・4回）〜8,910円（ロイブ・月4回）</td></tr><tr className="border-b border-warm-200 bg-warm-50"><td className="px-4 py-3 font-medium">パーソナルレッスン</td><td className="px-4 py-3">1回 7,700円（インテグレ・60分）〜15,400円（CLUB30・50分）</td></tr><tr className="border-b border-warm-200"><td className="px-4 py-3 font-medium">体験レッスン</td><td className="px-4 py-3">0円〜5,500円</td></tr></tbody></table></div><p className="text-warm-600 mt-4 text-sm leading-relaxed">別府は温泉地ならではのリラクゼーションとピラティスを組み合わせた利用がおすすめです。スタジオ数は限られますが質の高い指導が受けられます。大分市内のスタジオも通える範囲です。</p></div></section>
        <section className="py-16 bg-warm-50" id="cautions"><div className="max-w-4xl mx-auto px-6 lg:px-8"><h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">別府でスタジオを選ぶ際の注意点</h2><div className="space-y-6"><div className="bg-white rounded-lg p-6 border border-warm-200"><h3 className="text-lg font-bold text-warm-900 mb-3">レッスンのあとに温泉へ寄れる</h3><p className="text-warm-600 leading-relaxed">レッスンのあとに温泉へ寄れるのは、別府ならではです。運動の直後は、水分をとり、体調が落ち着いてから入浴してください。</p></div><div className="bg-white rounded-lg p-6 border border-warm-200"><h3 className="text-lg font-bold text-warm-900 mb-3">スタジオ数が限られるため早めの予約を</h3><p className="text-warm-600 leading-relaxed">別府のスタジオは数が限られます。人気の時間帯は早めにご予約ください。</p></div><div className="bg-white rounded-lg p-6 border border-warm-200"><h3 className="text-lg font-bold text-warm-900 mb-3">大分市内のスタジオも選択肢に</h3><p className="text-warm-600 leading-relaxed">別府〜大分は電車約15分です。選択肢を広げて比較検討するのもおすすめです。</p></div><div className="bg-white rounded-lg p-6 border border-warm-200"><h3 className="text-lg font-bold text-warm-900 mb-3">車での来店は駐車場を確認</h3><p className="text-warm-600 leading-relaxed">駐車場の有無や近隣のコインパーキング情報を事前にご確認ください。</p></div></div></div></section>
        <section className="py-16 bg-white" id="trial-guide"><div className="max-w-4xl mx-auto px-6 lg:px-8"><h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">体験レッスン当日の持ち物・服装ガイド</h2><div className="bg-warm-50 rounded-lg p-8 border border-warm-200"><div className="grid grid-cols-1 md:grid-cols-2 gap-8"><div><h3 className="text-lg font-bold text-warm-900 mb-4">必須の持ち物</h3><ul className="space-y-3 text-warm-600"><li className="flex items-start"><span className="text-warm-400 mr-2 mt-0.5">&#9679;</span><span><strong>動きやすいウェア</strong>：Tシャツ＋レギンスが定番です。</span></li><li className="flex items-start"><span className="text-warm-400 mr-2 mt-0.5">&#9679;</span><span><strong>飲み物（水500ml程度）</strong>：水分補給用です。</span></li><li className="flex items-start"><span className="text-warm-400 mr-2 mt-0.5">&#9679;</span><span><strong>フェイスタオル</strong>：汗拭き用です。</span></li><li className="flex items-start"><span className="text-warm-400 mr-2 mt-0.5">&#9679;</span><span><strong>靴下（滑り止め付き推奨）</strong>：グリップソックスが適しています。</span></li></ul></div><div><h3 className="text-lg font-bold text-warm-900 mb-4">服装のポイント</h3><ul className="space-y-3 text-warm-600"><li className="flex items-start"><span className="text-warm-400 mr-2 mt-0.5">&#9679;</span><span><strong>伸縮性のある素材</strong>をお選びください。</span></li><li className="flex items-start"><span className="text-warm-400 mr-2 mt-0.5">&#9679;</span><span><strong>体のラインが見える服</strong>でフォームを確認しやすくなります。</span></li><li className="flex items-start"><span className="text-warm-400 mr-2 mt-0.5">&#9679;</span><span><strong>ウェアレンタル</strong>対応のスタジオもあります。事前にご確認ください。</span></li><li className="flex items-start"><span className="text-warm-400 mr-2 mt-0.5">&#9679;</span><span><strong>アクセサリー類は外して</strong>おくことをおすすめします。</span></li></ul></div></div><div className="mt-6 p-4 bg-white rounded border border-warm-200"><p className="text-sm text-warm-600"><strong>別府エリアの豆知識：</strong>別府は温泉の街です。ピラティスで身体を整えた後は温泉でリラックスです。ロイブはシャワー・パウダールーム完備で手ぶらで体験可能です。</p></div></div></div></section>
        <section className="py-16 bg-white" id="kodawari"><div className="max-w-6xl mx-auto px-6 lg:px-8"><h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">目的別おすすめスタジオ</h2><div className="grid grid-cols-1 md:grid-cols-3 gap-8"><div className="border border-warm-200 rounded-lg p-6 hover:shadow-lg transition"><h3 className="text-xl font-bold text-warm-900 mb-4">多彩なプログラム</h3><p className="text-warm-600 text-sm mb-4">おすすめスタジオ</p><ul className="space-y-2 text-sm"><li className="text-warm-700">• スタジオ インテグレ（ピラティス+TRX+Animal Flow）</li></ul></div><div className="border border-warm-200 rounded-lg p-6 hover:shadow-lg transition"><h3 className="text-xl font-bold text-warm-900 mb-4">手ぶらで参加可能</h3><p className="text-warm-600 text-sm mb-4">おすすめスタジオ</p><ul className="space-y-2 text-sm"><li className="text-warm-700">• ロイブ トキハ別府（手ぶら体験0円）</li></ul></div><div className="border border-warm-200 rounded-lg p-6 hover:shadow-lg transition"><h3 className="text-xl font-bold text-warm-900 mb-4">トータルケア</h3><p className="text-warm-600 text-sm mb-4">おすすめスタジオ</p><ul className="space-y-2 text-sm"><li className="text-warm-700">• seuse（管理栄養士在籍）</li></ul></div></div></div></section>
        <section className="py-16 bg-warm-50" id="frequency"><div className="max-w-4xl mx-auto px-6 lg:px-8"><h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">おすすめの期間・頻度</h2><div className="bg-white rounded-lg p-8 border border-warm-200"><h3 className="text-xl font-bold text-warm-900 mb-4">ピラティス初心者の方</h3><p className="text-warm-600 leading-relaxed mb-6">週1〜2回から始めることをおすすめします。最低2〜3ヶ月継続で効果を実感できます。</p><h3 className="text-xl font-bold text-warm-900 mb-4">ボディメイクが目的の方</h3><p className="text-warm-600 leading-relaxed mb-6">週2〜3回が目安です。3〜6ヶ月で目に見える変化が期待できます。</p><h3 className="text-xl font-bold text-warm-900 mb-4">体型維持・健康管理</h3><p className="text-warm-600 leading-relaxed">週1回のペースで無理なく継続することをおすすめします。</p></div></div></section>
        <section className="py-16 bg-white" id="price-guide"><div className="max-w-6xl mx-auto px-6 lg:px-8"><h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">予算別の料金相場</h2><div className="grid grid-cols-1 md:grid-cols-3 gap-6"><div className="border-2 border-warm-300 rounded-lg p-6 text-center"><h3 className="text-lg font-bold text-warm-900 mb-2">グループ</h3><p className="text-3xl font-bold text-warm-800 mb-4">月4回</p><p className="text-sm text-warm-600 mb-4">8,800円〜8,910円</p></div><div className="border-2 border-warm-500 rounded-lg p-6 text-center bg-warm-50"><div className="inline-block bg-warm-800 text-white text-xs px-3 py-1 rounded-full mb-2">人気</div><h3 className="text-lg font-bold text-warm-900 mb-2">パーソナル</h3><p className="text-3xl font-bold text-warm-800 mb-4">個別指導</p><p className="text-sm text-warm-600 mb-4">1回 7,700円〜15,400円</p></div><div className="border-2 border-warm-300 rounded-lg p-6 text-center"><h3 className="text-lg font-bold text-warm-900 mb-2">体験</h3><p className="text-3xl font-bold text-warm-800 mb-4">まずはここから</p><p className="text-sm text-warm-600 mb-4">0円〜5,500円</p></div></div></div></section>
        <section className="py-16 bg-warm-50" id="how-to-choose"><div className="max-w-4xl mx-auto px-6 lg:px-8"><h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">失敗しないスタジオの選び方</h2><div className="space-y-8"><div className="bg-white rounded-lg p-6 border border-warm-200"><div className="flex items-center mb-4"><span className="bg-warm-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">1</span><h3 className="text-xl font-bold text-warm-900">目的を明確にする</h3></div><p className="text-warm-600 leading-relaxed">ダイエット、姿勢改善、体幹強化など目的によって最適なスタジオは変わります。</p></div><div className="bg-white rounded-lg p-6 border border-warm-200"><div className="flex items-center mb-4"><span className="bg-warm-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">2</span><h3 className="text-xl font-bold text-warm-900">予算を決める</h3></div><p className="text-warm-600 leading-relaxed">グループは4回で8,800円〜8,910円、個人指導は1回 7,700円〜15,400円です（インテグレ・ロイブ・CLUB30の公式料金）。BALANS と seuse は料金を確認できていないため、直接お問い合わせください。</p></div><div className="bg-white rounded-lg p-6 border border-warm-200"><div className="flex items-center mb-4"><span className="bg-warm-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">3</span><h3 className="text-xl font-bold text-warm-900">体験レッスンに行く</h3></div><p className="text-warm-600 leading-relaxed">体験は、ロイブが手ぶらで0円、インテグレのグループが1,500円、CLUB30が5,500円です。</p></div><div className="bg-white rounded-lg p-6 border border-warm-200"><div className="flex items-center mb-4"><span className="bg-warm-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">4</span><h3 className="text-xl font-bold text-warm-900">通いやすさを確認する</h3></div><p className="text-warm-600 leading-relaxed">別府駅周辺にスタジオが集中しています。大分市内も電車約15分です。</p></div></div></div></section>
        <section className="py-16 bg-white" id="faq"><div className="max-w-4xl mx-auto px-6 lg:px-8"><h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">よくある質問</h2><div className="space-y-6">{faqs.map((faq, index) => (<div key={index} className="border border-warm-200 rounded-lg overflow-hidden"><details className="group"><summary className="flex items-center justify-between p-6 cursor-pointer hover:bg-warm-50 transition"><h3 className="font-bold text-warm-900 pr-4">【質問{index + 1}】{faq.question}</h3><svg className="w-5 h-5 text-warm-400 group-open:rotate-180 transition-transform flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"/></svg></summary><div className="px-6 pb-6 text-warm-600 leading-relaxed">{faq.answer}</div></details></div>))}</div></div></section>
        <section className="py-16 bg-warm-50" id="summary"><div className="max-w-4xl mx-auto px-6 lg:px-8"><h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-6 text-center">まとめ</h2><p className="text-warm-600 leading-relaxed mb-6">本ページでは、別府エリアのおすすめピラティススタジオについてご紹介しました。</p><p className="text-warm-600 leading-relaxed mb-6">本ページでは、別府にあるピラティススタジオから選んだスタジオを掲載しています。スタジオ選びの際の候補としてご活用ください。</p><p className="text-warm-600 leading-relaxed mb-6">本ページの情報を、スタジオ選びにお役立てください。</p><p className="text-warm-700 font-medium text-center">本ページが、ピラティススタジオ選びの参考になれば幸いです。</p></div></section>
        <section className="py-16 bg-warm-800 text-white" id="contact"><div className="max-w-4xl mx-auto px-6 lg:px-8 text-center"><h2 className="text-2xl md:text-3xl font-bold mb-4">体験レッスンのご予約</h2><p className="text-warm-200 mb-8 leading-relaxed">初回限定の体験レッスン無料〜です。<br />まずは体験レッスンへの参加をおすすめします。</p><Link href="/#studios" className="inline-block bg-white text-warm-800 px-10 py-4 text-sm font-bold uppercase tracking-wider hover:bg-warm-100 transition-all rounded">おすすめスタジオ一覧に戻る</Link></div></section>
      </main>
      {/* AIスタジオ相談（遅延ロード・エリア自動セット） */}
      <ConsultantSection areaKey="beppu" areaName="別府" />

      <RelatedAreas currentSlug="beppu" />
      <SiteFooter />
      <Script src="https://unpkg.com/lucide@latest" strategy="lazyOnload" />
    </>
  )
}

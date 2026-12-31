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
  alternates: { canonical: 'https://biyori-pilates.com/area/tsunashima/' },
  title: 'ピラティス綱島おすすめ4選人気スタジオの料金プランの比較',
  description: '綱島エリアのおすすめピラティススタジオ4選を比較しています。zen place pilates綱島・pilates K綱島店・FlexFit綱島・STUDIO TT綱島店など実在スタジオの料金・体験レッスン・アクセスを詳しくご案内します。',
  keywords: 'ピラティス,綱島,横浜,港北区,スタジオ,おすすめ,マシンピラティス,体験レッスン,料金,比較,zen place,pilates K,FlexFit',
}

const studios = [
  {
    name: 'zen place pilates 綱島',
    officialUrl: 'https://t.felmat.net/fmcl?ak=T98993.1.K142573W.U1357808',
    image: '/images/studios/zen-place-pilates.webp', reviewCount: 135,
    price: 'マットグループ月4回 10,450円〜', trial: 'マットグループ初回体験 500円（2027年1月の体験キャンペーン・通常最大3,300円）／2026-12-29公式確認',
    features: ['全国展開大手', 'マット&マシン完備', '2025年拡張移転', '綱島駅徒歩2分'],
    description: '全国130店舗以上を展開する大手ピラティススタジオです。2025年5月に拡張移転し、綱島駅北口徒歩2分の新スタジオに移転しました。マットグループ・マシングループ・プライベートの3形態に対応しています。解剖学ベースの科学的アプローチが特徴です。',
    access: '東急東横線「綱島駅」北口徒歩2分',
    address: '神奈川県横浜市港北区綱島西1-5-18 The Light Building5F',
    popularPlan: { name: 'マットグループ月4回', description: 'マットグループレッスン（マットピラティス・ヨガ）を月4回受講できます。マシンのリフォーマーグループは別プラン（月4回 15,400円・グレード共通・開催の有無はスタジオにより異なります）です。', price: 'マットグループ月4回 10,450円〜（税込）' },
    options: ['マットグループレッスン', 'マシングループレッスン', 'プライベートレッスン（1回 9,900円〜）', '全店舗利用可能プランあり'],
    userProfile: { ageRange: '20代〜50代が中心', purpose: ['姿勢改善', '体幹強化', 'リフレッシュ', '健康維持'] },
    basicInfo: { hours: '平日 7:00〜21:00 / 土日祝 7:00〜18:00（店舗により異なる）', closed: '不定休', facilities: ['リフォーマー', 'チェア', 'バレル', 'シャワー', 'ロッカー'] },
  },
  {
    name: 'pilates K 綱島店',
    officialUrl: 'https://t.afi-b.com/visit.php?a=O11543l-G384824n&p=E9887623',
    image: '/images/studios/pilates-k.webp', reviewCount: 92,
    price: '月4回 13,420円', trial: '体験レッスン 0円',
    features: ['女性専用', 'マシンピラティス専門', '体験0円', '駅近'],
    description: '女性専用マシンピラティス専門スタジオです。「30歳からの本気ボディメイク」をコンセプトに、1人1台のリフォーマーで音楽に合わせてトレーニングです。体験0円で気軽にスタートです。月4回13,420円〜です。',
    access: '東急東横線「綱島駅」から徒歩圏内',
    address: '神奈川県横浜市港北区綱島西（詳細は公式サイトでご確認ください）',
    popularPlan: { name: 'マンスリー4メンバー', description: '女性専用マシンピラティスです。月4回で無理なく続けられるプランです。', price: '月4回 13,420円〜（税込）' },
    options: ['マンスリー4メンバー（月4回 13,420円）', 'マンスリー8メンバー（月8回 16,170円）', 'マンスリープレミアムメンバー（毎日2レッスン 18,920円）', '体験レッスン 0円'],
    userProfile: { ageRange: '20代〜40代が中心', genderRatio: '女性100%（女性専用）', purpose: ['ボディメイク', 'ダイエット', '姿勢改善', 'ヒップアップ'] },
    basicInfo: { hours: '公式サイトでご確認ください', closed: '不定休', facilities: ['リフォーマー', '更衣室', 'ロッカー'] },
  },
  {
    name: 'FlexFit ピラティス・ワークアウト 綱島', reviewCount: 58,
    price: 'レッスン料は公式サイトでご確認ください', trial: '体験レッスンあり',
    features: ['駅徒歩30秒', 'ピラティス×ウェイト', 'AI姿勢分析', '全員有資格者'],
    description: '綱島駅から徒歩30秒の好立地です。ピラティス×ウェイトトレーニングの複合プログラムが特徴です。リフォーマー・キャデラック・チェアなど多彩なマシン完備です。全員有資格のインストラクターとAI姿勢分析で科学的にボディメイクを目指せます。',
    access: '東急東横線「綱島駅」から徒歩30秒',
    address: '神奈川県横浜市港北区綱島西（詳細は公式サイトでご確認ください）',
    popularPlan: { name: '複合プログラム', description: 'ピラティス×ウェイトの複合型です。AI姿勢分析付きです。', price: '公式サイトでご確認ください' },
    options: ['マシンピラティス', 'ウェイトトレーニング', '複合プログラム', '体験レッスンあり'],
    userProfile: { ageRange: '20代〜40代が中心', purpose: ['ボディメイク', '体幹強化', '姿勢改善', 'パフォーマンス向上'] },
    basicInfo: { hours: '公式サイトでご確認ください', closed: '不定休', facilities: ['リフォーマー', 'キャデラック', 'チェア', '更衣室', 'ロッカー'] },
  },
  {
    name: 'STUDIO TT 綱島店', reviewCount: 48,
    price: 'レッスン料は公式サイトでご確認ください', trial: '体験レッスン 1,100円',
    features: ['木目調の落ち着く空間', '体験1,100円', '少人数制', 'アットホーム'],
    description: '木目調の落ち着いた雰囲気のピラティススタジオです。少人数制のレッスンで一人ひとりに合わせた丁寧な指導が特徴です。体験レッスン1,100円でリーズナブルに試せます。アットホームな空間で初心者も安心です。',
    access: '東急東横線「綱島駅」から徒歩圏内',
    address: '神奈川県横浜市港北区綱島（詳細は公式サイトでご確認ください）',
    popularPlan: { name: 'グループレッスン', description: '少人数制の落ち着いた空間でレッスンです。', price: '公式サイトでご確認ください' },
    options: ['グループレッスン', 'プライベートレッスン', '体験レッスン 1,100円'],
    userProfile: { ageRange: '30代〜50代が中心', purpose: ['健康維持', '姿勢改善', 'リフレッシュ', '体幹強化'] },
    basicInfo: { hours: '公式サイトでご確認ください', closed: '不定休', facilities: ['マシン', '更衣室', 'ロッカー'] },
  },
]

const faqs = [
  { question: 'ピラティス初心者でも大丈夫ですか？', answer: '問題ありません。綱島エリアのスタジオは初心者歓迎です。STUDIO TT綱島店はアットホームな少人数制、pilates K綱島店は体験0円で気軽にスタートです。' },
  { question: 'マットピラティスとマシンピラティスの違いは？', answer: 'マットは自重エクササイズ、マシンはリフォーマーなどを使用しています。FlexFit綱島はリフォーマー・キャデラック・チェアなど多彩なマシンを完備しています。zen placeはマット・マシン両方に対応しています。' },
  { question: '綱島のピラティスの料金相場は？', answer: 'pilates Kは月4回13,420円、zen placeはマットグループ月4回10,450円〜です。STUDIO TTは体験1,100円です。東横線沿線ではリーズナブルな水準です。' },
  { question: 'どのくらいの頻度で通えばいいですか？', answer: '初心者は週1〜2回がおすすめです。pilates K綱島店のマンスリープレミアムメンバー（月18,920円）なら毎日2レッスンまで受講できます。最低2〜3ヶ月は継続することをおすすめします。' },
  { question: 'ピラティスで痩せますか？', answer: 'はい、インナーマッスルを鍛えて基礎代謝が上がります。FlexFitのピラティス×ウェイト複合プログラムなら効率的にボディメイクが可能です。' },
  { question: '体験レッスンは何を持っていけばいいですか？', answer: '動きやすい服装と飲み物です。pilates K綱島店は体験0円、zen placeはマットグループの体験500円（2027年1月のキャンペーン価格）、STUDIO TTは体験1,100円です。' },
  { question: '男性でも通えるスタジオはありますか？', answer: 'zen place pilates綱島、FlexFit綱島、STUDIO TT綱島店は男性利用可能です。pilates Kは女性専用です。' },
  { question: '綱島駅からのアクセスは？', answer: '綱島駅は東急東横線の急行停車駅で、渋谷まで約25分です。FlexFitは駅徒歩30秒、zen placeは徒歩2分と駅近スタジオが充実しています。' },
  { question: 'パーソナルレッスンを受けたいのですが？', answer: 'FlexFit綱島はパーソナル対応です。zen placeもプライベートレッスン（1回9,900円〜）を提供しています。STUDIO TTもプライベートレッスンがあります。' },
  { question: 'ピラティスはどのくらいで効果が出ますか？', answer: '個人差はありますが、2ヶ月を過ぎた頃から変化を実感される方が多くなっています。週1〜2回で最低2〜3ヶ月の継続がおすすめです。' },
]

export default function TsunashimaPage() {
  return (
    <>
      <FAQSchema faqs={faqs} />
      <Navigation />
      <BreadcrumbSchema items={[
        { name: 'ホーム', url: 'https://biyori-pilates.com/' },
        { name: '地域別', url: 'https://biyori-pilates.com/area/' },
        { name: '綱島', url: 'https://biyori-pilates.com/area/tsunashima/' },
      ]} />
      <main className="pt-20 bg-white">
        <section className="bg-gradient-to-br from-warm-50 to-warm-100 py-12 md:py-16"><div className="max-w-4xl mx-auto px-6 lg:px-8"><p className="text-warm-400 text-xs mb-2">更新日 @2027年01月01日</p><h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-warm-900 mb-4">ピラティス綱島おすすめ4選<br className="hidden md:block" />人気スタジオの料金プランの比較</h1></div></section>
        <section className="bg-white py-3 border-b border-warm-100"><div className="max-w-6xl mx-auto px-6 lg:px-8"><nav className="text-sm text-warm-400"><Link href="/" className="hover:text-warm-800 transition">ホーム</Link>{' > '}<Link href="/area/" className="hover:text-warm-800 transition">地域別</Link>{' > '}<span className="text-warm-600">綱島</span></nav></div></section>
        <TableOfContents areaName="綱島" studioNames={[...studios].sort((a,b)=>(((b as any).officialUrl||'').includes('felmat')?1:0)-(((a as any).officialUrl||'').includes('felmat')?1:0)).map((s) => s.name)} />
        <section className="py-12 bg-white">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="text-warm-600 leading-relaxed mb-8">綱島は東急東横線の急行停車駅で、渋谷まで約25分・横浜まで約15分という好アクセスの街です。近年は新綱島駅の開業もあり、再開発が進む注目エリアです。温泉が湧く「綱島温泉」で知られる歴史ある街でもあります。そんな綱島には、駅徒歩30秒のFlexFitから大手zen placeまで、充実したスタジオが揃っています。</p>
            <p className="text-warm-600 leading-relaxed mb-8">本ページでは、綱島エリアでおすすめの実在するピラティススタジオ4選をまとめました。</p>
            <div className="bg-warm-50 border-l-4 border-warm-400 p-6 mb-8"><h2 className="text-lg font-bold text-warm-900 mb-4">このような方におすすめです</h2><ul className="space-y-2 text-warm-700"><li className="flex items-start"><span className="text-warm-400 mr-2">✓</span><span>綱島でピラティススタジオを探している</span></li><li className="flex items-start"><span className="text-warm-400 mr-2">✓</span><span>駅近で通いやすいスタジオがいい</span></li><li className="flex items-start"><span className="text-warm-400 mr-2">✓</span><span>ピラティス×トレーニングの複合プログラムに興味がある</span></li><li className="flex items-start"><span className="text-warm-400 mr-2">✓</span><span>東横線沿線で比較したい</span></li><li className="flex items-start"><span className="text-warm-400 mr-2">✓</span><span>料金プランを比較したい</span></li></ul></div>
            <p className="text-warm-600 leading-relaxed">以下では、各スタジオの料金・体験レッスン・特徴をご紹介します。</p>
          </div>
        </section>
        <PriceComparisonTable studios={studios} areaName="綱島" />
        <section className="py-16 bg-warm-50" id="studios"><div className="max-w-6xl mx-auto px-6 lg:px-8"><h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">綱島のおすすめピラティススタジオ4選</h2><div className="space-y-8">{[...studios].sort((a,b)=>(((b as any).officialUrl||'').includes('felmat')?1:0)-(((a as any).officialUrl||'').includes('felmat')?1:0)).map((studio, index) => (<StudioCard key={index} studio={studio} index={index} />))}</div></div></section>

        <section className="py-16 bg-white" id="price-market"><div className="max-w-4xl mx-auto px-6 lg:px-8"><h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">綱島のピラティス料金相場</h2><div className="overflow-x-auto"><table className="w-full text-sm border-collapse"><thead><tr className="bg-warm-800 text-white"><th className="px-4 py-3 text-left">種別</th><th className="px-4 py-3 text-left">料金相場</th></tr></thead><tbody><tr className="border-b border-warm-200"><td className="px-4 py-3 font-medium">グループレッスン（月4回）</td><td className="px-4 py-3">10,450円〜13,420円</td></tr><tr className="border-b border-warm-200 bg-warm-50"><td className="px-4 py-3 font-medium">パーソナルレッスン</td><td className="px-4 py-3">1回 9,900円〜</td></tr><tr className="border-b border-warm-200"><td className="px-4 py-3 font-medium">体験レッスン</td><td className="px-4 py-3">無料〜1,100円</td></tr></tbody></table></div><p className="text-warm-600 mt-4 text-sm leading-relaxed">綱島エリアは再開発に伴い新しいスタジオが増加中です。FlexFitのピラティス×ウェイト複合型やAI姿勢分析など、最先端のプログラムが充実しています。近隣の<Link href="/area/hiyoshi/" className="text-warm-700 underline hover:text-warm-900">日吉</Link>エリアと合わせて検討するのもおすすめです。</p></div></section>

        <section className="py-16 bg-warm-50" id="cautions"><div className="max-w-4xl mx-auto px-6 lg:px-8"><h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">綱島でスタジオを選ぶ際の注意点</h2><div className="space-y-6">
          <div className="bg-white rounded-lg p-6 border border-warm-200"><h3 className="text-lg font-bold text-warm-900 mb-3">再開発エリアは道がわかりにくい場合も</h3><p className="text-warm-600 leading-relaxed">綱島は再開発が進行中のため、工事で通路が変わっていることがあります。初回訪問時は余裕を持って出発し、スタジオの正確な場所を事前にご確認ください。</p></div>
          <div className="bg-white rounded-lg p-6 border border-warm-200"><h3 className="text-lg font-bold text-warm-900 mb-3">複合プログラムは目的を明確に</h3><p className="text-warm-600 leading-relaxed">FlexFitのようなピラティス×ウェイトの複合型は効果的ですが、ピラティスだけを集中して学びたい方にはzen placeやpilates Kの専門スタジオの方が向いています。</p></div>
          <div className="bg-white rounded-lg p-6 border border-warm-200"><h3 className="text-lg font-bold text-warm-900 mb-3">東横線沿線の他スタジオも選択肢に</h3><p className="text-warm-600 leading-relaxed">東横線沿線には<Link href="/area/hiyoshi/" className="text-warm-700 underline hover:text-warm-900">日吉</Link>、<Link href="/area/musashikosugi/" className="text-warm-700 underline hover:text-warm-900">武蔵小杉</Link>にもスタジオがあります。zen placeなら全店舗利用可能プランで複数エリアを使い分けられます。</p></div>
          <div className="bg-white rounded-lg p-6 border border-warm-200"><h3 className="text-lg font-bold text-warm-900 mb-3">駐輪場・駐車場の確認を</h3><p className="text-warm-600 leading-relaxed">綱島は自転車で通う方も多いエリアです。スタジオの駐輪場有無や近隣のコインパーキングを事前に確認しておくと安心です。</p></div>
        </div></div></section>

        <section className="py-16 bg-white" id="trial-guide"><div className="max-w-4xl mx-auto px-6 lg:px-8"><h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">体験レッスン当日の持ち物・服装ガイド</h2><div className="bg-warm-50 rounded-lg p-8 border border-warm-200"><div className="grid grid-cols-1 md:grid-cols-2 gap-8"><div><h3 className="text-lg font-bold text-warm-900 mb-4">必須の持ち物</h3><ul className="space-y-3 text-warm-600"><li className="flex items-start"><span className="text-warm-400 mr-2 mt-0.5">&#9679;</span><span><strong>動きやすいウェア</strong>：Tシャツ＋レギンスが定番です。</span></li><li className="flex items-start"><span className="text-warm-400 mr-2 mt-0.5">&#9679;</span><span><strong>飲み物（水500ml程度）</strong></span></li><li className="flex items-start"><span className="text-warm-400 mr-2 mt-0.5">&#9679;</span><span><strong>フェイスタオル</strong></span></li><li className="flex items-start"><span className="text-warm-400 mr-2 mt-0.5">&#9679;</span><span><strong>靴下（滑り止め付き推奨）</strong></span></li></ul></div><div><h3 className="text-lg font-bold text-warm-900 mb-4">服装のポイント</h3><ul className="space-y-3 text-warm-600"><li className="flex items-start"><span className="text-warm-400 mr-2 mt-0.5">&#9679;</span><span><strong>伸縮性のある素材</strong>をお選びください。</span></li><li className="flex items-start"><span className="text-warm-400 mr-2 mt-0.5">&#9679;</span><span><strong>体のラインが見える服</strong>でフォーム確認です。</span></li><li className="flex items-start"><span className="text-warm-400 mr-2 mt-0.5">&#9679;</span><span><strong>FlexFitはウェイトトレーニングも</strong>あるので動きやすさ重視しています。</span></li><li className="flex items-start"><span className="text-warm-400 mr-2 mt-0.5">&#9679;</span><span><strong>アクセサリー類は外して</strong>おくことをおすすめします。</span></li></ul></div></div><div className="mt-6 p-4 bg-white rounded border border-warm-200"><p className="text-sm text-warm-600"><strong>綱島エリアの豆知識：</strong>綱島は「綱島温泉」で知られる温泉地です。ピラティス帰りに温泉でリフレッシュするのもおすすめです。駅前の商店街には飲食店も充実しており、運動後の食事も楽しめるエリアです。</p></div></div></div></section>

        <section className="py-16 bg-white" id="kodawari"><div className="max-w-6xl mx-auto px-6 lg:px-8"><h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">目的別おすすめスタジオ</h2><div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="border border-warm-200 rounded-lg p-6 hover:shadow-lg transition"><h3 className="text-xl font-bold text-warm-900 mb-4">料金重視</h3><p className="text-warm-600 text-sm mb-4">月額1万円台から始めることをおすすめします。</p><ul className="space-y-2 text-sm"><li className="text-warm-700">• pilates K（月4回 13,420円）</li><li className="text-warm-700">• STUDIO TT（体験1,100円）</li></ul></div>
          <div className="border border-warm-200 rounded-lg p-6 hover:shadow-lg transition"><h3 className="text-xl font-bold text-warm-900 mb-4">最先端・本格派</h3><p className="text-warm-600 text-sm mb-4">科学的アプローチで効率的に通えます。</p><ul className="space-y-2 text-sm"><li className="text-warm-700">• FlexFit（AI姿勢分析・複合型）</li><li className="text-warm-700">• zen place（解剖学ベース・全店利用可）</li></ul></div>
          <div className="border border-warm-200 rounded-lg p-6 hover:shadow-lg transition"><h3 className="text-xl font-bold text-warm-900 mb-4">女性専用・安心</h3><p className="text-warm-600 text-sm mb-4">女性だけの空間で安心して通えます。</p><ul className="space-y-2 text-sm"><li className="text-warm-700">• pilates K（女性専用・体験0円）</li></ul></div>
        </div></div></section>

        <section className="py-16 bg-warm-50" id="frequency"><div className="max-w-4xl mx-auto px-6 lg:px-8"><h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">おすすめの期間・頻度</h2><div className="bg-white rounded-lg p-8 border border-warm-200"><h3 className="text-xl font-bold text-warm-900 mb-4">ピラティス初心者の方</h3><p className="text-warm-600 leading-relaxed mb-6">週1〜2回です。pilates K綱島店の月4回プラン（13,420円）で始めることをおすすめします。</p><h3 className="text-xl font-bold text-warm-900 mb-4">ボディメイクが目的の方</h3><p className="text-warm-600 leading-relaxed mb-6">週2〜3回です。FlexFitの複合プログラムで効率的にボディメイクを目指せます。</p><h3 className="text-xl font-bold text-warm-900 mb-4">体型維持・健康管理</h3><p className="text-warm-600 leading-relaxed">週1回で継続です。zen placeの全店利用可能プランで柔軟に通えます。</p></div></div></section>

        <section className="py-16 bg-white" id="price-guide"><div className="max-w-6xl mx-auto px-6 lg:px-8"><h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">予算別の料金相場</h2><div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="border-2 border-warm-500 rounded-lg p-6 text-center bg-warm-50"><div className="inline-block bg-warm-800 text-white text-xs px-3 py-1 rounded-full mb-2">人気</div><h3 className="text-lg font-bold text-warm-900 mb-2">予算 10,450〜13,420円/月</h3><p className="text-3xl font-bold text-warm-800 mb-4">月4回</p><p className="text-sm text-warm-600 mb-4">週1回で着実に成果です。</p><ul className="text-sm text-warm-700 space-y-1"><li>• pilates K（13,420円/月4回）</li><li>• zen place（マット 10,450円〜/月4回）</li></ul></div>
          <div className="border-2 border-warm-300 rounded-lg p-6 text-center"><h3 className="text-lg font-bold text-warm-900 mb-2">パーソナルプラン</h3><p className="text-3xl font-bold text-warm-800 mb-4">1回9,900円〜</p><p className="text-sm text-warm-600 mb-4">マンツーマンで効率的です。</p><ul className="text-sm text-warm-700 space-y-1"><li>• zen place（プライベート 9,900円〜）</li><li>• FlexFit（パーソナル対応）</li></ul></div>
        </div></div></section>

        <section className="py-16 bg-warm-50" id="how-to-choose"><div className="max-w-4xl mx-auto px-6 lg:px-8"><h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">失敗しないスタジオの選び方</h2><div className="space-y-8">
          <div className="bg-white rounded-lg p-6 border border-warm-200"><div className="flex items-center mb-4"><span className="bg-warm-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">1</span><h3 className="text-xl font-bold text-warm-900">目的を明確にする</h3></div><p className="text-warm-600 leading-relaxed">ボディメイクならFlexFit、本格ピラティスならzen placeです。</p></div>
          <div className="bg-white rounded-lg p-6 border border-warm-200"><div className="flex items-center mb-4"><span className="bg-warm-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">2</span><h3 className="text-xl font-bold text-warm-900">レッスン形式を選ぶ</h3></div><p className="text-warm-600 leading-relaxed">グループ（pilates K）、複合型（FlexFit）、本格派です（zen place）。好みでお選びください。</p></div>
          <div className="bg-white rounded-lg p-6 border border-warm-200"><div className="flex items-center mb-4"><span className="bg-warm-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">3</span><h3 className="text-xl font-bold text-warm-900">体験レッスンに行く</h3></div><p className="text-warm-600 leading-relaxed">pilates K綱島店は体験0円、zen placeのマットグループは500円（2027年1月のキャンペーン価格）です。まずは無料体験から始めることをおすすめします。</p></div>
          <div className="bg-white rounded-lg p-6 border border-warm-200"><div className="flex items-center mb-4"><span className="bg-warm-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">4</span><h3 className="text-xl font-bold text-warm-900">通いやすさを確認する</h3></div><p className="text-warm-600 leading-relaxed">FlexFitは駅徒歩30秒、zen placeは徒歩2分です。駅近スタジオが充実しているエリアです。</p></div>
        </div></div></section>

        <section className="py-16 bg-white" id="faq"><div className="max-w-4xl mx-auto px-6 lg:px-8"><h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">よくある質問</h2><div className="space-y-6">{faqs.map((faq, index) => (<div key={index} className="border border-warm-200 rounded-lg overflow-hidden"><details className="group"><summary className="flex items-center justify-between p-6 cursor-pointer hover:bg-warm-50 transition"><h3 className="font-bold text-warm-900 pr-4">【質問{index + 1}】{faq.question}</h3><svg className="w-5 h-5 text-warm-400 group-open:rotate-180 transition-transform flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg></summary><div className="px-6 pb-6 text-warm-600 leading-relaxed">{faq.answer}</div></details></div>))}</div></div></section>

        <section className="py-16 bg-warm-50" id="summary"><div className="max-w-4xl mx-auto px-6 lg:px-8"><h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-6 text-center">まとめ</h2><p className="text-warm-600 leading-relaxed mb-6">今回は綱島エリアのおすすめピラティススタジオ4選をご紹介しました。</p><p className="text-warm-600 leading-relaxed mb-6">綱島は再開発が進む注目エリアで、最先端のスタジオが続々オープンです。zen place pilates綱島（2025年拡張移転・駅徒歩2分）、pilates K綱島店（女性専用・体験0円）、FlexFit綱島（駅30秒・AI姿勢分析）、STUDIO TT綱島店（アットホーム・体験1,100円）と選択肢が充実しています。</p><p className="text-warm-600 leading-relaxed mb-6">まずは体験0円のpilates K綱島店から試してみることをおすすめします。</p><p className="text-warm-700 font-medium text-center">本ページが、ピラティススタジオ選びの参考になれば幸いです。</p></div></section>

        <section className="py-16 bg-warm-800 text-white" id="contact"><div className="max-w-4xl mx-auto px-6 lg:px-8 text-center"><h2 className="text-2xl md:text-3xl font-bold mb-4">体験レッスンのご予約</h2><p className="text-warm-200 mb-8 leading-relaxed">pilates K綱島店は体験レッスン0円です。<br />まずは体験レッスンへの参加をおすすめします。</p><Link href="/#studios" className="inline-block bg-white text-warm-800 px-10 py-4 text-sm font-bold uppercase tracking-wider hover:bg-warm-100 transition-all rounded">おすすめスタジオ一覧に戻る</Link></div></section>
      </main>
      {/* AIスタジオ相談（遅延ロード・エリア自動セット） */}
      <ConsultantSection areaKey="tsunashima" areaName="綱島" />

      <RelatedAreas currentSlug="tsunashima" />
      <SiteFooter />
      <Script src="https://unpkg.com/lucide@latest" strategy="lazyOnload" />
    </>
  )
}

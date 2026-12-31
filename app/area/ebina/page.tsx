import Link from 'next/link'
import { Navigation } from '@/components/Navigation'
import { AreaModifierSections } from '@/components/AreaModifierSections'
import { SiteFooter } from '@/components/SiteFooter'
import { StudioCard } from '@/components/StudioCard'
import { RelatedAreas } from '@/components/RelatedAreas'
import { TableOfContents } from '@/components/TableOfContents'
import Script from 'next/script'
import { PriceComparisonTable } from '@/components/PriceComparisonTable'
import { AreaMarketComparison } from '@/components/AreaMarketComparison'
import { AreaConclusion } from '@/components/AreaConclusion'
import { FAQSchema } from '@/components/FAQSchema'
import { BreadcrumbSchema } from '@/components/BreadcrumbSchema'
import ConsultantSection from '@/components/ConsultantSection'



export const metadata = {
  alternates: { canonical: 'https://biyori-pilates.com/area/ebina/' },
  title: '海老名のピラティススタジオおすすめ5選｜無料体験・料金で比較',
  description: '海老名のピラティススタジオ5社の料金・無料体験・マシン対応を比較しています。初心者向けの選び方、駅近スタジオ、体験レッスン当日の流れまでわかります。',
  keywords: 'ピラティス,海老名,神奈川,スタジオ,おすすめ,マシンピラティス,体験レッスン,料金,比較',
}

const studios = [
  {
    name: 'URBAN CLASSIC PILATES 海老名店',
    officialUrl: 'https://t.felmat.net/fmcl?ak=Z11337L.1.X156352B.U1357808',
    image: '/images/studios/urban-classic-pilates.webp',
    price: '月4回 8,580円〜（税込）',
    trial: '体験レッスン 0円',
    features: ['海老名駅徒歩5分', '予約不要', 'サーキット形式', '30分完結'],
    description: 'マシンピラティスとファンクショナルトレーニングを組み合わせたサーキット形式のボディメイクスタジオです。海老名駅から徒歩5分です。予約不要で仕事帰りや買い物ついでに通えます。30分完結で効率的です。',
    access: '小田急小田原線・相鉄本線「海老名駅」徒歩5分',
    address: '神奈川県海老名市中央1-4-1 ビナウォーク 2F',
    popularPlan: {
      name: 'マンスリー4（月4回）',
      description: 'マシンピラティス＋ファンクショナルトレーニング月4回です。予約不要です。',
      price: '月4回 8,580円（税込）',
    },
    options: [
      'マンスリー8（月8回）10,780円（税込）',
      'レギュラー（通い放題・1日1回まで）12,980円（税込）',
      '体験レッスン 0円',
      '入会時 施設利用料 2,200円・4か月目以降 運営管理費 月480円（税込・公式 2026年12月24日確認）',
    ],
    userProfile: {
      ageRange: '20代〜50代が中心',
      purpose: ['ボディメイク', '運動不足解消', '姿勢改善', 'ダイエット'],
    },
    basicInfo: {
      hours: '平日 9:30〜21:30 / 土祝 9:30〜19:30',
      closed: '日曜日',
      facilities: ['リフォーマーマシン', 'ファンクショナルトレーニング器具', '更衣室', 'ロッカー'],
    },
  },
  {
    name: 'Melluna Pilates（メルーナピラティス）',
    image: '/images/studios/a-core-pilates.webp',
    price: '1回 8,800円〜',
    trial: '体験レッスンあり',
    features: ['女性専用', '完全個室', '理学療法士', '子連れ可'],
    description: '2025年12月オープンの女性専用・完全個室パーソナルマシンピラティススタジオです。代表は理学療法士資格を持ち、7年間で600名以上のリハビリ実績です。子連れ可、マタニティ・産後ピラティスにも対応しています。',
    access: '小田急小田原線・相鉄本線「海老名駅」徒歩10分',
    address: '神奈川県海老名市中新田',
    popularPlan: {
      name: 'パーソナルレッスン',
      description: '完全個室・マンツーマンのマシンピラティスです。理学療法士指導です。',
      price: '1回 8,800円〜（税込）',
    },
    options: [
      '回数券プラン',
      'マタニティピラティス',
      '産後ピラティス',
      '体験レッスンあり',
    ],
    userProfile: {
      ageRange: '20代〜50代が中心',
      genderRatio: '女性100%（女性専用）',
      purpose: ['姿勢改善', '産後ケア', 'リハビリ', 'ボディメイク'],
    },
    basicInfo: {
      hours: '完全予約制（9:00〜19:00）',
      closed: '不定休',
      facilities: ['リフォーマーマシン', 'プライベートルーム', 'キッズスペース'],
    },
  },
  {
    name: 'RINNE 海老名スタジオ',
    officialUrl: 'https://af.moshimo.com/af/c/click?a_id=5912520&p_id=7756&pc_id=22482&pl_id=96671',
    price: 'パーソナル月4回 34,800円（最初の3ヶ月 29,800円）',
    trial: '体験40分 8,800円（体験当日に入会すると体験料0円）',
    features: ['マンツーマン（最初の3ヶ月）', '4ヶ月目からセミパーソナル可', '完全予約制', '駐車場3台'],
    description: 'パーソナルマシンピラティスのスタジオです。入会から3ヶ月はマンツーマン（1対1）で、基本の動きを身につけた人は4ヶ月目から最大3名のセミパーソナル（月4回 19,800円）に切り替えられます。料金は税込で全店共通です（公式 2026年11月27日確認）。',
    access: '海老名駅からバスで5分（綾瀬市役所から車で7分・駐車場3台）',
    address: '神奈川県海老名市大谷北4丁目3-32 ハイムあすなろ105号',
    popularPlan: {
      name: 'パーソナルレッスン',
      description: 'マンツーマンのマシンピラティスを月4回受けるプランです（1回あたり8,700円）。最初の3ヶ月は月5,000円引きです。',
      price: '月4回 34,800円（税込・最初の3ヶ月は29,800円）',
    },
    options: [
      'パーソナル 月6回 49,800円／月8回 59,800円／月12回 85,800円（税込）',
      'セミパーソナル（4ヶ月目から） 月4回 19,800円／月8回 34,800円（税込）',
      '7ヶ月目から月2回プランも選択可（パーソナル 17,800円）',
      '体験 40分 8,800円（税込）・体験当日に入会すると体験料0円',
    ],
    userProfile: {
      ageRange: '20代〜50代が中心',
      purpose: ['ボディメイク', '姿勢改善', 'ダイエット', '体幹強化'],
    },
    basicInfo: {
      hours: '9:00〜21:30（完全予約制）',
      closed: '不定休',
      facilities: ['リフォーマーマシン', 'プライベートルーム', '更衣室', 'ロッカー'],
    },
  },
  {
    name: 'スポーツクラブ ルネサンス 海老名',
    price: '月額 8,800円〜',
    trial: '体験あり',
    features: ['総合スポーツクラブ', 'プール・ジム併設', '少人数制', '多彩なプログラム'],
    description: '総合スポーツクラブです。ジム・スタジオ・プールを完備しています。ピラティスは週1回レッスンを実施しています。定員15名の少人数制で初心者から上級者まで対応しています。多彩なプログラムから選べます。',
    access: '小田急小田原線・相鉄本線「海老名駅」徒歩7分',
    address: '神奈川県海老名市中央2丁目',
    popularPlan: {
      name: 'レギュラー会員',
      description: '全施設・全プログラム利用可能です。ピラティスレッスン含みます。',
      price: '月額 8,800円〜（税込）',
    },
    options: [
      'フルタイム会員',
      'デイタイム会員',
      'ジム＆スタジオ会員',
      '体験あり',
    ],
    userProfile: {
      ageRange: '20代〜60代幅広い',
      purpose: ['総合フィットネス', '健康維持', 'ストレス解消', '運動不足解消'],
    },
    basicInfo: {
      hours: '月〜金 10:00-23:00 / 土 10:00-21:00 / 日祝 10:00-19:00',
      closed: '木曜日',
      facilities: ['スタジオ', 'ジム', 'プール', 'サウナ', 'ロッカー'],
    },
  },
  {
    // 2026-12-28 掲載依頼（相互リンクの提案あり・店舗からの返信 12/28）。値は店舗の連絡と公式 https://well-pilates.jp/location/ebina/ （2026-12-28 確認）
    name: 'WELL PILATES（ウェルピラティス）海老名店',
    officialUrl: 'https://well-pilates.jp/location/ebina/',
    trialSource: { url: 'https://well-pilates.jp/location/ebina/', checkedAt: '2026-12-28' },
    image: '/images/studios/well-pilates-ebina.webp',
    price: '月4回 39,920円（税込・キャンペーン価格 36,520円は適用条件あり）',
    priceList: [
      '体験レッスン（50分）：11,000円 → キャンペーン価格 980円',
      'レギュラー 月4回：39,920円 → キャンペーン価格 36,520円',
      'プレミアム 月6回：59,880円 → キャンペーン価格 54,200円',
      'ライト 月2回（4ヶ月目から）：19,960円 → キャンペーン価格 18,720円',
      '入会金・事務手数料：22,000円 → 体験当日に入会すると0円',
      'キャンペーン価格は適用条件があり、定員に達し次第終了する場合があります（2026年12月28日時点の公式表示・税込）',
    ],
    trial: '体験レッスン50分 980円（キャンペーン価格・通常11,000円・税込）',
    features: ['マンツーマン', 'マシンピラティス', '2026年12月8日オープン', 'JR海老名駅徒歩5分', '男女利用可'],
    description: '2026年12月8日にオープンした、マンツーマン専門のマシンピラティススタジオです。専用マシンのリフォーマーを使い、一人ひとりの姿勢や体の状態に合わせてレッスン内容を組み立てます。レッスン中に写真と動画を撮影し、自分の動きや姿勢を確認できます。自宅で行うピラティスやストレッチの動画も用意されています。',
    access: 'JR相模線「海老名駅」徒歩5分／小田急小田原線・相鉄本線「海老名駅」徒歩7分',
    address: '〒243-0437 神奈川県海老名市泉1-3-23 デュオステージ海老名Ⅱ1102',
    popularPlan: {
      name: 'レギュラー（月4回）',
      description: '公式サイトで「当スタジオ一番のオススメ」と案内されているプランです。入会から4ヶ月は、このプランが勧められています。',
      price: '月4回 39,920円（税込・キャンペーン価格 36,520円は適用条件あり）',
    },
    options: [
      '毎週の受講が難しい人向けに月3回プランあり',
      '体験レッスンに満足できなかった場合は体験料を全額返金（初回の退店までに申し出）',
      '支払いはクレジットカードのみ',
    ],
    userProfile: {
      genderRatio: '男女利用可',
      purpose: ['姿勢改善', '肩こり・腰痛のケア', 'ボディメイク', '産後の運動'],
    },
    basicInfo: {
      hours: '月曜日〜日曜日 8:00〜22:00（詳細はLINEまたは店頭で確認）',
      closed: '公式サイトに定休日の記載なし',
      closedVerified: true,
      facilities: ['リフォーマー'],
    },
  },
]

const faqs = [
  {
    question: 'ピラティス初心者でも海老名のスタジオに通えますか？',
    answer: '問題ありません。海老名エリアのスタジオはほとんどが初心者歓迎です。URBAN CLASSIC PILATESは予約不要のサーキット形式で気軽に始められ、ルネサンスは定員15名の少人数制で丁寧な指導が受けられます。',
  },
  {
    question: '海老名のピラティスの料金相場はどのくらいですか？',
    answer: 'グループ月4回で8,580円〜10,450円程度です。URBAN CLASSIC PILATESが月4回8,580円〜で最もリーズナブルです。パーソナルはRINNEが月4回34,800円（1回8,700円・税込・公式 11/27）、Mellunaが1回8,800円〜、WELL PILATESが月4回39,920円（1回9,980円・税込・公式 12/28。キャンペーン価格は36,520円で適用条件あり）です。',
  },
  {
    question: '海老名駅から近いスタジオはどこですか？',
    answer: 'URBAN CLASSIC PILATES海老名店が小田急線・相鉄線の海老名駅から徒歩5分、WELL PILATES海老名店がJR相模線の海老名駅から徒歩5分（小田急線・相鉄線からは徒歩7分）です。ルネサンスが徒歩7分です。Mellunaは徒歩10分です。RINNEは海老名駅からバスで5分（駐車場3台）です。',
  },
  {
    question: '男性でも通えるスタジオはありますか？',
    answer: 'URBAN CLASSIC PILATES、ルネサンス、WELL PILATESは男性も利用可能です。Melluna Pilatesは女性専用です。',
  },
  {
    question: '子連れで通えるスタジオはありますか？',
    answer: 'Melluna Pilatesは子連れ可で、キッズスペース完備です。マタニティ・産後ピラティスにも対応しています。代表は理学療法士なので専門的なケアが受けられます。',
  },
  {
    question: '予約不要で通えるスタジオはありますか？',
    answer: 'URBAN CLASSIC PILATES海老名店は予約不要のサーキット形式です。思い立った時にすぐ通えるのが魅力です。他のスタジオは基本的に事前予約が必要です。',
  },
  {
    question: 'マットピラティスとマシンピラティスの違いは？',
    answer: 'マットは自重エクササイズ、マシンはリフォーマー等の専用マシンを使用しています。マシンは負荷調整しやすく初心者におすすめです。',
  },
  {
    question: 'どのくらいの頻度で通えばいいですか？',
    answer: '初心者は週1〜2回がおすすめです。URBAN CLASSIC PILATESは30分で完結するため、忙しい方でも週2〜3回通うことができます。大切なのは継続することです。',
  },
  {
    question: '産後のボディケアにピラティスは効果的ですか？',
    answer: 'はい、産後の骨盤ケアや体型戻しにピラティスは非常に効果的です。Melluna Pilatesは理学療法士が指導する産後専門プログラムがあり、子連れでも安心して通えます。',
  },
  {
    question: 'ピラティスはどのくらいで効果が出ますか？',
    answer: '2ヶ月を過ぎた頃から効果を実感される方が多くなっています。姿勢改善は比較的早く実感でき、ボディメイク効果は3ヶ月程度で目に見える変化が現れます。',
  },
]

export default function EbinaPage() {
  return (
    <>
      <FAQSchema faqs={faqs} />
      <Navigation />
      <BreadcrumbSchema items={[
        { name: 'ホーム', url: 'https://biyori-pilates.com/' },
        { name: '地域別', url: 'https://biyori-pilates.com/area/' },
        { name: '海老名', url: 'https://biyori-pilates.com/area/ebina/' },
      ]} />

      <main className="pt-20 bg-white">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-warm-50 to-warm-100 py-12 md:py-16">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="text-warm-400 text-xs mb-2">更新日 @2027年01月01日</p>
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-warm-900 mb-4">
              ピラティス海老名おすすめ5選<br className="hidden md:block" />
              料金・体験レッスン・マシン対応を比較
            </h1>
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
              <span className="text-warm-600">海老名</span>
            </nav>
          </div>
        </section>
        <AreaConclusion studios={studios} areaName="海老名" />


        <TableOfContents areaName="海老名" studioNames={[...studios].sort((a,b)=>(((b as any).officialUrl||'').includes('felmat')?1:0)-(((a as any).officialUrl||'').includes('felmat')?1:0)).map((s) => s.name)} />

        {/* Introduction */}
        <section className="py-12 bg-white">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="text-warm-600 leading-relaxed mb-8">本ページでは、海老名エリアでおすすめのピラティススタジオ5選をまとめました。</p>
            <div className="bg-warm-50 border-l-4 border-warm-400 p-6 mb-8">
              <h2 className="text-lg font-bold text-warm-900 mb-4">このような方におすすめです</h2>
              <ul className="space-y-2 text-warm-700">
                <li className="flex items-start"><span className="text-warm-400 mr-2">✓</span><span>海老名でピラティススタジオを探している</span></li>
                <li className="flex items-start"><span className="text-warm-400 mr-2">✓</span><span>マシンピラティスを体験してみたい</span></li>
                <li className="flex items-start"><span className="text-warm-400 mr-2">✓</span><span>子連れで通えるスタジオを知りたい</span></li>
                <li className="flex items-start"><span className="text-warm-400 mr-2">✓</span><span>駅近で通いやすいスタジオがいい</span></li>
                <li className="flex items-start"><span className="text-warm-400 mr-2">✓</span><span>料金プランを比較したい</span></li>
              </ul>
            </div>
            <p className="text-warm-600 leading-relaxed">以下では、各スタジオの料金・体験レッスン・特徴をご紹介します。</p>
          </div>
        </section>

        <PriceComparisonTable studios={studios} areaName="海老名" />
        <AreaMarketComparison studios={studios} areaName="海老名" />

        {/* Studios List */}
        <section className="py-16 bg-warm-50" id="studios">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">海老名のおすすめピラティススタジオ5選</h2>
            <div className="space-y-8">
              {[...studios].sort((a,b)=>(((b as any).officialUrl||'').includes('felmat')?1:0)-(((a as any).officialUrl||'').includes('felmat')?1:0)).map((studio, index) => (
                <StudioCard key={index} studio={studio} index={index} />
              ))}
            </div>
          </div>
        </section>

        {/* Price Market Section */}
        <section className="py-16 bg-white" id="price-market">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">海老名のピラティス料金相場</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-sm border-collapse">
                <thead>
                  <tr className="bg-warm-800 text-white">
                    <th className="px-4 py-3 text-left">種別</th>
                    <th className="px-4 py-3 text-left">料金相場</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-warm-200">
                    <td className="px-4 py-3 font-medium">グループレッスン（月4回）</td>
                    <td className="px-4 py-3">8,580円〜10,450円</td>
                  </tr>
                  <tr className="border-b border-warm-200 bg-warm-50">
                    <td className="px-4 py-3 font-medium">パーソナルレッスン</td>
                    <td className="px-4 py-3">1回 8,700円前後〜9,980円</td>
                  </tr>
                  <tr className="border-b border-warm-200">
                    <td className="px-4 py-3 font-medium">体験レッスン</td>
                    <td className="px-4 py-3">無料〜8,800円</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="text-warm-600 mt-4 text-sm leading-relaxed">
              海老名エリアは小田急線・相鉄線・JR相模線の3路線が乗り入れるターミナル駅で、ららぽーと海老名やビナウォークなど商業施設も充実しています。都心部と比べて料金がリーズナブルで、URBAN CLASSIC PILATESは月4回8,580円〜と非常に割安です。近隣の<Link href="/area/honatsugi/" className="text-warm-700 underline hover:text-warm-900">本厚木</Link>や<Link href="/area/sagami-ono/" className="text-warm-700 underline hover:text-warm-900">相模大野</Link>エリアのスタジオとも比較検討するのがおすすめです。
            </p>
          </div>
        </section>

        {/* Cautions Section */}
        <section className="py-16 bg-warm-50" id="cautions">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">海老名でスタジオを選ぶ際の注意点</h2>
            <div className="space-y-6">
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">小田急線・相鉄線・JR相模線の出口を事前確認</h3>
                <p className="text-warm-600 leading-relaxed">海老名駅は3路線が乗り入れるため、利用路線によって出口が異なります。初回訪問時は余裕を持って到着できるよう事前にルートをご確認ください。特にJR相模線の海老名駅は小田急・相鉄とは別の場所にあるので注意が必要です。</p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">車通いなら駐車場の確認を</h3>
                <p className="text-warm-600 leading-relaxed">海老名は車で通う方も多いエリアです。駅前のスタジオは近隣のコインパーキングを利用することになりますが、ららぽーと海老名やビナウォークの駐車場が一定時間無料で利用できる場合もあります。事前に確認しておくと安心です。</p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">新規オープンスタジオのキャンペーンを活用</h3>
                <p className="text-warm-600 leading-relaxed">Melluna PilatesやWELL PILATESなど、海老名エリアには新規オープンのスタジオが増えています。新規オープン時は入会金無料や体験レッスン割引などのキャンペーンを実施していることが多いので、タイミングを見逃さないようにすることをおすすめします。</p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">近隣エリアも視野に入れて比較検討</h3>
                <p className="text-warm-600 leading-relaxed">海老名から<Link href="/area/sagami-ono/" className="text-warm-700 underline hover:text-warm-900">相模大野</Link>まで小田急線で約15分、<Link href="/area/honatsugi/" className="text-warm-700 underline hover:text-warm-900">本厚木</Link>まで約5分です。通勤経路や生活圏に合わせて複数エリアを比較検討すると、自分に合ったスタジオが見つかりやすくなります。</p>
              </div>
            </div>
          </div>
        </section>

        {/* Trial Lesson Guide */}
        <section className="py-16 bg-white" id="trial-guide">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">体験レッスン当日の持ち物・服装ガイド</h2>
            <div className="bg-warm-50 rounded-lg p-8 border border-warm-200">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-lg font-bold text-warm-900 mb-4">必須の持ち物</h3>
                  <ul className="space-y-3 text-warm-600">
                    <li className="flex items-start"><span className="text-warm-400 mr-2 mt-0.5">&#9679;</span><span><strong>動きやすいウェア</strong>：Tシャツ＋レギンスが定番です。ジーンズやスカートは適していません。</span></li>
                    <li className="flex items-start"><span className="text-warm-400 mr-2 mt-0.5">&#9679;</span><span><strong>飲み物（水500ml程度）</strong>：レッスン中の水分補給に必要です。</span></li>
                    <li className="flex items-start"><span className="text-warm-400 mr-2 mt-0.5">&#9679;</span><span><strong>フェイスタオル</strong>：汗拭き用です。</span></li>
                    <li className="flex items-start"><span className="text-warm-400 mr-2 mt-0.5">&#9679;</span><span><strong>靴下（滑り止め付き推奨）</strong>：グリップソックスが適しています。</span></li>
                  </ul>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-warm-900 mb-4">服装のポイント</h3>
                  <ul className="space-y-3 text-warm-600">
                    <li className="flex items-start"><span className="text-warm-400 mr-2 mt-0.5">&#9679;</span><span><strong>伸縮性のある素材</strong>をお選びください。</span></li>
                    <li className="flex items-start"><span className="text-warm-400 mr-2 mt-0.5">&#9679;</span><span><strong>体のラインが見える服</strong>の方がフォーム確認に最適です。</span></li>
                    <li className="flex items-start"><span className="text-warm-400 mr-2 mt-0.5">&#9679;</span><span><strong>URBAN CLASSICは30分</strong>なので軽装でサッと参加可能です。</span></li>
                    <li className="flex items-start"><span className="text-warm-400 mr-2 mt-0.5">&#9679;</span><span><strong>アクセサリー類は外して</strong>おくことをおすすめします。</span></li>
                  </ul>
                </div>
              </div>
              <div className="mt-6 p-4 bg-white rounded border border-warm-200">
                <p className="text-sm text-warm-600">
                  <strong>海老名エリアの豆知識：</strong>海老名はららぽーと海老名やビナウォークなど大型商業施設が充実したショッピングタウンです。レッスン前後のお買い物や食事も楽しめます。車での来店が多いエリアなので、レッスン後の着替えやケア用品も余裕を持って準備できるのが嬉しいポイントです。
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Search by Preference */}
        <section className="py-16 bg-white" id="kodawari">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">目的別おすすめスタジオ</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="border border-warm-200 rounded-lg p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-warm-900 mb-4">料金重視</h3>
                <p className="text-warm-600 text-sm mb-4">月額1万円以下で通えるスタジオです。</p>
                <ul className="space-y-2 text-sm">
                  <li className="text-warm-700">• URBAN CLASSIC（月4回 8,580円〜）</li>
                  <li className="text-warm-700">• ルネサンス（月額 8,800円〜）</li>
                </ul>
              </div>
              <div className="border border-warm-200 rounded-lg p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-warm-900 mb-4">産後・子連れ</h3>
                <p className="text-warm-600 text-sm mb-4">ママに優しいスタジオです。</p>
                <ul className="space-y-2 text-sm">
                  <li className="text-warm-700">• Melluna（子連れ可・理学療法士）</li>
                  <li className="text-warm-700">• RINNE（パーソナル専門）</li>
                </ul>
              </div>
              <div className="border border-warm-200 rounded-lg p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-warm-900 mb-4">駅近・予約不要</h3>
                <p className="text-warm-600 text-sm mb-4">手軽に通えるスタジオです。</p>
                <ul className="space-y-2 text-sm">
                  <li className="text-warm-700">• URBAN CLASSIC（徒歩5分・予約不要）</li>
                  <li className="text-warm-700">• WELL PILATES（JR海老名駅から徒歩5分）</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Frequency Guide */}
        <section className="py-16 bg-warm-50" id="frequency">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">おすすめの期間・頻度</h2>
            <div className="bg-white rounded-lg p-8 border border-warm-200">
              <h3 className="text-xl font-bold text-warm-900 mb-4">ピラティス初心者の方</h3>
              <p className="text-warm-600 leading-relaxed mb-6">週1〜2回から始めることをおすすめします。最低2〜3ヶ月継続で効果を実感できます。</p>
              <h3 className="text-xl font-bold text-warm-900 mb-4">ボディメイクが目的の方</h3>
              <p className="text-warm-600 leading-relaxed mb-6">週2〜3回が目安です。3〜6ヶ月で目に見える変化が期待できます。</p>
              <h3 className="text-xl font-bold text-warm-900 mb-4">体型維持・健康管理</h3>
              <p className="text-warm-600 leading-relaxed">週1回のペースで無理なく継続することをおすすめします。</p>
            </div>
          </div>
        </section>

        {/* Price Guide */}
        <section className="py-16 bg-white" id="price-guide">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">予算別の料金相場</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="border-2 border-warm-300 rounded-lg p-6 text-center">
                <h3 className="text-lg font-bold text-warm-900 mb-2">予算 〜10,000円</h3>
                <p className="text-3xl font-bold text-warm-800 mb-4">月4回</p>
                <p className="text-sm text-warm-600 mb-4">グループレッスンが中心です。</p>
                <ul className="text-sm text-warm-700 space-y-1">
                  <li>• URBAN CLASSIC（8,580円〜/月4回）</li>
                  <li>• ルネサンス（8,800円〜/月額）</li>
                </ul>
              </div>
              <div className="border-2 border-warm-500 rounded-lg p-6 text-center bg-warm-50">
                <div className="inline-block bg-warm-800 text-white text-xs px-3 py-1 rounded-full mb-2">人気</div>
                <h3 className="text-lg font-bold text-warm-900 mb-2">予算 10,000〜17,000円</h3>
                <p className="text-3xl font-bold text-warm-800 mb-4">月4回〜通い放題</p>
                <p className="text-sm text-warm-600 mb-4">本格レッスンで効果実感です。</p>
                <ul className="text-sm text-warm-700 space-y-1">
                  <li>• URBAN CLASSIC（12,980円/通い放題）</li>
                </ul>
              </div>
              <div className="border-2 border-warm-300 rounded-lg p-6 text-center">
                <h3 className="text-lg font-bold text-warm-900 mb-2">予算 8,700〜10,000円/回</h3>
                <p className="text-3xl font-bold text-warm-800 mb-4">パーソナル</p>
                <p className="text-sm text-warm-600 mb-4">マンツーマン指導で確実に効果です。</p>
                <ul className="text-sm text-warm-700 space-y-1">
                  <li>• RINNE（月4回 34,800円＝8,700円/回）</li>
                  <li>• Melluna（8,800円〜/回）</li>
                  <li>• WELL PILATES（月4回 39,920円＝9,980円/回）</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* How to Choose */}
        <section className="py-16 bg-warm-50" id="how-to-choose">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">失敗しないスタジオの選び方</h2>
            <div className="space-y-8">
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <div className="flex items-center mb-4">
                  <span className="bg-warm-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">1</span>
                  <h3 className="text-xl font-bold text-warm-900">目的を明確にする</h3>
                </div>
                <p className="text-warm-600 leading-relaxed">ダイエット、姿勢改善、産後ケアなど目的によって最適なスタジオは変わります。</p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <div className="flex items-center mb-4">
                  <span className="bg-warm-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">2</span>
                  <h3 className="text-xl font-bold text-warm-900">予算を決める</h3>
                </div>
                <p className="text-warm-600 leading-relaxed">海老名の料金相場はグループ月4回で8,580円〜10,450円です。パーソナルは1回8,700円前後（RINNEの月4回）〜です。</p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <div className="flex items-center mb-4">
                  <span className="bg-warm-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">3</span>
                  <h3 className="text-xl font-bold text-warm-900">体験レッスンに行く</h3>
                </div>
                <p className="text-warm-600 leading-relaxed">URBAN CLASSIC PILATESは0円体験を実施しています。まずは気になるスタジオで体験してみることをおすすめします。</p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <div className="flex items-center mb-4">
                  <span className="bg-warm-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">4</span>
                  <h3 className="text-xl font-bold text-warm-900">通いやすさを確認する</h3>
                </div>
                <p className="text-warm-600 leading-relaxed">海老名は小田急線・相鉄線・JR相模線が乗り入れるターミナル駅です。駅周辺にスタジオが集中しており、買い物ついでに通えるのも魅力です。</p>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-16 bg-white" id="faq">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">よくある質問</h2>
            <div className="space-y-6">
              {faqs.map((faq, index) => (
                <div key={index} className="border border-warm-200 rounded-lg overflow-hidden">
                  <details className="group">
                    <summary className="flex items-center justify-between p-6 cursor-pointer hover:bg-warm-50 transition">
                      <h3 className="font-bold text-warm-900 pr-4">【質問{index + 1}】{faq.question}</h3>
                      <svg className="w-5 h-5 text-warm-400 group-open:rotate-180 transition-transform flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"/>
                      </svg>
                    </summary>
                    <div className="px-6 pb-6 text-warm-600 leading-relaxed">{faq.answer}</div>
                  </details>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Summary */}
        <section className="py-16 bg-warm-50" id="summary">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-6 text-center">まとめ</h2>
            <p className="text-warm-600 leading-relaxed mb-6">本ページでは、海老名エリアのおすすめピラティススタジオについてご紹介しました。</p>
            <p className="text-warm-600 leading-relaxed mb-6">本ページでは、海老名にあるピラティススタジオから選んだスタジオを掲載しています。スタジオ選びの際の候補としてご活用ください。</p>
            <p className="text-warm-600 leading-relaxed mb-6">本ページの情報を、スタジオ選びにお役立てください。</p>
            <p className="text-warm-700 font-medium text-center">本ページが、ピラティススタジオ選びの参考になれば幸いです。</p>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 bg-warm-800 text-white" id="contact">
          <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
            <h2 className="text-2xl md:text-3xl font-bold mb-4">体験レッスンのご予約</h2>
            <p className="text-warm-200 mb-8 leading-relaxed">体験レッスンは無料〜8,800円です。<br />まずは体験レッスンへの参加をおすすめします。</p>
            <Link href="/#studios" className="inline-block bg-white text-warm-800 px-10 py-4 text-sm font-bold uppercase tracking-wider hover:bg-warm-100 transition-all rounded">おすすめスタジオ一覧に戻る</Link>
          </div>
        </section>
              <AreaModifierSections studios={studios} areaName="海老名" />
      </main>
        {/* boost-nav-202606 */}
        <section className="py-12 bg-white">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <div className="bg-warm-50 border border-warm-200 rounded-lg p-6">
              <h2 className="text-lg font-bold text-warm-900 mb-3">📍 近隣エリア・料金データで比較する</h2>
              <p className="text-warm-600 text-sm mb-4">通勤・生活圏のスタジオもあわせて比べると、自分に合った1校が見つかりやすくなります。</p>
              <div className="flex flex-wrap gap-3">
                <Link href="/area/honatsugi/" className="inline-block bg-white border border-warm-200 rounded-full px-4 py-2 text-sm text-warm-700 hover:border-warm-400 hover:text-warm-900 transition">本厚木</Link>
                <Link href="/area/sagami-ono/" className="inline-block bg-white border border-warm-200 rounded-full px-4 py-2 text-sm text-warm-700 hover:border-warm-400 hover:text-warm-900 transition">相模大野</Link>
                <Link href="/articles/pilates-ryokin-hakusho/" className="inline-block bg-white border border-warm-200 rounded-full px-4 py-2 text-sm text-warm-700 hover:border-warm-400 hover:text-warm-900 transition">全国ピラティス料金白書2026</Link>
              </div>
            </div>
          </div>
        </section>


      {/* AIスタジオ相談（遅延ロード・エリア自動セット） */}
      <ConsultantSection areaKey="ebina" areaName="海老名" />

      <RelatedAreas currentSlug="ebina" />
      <SiteFooter />
      <Script src="https://unpkg.com/lucide@latest" strategy="lazyOnload" />
    </>
  )
}

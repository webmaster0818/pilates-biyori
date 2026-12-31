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
  alternates: { canonical: 'https://biyori-pilates.com/area/toritsudaigaku/' },
  title: '都立大学のピラティス｜初心者可・無料体験で選ぶ料金比較',
  description: '都立大学エリアでおすすめのピラティススタジオを料金・無料体験・マシン対応で比較しています。初心者向けの選び方、駅近スタジオ、体験レッスンの有無までわかります。',
  keywords: 'ピラティス,都立大学,東京,スタジオ,おすすめ,マシンピラティス,体験レッスン,料金,比較',
}

const studios = [
  {
    name: 'zen place pilates 都立大学',
    officialUrl: 'https://t.felmat.net/fmcl?ak=T98993.1.K142573W.U1357808',
    image: '/images/studios/zen-place-pilates.webp',
    price: 'マットグループ 月4回 10,450円〜',
    trial: 'マットグループ初回体験 500円（2027年1月の体験キャンペーン・通常最大3,300円）／マシングループ初回体験 1,000円（通常5,000円）／2026-12-29公式確認',
    features: ['マット&マシン', '都立大学駅近', '少人数制', '男性利用可'],
    description: '全国150店舗以上展開の大手ピラティススタジオです。東急東横線都立大学駅北口から徒歩3分です。マットピラティスからマシンピラティス（リフォーマー）まで幅広いレッスンに対応し、有資格エデュケーターが丁寧に指導しています。月4回10,450円〜で始められます。',
    access: '東急東横線「都立大学駅」北口 徒歩3分',
    address: '東京都目黒区八雲1丁目4-11 都立大八雲マンション 201',
    popularPlan: {
      name: 'マットグループ（月4回）',
      description: 'マットを使ったグループレッスンです。少人数制で丁寧な指導です。初心者にもおすすめです。',
      price: '月4回 10,450円（税込）〜',
    },
    options: [
      'マットグループ（月4回 10,450円〜）',
      'リフォーマーグループ（月4回 15,400円〜）',
      'フリープラン（月16,940円〜）',
      'プライベート（1回 9,900円〜）',
    ],
    userProfile: {
      ageRange: '20代〜50代が中心',
      purpose: ['姿勢改善', '体幹強化', 'リフレッシュ', '健康維持'],
    },
    basicInfo: {
      hours: '平日 7:00〜20:00 / 土日祝 7:00〜16:00',
      closed: '月末不定休',
      facilities: ['シャワー', 'ロッカー', 'パウダールーム', 'Wi-Fi'],
    },
  },
  {
    name: 'PILATES STUDIO noa 都立大',
    image: '/images/studios/pilates-studio-noa.webp',
    price: '月4回 11,000円',
    trial: '体験レッスンあり',
    features: ['マシンピラティス専門', '都立大学駅徒歩圏内', 'リフォーマー完備', '女性人気'],
    description: 'マシンピラティス専門のスタジオです。都立大学駅徒歩圏内にあり、リフォーマーをはじめとした本格マシンを完備しています。月4回11,000円でマシンピラティスが受けられるコストパフォーマンスの高さが魅力です。専門スタジオならではの質の高いレッスンを提供しています。',
    access: '東急東横線「都立大学駅」徒歩圏内',
    address: '東京都目黒区（都立大学駅徒歩圏内）',
    popularPlan: {
      name: 'マシングループ（月4回）',
      description: 'リフォーマーを使ったマシンピラティスのグループレッスンです。少人数制です。',
      price: '月4回 11,000円（税込）',
    },
    options: [
      '月4回プラン（11,000円）',
      '月8回プラン',
      '体験レッスン',
    ],
    userProfile: {
      ageRange: '20代〜40代が中心',
      purpose: ['ボディメイク', '姿勢改善', 'マシンピラティス体験', '運動不足解消'],
    },
    basicInfo: {
      hours: '平日 10:00〜21:00 / 土日祝 10:00〜18:00',
      closed: '不定休',
      facilities: ['マシン完備', 'ロッカー', 'パウダールーム'],
    },
  },
  {
    name: 'STUDIO IVY',
    officialUrl: 'https://t.afi-b.com/visit.php?a=u15511L-8504149a&p=E9887623',
    image: '/images/studios/studio-ivy.webp',
    price: '月4回 28,000円〜（1回あたり6,250円〜は月12回の場合）',
    trial: '体験レッスン 4,500円（学芸大学店）',
    features: ['パーソナル専門', '完全予約制', 'オーダーメイド指導', '短期集中可'],
    description: 'パーソナルピラティス専門のスタジオです。一人ひとりの体の状態や目標に合わせたオーダーメイドのレッスンを提供しています。公式の店舗一覧に都立大学の店舗はなく、近隣では隣駅の学芸大学店が利用できます。1回あたり6,250円になるのは月12回（75,000円）の場合です。',
    access: '近隣の学芸大学店（都立大学に店舗はありません）',
    address: '東京都目黒区碑文谷6-1-22（学芸大学店）',
    popularPlan: {
      name: '月4回プラン',
      description: '完全マンツーマンのオーダーメイドレッスンです。体の状態に合わせた最適なプログラムです。',
      price: '月4回 28,000円',
    },
    options: ['月2回 15,000円／月4回 28,000円', '月8回 52,000円／月12回 75,000円', '1回券 8,800円／4回券 32,000円／6回券 45,000円', '入会金 20,000円・事務手数料 3,300円'],
    userProfile: {
      ageRange: '30代〜50代が中心',
      purpose: ['姿勢改善', '腰痛・肩こり改善', 'ボディメイク', 'パフォーマンス向上'],
    },
    basicInfo: {
      hours: '完全予約制（10:00〜21:00）',
      closed: '不定休',
      facilities: ['マシン完備', '完全個室', 'ウォーターサーバー'],
    },
  },
  {
    name: 'ピラティスミラー',
    image: '/images/studios/pilates-mirror.webp',
    price: '月6回 12,100円',
    trial: '体験レッスン 0円',
    features: ['女性専用', 'コナミ運営', '月6回プラン', '30分レッスン'],
    description: 'コナミスポーツが運営する女性専用のマシンピラティススタジオです。公式の店舗一覧に都立大学の店舗はなく、近隣では学芸大学駅から徒歩4分の学芸大学と、自由が丘駅から徒歩1分の自由が丘が利用できます。1回30分・最大6名で、月額12,100円で月6回まで受けられます。',
    access: '近隣の学芸大学：東急東横線「学芸大学駅」西口 徒歩4分（都立大学に店舗はありません）',
    address: '東京都目黒区中央町2-35-10（学芸大学）',
    popularPlan: {
      name: '月6回プラン',
      description: 'マシンピラティスのグループレッスンが月6回受けられる人気プランです。',
      price: '月額 12,100円（税込）',
    },
    options: ['月会費プラン（12,100円・月6回まで）', '7回目以降 1回 1,100円', 'プライベートレッスン（30分 4,400円／50分 6,600円）', '入会金 11,000円'],
    userProfile: {
      ageRange: '30代〜50代が中心',
      purpose: ['健康維持', '運動不足解消', '姿勢改善', 'ダイエット'],
    },
    basicInfo: {
      hours: 'レッスンスケジュールに準ずる',
      closed: '毎週火曜（学芸大学）',
      facilities: ['マシン完備', 'フィッティングルーム（カーテン仕切り）', '荷物置きBOX（鍵なし）'],
    },
  },
  {
    name: 'Pilates Mee都立大学店',
    officialUrl: 'https://t.felmat.net/fmcl?ak=F10273P.1.9146255O.U1357808',
    image: '/images/studios/pilates-mee.webp',
    price: 'セミパーソナル月4回 19,800円 / パーソナル月4回 39,600円（税込）',
    priceList: ['体験レッスン無料', 'セミパーソナル：月2回 11,000円／月4回 19,800円／通い放題 37,500円（税込）', 'パーソナル：月2回 22,000円／月4回 39,600円／月8回 70,400円（税込）'],
    trial: '体験レッスン無料',
    features: ['女性専用', 'マシンピラティス専門', '最大3名セミパーソナル＋完全パーソナル'],
    description: '女性専用のマシンピラティス専門スタジオです。1セッション最大3名のセミパーソナル形式で、グループより手厚くパーソナルより通いやすい価格帯が特徴です。都立大学駅から徒歩30秒です。',
    access: '都立大学駅 徒歩30秒',
    address: '〒152-0032 東京都目黒区平町1丁目26−17 ソシアル都立大学駅前 301号室',
    userProfile: {
      ageRange: '20代〜40代が中心',
      genderRatio: '女性100%（女性専用）',
      purpose: ['ボディメイク', '姿勢改善', '柔軟性向上', 'ダイエット'],
    },
    basicInfo: {
      hours: '9:00〜21:15',
      closed: '不定休',
      facilities: ['女性専用トイレ', '着替えスペース', '全身鏡'],
    },

  },
]

const faqs = [
  {
    question: '都立大学エリアでピラティスの相場はどれくらい？',
    answer: '都立大学駅のスタジオでは、zen placeのマットグループが月4回10,450円〜、Pilates Meeのセミパーソナルが月4回19,800円、パーソナルが月4回39,600円です。隣の学芸大学駅まで広げると、ピラティスミラーが月額12,100円（30分・月6回まで）、STUDIO IVYのパーソナルが月4回28,000円です（各公式・2026年12月27日確認）。',
  },
  {
    question: '初心者でも大丈夫ですか？',
    answer: 'はい、どのスタジオも初心者歓迎です。特にzen placeは少人数制、STUDIO IVYはマンツーマン指導で初心者に丁寧に対応しています。',
  },
  {
    question: '体験レッスンは何を持っていけばいいですか？',
    answer: '動きやすい服装と飲み物があれば問題ありません。ウェアレンタルがあるスタジオもあります。',
  },
  {
    question: 'マットとマシン、どちらがおすすめ？',
    answer: '初心者はマットで基礎を身につけるのがおすすめです。慣れてきたらマシンでより効果的にトレーニングできます。',
  },
  {
    question: 'どのくらいで効果が出ますか？',
    answer: '週1〜2回のペースで、2ヶ月を過ぎた頃から効果を実感される方が多くなっています。',
  },
  {
    question: 'パーソナルとグループ、どちらがおすすめ？',
    answer: '短期間で効果を出したい方はパーソナル、楽しく続けたい方はグループがおすすめです。',
  },
]

export default function ToritsudaigakuPage() {
  return (
    <>
      <FAQSchema faqs={faqs} />
      <Navigation />
      <BreadcrumbSchema items={[
        { name: 'ホーム', url: 'https://biyori-pilates.com/' },
        { name: '地域別', url: 'https://biyori-pilates.com/area/' },
        { name: '都立大学', url: 'https://biyori-pilates.com/area/toritsudaigaku/' },
      ]} />

      <main className="pt-20 bg-white">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-warm-50 to-warm-100 py-12 md:py-16">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="text-warm-400 text-xs mb-2">更新日 @2027年01月01日</p>
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-warm-900 mb-4">
              ピラティス都立大学おすすめ5選<br className="hidden md:block" />
              人気スタジオの料金プランの比較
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
              <span className="text-warm-600">都立大学</span>
            </nav>
          </div>
        </section>

        <section className="py-8 bg-white" id="quick-table"><div className="max-w-5xl mx-auto px-6 lg:px-8"><h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-4 text-center">都立大学のピラティス早見表（料金・体験・場所）</h2><div className="bg-warm-50 border-l-4 border-warm-700 p-4 mb-5 text-sm text-warm-800 leading-relaxed space-y-2"><p className="font-bold">料金の答え（2026年12月27日に各公式ページで確認）</p><p>都立大学駅から歩けるスタジオでは、<strong>zen place pilates 都立大学のマットグループが月4回10,450円から</strong>（男女可）、Pilates Mee都立大学店のセミパーソナルが月4回19,800円（女性専用）です。体験は Pilates Mee が0円、zen place がマットグループ500円（2027年1月のキャンペーン価格）です。</p><p>ピラティスミラーと STUDIO IVY は、公式の店舗一覧に都立大学の店舗がなく、近隣の店舗は隣の学芸大学駅にあります。</p></div>
          <div className="overflow-x-auto"><table className="w-full min-w-[760px] text-sm border-collapse"><thead><tr className="bg-warm-800 text-white"><th className="px-4 py-3 text-left whitespace-nowrap">スタジオ</th><th className="px-4 py-3 text-left whitespace-nowrap">体験</th><th className="px-4 py-3 text-left whitespace-nowrap">月額・回数の料金</th><th className="px-4 py-3 text-left whitespace-nowrap">形式</th><th className="px-4 py-3 text-left whitespace-nowrap">場所・営業時間</th></tr></thead><tbody>
            <tr className="border-b border-warm-200"><td className="px-4 py-3 font-medium">zen place pilates 都立大学</td><td className="px-4 py-3">マット 500円／マシン 1,000円（2027年1月のキャンペーン価格）</td><td className="px-4 py-3">月4回 10,450円〜（税込）</td><td className="px-4 py-3">マット・マシンのグループ、プライベート・男女可</td><td className="px-4 py-3">都立大学駅北口 徒歩3分／平日 7:00〜20:00・土日祝 7:00〜16:00</td></tr>
            <tr className="border-b border-warm-200 bg-warm-50"><td className="px-4 py-3 font-medium">Pilates Mee都立大学店</td><td className="px-4 py-3">0円</td><td className="px-4 py-3">セミパーソナル 月2回 11,000円／月4回 19,800円、パーソナル 月2回 22,000円／月4回 39,600円（税込）</td><td className="px-4 py-3">マシン・最大3名のセミパーソナルとパーソナル・女性専用</td><td className="px-4 py-3">都立大学駅 徒歩30秒／9:00〜21:15</td></tr>
            <tr className="border-b border-warm-200"><td className="px-4 py-3 font-medium">ピラティスミラー 学芸大学（近隣）</td><td className="px-4 py-3">0円</td><td className="px-4 py-3">月額 12,100円（月6回まで・7回目以降は1回 1,100円・税込）</td><td className="px-4 py-3">30分・最大6名のマシン・18歳以上の女性専用</td><td className="px-4 py-3">学芸大学駅西口 徒歩4分／火曜休み</td></tr>
            <tr className="border-b border-warm-200 bg-warm-50"><td className="px-4 py-3 font-medium">STUDIO IVY 学芸大学店（近隣）</td><td className="px-4 py-3">4,500円</td><td className="px-4 py-3">月2回 15,000円／月4回 28,000円／月8回 52,000円</td><td className="px-4 py-3">マシンのパーソナル</td><td className="px-4 py-3">目黒区碑文谷6-1-22</td></tr>
          </tbody></table></div>
          <p className="text-xs text-warm-500 mt-3 leading-relaxed">PILATES STUDIO noa 都立大は公式サイトを確認できなかったため、この表には載せていません（下のカードの料金は以前の確認値です）。出典：<a href="https://www.zenplace.co.jp/studios/pilates-toritsudai" target="_blank" rel="noopener noreferrer" className="underline">zen place 都立大学</a>／<a href="https://m-pilates.com/shop/tokyo/toritsudaigaku/" target="_blank" rel="noopener noreferrer" className="underline">Pilates Mee都立大学店</a>／<a href="https://www.konami.com/sportsclub/pilatesmirror/gakugeidaigaku/" target="_blank" rel="noopener noreferrer" className="underline">ピラティスミラー 学芸大学</a>／<a href="https://www.pilates-ivy.jp/price" target="_blank" rel="noopener noreferrer" className="underline">STUDIO IVY 料金</a>（いずれも2026年12月27日確認）</p></div></section>
        <TableOfContents areaName="都立大学" studioNames={[...studios].sort((a,b)=>(((b as any).officialUrl||'').includes('felmat')?1:0)-(((a as any).officialUrl||'').includes('felmat')?1:0)).map((s) => s.name)} />

        {/* Introduction */}
        <section className="py-12 bg-white">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="text-warm-600 leading-relaxed mb-8">
              本ページでは、東急東横線「都立大学駅」周辺でおすすめのピラティススタジオ5選をまとめました。
            </p>
            <div className="bg-warm-50 border-l-4 border-warm-400 p-6 mb-8">
              <h2 className="text-lg font-bold text-warm-900 mb-4">このような方におすすめです</h2>
              <ul className="space-y-2 text-warm-700">
                <li className="flex items-start">
                  <span className="text-warm-400 mr-2">✓</span>
                  <span>都立大学でピラティススタジオを探している</span>
                </li>
                <li className="flex items-start">
                  <span className="text-warm-400 mr-2">✓</span>
                  <span>マシンピラティスを体験してみたい</span>
                </li>
                <li className="flex items-start">
                  <span className="text-warm-400 mr-2">✓</span>
                  <span>パーソナルとグループを比較したい</span>
                </li>
                <li className="flex items-start">
                  <span className="text-warm-400 mr-2">✓</span>
                  <span>料金プランを比較して自分に合うスタジオを見つけたい</span>
                </li>
              </ul>
            </div>
            <p className="text-warm-600 leading-relaxed">
              以下では、各スタジオの料金・体験レッスン・特徴をご紹介します。
            </p>
          </div>
        </section>

        <PriceComparisonTable studios={studios} areaName="都立大学" />

        {/* Studios List */}
        <section className="py-16 bg-warm-50" id="studios">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">
              都立大学のおすすめピラティススタジオ5選
            </h2>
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
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">
              都立大学のピラティス料金相場
            </h2>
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
                    <td className="px-4 py-3">10,450円〜11,000円</td>
                  </tr>
                  <tr className="border-b border-warm-200 bg-warm-50">
                    <td className="px-4 py-3 font-medium">パーソナルレッスン</td>
                    <td className="px-4 py-3">月4回 28,000円〜39,600円</td>
                  </tr>
                  <tr className="border-b border-warm-200">
                    <td className="px-4 py-3 font-medium">体験レッスン</td>
                    <td className="px-4 py-3">0円〜4,500円</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="text-warm-600 mt-4 text-sm leading-relaxed">
              都立大学は住宅地としての人気が高く、地元在住の方が徒歩や自転車で通えるスタジオが充実しています。繁華街ほど料金は高くなく、かつ都心へのアクセスも良いバランスの取れたエリアです。平日昼間のクラスは比較的空いている傾向があります。近隣の自由が丘エリアと比較検討する方も多いので、両エリアの体験レッスンを受けてみるのも賢い選び方です。
            </p>
          </div>
        </section>

        {/* Cautions Section */}
        <section className="py-16 bg-warm-50" id="cautions">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">
              都立大学でスタジオを選ぶ際の注意点
            </h2>
            <div className="space-y-6">
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">東急東横線「都立大学駅」からのアクセスを事前確認</h3>
                <p className="text-warm-600 leading-relaxed">
                  都立大学エリアのスタジオは都立大学駅周辺に集中していますが、出口や改札によって徒歩時間が変わります。初回訪問時は余裕を持って10分前に到着できるよう、事前にルートをご確認ください。都立大学駅は複数路線が乗り入れるため、利用路線によって最適な出口が異なります。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">住宅地ならではの予約の特徴を把握</h3>
                <p className="text-warm-600 leading-relaxed">
                  都立大学は住宅地のため、主婦・ママ層が多い平日午前中と、仕事帰りの平日夜が予約のピークタイムです。土日は意外と空いているスタジオも多いので、比較的空いている時間帯を把握しておくと通いやすくなります。子連れ可のクラスがあるスタジオもあるので、お子さまがいる方はご確認ください。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">料金プランの種類と契約条件をしっかり比較</h3>
                <p className="text-warm-600 leading-relaxed">
                  都立大学エリアのスタジオは月額制・回数券制・チケット制など料金プランが多様です。入会キャンペーンを利用する場合は最低契約期間（通常3〜6ヶ月）が設定されることが多いので、自分のライフスタイルに合った期間かどうかをご確認ください。レッスン前日〜当日のキャンセル規定もスタジオごとに異なるため、事前にご確認ください。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">近隣エリアのスタジオもあわせて比較する</h3>
                <p className="text-warm-600 leading-relaxed">
                  都立大学エリアだけでなく、近隣の<Link href="/area/jiyugaoka/" className="text-warm-700 underline hover:text-warm-900">自由が丘</Link>、<Link href="/area/gakugei-daigaku/" className="text-warm-700 underline hover:text-warm-900">学芸大学</Link>、<Link href="/area/futakotamagawa/" className="text-warm-700 underline hover:text-warm-900">二子玉川</Link>エリアにもピラティススタジオがあります。通勤経路や生活圏に合わせて複数エリアのスタジオを比較すると、より自分に合ったスタジオが見つかる可能性が高まります。エリアをまたいで通い放題が使えるチェーン店もご検討ください。
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Trial Lesson Guide */}
        <section className="py-16 bg-white" id="trial-guide">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">
              体験レッスン当日の持ち物・服装ガイド
            </h2>
            <div className="bg-warm-50 rounded-lg p-8 border border-warm-200">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-lg font-bold text-warm-900 mb-4">必須の持ち物</h3>
                  <ul className="space-y-3 text-warm-600">
                    <li className="flex items-start"><span className="text-warm-400 mr-2 mt-0.5">&#9679;</span><span><strong>動きやすいウェア</strong>：Tシャツ＋レギンスが定番です。ジーンズやスカートは適していません。</span></li>
                    <li className="flex items-start"><span className="text-warm-400 mr-2 mt-0.5">&#9679;</span><span><strong>飲み物（水500ml程度）</strong>：レッスン中の水分補給に必要です。自動販売機がないスタジオもあるため、持参をおすすめします。</span></li>
                    <li className="flex items-start"><span className="text-warm-400 mr-2 mt-0.5">&#9679;</span><span><strong>フェイスタオル</strong>：汗拭き用です。マシンに敷くタオルは、スタジオで用意されている場合が一般的です。</span></li>
                    <li className="flex items-start"><span className="text-warm-400 mr-2 mt-0.5">&#9679;</span><span><strong>靴下（滑り止め付き推奨）</strong>：マシンピラティスでは、靴下の着用が必須のスタジオが多数あります。グリップソックスが適しています。</span></li>
                  </ul>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-warm-900 mb-4">服装のポイント</h3>
                  <ul className="space-y-3 text-warm-600">
                    <li className="flex items-start"><span className="text-warm-400 mr-2 mt-0.5">&#9679;</span><span><strong>伸縮性のある素材</strong>をお選びください。ピラティスは脚を大きく動かすエクササイズが多いため、伸縮性のある素材が適しています。</span></li>
                    <li className="flex items-start"><span className="text-warm-400 mr-2 mt-0.5">&#9679;</span><span><strong>体のラインが見える服</strong>の方が、インストラクターがフォームを確認しやすく、効果的な指導を受けられます。</span></li>
                    <li className="flex items-start"><span className="text-warm-400 mr-2 mt-0.5">&#9679;</span><span><strong>ウェアレンタル</strong>があるスタジオもあります。手ぶらで体験可能な場合もあるので事前にご確認ください。</span></li>
                    <li className="flex items-start"><span className="text-warm-400 mr-2 mt-0.5">&#9679;</span><span><strong>アクセサリー類は外して</strong>おくことをおすすめします。マシンに引っかかる恐れがあるため、ピアス・ネックレス・腕時計はロッカーに預けるのが安全です。</span></li>
                  </ul>
                </div>
              </div>
              <div className="mt-6 p-4 bg-white rounded border border-warm-200">
                <p className="text-sm text-warm-600">
                  <strong>都立大学エリアの豆知識：</strong>都立大学は地元の方が徒歩や自転車で通うケースが多いエリアです。自転車の方はスタジオ近くの駐輪スペースの有無をご確認ください。近場なら荷物も最小限で済むので、気軽に続けやすいのが都立大学の良さです。
                </p>
              </div>
            </div>
          </div>
        </section>


        {/* Search by Preference */}
        <section className="py-16 bg-white" id="kodawari">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">
              目的別おすすめスタジオ
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="border border-warm-200 rounded-lg p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-warm-900 mb-4">料金重視</h3>
                <p className="text-warm-600 text-sm mb-4">
                  リーズナブルに通いたい方におすすめです。
                </p>
                <ul className="space-y-2 text-sm">
                  <li className="text-warm-700">• zen place（マット月4回 10,450円〜）</li>
                  <li className="text-warm-700">• ピラティスミラー 学芸大学（月6回まで 12,100円）</li>
                  <li className="text-warm-700">• noa（月4回 11,000円）</li>
                </ul>
              </div>
              <div className="border border-warm-200 rounded-lg p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-warm-900 mb-4">パーソナル重視</h3>
                <p className="text-warm-600 text-sm mb-4">
                  マンツーマン指導で効果的に通えます。
                </p>
                <ul className="space-y-2 text-sm">
                  <li className="text-warm-700">• STUDIO IVY 学芸大学店（月4回 28,000円）</li>
                  <li className="text-warm-700">• ピラティスミラー（プライベート30分 4,400円）</li>
                  <li className="text-warm-700">• zen place（プライベート 9,900円〜）</li>
                </ul>
              </div>
              <div className="border border-warm-200 rounded-lg p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-warm-900 mb-4">マシンピラティス</h3>
                <p className="text-warm-600 text-sm mb-4">
                  本格マシンで効果的に鍛えます。
                </p>
                <ul className="space-y-2 text-sm">
                  <li className="text-warm-700">• noa（マシン専門）</li>
                  <li className="text-warm-700">• ピラティスミラー（コナミ運営）</li>
                  <li className="text-warm-700">• zen place（リフォーマーグループ）</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Frequency Guide */}
        <section className="py-16 bg-warm-50" id="frequency">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">
              おすすめの期間・頻度
            </h2>
            <div className="bg-white rounded-lg p-8 border border-warm-200">
              <h3 className="text-xl font-bold text-warm-900 mb-4">初心者の方</h3>
              <p className="text-warm-600 leading-relaxed mb-6">
                週1〜2回から始めることをおすすめします。最低2〜3ヶ月で効果を実感できます。
              </p>
              <h3 className="text-xl font-bold text-warm-900 mb-4">ボディメイク目的の方</h3>
              <p className="text-warm-600 leading-relaxed mb-6">
                週2〜3回が目安です。3〜6ヶ月で目に見える変化が期待できます。
              </p>
              <h3 className="text-xl font-bold text-warm-900 mb-4">健康管理目的の方</h3>
              <p className="text-warm-600 leading-relaxed">
                週1回のペースで無理なく継続することをおすすめします。
              </p>
            </div>
          </div>
        </section>

        {/* Price Guide */}
        <section className="py-16 bg-white" id="price-guide">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">
              予算別の料金相場
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="border-2 border-warm-300 rounded-lg p-6 text-center">
                <h3 className="text-lg font-bold text-warm-900 mb-2">予算 〜11,000円/月</h3>
                <p className="text-3xl font-bold text-warm-800 mb-4">マット</p>
                <p className="text-sm text-warm-600 mb-4">
                  マットピラティスでリーズナブルに通えます。
                </p>
                <ul className="text-sm text-warm-700 space-y-1">
                  <li>• zen place（マット月4回 10,450円〜）</li>
                </ul>
              </div>
              <div className="border-2 border-warm-500 rounded-lg p-6 text-center bg-warm-50">
                <div className="inline-block bg-warm-800 text-white text-xs px-3 py-1 rounded-full mb-2">人気</div>
                <h3 className="text-lg font-bold text-warm-900 mb-2">予算 11,000〜16,000円/月</h3>
                <p className="text-3xl font-bold text-warm-800 mb-4">マシン</p>
                <p className="text-sm text-warm-600 mb-4">
                  マシン完備で効果的にトレーニングです。
                </p>
                <ul className="text-sm text-warm-700 space-y-1">
                  <li>• noa（月4回 11,000円）</li>
                  <li>• ピラティスミラー 学芸大学（月6回まで 12,100円）</li>
                  <li>• zen place リフォーマー（15,400円〜）</li>
                </ul>
              </div>
              <div className="border-2 border-warm-300 rounded-lg p-6 text-center">
                <h3 className="text-lg font-bold text-warm-900 mb-2">パーソナル</h3>
                <p className="text-3xl font-bold text-warm-800 mb-4">効果が期待できる</p>
                <p className="text-sm text-warm-600 mb-4">
                  マンツーマンで最大効果です。
                </p>
                <ul className="text-sm text-warm-700 space-y-1">
                  <li>• ピラティスミラー（30分 4,400円）</li>
                  <li>• STUDIO IVY 学芸大学店（月4回 28,000円）</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* How to Choose */}
        <section className="py-16 bg-warm-50" id="how-to-choose">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">
              失敗しないスタジオの選び方
            </h2>
            <div className="space-y-8">
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <div className="flex items-center mb-4">
                  <span className="bg-warm-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">1</span>
                  <h3 className="text-xl font-bold text-warm-900">目的を明確にする</h3>
                </div>
                <p className="text-warm-600 leading-relaxed">
                  ダイエット、姿勢改善、体幹強化など目的に応じてスタジオをお選びください。パーソナルは短期集中、グループは楽しく継続に向いています。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <div className="flex items-center mb-4">
                  <span className="bg-warm-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">2</span>
                  <h3 className="text-xl font-bold text-warm-900">予算を決める</h3>
                </div>
                <p className="text-warm-600 leading-relaxed">
                  都立大学エリアはマット月4回10,450円〜、マシンのセミパーソナル月4回19,800円、パーソナル月4回39,600円（いずれもPilates Mee）です。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <div className="flex items-center mb-4">
                  <span className="bg-warm-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">3</span>
                  <h3 className="text-xl font-bold text-warm-900">体験レッスンに行く</h3>
                </div>
                <p className="text-warm-600 leading-relaxed">
                  体験はPilates Meeが0円、zen placeのマットグループが500円（2027年1月のキャンペーン価格）です。まずは気軽に体験して、雰囲気やインストラクターとの相性をご確認ください。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <div className="flex items-center mb-4">
                  <span className="bg-warm-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">4</span>
                  <h3 className="text-xl font-bold text-warm-900">通いやすさを確認する</h3>
                </div>
                <p className="text-warm-600 leading-relaxed">
                  都立大学は東急東横線沿線で、自由が丘や中目黒にも近い閑静な住宅街です。駅からの距離やレッスン時間を確認して、無理なく通えるスタジオをお選びください。
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-16 bg-white" id="faq">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">
              よくある質問
            </h2>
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
        <section className="py-16 bg-warm-50" id="summary">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-6 text-center">
              まとめ
            </h2>
            <p className="text-warm-600 leading-relaxed mb-6">
              今回は都立大学のおすすめピラティススタジオ5選をご紹介しました。
            </p>
            <p className="text-warm-600 leading-relaxed mb-6">
              都立大学は東急東横線沿線の閑静な住宅街で、自由が丘や中目黒にも近いエリアです。zen placeのマット月4回10,450円〜から、noaのマシン専門、STUDIO IVYのパーソナル、コナミ運営のピラティスミラーまで、目的や予算に合わせて選べるスタジオが揃っています。
            </p>
            <p className="text-warm-600 leading-relaxed mb-6">
              ぜひ体験レッスンに足を運んで、自分に合うスタジオを見つけてください。
            </p>
            <p className="text-warm-700 font-medium text-center">
              本ページが、スタジオ選びの参考になれば幸いです。
            </p>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 bg-warm-800 text-white" id="contact">
          <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
            <h2 className="text-2xl md:text-3xl font-bold mb-4">
              体験レッスンのご予約
            </h2>
            <p className="text-warm-200 mb-8 leading-relaxed">
              初回限定の体験レッスン1,000円〜です。<br />
              まずは体験レッスンへの参加をおすすめします。
            </p>
            <Link
              href="/#studios"
              className="inline-block bg-white text-warm-800 px-10 py-4 text-sm font-bold uppercase tracking-wider hover:bg-warm-100 transition-all rounded"
            >
              おすすめスタジオ一覧に戻る
            </Link>
          </div>
        </section>
      </main>

      {/* AIスタジオ相談（遅延ロード・エリア自動セット） */}
      <ConsultantSection areaKey="toritsudaigaku" areaName="都立大学" />

      <RelatedAreas currentSlug="toritsudaigaku" />
      <SiteFooter />
      <Script src="https://unpkg.com/lucide@latest" strategy="lazyOnload" />
    </>
  )
}

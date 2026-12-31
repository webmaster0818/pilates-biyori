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
  alternates: { canonical: 'https://biyori-pilates.com/area/kyoto/' },
  title: '京都のピラティス｜初心者可・無料体験で選ぶ料金比較',
  description: '京都エリアでおすすめのピラティススタジオを料金・無料体験・マシン対応で比較しています。初心者向けの選び方、駅近スタジオ、体験レッスンの有無までわかります。',
  keywords: 'ピラティス,京都,四条,烏丸,河原町,スタジオ,おすすめ,マシンピラティス,体験レッスン,料金,比較',
}

const studios = [
  {
    name: 'zen place pilates 京都スタジオ',
    officialUrl: 'https://t.felmat.net/fmcl?ak=T98993.1.K142573W.U1357808',
    image: '/images/studios/zen-place-pilates.webp',
    price: '月4回 10,450円〜',
    trial: 'マットグループ初回体験 500円（2027年1月の体験キャンペーン・通常最大3,300円）／マシングループ初回体験 1,000円（通常5,000円）／2026-12-29公式確認',
    features: ['全国150店舗他店利用', 'マット&マシン対応', '男性利用可', '四条駅・烏丸駅 徒歩1分'],
    description: '全国150店舗を展開する大手ピラティススタジオです。四条駅12番出口・烏丸駅から徒歩1分です。マットとマシン両方のレッスンに対応しています。男性も利用可能で全店舗他店利用可能です。',
    access: '阪急京都線「烏丸駅」・地下鉄烏丸線「四条駅」12番出口 徒歩1分',
    address: '京都府京都市下京区四条通富小路西入立売東町14 イシズミ本社ビル 9階',
    popularPlan: {
      name: 'マットグループ月4回',
      description: 'マットグループレッスン（マットピラティス・ヨガ）を月4回受講できます。マシンのリフォーマーグループは別プラン（月4回 15,400円・グレード共通・開催の有無はスタジオにより異なります）です。',
      price: '月4回 10,450円（税込）',
    },
    options: ['マットグループ 月6回 14,520円／通い放題 16,940円', 'リフォーマーグループ 月4回 15,400円／月8回 25,300円（別に設備運営管理費）', 'プライベート 月4回 38,280円', '入会金 33,000円'],
    userProfile: {
      ageRange: '20代〜60代が中心',
      purpose: ['姿勢改善', '体幹強化', 'ボディメイク', '健康維持'],
    },
    basicInfo: {
      hours: '平日 7:00〜22:00 / 土日祝 7:10〜18:00',
      closed: '不定休',
      facilities: ['リフォーマー', 'マット', '更衣室', 'ロッカー'],
    },
  },
  {
    name: 'ピラティスK 京都四条烏丸店',
    officialUrl: 'https://t.afi-b.com/visit.php?a=O11543l-G384824n&p=E9887623',
    image: '/images/studios/pilates-k.webp',
    price: '月4回 13,420円',
    trial: '体験レッスン 0円',
    features: ['女性専用', 'マシン専門', '音楽レッスン', '体験0円'],
    description: '女性専用のマシンピラティス専門スタジオです。音楽に合わせた独自のレッスンスタイルで楽しく続けられます。5パート別のボディメイクプログラムで部位集中ケアです。体験レッスン0円です。',
    access: '阪急京都線「烏丸駅」東改札口 徒歩1分（地下道18番出口直結） / 地下鉄烏丸線「四条駅」1番出口 徒歩4分',
    address: '京都府京都市下京区立売西町66 京都証券ビル6F',
    popularPlan: {
      name: 'マンスリー4メンバー',
      description: '月4回のマシンピラティスレッスンです。5パート別ボディメイクで部位集中ケアです。',
      price: '月4回 13,420円（税込）',
    },
    options: ['マンスリー8メンバー（月8回 16,170円）', 'マンスリープレミアムメンバー（毎日2レッスン 18,920円）', '施設維持費 月825円', '初期費用 13,530円（入会時・キャンペーンあり）'],
    userProfile: {
      ageRange: '20代〜40代が中心',
      genderRatio: '女性100%（女性専用）',
      purpose: ['ボディメイク', 'ダイエット', '姿勢改善', 'ヒップアップ'],
    },
    basicInfo: {
      hours: '火・水・金 10:00-15:00／17:00-22:00 / 木 17:30-22:00 / 土・祝 10:00-19:00 / 日 10:00-17:30',
      closed: '月曜日',
      facilities: ['リフォーマーマシン', '更衣室', 'ロッカー', 'パウダールーム'],
    },
  },
  {
    name: 'Rintosull 京都四条烏丸店',
    officialUrl: 'https://af.moshimo.com/af/c/click?a_id=5718892&p_id=5919&pc_id=16494&pl_id=75683',
    image: '/images/studios/rintosull.webp',
    price: '月4回 8,800円',
    trial: '無料体験会 0円',
    features: ['LAVA系列', '女性専用', '初心者87%以上', '月4回8,800円〜'],
    description: 'ホットヨガLAVA系列の女性専用マシンピラティススタジオです。月4回8,800円のリーズナブルな料金設定です。初心者が87%以上で安心です。無料体験でパーソナル姿勢診断付きです。',
    access: '阪急京都線「烏丸駅」15番出口 徒歩2分 / 地下鉄烏丸線「四条駅」1番出口 徒歩5分',
    address: '京都府京都市下京区四条通堺町西入立売中之町94 四条KSビル2F',
    popularPlan: {
      name: 'マシンピラティス月4回プラン',
      description: 'リフォーマーを使った本格マシンピラティスです。1回あたり2,200円と割安です。',
      price: '月4回 8,800円（税込）',
    },
    options: ['ライト・フルタイム（2店舗通い放題 13,800円）', 'プレミアム フリー・フルタイム（全店通い放題 16,800円）', '運営管理費 月680円', '入会時の施設使用料 2,500円'],
    userProfile: {
      ageRange: '20代〜40代が中心',
      genderRatio: '女性100%（女性専用）',
      purpose: ['ボディメイク', 'ダイエット', 'ヨガ&ピラティス両方', '健康維持'],
    },
    basicInfo: {
      hours: '月〜金 8:50〜22:20 / 土・祝 7:20〜19:35',
      closed: '毎週日曜・第4木曜',
      facilities: ['リフォーマーマシン', '更衣室', 'ロッカー', 'シャワー'],
    },
  },
  {
    name: 'アーバンクラシックピラティス 四条河原町店',
    officialUrl: 'https://t.felmat.net/fmcl?ak=Z11337L.1.X156352B.U1357808',
    image: '/images/studios/urban-classic-pilates.webp',
    price: '月4回 8,580円／月8回 10,780円／通い放題 12,980円（税込）',
    trial: '無料体験あり',
    features: ['サーキット形式', '30分完結', '予約不要', '河原町駅徒歩3分'],
    description: '阪急京都河原町駅から徒歩3分です。サーキット形式で30分完結の効率的なマシンピラティススタジオです。予約不要でいつでも通える手軽さが魅力です。月4回8,580円（税込）からです。',
    access: '阪急京都線「京都河原町駅」徒歩3分',
    address: '京都府京都市中京区河原町通蛸薬師下る塩屋町321 ドン・キホーテ 四条河原町店',
    popularPlan: {
      name: 'マンスリー４',
      description: 'サーキット形式のマシンピラティスです。30分完結で予約不要です。',
      price: '月4回 8,580円（税込）',
    },
    options: ['マンスリー８（月8回）10,780円', 'レギュラー（通い放題）12,980円', '入会時の施設利用料 2,200円', '運営管理費 月480円（4か月目から）'],
    userProfile: {
      ageRange: '20代〜50代が中心',
      purpose: ['時短トレーニング', 'ダイエット', '運動不足解消', '体幹強化'],
    },
    basicInfo: {
      hours: '平日 10:00〜21:30（13:00〜14:00は利用不可） / 土祝 10:00〜19:30',
      closed: '日曜日',
      facilities: ['リフォーマーマシン', 'サーキット用マシン', '更衣室', 'ロッカー'],
    },
  },
  {
    name: 'Pilates MUSE 京都四条大宮',
    image: '/images/studios/pilates-muse.webp',
    price: '月額 10,000円（24時間セルフ利用）／パーソナル月4回付き 46,000円（税込）',
    trial: '初回体験 3,000円（50分・少人数グループ）',
    features: ['女性専用', '有資格トレーナー', '24時間使い放題', '結果重視'],
    description: '女性専用・完全予約制のマシンピラティススタジオです。通常のレッスンは有資格トレーナーによる70分のマンツーマンで、月額会員はマシンを24時間セルフ利用できます。最低利用期間はありません。',
    access: '阪急「大宮駅」・嵐電「四条大宮駅」徒歩約1分',
    address: '京都府京都市下京区四条大宮町27-4 KODOビル4F',
    popularPlan: {
      name: 'ライト（パーソナル月1回＋24時間セルフ利用）',
      description: '70分のマンツーマンレッスン月1回と、24時間のセルフ利用を組み合わせたプランです。',
      price: '月額 19,900円（税込）',
    },
    options: ['スタンダード（パーソナル月3回）37,000円', 'ベーシック（パーソナル月4回）46,000円／プレミアム（月6回）61,000円', 'パーソナル都度 12,100円（会員 9,900円）', '入会時の事務手数料 11,000円'],
    userProfile: {
      ageRange: '20代〜40代が中心',
      genderRatio: '女性100%（女性専用）',
      purpose: ['ボディメイク', '姿勢改善', 'ダイエット', '体質改善'],
    },
    basicInfo: {
      hours: 'セルフ利用 24時間（会員） / パーソナル・体験 9:00〜12:00・13:00〜20:00',
      closed: '不定休',
      facilities: ['リフォーマーマシン', 'ピラティスマシン各種', '更衣室', 'ロッカー'],
    },
  },
  {
    name: 'ピラティスアヴニール 京都山科店',
    officialUrl: 'https://pilates.avenir-training.com/yamashina/',
    image: '/images/studios/pilates-avenir-yamashina.webp',
    price: 'マンツーマン（30分）月2回 9,900円〜・月4回 19,360円〜／1回 5,170円〜（税込・担当トレーナーのランクにより異なります）',
    trial: '初回体験 90分 2,980円（税込）',
    features: ['完全個室マンツーマン', 'マシンピラティス', '京阪四宮駅 徒歩2分', '駐車場・駐輪場あり', '7:00〜23:00 年中無休'],
    description: '京阪京津線の四宮駅から徒歩2分、山科区四ノ宮の四ノ宮コート2階にある、完全個室・マンツーマンのマシンピラティススタジオです。リフォーマー・チェア・バレルを使い、目的や体力に合わせてレッスンを組み立てます。営業時間は7:00〜23:00（年中無休）。妊娠中・産後の方のマタニティピラティスにも対応し、お子さま連れでも通えます（保育はありません）。初回体験は90分2,980円、マンツーマン30分の月4回は19,360円〜です。料金は担当トレーナーのランクにより異なります（公式の店舗ページ・税込・2026年10月22日確認）。',
    access: '京阪京津線「四宮駅」徒歩2分／JR・京阪「山科駅」徒歩9分',
    address: '〒607-8041 京都府京都市山科区四ノ宮垣ノ内町32 四ノ宮コート2階 702号室',
    popularPlan: {
      name: 'マンツーマン（30分）月4回',
      description: '完全個室でトレーナーとマンツーマンのマシンピラティスを月4回受けられるプランです。',
      price: '月額19,360円〜（税込）',
    },
    options: [
      'マンツーマン（60分）月2回 18,040円〜・月4回 35,200円〜',
      'ペア・セミパーソナル（3人）のプランもあります',
      '回数券 30分1回 5,170円〜・60分1回 9,350円〜',
      '入会金 8,800円（体験当日に32回券を購入すると無料）',
    ],
    basicInfo: {
      hours: '7:00〜23:00',
      closed: '年中無休',
      facilities: ['リフォーマー', 'チェア', 'バレル', '更衣室', 'ウォーターサーバー', '駐車場', '駐輪場'],
    },
  },
  {
    name: 'ピラティスアヴニール 京都西大路店',
    officialUrl: 'https://pilates.avenir-training.com/stores-2-4/kyoto-nishioji/',
    image: '/images/studios/pilates-avenir-kyoto-nishioji.webp',
    price: 'マンツーマン（30分）月2回 9,900円〜・月4回 19,360円〜／1回 5,170円〜（税込・担当トレーナーのランクにより異なります）',
    trial: '初回体験 90分 2,980円（税込）',
    features: ['完全個室マンツーマン', 'マシンピラティス', 'JR西大路駅 徒歩2分', '2026年10月1日オープン', '7:00〜23:00 年中無休'],
    description: 'JR京都線の西大路駅から徒歩2分、下京区七条御所ノ内南町の八条ビル3階にある、完全個室・マンツーマンのマシンピラティススタジオです。リフォーマー・チェア・バレルを使い、目的や体力に合わせてレッスンを組み立てます。2026年10月1日にオープンした店舗です。営業時間は7:00〜23:00（年中無休）。妊娠中・産後の方のマタニティピラティスにも対応し、お子さま連れでも通えます（保育はありません）。初回体験は90分2,980円、マンツーマン30分の月4回は19,360円〜です。料金は担当トレーナーのランクにより異なります（公式の店舗ページ・税込・2026年10月22日確認）。',
    access: 'JR京都線「西大路駅」徒歩2分',
    address: '〒600-8864 京都府京都市下京区七条御所ノ内南町89-1 八条ビル3階301号室',
    popularPlan: {
      name: 'マンツーマン（30分）月4回',
      description: '完全個室でトレーナーとマンツーマンのマシンピラティスを月4回受けられるプランです。',
      price: '月額19,360円〜（税込）',
    },
    options: [
      'マンツーマン（60分）月2回 18,040円〜・月4回 35,200円〜',
      'ペア・セミパーソナル（3人）のプランもあります',
      '回数券 30分1回 5,170円〜・60分1回 9,350円〜',
      '入会金 8,800円（体験当日に32回券を購入すると無料）',
    ],
    basicInfo: {
      hours: '7:00〜23:00',
      closed: '年中無休',
      facilities: ['リフォーマー', 'チェア', 'バレル', '更衣室', 'ウォーターサーバー'],
    },
  },

]

const faqs = [
  {
    question: 'ピラティス初心者でも大丈夫ですか？',
    answer: '問題ありません。京都エリアのスタジオはほとんどが初心者歓迎です。Rintosullは初心者87%以上、zen place pilatesはレベル別クラスがあります。',
  },
  {
    question: 'マットピラティスとマシンピラティスの違いは？',
    answer: 'マットは自重エクササイズ、マシンはリフォーマー等の専用マシンを使用しています。マシンは負荷調整しやすく初心者におすすめです。',
  },
  {
    question: '京都のピラティスの料金相場は？',
    answer: '掲載店のグループ月4回は、アーバンクラシックが8,580円、Rintosullが8,800円、zen placeのマットが10,450円、ピラティスKが13,420円です（税込）。管理費などが別にかかる店があります。個室マンツーマンのピラティスアヴニール（京都山科店・京都西大路店）は30分の月4回が19,360円〜、Pilates MUSEはパーソナル月4回と24時間セルフ利用で46,000円です（2026年12月27日 各公式で確認）。',
  },
  {
    question: 'どのくらいの頻度で通えばいいですか？',
    answer: '初心者は週1〜2回がおすすめです。慣れてきたら週2〜3回が目安です。大切なのは継続することです。',
  },
  {
    question: 'ピラティスで痩せますか？',
    answer: 'インナーマッスルを鍛えることで基礎代謝が上がり、太りにくい体質づくりにつながります。ピラティスKは5パート別ボディメイクでダイエットに効果的です。',
  },
  {
    question: '体験レッスンは何を持っていけばいいですか？',
    answer: '動きやすい服装と飲み物があれば問題ありません。ピラティスKは体験0円、Rintosullとアーバンクラシックも無料体験があります。zen placeはマットグループ体験500円（2027年1月のキャンペーン価格）です。',
  },
  {
    question: '男性でも通えるスタジオはありますか？',
    answer: 'zen place pilates京都スタジオとアーバンクラシックピラティスは男性も通えます。ピラティスK・Rintosull・Pilates MUSEは女性専用です。',
  },
  {
    question: '一番安いスタジオは？',
    answer: '月4回で比べると、アーバンクラシック四条河原町店の8,580円が最安です。次がRintosullの8,800円、zen placeのマットグループ10,450円です。月会費のほかに、アーバンクラシックは4か月目から月480円、Rintosullは月680円がかかります。',
  },
  {
    question: '予約なしで通えるスタジオは？',
    answer: 'アーバンクラシックピラティス四条河原町店は予約不要のサーキット形式です。Pilates MUSEはセルフ利用が24時間可能です。',
  },
  {
    question: 'ピラティスはどのくらいで効果が出ますか？',
    answer: '2ヶ月を過ぎた頃から効果を実感される方が多くなっています。最低2ヶ月は継続することをおすすめします。',
  },
]

export default function KyotoPage() {
  return (
    <>
      <FAQSchema faqs={faqs} />
      <Navigation />
      <BreadcrumbSchema items={[
        { name: 'ホーム', url: 'https://biyori-pilates.com/' },
        { name: '地域別', url: 'https://biyori-pilates.com/area/' },
        { name: '京都', url: 'https://biyori-pilates.com/area/kyoto/' },
      ]} />

      <main className="pt-20 bg-white">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-warm-50 to-warm-100 py-12 md:py-16">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="text-warm-400 text-xs mb-2">更新日 @2027年01月01日</p>
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-warm-900 mb-4">
              ピラティス京都おすすめ7選<br className="hidden md:block" />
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
              <span className="text-warm-600">京都</span>
            </nav>
          </div>
        </section>

        <section className="py-8 bg-white" id="quick-table"><div className="max-w-5xl mx-auto px-6 lg:px-8"><h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-4 text-center">京都のピラティス早見表（料金・体験・場所）</h2><div className="bg-warm-50 border-l-4 border-warm-700 p-4 mb-5 text-sm text-warm-800 leading-relaxed space-y-2"><p className="font-bold">料金の答え（2026年12月27日に各公式ページで確認）</p><p>四条エリアのグループレッスン月4回は、<strong>アーバンクラシック 四条河原町店の8,580円が最安</strong>です。Rintosull 京都四条烏丸店が8,800円、zen place のマットが10,450円、ピラティスK が13,420円です（税込）。</p><p>体験が0円なのは、アーバンクラシック・Rintosull・ピラティスK です。マンツーマンはピラティスアヴニールの30分 月4回 19,360円から、24時間のセルフ利用は Pilates MUSE の月10,000円です。</p></div>
          <div className="overflow-x-auto"><table className="w-full min-w-[760px] text-sm border-collapse"><thead><tr className="bg-warm-800 text-white"><th className="px-4 py-3 text-left whitespace-nowrap">スタジオ</th><th className="px-4 py-3 text-left whitespace-nowrap">体験</th><th className="px-4 py-3 text-left whitespace-nowrap">月額・回数の料金</th><th className="px-4 py-3 text-left whitespace-nowrap">形式</th><th className="px-4 py-3 text-left whitespace-nowrap">場所・営業時間</th></tr></thead><tbody>
            <tr className="border-b border-warm-200"><td className="px-4 py-3 font-medium">アーバンクラシック 四条河原町店</td><td className="px-4 py-3">無料</td><td className="px-4 py-3">月4回 8,580円／月8回 10,780円／通い放題 12,980円（税込）。4か月目から運営管理費 月480円</td><td className="px-4 py-3">30分のマシン・予約不要・男女可</td><td className="px-4 py-3">京都河原町駅 徒歩3分／平日 10:00〜21:30・土祝 10:00〜19:30・日曜休</td></tr>
            <tr className="border-b border-warm-200 bg-warm-50"><td className="px-4 py-3 font-medium">Rintosull 京都四条烏丸店</td><td className="px-4 py-3">0円</td><td className="px-4 py-3">月4回 8,800円／2店舗通い放題 13,800円／全店通い放題 16,800円（税込）。別に運営管理費 月680円</td><td className="px-4 py-3">マシンのグループ・女性専用</td><td className="px-4 py-3">烏丸駅15番出口 徒歩2分／月〜金 8:50〜22:20・土祝 7:20〜19:35・日曜と第4木曜休</td></tr>
            <tr className="border-b border-warm-200"><td className="px-4 py-3 font-medium">zen place pilates 京都</td><td className="px-4 py-3">マット 500円／マシン 1,000円（2027年1月のキャンペーン価格）</td><td className="px-4 py-3">マット 月4回 10,450円／通い放題 16,940円、マシン 月4回 15,400円（税込）</td><td className="px-4 py-3">マット・マシンのグループ、プライベート・男女可</td><td className="px-4 py-3">四条駅12番出口・烏丸駅 徒歩1分／平日 7:00〜22:00・土日祝 7:10〜18:00</td></tr>
            <tr className="border-b border-warm-200 bg-warm-50"><td className="px-4 py-3 font-medium">ピラティスK 京都四条烏丸店</td><td className="px-4 py-3">0円</td><td className="px-4 py-3">月4回 13,420円／月8回 16,170円（税込）。別に施設維持費 月825円</td><td className="px-4 py-3">マシンのグループ・女性専用</td><td className="px-4 py-3">烏丸駅 徒歩1分（18番出口直結）／火水金 10:00〜15:00・17:00〜22:00、木 17:30〜22:00・月曜休</td></tr>
            <tr className="border-b border-warm-200"><td className="px-4 py-3 font-medium">Pilates MUSE 京都四条大宮</td><td className="px-4 py-3">3,000円（50分）</td><td className="px-4 py-3">セルフ利用 月10,000円／パーソナル月1回付き 19,900円／月4回付き 46,000円（税込）</td><td className="px-4 py-3">70分のマンツーマン＋24時間セルフ・女性専用</td><td className="px-4 py-3">大宮駅・四条大宮駅 徒歩約1分／パーソナル 9:00〜12:00・13:00〜20:00</td></tr>
            <tr className="border-b border-warm-200 bg-warm-50"><td className="px-4 py-3 font-medium">ピラティスアヴニール 京都山科店</td><td className="px-4 py-3">90分 2,980円</td><td className="px-4 py-3">30分 月2回 9,900円／月4回 19,360円、60分 月4回 35,200円（税込・Advanceトレーナーの場合）</td><td className="px-4 py-3">個室のマンツーマン・男女可</td><td className="px-4 py-3">四宮駅 徒歩2分・山科駅 徒歩9分／7:00〜23:00・年中無休</td></tr>
            <tr className="border-b border-warm-200"><td className="px-4 py-3 font-medium">ピラティスアヴニール 京都西大路店</td><td className="px-4 py-3">90分 2,980円</td><td className="px-4 py-3">30分 月2回 9,900円／月4回 19,360円、60分 月4回 35,200円（税込・Advanceトレーナーの場合）</td><td className="px-4 py-3">個室のマンツーマン</td><td className="px-4 py-3">JR西大路駅 徒歩2分／7:00〜23:00・年中無休</td></tr>
          </tbody></table></div>
          <p className="text-xs text-warm-500 mt-3 leading-relaxed">入会金や初期費用は別にかかる店があります。出典：<a href="https://urbanclassic.jp/pilates-studio/shijokawaramachi/" target="_blank" rel="noopener noreferrer" className="underline">アーバンクラシック 四条河原町店</a>／<a href="https://rintosull.jp/shop/kyoto/kyotoshijo/" target="_blank" rel="noopener noreferrer" className="underline">Rintosull 京都四条烏丸店</a>／<a href="https://www.zenplace.co.jp/studios/pilates-kyoto" target="_blank" rel="noopener noreferrer" className="underline">zen place 京都</a>／<a href="https://www.zenplace.co.jp/price" target="_blank" rel="noopener noreferrer" className="underline">zen place 料金</a>／<a href="https://pilates-k.jp/studio/kyoto/kyoto-shijo-karasuma" target="_blank" rel="noopener noreferrer" className="underline">ピラティスK 京都四条烏丸店</a>／<a href="https://pilates-muse-kyoto.com/studio-info/" target="_blank" rel="noopener noreferrer" className="underline">Pilates MUSE 基本情報</a>／<a href="https://pilates.avenir-training.com/yamashina/" target="_blank" rel="noopener noreferrer" className="underline">アヴニール 京都山科店</a>／<a href="https://pilates.avenir-training.com/stores-2-4/kyoto-nishioji/" target="_blank" rel="noopener noreferrer" className="underline">アヴニール 京都西大路店</a></p>
        </div></section>
        <TableOfContents areaName="京都" studioNames={[...studios].sort((a,b)=>(((b as any).officialUrl||'').includes('felmat')?1:0)-(((a as any).officialUrl||'').includes('felmat')?1:0)).map((s) => s.name)} />

        {/* Introduction */}
        <section className="py-12 bg-white">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="text-warm-600 leading-relaxed mb-8">
              本ページでは、京都エリアでおすすめのピラティススタジオ7選をまとめました。
            </p>
            <div className="bg-warm-50 border-l-4 border-warm-400 p-6 mb-8">
              <h2 className="text-lg font-bold text-warm-900 mb-4">このような方におすすめです</h2>
              <ul className="space-y-2 text-warm-700">
                <li className="flex items-start">
                  <span className="text-warm-400 mr-2">✓</span>
                  <span>京都でピラティススタジオを探している</span>
                </li>
                <li className="flex items-start">
                  <span className="text-warm-400 mr-2">✓</span>
                  <span>マシンピラティスを体験してみたい</span>
                </li>
                <li className="flex items-start">
                  <span className="text-warm-400 mr-2">✓</span>
                  <span>料金を抑えられるスタジオを知りたい</span>
                </li>
                <li className="flex items-start">
                  <span className="text-warm-400 mr-2">✓</span>
                  <span>駅近で通いやすいスタジオがいい</span>
                </li>
                <li className="flex items-start">
                  <span className="text-warm-400 mr-2">✓</span>
                  <span>料金プランを比較したい</span>
                </li>
              </ul>
            </div>
            <p className="text-warm-600 leading-relaxed">
              以下では、各スタジオの料金・体験レッスン・特徴をご紹介します。
            </p>
          </div>
        </section>

        <PriceComparisonTable studios={studios} areaName="京都" />

        {/* Studios List */}
        <section className="py-16 bg-warm-50" id="studios">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">
              京都のおすすめピラティススタジオ7選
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
              京都のピラティス料金相場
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
                    <td className="px-4 py-3">8,580円〜13,420円</td>
                  </tr>
                  <tr className="border-b border-warm-200 bg-warm-50">
                    <td className="px-4 py-3 font-medium">パーソナルレッスン</td>
                    <td className="px-4 py-3">1回 5,170円（30分）〜12,100円（70分）</td>
                  </tr>
                  <tr className="border-b border-warm-200">
                    <td className="px-4 py-3 font-medium">体験レッスン</td>
                    <td className="px-4 py-3">0円〜3,000円（プライベート体験を除く）</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="text-warm-600 mt-4 text-sm leading-relaxed">
              京都は観光地としても人気のエリアですが、地元の方が日常的に通えるスタジオも増えています。町家を改装したスタジオなど京都ならではの趣ある空間でピラティスを楽しめるのが魅力です。料金は大阪と同程度か、やや抑えめの傾向です。近隣の京都駅エリアと比較検討する方も多いので、両エリアの体験レッスンを受けてみるのも賢い選び方です。
            </p>
          </div>
        </section>

        {/* Cautions Section */}
        <section className="py-16 bg-warm-50" id="cautions">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">
              京都でスタジオを選ぶ際の注意点
            </h2>
            <div className="space-y-6">
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">阪急京都線「京都河原町駅」からのアクセスを事前確認</h3>
                <p className="text-warm-600 leading-relaxed">
                  京都エリアのスタジオは京都河原町駅周辺に集中していますが、出口や改札によって徒歩時間が変わります。初回訪問時は余裕を持って10分前に到着できるよう、事前にルートをご確認ください。京都河原町駅は複数路線が乗り入れるため、利用路線によって最適な出口が異なります。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">観光客と地元利用者で混雑時間が異なる</h3>
                <p className="text-warm-600 leading-relaxed">
                  京都は観光地としても有名なため、観光客向けの体験プランと地元向けの月額プランが分かれているスタジオもあります。紅葉や桜のシーズンは周辺の混雑で移動に時間がかかることがあるため、余裕を持ったスケジュールで通うことをおすすめします。地元にお住まいの方は、平日昼間が比較的予約を取りやすい時間帯です。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">料金プランの種類と契約条件をしっかり比較</h3>
                <p className="text-warm-600 leading-relaxed">
                  京都エリアのスタジオは月額制・回数券制・チケット制など料金プランが多様です。入会キャンペーンを利用する場合は最低契約期間（通常3〜6ヶ月）が設定されることが多いので、自分のライフスタイルに合った期間かどうかをご確認ください。レッスン前日〜当日のキャンセル規定もスタジオごとに異なるため、事前にご確認ください。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">近隣エリアのスタジオもあわせて比較する</h3>
                <p className="text-warm-600 leading-relaxed">
                  京都エリアだけでなく、近隣の<Link href="/area/kyoto-station/" className="text-warm-700 underline hover:text-warm-900">京都駅</Link>、<Link href="/area/karasuma-oike/" className="text-warm-700 underline hover:text-warm-900">烏丸御池</Link>、<Link href="/area/shijo-kawaramachi/" className="text-warm-700 underline hover:text-warm-900">四条河原町</Link>エリアにもピラティススタジオがあります。通勤経路や生活圏に合わせて複数エリアのスタジオを比較すると、より自分に合ったスタジオが見つかる可能性が高まります。エリアをまたいで通い放題が使えるチェーン店もご検討ください。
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
                  <strong>京都エリアの豆知識：</strong>京都は四季折々の風情が楽しめるエリアです。観光シーズンは周辺の混雑で移動に時間がかかることがあるため、時間に余裕を持って出発することをおすすめします。町家スタジオなど京都ならではの空間でピラティスを楽しめるのも魅力のひとつです。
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
                  月4回8,580円から通えます。
                </p>
                <ul className="space-y-2 text-sm">
                  <li className="text-warm-700">• アーバンクラシック（月4回 8,580円）</li>
                  <li className="text-warm-700">• Rintosull（月4回 8,800円）</li>
                  <li className="text-warm-700">• zen place pilates（月4回 10,450円〜）</li>
                </ul>
              </div>
              <div className="border border-warm-200 rounded-lg p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-warm-900 mb-4">マシン専門</h3>
                <p className="text-warm-600 text-sm mb-4">
                  リフォーマーで本格ピラティスです。
                </p>
                <ul className="space-y-2 text-sm">
                  <li className="text-warm-700">• ピラティスK（音楽レッスン）</li>
                  <li className="text-warm-700">• Pilates MUSE（24時間利用可）</li>
                  <li className="text-warm-700">• ピラティスアヴニール（完全個室マンツーマン）</li>
                </ul>
              </div>
              <div className="border border-warm-200 rounded-lg p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-warm-900 mb-4">駅近アクセス</h3>
                <p className="text-warm-600 text-sm mb-4">
                  四条・河原町駅から徒歩圏内です。
                </p>
                <ul className="space-y-2 text-sm">
                  <li className="text-warm-700">• zen place pilates（四条駅徒歩1分）</li>
                  <li className="text-warm-700">• アーバンクラシック（河原町駅徒歩3分）</li>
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
              <h3 className="text-xl font-bold text-warm-900 mb-4">ピラティス初心者の方</h3>
              <p className="text-warm-600 leading-relaxed mb-6">
                週1〜2回から始めることをおすすめします。最低2〜3ヶ月継続で効果を実感できます。
              </p>
              <h3 className="text-xl font-bold text-warm-900 mb-4">ボディメイクが目的の方</h3>
              <p className="text-warm-600 leading-relaxed mb-6">
                週2〜3回が目安です。3〜6ヶ月で目に見える変化が期待できます。
              </p>
              <h3 className="text-xl font-bold text-warm-900 mb-4">体型維持・健康管理</h3>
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
                <h3 className="text-lg font-bold text-warm-900 mb-2">予算 〜10,000円</h3>
                <p className="text-3xl font-bold text-warm-800 mb-4">月4回</p>
                <p className="text-sm text-warm-600 mb-4">
                  費用を抑えたい方におすすめです。
                </p>
                <ul className="text-sm text-warm-700 space-y-1">
                  <li>• アーバンクラシック（8,580円/月4回）</li>
                  <li>• Rintosull（8,800円/月4回）</li>
                </ul>
              </div>
              <div className="border-2 border-warm-500 rounded-lg p-6 text-center bg-warm-50">
                <div className="inline-block bg-warm-800 text-white text-xs px-3 py-1 rounded-full mb-2">人気</div>
                <h3 className="text-lg font-bold text-warm-900 mb-2">予算 10,000〜14,000円</h3>
                <p className="text-3xl font-bold text-warm-800 mb-4">月4回</p>
                <p className="text-sm text-warm-600 mb-4">
                  マシンピラティスの選択肢が充実しています。
                </p>
                <ul className="text-sm text-warm-700 space-y-1">
                  <li>• zen place pilates（10,450円〜）</li>
                  <li>• ピラティスK（13,420円〜）</li>
                </ul>
              </div>
              <div className="border-2 border-warm-300 rounded-lg p-6 text-center">
                <h3 className="text-lg font-bold text-warm-900 mb-2">24時間利用</h3>
                <p className="text-3xl font-bold text-warm-800 mb-4">セルフ＆パーソナル</p>
                <p className="text-sm text-warm-600 mb-4">
                  自分のペースで通いたい方におすすめです。
                </p>
                <ul className="text-sm text-warm-700 space-y-1">
                  <li>• Pilates MUSE（24時間使い放題）</li>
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
                  ダイエット、姿勢改善、体幹強化など目的によって最適なスタジオは変わります。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <div className="flex items-center mb-4">
                  <span className="bg-warm-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">2</span>
                  <h3 className="text-xl font-bold text-warm-900">予算を決める</h3>
                </div>
                <p className="text-warm-600 leading-relaxed">
                  京都のグループ月4回は8,580円〜13,420円です。アーバンクラシックとRintosullが8,000円台、zen placeのマットが10,450円です。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <div className="flex items-center mb-4">
                  <span className="bg-warm-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">3</span>
                  <h3 className="text-xl font-bold text-warm-900">体験レッスンに行く</h3>
                </div>
                <p className="text-warm-600 leading-relaxed">
                  ピラティスKは体験0円、Rintosullとアーバンクラシックも無料体験があります。zen placeのマットグループは500円（2027年1月のキャンペーン価格）、Pilates MUSEは3,000円で試せます。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <div className="flex items-center mb-4">
                  <span className="bg-warm-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">4</span>
                  <h3 className="text-xl font-bold text-warm-900">通いやすさを確認する</h3>
                </div>
                <p className="text-warm-600 leading-relaxed">
                  京都は四条・烏丸・河原町エリアにスタジオが集中しています。zen placeは四条駅徒歩1分、アーバンクラシックは河原町駅徒歩3分です。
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
              本ページでは、京都エリアのおすすめピラティススタジオについてご紹介しました。
            </p>
            <p className="text-warm-600 leading-relaxed mb-6">
              本ページでは、京都にあるピラティススタジオから選んだスタジオを掲載しています。スタジオ選びの際の候補としてご活用ください。
            </p>
            <p className="text-warm-600 leading-relaxed mb-6">
              本ページの情報を、スタジオ選びにお役立てください。
            </p>
            <p className="text-warm-700 font-medium text-center">
              本ページが、ピラティススタジオ選びの参考になれば幸いです。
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
              掲載店の体験レッスンは0円〜3,000円です（プライベート体験を除く）。<br />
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
        {/* boost-nav-202606 */}
        <section className="py-12 bg-white">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <div className="bg-warm-50 border border-warm-200 rounded-lg p-6">
              <h2 className="text-lg font-bold text-warm-900 mb-3">📍 近隣エリア・料金データで比較する</h2>
              <p className="text-warm-600 text-sm mb-4">通勤・生活圏のスタジオもあわせて比べると、自分に合った1校が見つかりやすくなります。</p>
              <div className="flex flex-wrap gap-3">
                <Link href="/area/gion-shijo/" className="inline-block bg-white border border-warm-200 rounded-full px-4 py-2 text-sm text-warm-700 hover:border-warm-400 hover:text-warm-900 transition">祇園四条</Link>
                <Link href="/articles/pilates-ryokin-hakusho/" className="inline-block bg-white border border-warm-200 rounded-full px-4 py-2 text-sm text-warm-700 hover:border-warm-400 hover:text-warm-900 transition">全国ピラティス料金白書2026</Link>
              </div>
            </div>
          </div>
        </section>


      {/* AIスタジオ相談（遅延ロード・エリア自動セット） */}
      <ConsultantSection areaKey="kyoto" areaName="京都" />

      <RelatedAreas currentSlug="kyoto" />
      <SiteFooter />
      <Script src="https://unpkg.com/lucide@latest" strategy="lazyOnload" />
    </>
  )
}

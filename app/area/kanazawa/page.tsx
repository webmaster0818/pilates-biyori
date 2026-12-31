import Link from 'next/link'
import { Navigation } from '@/components/Navigation'
import { SiteFooter } from '@/components/SiteFooter'
import { StudioCard } from '@/components/StudioCard'
import { RelatedAreas } from '@/components/RelatedAreas'
import { TableOfContents } from '@/components/TableOfContents'
import Script from 'next/script'
import { PriceComparisonTable } from '@/components/PriceComparisonTable'
import { AreaMarketComparison } from '@/components/AreaMarketComparison'
import { AreaConclusion } from '@/components/AreaConclusion'
import { AreaModifierSections } from '@/components/AreaModifierSections'
import { FAQSchema } from '@/components/FAQSchema'
import { BreadcrumbSchema } from '@/components/BreadcrumbSchema'
import ConsultantSection from '@/components/ConsultantSection'



export const metadata = {
  alternates: { canonical: 'https://biyori-pilates.com/area/kanazawa/' },
  title: 'ピラティス金沢おすすめ6選料金・体験レッスン・マシン対応を比較',
  description: '金沢エリアのおすすめピラティススタジオ6選を比較しています。マシンピラティス、体験レッスン、料金相場、選び方まで詳しくご案内します。初心者でも安心して通えるスタジオが見つかります。',
  keywords: 'ピラティス,金沢,石川県,スタジオ,おすすめ,マシンピラティス,体験レッスン,料金,比較',
}

const studios = [
  {
    name: 'ピラティススタジオDEP 金沢店 近岡スタジオ',
    officialUrl: 'https://px.a8.net/svt/ejp?a8mat=4B650J+3U4MO2+5IM0+5YJRM',
    image: '/images/studios/dep-kanazawa.webp',
    price: 'ライト 月2回 17,000円〜（税込）',
    trial: '初回体験 2,980円（税込・通常9,900円・LINE予約限定）',
    features: ['理学療法士・作業療法士が担当', '50分パーソナル', '金沢市内2店舗', '料金エリアB'],
    description: 'ピラティススタジオDEP（株式会社DEP・公式の店舗一覧に全国59店舗）の金沢店 近岡スタジオです。理学療法士または作業療法士の国家資格を持つインストラクターが担当する50分のパーソナルマシンピラティスで、初回は90〜120分かけてカウンセリングと身体評価を行います（DEP公式）。月額は料金エリアB（ライト月2回 17,000円〜）です。金沢市内にはもう1店、金沢店 鳴和スタジオ（金沢市小金町）があります。',
    access: '金沢駅西口から4.2km・車で15分（公式の店舗ページ）',
    address: '石川県金沢市近岡町428番地1 SOOL BUILDING 3階',
    popularPlan: {
      name: '月額会員プラン',
      description: '50分のパーソナルレッスンです（初回は90〜120分）。ライト月2回・スタンダード月4回・プレミアム月7回です。',
      price: 'ライト 17,000円／スタンダード 32,000円／プレミアム 54,600円（税込）',
    },
    options: [
      'ライト 月2回 17,000円／スタンダード 月4回 32,000円／プレミアム 月7回 54,600円（税込・エリアB）',
      '都度払い 1回 12,000円（エリアB）',
      '初回レッスン 90〜120分（カウンセリング＋身体評価）',
      'オンラインレッスン 月4回受け放題 3,000円（公式の料金ページ）',
    ],
    userProfile: {
      ageRange: '30代〜50代が中心',
      purpose: ['姿勢改善', '腰痛改善', '体幹強化', 'リハビリ'],
    },
    basicInfo: {
      hours: '月 10:00〜19:00／火・金 9:00〜21:00／水・木・土 9:00〜18:00',
      closed: '日曜・年末年始',
      facilities: ['ピラティスマシン', '駐車場あり（道路沿いの右から5・6番目）'],
    },
  },
  {
    name: 'ウェルネス・ラボ 金沢駅西',
    image: '/images/studios/wellness-lab-kanazawa.webp',
    price: '月4回 8,778円 / 通い放題 10,978円（税込）',
    trial: '60分の体験 無料',
    features: ['24時間営業', '駐車場無料', 'AI×ピラティス', 'サーキット型'],
    description: 'AIフィットネスとマシンピラティスを融合した新感覚スタジオです。24時間営業で自分のペースで通えます。お手本動画を見ながらマシンピラティスとストレッチを交互に行うサーキット型で、1回30分で全身を効率的にトレーニングです。',
    access: '金沢市鞍月5丁目・無料駐車場完備',
    address: '石川県金沢市鞍月5-66',
    popularPlan: {
      name: '通い放題プラン',
      description: 'マシンピラティスを24時間利用できます（1日最大2コマ・1コマ30分）。AIフィットネスジムとの併用プランは14,278円です。',
      price: '月額 10,978円（税込）',
    },
    options: [
      '月4回 8,778円／DAY会員（平日10:00〜17:00 通い放題）8,778円',
      '通い放題 10,978円／通い放題＋AIフィットネスジム 14,278円',
      'スクール（ビジター利用）1回 3,300円',
      '無料駐車場完備',
      '見学随時受付',
    ],
    userProfile: {
      ageRange: '20代〜50代が中心',
      purpose: ['ダイエット', '運動不足解消', '体幹強化', '健康維持'],
    },
    basicInfo: {
      hours: '24時間営業',
      closed: '年中無休',
      facilities: ['リフォーマー', 'ストレッチマシン', 'AIフィットネスマシン', 'ロッカー'],
    },
  },
  {
    name: 'LYFE（ライフ）金沢',
    image: '/images/studios/lyfe-kanazawa.webp',
    price: '月2回 13,200円 / 月4回 26,400円（税込）',
    trial: '初回体験 5,000円（税込・通常7,700円）',
    features: ['女性専用', 'パーソナル専門', '経験豊富な講師', 'ヨガも可能'],
    description: '女性専用のプライベートマシンピラティススタジオです。経験10年以上の女性インストラクター4名が在籍しています。リフォーマーを使ったパーソナルレッスンに加え、ヨガ・コンディショニング・マインドフルネスなど多彩なプログラムを提供しています。',
    access: '金沢市新保本エリア',
    address: '石川県金沢市新保本5-157-B',
    popularPlan: {
      name: '月4回プラン',
      description: '女性専用プライベートマシンピラティスです。経験豊富なインストラクターによるマンツーマン指導しています。',
      price: '月4回 26,400円（税込）',
    },
    options: [
      '月2回プラン（13,200円）',
      '月4回プラン（26,400円）',
      '5回チケット（35,000円・4ヶ月以内）',
      'ドロップイン（7,700円）',
      '指名料 2,200円',
    ],
    userProfile: {
      ageRange: '30代〜50代が中心',
      genderRatio: '女性100%（女性専用）',
      purpose: ['姿勢改善', 'ボディメイク', 'リラクゼーション', '健康維持'],
    },
    basicInfo: {
      hours: '9:00〜20:00',
      closed: '不定休',
      facilities: ['リフォーマー', 'マット', 'ヨガスペース', '更衣室'],
    },
  },
  {
    name: 'AND STUDIO（アンドスタジオ）金沢',
    price: '月額 9,700円〜（税込）',
    trial: '体験 1,100円〜（税込）',
    features: ['通い放題あり', '20名の講師', 'ヨガ＆ピラティス', '駐車場25台'],
    description: '20名の経験豊かなインストラクターが在籍する総合スタジオです。ヨガ・ホットヨガ・エアリアルヨガ・ピラティスなど多彩なプログラムを提供しています。通い放題は平日17時までの DAYTIME が月9,700円、時間制限のない FREE が月11,000円です。',
    access: '金沢市新保本町・スタジオ前に駐車場25台',
    address: '石川県金沢市新保本町5-157',
    popularPlan: {
      name: '通い放題FREE',
      description: '回数や時間の制限なく通えるプランです。',
      price: '月額 11,000円（税込）',
    },
    options: [
      '通い放題DAYTIME（平日17時まで）9,700円／通い放題FREE 11,000円／平日ナイト 9,980円',
      'ドロップイン 1回 3,300円／5回チケット 12,000円',
      '入会金 5,500円・事務手数料 1,100円',
      'エアリアルヨガも受講可能',
    ],
    userProfile: {
      ageRange: '20代〜50代が中心',
      purpose: ['運動不足解消', '柔軟性向上', 'リフレッシュ', '体幹強化'],
    },
    basicInfo: {
      hours: '公式サイトでご確認ください',
      closed: '不定休',
      facilities: ['ピラティスマット', 'ヨガスタジオ', 'ホットスタジオ', 'エアリアル設備'],
    },
  },
  {
    name: 'ブリービクス教室 -Hirameki-（ヒラメキ）',
    price: '月謝 6,000円（4回）',
    trial: '体験レッスンあり（料金は公式サイトに記載なし）',
    features: ['少人数制8名', '入会金なし', 'アットホーム'],
    description: '呼吸と姿勢を整える体操「ブリービクス」の教室です。公式サイトではピラティスとは案内していないため、ピラティスを受けたい方はご注意ください。各クラス8名までの少人数制で、入会金・年会費のない月謝制です。',
    access: '金沢市駅西（場所の詳細は問い合わせ後に案内）',
    address: '石川県金沢市駅西',
    popularPlan: {
      name: '月4回プラン',
      description: '少人数制グループレッスンです。入会金・年会費なしのシンプルな月謝制です。',
      price: '月4回 6,000円',
    },
    options: [
      '入会金・年会費なし',
      '体験レッスン受付中',
      '少人数制（最大8名）',
    ],
    userProfile: {
      ageRange: '30代〜60代が中心',
      purpose: ['健康維持', '姿勢改善', '体幹強化', '運動不足解消'],
    },
    basicInfo: {
      hours: '公式サイトでご確認ください',
      closed: '不定休',
      facilities: ['マット（無料貸し出し）', '駐車場（月1,000円）'],
    },
  },
  {
    name: '24/7ピラティス 金沢店',
    officialUrl: 'https://t.felmat.net/fmcl?ak=J11817X.1.B1620582.U1357808',
    image: '/images/studios/247-pilates.webp',
    price: '月2回 14,500円〜 / 月4回 27,000円〜 / 月8回 52,000円〜（税込）',
    trial: '体験レッスン 無料（説明含め約60分・手ぶらで参加可能）',
    features: ['マシンピラティス', '女性専用', '完全個室パーソナル', '入会金不要・月謝制'],
    description: '完全個室・マンツーマンの女性専用パーソナルピラティススタジオです。入会金不要の月謝制で、一人ひとりに合わせたオリジナルプログラムを提供しています。金沢（香林坊バス停）から徒歩2分です。',
    access: '金沢（香林坊バス停）から徒歩2分',
    address: '石川県金沢市片町1丁目1-29 香林坊ファーストビル7F',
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
      hours: '8:00〜21:00',
      closed: '年中無休',
      facilities: ['ロッカー', 'パウダールーム', 'Wi-Fi'],
    },
  },
]

const faqs = [
  {
    question: 'ピラティス初心者でも大丈夫ですか？',
    answer: '問題ありません。金沢エリアのスタジオはほとんどが初心者歓迎です。DEPは理学療法士または作業療法士が担当します。ウェルネス・ラボは動画を見ながら自分で動く形式で、60分の無料体験があります。',
  },
  {
    question: 'マットピラティスとマシンピラティスの違いは？',
    answer: 'マットは自重エクササイズ、マシンはリフォーマー等の専用マシンを使用しています。マシンは負荷調整しやすく初心者におすすめです。金沢ではDEPやウェルネス・ラボでマシンピラティスが受けられます。',
  },
  {
    question: '金沢のピラティスの料金相場は？',
    answer: '動画を見ながら行うマシンピラティスのウェルネス・ラボが月4回8,778円・通い放題10,978円、ヨガ中心のAND STUDIOの通い放題が月9,700円〜です。マンツーマンの月4回は、LYFEが26,400円、24/7ピラティスが27,000円〜、DEPが32,000円です（税込・2026年12月30日に公式で確認）。',
  },
  {
    question: 'どのくらいの頻度で通えばいいですか？',
    answer: '初心者は週1〜2回がおすすめです。慣れてきたら週2〜3回が目安です。大切なのは継続することです。',
  },
  {
    question: 'ピラティスで痩せますか？',
    answer: 'インナーマッスルを鍛えることで基礎代謝が上がり、太りにくい体質づくりにつながります。2〜3ヶ月の継続が大切です。',
  },
  {
    question: '体験レッスンは何を持っていけばいいですか？',
    answer: '動きやすい服装と飲み物があれば問題ありません。DEPは初回体験（90〜120分・カウンセリングと身体評価を含む）が2,980円（税込・LINE予約限定）です。',
  },
  {
    question: 'ピラティスとヨガの違いは何ですか？',
    answer: 'ピラティスは体幹強化・姿勢改善に特化しています。ヨガは柔軟性とリラックス重視です。AND STUDIOでは両方楽しめます。',
  },
  {
    question: '男性でも通えるスタジオはありますか？',
    answer: 'ウェルネス・ラボとAND STUDIOは、公式サイトで男性の利用も案内しています。LYFEと24/7ピラティス 金沢店は女性専用です。ほかのスタジオは予約時にご確認ください。',
  },
  {
    question: '駐車場はありますか？',
    answer: 'ウェルネス・ラボは無料駐車場、AND STUDIOとLYFEはスタジオ前に25台分の駐車場があります。DEP 近岡スタジオにも駐車場があります。',
  },
  {
    question: 'ピラティスはどのくらいで効果が出ますか？',
    answer: '2ヶ月を過ぎた頃から効果を実感される方が多くなっています。最低2ヶ月は継続することをおすすめします。',
  },
]

export default function KanazawaPage() {
  return (
    <>
      <FAQSchema faqs={faqs} />
      <Navigation />
      <BreadcrumbSchema items={[
        { name: 'ホーム', url: 'https://biyori-pilates.com/' },
        { name: '地域別', url: 'https://biyori-pilates.com/area/' },
        { name: '金沢', url: 'https://biyori-pilates.com/area/kanazawa/' },
      ]} />

      <main className="pt-20 bg-white">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-warm-50 to-warm-100 py-12 md:py-16">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="text-warm-400 text-xs mb-2">更新日 @2027年01月01日</p>
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-warm-900 mb-4">
              ピラティス金沢おすすめ6選<br className="hidden md:block" />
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
              <span className="text-warm-600">金沢</span>
            </nav>
          </div>
        </section>
        <section className="py-8 bg-white" id="quick-table"><div className="max-w-5xl mx-auto px-6 lg:px-8"><h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-4 text-center">金沢のピラティス早見表（料金・体験・場所）</h2><div className="bg-warm-50 border-l-4 border-warm-700 p-4 mb-5 text-sm text-warm-800 leading-relaxed space-y-2"><p className="font-bold">料金の答え（2026年12月30日に各公式ページで確認）</p><p><strong>マシンピラティスに月4回通う場合、最も安いのはウェルネス・ラボ 金沢駅西の8,778円</strong>（税込）です。動画を見ながら自分で行う1回30分の形式で、通い放題は10,978円です。</p><p>指導者とのマンツーマンは、LYFE が月4回 26,400円、24/7ピラティスが27,000円、DEP が32,000円です。体験はウェルネス・ラボと24/7ピラティスが無料です。</p></div>
        <div className="overflow-x-auto"><table className="w-full min-w-[640px] text-sm border-collapse"><thead><tr className="bg-warm-800 text-white"><th className="px-4 py-3 text-left">スタジオ</th><th className="px-4 py-3 text-left">体験</th><th className="px-4 py-3 text-left">月額・回数の料金</th><th className="px-4 py-3 text-left">形式</th><th className="px-4 py-3 text-left">場所</th></tr></thead><tbody>
          <tr className="border-b border-warm-200"><td className="px-4 py-3 font-medium">ウェルネス・ラボ 金沢駅西</td><td className="px-4 py-3">無料（60分）</td><td className="px-4 py-3">月4回 8,778円／通い放題 10,978円<br />平日10〜17時の通い放題 8,778円</td><td className="px-4 py-3">動画を見ながら行うマシン（1回30分・24時間）</td><td className="px-4 py-3">金沢市鞍月5-66<br />無料駐車場あり</td></tr>
          <tr className="border-b border-warm-200 bg-warm-50"><td className="px-4 py-3 font-medium">AND STUDIO</td><td className="px-4 py-3">1,100円〜</td><td className="px-4 py-3">通い放題 11,000円／平日17時まで 9,700円／平日ナイト 9,980円<br />1回 3,300円・5回券 12,000円</td><td className="px-4 py-3">ヨガ中心のグループ（ピラティスのクラスあり）</td><td className="px-4 py-3">金沢市新保本町5-157<br />駐車場25台</td></tr>
          <tr className="border-b border-warm-200"><td className="px-4 py-3 font-medium">LYFE</td><td className="px-4 py-3">5,000円（通常 7,700円）</td><td className="px-4 py-3">月2回 13,200円／月4回 26,400円<br />1回 7,700円・5回券 35,000円</td><td className="px-4 py-3">マシンの個別指導（女性専用）</td><td className="px-4 py-3">金沢市新保本5-157-B<br />駐車場25台（AND STUDIOと共用）</td></tr>
          <tr className="border-b border-warm-200 bg-warm-50"><td className="px-4 py-3 font-medium">24/7ピラティス 金沢店</td><td className="px-4 py-3">無料</td><td className="px-4 py-3">月2回 14,500円〜／月4回 27,000円〜／月8回 52,000円〜<br />入会金なし</td><td className="px-4 py-3">マシンの個別指導（女性専用・個室）</td><td className="px-4 py-3">バス停「香林坊」徒歩2分</td></tr>
          <tr className="border-b border-warm-200"><td className="px-4 py-3 font-medium">DEP 金沢店 近岡スタジオ</td><td className="px-4 py-3">2,980円（LINE予約限定・通常 9,900円）</td><td className="px-4 py-3">月2回 17,000円／月4回 32,000円／月7回 54,600円<br />1回 12,000円</td><td className="px-4 py-3">マシンの個別指導（理学療法士・作業療法士）</td><td className="px-4 py-3">金沢市近岡町428-1 3階<br />日曜・12/29〜1/3休</td></tr>
          <tr className="border-b border-warm-200 bg-warm-50"><td className="px-4 py-3 font-medium">ブリービクス教室 -Hirameki-</td><td className="px-4 py-3">あり（料金の記載なし）</td><td className="px-4 py-3">月4回 6,000円<br />入会金・年会費なし</td><td className="px-4 py-3">呼吸と姿勢の体操「ブリービクス」のグループ（8名まで）。公式サイトではピラティスとは案内していない</td><td className="px-4 py-3">金沢市駅西（詳細は問い合わせ後に案内）</td></tr>
        </tbody></table></div>
        <p className="text-xs text-warm-500 mt-3 leading-relaxed">出典：<a href="https://pilatesstudio.jp/" target="_blank" rel="noopener noreferrer" className="underline">ウェルネス・ラボ</a>／<a href="https://and-studio.net/" target="_blank" rel="noopener noreferrer" className="underline">AND STUDIO</a>／<a href="https://lyfe-andstudio.jp/" target="_blank" rel="noopener noreferrer" className="underline">LYFE</a>／<a href="https://247-sports.jp/pilates/studio/hokuetsu/ishikawa/kanazawa.html" target="_blank" rel="noopener noreferrer" className="underline">24/7ピラティス 金沢店</a>／<a href="https://dep-pilates.com/price/" target="_blank" rel="noopener noreferrer" className="underline">DEP 料金</a>／<a href="https://dep-pilates.com/shop/" target="_blank" rel="noopener noreferrer" className="underline">DEP 店舗一覧</a>／<a href="https://www.breabics-hirameki.com/lesson" target="_blank" rel="noopener noreferrer" className="underline">ブリービクス教室</a>（いずれも2026年12月30日確認）。ブリービクス教室は税の記載がなく、ほかは税込です。AND STUDIO は入会金5,500円（確認日は0円キャンペーン中）と事務手数料1,100円、LYFE は指名料2,200円が別にかかります。料金やキャンペーンは変わることがあるため、申し込む前に公式サイトでご確認ください。</p>
        </div></section>
        <AreaConclusion studios={studios} areaName="金沢" />


        <TableOfContents areaName="金沢" studioNames={[...studios].sort((a,b)=>(((b as any).officialUrl||'').includes('felmat')?1:0)-(((a as any).officialUrl||'').includes('felmat')?1:0)).map((s) => s.name)} />

        {/* Introduction */}
        <section className="py-12 bg-white">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="text-warm-600 leading-relaxed mb-8">
              本ページでは、金沢エリアでおすすめのピラティススタジオ6選をまとめました。
            </p>
            <div className="bg-warm-50 border-l-4 border-warm-400 p-6 mb-8">
              <h2 className="text-lg font-bold text-warm-900 mb-4">このような方におすすめです</h2>
              <ul className="space-y-2 text-warm-700">
                <li className="flex items-start">
                  <span className="text-warm-400 mr-2">✓</span>
                  <span>金沢でピラティススタジオを探している</span>
                </li>
                <li className="flex items-start">
                  <span className="text-warm-400 mr-2">✓</span>
                  <span>マシンピラティスを体験してみたい</span>
                </li>
                <li className="flex items-start">
                  <span className="text-warm-400 mr-2">✓</span>
                  <span>無料体験や格安体験のスタジオを知りたい</span>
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

        <PriceComparisonTable studios={studios} areaName="金沢" />
        <AreaMarketComparison studios={studios} areaName="金沢" />

        {/* Studios List */}
        <section className="py-16 bg-warm-50" id="studios">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">
              金沢のおすすめピラティススタジオ6選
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
              金沢のピラティス料金相場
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
                    <td className="px-4 py-3 font-medium">マシンのセルフ形式（月4回）</td>
                    <td className="px-4 py-3">8,778円（ウェルネス・ラボ・動画を見ながら行う形式）</td>
                  </tr>
                  <tr className="border-b border-warm-200 bg-warm-50">
                    <td className="px-4 py-3 font-medium">パーソナルレッスン</td>
                    <td className="px-4 py-3">月4回 26,400円〜32,000円</td>
                  </tr>
                  <tr className="border-b border-warm-200">
                    <td className="px-4 py-3 font-medium">体験レッスン</td>
                    <td className="px-4 py-3">無料〜5,000円</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="text-warm-600 mt-4 text-sm leading-relaxed">
              金沢エリアでは全国チェーンのスタジオに加え、地元密着型のスタジオも選べます。掲載店には車で通う立地のスタジオが多いため、駐車場の有無と、雪の日の通いやすさを確認しておくと安心です。
            </p>
          </div>
        </section>

        {/* Cautions Section */}
        <section className="py-16 bg-warm-50" id="cautions">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">
              金沢でスタジオを選ぶ際の注意点
            </h2>
            <div className="space-y-6">
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">金沢駅からのルートは事前に確認を</h3>
                <p className="text-warm-600 leading-relaxed">
                  掲載店は、鞍月・近岡町・新保本・香林坊など、金沢駅から離れた場所にあります。初めて訪れる際は地図で経路と駐車場を確認し、余裕を持って到着できるようにすることをおすすめします。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">冬場の通いやすさも考慮したスタジオ選びを</h3>
                <p className="text-warm-600 leading-relaxed">
                  金沢は冬の寒さが厳しいエリアのため、駅からの距離は特に重要なポイントです。駅直結や地下街直結のスタジオなら悪天候でも通いやすく、継続率がぐんと上がります。冬場は体が冷えているため、レッスン前のウォームアップを丁寧にしてくれるスタジオだと安心です。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">料金プランの種類と契約条件をしっかり比較</h3>
                <p className="text-warm-600 leading-relaxed">
                  金沢エリアのスタジオは月額制・回数券制・チケット制など料金プランが多様です。入会キャンペーンを利用する場合は最低契約期間（通常3〜6ヶ月）が設定されることが多いので、自分のライフスタイルに合った期間かどうかをご確認ください。レッスン前日〜当日のキャンセル規定もスタジオごとに異なるため、事前にご確認ください。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">近隣エリアのスタジオもあわせて比較する</h3>
                <p className="text-warm-600 leading-relaxed">
                  金沢エリアだけでなく、近隣の<Link href="/area/nagoya/" className="text-warm-700 underline hover:text-warm-900">名古屋</Link>、<Link href="/area/kyoto/" className="text-warm-700 underline hover:text-warm-900">京都</Link>、<Link href="/area/niigata/" className="text-warm-700 underline hover:text-warm-900">新潟</Link>エリアにもピラティススタジオがあります。通勤経路や生活圏に合わせて複数エリアのスタジオを比較すると、より自分に合ったスタジオが見つかる可能性が高まります。エリアをまたいで通い放題が使えるチェーン店もご検討ください。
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
                  <strong>金沢エリアの豆知識：</strong>金沢は冬場の気温が低いため、スタジオまでの移動中に体が冷えないよう防寒着をご用意ください。レッスン後は汗をかいた状態で外に出ると体が冷えやすいので、着替え用のインナーを1枚多めに持参するのがおすすめです。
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
                  月額2万円未満で通えるスタジオです（店舗カードの料金）。
                </p>
                <ul className="space-y-2 text-sm">
                  <li className="text-warm-700">• ウェルネス・ラボ 金沢駅西（月4回 8,778円）</li>
                  <li className="text-warm-700">• AND STUDIO（アンドスタジオ）金沢（月額 9,700円〜）</li>
                </ul>
              </div>
              <div className="border border-warm-200 rounded-lg p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-warm-900 mb-4">女性専用</h3>
                <p className="text-warm-600 text-sm mb-4">
                  女性だけの安心空間です。
                </p>
                <ul className="space-y-2 text-sm">
                  <li className="text-warm-700">• LYFE（ライフ）金沢</li>
                  <li className="text-warm-700">• 24/7ピラティス 金沢店</li>
                </ul>
              </div>
              <div className="border border-warm-200 rounded-lg p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-warm-900 mb-4">駅近アクセス</h3>
                <p className="text-warm-600 text-sm mb-4">
                  駅から徒歩2分以内です。
                </p>
                <ul className="space-y-2 text-sm">
                  <li className="text-warm-700">• このページの掲載スタジオでは該当なし</li>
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
                <h3 className="text-lg font-bold text-warm-900 mb-2">予算 〜13,000円</h3>
                <p className="text-3xl font-bold text-warm-800 mb-4">月4回〜通い放題</p>
                <p className="text-sm text-warm-600 mb-4">
                  セルフ形式のマシンと、ヨガ中心のグループです。
                </p>
                <ul className="text-sm text-warm-700 space-y-1">
                  <li>• ウェルネス・ラボ 金沢駅西（月4回 8,778円）</li>
                  <li>• AND STUDIO 金沢（通い放題 9,700円〜）</li>
                </ul>
              </div>
              <div className="border-2 border-warm-500 rounded-lg p-6 text-center bg-warm-50">
                <div className="inline-block bg-warm-800 text-white text-xs px-3 py-1 rounded-full mb-2">人気</div>
                <h3 className="text-lg font-bold text-warm-900 mb-2">予算 13,000〜17,000円</h3>
                <p className="text-3xl font-bold text-warm-800 mb-4">月2回</p>
                <p className="text-sm text-warm-600 mb-4">
                  マンツーマンのマシンピラティスです。
                </p>
                <ul className="text-sm text-warm-700 space-y-1">
                  <li>• LYFE 金沢（月2回 13,200円）</li>
                  <li>• 24/7ピラティス 金沢店（月2回 14,500円〜）</li>
                  <li>• ピラティススタジオDEP 金沢店（月2回 17,000円）</li>
                </ul>
              </div>
              <div className="border-2 border-warm-300 rounded-lg p-6 text-center">
                <h3 className="text-lg font-bold text-warm-900 mb-2">予算 26,000〜32,000円</h3>
                <p className="text-3xl font-bold text-warm-800 mb-4">月4回</p>
                <p className="text-sm text-warm-600 mb-4">
                  マンツーマンを週1回受けたい方向けです。
                </p>
                <ul className="text-sm text-warm-700 space-y-1">
                  <li>• LYFE 金沢（月4回 26,400円）</li>
                  <li>• 24/7ピラティス 金沢店（月4回 27,000円〜）</li>
                  <li>• ピラティススタジオDEP 金沢店（月4回 32,000円）</li>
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
                  金沢の掲載店は料金体系がスタジオごとに異なるため、各店舗カードの料金と、入会金やキャンペーンを公式サイトでご確認ください。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <div className="flex items-center mb-4">
                  <span className="bg-warm-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">3</span>
                  <h3 className="text-xl font-bold text-warm-900">体験レッスンに行く</h3>
                </div>
                <p className="text-warm-600 leading-relaxed">
                  体験料金は、ピラティススタジオDEP 金沢店 近岡スタジオが「初回体験 2,980円（税込・通常9,900円・LINE予約限定）」、24/7ピラティス 金沢店が「体験レッスン 無料（説明含め約60分・手ぶらで参加可能）」です（店舗カードの記載）。最新の条件は各公式サイトでご確認ください。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <div className="flex items-center mb-4">
                  <span className="bg-warm-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">4</span>
                  <h3 className="text-xl font-bold text-warm-900">通いやすさを確認する</h3>
                </div>
                <p className="text-warm-600 leading-relaxed">
                  金沢の掲載スタジオのアクセスは、各店舗カードのアクセス欄でご確認ください。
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
              本ページでは、金沢エリアのおすすめピラティススタジオについてご紹介しました。
            </p>
            <p className="text-warm-600 leading-relaxed mb-6">
              本ページでは、金沢にあるピラティススタジオから選んだスタジオを掲載しています。スタジオ選びの際の候補としてご活用ください。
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
              掲載店の体験は無料〜5,000円です。<br />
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
              <AreaModifierSections studios={studios} areaName="金沢" />
      </main>

      {/* AIスタジオ相談（遅延ロード・エリア自動セット） */}
      <ConsultantSection areaKey="kanazawa" areaName="金沢" />

      <RelatedAreas currentSlug="kanazawa" />
      <SiteFooter />
      <Script src="https://unpkg.com/lucide@latest" strategy="lazyOnload" />
    </>
  )
}

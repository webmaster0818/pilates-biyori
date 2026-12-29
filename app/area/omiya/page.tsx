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
  alternates: { canonical: 'https://biyori-pilates.com/area/omiya/' },
  title: '大宮のピラティス｜初心者可・無料体験で選ぶ料金比較',
  description: '大宮エリアでおすすめのピラティススタジオを料金・無料体験・マシン対応で比較しています。初心者向けの選び方、駅近スタジオ、体験レッスンの有無までわかります。',
  keywords: 'ピラティス,大宮,スタジオ,おすすめ,マシンピラティス,体験レッスン,料金,比較',
}

const studios = [
  {
    name: 'ピラティスK 大宮店',
    officialUrl: 'https://t.afi-b.com/visit.php?a=O11543l-G384824n&p=E9887623',
    image: '/images/studios/pilates-k.webp',
    price: '月4回 13,420円／月8回 16,170円（税込）',
    trial: '無料体験レッスン',
    features: ['音楽×マシン', '女性専用', '大宮駅徒歩3分', '暗闘レッスン'],
    description: '音楽に合わせて楽しくボディメイクを目指せます。女性専用スタジオのため安心して通えます。JR大宮駅から徒歩3分とアクセス抜群です。暗闇×音楽×マシンピラティスの融合レッスンが人気です。お腹、お尻、二の腕、脚、背中の部位に特化したボディメイクプログラムが充実しています。周りの目を気にせず集中できる環境で、楽しみながら理想のボディラインを手に入れられます。',
    access: '各線「大宮駅」東口（北） 徒歩3分',
    address: '埼玉県さいたま市大宮区大門町2丁目1-1 エキニア大宮4階',
    popularPlan: {
      name: 'マンスリー4メンバー',
      description: '暗闇×音楽×マシンピラティスの融合レッスンです。楽しく続けられると人気のプランです。',
      price: '月4回 13,420円（税込）+ 施設維持費 825円',
    },
    options: ['マンスリー8メンバー（月8回 16,170円）', 'マンスリープレミアムメンバー（毎日2レッスン 18,920円）', '施設維持費 月825円', '初期費用 13,530円（入会時・キャンペーンあり）'],
    userProfile: {
      ageRange: '20代〜30代が中心',
      genderRatio: '女性100%（女性専用）',
      purpose: ['楽しく痩せたい', 'ストレス発散', 'ボディメイク', '仲間と運動'],
    },
    basicInfo: {
      hours: '月〜金 10:00-15:00／17:30-22:00、土・祝 10:00-19:00、日 10:00-17:30',
      closed: '毎月第1月曜日',
      facilities: ['シャワー', 'ロッカー', 'パウダールーム', 'Wi-Fi', '暗闇スタジオ', '女性専用'],
    },
  },
  {
    name: 'zen place pilates 大宮',
    officialUrl: 'https://t.felmat.net/fmcl?ak=T98993.1.K142573W.U1357808',
    image: '/images/studios/zen-place-pilates.webp',
    price: '月4回 9,625円〜',
    trial: 'マットグループ初回体験 500円（2027年1月の体験キャンペーン・通常最大3,300円）／マシングループ初回体験 1,000円（通常5,000円）／2026-12-29公式確認',
    trialSource: { url: 'https://www.zenplace.co.jp/studios/pilates-omiya', checkedAt: '2026-12-27' },
    features: ['全国150店舗', 'マット＆マシン', '大宮駅東口徒歩6分', '男性利用可'],
    description: '全国150店舗以上を展開する大手ピラティススタジオです。JR大宮駅東口から徒歩6分です。マットグループ、マシングループ、プライベートレッスンと多彩なレッスンを提供しています。全店舗他店利用可能で、自宅近くや職場近くなど生活シーンに合わせて自由に利用できます。男性も可で、体験・見学もお気軽に始められます。',
    access: 'JR大宮駅東口から徒歩6分',
    address: '埼玉県さいたま市大宮区宮町２丁目56−２ 宮崎ビル 5F',
    popularPlan: {
      name: 'マットグループ 月4',
      description: 'マットピラティスのグループレッスンです。初心者にもおすすめの基本プランです。',
      price: '月4回 9,625円（税込）',
    },
    options: [
      'フリープラン（通い放題 14,960円）',
      'マット＆マシングループ MM22（各2回 12,650円）',
      'リフォーマーグループ RG4（月4回 15,400円）',
      'プライベートレッスン（月4回 33,880円）',
    ],
    userProfile: {
      ageRange: '20代〜60代まで幅広い',
      purpose: ['姿勢改善', '体幹強化', 'ボディメイク', 'リハビリ'],
    },
    basicInfo: {
      hours: '平日 10:00〜20:55 / 土日祝 9:00〜18:00',
      closed: '不定休',
      facilities: ['ロッカー', 'パウダールーム', 'Wi-Fi', 'マシン完備', '男女共用'],
    },
  },
  {
    name: 'luluto 大宮店',
    officialUrl: 'https://t.felmat.net/fmcl?ak=L12015F.1.E165311J.U1357808',
    image: '/images/studios/luluto.webp',
    price: '月3回 29,700円／月4回 38,400円／月8回 72,000円',
    trial: '初回体験 平日限定1,000円（45分・土日祝の新規体験は受付停止中）',
    features: ['理学療法士考案', '医療的視点', '身体の専門家', 'オーダーメイド'],
    description: '身体の専門家である理学療法士が考案したピラティススタジオです。医療現場での知見を活かし、「ただ動く」のではなく「身体を正しく動かす」ことを重視しています。一人ひとりの身体の状態に合わせたオーダーメイドプログラムを提供しています。リハビリから本格的なボディメイクまで幅広く対応しています。',
    access: '「大宮駅」徒歩6分',
    address: '埼玉県さいたま市大宮区大門町3丁目185-1 沼野ビル3F',
    popularPlan: {
      name: '理学療法士監修プログラム',
      description: '医療的視点からの身体分析です。一人ひとりに合わせたオーダーメイドプログラムです。',
      price: '月4回 38,400円',
    },
    options: ['月3回 29,700円', '月6回 55,800円／月8回 72,000円', '入会金 22,000円'],
    userProfile: {
      ageRange: '30代〜60代が中心',
      purpose: ['リハビリ', '身体の不調改善', '正しい動き習得', 'ボディメイク'],
    },
    basicInfo: {
      hours: '9:00〜20:30',
      closed: '詳細は公式サイト参照',
      facilities: ['理学療法士常駐', 'プライベート空間', '医療的視点'],
    },
  },
  {
    name: 'La pilates 大宮店',
    officialUrl: 'https://t.afi-b.com/visit.php?a=816076W-u518546p&p=E9887623',
    image: '/images/studios/la-pilates.webp',
    price: '月1回 12,000円／月2回 22,000円／月4回 40,000円（税込）',
    trial: '体験レッスン 3,000円',
    features: ['整体×ピラティス', '女性専用', '骨膜整体', 'プライベート空間'],
    description: '整体とマシンピラティスを融合させた女性専用プライベートスタジオです。独自の「骨膜整体 × マシンピラティス」プログラムで、肩こり・腰痛・姿勢の悩みを根本からケアです。ウッド調の温かみある内装でリラックスしながらトレーニングできます。',
    access: '「大宮駅」東口（南） 徒歩7分',
    address: '埼玉県さいたま市大宮区仲町2-71 ソシオ大宮5階',
    popularPlan: {
      name: 'サブスク 月1回コース',
      description: '整体とマシンピラティスの融合プログラムです。初心者から経験者まで対応しています。',
      price: '月1回 12,000円（税込）',
    },
    options: [
      '月2回コース（月額 22,000円・単価 11,000円）',
      '月4回コース（月額 40,000円・単価 10,000円）',
      '月6回コース（月額 54,000円・単価 9,000円）',
      '年払いコース（さらにお得）',
    ],
    userProfile: {
      ageRange: '30代〜50代が中心',
      genderRatio: '女性100%（女性専用）',
      purpose: ['肩こり・腰痛改善', '姿勢改善', 'リハビリ', 'ボディメイク'],
    },
    basicInfo: {
      hours: '9:00〜21:00（最終受付20:00）',
      closed: '年末年始',
      facilities: ['ロッカー', 'パウダールーム', 'マシン4台', 'プライベート空間'],
    },
  },
  {
    name: 'EIGHT 大宮',
    image: '/images/studios/eight-omiya.webp',
    price: '月4回 22,000円／月8回 40,000円（税込）',
    trial: '体験トレーニング 3,300円（カウンセリング付き）',
    features: ['マンツーマン', 'パーソナルジム併設', 'マシンピラティス', 'トレーニング併用可'],
    description: '大宮のマンツーマンマシンピラティスジムです。ご自身に合ったマンツーマンのマシンピラティスとパーソナルトレーニングの組み合わせが可能です。パーソナルジムの施設も隣接しており、目的に合わせて柔軟にプログラムを組めます。完全個別指導で効果的にボディメイクを目指せます。',
    access: '「大宮駅」東口 徒歩2分',
    address: '埼玉県さいたま市大宮区仲町1-48-2 あひか第二ビル 402',
    popularPlan: {
      name: 'マンツーマンマシンピラティス',
      description: 'マシンピラティスとパーソナルトレーニングの組み合わせ可能です。',
      price: '月4回 22,000円（税込・1回あたり約5,500円）',
    },
    options: [
      'マシンピラティス',
      'パーソナルトレーニング',
      'ピラティス×トレーニング併用',
      '完全マンツーマン',
    ],
    userProfile: {
      ageRange: '20代〜50代が中心',
      purpose: ['短期集中ボディメイク', 'マンツーマン指導希望', '筋力アップ', '体幹強化'],
    },
    basicInfo: {
      hours: '10:00〜22:00',
      closed: '詳細は公式サイト参照',
      facilities: ['完全個室', 'ロッカー', 'パウダールーム', 'パーソナルジム併設'],
    },
  },
  {
    name: 'the SILK 大宮店',
    officialUrl: 'https://t.felmat.net/fmcl?ak=X10489B.1.E162842X.U1357808',
    image: '/images/studios/the-silk.webp',
    price: 'グループ月3回 13,280円 / 月4回 15,280円 / 通い放題 22,280円（別途施設利用料月700円・税込）',
    trial: '体験レッスン 無料',
    features: ['女性専用', 'マシンピラティス専門', 'グループ専門（パーソナルなし）'],
    description: '女性専用のマシンピラティス専門スタジオです。レベル別・部位別の豊富なグループプログラムとパーソナルレッスンを提供し、洗練された空間が特徴です。大宮駅から徒歩2分です（情報引用元: the SILK公式サイト the-silk.co.jp）。',
    access: 'JR「大宮駅」徒歩3分',
    address: '埼玉県さいたま市大宮区大門町1-69 武蔵屋ビル4階',
  },
  {
    name: '24/7ピラティス 大宮門街店',
    officialUrl: 'https://t.felmat.net/fmcl?ak=J11817X.1.B1620582.U1357808',
    image: '/images/studios/247-pilates.webp',
    price: '月2回 14,500円〜 / 月4回 27,000円〜 / 月8回 52,000円〜（税込）',
    trial: '体験レッスン 無料（説明含め約60分・手ぶらで参加可能）',
    features: ['マシンピラティス', '女性専用', '完全個室パーソナル', '入会金不要・月謝制'],
    description: '完全個室・マンツーマンの女性専用パーソナルピラティススタジオです。入会金不要の月謝制で、一人ひとりに合わせたオリジナルプログラムを提供しています。大宮駅から徒歩3分です。※一部のご案内やサポート対応は、男性スタッフが行う場合がございます。',
    access: '大宮駅から徒歩3分',
    address: '埼玉県さいたま市大宮区大門町2-118 大宮門街WEST 2F',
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
  {
    name: 'Pilates Mee大宮店',
    officialUrl: 'https://t.felmat.net/fmcl?ak=F10273P.1.9146255O.U1357808',
    image: '/images/studios/pilates-mee.webp',
    price: 'セミパーソナル月4回 19,800円 / パーソナル月4回 39,600円（税込）',
    priceList: ['体験レッスン無料', 'セミパーソナル：月2回 11,000円／月4回 19,800円／通い放題 37,500円（税込）', 'パーソナル：月2回 22,000円／月4回 39,600円／月8回 70,400円（税込）'],
    trial: '体験レッスン無料',
    features: ['女性専用', 'マシンピラティス専門', '最大3名セミパーソナル＋完全パーソナル'],
    description: '女性専用のマシンピラティス専門スタジオです。1セッション最大3名のセミパーソナル形式で、グループより手厚くパーソナルより通いやすい価格帯が特徴です。大宮駅から徒歩5分です。',
    access: '大宮駅東口 徒歩5分',
    address: '〒330-0846 埼玉県さいたま市大宮区大門町3丁目22-2 新栄ビル2号棟 3階',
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
    question: 'ピラティス初心者でも大丈夫ですか？',
    answer: '問題ありません。大宮エリアのピラティススタジオのほとんどが初心者向けのレッスンを用意しているので、初心者でも安心して始められます。',
  },
  {
    question: 'マットピラティスとマシンピラティスの違いは？',
    answer: 'マットピラティスは自重を使ったエクササイズで、マシンピラティスは専用マシン（リフォーマーなど）を使ったトレーニングです。マシンは負荷を調整しやすく、初心者におすすめです。マットは場所を選ばず、自宅でも続けやすい点が特徴です。',
  },
  {
    question: '大宮のピラティススタジオの料金相場は？',
    answer: '大宮エリアのピラティススタジオの料金相場は、グループレッスンの月4回で9,625円〜15,400円です。マンツーマンの月4回は、EIGHT が22,000円、24/7ピラティスが27,000円、luluto が38,400円、La pilates が40,000円です。体験は、ピラティスK・the SILK・Pilates Mee・24/7ピラティスが無料、luluto は平日1,000円、La pilates は3,000円です（2026年12月27日 各公式で確認）。',
  },
  {
    question: 'どのくらいの頻度で通えばいいですか？',
    answer: 'ピラティス初心者は週1〜2回（月4〜8回）がおすすめです。慣れてきたら週2〜3回に増やすと効果を実感しやすくなります。大切なのは継続することです。無理のないペースで長く続けることが、目標達成への近道です。',
  },
  {
    question: 'ピラティスで痩せますか？',
    answer: 'ピラティスにはダイエット効果が期待できます。インナーマッスルを鍛えることで基礎代謝が上がり、太りにくい体質づくりにつながります。ただし即効性はないので、最低でも2〜3ヶ月は継続することが大切です。食事管理を並行すると、より効果的です。',
  },
  {
    question: '体験レッスンは何を持っていけばいいですか？',
    answer: '基本的には、動きやすい服装（Tシャツ、レギンスなど）と飲み物があれば問題ありません。マットやタオルは、スタジオでレンタルできる場合が一般的です。詳細は各スタジオの体験レッスン案内でご確認ください。',
  },
  {
    question: 'ピラティスとヨガの違いは何ですか？',
    answer: 'ピラティスは体幹（コア）を鍛えることに特化したエクササイズです。ヨガは柔軟性と精神的なリラックスを重視します。大宮では目的に合わせてお選びください。',
  },
  {
    question: 'ピラティスで肩こりや腰痛は改善しますか？',
    answer: '改善が期待できます。特にLa pilates 大宮店は骨膜整体とピラティスを組み合わせた独自プログラムで肩こり・腰痛を根本から改善しています。luluto 大宮店は理学療法士監修で身体の不調改善に特化しています。',
  },
  {
    question: 'ピラティスはどのくらいで効果が出ますか？',
    answer: 'ピラティスの効果を実感し始めるのは、2ヶ月を過ぎた頃が目安とされています。すぐに変化が表れなくても、最低2ヶ月は継続することをおすすめします。',
  },
  {
    question: 'パーソナルとグループ、どちらがおすすめですか？',
    answer: 'それぞれに利点があります。パーソナルは一人ひとりに合わせた指導で効果が出やすく、EIGHT 大宮やLa pilates 大宮店がおすすめです。グループは料金が安く、仲間と楽しく続けられるのが魅力で、ピラティスK大宮店やzen place pilates大宮が人気です。まずは体験レッスンで両方を試すことをおすすめします。',
  },
]

export default async function OmiyaAreaPage() {
  return (
    <>
      <FAQSchema faqs={faqs} />
      <Navigation />
      <BreadcrumbSchema items={[
        { name: 'ホーム', url: 'https://biyori-pilates.com/' },
        { name: '地域別', url: 'https://biyori-pilates.com/area/' },
        { name: '大宮', url: 'https://biyori-pilates.com/area/omiya/' },
      ]} />

      <main className="pt-20 bg-white">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-warm-50 to-warm-100 py-12 md:py-16">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="text-warm-400 text-xs mb-2">更新日 @2026年12月27日</p>
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-warm-900 mb-4">
              ピラティス大宮おすすめ8選<br className="hidden md:block" />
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
              <span className="text-warm-600">大宮</span>
            </nav>
          </div>
        </section>
        <AreaConclusion studios={studios} areaName="大宮" />


        <section className="py-8 bg-white" id="quick-table"><div className="max-w-5xl mx-auto px-6 lg:px-8"><h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-4 text-center">大宮のピラティス早見表（料金・体験・場所）</h2><div className="bg-warm-50 border-l-4 border-warm-700 p-4 mb-5 text-sm text-warm-800 leading-relaxed space-y-2"><p className="font-bold">料金の答え（2026年12月27日に各公式ページで確認）</p><p>大宮のグループレッスン月4回は、<strong>zen place 大宮のマット9,625円が最安</strong>です。マシンのグループは、ピラティスK が13,420円、the SILK が15,280円、zen place が15,400円です（税込）。</p><p>体験が無料なのは、ピラティスK・the SILK・Pilates Mee・24/7ピラティスの4店です。マンツーマンの月4回は、EIGHT 22,000円、24/7ピラティス 27,000円、ルルト 38,400円、La pilates 40,000円です。</p></div>
          <div className="overflow-x-auto"><table className="w-full min-w-[760px] text-sm border-collapse"><thead><tr className="bg-warm-800 text-white"><th className="px-4 py-3 text-left whitespace-nowrap">スタジオ</th><th className="px-4 py-3 text-left whitespace-nowrap">体験</th><th className="px-4 py-3 text-left whitespace-nowrap">月額・回数の料金</th><th className="px-4 py-3 text-left whitespace-nowrap">形式</th><th className="px-4 py-3 text-left whitespace-nowrap">場所・営業時間</th></tr></thead><tbody>
            <tr className="border-b border-warm-200"><td className="px-4 py-3 font-medium">zen place pilates 大宮</td><td className="px-4 py-3">マット 500円／マシン 1,000円（2027年1月のキャンペーン価格）</td><td className="px-4 py-3">マット 月4回 9,625円／通い放題 14,960円、マシン 月4回 15,400円（税込）</td><td className="px-4 py-3">マット・マシンのグループ、プライベート・男女可</td><td className="px-4 py-3">大宮駅東口 徒歩6分／平日 10:00〜20:55・土日祝 9:00〜18:00</td></tr>
            <tr className="border-b border-warm-200 bg-warm-50"><td className="px-4 py-3 font-medium">ピラティスK 大宮店</td><td className="px-4 py-3">0円</td><td className="px-4 py-3">月4回 13,420円／月8回 16,170円（税込）。別に施設維持費 月825円</td><td className="px-4 py-3">マシンのグループ・女性専用</td><td className="px-4 py-3">東口（北） 徒歩3分／月〜金 10:00〜15:00・17:30〜22:00、土祝 10:00〜19:00・第1月曜休</td></tr>
            <tr className="border-b border-warm-200"><td className="px-4 py-3 font-medium">the SILK 大宮店</td><td className="px-4 py-3">0円（50分）</td><td className="px-4 py-3">月3回 13,280円／月4回 15,280円／平日昼の通い放題 19,280円／通い放題 22,280円（税込）。別に施設利用料 月700円</td><td className="px-4 py-3">マシンのグループ・女性専用</td><td className="px-4 py-3">大宮駅 徒歩3分／7:30〜21:00</td></tr>
            <tr className="border-b border-warm-200 bg-warm-50"><td className="px-4 py-3 font-medium">Pilates Mee 大宮店</td><td className="px-4 py-3">0円</td><td className="px-4 py-3">セミパーソナル 月2回 11,000円／月4回 19,800円／通い放題 37,500円、パーソナル 月4回 39,600円（税込）</td><td className="px-4 py-3">3名までのセミパーソナル・個別・女性専用</td><td className="px-4 py-3">東口 徒歩5分／9:00〜21:15</td></tr>
            <tr className="border-b border-warm-200"><td className="px-4 py-3 font-medium">EIGHT 大宮</td><td className="px-4 py-3">3,300円</td><td className="px-4 py-3">月4回 22,000円／月8回 40,000円（税込）</td><td className="px-4 py-3">30分が中心のマンツーマン</td><td className="px-4 py-3">東口 徒歩2分／10:00〜22:00</td></tr>
            <tr className="border-b border-warm-200 bg-warm-50"><td className="px-4 py-3 font-medium">24/7ピラティス 大宮門街店</td><td className="px-4 py-3">0円</td><td className="px-4 py-3">月2回 14,500円／月4回 27,000円／月8回 52,000円（税込・入会金不要）</td><td className="px-4 py-3">マンツーマン・女性専用</td><td className="px-4 py-3">公式サイトで確認</td></tr>
            <tr className="border-b border-warm-200"><td className="px-4 py-3 font-medium">ルルト 大宮店</td><td className="px-4 py-3">平日 1,000円（土日祝は新規受付停止中）</td><td className="px-4 py-3">月3回 29,700円／月4回 38,400円／月6回 55,800円／月8回 72,000円</td><td className="px-4 py-3">理学療法士監修のマンツーマン</td><td className="px-4 py-3">大宮駅 徒歩6分／9:00〜20:30</td></tr>
            <tr className="border-b border-warm-200 bg-warm-50"><td className="px-4 py-3 font-medium">La pilates 大宮店</td><td className="px-4 py-3">3,000円（90分）</td><td className="px-4 py-3">月1回 12,000円／月2回 22,000円／月4回 40,000円／月6回 54,000円（税込）</td><td className="px-4 py-3">整体＋マシンのマンツーマン・女性専用</td><td className="px-4 py-3">東口（南） 徒歩7分／9:00〜21:00</td></tr>
          </tbody></table></div>
          <p className="text-xs text-warm-500 mt-3 leading-relaxed">入会金や初期費用は別にかかる店があります。出典：<a href="https://www.zenplace.co.jp/studios/pilates-omiya" target="_blank" rel="noopener noreferrer" className="underline">zen place 大宮</a>／<a href="https://www.zenplace.co.jp/price" target="_blank" rel="noopener noreferrer" className="underline">zen place 料金</a>／<a href="https://pilates-k.jp/studio/saitama/omiya" target="_blank" rel="noopener noreferrer" className="underline">ピラティスK 大宮店</a>／<a href="https://the-silk.co.jp/studios/saitama/omiya/" target="_blank" rel="noopener noreferrer" className="underline">the SILK 大宮店</a>／<a href="https://m-pilates.com/shop/saitama/omiya/" target="_blank" rel="noopener noreferrer" className="underline">Pilates Mee 大宮店</a>／<a href="https://element-gym.com/element-top/pilates/pilates-all/eight-omiya/" target="_blank" rel="noopener noreferrer" className="underline">EIGHT 大宮</a>／<a href="https://247-sports.jp/pilates/" target="_blank" rel="noopener noreferrer" className="underline">24/7ピラティス 料金</a>／<a href="https://luluto.kabushikigaisya-rigakubody.co.jp/tenpo/pilates_omiya/" target="_blank" rel="noopener noreferrer" className="underline">ルルト 大宮店</a>／<a href="https://la-pilates.jp/studio/omiya/" target="_blank" rel="noopener noreferrer" className="underline">La pilates 大宮店</a></p>
        </div></section>
        <TableOfContents areaName="大宮" studioNames={[...studios].sort((a,b)=>(((b as any).officialUrl||'').includes('felmat')?1:0)-(((a as any).officialUrl||'').includes('felmat')?1:0)).map((s) => s.name)} />

        {/* Introduction */}
        <section className="py-12 bg-white">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="text-warm-600 leading-relaxed mb-8">
              本ページでは、大宮エリアでおすすめのピラティススタジオ8選をまとめました。
            </p>
            <div className="bg-warm-50 border-l-4 border-warm-400 p-6 mb-8">
              <h2 className="text-lg font-bold text-warm-900 mb-4">このような方におすすめです</h2>
              <ul className="space-y-2 text-warm-700">
                <li className="flex items-start">
                  <span className="text-warm-400 mr-2">✓</span>
                  <span>大宮でピラティススタジオを探している</span>
                </li>
                <li className="flex items-start">
                  <span className="text-warm-400 mr-2">✓</span>
                  <span>マシンピラティスを体験してみたい</span>
                </li>
                <li className="flex items-start">
                  <span className="text-warm-400 mr-2">✓</span>
                  <span>体験レッスンが安いスタジオを知りたい</span>
                </li>
                <li className="flex items-start">
                  <span className="text-warm-400 mr-2">✓</span>
                  <span>JR京浜東北線・埼京線・東武野田線で通いやすいスタジオがいい</span>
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

        <PriceComparisonTable studios={studios} areaName="大宮" />
        <AreaMarketComparison studios={studios} areaName="大宮" />

        {/* Studios List */}
        <section className="py-16 bg-warm-50" id="studios">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">
              大宮のおすすめピラティススタジオ8選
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
              大宮のピラティス料金相場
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
                    <td className="px-4 py-3">9,625円〜15,400円</td>
                  </tr>
                  <tr className="border-b border-warm-200 bg-warm-50">
                    <td className="px-4 py-3 font-medium">パーソナルレッスン</td>
                    <td className="px-4 py-3">月4回 22,000円〜40,000円</td>
                  </tr>
                  <tr className="border-b border-warm-200">
                    <td className="px-4 py-3 font-medium">体験レッスン</td>
                    <td className="px-4 py-3">無料〜3,300円（プライベート体験を除く）</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="text-warm-600 mt-4 text-sm leading-relaxed">
              大宮エリアは都心部と比較してテナント賃料が抑えめのため、同じ内容のレッスンでも料金がリーズナブルな傾向があります。通い放題プランの割安感が大きいエリアのため、週2回以上通える方には月額制プランをおすすめします。近隣の浦和エリアと比較検討する方も多いので、両エリアの体験レッスンを受けてみるのも賢い選び方です。
            </p>
          </div>
        </section>

        {/* Cautions Section */}
        <section className="py-16 bg-warm-50" id="cautions">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">
              大宮でスタジオを選ぶ際の注意点
            </h2>
            <div className="space-y-6">
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">JR大宮駅からのルートは事前に確認を</h3>
                <p className="text-warm-600 leading-relaxed">
                  大宮エリアのスタジオはJR大宮駅周辺が中心です。駅の出口によってスタジオまでの距離が変わることがあるため、初めて訪れる際はGoogleマップで経路を確認し、余裕を持って到着できるようにすることをおすすめします。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">スタジオ数が限られるため早めの予約を</h3>
                <p className="text-warm-600 leading-relaxed">
                  大宮エリアは都心と比べてスタジオの選択肢が限られるため、人気のスタジオ・時間帯は予約が埋まりやすい傾向があります。特に土曜午前は混み合うことが多いので、1週間前には予約を入れておくのがおすすめです。車で通う方は駐車場の有無もご確認ください。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">通い放題プランと回数制プランを比較検討</h3>
                <p className="text-warm-600 leading-relaxed">
                  大宮エリアでは、通い放題プランが都心部より割安に設定されている傾向があります。週2回以上通う場合は通い放題が割安ですが、月1〜2回のペースであれば回数券やドロップインの方が割安な場合もあります。自分の通う頻度を想定してプランをお選びください。初月は回数制で様子を見る方法もあります。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">近隣エリアのスタジオもあわせて比較する</h3>
                <p className="text-warm-600 leading-relaxed">
                  大宮エリアだけでなく、近隣の<Link href="/area/urawa/" className="text-warm-700 underline hover:text-warm-900">浦和</Link>、<Link href="/area/kawagoe/" className="text-warm-700 underline hover:text-warm-900">川越</Link>、<Link href="/area/ikebukuro/" className="text-warm-700 underline hover:text-warm-900">池袋</Link>エリアにもピラティススタジオがあります。通勤経路や生活圏に合わせて複数エリアのスタジオを比較すると、より自分に合ったスタジオが見つかる可能性が高まります。エリアをまたいで通い放題が使えるチェーン店もご検討ください。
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
                  <strong>大宮エリアの豆知識：</strong>大宮エリアは車で通う方も多いため、駐車場の有無や提携コインパーキングを事前にご確認ください。車なら荷物の心配が少ないので、シャワー後の着替えやヘアドライヤーなども余裕を持って準備できます。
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
                  月額9,625円〜13,420円で通えるスタジオです。体験レッスン無料のスタジオもあります。費用を抑えたい方におすすめです。
                </p>
                <ul className="space-y-2 text-sm">
                  <li className="text-warm-700">• zen place pilates 大宮（月4回 9,625円〜）</li>
                  <li className="text-warm-700">• ピラティスK 大宮店（月4回 13,420円〜）</li>
                </ul>
              </div>
              <div className="border border-warm-200 rounded-lg p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-warm-900 mb-4">マシン完備</h3>
                <p className="text-warm-600 text-sm mb-4">
                  最新のリフォーマーマシンを完備しています。マシンピラティスを本格的に学びたい方におすすめです。
                </p>
                <ul className="space-y-2 text-sm">
                  <li className="text-warm-700">• zen place pilates 大宮</li>
                  <li className="text-warm-700">• the SILK 大宮</li>
                  <li className="text-warm-700">• ピラティスK 大宮店</li>
                </ul>
              </div>
              <div className="border border-warm-200 rounded-lg p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-warm-900 mb-4">駅近・好アクセス</h3>
                <p className="text-warm-600 text-sm mb-4">
                  大宮駅から徒歩5分以内です。JR京浜東北線・埼京線・東武野田線で通いやすいスタジオです。ルミネ大宮からも近い立地です。
                </p>
                <ul className="space-y-2 text-sm">
                  <li className="text-warm-700">• EIGHT 大宮（駅徒歩2分）</li>
                  <li className="text-warm-700">• the SILK 大宮（駅徒歩3分）</li>
                  <li className="text-warm-700">• ピラティスK 大宮店（駅徒歩3分）</li>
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
                週1〜2回（月4〜8回）からスタートするのがおすすめです。まずは身体を慣らすことが大切です。継続期間は最低でも2〜3ヶ月です。この期間で効果を実感される方が多くみられます。
              </p>
              <h3 className="text-xl font-bold text-warm-900 mb-4">ボディメイクが目的の方</h3>
              <p className="text-warm-600 leading-relaxed mb-6">
                週2〜3回（月8〜12回）がおすすめです。しっかりと身体を変えたい方は頻度を上げることで効果も早く現れます。3〜6ヶ月継続すると、周りからも「痩せた？」と言われるレベルの変化が期待できます。
              </p>
              <h3 className="text-xl font-bold text-warm-900 mb-4">体型維持・健康管理が目的の方</h3>
              <p className="text-warm-600 leading-relaxed">
                週1回（月4回）のペースで継続するのがおすすめです。無理なく長く続けられる頻度が理想です。ピラティスは継続が何より大切です。無理のないペースで通うことが大切です。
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
                  グループレッスンが中心です。初心者向けの基本的なレッスンが中心です。
                </p>
                <ul className="text-sm text-warm-700 space-y-1">
                  <li>• zen place pilates 大宮（9,625円〜）</li>
                </ul>
              </div>
              <div className="border-2 border-warm-500 rounded-lg p-6 text-center bg-warm-50">
                <div className="inline-block bg-warm-800 text-white text-xs px-3 py-1 rounded-full mb-2">人気</div>
                <h3 className="text-lg font-bold text-warm-900 mb-2">予算 10,000〜20,000円</h3>
                <p className="text-3xl font-bold text-warm-800 mb-4">月4回</p>
                <p className="text-sm text-warm-600 mb-4">
                  マシン完備の大手スタジオです。ピラティスK と the SILK 大宮店はグループレッスンのみ、La pilates 大宮店は整体とマシンピラティスを組み合わせたパーソナル指導のスタジオです（各公式サイト・2026年10月確認）。
                </p>
                <ul className="text-sm text-warm-700 space-y-1">
                  <li>• ピラティスK 大宮店（13,420円〜）</li>
                  <li>• the SILK 大宮店（月4回 15,280円）</li>
                  <li>• La pilates 大宮店（月1回 12,000円）</li>
                </ul>
              </div>
              <div className="border-2 border-warm-300 rounded-lg p-6 text-center">
                <h3 className="text-lg font-bold text-warm-900 mb-2">予算 22,000円〜</h3>
                <p className="text-3xl font-bold text-warm-800 mb-4">月4回</p>
                <p className="text-sm text-warm-600 mb-4">
                  完全プライベートレッスンです。短期集中で成果を目指したい方向けです。
                </p>
                <ul className="text-sm text-warm-700 space-y-1">
                  <li>• La pilates 大宮店（月4回 40,000円）</li>
                  <li>• EIGHT 大宮（月4回 22,000円）</li>
                  <li>• luluto 大宮店（月4回 38,400円）</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* How to Choose */}
        <section className="py-16 bg-warm-50" id="how-to-choose">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">
              失敗しないピラティススタジオの選び方
            </h2>
            <div className="space-y-8">
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <div className="flex items-center mb-4">
                  <span className="bg-warm-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">1</span>
                  <h3 className="text-xl font-bold text-warm-900">目的を明確にする</h3>
                </div>
                <p className="text-warm-600 leading-relaxed">
                  まずは自分がピラティスで何を達成したいのかを明確にすることをおすすめします。ダイエット、姿勢改善、体幹強化、リラックスなど、目的によって最適なスタジオやプログラムは変わります。目的を明確にしておくと、スタジオを選びやすくなります。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <div className="flex items-center mb-4">
                  <span className="bg-warm-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">2</span>
                  <h3 className="text-xl font-bold text-warm-900">予算を決める</h3>
                </div>
                <p className="text-warm-600 leading-relaxed">
                  大宮エリアの料金相場は月4回で9,625円〜15,400円程度です。無理なく継続できる予算を決めることをおすすめします。料金だけでなく、入会金やマット・ウェアのレンタル料などもご確認ください。長く続けるためには、金銭的な負担が少ないことも大切です。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <div className="flex items-center mb-4">
                  <span className="bg-warm-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">3</span>
                  <h3 className="text-xl font-bold text-warm-900">体験レッスンに行く</h3>
                </div>
                <p className="text-warm-600 leading-relaxed">
                  気になるスタジオを2-3つピックアップしたら、必ず体験レッスンに行くことをおすすめします。スタジオの雰囲気、インストラクターとの相性、設備の充実度などは実際に行ってみないとわかりません。ピラティスK・the SILK・Pilates Mee・24/7ピラティスは体験が無料、luluto は平日1,000円、La pilates は3,000円です。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <div className="flex items-center mb-4">
                  <span className="bg-warm-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">4</span>
                  <h3 className="text-xl font-bold text-warm-900">通いやすさを確認する</h3>
                </div>
                <p className="text-warm-600 leading-relaxed">
                  通いにくい場所にあるスタジオは、継続が難しくなります。大宮駅はJR京浜東北線・埼京線・東武野田線が利用でき、さいたま市の中心エリアです。ルミネ大宮や大宮駅周辺の商業施設も充実しているので、レッスン前後のお買い物も楽しめます。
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
              本ページでは、大宮のおすすめピラティススタジオについてご紹介しました。
            </p>
            <p className="text-warm-600 leading-relaxed mb-6">
              本ページでは、大宮に数多くあるピラティススタジオから選んだスタジオを掲載しています。スタジオ選びの際の候補としてご活用ください。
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
              ピラティスK・the SILK・Pilates Mee・24/7ピラティスは体験が無料です。<br />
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
              <AreaModifierSections studios={studios} areaName="大宮" />
      </main>

      {/* AIスタジオ相談（遅延ロード・エリア自動セット） */}
      <ConsultantSection areaKey="omiya" areaName="大宮" />

      {/* g1-link-202609 */}

      <div className="my-8 bg-white border border-warm-200 p-5">

        <p className="text-xs text-warm-400 uppercase tracking-[0.15em] mb-2">店舗別ガイド</p>

        <p className="text-sm text-warm-700 font-light leading-relaxed mb-3">このエリアの店舗別に料金・体験レッスン・アクセスを整理した詳細ページがあります。</p>

        <div className="flex flex-wrap gap-2">

          <Link href="/brands/the-silk-omiya/" className="text-xs text-warm-800 border border-warm-300 bg-white px-3 py-1.5 hover:border-warm-500 transition-colors">the SILK 大宮店の料金・体験を見る</Link>

        </div>

      </div>


      <RelatedAreas currentSlug="omiya" />
      <SiteFooter />
      <Script src="https://unpkg.com/lucide@latest" strategy="lazyOnload" />
    </>
  )
}

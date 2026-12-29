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
  alternates: { canonical: 'https://biyori-pilates.com/area/asagaya/' },
  title: '阿佐ヶ谷のピラティス｜初心者可・無料体験で選ぶ料金比較',
  description: '阿佐ヶ谷エリアでおすすめのピラティススタジオを料金・無料体験・マシン対応で比較しています。初心者向けの選び方、駅近スタジオ、体験レッスンの有無までわかります。',
  keywords: 'ピラティス,阿佐ヶ谷,南阿佐ヶ谷,東京,杉並区,スタジオ,おすすめ,マシンピラティス,体験レッスン,料金,比較',
}

const studios = [
  {
    name: 'zen place pilates 阿佐ヶ谷',
    officialUrl: 'https://t.felmat.net/fmcl?ak=T98993.1.K142573W.U1357808',
    image: '/images/studios/zen-place-pilates.webp',
    price: '月4回 9,625円〜',
    trial: 'マットグループ初回体験 500円（2027年1月の体験キャンペーン・通常最大3,300円）／2026-12-29公式確認',
    features: ['男女共用', '10代〜80代まで', '全国150店舗他店利用', '窓の外に欅の木'],
    description: '全国展開の大手ピラティススタジオです。東京メトロ南阿佐ヶ谷駅2a・2b出口徒歩4分、JR中央線・総武線阿佐ヶ谷駅南口徒歩8分です。窓の外に見える欅の木が美しい、緑いっぱいの明るく開放的なスタジオです。10代から80代まで幅広い年齢層が通い、男性も可能です。マットグループ、マシン（リフォーマー）グループ、プライベートのレッスンがあり、様々な流派の資格を持つエデュケーターが在籍しています。医療機関も推奨している質の高いレッスンでいつまでもアクティブに人生を愉しめます。',
    access: '東京メトロ南阿佐ヶ谷駅2a・2b出口徒歩4分、JR阿佐ヶ谷駅南口徒歩8分',
    address: '東京都杉並区阿佐ヶ谷南3丁目1-29 堀野ビル4階',
    popularPlan: {
      name: 'マットグループ月4（グレード02）',
      description: 'マットグループレッスン月4回です。全国150店舗どこでも受講可能',
      price: '9,625円/月（税込）',
    },
    options: [
      'フリープラン（回数無制限）グレード02: 14,960円/月',
      'デイフリー（平日昼のみ無制限）グレード02: 11,968円/月',
      'マットグループ月6 グレード02: 13,200円/月',
      'リフォーマーグループRG4（月4回）: 15,400円/月',
      'マット&マシングループMM22（各2回）: 12,650円/月',
      'プライベート月4 グレード02: 33,880円/月',
    ],
    userProfile: {
      ageRange: '10代〜80代まで幅広い',
      purpose: ['運動不足解消', '姿勢改善', '自律神経調整', 'パフォーマンス向上'],
    },
    basicInfo: {
      hours: '平日7:15-21:35 / 土日祝7:15-20:55',
      closed: '不定休',
      facilities: ['ロッカー', '更衣室（男女別）', 'ウォーターサーバー', 'ピラティス専用マシン完備', '駐輪場（ビル裏手）'],
    },
  },
  {
    name: '阿佐ヶ谷駅前まるはなピラティス',
    image: '/images/studios/maruhana-pilates-asagaya.webp',
    price: 'パーソナル 月4回 31,500円（単発 9,000円）',
    trial: '体験レッスン（50分）5,000円',
    features: ['マシン専門', 'パーソナル', '貸切プライベート空間', '駅徒歩2分'],
    description: 'JR阿佐ヶ谷駅より徒歩2分、東京メトロ丸ノ内線南阿佐ヶ谷駅より徒歩9分のマシン専門ピラティススタジオです。リフォーマーを使用したパーソナルトレーニングで効率的にダイエットができます。貸切のプライベート空間で初心者さんも安心の笑顔あふれるスタジオです。マシン専門なので、正しいフォームで効率的にエクササイズでき、一人ひとりに合わせた丁寧な指導が受けられます。',
    access: 'JR阿佐ヶ谷駅より徒歩2分、丸の内線南阿佐ヶ谷駅より徒歩9分',
    address: '東京都杉並区阿佐谷南2-21-10 ティラ201',
    popularPlan: {
      name: '月4回プラン（60分×4回）',
      description: 'リフォーマーを使用したマンツーマン指導',
      price: '31,500円',
    },
    options: ['単発 9,000円', '4回（有効期限1か月）31,500円', '4回（有効期限2か月）33,000円', '16回（有効期限4か月）120,000円', '入会金 10,000円（体験当日の契約で免除）'],
    userProfile: {
      ageRange: '20代〜60代が中心',
      purpose: ['ダイエット', 'ボディメイク', '姿勢改善', '運動不足解消'],
    },
    basicInfo: {
      hours: '8:30〜17:00',
      closed: '祝日',
      facilities: ['リフォーマー', 'ロッカー', '更衣室', '貸切スペース'],
    },
  },
  {
    name: 'マシンピラティススタジオRintosull阿佐ヶ谷店',
    officialUrl: 'https://af.moshimo.com/af/c/click?a_id=5718892&p_id=5919&pc_id=16494&pl_id=75683',
    image: '/images/studios/rintosull.webp',
    price: '月4回 8,800円〜',
    trial: '体験会 0円',
    features: ['女性専用', 'LAVAグループ', 'マシン25台', '初心者歓迎'],
    description: 'LAVAから生まれたマシンピラティススタジオです。女性専用なので安心して通えます。ピラティスマシン25台くらいあるクラスで、設備が充実しています。初心者でも安心して通えるスタジオです。インストラクターが丁寧に指導してくれるので、運動経験がない方でも安心して始められます。予約も取りやすく、思い立った時に運動できる環境が整っています。',
    access: '阿佐ヶ谷駅南口 徒歩3分',
    address: '東京都杉並区阿佐谷南1-36-15 レオ第11ビル2F',
    popularPlan: {
      name: '月4回プラン',
      description: '女性専用のマシンピラティスレッスン',
      price: '月4回 8,800円（税込）',
    },
    options: ['月4回 8,800円', '2店舗通い放題 13,800円', '全店通い放題 16,800円', '別途 運営管理費 月680円（税込）'],
    userProfile: {
      ageRange: '20代〜50代が中心',
      genderRatio: '女性専用',
      purpose: ['ボディメイク', 'ダイエット', '姿勢改善', '運動不足解消'],
    },
    basicInfo: {
      hours: '月〜金 8:50〜22:20 / 土祝 7:20〜19:40',
      closed: '毎週日曜・第4木曜',
      facilities: ['ピラティスマシン25台', 'ロッカー', '更衣室'],
    },
  },
  {
    name: 'ASAGAYA GRAND PILATES',
    image: '/images/studios/asagaya-grand-pilates.webp',
    price: '月4回 13,310円〜',
    trial: '体験レッスン グループ 1,100円／プライベート 3,300円',
    features: ['マシンピラティス専門', '2026年1月フロント変更', '駅近', '設備充実'],
    description: 'マシンピラティス専門スタジオです。2026年1月からチェックイン、お支払い場所が変更となり、2階正面玄関左側のフロントで手続きを行うようになりました。これまでは岩盤浴専用フロントでしたが、ピラティスの手続きもこちらで行うようになり、より便利になりました。マシンピラティス専門なので、正しいフォームで効率的にエクササイズでき、初心者でも安心して通えます。',
    access: '阿佐ヶ谷駅 徒歩5分・南阿佐ヶ谷駅 徒歩5分',
    address: '東京都杉並区阿佐谷南1-36-4 三幸ビル2F',
    popularPlan: {
      name: '月4回プラン',
      description: '最大8名のマシンピラティスのグループレッスンです。',
      price: '月4回 13,310円',
    },
    options: ['月8回 21,780円／フリー 32,670円', 'プライベート 月2回 18,150円／月4回 35,330円／都度 9,680円', '施設利用料 月550円', '入会金 11,000円・登録料 3,300円（体験当日の入会で免除）'],
    userProfile: {
      ageRange: '20代〜60代が中心',
      purpose: ['ボディメイク', '姿勢改善', '運動不足解消', 'リフレッシュ'],
    },
    basicInfo: {
      hours: '平日 9:30〜21:30 / 土日 8:00〜17:00',
      closed: '毎週月曜',
      facilities: ['マシンピラティス専門', 'ロッカー', '更衣室', '岩盤浴併設'],
    },
  },
  {
    name: 'zen place pilates 荻窪（近隣エリア）',
    officialUrl: 'https://t.felmat.net/fmcl?ak=T98993.1.K142573W.U1357808',
    image: '/images/studios/zen-place-pilates.webp',
    price: '月4回 10,450円〜',
    trial: 'マットグループ初回体験 500円（2027年1月の体験キャンペーン・通常最大3,300円）／2026-12-29公式確認',
    features: ['男女共用', '2024年11月拡張移転', '全国150店舗他店利用', '荻窪駅徒歩5分'],
    description: '全国展開の大手ピラティススタジオです。阿佐ヶ谷から中央線で1駅の荻窪駅北口・西口から徒歩5分です。2024年11月30日に拡張移転し、大きな窓から光の入る開放的なスタジオになりました。10代から80代まで幅広い年齢層が通い、男性も可能です。マットグループ、マシン（リフォーマー）グループ、プライベートのレッスンがあります。全国150店舗がすべて利用可能で、阿佐ヶ谷・荻窪・高円寺の各店舗を自由に使い分けられます。',
    access: 'JR中央線・総武線荻窪駅北口・西口徒歩5分（阿佐ヶ谷から中央線で1駅）',
    address: '東京都杉並区天沼3丁目5-4 MS荻窪ビル4階',
    popularPlan: {
      name: 'マットグループ月4',
      description: 'マットグループレッスン月4回です。全国150店舗どこでも受講可能',
      price: '10,450円/月（税込）',
    },
    options: [
      'フリープラン（回数無制限）: 16,940円/月',
      'デイフリー（平日昼のみ無制限）: 13,552円/月',
      'マットグループ月6: 14,520円/月',
      'リフォーマーグループRG4（月4回）: 15,400円/月',
      'プライベート月4: 38,280円/月',
    ],
    userProfile: {
      ageRange: '10代〜80代まで幅広い',
      purpose: ['運動不足解消', '姿勢改善', '健康維持', 'リフレッシュ'],
    },
    basicInfo: {
      hours: '平日8:00-20:55 / 土日祝8:00-19:40',
      closed: '不定休',
      facilities: ['ロッカー', '更衣室（男女別）', 'ウォーターサーバー', 'ピラティス専用マシン完備'],
    },
  },
  {
    name: 'Pilates Mee阿佐ヶ谷店',
    officialUrl: 'https://t.felmat.net/fmcl?ak=F10273P.1.9146255O.U1357808',
    image: '/images/studios/pilates-mee.webp',
    price: 'セミパーソナル月4回 19,800円 / パーソナル月4回 39,600円（税込）',
    priceList: ['体験レッスン無料', 'セミパーソナル：月2回 11,000円／月4回 19,800円／通い放題 37,500円（税込）', 'パーソナル：月2回 22,000円／月4回 39,600円／月8回 70,400円（税込）'],
    trial: '体験レッスン無料',
    features: ['女性専用', 'マシンピラティス専門', '最大3名セミパーソナル＋完全パーソナル'],
    description: '女性専用のマシンピラティス専門スタジオです。1セッション最大3名のセミパーソナル形式で、グループより手厚くパーソナルより通いやすい価格帯が特徴です。阿佐ヶ谷駅から徒歩3分です。',
    access: '阿佐ヶ谷駅 徒歩3分',
    address: '〒166-0001 東京都杉並区阿佐谷北１丁目２９−１６ 杉野ビル202',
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
    answer: '問題ありません。阿佐ヶ谷エリアのピラティススタジオのほとんどが初心者向けのレッスンを用意しています。「まるはなピラティス」は貸切プライベート空間、「Rintosull阿佐ヶ谷店」も初心者歓迎で、運動が苦手な方でも安心して始められます。',
  },
  {
    question: 'マットピラティスとマシンピラティスの違いは？',
    answer: 'マットピラティスは自重を使ったエクササイズで、マシンピラティスは専用マシン（リフォーマーなど）を使ったトレーニングです。マシンは負荷を調整しやすく、初心者におすすめです。阿佐ヶ谷エリアでは「Classical Pilates Tokyo」がGRATZ社製マシン10種類以上を完備し、本格的なマシンピラティスを体験できます。',
  },
  {
    question: '阿佐ヶ谷のピラティススタジオの料金相場は？',
    answer: '阿佐ヶ谷エリアのピラティススタジオの料金相場は、グループレッスンの月4回で8,800円〜13,310円です。Rintosull阿佐ヶ谷店が8,800円、zen place pilates 阿佐ヶ谷のマットグループが9,625円（グレード02）、ASAGAYA GRAND PILATESが13,310円です。パーソナルの月4回は31,500円（まるはなピラティス）からです（各公式・2026年12月27日確認）。',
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
    answer: '基本的には、動きやすい服装（Tシャツ、レギンスなど）と飲み物があれば問題ありません。マットやタオルは、スタジオでレンタルできる場合が一般的です。zen place pilatesのマットグループの体験レッスンは500円（2027年1月のキャンペーン価格）で受けられます。詳細は各スタジオの体験レッスン案内でご確認ください。',
  },
  {
    question: 'ピラティスとヨガの違いは何ですか？',
    answer: 'ピラティスは体幹（コア）を鍛えることに特化したエクササイズです。ヨガは柔軟性と精神的なリラックスを重視します。ピラティスは筋力強化、ヨガは心身のバランスを整えることが主な目的です。目的に合わせてお選びください。',
  },
  {
    question: 'ピラティスで肩こりや腰痛は改善しますか？',
    answer: '改善が期待できます。ピラティスは姿勢改善に効果的で、正しい姿勢を身につけることで肩こりや腰痛の根本原因を解消できます。デスクワークが多い方や立ち仕事の方にもおすすめです。',
  },
  {
    question: 'ピラティスはどのくらいで効果が出ますか？',
    answer: 'ピラティスの効果を実感し始めるのは、2ヶ月を過ぎた頃が目安とされています。すぐに変化が表れなくても、最低2ヶ月は継続することをおすすめします。',
  },
  {
    question: 'パーソナルとグループ、どちらがおすすめですか？',
    answer: 'それぞれに利点があります。パーソナルは一人ひとりに合わせた指導で効果が出やすく、阿佐ヶ谷なら「まるはなピラティス」が貸切空間で人気です。グループは料金を抑えやすく、ほかの参加者と一緒に続けられる点が利点です。まずは体験レッスンで両方を試すことをおすすめします。',
  },
]

export default function AsagayaAreaPage() {
  return (
    <>
      <FAQSchema faqs={faqs} />
      <Navigation />
      <BreadcrumbSchema items={[
        { name: 'ホーム', url: 'https://biyori-pilates.com/' },
        { name: '地域別', url: 'https://biyori-pilates.com/area/' },
        { name: '阿佐ヶ谷', url: 'https://biyori-pilates.com/area/asagaya/' },
      ]} />

      <main className="pt-20 bg-white">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-warm-50 to-warm-100 py-12 md:py-16">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="text-warm-400 text-xs mb-2">更新日 @2026年12月27日</p>
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-warm-900 mb-4">
              ピラティス阿佐ヶ谷おすすめ6選<br className="hidden md:block" />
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
              <span className="text-warm-600">阿佐ヶ谷</span>
            </nav>
          </div>
        </section>

        <section className="py-8 bg-white" id="quick-table"><div className="max-w-5xl mx-auto px-6 lg:px-8"><h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-4 text-center">阿佐ヶ谷のピラティス早見表（料金・体験・場所）</h2><div className="bg-warm-50 border-l-4 border-warm-700 p-4 mb-5 text-sm text-warm-800 leading-relaxed space-y-2"><p className="font-bold">料金の答え（2026年12月27日に各公式ページで確認）</p><p>グループレッスンの月4回は、<strong>Rintosull阿佐ヶ谷店の8,800円</strong>（女性専用・税込）が掲載店で最も低く、zen place pilates 阿佐ヶ谷が9,625円から（男女可）、ASAGAYA GRAND PILATES が13,310円です。</p><p>パーソナルの月4回は、<strong>まるはなピラティスの31,500円</strong>から、最大3名のセミパーソナルは Pilates Mee が19,800円です。体験は Rintosull と Pilates Mee が0円です。</p></div>
          <div className="overflow-x-auto"><table className="w-full min-w-[760px] text-sm border-collapse"><thead><tr className="bg-warm-800 text-white"><th className="px-4 py-3 text-left whitespace-nowrap">スタジオ</th><th className="px-4 py-3 text-left whitespace-nowrap">体験</th><th className="px-4 py-3 text-left whitespace-nowrap">月額・回数の料金</th><th className="px-4 py-3 text-left whitespace-nowrap">形式</th><th className="px-4 py-3 text-left whitespace-nowrap">場所・営業時間</th></tr></thead><tbody>
            <tr className="border-b border-warm-200"><td className="px-4 py-3 font-medium">Rintosull阿佐ヶ谷店</td><td className="px-4 py-3">体験会 0円</td><td className="px-4 py-3">月4回 8,800円／2店舗通い放題 13,800円／全店通い放題 16,800円（税込）。別に運営管理費 月680円</td><td className="px-4 py-3">マシンのグループ・女性専用</td><td className="px-4 py-3">阿佐ヶ谷駅南口 徒歩3分／月〜金 8:50〜22:20・土祝 7:20〜19:40</td></tr>
            <tr className="border-b border-warm-200 bg-warm-50"><td className="px-4 py-3 font-medium">zen place pilates 阿佐ヶ谷</td><td className="px-4 py-3">マット 500円／マシン 1,000円（2027年1月のキャンペーン価格）</td><td className="px-4 py-3">月4回 9,625円〜（税込）</td><td className="px-4 py-3">マット・マシンのグループ、プライベート・男女可</td><td className="px-4 py-3">南阿佐ヶ谷駅 徒歩4分・阿佐ヶ谷駅 徒歩8分／平日 7:15〜21:35・土日祝 7:15〜20:55</td></tr>
            <tr className="border-b border-warm-200"><td className="px-4 py-3 font-medium">ASAGAYA GRAND PILATES</td><td className="px-4 py-3">グループ 1,100円／プライベート 3,300円</td><td className="px-4 py-3">月4回 13,310円／月8回 21,780円／フリー 32,670円。別に施設利用料 月550円</td><td className="px-4 py-3">マシンのグループ（最大8名）とプライベート</td><td className="px-4 py-3">阿佐ヶ谷駅・南阿佐ヶ谷駅 徒歩5分／平日 9:30〜21:30・土日 8:00〜17:00、月曜休み</td></tr>
            <tr className="border-b border-warm-200 bg-warm-50"><td className="px-4 py-3 font-medium">Pilates Mee阿佐ヶ谷店</td><td className="px-4 py-3">0円</td><td className="px-4 py-3">セミパーソナル 月2回 11,000円／月4回 19,800円、パーソナル 月2回 22,000円／月4回 39,600円（税込）</td><td className="px-4 py-3">マシン・最大3名のセミパーソナルとパーソナル・女性専用</td><td className="px-4 py-3">阿佐ヶ谷駅 徒歩3分／9:00〜21:15</td></tr>
            <tr className="border-b border-warm-200"><td className="px-4 py-3 font-medium">まるはなピラティス</td><td className="px-4 py-3">50分 5,000円</td><td className="px-4 py-3">月4回 31,500円／単発 9,000円</td><td className="px-4 py-3">マシンのパーソナル</td><td className="px-4 py-3">阿佐ヶ谷駅 徒歩2分／8:30〜17:00</td></tr>
            <tr className="border-b border-warm-200 bg-warm-50"><td className="px-4 py-3 font-medium">zen place pilates 荻窪（近隣）</td><td className="px-4 py-3">マット 500円／マシン 1,000円（2027年1月のキャンペーン価格）</td><td className="px-4 py-3">月4回 10,450円〜（税込）</td><td className="px-4 py-3">マット・マシンのグループ、プライベート・男女可</td><td className="px-4 py-3">荻窪駅 徒歩5分／平日 8:00〜20:55・土日祝 8:00〜19:40</td></tr>
          </tbody></table></div>
          <p className="text-xs text-warm-500 mt-3 leading-relaxed">出典：<a href="https://rintosull.jp/shop/tokyo/asagaya/" target="_blank" rel="noopener noreferrer" className="underline">Rintosull阿佐ヶ谷店</a>／<a href="https://www.zenplace.co.jp/studios/pilates-asagaya" target="_blank" rel="noopener noreferrer" className="underline">zen place 阿佐ヶ谷</a>／<a href="https://grandpilates.jp/price/" target="_blank" rel="noopener noreferrer" className="underline">ASAGAYA GRAND PILATES 料金</a>／<a href="https://m-pilates.com/shop/tokyo/asagaya/" target="_blank" rel="noopener noreferrer" className="underline">Pilates Mee阿佐ヶ谷店</a>／<a href="https://maruhana-studio.com/" target="_blank" rel="noopener noreferrer" className="underline">まるはなピラティス</a>／<a href="https://www.zenplace.co.jp/studios/pilates-ogikubo" target="_blank" rel="noopener noreferrer" className="underline">zen place 荻窪</a>（いずれも2026年12月27日確認）</p></div></section>
        <TableOfContents areaName="阿佐ヶ谷" studioNames={[...studios].sort((a,b)=>(((b as any).officialUrl||'').includes('felmat')?1:0)-(((a as any).officialUrl||'').includes('felmat')?1:0)).map((s) => s.name)} />

        {/* Introduction */}
        <section className="py-12 bg-white">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="text-warm-600 leading-relaxed mb-8">
              本ページでは、阿佐ヶ谷・南阿佐ヶ谷エリアでおすすめのピラティススタジオ6選をまとめました。
            </p>
            <div className="bg-warm-50 border-l-4 border-warm-400 p-6 mb-8">
              <h2 className="text-lg font-bold text-warm-900 mb-4">このような方におすすめです</h2>
              <ul className="space-y-2 text-warm-700">
                <li className="flex items-start">
                  <span className="text-warm-400 mr-2">✓</span>
                  <span>阿佐ヶ谷・南阿佐ヶ谷でピラティススタジオを探している</span>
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
                  <span>JR中央線・総武線や丸ノ内線で通いやすいスタジオがいい</span>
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

        <PriceComparisonTable studios={studios} areaName="阿佐ヶ谷" />

        {/* Studios List */}
        <section className="py-16 bg-warm-50" id="studios">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">
              阿佐ヶ谷・南阿佐ヶ谷のおすすめピラティススタジオ6選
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
              阿佐ヶ谷のピラティス料金相場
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
                    <td className="px-4 py-3">8,800円〜13,310円</td>
                  </tr>
                  <tr className="border-b border-warm-200 bg-warm-50">
                    <td className="px-4 py-3 font-medium">パーソナルレッスン</td>
                    <td className="px-4 py-3">月4回 31,500円〜39,600円</td>
                  </tr>
                  <tr className="border-b border-warm-200">
                    <td className="px-4 py-3 font-medium">体験レッスン</td>
                    <td className="px-4 py-3">0円〜5,000円</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="text-warm-600 mt-4 text-sm leading-relaxed">
              阿佐ヶ谷は住宅地としての人気が高く、地元在住の方が徒歩や自転車で通えるスタジオが充実しています。繁華街ほど料金は高くなく、かつ都心へのアクセスも良いバランスの取れたエリアです。平日昼間のクラスは比較的空いている傾向があります。近隣の高円寺エリアと比較検討する方も多いので、両エリアの体験レッスンを受けてみるのも賢い選び方です。
            </p>
          </div>
        </section>

        {/* Cautions Section */}
        <section className="py-16 bg-warm-50" id="cautions">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">
              阿佐ヶ谷でスタジオを選ぶ際の注意点
            </h2>
            <div className="space-y-6">
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">東京メトロ南阿佐ヶ谷駅2a・2b出口徒歩4分、JR阿佐ヶ谷駅からのルートは事前に確認を</h3>
                <p className="text-warm-600 leading-relaxed">
                  阿佐ヶ谷エリアのスタジオは東京メトロ南阿佐ヶ谷駅2a・2b出口徒歩4分、JR阿佐ヶ谷駅周辺が中心です。駅の出口によってスタジオまでの距離が変わることがあるため、初めて訪れる際はGoogleマップで経路を確認し、余裕を持って到着できるようにすることをおすすめします。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">住宅地ならではの予約の特徴を把握</h3>
                <p className="text-warm-600 leading-relaxed">
                  阿佐ヶ谷は住宅地のため、主婦・ママ層が多い平日午前中と、仕事帰りの平日夜が予約のピークタイムです。土日は意外と空いているスタジオも多いので、比較的空いている時間帯を把握しておくと通いやすくなります。子連れ可のクラスがあるスタジオもあるので、お子さまがいる方はご確認ください。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">料金プランの種類と契約条件をしっかり比較</h3>
                <p className="text-warm-600 leading-relaxed">
                  阿佐ヶ谷エリアのスタジオは月額制・回数券制・チケット制など料金プランが多様です。入会キャンペーンを利用する場合は最低契約期間（通常3〜6ヶ月）が設定されることが多いので、自分のライフスタイルに合った期間かどうかをご確認ください。レッスン前日〜当日のキャンセル規定もスタジオごとに異なるため、事前にご確認ください。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">近隣エリアのスタジオもあわせて比較する</h3>
                <p className="text-warm-600 leading-relaxed">
                  阿佐ヶ谷エリアだけでなく、近隣の<Link href="/area/koenji/" className="text-warm-700 underline hover:text-warm-900">高円寺</Link>、<Link href="/area/ogikubo/" className="text-warm-700 underline hover:text-warm-900">荻窪</Link>、<Link href="/area/nishi-ogikubo/" className="text-warm-700 underline hover:text-warm-900">西荻窪</Link>エリアにもピラティススタジオがあります。通勤経路や生活圏に合わせて複数エリアのスタジオを比較すると、より自分に合ったスタジオが見つかる可能性が高まります。エリアをまたいで通い放題が使えるチェーン店もご検討ください。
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
                  <strong>阿佐ヶ谷エリアの豆知識：</strong>阿佐ヶ谷は地元の方が徒歩や自転車で通うケースが多いエリアです。自転車の方はスタジオ近くの駐輪スペースの有無をご確認ください。近場なら荷物も最小限で済むので、気軽に続けやすいのが阿佐ヶ谷の良さです。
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
                  グループレッスンの月4回が8,800円〜10,450円のスタジオです。費用を抑えたい方におすすめです。
                </p>
                <ul className="space-y-2 text-sm">
                  <li className="text-warm-700">• Rintosull阿佐ヶ谷店（月4回 8,800円）</li>
                  <li className="text-warm-700">• zen place pilates 阿佐ヶ谷（月4回 9,625円〜）</li>
                  <li className="text-warm-700">• zen place pilates 荻窪（月4回 10,450円〜）</li>
                </ul>
              </div>
              <div className="border border-warm-200 rounded-lg p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-warm-900 mb-4">マシン完備</h3>
                <p className="text-warm-600 text-sm mb-4">
                  本格的なマシンピラティスを学びたい方におすすめです。GRATZ社製マシンやリフォーマー完備のスタジオです。
                </p>
                <ul className="space-y-2 text-sm">
                  <li className="text-warm-700">• Classical Pilates Tokyo（GRATZ社製10種以上）</li>
                  <li className="text-warm-700">• まるはなピラティス（リフォーマー専門）</li>
                  <li className="text-warm-700">• Rintosull 阿佐ヶ谷店（マシン25台）</li>
                </ul>
              </div>
              <div className="border border-warm-200 rounded-lg p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-warm-900 mb-4">駅近・好アクセス</h3>
                <p className="text-warm-600 text-sm mb-4">
                  JR阿佐ヶ谷駅・丸ノ内線南阿佐ヶ谷駅から徒歩圏内です。仕事帰りや休日にも通いやすい立地です。
                </p>
                <ul className="space-y-2 text-sm">
                  <li className="text-warm-700">• まるはなピラティス（阿佐ヶ谷駅徒歩2分）</li>
                  <li className="text-warm-700">• Classical Pilates Tokyo（阿佐ヶ谷駅徒歩3分）</li>
                  <li className="text-warm-700">• zen place pilates 阿佐ヶ谷（南阿佐ヶ谷駅徒歩4分）</li>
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
                  グループレッスンが中心です。手軽に始めたい方向けです。
                </p>
                <ul className="text-sm text-warm-700 space-y-1">
                  <li>• zen place pilates 阿佐ヶ谷（9,625円〜）</li>
                </ul>
              </div>
              <div className="border-2 border-warm-500 rounded-lg p-6 text-center bg-warm-50">
                <div className="inline-block bg-warm-800 text-white text-xs px-3 py-1 rounded-full mb-2">人気</div>
                <h3 className="text-lg font-bold text-warm-900 mb-2">予算 10,000〜16,000円</h3>
                <p className="text-3xl font-bold text-warm-800 mb-4">月4回</p>
                <p className="text-sm text-warm-600 mb-4">
                  マシン完備のスタジオです。グループ・セミパーソナルです。
                </p>
                <ul className="text-sm text-warm-700 space-y-1">
                  <li>• zen place pilates 荻窪（10,450円〜）</li>
                  <li>• リフォーマーグループ（15,400円）</li>
                </ul>
              </div>
              <div className="border-2 border-warm-300 rounded-lg p-6 text-center">
                <h3 className="text-lg font-bold text-warm-900 mb-2">予算 20,000円〜</h3>
                <p className="text-3xl font-bold text-warm-800 mb-4">月4回</p>
                <p className="text-sm text-warm-600 mb-4">
                  パーソナルレッスンです。短期集中で成果を目指したい方向けです。
                </p>
                <ul className="text-sm text-warm-700 space-y-1">
                  <li>• まるはなピラティス（パーソナル）</li>
                  <li>• Classical Pilates Tokyo（プライベート）</li>
                  <li>• zen place プライベート月4（33,880円〜）</li>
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
                  まずは自分がピラティスで何を達成したいのかを明確にすることをおすすめします。ダイエット、姿勢改善、体幹強化、リラックスなど、目的によって最適なスタジオやプログラムは変わります。阿佐ヶ谷エリアでは、本格派なら「Classical Pilates Tokyo」、ダイエット目的なら「まるはなピラティス」など、目的に合ったスタジオ選びがポイントです。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <div className="flex items-center mb-4">
                  <span className="bg-warm-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">2</span>
                  <h3 className="text-xl font-bold text-warm-900">予算を決める</h3>
                </div>
                <p className="text-warm-600 leading-relaxed">
                  阿佐ヶ谷エリアの掲載店のグループは月4回8,800円〜13,310円です（2026年12月27日 各公式）。無理なく継続できる予算を決めることをおすすめします。料金だけでなく、入会金やマット・ウェアのレンタル料などもご確認ください。長く続けるためには、金銭的な負担が少ないことも大切です。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <div className="flex items-center mb-4">
                  <span className="bg-warm-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">3</span>
                  <h3 className="text-xl font-bold text-warm-900">体験レッスンに行く</h3>
                </div>
                <p className="text-warm-600 leading-relaxed">
                  気になるスタジオを2-3つピックアップしたら、必ず体験レッスンに行くことをおすすめします。スタジオの雰囲気、インストラクターとの相性、設備の充実度などは実際に行ってみないとわかりません。zen place pilatesのマットグループは500円（2027年1月のキャンペーン価格）で体験できるので、体験レッスンをご利用ください。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <div className="flex items-center mb-4">
                  <span className="bg-warm-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">4</span>
                  <h3 className="text-xl font-bold text-warm-900">通いやすさを確認する</h3>
                </div>
                <p className="text-warm-600 leading-relaxed">
                  通いにくい場所にあるスタジオは、継続が難しくなります。阿佐ヶ谷はJR中央線・総武線と丸ノ内線が利用でき、七夕まつりの街として知られる杉並区の人気エリアです。駅から近いスタジオを選ぶと、仕事帰りやお出かけついでにも通えて便利です。中央線沿線の荻窪のスタジオも1駅で行けるので、zen place pilatesの全国150店舗他店利用なら各店舗を自由に使い分けられます。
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
              本ページでは、阿佐ヶ谷・南阿佐ヶ谷エリアのおすすめピラティススタジオについてご紹介しました。
            </p>
            <p className="text-warm-600 leading-relaxed mb-6">
              七夕まつりの街として知られる阿佐ヶ谷は、JR中央線・総武線と丸ノ内線が利用でき、杉並区でも特に通いやすいエリアです。クラシカルピラティス専門の「Classical Pilates Tokyo」、マシン専門パーソナルの「まるはなピラティス」、全国150店舗他店利用の「zen place pilates」など、個性豊かなスタジオが揃っています。
            </p>
            <p className="text-warm-600 leading-relaxed mb-6">
              本ページでは、阿佐ヶ谷エリアのピラティススタジオから選んだスタジオを掲載しています。スタジオ選びの際の候補としてご活用ください。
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
              掲載店の体験レッスンは0円〜5,000円です。<br />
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
                <Link href="/area/koenji/" className="inline-block bg-white border border-warm-200 rounded-full px-4 py-2 text-sm text-warm-700 hover:border-warm-400 hover:text-warm-900 transition">高円寺</Link>
                <Link href="/articles/pilates-ryokin-hakusho/" className="inline-block bg-white border border-warm-200 rounded-full px-4 py-2 text-sm text-warm-700 hover:border-warm-400 hover:text-warm-900 transition">全国ピラティス料金白書2026</Link>
              </div>
            </div>
          </div>
        </section>


      {/* AIスタジオ相談（遅延ロード・エリア自動セット） */}
      <ConsultantSection areaKey="asagaya" areaName="阿佐ヶ谷" />

                  {/* g1-link-202607 */}
            <div className="my-8 bg-white border border-warm-200 p-5">
              <p className="text-xs text-warm-400 uppercase tracking-[0.15em] mb-2">店舗別ガイド</p>
              <p className="text-sm text-warm-700 font-light leading-relaxed mb-3">このエリアの店舗別に料金・体験レッスン・アクセスを整理した詳細ページがあります。</p>
              <div className="flex flex-wrap gap-2">
                <Link href="/brands/rintosull-asagaya/" className="text-xs text-warm-800 border border-warm-300 bg-white px-3 py-1.5 hover:border-warm-500 transition-colors">マシンピラティススタジオRintosull阿佐ヶ谷店の料金・体験を見る</Link>
              </div>
            </div>
      <RelatedAreas currentSlug="asagaya" />
      <SiteFooter />
      <Script src="https://unpkg.com/lucide@latest" strategy="lazyOnload" />
    </>
  )
}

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
  alternates: { canonical: 'https://biyori-pilates.com/area/nishi-ogikubo/' },
  title: '西荻窪のピラティス｜初心者可・無料体験で選ぶ料金比較',
  description: '西荻窪エリアでおすすめのピラティススタジオを料金・無料体験・マシン対応で比較しています。初心者向けの選び方、駅近スタジオ、体験レッスンの有無までわかります。',
  keywords: 'ピラティス,西荻窪,東京,杉並区,スタジオ,おすすめ,マシンピラティス,体験レッスン,料金,比較',
}

const studios = [
  {
    name: 'zen place pilates 西荻窪',
    officialUrl: 'https://t.felmat.net/fmcl?ak=T98993.1.K142573W.U1357808',
    image: '/images/studios/zen-place-pilates.webp',
    price: '月4回 9,625円〜',
    trial: 'マットグループ初回体験 500円（2027年1月の体験キャンペーン・通常最大3,300円）／マシングループ初回体験 1,000円（通常5,000円）／2026-12-29公式確認',
    features: ['男女共用', '駅徒歩3分', '全国150店舗他店利用', '世界基準の資格'],
    description: '全国展開の大手ピラティススタジオです。JR中央線・総武線西荻窪駅北口から徒歩3分です。マットグループ、マシン（リフォーマー）グループ、プライベートのレッスンがあり、男性も可能です。日本トップの実績を持ち、世界基準の資格と豊富な経験を持つエデュケーターが在籍しています。豊富なレベルとレッスン数で最適なプランを提供します。全国150店舗がすべて利用可能で、出張先や旅行先でも継続できます。医療機関も推奨している質の高いレッスンでいつまでもアクティブに人生を愉しめます。',
    access: 'JR中央線・総武線「西荻窪駅」北口徒歩3分',
    address: '東京都杉並区西荻北3丁目3-1 イーストビル 3階 301',
    popularPlan: {
      name: 'マットグループ月4',
      description: 'マットグループレッスン月4回です。全国150店舗どこでも受講可能',
      price: '9,625円/月（税込）',
    },
    options: [
      'フリープラン（回数無制限）: 14,960円/月',
      'デイフリー（平日昼のみ無制限）: 11,968円/月',
      'マットグループ月6: 13,200円/月',
      'リフォーマーグループRG4（月4回）: 15,400円/月',
      'マット&マシングループMM22（各2回）: 12,650円/月',
      'プライベート月4: 33,880円/月',
    ],
    userProfile: {
      ageRange: '20代〜60代まで幅広い',
      purpose: ['運動不足解消', '姿勢改善', '健康維持', 'リフレッシュ'],
    },
    basicInfo: {
      hours: '平日 10:00〜21:00 / 土日祝 9:00〜18:00',
      closed: '不定休',
      facilities: ['ロッカー', '更衣室（男女別）', 'ウォーターサーバー', 'ピラティス専用マシン完備'],
    },
  },
  {
    name: 'マピラ西荻窪店',
    officialUrl: 'https://af.moshimo.com/af/c/click?a_id=5912521&p_id=6687&pc_id=19098&pl_id=85402',
    image: '/images/studios/mapila-nishiogikubo.webp',
    price: 'マンスリー4（月4回）7,700円〜（税込）',
    trial: '体験レッスンあり（体験当日の入会で事務手数料無料）',
    features: ['女性専用', '2026年1月オープン', '駅徒歩1分', '光・音楽・アロマ演出'],
    description: '2026年1月にオープンした女性専用のマシンピラティススタジオです。JR中央線・総武線西荻窪駅から徒歩1分です。光の演出・音楽・アロマの香りの中で、姿勢改善・体幹強化・ボディメイクを目的としたマシンピラティスのレッスンを行います。月会費はマンスリー4（月4回）7,700円〜です（公式の西荻窪店ページ 2026年11月28日確認）。',
    access: 'JR中央線・総武線「西荻窪駅」徒歩1分',
    address: '東京都杉並区西荻南3-14-6 フェスタ西荻窪5F',
    popularPlan: {
      name: 'マンスリー4',
      description: '全営業時間で月4回まで（繰り越しなし）のプランです。',
      price: '月7,700円（税込）',
    },
    options: [
      'マンスリー8 11,550円／デイタイム（平日18:00まで）11,550円／フルタイム 14,300円／プレミアム 15,950円／プラチナ 19,800円（税込）',
      '利用開始月の翌月から営業管理費 月980円',
      '料金・営業時間は公式の西荻窪店ページ（2026年11月28日確認）',
    ],
    userProfile: {
      ageRange: '20代〜50代が中心',
      genderRatio: '女性100%（女性専用）',
      purpose: ['ボディメイク', 'ダイエット', 'リフレッシュ', '運動不足解消'],
    },
    basicInfo: {
      hours: '平日 9:00〜22:00（16:00〜18:00 ノースタッフタイム）／土日祝 8:00〜18:00',
      closed: '毎月6日・16日・26日・月末最終日・年末年始等',
      facilities: ['マシンピラティス専門', '光・音楽・アロマ演出'],
    },
  },
  {
    name: 'Pilates Mee 西荻窪店',
    officialUrl: 'https://t.felmat.net/fmcl?ak=F10273P.1.9146255O.U1357808',
    image: '/images/studios/pilates-mee.webp',
    price: 'セミパーソナル月4回 19,800円 / パーソナル月4回 39,600円（税込）',
    priceList: ['体験レッスン無料', 'セミパーソナル：月2回 11,000円／月4回 19,800円／通い放題 37,500円（税込）', 'パーソナル：月2回 22,000円／月4回 39,600円／月8回 70,400円（税込）'],
    trial: '体験レッスン無料',
    features: ['女性専用', 'マシンピラティス専門', '最大3名セミパーソナル＋完全パーソナル'],
    description: '西荻窪でパーソナルorセミパーソナルピラティスを探しているなら、第一の選択肢となるスタジオです。最大3名・女性専用スタジオなので価格とクオリティの両方を兼ね備えています。セミパーソナルなので、グループレッスンより丁寧な指導が受けられ、パーソナルより手頃な価格で通えます。少人数制なので一人ひとりしっかり見てもらえるのが魅力です。',
    access: '西荻窪駅 徒歩2分',
    address: '〒167-0042 東京都杉並区西荻北2丁目3−1 シンセンビル201',
    userProfile: {
      ageRange: '20代〜40代が中心',
      genderRatio: '女性100%（女性専用）',
      purpose: ['ボディメイク', '姿勢改善', 'ダイエット', '運動不足解消'],
    },
    basicInfo: {
      hours: '9:00〜21:15',
      closed: '不定休',
      facilities: ['女性専用トイレ', '着替えスペース', '全身鏡'],
    },
  },
  {
    name: 'YOURBODY 西荻窪店',
    officialUrl: 'https://yourbody.jp/nishi-ogikubo',
    image: '/images/studios/yourbody-nishiogikubo.webp',
    price: '月2回 13,280円／月4回 24,320円（モニター価格・税込）、単発 8,800円',
    trial: '体験レッスン 3,300円（モニターキャンペーン・先着10名）',
    features: ['完全プライベート', '駅徒歩4分', '男女利用可', 'お子さま・ワンちゃん同伴可'],
    description: '西荻窪駅南口から徒歩4分の、完全プライベートのピラティススタジオです。マシンピラティスとパーソナルレッスンを提供しており、男女ともに利用できます。ペアレッスンにも対応しているため、ご夫婦や親子での受講も可能です。お子さま連れでの来店に対応しており（ケージあり）、ワンちゃんもキャリー等に入れて一緒に来店できます。公式サイトでは、運動がはじめての方や、肩こり・腰痛が気になる方に向けたスタジオとして案内されています。',
    access: '西荻窪駅 南口より徒歩4分',
    address: '〒167-0054 東京都杉並区松庵3丁目25-10 三楽ビル 1F',
    popularPlan: {
      name: '完全プライベートピラティス',
      description: '1対1のプライベートレッスンです。マシンピラティスにも対応しています',
      price: '月4回 24,320円（モニター価格・通常 30,400円・税込）',
    },
    options: [
      '体験レッスン: 3,300円（モニターキャンペーン・先着10名）',
      '入会金: 11,000円（モニターキャンペーン中はご契約時に無料）',
      'モニターキャンペーン: 在籍中は月会費20%OFF',
      'ペアレッスン対応',
    ],
    userProfile: {
      purpose: ['運動をはじめたい', '肩こり・腰痛のケア', 'お子さま・ワンちゃん連れでの受講'],
    },
    basicInfo: {
      hours: '9:00〜22:00',
      closed: '不定休',
      facilities: ['店舗前に駐輪可', 'お子さま用ケージ'],
    },
  },
  {
    name: 'YAPF（カラダ改善スタジオ）',
    image: '/images/studios/yapf-nishiogikubo.webp',
    price: '詳細は公式サイト参照',
    trial: '体験レッスンあり',
    features: ['駅徒歩1分', 'カラダ改善専門', 'パーソナルセッション', 'プロ向けメニューあり'],
    description: 'JR西荻窪駅より徒歩1分のカラダ改善スタジオです。筋力不足・姿勢不良・肩腰の痛みを解消したい方に特化したスタジオです。パーソナルセッションで一人ひとりの悩みに合わせた指導が受けられます。プロフェッショナル向けのメニューもあり、スポーツ選手やダンサーなども通っています。丁寧なカウンセリングで、自分に合ったプログラムを提案してもらえます。',
    access: 'JR西荻窪駅より徒歩1分',
    address: '東京都杉並区西荻北3-21-2 徳田ビル202',
    popularPlan: {
      name: 'パーソナルセッション',
      description: '一人ひとりの悩みに合わせたカラダ改善プログラム',
      price: '詳細は公式サイト参照',
    },
    options: [
      'パーソナルセッション',
      'プロフェッショナル向けメニュー',
      '体験レッスンあり',
    ],
    userProfile: {
      ageRange: '20代〜60代まで幅広い',
      purpose: ['姿勢改善', '痛みの解消', '筋力強化', 'プロのパフォーマンス向上'],
    },
    basicInfo: {
      hours: '詳細は公式サイト参照',
      closed: '不定休',
      facilities: ['パーソナル専用スペース', 'ロッカー', '更衣室'],
    },
  },
  {
    name: 'zen place pilates 荻窪（近隣エリア）',
    officialUrl: 'https://t.felmat.net/fmcl?ak=T98993.1.K142573W.U1357808',
    image: '/images/studios/zen-place-pilates.webp',
    price: '月4回 10,450円〜',
    trial: 'マットグループ初回体験 500円（2027年1月の体験キャンペーン・通常最大3,300円）／2026-12-29公式確認',
    features: ['男女共用', '2024年11月拡張移転', '全国150店舗他店利用', '荻窪駅徒歩5分'],
    description: '全国展開の大手ピラティススタジオです。西荻窪から中央線で1駅の荻窪駅北口・西口から徒歩5分です。2024年11月30日に拡張移転し、大きな窓から光の入る開放的なスタジオになりました。10代から80代まで幅広い年齢層が通い、男性も可能です。マットグループ、マシン（リフォーマー）グループ、プライベートのレッスンがあります。全国150店舗がすべて利用可能で、西荻窪・荻窪・阿佐ヶ谷の各店舗を自由に使い分けられます。',
    access: 'JR中央線・総武線荻窪駅北口・西口徒歩5分（西荻窪から中央線で1駅）',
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
    name: 'zen place pilates 阿佐ヶ谷（近隣エリア）',
    officialUrl: 'https://t.felmat.net/fmcl?ak=T98993.1.K142573W.U1357808',
    image: '/images/studios/zen-place-pilates.webp',
    price: '月4回 9,625円〜',
    trial: 'マットグループ初回体験 500円（2027年1月の体験キャンペーン・通常最大3,300円）／2026-12-29公式確認',
    features: ['男女共用', '少人数制', '全国150店舗他店利用', '窓の外に欅の木'],
    description: '全国展開の大手ピラティススタジオです。西荻窪から中央線で2駅の阿佐ヶ谷駅近です（東京メトロ南阿佐ヶ谷駅2a・2b出口徒歩4分、JR阿佐ヶ谷駅南口徒歩8分）。窓の外に見える欅の木が美しい、緑いっぱいの明るく開放的なスタジオです。10代から80代まで幅広い年齢層が通い、男性も可能です。様々な流派の資格を持つエデュケーターが在籍しています。全国150店舗がすべて利用可能で、中央線沿線のスタジオ（西荻窪・荻窪・阿佐ヶ谷）を自由に使い分けられます。',
    access: '東京メトロ南阿佐ヶ谷駅2a・2b出口徒歩4分、JR阿佐ヶ谷駅南口徒歩8分（西荻窪から中央線で2駅）',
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
      'プライベート月4 グレード02: 33,880円/月',
    ],
    userProfile: {
      ageRange: '10代〜80代まで幅広い',
      purpose: ['運動不足解消', '姿勢改善', '自律神経調整', 'パフォーマンス向上'],
    },
    basicInfo: {
      hours: '平日7:15-21:35 / 土日祝7:15-20:55',
      closed: '不定休',
      facilities: ['ロッカー', '更衣室（男女別）', 'ウォーターサーバー', 'ピラティス専用マシン完備'],
    },
  },
]

const faqs = [
  {
    question: 'ピラティス初心者でも大丈夫ですか？',
    answer: '問題ありません。西荻窪エリアのピラティススタジオのほとんどが初心者向けのレッスンを用意しています。MCSpaceは初心者向けクラスが充実、zen place pilatesはエデュケーターが基礎から指導するため、運動が苦手な方でも始めやすい環境です。',
  },
  {
    question: 'マットピラティスとマシンピラティスの違いは？',
    answer: 'マットピラティスは自重を使ったエクササイズで、マシンピラティスは専用マシン（リフォーマーなど）を使ったトレーニングです。マシンは負荷を調整しやすく、初心者におすすめです。マットは場所を選ばず、自宅でも続けやすい点が特徴です。西荻窪ではマピラ西荻窪店がマシン専門、zen place pilatesはマット・マシン両方に対応しています。',
  },
  {
    question: '西荻窪のピラティススタジオの料金相場は？',
    answer: '西荻窪エリアのピラティススタジオの料金相場は、グループの月4回が、マピラ西荻窪店で7,700円、zen place pilates 西荻窪のマットで9,625円（税込）です。マンツーマンは YOURBODY 西荻窪店が月4回 24,320円（モニター価格・通常 30,400円）です（各公式・2026年12月28日確認）。セミパーソナルのPilates Meeは、パーソナルより手頃でグループより丁寧な指導が受けられる費用対効果の良い選択肢です。',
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
    answer: '基本的には、動きやすい服装（Tシャツ、レギンスなど）と飲み物があれば問題ありません。マットやタオルは、スタジオでレンタルできる場合が一般的です。zen place pilatesのマットグループの体験レッスンは500円（2027年1月のキャンペーン価格）で手軽に受けられます。',
  },
  {
    question: 'ピラティスとヨガの違いは何ですか？',
    answer: 'ピラティスは体幹（コア）を鍛えることに特化したエクササイズです。ヨガは柔軟性と精神的なリラックスを重視します。西荻窪のMCSpaceではヨガとピラティスの両方が楽しめるので、両方体験してから選ぶのもおすすめです。',
  },
  {
    question: 'ピラティスで肩こりや腰痛は改善しますか？',
    answer: '改善が期待できます。ピラティスは姿勢改善に効果的で、正しい姿勢を身につけることで肩こりや腰痛の根本原因を解消できます。特にYAPF（カラダ改善スタジオ）は姿勢不良・痛みの解消に特化しているのでおすすめです。',
  },
  {
    question: 'ピラティスはどのくらいで効果が出ますか？',
    answer: 'ピラティスの効果を実感し始めるのは、2ヶ月を過ぎた頃が目安とされています。すぐに変化が表れなくても、最低2ヶ月は継続することをおすすめします。',
  },
  {
    question: 'パーソナルとグループ、どちらがおすすめですか？',
    answer: 'それぞれに利点があります。パーソナルは一人ひとりに合わせた指導で効果が出やすく、短期間で結果を出したい方におすすめです。グループは料金を抑えやすく、ほかの参加者と一緒に続けられる点が利点です。西荻窪ではPilates Meeのセミパーソナル（最大3名）が両方の良さを兼ね備えていて人気です。',
  },
]

export default function NishiOgikuboAreaPage() {
  return (
    <>
      <FAQSchema faqs={faqs} />
      <Navigation />
      <BreadcrumbSchema items={[
        { name: 'ホーム', url: 'https://biyori-pilates.com/' },
        { name: '地域別', url: 'https://biyori-pilates.com/area/' },
        { name: '西荻窪', url: 'https://biyori-pilates.com/area/nishi-ogikubo/' },
      ]} />
      <Script
        id="structured-data"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'ItemList',
            itemListElement: [...studios].sort((a,b)=>(((b as any).officialUrl||'').includes('felmat')?1:0)-(((a as any).officialUrl||'').includes('felmat')?1:0)).map((studio, index) => ({
              '@type': 'ListItem',
              position: index + 1,
              item: {
                '@type': 'LocalBusiness',
                name: studio.name,
                address: studio.address,
              },
            })),
          }),
        }}
      />

      <main className="pt-20 bg-white">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-warm-50 to-warm-100 py-12 md:py-16">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="text-warm-400 text-xs mb-2">更新日 @2027年01月01日</p>
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-warm-900 mb-4">
              ピラティス西荻窪おすすめ7選<br className="hidden md:block" />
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
              <span className="text-warm-600">西荻窪</span>
            </nav>
          </div>
        </section>

        <section className="py-8 bg-white" id="quick-table"><div className="max-w-5xl mx-auto px-6 lg:px-8"><h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-4 text-center">西荻窪のピラティス早見表（料金・体験・場所）</h2><div className="bg-warm-50 border-l-4 border-warm-700 p-4 mb-5 text-sm text-warm-800 leading-relaxed space-y-2"><p className="font-bold">料金の答え（2026年12月28日に各公式ページで確認）</p><p>公式で料金を確認できた店のうち、西荻窪で月額が一番低いのは、駅から徒歩1分の <strong>マピラ西荻窪店で、マシンのグループが月4回 7,700円</strong>（税込）です。マットのグループは zen place pilates 西荻窪の月4回 9,625円（税込）です。</p><p>体験が0円と公式に書かれているのは Pilates Mee 西荻窪店です。マンツーマンは YOURBODY 西荻窪店が月2回 13,280円（モニター価格）、Pilates Mee が月2回 22,000円（税込）です。</p></div>
          <div className="overflow-x-auto"><table className="w-full min-w-[760px] text-sm border-collapse"><thead><tr className="bg-warm-800 text-white"><th className="px-4 py-3 text-left whitespace-nowrap">スタジオ</th><th className="px-4 py-3 text-left whitespace-nowrap">体験</th><th className="px-4 py-3 text-left whitespace-nowrap">月額・回数の料金</th><th className="px-4 py-3 text-left whitespace-nowrap">形式</th><th className="px-4 py-3 text-left whitespace-nowrap">場所・営業時間</th></tr></thead><tbody>
            <tr className="border-b border-warm-200"><td className="px-4 py-3 font-medium">マピラ 西荻窪店</td><td className="px-4 py-3">あり（当日入会で事務手数料が無料）</td><td className="px-4 py-3">月4回 7,700円／月8回 11,550円／平日18時まで 11,550円／全時間 14,300円（税込）。別に営業管理費 月980円</td><td className="px-4 py-3">マシンのグループ・女性専用</td><td className="px-4 py-3">西荻窪駅 徒歩1分／平日 9:00〜22:00・土日祝 8:00〜18:00</td></tr>
            <tr className="border-b border-warm-200 bg-warm-50"><td className="px-4 py-3 font-medium">zen place pilates 西荻窪</td><td className="px-4 py-3">マット 500円／マシン 1,000円（2027年1月のキャンペーン価格）</td><td className="px-4 py-3">マット 月4回 9,625円／通い放題 14,960円、マシン 月4回 15,400円、プライベート 月4回 33,880円（税込）。別に設備運営管理費 月550円</td><td className="px-4 py-3">マット・マシンのグループ、プライベート</td><td className="px-4 py-3">西荻窪駅 北口 徒歩3分／平日 10:00〜21:00・土日祝 9:00〜18:00</td></tr>
            <tr className="border-b border-warm-200"><td className="px-4 py-3 font-medium">Pilates Mee 西荻窪店</td><td className="px-4 py-3">0円</td><td className="px-4 py-3">セミパーソナル 月2回 11,000円／月4回 19,800円／通い放題 37,500円、パーソナル 月2回 22,000円／月4回 39,600円（税込）</td><td className="px-4 py-3">最大3名のセミパーソナル、パーソナル・女性専用</td><td className="px-4 py-3">西荻窪駅 徒歩2分／9:00〜21:15</td></tr>
            <tr className="border-b border-warm-200 bg-warm-50"><td className="px-4 py-3 font-medium">YOURBODY 西荻窪店</td><td className="px-4 py-3">3,300円（通常 8,800円）</td><td className="px-4 py-3">モニター価格 月2回 13,280円／月3回 18,960円／月4回 24,320円（通常 16,600円／23,700円／30,400円）、単発 8,800円（税込）</td><td className="px-4 py-3">マンツーマン（50分）・男女可</td><td className="px-4 py-3">西荻窪駅 徒歩4分</td></tr>
            <tr className="border-b border-warm-200"><td className="px-4 py-3 font-medium">zen place pilates 荻窪</td><td className="px-4 py-3">マット 500円／マシン 1,000円（2027年1月のキャンペーン価格）</td><td className="px-4 py-3">マット 月4回 10,450円／通い放題 16,940円、マシン 月4回 15,400円、プライベート 月4回 38,280円（税込）。別に設備運営管理費 月550円</td><td className="px-4 py-3">マット・マシンのグループ、プライベート</td><td className="px-4 py-3">荻窪駅 徒歩5分／平日 8:00〜20:55・土日祝 8:00〜19:40</td></tr>
            <tr className="border-b border-warm-200 bg-warm-50"><td className="px-4 py-3 font-medium">zen place pilates 阿佐ヶ谷</td><td className="px-4 py-3">マット 500円／マシン 1,000円（2027年1月のキャンペーン価格）</td><td className="px-4 py-3">マット 月4回 9,625円／通い放題 14,960円、マシン 月4回 15,400円、プライベート 月4回 33,880円（税込）。別に設備運営管理費 月550円</td><td className="px-4 py-3">マット・マシンのグループ、プライベート</td><td className="px-4 py-3">南阿佐ヶ谷駅 徒歩4分・阿佐ヶ谷駅 徒歩8分／平日 7:15〜21:35・土日祝 7:15〜20:55</td></tr>
          </tbody></table></div>
          <p className="text-xs text-warm-500 mt-3 leading-relaxed">YOURBODY のモニター価格は先着10名です。YAPF は、今回公式ページで料金を確認できなかったため、表に入れていません。出典：<a href="https://pilates-mapila.jp/nishiogikubo/" target="_blank" rel="noopener noreferrer" className="underline">マピラ西荻窪店</a>／<a href="https://www.zenplace.co.jp/studios/pilates-nishiogi" target="_blank" rel="noopener noreferrer" className="underline">zen place 西荻窪</a>／<a href="https://www.zenplace.co.jp/studios/pilates-ogikubo" target="_blank" rel="noopener noreferrer" className="underline">zen place 荻窪</a>／<a href="https://www.zenplace.co.jp/studios/pilates-asagaya" target="_blank" rel="noopener noreferrer" className="underline">zen place 阿佐ヶ谷</a>／<a href="https://www.zenplace.co.jp/price" target="_blank" rel="noopener noreferrer" className="underline">zen place 料金</a>／<a href="https://m-pilates.com/shop/tokyo/nishiogikubo/" target="_blank" rel="noopener noreferrer" className="underline">Pilates Mee 西荻窪店</a>／<a href="https://yourbody.jp/nishi-ogikubo" target="_blank" rel="noopener noreferrer" className="underline">YOURBODY 西荻窪店</a></p>
        </div></section>

        <TableOfContents areaName="西荻窪" studioNames={[...studios].sort((a,b)=>(((b as any).officialUrl||'').includes('felmat')?1:0)-(((a as any).officialUrl||'').includes('felmat')?1:0)).map((s) => s.name)} />

        {/* Introduction */}
        <section className="py-12 bg-white">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="text-warm-600 leading-relaxed mb-8">
              本ページでは、JR中央線・総武線西荻窪駅周辺と中央線沿線（荻窪・阿佐ヶ谷）のおすすめピラティススタジオ7選をまとめました。杉並区のアンティークの街として知られる西荻窪は、善福寺公園も近く、落ち着いた雰囲気の中で通えるスタジオが揃っています。
            </p>
            <div className="bg-warm-50 border-l-4 border-warm-400 p-6 mb-8">
              <h2 className="text-lg font-bold text-warm-900 mb-4">このような方におすすめです</h2>
              <ul className="space-y-2 text-warm-700">
                <li className="flex items-start">
                  <span className="text-warm-400 mr-2">✓</span>
                  <span>西荻窪でピラティススタジオを探している</span>
                </li>
                <li className="flex items-start">
                  <span className="text-warm-400 mr-2">✓</span>
                  <span>マシンピラティスやセミパーソナルを体験してみたい</span>
                </li>
                <li className="flex items-start">
                  <span className="text-warm-400 mr-2">✓</span>
                  <span>体験レッスンが安いスタジオを知りたい</span>
                </li>
                <li className="flex items-start">
                  <span className="text-warm-400 mr-2">✓</span>
                  <span>JR中央線・総武線で通いやすいスタジオがいい</span>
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

        <PriceComparisonTable studios={studios} areaName="西荻窪" />

        {/* Studios List */}
        <section className="py-16 bg-warm-50" id="studios">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">
              西荻窪のおすすめピラティススタジオ7選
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
              西荻窪のピラティス料金相場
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
                    <td className="px-4 py-3">7,700円〜15,400円</td>
                  </tr>
                  <tr className="border-b border-warm-200 bg-warm-50">
                    <td className="px-4 py-3 font-medium">パーソナルレッスン</td>
                    <td className="px-4 py-3">月4回 24,320円〜39,600円</td>
                  </tr>
                  <tr className="border-b border-warm-200">
                    <td className="px-4 py-3 font-medium">体験レッスン</td>
                    <td className="px-4 py-3">無料〜3,300円</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="text-warm-600 mt-4 text-sm leading-relaxed">
              西荻窪は住宅地としての人気が高く、地元在住の方が徒歩や自転車で通えるスタジオが充実しています。繁華街ほど料金は高くなく、かつ都心へのアクセスも良いバランスの取れたエリアです。平日昼間のクラスは比較的空いている傾向があります。近隣の荻窪エリアと比較検討する方も多いので、両エリアの体験レッスンを受けてみるのも賢い選び方です。
            </p>
          </div>
        </section>

        {/* Cautions Section */}
        <section className="py-16 bg-warm-50" id="cautions">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">
              西荻窪でスタジオを選ぶ際の注意点
            </h2>
            <div className="space-y-6">
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">JR中央線・総武線「西荻窪駅」からのアクセスを事前確認</h3>
                <p className="text-warm-600 leading-relaxed">
                  西荻窪エリアのスタジオは西荻窪駅周辺に集中していますが、出口や改札によって徒歩時間が変わります。初回訪問時は余裕を持って10分前に到着できるよう、事前にルートをご確認ください。西荻窪駅は複数路線が乗り入れるため、利用路線によって最適な出口が異なります。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">住宅地ならではの予約の特徴を把握</h3>
                <p className="text-warm-600 leading-relaxed">
                  西荻窪は住宅地のため、主婦・ママ層が多い平日午前中と、仕事帰りの平日夜が予約のピークタイムです。土日は意外と空いているスタジオも多いので、比較的空いている時間帯を把握しておくと通いやすくなります。子連れ可のクラスがあるスタジオもあるので、お子さまがいる方はご確認ください。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">料金プランの種類と契約条件をしっかり比較</h3>
                <p className="text-warm-600 leading-relaxed">
                  西荻窪エリアのスタジオは月額制・回数券制・チケット制など料金プランが多様です。入会キャンペーンを利用する場合は最低契約期間（通常3〜6ヶ月）が設定されることが多いので、自分のライフスタイルに合った期間かどうかをご確認ください。レッスン前日〜当日のキャンセル規定もスタジオごとに異なるため、事前にご確認ください。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">近隣エリアのスタジオもあわせて比較する</h3>
                <p className="text-warm-600 leading-relaxed">
                  西荻窪エリアだけでなく、近隣の<Link href="/area/ogikubo/" className="text-warm-700 underline hover:text-warm-900">荻窪</Link>、<Link href="/area/kichijoji/" className="text-warm-700 underline hover:text-warm-900">吉祥寺</Link>、<Link href="/area/asagaya/" className="text-warm-700 underline hover:text-warm-900">阿佐ヶ谷</Link>エリアにもピラティススタジオがあります。通勤経路や生活圏に合わせて複数エリアのスタジオを比較すると、より自分に合ったスタジオが見つかる可能性が高まります。エリアをまたいで通い放題が使えるチェーン店もご検討ください。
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
                  <strong>西荻窪エリアの豆知識：</strong>西荻窪は地元の方が徒歩や自転車で通うケースが多いエリアです。自転車の方はスタジオ近くの駐輪スペースの有無をご確認ください。近場なら荷物も最小限で済むので、気軽に続けやすいのが西荻窪の良さです。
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
                  月額10,000円台で通えるスタジオです。全国150店舗他店利用できるzen placeなら、中央線沿線の複数店舗を使い分けてお得に通えます。
                </p>
                <ul className="space-y-2 text-sm">
                  <li className="text-warm-700">• zen place pilates 阿佐ヶ谷（月4回 9,625円〜）</li>
                  <li className="text-warm-700">• zen place pilates 西荻窪（月4回 9,625円〜）</li>
                  <li className="text-warm-700">• zen place pilates 荻窪（月4回 10,450円〜）</li>
                </ul>
              </div>
              <div className="border border-warm-200 rounded-lg p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-warm-900 mb-4">マシン完備</h3>
                <p className="text-warm-600 text-sm mb-4">
                  リフォーマーマシンを完備しています。マシンピラティスを本格的に学びたい方におすすめです。2026年1月オープンの最新スタジオもあります。
                </p>
                <ul className="space-y-2 text-sm">
                  <li className="text-warm-700">• マピラ西荻窪店（マシン専門・駅徒歩1分）</li>
                  <li className="text-warm-700">• zen place pilates 西荻窪</li>
                  <li className="text-warm-700">• Pilates Mee（セミパーソナル）</li>
                </ul>
              </div>
              <div className="border border-warm-200 rounded-lg p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-warm-900 mb-4">駅近・好アクセス</h3>
                <p className="text-warm-600 text-sm mb-4">
                  西荻窪駅から徒歩3分以内です。JR中央線・総武線を利用でき、仕事帰りや休日にも通いやすい環境です。
                </p>
                <ul className="space-y-2 text-sm">
                  <li className="text-warm-700">• マピラ西荻窪店（駅徒歩1分）</li>
                  <li className="text-warm-700">• YAPF（駅徒歩1分）</li>
                  <li className="text-warm-700">• zen place pilates 西荻窪（駅徒歩3分）</li>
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
                週1〜2回（月4〜8回）からスタートするのがおすすめです。まずは身体を慣らすことが大切です。継続期間は最低でも2〜3ヶ月です。この期間で効果を実感される方が多くみられます。西荻窪ではMCSpaceの初心者向けクラスが充実しています。
              </p>
              <h3 className="text-xl font-bold text-warm-900 mb-4">ボディメイクが目的の方</h3>
              <p className="text-warm-600 leading-relaxed mb-6">
                週2〜3回（月8〜12回）がおすすめです。しっかりと身体を変えたい方は頻度を上げることで効果も早く現れます。3〜6ヶ月継続すると、周りからも「痩せた？」と言われるレベルの変化が期待できます。zen place pilatesのフリープラン（回数無制限）なら毎日でも通えます。
              </p>
              <h3 className="text-xl font-bold text-warm-900 mb-4">体型維持・健康管理が目的の方</h3>
              <p className="text-warm-600 leading-relaxed">
                週1回（月4回）のペースで継続するのがおすすめです。無理なく長く続けられる頻度が理想です。ピラティスは継続が何より大切です。善福寺公園の散歩と組み合わせて、無理のないペースで通うことが大切です。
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
                  グループレッスンが中心です。手軽に始めたい方向けです。中央線沿線スタジオを活用です。
                </p>
                <ul className="text-sm text-warm-700 space-y-1">
                  <li>• マピラ西荻窪店（マンスリー4 7,700円）</li>
                  <li>• zen place 阿佐ヶ谷（9,625円〜）</li>
                </ul>
              </div>
              <div className="border-2 border-warm-500 rounded-lg p-6 text-center bg-warm-50">
                <div className="inline-block bg-warm-800 text-white text-xs px-3 py-1 rounded-full mb-2">人気</div>
                <h3 className="text-lg font-bold text-warm-900 mb-2">予算 10,000〜16,000円</h3>
                <p className="text-3xl font-bold text-warm-800 mb-4">月4回</p>
                <p className="text-sm text-warm-600 mb-4">
                  マット・マシン完備の大手スタジオです。グループ・セミパーソナル対応です。
                </p>
                <ul className="text-sm text-warm-700 space-y-1">
                  <li>• zen place 西荻窪（9,625円〜）</li>
                  <li>• zen place 荻窪（10,450円〜）</li>
                  <li>• リフォーマーグループ（15,400円）</li>
                </ul>
              </div>
              <div className="border-2 border-warm-300 rounded-lg p-6 text-center">
                <h3 className="text-lg font-bold text-warm-900 mb-2">予算 30,000円〜</h3>
                <p className="text-3xl font-bold text-warm-800 mb-4">月4回</p>
                <p className="text-sm text-warm-600 mb-4">
                  完全パーソナルレッスンです。短期集中で成果を目指したい方向けです。
                </p>
                <ul className="text-sm text-warm-700 space-y-1">
                  <li>• zen place プライベート月4（33,880円〜）</li>
                  <li>• YAPF パーソナルセッション</li>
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
                  まずは自分がピラティスで何を達成したいのかを明確にすることをおすすめします。ダイエット、姿勢改善、体幹強化、リラックスなど、目的によって最適なスタジオやプログラムは変わります。西荻窪にはマシン専門のマピラ、カラダ改善専門のYAPF、セミパーソナルのPilates Meeなど個性的なスタジオが揃っているので、目的を明確にしておくと、スタジオを選びやすくなります。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <div className="flex items-center mb-4">
                  <span className="bg-warm-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">2</span>
                  <h3 className="text-xl font-bold text-warm-900">予算を決める</h3>
                </div>
                <p className="text-warm-600 leading-relaxed">
                  西荻窪エリアの料金相場はグループで月4回7,700円〜15,400円です。無理なく継続できる予算を決めることをおすすめします。料金だけでなく、入会金やマット・ウェアのレンタル料などもご確認ください。zen place pilatesなら全国150店舗他店利用できるので、西荻窪・荻窪・阿佐ヶ谷の各店舗を追加料金なしで使い分けられるのもお得なポイントです。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <div className="flex items-center mb-4">
                  <span className="bg-warm-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">3</span>
                  <h3 className="text-xl font-bold text-warm-900">体験レッスンに行く</h3>
                </div>
                <p className="text-warm-600 leading-relaxed">
                  気になるスタジオを2-3つピックアップしたら、必ず体験レッスンに行くことをおすすめします。スタジオの雰囲気、インストラクターとの相性、設備の充実度などは実際に行ってみないとわかりません。zen place pilatesはマットグループの体験レッスン500円（2027年1月のキャンペーン価格）、マピラ西荻窪店も体験レッスンありなので、体験レッスンをご利用ください。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <div className="flex items-center mb-4">
                  <span className="bg-warm-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">4</span>
                  <h3 className="text-xl font-bold text-warm-900">通いやすさを確認する</h3>
                </div>
                <p className="text-warm-600 leading-relaxed">
                  通いにくい場所にあるスタジオは、継続が難しくなります。西荻窪はJR中央線・総武線の各駅停車駅で、杉並区のアンティークの街として知られています。マピラ西荻窪店とYAPFは駅徒歩1分、zen place pilatesは駅徒歩3分と好立地です。善福寺公園も近く、レッスン後の散歩もおすすめです。中央線沿線の荻窪（1駅）・阿佐ヶ谷（2駅）のスタジオも合わせて検討すると選択肢が広がります。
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
              本ページでは、西荻窪のおすすめピラティススタジオについてご紹介しました。
            </p>
            <p className="text-warm-600 leading-relaxed mb-6">
              杉並区のアンティークの街・西荻窪は、善福寺公園も近く落ち着いた雰囲気の中でピラティスを楽しめるエリアです。2026年1月オープンのマピラ西荻窪店や、全国150店舗他店利用できるzen place pilatesなど、個性的なスタジオが揃っています。
            </p>
            <p className="text-warm-600 leading-relaxed mb-6">
              本ページでは、西荻窪エリアのピラティススタジオから選んだスタジオを掲載しています。スタジオ選びの際の候補としてご活用ください。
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
              初回限定の体験レッスン無料〜3,300円です。<br />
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
      <ConsultantSection areaKey="nishi-ogikubo" areaName="西荻窪" />

      <RelatedAreas currentSlug="nishi-ogikubo" />
      <SiteFooter />
      <Script src="https://unpkg.com/lucide@latest" strategy="lazyOnload" />
    </>
  )
}

import Link from 'next/link'
import { AreaQuickAnswer } from '@/components/AreaQuickAnswer'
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
  alternates: { canonical: 'https://biyori-pilates.com/area/hamamatsucho/' },
  title: '浜松町・大門のピラティス6社｜体験料金（無料2社）・大門駅からの徒歩分を比較',
  description: '浜松町・大門のピラティススタジオ6社を、体験料金（無料は2社）・月額・大門駅／浜松町駅からの徒歩分で比較しています。値は各スタジオの公式サイトで確認したものです。初心者向けの選び方と体験当日の流れもわかります。',
  keywords: 'ピラティス,浜松町,大門,田町,三田,東京,スタジオ,おすすめ,マシンピラティス,体験レッスン,料金,比較',
}

const studios = [
  {
    name: 'the SILK 大門浜松町店',
    officialUrl: 'https://t.felmat.net/fmcl?ak=X10489B.1.E162842X.U1357808',
    image: '/images/studios/the-silk.webp',
    price: '月3回 13,280円〜（別途施設利用料 月700円・税込）',
    trial: '体験レッスン 無料',
    features: ['女性専用', '大門駅徒歩1分', '2026年2月OPEN', '手ぶらで体験可能'],
    description: '2026年2月オープンの女性専用マシンピラティススタジオです。大門駅A2出口から徒歩1分、浜松町駅JR北口から徒歩2分です。音楽のリズムに合わせて動く独自のレッスンスタイルで、初心者でも楽しく続けられます。体験者の約8割がピラティス未経験者です。',
    access: '都営浅草線・大江戸線「大門駅」A2出口 徒歩1分 / JR「浜松町駅」北口 徒歩2分',
    address: '東京都港区浜松町1-27-10 バッカス第3ビル 7F',
    popularPlan: {
      name: 'Standard4（月4回）',
      description: '女性専用マシンピラティス月4回です。音楽に合わせた楽しいレッスンです。',
      price: '月4回 15,280円（税込）',
    },
    options: [
      'Light3（月3回 13,280円）',
      'Full（毎日1回 22,280円）',
      'Full Day（19,280円）',
      '体験・入会金・登録手数料 無料キャンペーンあり',
    ],
    userProfile: {
      ageRange: '20代〜40代が中心',
      genderRatio: '女性100%（女性専用）',
      purpose: ['ボディメイク', '姿勢改善', 'ダイエット', 'リフレッシュ'],
    },
    basicInfo: {
      hours: '7:30〜22:00',
      closed: '年末年始（12/29〜1/3）',
      facilities: ['リフォーマーマシン', '更衣室', 'ロッカー', 'パウダールーム', 'ウォーターサーバー'],
    },
  },
  {
    name: 'zen place pilates 三田スタジオ',
    officialUrl: 'https://t.felmat.net/fmcl?ak=T98993.1.K142573W.U1357808',
    image: '/images/studios/zen-place-pilates.webp',
    price: '月4回 10,450円〜',
    trial: 'マットグループ初回体験 500円（2027年1月の体験キャンペーン・通常3,300円〜）／マシングループ初回体験 1,000円（通常5,000円）／2026-12-29公式確認',
    features: ['三田駅直結', '男性利用可', 'マット&マシン', '全国他店利用'],
    description: 'ピラティス専門の大手スタジオです。三田駅A3出口直結（エレベーター利用可）、田町駅から徒歩1分です。マットグループ・マシングループ・プライベートの3タイプから選べます。公式サイトの表記では全国150店舗で他店利用ができます。男性も歓迎です。',
    access: '都営浅草線・三田線「三田駅」A3出口 直結 / JR「田町駅」徒歩1分',
    address: '東京都港区芝5-31-7 三田ステーションビルアミタ 902',
    popularPlan: {
      name: 'フリープラン（マットグループ）',
      description: 'マットグループレッスン通い放題です。全国店舗で他店利用可能です。',
      price: '月額 16,940円（税込）',
    },
    options: [
      'マットグループ月4回 10,450円／マシングループ月4回 15,400円（グレード01）',
      'マシングループ体験 3,000円（キャンペーン・通常5,000円）',
      'プライベートレッスン（体験 9,900円）',
      '他グレード店舗利用（差額あり）',
    ],
    userProfile: {
      ageRange: '20代〜50代が中心',
      purpose: ['姿勢改善', '体幹強化', 'リフレッシュ', '健康維持'],
    },
    basicInfo: {
      hours: '平日 7:00〜21:30 / 土日祝 7:00〜18:00（公式・2026年10月20日確認）',
      closed: '不定休',
      facilities: ['リフォーマー', 'マット', 'ロッカー', '更衣室', 'Wi-Fi'],
    },
  },
  {
    name: 'zen place pilates 田町スタジオ',
    officialUrl: 'https://t.felmat.net/fmcl?ak=T98993.1.K142573W.U1357808',
    image: '/images/studios/zen-place-pilates.webp',
    price: '月4回 10,450円〜',
    trial: 'マットグループ初回体験 500円（2027年1月の体験キャンペーン・通常3,300円〜）／マシングループ初回体験 1,000円（通常5,000円）／2026-12-29公式確認',
    features: ['田町駅徒歩5分', '男性利用可', 'マシングループ', '三田店と併用可'],
    description: 'zen place pilatesの田町スタジオです。田町駅東口（芝浦口）から徒歩5分です。マットグループ・マシングループ・プライベートレッスンに対応しています。三田スタジオとの併用も可能で、スケジュールに合わせた通い方ができます。',
    access: 'JR「田町駅」東口（芝浦口） 徒歩5分',
    address: '東京都港区芝浦3-13-2 Yビル 6F',
    popularPlan: {
      name: 'フリープラン（マットグループ）',
      description: 'マットグループレッスン通い放題です。三田スタジオとの併用も可能です。',
      price: '月額 16,940円（税込）',
    },
    options: [
      'マットグループ月4回 10,450円／マシングループ月4回 15,400円（グレード01）',
      'マシングループ体験 3,000円（キャンペーン・通常5,000円）',
      'プライベートレッスン（体験 9,900円）',
      '三田スタジオとの他店利用可',
    ],
    userProfile: {
      ageRange: '20代〜50代が中心',
      purpose: ['姿勢改善', '体幹強化', 'パフォーマンス向上', '健康維持'],
    },
    basicInfo: {
      hours: '平日 7:30〜21:30 / 土日祝 7:30〜18:00（公式・2026年10月20日確認）',
      closed: '不定休',
      facilities: ['リフォーマー', 'マット', 'ロッカー', '更衣室'],
    },
  },
  {
    name: 'CLUB PILATES 田町店',
    officialUrl: 'https://af.moshimo.com/af/c/click?a_id=5805739&p_id=4728&pc_id=12432&pl_id=68438',
    image: '/images/studios/club-pilates.webp',
    price: '月4回 14,190円／月8回 26,290円／通い放題 40,590円（公式店舗ページ・税表記なし）',
    trial: '体験レッスン 無料（30分イントロクラス）',
    features: ['世界最大級', '15種類の器具', '田町駅徒歩6分', '男性利用可'],
    description: '世界最大級のマシンピラティスブランドです。田町駅から徒歩6分です。最大12名の少人数制グループレッスンで、リフォーマー・スプリングボード・TRX・チェアなど15種類のマシン・器具を1人1台完備しています。8つのプログラムと4段階のレベル分けで初心者から上級者まで対応しています。',
    access: 'JR「田町駅」徒歩6分',
    address: '東京都港区芝浦3-14-15 タチバナビル2F',
    popularPlan: {
      name: 'グループ月4回プラン',
      description: '15種類の器具を使った本格グループレッスンです。4段階のレベル分けで安心です。',
      price: '月4回 14,190円（税表記なし）',
    },
    options: ['月8回 26,290円', '通い放題 40,590円', '入会金 5,500円（税表記なし）', '料金は公式の店舗ページ（2026年11月14日確認）'],
    userProfile: {
      ageRange: '20代〜50代が中心',
      purpose: ['体幹強化', '姿勢改善', 'ボディメイク', 'パフォーマンス向上'],
    },
    basicInfo: {
      hours: '月〜金 7:00-21:00 / 土日 7:00-18:00',
      closed: '不定休',
      facilities: ['リフォーマー', 'スプリングボード', 'TRX', 'チェア', 'Bosu'],
    },
  },
  {
    name: 'Pilates Studio B&B 田町店',
    officialUrl: 'https://www.pilates-bb.com/studio-list/tamachi',
    image: '/images/studios/pilates-bb.webp',
    price: 'パーソナル 月4回 39,600円（平日スタンダード・1回あたり約9,900円）',
    trial: '体験レッスン 5,500円（50分）',
    features: ['マンツーマン', '田町駅徒歩4分', 'パーソナル専門', '産前産後ケア'],
    description: 'マンツーマンのマシンピラティス専門スタジオです（公式の店名は「ピラティススタジオBB 田町スタジオ」）。田町駅芝浦口（東口）から徒歩4分です。リフォーマー・キャデラック・チェアなど本格マシンを使ったオーダーメイドレッスンです。公式サイトによると、新規入会は毎月3〜5名ほどの枠で案内しています（2026年11月14日確認）。',
    access: 'JR「田町駅」芝浦口 徒歩4分',
    address: '東京都港区芝浦3-11-8 ミナトヤビル4F',
    popularPlan: {
      name: 'パーソナル 月4回（平日スタンダード）',
      description: 'マシンを使ったマンツーマンのパーソナルレッスンです。',
      price: '月4回 39,600円（終日利用のプレミアムは44,000円）',
    },
    options: [
      '都度 1回 10,725円（平日スタンダード）／12,705円（プレミアム）',
      '入会金 11,000円（税込）',
      '産前産後ケアプログラム',
    ],
    userProfile: {
      ageRange: '20代〜40代が中心',
      purpose: ['産後ケア', '姿勢改善', 'ボディメイク', '体幹強化'],
    },
    basicInfo: {
      hours: '平日 10:00〜21:00 / 土日祝 9:00〜19:00（公式・2026年10月20日確認）',
      closed: '不定休',
      facilities: ['リフォーマー', 'キャデラック', 'チェア', '更衣室'],
    },
  },
  {
    name: 'heso TOKYO（STOTT PILATES® Studio 浜松町）',
    officialUrl: 'https://heso.cc/tokyo/',
    price: 'プライベート 都度 12,000円／4回チケット 44,000円（税込・有効2ヶ月）',
    trial: 'プライベート体験 10,000円（税込・通常12,000円）',
    features: ['大門駅徒歩2分', 'STOTT PILATES®', 'プライベート・最大4名グループ', '入会金なし'],
    description: '大門駅から徒歩2分、浜松町駅から徒歩5分の、STOTT PILATES®のマシンを備えたピラティススタジオです。マンツーマンのプライベートと、最大4名の少人数グループ（都度5,000円）があります。入会金・事務手数料・年会費は不要で、プライベートは都度払いか4回チケットで通えます（公式サイト・税込・2026年10月20日確認）。',
    access: '都営浅草線・大江戸線「大門駅」徒歩2分 / JR「浜松町駅」徒歩5分',
    address: '東京都港区浜松町1-19-12 4F',
    popularPlan: {
      name: 'プライベート 4回チケット',
      description: 'マンツーマンのマシンピラティスです。有効期限は2ヶ月です。',
      price: '44,000円（税込・1回11,000円）',
    },
    options: [
      'グループ（最大4名）都度 5,000円（税込）',
      '入会金・事務手数料・年会費 不要',
      'プライベート都度 12,000円（税込）',
    ],
    userProfile: {
      purpose: ['姿勢改善', '体の使い方の改善', 'ボディメイク'],
    },
    basicInfo: {
      hours: '月〜金 9:00〜21:00 / 土日祝 9:00〜18:00',
      facilities: ['STOTT PILATES®のピラティスマシン'],
    },
  },
]

const faqs = [
  {
    question: '浜松町・大門で無料体験できるピラティススタジオはありますか？',
    answer: 'あります。このページで比較している浜松町・大門エリアのスタジオのうち、体験レッスンが無料のスタジオは2社です。たとえば「the SILK 大門浜松町店」は都営浅草線・大江戸線「大門駅」A2出口から徒歩1分で体験レッスン無料、ウェア・タオルの無料貸出があり手ぶらで体験できます。「浜松町 ピラティス 無料体験」「大門駅 ピラティス」で探している方は、まず無料体験で雰囲気を確かめるのがおすすめです（最新の無料体験の条件は各スタジオ公式サイトでご確認ください）。',
  },
  {
    question: 'ピラティス初心者でも大丈夫ですか？',
    answer: '問題ありません。浜松町エリアのスタジオはほとんどが初心者歓迎です。the SILKは体験者の約8割がピラティス未経験者、CLUB PILATESは4段階のレベル分けがあります。',
  },
  {
    question: 'マットピラティスとマシンピラティスの違いは？',
    answer: 'マットは自重エクササイズ、マシンはリフォーマー等の専用マシンを使用しています。マシンは負荷調整しやすく初心者におすすめです。浜松町エリアはマシン対応スタジオが充実しています。',
  },
  {
    question: '浜松町エリアのピラティスの料金相場は？',
    answer: '当サイト掲載店のうち、公式サイトで料金を確認できた店舗のグループ月4回は10,450円〜15,280円（the SILK 大門浜松町店・zen place pilates 三田スタジオ（マット）・zen place pilates 田町スタジオ（マット）・CLUB PILATES 田町店・2026年10月確認）です。zen placeが月4回10,450円〜で最もリーズナブルです。パーソナルは、heso TOKYO（大門駅徒歩2分）が4回チケット44,000円（1回11,000円）、Pilates Studio B&B 田町店が月4回39,600円です（公式・2026年10月20日確認）。',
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
    answer: '動きやすい服装と飲み物があれば問題ありません。the SILKは手ぶらで体験可能です（ウェア・タオル無料貸出）。CLUB PILATESは無料の30分イントロクラスがあります。',
  },
  {
    question: 'ピラティスとヨガの違いは何ですか？',
    answer: 'ピラティスは体幹強化・姿勢改善に特化しています。ヨガは柔軟性とリラックス重視です。zen placeはヨガスタジオも運営しており、両方楽しめます。',
  },
  {
    question: '男性でも通えるスタジオはありますか？',
    answer: 'zen place（三田・田町）とCLUB PILATESは男性も通えます。the SILKは女性専用です。',
  },
  {
    question: '子連れで通えるスタジオはありますか？',
    answer: 'このページの6店の公式サイトでは、キッズスペース・託児の記載を確認できませんでした（2026年11月14日確認）。子連れで通いたい場合は、予約の前に各スタジオへお問い合わせください。Pilates Studio B&Bは公式サイトに産前産後ケアのメニューがあります。',
  },
  {
    question: 'ピラティスはどのくらいで効果が出ますか？',
    answer: '2ヶ月を過ぎた頃から効果を実感される方が多くなっています。最低2ヶ月は継続することをおすすめします。',
  },
]

export default function HamamatsuchoPage() {
  return (
    <>
      <FAQSchema faqs={faqs} />
      <Navigation />
      <BreadcrumbSchema items={[
        { name: 'ホーム', url: 'https://biyori-pilates.com/' },
        { name: '地域別', url: 'https://biyori-pilates.com/area/' },
        { name: '浜松町・大門', url: 'https://biyori-pilates.com/area/hamamatsucho/' },
      ]} />

      <main className="pt-20 bg-white">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-warm-50 to-warm-100 py-12 md:py-16">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="text-warm-400 text-xs mb-2">更新日 @2026年12月25日</p>
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-warm-900 mb-4">
              ピラティス浜松町・大門おすすめ6選<br className="hidden md:block" />
              体験レッスンの料金を店舗ごとに比較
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
              <span className="text-warm-600">浜松町</span>
            </nav>
          </div>
        </section>

        <AreaQuickAnswer areaName="浜松町・大門" rows={[
          { label: '無料体験', text: '掲載6店のうち無料は2店です。the SILK 大門浜松町店（大門駅徒歩1分・初回50分・期間限定）と CLUB PILATES 田町店（田町駅徒歩6分・30分）です。' },
          { label: '有料体験', text: 'zen place pilates 三田・田町はマット500円／マシン1,000円（2027年1月1日〜31日の体験予約が対象の初回体験キャンペーン）、Pilates Studio B&B 田町店は5,500円（50分）、heso TOKYOはプライベート10,000円です。' },
          { label: '駅から', text: '大門駅に近いのは the SILK（徒歩1分）と heso TOKYO（徒歩2分）です。zen place・B&B・CLUB PILATES は田町駅・三田駅側です（大門駅・浜松町駅から1駅）。' },
          { label: '月4回', text: 'グループは zen place マット10,450円・マシン15,400円（税込・別途設備運営管理費 月550円）、CLUB PILATES 14,190円（税表記なし）、the SILK 15,280円＋施設利用料 月700円（税込）です。マンツーマンは B&B 39,600円、heso TOKYOは4回チケット44,000円です（税込）。' },
          { label: '毎月の総額', text: 'マシンのグループに月4回通うときに毎月かかる額（税込・入会時の費用を除く）は、the SILK 15,980円（15,280円＋施設利用料700円）、zen place 三田・田町 15,950円（15,400円＋設備運営管理費550円）、CLUB PILATES 田町店 14,190円（税表記なし）です。ほぼ毎日通うなら the SILK の Full（1日1回）が22,980円（22,280円＋700円）、CLUB PILATES の通い放題が40,590円です。' },
          { label: '大門駅で形式', text: '大門駅から徒歩2分以内の2店は形式が違います。the SILK 大門浜松町店はグループのみで、公式FAQに「パーソナルレッスンは受け付けておりません」とあります。マンツーマンを受けたい場合は heso TOKYO（プライベート 都度12,000円・4回チケット44,000円）です。男性は、女性専用の the SILK には通えません。' },
          { label: '初心者', text: 'the SILKの公式サイトには、体験者の8割がピラティス初心者との記載があります。CLUB PILATES 田町店は最大12名のグループです。' },
        ]} note={<>値は各スタジオの公式サイトの表記です（2026年12月25日確認）。キャンペーンは期間限定のため、申し込む前に公式サイトでご確認ください。徒歩分の一覧はすぐ下の<a href="#daimon-trial" className="underline">大門駅・浜松町駅からの早見表</a>をご覧ください。情報引用元: <a href="https://the-silk.co.jp/studios/tokyo/daimon-hamamatsucho/" target="_blank" rel="noopener noreferrer" className="underline">the SILK公式サイト</a></>} />

        {/* 駅別の早見表（11/14 公式照合・旧 #daimon-trial を冒頭へ移動） */}
        <section className="py-10 bg-white" id="daimon-trial">
          <div className="max-w-5xl mx-auto px-6 lg:px-8">
            <h2 className="text-xl md:text-2xl font-bold text-warm-900 mb-3">大門駅・浜松町駅側と田町・三田駅側の早見表（体験料金・月額・別途かかる費用）</h2>
            <p className="text-warm-600 text-sm leading-relaxed mb-4">掲載6店の駅からの徒歩分・体験料金・月額・別途かかる費用・初心者向けの条件を、各スタジオの公式サイトで2026年12月25日に確認しました（税込。CLUB PILATESは公式に税表記なし）。大門駅から徒歩2分以内は the SILK と heso TOKYO の2店です。</p>
            <div className="overflow-x-auto">
              <table className="w-full text-sm border-collapse">
                <thead><tr className="bg-warm-800 text-white"><th className="px-3 py-3 text-left">スタジオ</th><th className="px-3 py-3 text-left">駅からの徒歩分</th><th className="px-3 py-3 text-left">体験料金</th><th className="px-3 py-3 text-left">月額の目安</th><th className="px-3 py-3 text-left">別途かかる費用</th><th className="px-3 py-3 text-left">初心者向けの条件（公式の記載）</th></tr></thead>
                <tbody>
                <tr className="bg-warm-100"><td colSpan={6} className="px-3 py-2 font-bold text-warm-900">大門駅・浜松町駅側</td></tr>
                <tr className="border-b border-warm-200"><td className="px-3 py-3 font-medium">the SILK 大門浜松町店</td><td className="px-3 py-3">大門駅 徒歩1分／浜松町駅 徒歩2分</td><td className="px-3 py-3">0円（初回50分・期間限定）</td><td className="px-3 py-3">Light3（月3回）13,280円／Standard4（月4回）15,280円／Full（1日1回）22,280円</td><td className="px-3 py-3">グループは施設利用料 月700円。入会金（通常10,000円）・登録手数料（通常1,000円）は同じ期間0円</td><td className="px-3 py-3">女性専用・グループのみ。体験者の8割がピラティス初心者。手ぶらで体験可</td></tr>
                <tr className="border-b border-warm-200 bg-warm-50"><td className="px-3 py-3 font-medium">heso TOKYO（STOTT PILATES®）</td><td className="px-3 py-3">大門駅 徒歩2分／浜松町駅 徒歩5分</td><td className="px-3 py-3">プライベート 10,000円（通常12,000円）</td><td className="px-3 py-3">プライベート4回チケット 44,000円（有効2ヶ月）／グループ（最大4名）都度5,000円</td><td className="px-3 py-3">入会金・事務手数料・年会費なし</td><td className="px-3 py-3">マンツーマンか最大4名の少人数</td></tr>
                <tr className="bg-warm-100"><td colSpan={6} className="px-3 py-2 font-bold text-warm-900">田町駅・三田駅側（大門駅・浜松町駅から1駅）</td></tr>
                <tr className="border-b border-warm-200"><td className="px-3 py-3 font-medium">zen place pilates 三田スタジオ</td><td className="px-3 py-3">三田駅A3出口 直結／田町駅 徒歩1分</td><td className="px-3 py-3">マット 500円・マシン 1,000円（2027年1月1日〜31日の体験予約が対象）・プライベート 5,000円（通常9,900円）</td><td className="px-3 py-3">マット月4回 10,450円／マシン月4回 15,400円</td><td className="px-3 py-3">設備運営管理費 月550円。入会金33,000円（体験当日の入会で0円・最低継続期間あり）</td><td className="px-3 py-3">男女共用。マットとマシンを選べる</td></tr>
                <tr className="border-b border-warm-200 bg-warm-50"><td className="px-3 py-3 font-medium">zen place pilates 田町スタジオ</td><td className="px-3 py-3">田町駅 東口（芝浦口）徒歩5分</td><td className="px-3 py-3">マット 500円・マシン 1,000円（2027年1月1日〜31日の体験予約が対象）・プライベート 5,000円（通常9,900円）</td><td className="px-3 py-3">マット月4回 10,450円／マシン月4回 15,400円</td><td className="px-3 py-3">設備運営管理費 月550円。入会金33,000円（体験当日の入会で0円・最低継続期間あり）</td><td className="px-3 py-3">男女共用。マットとマシンを選べる</td></tr>
                <tr className="border-b border-warm-200"><td className="px-3 py-3 font-medium">Pilates Studio B&B 田町店</td><td className="px-3 py-3">田町駅 芝浦口 徒歩4分</td><td className="px-3 py-3">5,500円（50分）</td><td className="px-3 py-3">パーソナル月4回 39,600円（平日スタンダード）</td><td className="px-3 py-3">入会金 11,000円</td><td className="px-3 py-3">マンツーマン。新規入会は毎月3〜5名ほどの枠</td></tr>
                <tr className="border-b border-warm-200 bg-warm-50"><td className="px-3 py-3 font-medium">CLUB PILATES 田町店</td><td className="px-3 py-3">田町駅 徒歩6分</td><td className="px-3 py-3">0円（30分の体験レッスン）</td><td className="px-3 py-3">EFT4（月4回）14,190円／EFT8（月8回）26,290円／通い放題 40,590円</td><td className="px-3 py-3">入会金 5,500円</td><td className="px-3 py-3">最大12名のグループ</td></tr>
                </tbody>
              </table>
            </div>
            <p className="text-warm-500 text-xs mt-3">体験の無料・割引と入会金の免除は期間限定のキャンペーンです。申し込む前に各公式サイトで最新の条件をご確認ください。出典: <a href="https://the-silk.co.jp/price/" target="_blank" rel="noopener noreferrer" className="underline">the SILK公式サイト（料金）</a>・<a href="https://heso.cc/tokyo/" target="_blank" rel="noopener noreferrer" className="underline">heso TOKYO</a>・<a href="https://www.zenplace.co.jp/price" target="_blank" rel="noopener noreferrer" className="underline">zen place（料金）</a>・<a href="https://www.pilates-bb.com/menu-price" target="_blank" rel="noopener noreferrer" className="underline">ピラティススタジオBB（料金）</a>・<a href="https://clubpilates.co.jp/studio/tamachi/" target="_blank" rel="noopener noreferrer" className="underline">CLUB PILATES 田町店</a>（いずれも2026年12月25日確認）。</p>
          </div>
        </section>
        <AreaConclusion studios={studios} areaName="浜松町" />


        <TableOfContents areaName="浜松町" studioNames={[...studios].sort((a,b)=>(((b as any).officialUrl||'').includes('felmat')?1:0)-(((a as any).officialUrl||'').includes('felmat')?1:0)).map((s) => s.name)} />

        {/* Introduction */}
        <section className="py-12 bg-white">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="text-warm-600 leading-relaxed mb-8">
              本ページでは、浜松町・大門・田町エリアでおすすめのピラティススタジオ6選をまとめました。
            </p>
            <div className="bg-warm-50 border-l-4 border-warm-400 p-6 mb-8">
              <h2 className="text-lg font-bold text-warm-900 mb-4">このような方におすすめです</h2>
              <ul className="space-y-2 text-warm-700">
                <li className="flex items-start">
                  <span className="text-warm-400 mr-2">✓</span>
                  <span>浜松町・大門・田町でピラティススタジオを探している</span>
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

        <PriceComparisonTable studios={studios} areaName="浜松町" />
        <AreaMarketComparison studios={studios} areaName="浜松町" />

        {/* Studios List */}
        <section className="py-16 bg-warm-50" id="studios">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">
              浜松町のおすすめピラティススタジオ6選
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
              浜松町のピラティス料金相場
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
                    <td className="px-4 py-3">10,450円〜15,400円（公式で確認できた店舗・2026年10月20日）</td>
                  </tr>
                  <tr className="border-b border-warm-200 bg-warm-50">
                    <td className="px-4 py-3 font-medium">パーソナルレッスン</td>
                    <td className="px-4 py-3">1回あたり 約9,900円〜12,000円</td>
                  </tr>
                  <tr className="border-b border-warm-200">
                    <td className="px-4 py-3 font-medium">体験レッスン</td>
                    <td className="px-4 py-3">無料〜10,000円（下の「大門駅・浜松町駅からの距離と体験料金」参照）</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="text-warm-600 mt-4 text-sm leading-relaxed">
              浜松町はビジネス街としての性格が強く、仕事帰りの利用を想定した夜間プランや回数券プランが充実しています。賃料が高めのエリアのため料金は全体的にやや高い傾向ですが、法人契約や福利厚生割引に対応しているスタジオもあるのでご確認ください。近隣の新橋エリアと比較検討する方も多いので、両エリアの体験レッスンを受けてみるのも賢い選び方です。
            </p>
          </div>
        </section>

        {/* Cautions Section */}
        {/* 大門駅の検索意図受け皿（大門 無料体験・初心者クエリ）*/}
        <section className="py-16 bg-white" id="daimon">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-4 text-center">
              大門駅でピラティスを探すなら（無料体験・初心者向け）
            </h2>
            <p className="text-warm-600 leading-relaxed text-center mb-8 max-w-2xl mx-auto">
              浜松町駅と大門駅は地下通路でつながる同じエリアで、スタジオはどちらの駅からも徒歩数分の圏内に集まっています。「大門駅」「大門」でピラティスを探している場合も、このページで比較している浜松町・大門エリアのスタジオがそのまま候補になります。
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-warm-50 rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">大門で無料体験できるスタジオ</h3>
                <p className="text-warm-600 leading-relaxed">
                  このページで比較しているスタジオのうち、体験レッスンが無料のスタジオは2社です。たとえば「the SILK 大門浜松町店」は都営浅草線・大江戸線「大門駅」A2出口から徒歩1分・体験レッスン無料で、ウェアやタオルの無料貸出があり手ぶらで体験できます（無料体験の最新の条件は各スタジオの公式サイトでご確認ください／情報引用元: the SILK公式サイト）。
                </p>
              </div>
              <div className="bg-warm-50 rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">大門・浜松町で初心者が選ぶポイント</h3>
                <p className="text-warm-600 leading-relaxed">
                  はじめての方は「未経験者が多いか」「手ぶらで通えるか」を目安にすると安心です。たとえば the SILK 大門浜松町店は体験者の約8割がピラティス未経験からのスタートで、初心者でも始めやすい環境です。まずは無料体験で雰囲気を確かめ、大門駅・浜松町駅のどちらから通いやすいか、時間帯の予約の取りやすさもあわせてお選びください。
                </p>
              </div>
            </div>
            <p className="text-warm-600 text-sm leading-relaxed mt-8 text-center">駅ごとの徒歩分・体験料金・月額の比較は、ページ冒頭の<a href="#daimon-trial" className="underline">大門駅・浜松町駅側と田町・三田駅側の早見表</a>にまとめています。</p>
            <p className="text-center mt-8">
              <a href="#studios" className="inline-block bg-warm-800 text-white rounded-full px-6 py-3 text-sm font-medium hover:bg-warm-900 transition">大門・浜松町のスタジオを料金で比較する</a>
            </p>
          </div>
        </section>

        <section className="py-16 bg-warm-50" id="cautions">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">
              浜松町でスタジオを選ぶ際の注意点
            </h2>
            <div className="space-y-6">
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">都営浅草線・大江戸線「大門駅」からのアクセスを事前確認</h3>
                <p className="text-warm-600 leading-relaxed">
                  浜松町エリアのスタジオは大門駅周辺に集中していますが、出口や改札によって徒歩時間が変わります。初回訪問時は余裕を持って10分前に到着できるよう、事前にルートをご確認ください。大門駅は複数路線が乗り入れるため、利用路線によって最適な出口が異なります。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">ビジネス街特有の予約傾向を把握</h3>
                <p className="text-warm-600 leading-relaxed">
                  浜松町はオフィス街のため、平日ランチタイム（12時〜13時）と夕方以降（18時〜21時）に予約が集中する傾向があります。逆に土日は比較的空いているスタジオが多いので、平日に通いづらい方は週末を狙うのも手です。また、祝日は営業時間が変更になることがあるので事前にご確認ください。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">入会キャンペーンの条件と最低契約期間を確認</h3>
                <p className="text-warm-600 leading-relaxed">
                  浜松町エリアの多くのスタジオでは、初月無料や入会金無料などの魅力的なキャンペーンを実施しています。ただし、3〜6ヶ月の最低契約期間が条件になっていることが大半です。途中解約すると違約金が発生するケースもあるため、契約前に期間と条件を必ずご確認ください。月の途中入会は日割り計算になるかもご確認ください。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">芝公園・御成門方面から通う場合のアクセス</h3>
                <p className="text-warm-600 leading-relaxed">
                  芝公園・御成門エリアは大門駅に隣接しており、浜松町・大門周辺のスタジオへは徒歩圏内で通えます。都営三田線「芝公園駅」「御成門駅」を利用する方は、大門駅方面のスタジオも選択肢に入れて比較するとよいでしょう。芝公園エリア単独ではスタジオ数が限られるため、大門・浜松町のスタジオとあわせて体験レッスンの空き状況・料金を確認するのがおすすめです。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">近隣エリアのスタジオもあわせて比較する</h3>
                <p className="text-warm-600 leading-relaxed">
                  浜松町エリアだけでなく、近隣の<Link href="/area/shimbashi/" className="text-warm-700 underline hover:text-warm-900">新橋</Link>、<Link href="/area/tamachi/" className="text-warm-700 underline hover:text-warm-900">田町</Link>、<Link href="/area/tokyo-station/" className="text-warm-700 underline hover:text-warm-900">東京駅</Link>エリアにもピラティススタジオがあります。通勤経路や生活圏に合わせて複数エリアのスタジオを比較すると、より自分に合ったスタジオが見つかる可能性が高まります。エリアをまたいで通い放題が使えるチェーン店もご検討ください。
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
                  <strong>浜松町エリアの豆知識：</strong>浜松町はビジネスパーソンの利用が多いエリアです。スーツやオフィスカジュアルで来てそのまま着替えたい方は、ロッカールームの広さやシャワーの有無を重視してスタジオをお選びください。ウェアレンタルがあれば、大きな荷物を持ち歩く必要がありません。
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
                  月額1万円台で通えるスタジオです。
                </p>
                <ul className="space-y-2 text-sm">
                  <li className="text-warm-700">• zen place 三田（月4回 10,450円〜）</li>
                  <li className="text-warm-700">• zen place 田町（月4回 10,450円〜）</li>
                </ul>
              </div>
              <div className="border border-warm-200 rounded-lg p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-warm-900 mb-4">女性専用</h3>
                <p className="text-warm-600 text-sm mb-4">
                  女性だけの安心空間です。
                </p>
                <ul className="space-y-2 text-sm">
                  <li className="text-warm-700">• the SILK 大門浜松町（月3回 13,280円〜）</li>
                </ul>
              </div>
              <div className="border border-warm-200 rounded-lg p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-warm-900 mb-4">駅近アクセス</h3>
                <p className="text-warm-600 text-sm mb-4">
                  駅から徒歩5分以内です。
                </p>
                <ul className="space-y-2 text-sm">
                  <li className="text-warm-700">• the SILK（大門駅 徒歩1分）</li>
                  <li className="text-warm-700">• heso TOKYO（大門駅 徒歩2分）</li>
                  <li className="text-warm-700">• zen place 三田（三田駅 直結）</li>
                  <li className="text-warm-700">• Pilates Studio B&B（田町駅 徒歩4分）</li>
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
                <h3 className="text-lg font-bold text-warm-900 mb-2">予算 〜12,000円</h3>
                <p className="text-3xl font-bold text-warm-800 mb-4">月4回</p>
                <p className="text-sm text-warm-600 mb-4">
                  グループレッスンが中心です。
                </p>
                <ul className="text-sm text-warm-700 space-y-1">
                  <li>• zen place 三田（10,450円〜）</li>
                  <li>• zen place 田町（10,450円〜）</li>
                </ul>
              </div>
              <div className="border-2 border-warm-500 rounded-lg p-6 text-center bg-warm-50">
                <div className="inline-block bg-warm-800 text-white text-xs px-3 py-1 rounded-full mb-2">人気</div>
                <h3 className="text-lg font-bold text-warm-900 mb-2">予算 13,000〜16,000円</h3>
                <p className="text-3xl font-bold text-warm-800 mb-4">月3〜4回</p>
                <p className="text-sm text-warm-600 mb-4">
                  マシン専門スタジオです。
                </p>
                <ul className="text-sm text-warm-700 space-y-1">
                  <li>• the SILK（13,280円〜）</li>
                  <li>• CLUB PILATES（月4回 14,190円）</li>
                </ul>
              </div>
              <div className="border-2 border-warm-300 rounded-lg p-6 text-center">
                <h3 className="text-lg font-bold text-warm-900 mb-2">パーソナル 1回 約9,900円〜</h3>
                <p className="text-3xl font-bold text-warm-800 mb-4">パーソナル</p>
                <p className="text-sm text-warm-600 mb-4">
                  完全オーダーメイドです。
                </p>
                <ul className="text-sm text-warm-700 space-y-1">
                  <li>• Pilates Studio B&B（月4回 39,600円）</li>
                  <li>• heso TOKYO（4回チケット 44,000円）</li>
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
                  ダイエット、姿勢改善、体幹強化、産後ケアなど目的によって最適なスタジオは変わります。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <div className="flex items-center mb-4">
                  <span className="bg-warm-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">2</span>
                  <h3 className="text-xl font-bold text-warm-900">予算を決める</h3>
                </div>
                <p className="text-warm-600 leading-relaxed">
                  浜松町エリアの掲載店のうち、公式サイトで料金を確認できた店舗のグループ月4回は10,450円〜15,280円（the SILK 大門浜松町店・zen place pilates 三田スタジオ（マット）・zen place pilates 田町スタジオ（マット）・CLUB PILATES 田町店・2026年10月確認）です。入会金やキャンペーンもご確認ください。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <div className="flex items-center mb-4">
                  <span className="bg-warm-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">3</span>
                  <h3 className="text-xl font-bold text-warm-900">体験レッスンに行く</h3>
                </div>
                <p className="text-warm-600 leading-relaxed">
                  the SILKとCLUB PILATESは無料体験、zen placeはマットグループ500円・マシングループ1,000円（2027年1月のキャンペーン価格・12月29日確認）、B&B田町店は5,500円、heso TOKYOはプライベート10,000円です（公式・2026年10月20日確認）。体験レッスンで実際の雰囲気をご確認ください。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <div className="flex items-center mb-4">
                  <span className="bg-warm-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">4</span>
                  <h3 className="text-xl font-bold text-warm-900">通いやすさを確認する</h3>
                </div>
                <p className="text-warm-600 leading-relaxed">
                  浜松町エリアはJR山手線・都営浅草線・三田線・大江戸線が利用可能です。大門駅からはthe SILKが徒歩1分、heso TOKYOが徒歩2分です。zen place三田は三田駅直結です。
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
              本ページでは、浜松町・大門・田町エリアのおすすめピラティススタジオについてご紹介しました。
            </p>
            <p className="text-warm-600 leading-relaxed mb-6">
              本ページでは、浜松町エリアにあるピラティススタジオから選んだスタジオを掲載しています。スタジオ選びの際の候補としてご活用ください。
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
              体験レッスンは無料〜10,000円です（店舗ごとの金額は上の表をご覧ください）。<br />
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
              <AreaModifierSections studios={studios} areaName="浜松町" />
      </main>
        {/* boost-nav-202606 */}
        <section className="py-12 bg-white">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <div className="bg-warm-50 border border-warm-200 rounded-lg p-6">
              <h2 className="text-lg font-bold text-warm-900 mb-3">📍 料金相場・近隣エリアと比べる</h2>
              <p className="text-warm-600 text-sm mb-4">全国の料金データや他エリアの人気スタジオも見ると、自分に合った1校が選びやすくなります。</p>
              <div className="flex flex-wrap gap-3">
                <Link href="/articles/pilates-ryokin-hakusho/" className="inline-block bg-white border border-warm-200 rounded-full px-4 py-2 text-sm text-warm-700 hover:border-warm-400 hover:text-warm-900 transition">全国の料金相場</Link>
                <Link href="/area/" className="inline-block bg-white border border-warm-200 rounded-full px-4 py-2 text-sm text-warm-700 hover:border-warm-400 hover:text-warm-900 transition">全国のエリア一覧</Link>
                <Link href="/area/akihabara/" className="inline-block bg-white border border-warm-200 rounded-full px-4 py-2 text-sm text-warm-700 hover:border-warm-400 hover:text-warm-900 transition">秋葉原のピラティス</Link>
                <Link href="/area/meguro/" className="inline-block bg-white border border-warm-200 rounded-full px-4 py-2 text-sm text-warm-700 hover:border-warm-400 hover:text-warm-900 transition">目黒のピラティス</Link>
                <Link href="/area/aoyama-itchome/" className="inline-block bg-white border border-warm-200 rounded-full px-4 py-2 text-sm text-warm-700 hover:border-warm-400 hover:text-warm-900 transition">青山一丁目のピラティス</Link>
              </div>
            </div>
          </div>
        </section>


      {/* AIスタジオ相談（遅延ロード・エリア自動セット） */}
      <ConsultantSection areaKey="hamamatsucho" areaName="浜松町" />

                  {/* g1-link-202607 */}
            <div className="my-8 bg-white border border-warm-200 p-5">
              <p className="text-xs text-warm-400 uppercase tracking-[0.15em] mb-2">店舗別ガイド</p>
              <p className="text-sm text-warm-700 font-light leading-relaxed mb-3">このエリアの店舗別に料金・体験レッスン・アクセスを整理した詳細ページがあります。</p>
              <div className="flex flex-wrap gap-2">
                <Link href="/brands/the-silk-daimon-hamamatsucho/" className="text-xs text-warm-800 border border-warm-300 bg-white px-3 py-1.5 hover:border-warm-500 transition-colors">the SILK 大門浜松町店の料金・体験を見る</Link>
              </div>
            </div>
      <RelatedAreas currentSlug="hamamatsucho" />
      <SiteFooter />
      <Script src="https://unpkg.com/lucide@latest" strategy="lazyOnload" />
    </>
  )
}

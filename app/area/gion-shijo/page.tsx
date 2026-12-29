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
import { AreaQuickAnswer } from '@/components/AreaQuickAnswer'



export const metadata = {
  alternates: { canonical: 'https://biyori-pilates.com/area/gion-shijo/' },
  title: '祇園四条のピラティススタジオおすすめ5選｜無料体験・料金で比較',
  description: '祇園四条のピラティススタジオ5社の料金・無料体験・マシン対応を比較しています。初心者向けの選び方、駅近スタジオ、体験レッスン当日の流れまでわかります。',
  keywords: 'ピラティス,祇園四条,四条烏丸,京都,スタジオ,おすすめ,マシンピラティス,体験レッスン,料金,比較',
}

const studios = [
  {
    name: 'zen place pilates 京都',
    officialUrl: 'https://t.felmat.net/fmcl?ak=T98993.1.K142573W.U1357808',
    image: '/images/studios/zen-place-pilates.webp',
    price: '月額 10,450円〜',
    trial: 'マットグループ初回体験 500円（2027年1月の体験キャンペーン・通常3,300円〜）／マシングループ初回体験 1,000円（通常5,000円）／2026-12-29公式確認',
    features: ['マシン完備', '男性利用可', '四条駅徒歩1分', '全国他店利用可'],
    description: '全国150以上のスタジオを展開する国内最大級のピラティス専門スタジオです。阪急「烏丸駅」・京都市営地下鉄「四条駅」12番出口から徒歩1分の好立地です。マットグループ・リフォーマーグループ・プライベートレッスンと豊富なレッスン形式です。男性も受講可能です。',
    access: '阪急「烏丸駅」/ 京都市営地下鉄「四条駅」12番出口 徒歩1分',
    address: '京都府京都市下京区四条通富小路西入立売東町14 イシズミ本社ビル 9F',
    popularPlan: {
      name: 'マットグループ月4回',
      description: 'マットグループレッスン（マットピラティス・ヨガ）を月4回受講できます。マシンのリフォーマーグループは別プラン（月4回 15,400円・グレード共通・開催の有無はスタジオにより異なります）です。',
      price: '月額 10,450円（税込）',
    },
    options: [
      'リフォーマーグループ月4回（月額15,400円）',
      'リフォーマーグループ月8回（月額25,300円）',
      'プライベート月4回（月額38,280円〜）',
      '入会金 33,000円（体験当日入会で無料・公式 2026年12月25日確認）',
    ],
    userProfile: {
      ageRange: '30代〜50代が中心',
      purpose: ['姿勢改善', '体幹強化', 'リラックス', '健康維持'],
    },
    basicInfo: {
      hours: '平日 7:00〜22:00 / 土日祝 7:10〜18:00',
      closed: '不定休',
      facilities: ['リフォーマー', 'キャデラック', 'チェア', '男女別更衣室', 'ロッカー'],
    },
  },
  {
    name: 'ピラティスK 京都四条烏丸店',
    officialUrl: 'https://t.afi-b.com/visit.php?a=O11543l-G384824n&p=E9887623',
    image: '/images/studios/pilates-k.webp',
    price: '月4回 13,420円',
    trial: '体験レッスン 0円',
    features: ['女性専用', 'マシン専門', '烏丸駅徒歩1分', '音楽レッスン'],
    description: '女性専用のマシンピラティス専門スタジオです。阪急京都線「烏丸駅」より徒歩1分です。音楽に合わせたグループレッスンが特徴で、お腹・お尻・二の腕・脚・背中の部位に特化したボディメイクプログラムが充実しています。',
    access: '阪急京都線「烏丸駅」徒歩1分',
    address: '京都府京都市下京区立売西町66 京都証券ビル 6F',
    popularPlan: {
      name: 'マンスリー4メンバー（月4回）',
      description: '平日・土日祝いつでも受講可能です。',
      price: '月4回 13,420円（税込）+ 施設維持費',
    },
    options: [
      'マンスリー8メンバー（月8回）',
      'プレミアムメンバー（毎日2レッスン）',
      '追加受講（1回 2,200円）',
    ],
    userProfile: {
      ageRange: '20代〜40代が中心',
      genderRatio: '女性100%（女性専用）',
      purpose: ['ボディメイク', 'ダイエット', '姿勢改善', 'ストレス解消'],
    },
    basicInfo: {
      hours: '火・水・金 10:00-15:00/17:00-22:00、木 17:30-22:00、土・祝 10:00-19:00、日 10:00-17:30',
      closed: '月曜日',
      facilities: ['リフォーマーマシン', 'ロッカー', 'パウダールーム', 'ウォーターサーバー'],
    },
  },
  {
    name: 'Rintosull 京都四条烏丸店',
    officialUrl: 'https://af.moshimo.com/af/c/click?a_id=5718892&p_id=5919&pc_id=16494&pl_id=75683',
    image: '/images/studios/rintosull.webp',
    price: '月4回 8,800円〜',
    trial: '無料体験会（約45分・公式の店舗ページ・2026年10月24日確認）',
    features: ['LAVA系列', 'マシン専門', '烏丸駅徒歩2分', '割安'],
    description: 'ホットヨガLAVA系列のマシンピラティス専門スタジオです。阪急「烏丸駅」15番出口から徒歩2分です。月4回8,800円とリーズナブルです。プレミアムフリーフルタイム16,800円でLAVA等系列店も利用可能です。キャッシュレス専用店舗です。',
    access: '阪急「烏丸駅」15番出口 徒歩2分 / 京都市営地下鉄「四条駅」1番出口 徒歩5分',
    address: '京都府京都市下京区四条通堺町西入立売中之町94 四条KSビル 2F',
    popularPlan: {
      name: 'マシンピラティス月4回プラン',
      description: 'マシンピラティス月4回です。1回あたり2,200円と割安です。',
      price: '月4回 8,800円（税込）',
    },
    options: [
      '2店舗通い放題プラン（月額13,800円）',
      'プレミアムフリーフルタイム（月額16,800円・LAVA等全店利用可）',
      '運営管理費 毎月680円',
      'キャンペーン価格あり',
    ],
    userProfile: {
      ageRange: '20代〜40代が中心',
      genderRatio: '女性100%（女性専用）',
      purpose: ['ボディメイク', 'ダイエット', 'ヨガ&ピラティス両方', '健康維持'],
    },
    basicInfo: {
      hours: '月〜金 8:50〜22:20 / 土・祝 7:20〜19:35（日によって異なる場合あり）',
      closed: '毎週日曜日・第4木曜日',
      facilities: ['リフォーマーマシン', '更衣室', 'ロッカー', 'キャッシュレス専用'],
    },
  },
  {
    name: 'Pilates MUSE 京都四条大宮',
    image: '/images/studios/pilates-muse.webp',
    price: '月額 10,000円〜（24時間使い放題）',
    trial: '初回グループレッスン 3,000円',
    features: ['女性専用', '24時間営業', '四条大宮駅徒歩1分', '有資格トレーナー'],
    description: '女性専用24時間セルフマシンピラティススタジオです。四条大宮駅から徒歩1分です。月額10,000円で24時間マシン使い放題です。全レッスンを有資格トレーナーが担当する結果重視のスタジオです。祇園四条エリアからもアクセス可能です。',
    access: '阪急京都線「大宮駅」/ 嵐電「四条大宮駅」徒歩1分',
    address: '京都府京都市下京区四条大宮町27-4 KODOビル 4F',
    popularPlan: {
      name: '月額24時間使い放題',
      description: '24時間いつでもセルフマシンピラティスが利用可能です。',
      price: '月額 10,000円（税込）',
    },
    options: [
      '初回事務手数料（11,000円）',
      '初回グループレッスン（3,000円）',
      'パーソナルレッスンあり',
      '24時間セルフ利用',
    ],
    userProfile: {
      ageRange: '20代〜40代が中心',
      genderRatio: '女性100%（女性専用）',
      purpose: ['ボディメイク', 'ダイエット', '姿勢改善', '自主トレーニング'],
    },
    basicInfo: {
      hours: '24時間営業',
      closed: '不定休',
      facilities: ['リフォーマーマシン', 'セルフ利用設備', '更衣室', 'ロッカー'],
    },
  },
  {
    name: 'Pilates KASANE 四条烏丸店',
    officialUrl: 'https://t.afi-b.com/visit.php?a=T15562j-7505717Y&p=E9887623',
    image: '/images/studios/pilates-kasane.webp',
    price: '月4回 15,400円〜',
    trial: '体験レッスン 無料（公式の店舗ページ・2026年10月24日確認。980円は表参道店のみ）',
    features: ['少人数制', 'カルテ管理', '手ぶらで参加可能', '年中無休'],
    description: '最大4名の少人数制セミパーソナルレッスンが特徴のマシンピラティススタジオです。阪急烏丸駅から徒歩1分の GRAND CUBE四条7階にあり、男性も入会できます（公式表記）。有資格インストラクターがカルテで管理しカスタマイズされたレッスンを提供しています。年中無休・朝8時から夜21時まで営業しています。レンタルウェア完備で手ぶらで通えます。',
    access: '阪急「烏丸駅」徒歩1分（公式表記。「烏丸駅・四条駅徒歩2分」とも記載）',
    address: '京都府京都市下京区立売西町71 GRAND CUBE四条7階',
    popularPlan: {
      name: '月4回プラン',
      description: '少人数制セミパーソナルレッスン月4回です。カルテ管理で最適化です。',
      price: '月4回 15,400円（税込）',
    },
    options: [
      '1回あたり 3,025円〜',
      'レンタルウェア完備（手ぶらで参加可能）',
      '体験レッスン 無料（表参道店以外）',
      '最大12名のグループレッスンもあり',
    ],
    userProfile: {
      ageRange: '20代〜40代が中心',
      purpose: ['ボディメイク', '姿勢改善', 'ダイエット', '体幹強化'],
    },
    basicInfo: {
      hours: '8:00〜21:00',
      closed: '年中無休',
      facilities: ['リフォーマーマシン', 'レンタルウェア', '更衣室', 'ロッカー'],
    },
  },
]

const faqs = [
  {
    question: 'ピラティス初心者でも大丈夫ですか？',
    answer: '問題ありません。祇園四条エリアのスタジオのほとんどが初心者歓迎です。ピラティスKは体験0円、Rintosullは月4回8,800円から気軽に始められます。',
  },
  {
    question: 'マットピラティスとマシンピラティスの違いは？',
    answer: 'マットは自重エクササイズ、マシンはリフォーマー等の専用マシンを使用しています。マシンは負荷調整しやすく初心者におすすめです。このエリアはマシン専門スタジオが充実しています。',
  },
  {
    question: '祇園四条エリアのピラティススタジオの料金相場は？',
    answer: 'グループ月4回で8,800円〜15,400円程度です。Rintosullが月4回8,800円で最安級です。Pilates MUSEは月額10,000円で24時間使い放題です。',
  },
  {
    question: 'どのくらいの頻度で通えばいいですか？',
    answer: '初心者は週1〜2回（月4〜8回）がおすすめです。慣れてきたら週2〜3回が目安です。大切なのは継続することです。',
  },
  {
    question: 'ピラティスで痩せますか？',
    answer: 'インナーマッスルを鍛えることで基礎代謝が上がり、太りにくい体質づくりにつながります。2〜3ヶ月の継続が大切です。',
  },
  {
    question: '体験レッスンは何を持っていけばいいですか？',
    answer: '動きやすい服装と飲み物があれば問題ありません。ピラティスK・Rintosull・Pilates KASANE 四条烏丸店は無料、zen place 京都はマットグループの初回が500円（2027年1月のキャンペーン価格・12月29日確認）で体験できます（2026年10月24日確認）。手ぶらで参加できるスタジオもあります。',
  },
  {
    question: 'ピラティスとヨガの違いは何ですか？',
    answer: 'ピラティスは体幹強化に特化しています。ヨガは柔軟性とリラックス重視です。両方やりたい方はRintosullのプレミアムフリープランがおすすめです。',
  },
  {
    question: 'ピラティスで肩こりや腰痛は改善しますか？',
    answer: '姿勢の改善により、肩こりや腰痛の原因へのアプローチが期待できます。zen placeのプライベートレッスンでは体の状態に合わせたカスタマイズが可能です。',
  },
  {
    question: 'ピラティスはどのくらいで効果が出ますか？',
    answer: '2ヶ月を過ぎた頃から効果を実感される方が多くなっています。最低2ヶ月は継続することをおすすめします。',
  },
  {
    question: 'パーソナルとグループ、どちらがおすすめですか？',
    answer: 'パーソナルはzen placeのプライベートレッスンで効果的な指導を受けられます。グループはRintosullなら月4回8,800円からです。まずは体験で試してみることをおすすめします。',
  },
]

export default function GionShijoPage() {
  return (
    <>
      <FAQSchema faqs={faqs} />
      <Navigation />
      <BreadcrumbSchema items={[
        { name: 'ホーム', url: 'https://biyori-pilates.com/' },
        { name: '地域別', url: 'https://biyori-pilates.com/area/' },
        { name: '祇園四条', url: 'https://biyori-pilates.com/area/gion-shijo/' },
      ]} />

      <main className="pt-20 bg-white">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-warm-50 to-warm-100 py-12 md:py-16">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="text-warm-400 text-xs mb-2">更新日 @2026年12月25日</p>
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-warm-900 mb-4">
              ピラティス祇園四条おすすめ5選<br className="hidden md:block" />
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
              <span className="text-warm-600">祇園四条</span>
            </nav>
          </div>
        </section>
        <AreaQuickAnswer areaName="祇園四条" rows={[
          { label: '近い順', text: '祇園四条駅から鴨川を渡った阪急 京都河原町駅の側では、アーバンクラシックピラティス 四条河原町店（京都河原町駅 徒歩3分）が当サイトの掲載店ではいちばん近い候補です。このページの表で比べている5社は、京都河原町駅から阪急で1駅の烏丸駅（徒歩1〜2分に4社）と、2駅の大宮駅（1社）にあります。' },
          { label: '月額', text: '月4回はアーバンクラシック 8,580円、Rintosull 8,800円、zen place マット10,450円・マシン15,400円、ピラティスK 13,420円です（税込）。毎月の管理費は別で、Rintosull 680円、zen place 550円、ピラティスK 825円、アーバンクラシック 480円（4か月目以降）です。' },
          { label: '体験', text: 'アーバンクラシック・ピラティスK・Rintosullは無料。zen placeは2027年1月1日〜31日の体験予約でマット500円・マシン1,000円（通常3,300円・5,000円）です。' },
          { label: '男性', text: 'アーバンクラシックとzen placeは男性も通えます。ピラティスKとRintosullは女性専用です。' },
        ]} note={<>値は各公式サイトの表記です（2026年12月25日確認）。アーバンクラシックピラティス 四条河原町店は<Link href="/area/shijo-kawaramachi/" className="underline">四条河原町のピラティス比較</Link>に掲載しています（<a href="https://urbanclassic.jp/pilates-studio/shijokawaramachi/" target="_blank" rel="nofollow noopener" className="underline">公式の店舗ページ</a>）。</>} />
        {/* 祇園四条駅からの早見表（2026-10-24 新設・2026-11-08 h1 直下へ移して月額・営業時間の列を追加） */}
        <section className="py-6 bg-white" id="from-gion-shijo">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-xl md:text-2xl font-bold text-warm-900 mb-3">祇園四条のピラティス早見表｜駅徒歩・月額・体験</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-sm border-collapse">
                <thead>
                  <tr className="bg-warm-800 text-white"><th className="px-4 py-3 text-left">スタジオ（住所）</th><th className="px-4 py-3 text-left">最寄り駅（公式表記）／祇園四条駅から</th><th className="px-4 py-3 text-left">月額（税込）</th><th className="px-4 py-3 text-left">形式</th><th className="px-4 py-3 text-left">体験</th><th className="px-4 py-3 text-left">営業時間／定休日</th></tr>
                </thead>
                <tbody>
                  <tr className="border-b border-warm-200"><td className="px-4 py-3 font-medium">zen place pilates 京都（立売東町14 イシズミ本社ビル9階）</td><td className="px-4 py-3">阪急 烏丸駅・地下鉄 四条駅 12番出口 徒歩1分／京都河原町駅から阪急で1駅</td><td className="px-4 py-3">マット月4回 10,450円／マシン月4回 15,400円＋設備運営管理費 月550円</td><td className="px-4 py-3">マット・マシンのグループ・プライベート（男女共用）</td><td className="px-4 py-3">マットグループ 500円／マシン 1,000円（2027年1月1日〜31日の体験予約が対象・通常3,300円／5,000円）</td><td className="px-4 py-3">平日 7:00〜22:00・土日祝 7:10〜18:00／記載なし</td></tr>
                  <tr className="border-b border-warm-200 bg-warm-50"><td className="px-4 py-3 font-medium">ピラティスK 京都四条烏丸店（立売西町66 京都証券ビル6F）</td><td className="px-4 py-3">阪急 烏丸駅 東改札 徒歩1分・地下鉄 四条駅 1番出口 徒歩4分／京都河原町駅から阪急で1駅</td><td className="px-4 py-3">月4回 13,420円＋施設維持費 月825円</td><td className="px-4 py-3">マシングループ（女性専用）</td><td className="px-4 py-3">0円</td><td className="px-4 py-3">火・水・金 10:00〜15:00／17:00〜22:00、木 17:30〜22:00、土祝 10:00〜19:00、日 10:00〜17:30／月曜</td></tr>
                  <tr className="border-b border-warm-200"><td className="px-4 py-3 font-medium">Rintosull 京都四条烏丸店（立売中之町94 四条KSビル2F）</td><td className="px-4 py-3">阪急 烏丸駅 15番出口 徒歩2分・地下鉄 四条駅 1番出口 徒歩5分／京都河原町駅から阪急で1駅</td><td className="px-4 py-3">月4回 8,800円＋運営管理費 月680円</td><td className="px-4 py-3">マシングループ（女性専用）</td><td className="px-4 py-3">無料体験会 0円（約45分）</td><td className="px-4 py-3">月〜金 8:50〜22:20・土祝 7:20〜19:35／毎週日曜・第4木曜</td></tr>
                  <tr className="border-b border-warm-200 bg-warm-50"><td className="px-4 py-3 font-medium">Pilates KASANE 四条烏丸店（立売西町71 GRAND CUBE四条7階）</td><td className="px-4 py-3">阪急 烏丸駅 15番口 徒歩1分／京都河原町駅から阪急で1駅</td><td className="px-4 py-3">グループ月4回 15,400円（入会金0円）</td><td className="px-4 py-3">マシングループ（男性も入会可）</td><td className="px-4 py-3">無料</td><td className="px-4 py-3">8:00〜21:00／年中無休</td></tr>
                  <tr className="border-b border-warm-200"><td className="px-4 py-3 font-medium">Pilates MUSE 京都四条大宮（四条大宮町27-4 KODOビル4F）</td><td className="px-4 py-3">阪急 大宮駅・嵐電 四条大宮駅 徒歩約1分／京都河原町駅から阪急で2駅</td><td className="px-4 py-3">セルフ月額 10,000円（会員は24時間マシン利用可）＋事務手数料 11,000円</td><td className="px-4 py-3">少人数グループ・パーソナル（女性専用）</td><td className="px-4 py-3">3,000円（50分の少人数グループ）</td><td className="px-4 py-3">パーソナル受付 9:00〜12:00／13:00〜20:00／記載なし</td></tr>
                </tbody>
              </table>
            </div>
            <p className="text-warm-500 text-xs leading-relaxed mt-3">徒歩分・月額・体験・営業時間は各スタジオの公式ページの表記です（税込。zen place・ピラティスK・Rintosullは2026年12月25日、Pilates KASANE・Pilates MUSEは2026年11月8日確認）。掲載5社はいずれも祇園四条駅の西側（四条烏丸・四条大宮）にあり、京阪「祇園四条駅」から四条大橋を渡った先の阪急「京都河原町駅」から、阪急京都線で烏丸駅は1駅、大宮駅は2駅です。祇園四条駅により近い河原町側には、京都河原町駅 徒歩3分のアーバンクラシックピラティス 四条河原町店（マンスリー4 8,580円・マンスリー8 10,780円・通い放題 12,980円、税込）があります。会社帰りに通うなら、職場や乗り換え駅に近い烏丸の4社を候補にすると比べやすくなります。</p>
          </div>
        </section>
        <AreaConclusion studios={studios} areaName="祇園四条" />


        <TableOfContents areaName="祇園四条" studioNames={[...studios].sort((a,b)=>(((b as any).officialUrl||'').includes('felmat')?1:0)-(((a as any).officialUrl||'').includes('felmat')?1:0)).map((s) => s.name)} />

        {/* Introduction */}
        <section className="py-12 bg-white">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="text-warm-600 leading-relaxed mb-8">
              本ページでは、祇園四条・四条烏丸エリアでおすすめのピラティススタジオ5選をまとめました。
            </p>
            <div className="bg-warm-50 border-l-4 border-warm-400 p-6 mb-8">
              <h2 className="text-lg font-bold text-warm-900 mb-4">このような方におすすめです</h2>
              <ul className="space-y-2 text-warm-700">
                <li className="flex items-start">
                  <span className="text-warm-400 mr-2">✓</span>
                  <span>祇園四条・四条烏丸でピラティススタジオを探している</span>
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
                  <span>阪急・地下鉄から通いやすいスタジオがいい</span>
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

        <PriceComparisonTable studios={studios} areaName="祇園四条" />
        <AreaMarketComparison studios={studios} areaName="祇園四条" />

        {/* Studios List */}
        <section className="py-16 bg-warm-50" id="studios">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">
              祇園四条のおすすめピラティススタジオ5選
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
              祇園四条のピラティス料金相場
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
                    <td className="px-4 py-3">8,800円〜15,400円</td>
                  </tr>
                  <tr className="border-b border-warm-200 bg-warm-50">
                    <td className="px-4 py-3 font-medium">パーソナルレッスン</td>
                    <td className="px-4 py-3">zen place 京都 月4回 38,280円（1回あたり9,570円）</td>
                  </tr>
                  <tr className="border-b border-warm-200">
                    <td className="px-4 py-3 font-medium">体験レッスン</td>
                    <td className="px-4 py-3">無料〜3,000円</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="text-warm-600 mt-4 text-sm leading-relaxed">
              祇園四条は観光地としても人気のエリアですが、ピラティススタジオは隣の河原町・烏丸側に集まっています。近隣の四条河原町エリアと比較検討する方も多いので、両エリアの体験レッスンを受けてみるのも賢い選び方です。
            </p>
          </div>
        </section>

        {/* Cautions Section */}
        <section className="py-16 bg-warm-50" id="cautions">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">
              祇園四条でスタジオを選ぶ際の注意点
            </h2>
            <div className="space-y-6">
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">阪急「烏丸駅」からのアクセスを事前確認</h3>
                <p className="text-warm-600 leading-relaxed">
                  祇園四条エリアのスタジオは烏丸駅周辺に集中していますが、出口や改札によって徒歩時間が変わります。初回訪問時は余裕を持って10分前に到着できるよう、事前にルートをご確認ください。烏丸駅は複数路線が乗り入れるため、利用路線によって最適な出口が異なります。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">観光客と地元利用者で混雑時間が異なる</h3>
                <p className="text-warm-600 leading-relaxed">
                  祇園四条は観光地としても有名なため、観光客向けの体験プランと地元向けの月額プランが分かれているスタジオもあります。紅葉や桜のシーズンは周辺の混雑で移動に時間がかかることがあるため、余裕を持ったスケジュールで通うことをおすすめします。地元にお住まいの方は、平日昼間が比較的予約を取りやすい時間帯です。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">料金プランの種類と契約条件をしっかり比較</h3>
                <p className="text-warm-600 leading-relaxed">
                  祇園四条エリアのスタジオは月額制・回数券制・チケット制など料金プランが多様です。入会キャンペーンを利用する場合は最低契約期間（通常3〜6ヶ月）が設定されることが多いので、自分のライフスタイルに合った期間かどうかをご確認ください。レッスン前日〜当日のキャンセル規定もスタジオごとに異なるため、事前にご確認ください。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">近隣エリアのスタジオもあわせて比較する</h3>
                <p className="text-warm-600 leading-relaxed">
                  祇園四条エリアだけでなく、近隣の<Link href="/area/shijo-kawaramachi/" className="text-warm-700 underline hover:text-warm-900">四条河原町</Link>、<Link href="/area/karasuma-oike/" className="text-warm-700 underline hover:text-warm-900">烏丸御池</Link>、<Link href="/area/kyoto-station/" className="text-warm-700 underline hover:text-warm-900">京都駅</Link>エリアにもピラティススタジオがあります。通勤経路や生活圏に合わせて複数エリアのスタジオを比較すると、より自分に合ったスタジオが見つかる可能性が高まります。エリアをまたいで通い放題が使えるチェーン店もご検討ください。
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
                  <strong>祇園四条エリアの豆知識：</strong>祇園四条は四季折々の風情が楽しめるエリアです。観光シーズンは周辺の混雑で移動に時間がかかることがあるため、時間に余裕を持って出発することをおすすめします。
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
                  月額1万円以下から通えるスタジオです。
                </p>
                <ul className="space-y-2 text-sm">
                  <li className="text-warm-700">• Rintosull（月4回 8,800円〜）</li>
                  <li className="text-warm-700">• Pilates MUSE（月額 10,000円使い放題）</li>
                  <li className="text-warm-700">• zen place pilates（月額 10,450円〜）</li>
                </ul>
              </div>
              <div className="border border-warm-200 rounded-lg p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-warm-900 mb-4">女性専用</h3>
                <p className="text-warm-600 text-sm mb-4">
                  女性だけの安心空間です。
                </p>
                <ul className="space-y-2 text-sm">
                  <li className="text-warm-700">• ピラティスK（音楽レッスン）</li>
                  <li className="text-warm-700">• Pilates MUSE（24時間営業）</li>
                  <li className="text-warm-700">• Rintosull（LAVA系列）</li>
                </ul>
              </div>
              <div className="border border-warm-200 rounded-lg p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-warm-900 mb-4">駅近アクセス</h3>
                <p className="text-warm-600 text-sm mb-4">
                  烏丸駅・四条駅から徒歩5分以内です。
                </p>
                <ul className="space-y-2 text-sm">
                  <li className="text-warm-700">• zen place pilates（四条駅 徒歩1分）</li>
                  <li className="text-warm-700">• ピラティスK（烏丸駅 徒歩1分）</li>
                  <li className="text-warm-700">• Pilates MUSE（大宮駅 徒歩1分）</li>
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
                週1〜2回（月4〜8回）から始めることをおすすめします。最低2〜3ヶ月継続で効果を実感できます。
              </p>
              <h3 className="text-xl font-bold text-warm-900 mb-4">ボディメイクが目的の方</h3>
              <p className="text-warm-600 leading-relaxed mb-6">
                週2〜3回が目安です。3〜6ヶ月で目に見える変化が期待できます。
              </p>
              <h3 className="text-xl font-bold text-warm-900 mb-4">体型維持・健康管理</h3>
              <p className="text-warm-600 leading-relaxed">
                週1回のペースで無理なく継続することをおすすめします。自分のペースが一番です。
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
                <h3 className="text-lg font-bold text-warm-900 mb-2">予算 〜10,500円</h3>
                <p className="text-3xl font-bold text-warm-800 mb-4">月4回〜</p>
                <p className="text-sm text-warm-600 mb-4">
                  グループレッスン・セルフ利用です。
                </p>
                <ul className="text-sm text-warm-700 space-y-1">
                  <li>• Rintosull（8,800円〜）</li>
                  <li>• Pilates MUSE（10,000円使い放題）</li>
                  <li>• zen place（10,450円〜）</li>
                </ul>
              </div>
              <div className="border-2 border-warm-500 rounded-lg p-6 text-center bg-warm-50">
                <div className="inline-block bg-warm-800 text-white text-xs px-3 py-1 rounded-full mb-2">人気</div>
                <h3 className="text-lg font-bold text-warm-900 mb-2">予算 13,000〜16,000円</h3>
                <p className="text-3xl font-bold text-warm-800 mb-4">月4回</p>
                <p className="text-sm text-warm-600 mb-4">
                  マシン完備の大手スタジオです。
                </p>
                <ul className="text-sm text-warm-700 space-y-1">
                  <li>• ピラティスK（13,420円〜）</li>
                  <li>• Pilates KASANE（15,400円〜）</li>
                  <li>• zen place リフォーマー（15,400円〜）</li>
                </ul>
              </div>
              <div className="border-2 border-warm-300 rounded-lg p-6 text-center">
                <h3 className="text-lg font-bold text-warm-900 mb-2">予算 30,000円〜</h3>
                <p className="text-3xl font-bold text-warm-800 mb-4">月4回</p>
                <p className="text-sm text-warm-600 mb-4">
                  完全プライベートです。効果重視の方におすすめです。
                </p>
                <ul className="text-sm text-warm-700 space-y-1">
                  <li>• zen place プライベート（38,280円〜）</li>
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
                  ダイエット、姿勢改善、体幹強化など、目的によって最適なスタジオは変わります。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <div className="flex items-center mb-4">
                  <span className="bg-warm-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">2</span>
                  <h3 className="text-xl font-bold text-warm-900">予算を決める</h3>
                </div>
                <p className="text-warm-600 leading-relaxed">
                  祇園四条エリアの料金相場はグループ月4回で8,800円〜15,400円です。入会金やレンタル料もご確認ください。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <div className="flex items-center mb-4">
                  <span className="bg-warm-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">3</span>
                  <h3 className="text-xl font-bold text-warm-900">体験レッスンに行く</h3>
                </div>
                <p className="text-warm-600 leading-relaxed">
                  ピラティスK・Rintosull・Pilates KASANE 四条烏丸店は無料、zen place 京都はマットグループの初回が500円（2027年1月のキャンペーン価格・12月29日確認）で体験できます（2026年10月24日確認）。体験レッスンで実際の雰囲気をご確認ください。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <div className="flex items-center mb-4">
                  <span className="bg-warm-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">4</span>
                  <h3 className="text-xl font-bold text-warm-900">通いやすさを確認する</h3>
                </div>
                <p className="text-warm-600 leading-relaxed">
                  このエリアは阪急京都線・京都市営地下鉄烏丸線・京阪本線が利用可能です。zen placeとピラティスKは烏丸駅から徒歩1分と抜群のアクセスです。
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
              本ページでは、祇園四条・四条烏丸のおすすめピラティススタジオについてご紹介しました。
            </p>
            <p className="text-warm-600 leading-relaxed mb-6">
              本ページでは、京都の中心部にあるピラティススタジオから選んだスタジオを掲載しています。スタジオ選びの際の候補としてご活用ください。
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
              初回の体験レッスンは無料〜3,000円です（店舗により異なります）。<br />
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
              <AreaModifierSections studios={studios} areaName="祇園四条" />
      </main>
        {/* boost-nav-202606 */}
        <section className="py-12 bg-white">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <div className="bg-warm-50 border border-warm-200 rounded-lg p-6">
              <h2 className="text-lg font-bold text-warm-900 mb-3">📍 近隣エリア・料金データで比較する</h2>
              <p className="text-warm-600 text-sm mb-4">通勤・生活圏のスタジオもあわせて比べると、自分に合った1校が見つかりやすくなります。</p>
              <div className="flex flex-wrap gap-3">
                <Link href="/area/kyoto/" className="inline-block bg-white border border-warm-200 rounded-full px-4 py-2 text-sm text-warm-700 hover:border-warm-400 hover:text-warm-900 transition">京都</Link>
                <Link href="/area/kyoto-shiyakusho-mae/" className="inline-block bg-white border border-warm-200 rounded-full px-4 py-2 text-sm text-warm-700 hover:border-warm-400 hover:text-warm-900 transition">京都市役所前</Link>
                <Link href="/area/karasuma-oike/" className="inline-block bg-white border border-warm-200 rounded-full px-4 py-2 text-sm text-warm-700 hover:border-warm-400 hover:text-warm-900 transition">烏丸御池</Link>
                <Link href="/articles/pilates-ryokin-hakusho/" className="inline-block bg-white border border-warm-200 rounded-full px-4 py-2 text-sm text-warm-700 hover:border-warm-400 hover:text-warm-900 transition">全国ピラティス料金白書2026</Link>
              </div>
            </div>
          </div>
        </section>


      {/* AIスタジオ相談（遅延ロード・エリア自動セット） */}
      <ConsultantSection areaKey="gion-shijo" areaName="祇園四条" />

      <RelatedAreas currentSlug="gion-shijo" />
      <SiteFooter />
      <Script src="https://unpkg.com/lucide@latest" strategy="lazyOnload" />
    </>
  )
}

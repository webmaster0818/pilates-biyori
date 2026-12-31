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
  alternates: { canonical: 'https://biyori-pilates.com/area/shimokitazawa/' },
  title: '下北沢のピラティス11社を比較｜無料体験3社・月額最安5,280円〜',
  description: '下北沢エリアでおすすめのピラティススタジオを料金・無料体験・マシン対応で比較しています。初心者向けの選び方、駅近スタジオ、体験レッスンの有無までわかります。',
  keywords: 'ピラティス,下北沢,東京,世田谷区,スタジオ,おすすめ,マシンピラティス,体験レッスン,料金,比較',
}

const studios = [
  {
    name: 'zen place pilates 下北沢',
    officialUrl: 'https://t.felmat.net/fmcl?ak=T98993.1.K142573W.U1357808',
    image: '/images/studios/zen-place-pilates.webp',
    price: 'マットグループ 月4回 10,450円〜',
    trial: 'マットグループ初回体験 500円（2027年1月の体験キャンペーン・通常最大3,300円）／マシングループ初回体験 1,000円（通常5,000円）／2026-12-29公式確認',
    features: ['マット&マシン', '下北沢駅近', 'AI姿勢分析', '男性利用可'],
    description: '全国150店舗以上展開の大手ピラティススタジオです。下北沢駅から徒歩圏内で、マットグループ・マシングループ・プライベートすべてに対応しています。有資格エデュケーターが在籍し、AIによる姿勢分析を通じて初心者も体の変化を把握しやすくなっています。',
    access: '小田急線・京王井の頭線「下北沢駅」西口改札北側 徒歩1分',
    address: '東京都世田谷区北沢2丁目26-3 Nビル 1階',
    popularPlan: {
      name: 'リフォーマーグループ（月4回）',
      description: 'マシンを使ったグループレッスンです。少人数制で丁寧な指導です。',
      price: '月4回 15,400円（税込）〜',
    },
    options: ['マットグループ（月4回 10,450円・月6回 14,520円・通い放題 16,940円）', 'リフォーマーグループ（月4回 15,400円・月8回 25,300円）', 'プライベート（月4回 38,280円）', '入会金 33,000円（キャンペーンあり）'],
    userProfile: {
      ageRange: '20代〜40代が中心',
      purpose: ['姿勢改善', '体幹強化', 'リフレッシュ', '健康維持'],
    },
    basicInfo: {
      hours: '7:00〜20:55',
      closed: '月末不定休',
      facilities: ['シャワー', 'ロッカー', 'パウダールーム', 'Wi-Fi'],
    },
  },
  {
    name: 'NATURAglam 下北沢',
    image: '/images/studios/naturaglam.webp',
    price: '月4回 5,280円／月8回 8,580円（税込）',
    trial: '体験レッスン 1,000円',
    features: ['女性専用', '東口 徒歩1分', '7スタジオ相互利用', 'マットピラティス'],
    description: '女性専用のヨガ・マットピラティスのスタジオです。月4回5,280円（税別4,800円）、月8回8,580円（税別7,800円）で、都内7スタジオを追加料金なしで利用できます。体験レッスンは1,000円、入会金と事務手数料は0円です。',
    access: '小田急線・京王井の頭線「下北沢駅」東口 徒歩1分',
    address: '東京都世田谷区北沢2-24-9 M’s下北沢2階',
    popularPlan: {
      name: '月4回プラン',
      description: 'マットピラティス月4回です。7スタジオ相互利用可能です。',
      price: '月4回 5,280円（税込・税別4,800円）',
    },
    options: ['月4回 5,280円（税別4,800円）', '月8回 8,580円（税別7,800円）', '7スタジオ相互利用（追加料金なし）', '入会金・事務手数料 0円'],
    userProfile: {
      ageRange: '20代〜40代が中心',
      genderRatio: '女性100%',
      purpose: ['運動習慣づくり', '姿勢改善', '料金重視', 'リラックス'],
    },
    basicInfo: {
      hours: 'スタジオにより異なる',
      closed: '不定休',
      facilities: ['マット', 'ロッカー'],
    },
  },
  {
    name: 'ピラティスミラー 下北沢',
    image: '/images/studios/pilates-mirror.webp',
    price: '月6回 12,100円',
    trial: '体験レッスン 0円',
    features: ['女性専用', 'マシンピラティス', 'グループ&マンツーマン', 'コナミ運営'],
    description: 'コナミスポーツクラブが運営するマシンピラティス専門スタジオです。グループレッスンとマンツーマンの両方に対応しています。月6回12,100円、7回目以降は1回1,100円で追加可能です。プライベートレッスンも30分4,400円からとリーズナブルです。',
    access: '小田急線・京王井の頭線「下北沢駅」東口 徒歩1分',
    address: '東京都世田谷区北沢2-20-14 マツヤ本社ビル2階',
    popularPlan: {
      name: '月会費プラン（月6回）',
      description: 'マシンピラティスが月6回まで定額です。7回目以降は1回1,100円です。',
      price: '月6回 12,100円（税込）',
    },
    options: ['追加レッスン（1回 1,100円）', 'チケット（1回 2,750円）', 'プライベート（30分 4,400円・50分 6,600円）', '入会金 11,000円'],
    userProfile: {
      ageRange: '20代〜50代',
      purpose: ['マシンピラティス', '姿勢改善', '体幹強化', 'ダイエット'],
    },
    basicInfo: {
      hours: 'レッスンスケジュールによる（公式サイトでご確認ください）',
      closed: '毎週金曜日',
      facilities: ['マシン完備', 'フィッティングルーム（カーテン仕切り）', '荷物置きBOX（鍵なし）'],
    },
  },
  {
    name: 'STUDIO IVY 下北沢',
    officialUrl: 'https://t.afi-b.com/visit.php?a=u15511L-8504149a&p=E9887623',
    image: '/images/studios/studio-ivy.webp',
    price: '月2回 15,000円／月4回 28,000円／月8回 52,000円',
    trial: '初回体験 4,500円（通常8,800円）',
    features: ['完全個室パーソナル', 'マシンピラティス', 'オーダーメイド', '全国展開'],
    description: '完全個室のパーソナルマシンピラティス専門スタジオです。一人ひとりに合わせたオーダーメイドプログラムを提供しています。月2回15,000円から、1回あたり6,250円になるのは月12回（75,000円）です。男性も利用できます。',
    access: '小田急線・京王井の頭線「下北沢駅」徒歩4分',
    address: '東京都世田谷区代田5-21-9 ハイバリースクエア下北沢103',
    popularPlan: {
      name: '月2回プラン',
      description: '完全個室パーソナルマシンピラティスです。月2回です。',
      price: '月2回 15,000円',
    },
    options: ['月4回 28,000円／月8回 52,000円／月12回 75,000円', '1回券 8,800円／4回券 32,000円／6回券 45,000円', '入会金 20,000円・事務手数料 3,300円', '体験レッスン 4,500円'],
    userProfile: {
      ageRange: '20代〜40代が中心',
      purpose: ['パーソナル指導', 'ボディメイク', '姿勢改善', '運動不足解消'],
    },
    basicInfo: {
      hours: '8:00〜21:00',
      closed: '不定休',
      facilities: ['完全個室', 'マシン完備', 'ロッカー'],
    },
  },
  {
    name: 'Pilates Studio Muni',
    image: '/images/studios/pilates-muni-shimokitazawa.webp',
    price: 'セミプライベート月2回 9,400円／月4回 17,200円、パーソナル月2回 17,400円／月4回 33,200円',
    trial: 'トライアルレッスン 無料（通常3,300円）',
    features: ['女性専用', '少人数・パーソナル', 'マシンピラティス', '下北沢駅 徒歩4分'],
    description: '女性専用・少人数制のマシンピラティススタジオです。セミプライベートは月2回9,400円から、パーソナルは月2回17,400円からです。1回あたり7,850円になるのは、パーソナルの月8回（62,800円）です。',
    access: '小田急線・京王井の頭線「下北沢駅」徒歩4分',
    address: '東京都世田谷区北沢2-37-18 MANA下北沢4F',
  },
  {
    name: 'ピラティスK 下北沢（近隣）',
    officialUrl: 'https://t.afi-b.com/visit.php?a=O11543l-G384824n&p=E9887623',
    image: '/images/studios/pilates-k.webp',
    price: '月4回 13,420円',
    trial: '下北沢に店舗なし（渋谷店などの体験は公式サイトで確認）',
    features: ['女性専用', 'マシンピラティス', 'おしゃれな空間', '音楽×ピラティス'],
    description: '下北沢駅の周辺に店舗はありません（公式の店舗一覧・2026年12月27日確認）。女性専用のマシンピラティススタジオです。ほかの店舗は月4回13,420円で、音楽に合わせたレッスンやボディメイクのプログラムがあります。',
    access: '下北沢駅の周辺に店舗なし（渋谷店など）',
    address: '下北沢に店舗なし（渋谷店：東京都渋谷区道玄坂2丁目16-8 ビジネスVIP 渋谷道玄坂坂本ビル 1F）',
  },
  {
    name: 'ELEMENT 下北沢（近隣）',
    officialUrl: 'https://t.felmat.net/fmcl?ak=U11199J.1.V154352I.U1357808',
    image: '/images/studios/element.webp',
    price: '月4回 22,000円',
    trial: '下北沢に店舗なし（三軒茶屋本店の体験は3,300円）',
    features: ['マンツーマン30分', 'パーソナル', '短時間集中', '手ぶらで参加可能'],
    description: '下北沢駅の周辺に店舗はありません（公式の店舗一覧・2026年12月27日確認）。近いのは笹塚・三軒茶屋・三宿・経堂の店舗です。1回30分のマンツーマンで、三軒茶屋本店の月4回は22,000円です。',
    access: '下北沢駅の周辺に店舗なし（笹塚・三軒茶屋・三宿・経堂に店舗）',
    address: '下北沢に店舗なし（近隣の店舗は公式サイトでご確認ください）',
  },
  {
    name: 'URBAN CLASSIC PILATES 下北沢（近隣）',
    officialUrl: 'https://t.felmat.net/fmcl?ak=Z11337L.1.X156352B.U1357808',
    image: '/images/studios/urban-classic-pilates.webp',
    price: '月4回 8,580円／月8回 10,780円／通い放題 12,980円（税込）',
    trial: '下北沢に店舗なし（近隣店の体験は公式サイトで確認）',
    features: ['予約不要', '30分レッスン', 'マシンピラティス', '気軽に通える'],
    description: '下北沢駅の周辺に店舗はありません（公式の店舗一覧・2026年12月27日確認）。近いのは経堂店・明大前店・代々木上原店です。予約不要・30分のマシンピラティスで、月4回8,580円（税込）からです。4か月目から運営管理費が月480円かかります。',
    access: '下北沢駅の周辺に店舗なし（経堂・明大前・代々木上原に店舗）',
    address: '下北沢に店舗なし（近隣の店舗は公式サイトでご確認ください）',
  },
  {
    name: 'CALDO 下北沢（近隣）',
    image: '/images/studios/caldo.webp',
    price: '月4回 9,790円〜（税込・三軒茶屋店の料金）',
    trial: '下北沢に店舗なし（三軒茶屋店の体験は公式サイトで確認）',
    features: ['ホットヨガ&ピラティス', '広い施設', '予約不要クラスあり', '初心者歓迎'],
    description: '下北沢の店舗ページは公式サイトにありません（2026年12月27日確認）。近いのは三軒茶屋店です。女性専用のホットヨガスタジオで、上位プランでマシンピラティスも受けられます。',
    access: '下北沢駅の周辺に店舗なし（三軒茶屋駅 徒歩1分に三軒茶屋店）',
    address: '下北沢に店舗なし（三軒茶屋店：東京都世田谷区太子堂2-16-5 さいとうビル2F）',
  },
  {
    name: 'Dr.ピラティス 下北沢店',
    officialUrl: 'https://t.felmat.net/fmcl?ak=Z11979O.1.Z164554L.U1357808',
    image: '/images/studios/dr-pilates.webp',
    price: '月4回(45分) 29,700円〜 / 月4回(60分) 39,600円〜',
    trial: '体験トレーニング 無料（入会金も0円・公式の店舗ページ・2026年12月27日確認）',
    features: ['マンツーマン（パーソナル）', 'マシン・マット両対応', '医師推奨パーソナルジムNo.1受賞'],
    description: '医師推奨のパーソナルジム受賞歴を持つDr.トレーニング系列のパーソナルピラティススタジオです。マシン・マット両対応のマンツーマン指導で、姿勢改善やボディメイクを目指せます。下北沢駅から徒歩3分で、営業時間は9:00〜22:00です。月8回は45分57,600円、60分76,800円です。',
    access: '「下北沢駅」徒歩3分',
    address: '東京都世田谷区北沢2-35-2 第3シンヤシキビル203',
  },
  {
    name: 'パーソナルピラティスT-ÉLAN 下北沢店',
    officialUrl: 'https://t3salon.jp/personalpilates/studio/shimokitazawa/',
    image: '/images/studios/t-elan-shimokitazawa.webp',
    price: '月2回 19,800円／月4回 33,000円（キャンペーン価格・通常38,000円）',
    trial: '体験レッスン 3,300円（キャンペーン価格・当日入会で免除）',
    features: ['完全個室マンツーマン', 'リフォーマー・キャデラック完備', '下北沢駅徒歩約1分', '男女利用可'],
    description: '下北沢駅から徒歩約1分の、完全個室・マンツーマンのパーソナルマシンピラティススタジオです。リフォーマーとキャデラックの両方を備え、マットピラティスにも対応します。カウンセリングからレッスンまで同じトレーナーが担当です。男女とも利用でき、個室のため他の利用者と顔を合わせません。',
    access: '小田急小田原線・京王井の頭線「下北沢駅」徒歩約1分',
    address: '東京都世田谷区北沢2-23-12 アドレス下北沢102号室',
    popularPlan: {
      name: 'ベーシックコース（月4回）',
      description: '完全個室のパーソナルマシンピラティスです。通常は月4回38,000円で、2026年12月27日時点の公式ページではキャンペーン価格33,000円です。',
      price: '月4回 33,000円（税込・通常38,000円）',
    },
    options: ['トライアルコース（月2回 19,800円）', 'アドバンスコース（月6回 48,000円・通常54,000円）／マスターコース（月8回 62,000円・通常66,000円）', 'ビジター券（1回 12,000円）', '登録費用 33,000円（公式ページのキャンペーンで0円）', '初回は最低3ヶ月の継続が必要'],
    userProfile: {
      ageRange: '20〜30代が約6割、40代以降が約4割（公式FAQ）',
      ageRangeVerified: true,
      genderRatio: '女性が多い（男性も利用可）',
      purpose: ['姿勢改善', '肩こり・腰痛のケア', 'ボディライン引き締め', '柔軟性アップ'],
    },
    basicInfo: {
      hours: '8:00〜21:00',
      facilities: ['完全個室', 'リフォーマー', 'キャデラック', '更衣室'],
    },
  },
]

const faqs = [
  {
    question: 'ピラティス初心者でも大丈夫ですか？',
    answer: '問題ありません。下北沢エリアのスタジオはどこも初心者歓迎です。マットのNATURAglamは月4回5,280円（税込）、体験は1,000円です。マシンのピラティスミラーは体験が0円です。',
  },
  {
    question: 'マットピラティスとマシンピラティスの違いは？',
    answer: 'マットは自重で行うエクササイズ、マシンはリフォーマーなどの専用マシンを使ったトレーニングです。マシンはバネの負荷調整で初心者にもおすすめです。',
  },
  {
    question: '下北沢エリアの料金相場は？',
    answer: 'マットのグループは、NATURAglam が月4回5,280円、zen place が月4回10,450円です。マシンのグループは、ピラティスミラーが月6回12,100円、zen place が月4回15,400円です。マンツーマンの月4回は、STUDIO IVY 28,000円、Dr.ピラティス 29,700円（45分）、T-ÉLAN 33,000円（キャンペーン価格）、Pilates Studio Muni 33,200円です（2026年12月27日 各公式で確認）。',
  },
  {
    question: 'どのくらいの頻度で通えばいいですか？',
    answer: '初心者は週1〜2回がおすすめです。慣れてきたら週2〜3回に増やすと効果が出やすくなります。',
  },
  {
    question: 'ピラティスで痩せますか？',
    answer: 'インナーマッスルが鍛えられ基礎代謝が上がるため、太りにくい体質に変わります。最低2〜3ヶ月は継続することをおすすめします。',
  },
  {
    question: '体験レッスンは何を持っていけばいいですか？',
    answer: '動きやすい服装と飲み物があれば問題ありません。多くのスタジオでウェアやタオルのレンタルもあります。',
  },
  {
    question: 'ピラティスとヨガの違いは？',
    answer: 'ピラティスはインナーマッスルの強化・姿勢改善が中心、ヨガは柔軟性向上とリラクゼーションが中心です。',
  },
  {
    question: '肩こりや腰痛は改善しますか？',
    answer: 'はい、ピラティスは姿勢改善を通じて肩こり・腰痛の根本原因にアプローチできます。多くの方が2〜3ヶ月で改善を実感しています。',
  },
  {
    question: '女性専用のスタジオはありますか？',
    answer: '下北沢駅の近くでは、NATURAglam、ピラティスミラー、Pilates Studio Muniが女性専用です。周りの目を気にせず集中してレッスンを受けられます。',
  },
  {
    question: 'パーソナルとグループ、どちらがおすすめ？',
    answer: 'パーソナルは効果が出やすく自分のペースで進められます。グループは安くて仲間と楽しく続けられます。目的と予算でお選びください。',
  },
]

export default function ShimokitazawaPage() {
  return (
    <>
      <FAQSchema faqs={faqs} />
      <Navigation />
      <BreadcrumbSchema items={[
        { name: 'ホーム', url: 'https://biyori-pilates.com/' },
        { name: '地域別', url: 'https://biyori-pilates.com/area/' },
        { name: '下北沢', url: 'https://biyori-pilates.com/area/shimokitazawa/' },
      ]} />

      <main className="pt-20 bg-white">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-warm-50 to-warm-100 py-12 md:py-16">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="text-warm-400 text-xs mb-2">更新日 @2027年01月01日</p>
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-warm-900 mb-4">
              ピラティス下北沢おすすめ11選<br className="hidden md:block" />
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
              <span className="text-warm-600">下北沢</span>
            </nav>
          </div>
        </section>
        <AreaConclusion studios={studios} areaName="下北沢" />


        <section className="py-8 bg-white" id="quick-table"><div className="max-w-5xl mx-auto px-6 lg:px-8"><h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-4 text-center">下北沢のピラティス早見表（料金・体験・場所）</h2><div className="bg-warm-50 border-l-4 border-warm-700 p-4 mb-5 text-sm text-warm-800 leading-relaxed space-y-2"><p className="font-bold">料金の答え（2026年12月27日に各公式ページで確認）</p><p>下北沢で月額が最も安いのは <strong>NATURAglam 下北沢の月4回 5,280円（税込）</strong>で、マットのグループです。マシンのグループはピラティスミラーの月6回 12,100円、zen place の月4回 15,400円です。</p><p>体験が0円なのは、ピラティスミラー・Pilates Studio Muni・Dr.ピラティスの3店です。マンツーマンの月4回は、STUDIO IVY 28,000円、Dr.ピラティス 45分 29,700円、T-ÉLAN 33,000円（キャンペーン価格・通常38,000円）、Muni 33,200円です。</p></div>
          <div className="overflow-x-auto"><table className="w-full min-w-[760px] text-sm border-collapse"><thead><tr className="bg-warm-800 text-white"><th className="px-4 py-3 text-left whitespace-nowrap">スタジオ</th><th className="px-4 py-3 text-left whitespace-nowrap">体験</th><th className="px-4 py-3 text-left whitespace-nowrap">月額・回数の料金</th><th className="px-4 py-3 text-left whitespace-nowrap">形式</th><th className="px-4 py-3 text-left whitespace-nowrap">場所・営業時間</th></tr></thead><tbody>
            <tr className="border-b border-warm-200"><td className="px-4 py-3 font-medium">NATURAglam 下北沢</td><td className="px-4 py-3">1,000円</td><td className="px-4 py-3">月4回 5,280円／月8回 8,580円（税込）</td><td className="px-4 py-3">ヨガ・マットのグループ・女性専用</td><td className="px-4 py-3">東口 徒歩1分</td></tr>
            <tr className="border-b border-warm-200 bg-warm-50"><td className="px-4 py-3 font-medium">ピラティスミラー 下北沢</td><td className="px-4 py-3">0円</td><td className="px-4 py-3">月6回 12,100円（追加 1回 1,100円）、プライベート 30分 4,400円／50分 6,600円</td><td className="px-4 py-3">マシンのグループ・女性専用</td><td className="px-4 py-3">東口 徒歩1分／金曜休</td></tr>
            <tr className="border-b border-warm-200"><td className="px-4 py-3 font-medium">zen place pilates 下北沢</td><td className="px-4 py-3">マット 500円／マシン 1,000円（2027年1月のキャンペーン価格）</td><td className="px-4 py-3">マット 月4回 10,450円／通い放題 16,940円、マシン 月4回 15,400円（税込）</td><td className="px-4 py-3">マット・マシンのグループ、プライベート・男女可</td><td className="px-4 py-3">西口改札北側 徒歩1分／7:00〜20:55</td></tr>
            <tr className="border-b border-warm-200 bg-warm-50"><td className="px-4 py-3 font-medium">Pilates Studio Muni</td><td className="px-4 py-3">0円（通常3,300円）</td><td className="px-4 py-3">セミプライベート 月2回 9,400円／月4回 17,200円、パーソナル 月2回 17,400円／月4回 33,200円</td><td className="px-4 py-3">マシンの少人数・個別・女性専用</td><td className="px-4 py-3">徒歩4分／9:00〜22:00</td></tr>
            <tr className="border-b border-warm-200"><td className="px-4 py-3 font-medium">STUDIO IVY 下北沢</td><td className="px-4 py-3">4,500円</td><td className="px-4 py-3">月2回 15,000円／月4回 28,000円／月8回 52,000円／月12回 75,000円。1回券 8,800円</td><td className="px-4 py-3">完全個室のマンツーマン・男女可</td><td className="px-4 py-3">徒歩4分／8:00〜21:00</td></tr>
            <tr className="border-b border-warm-200 bg-warm-50"><td className="px-4 py-3 font-medium">Dr.ピラティス 下北沢店</td><td className="px-4 py-3">0円</td><td className="px-4 py-3">45分 月4回 29,700円／月8回 57,600円、60分 月4回 39,600円／月8回 76,800円</td><td className="px-4 py-3">マンツーマン</td><td className="px-4 py-3">徒歩3分／9:00〜22:00</td></tr>
            <tr className="border-b border-warm-200"><td className="px-4 py-3 font-medium">T-ÉLAN 下北沢店</td><td className="px-4 py-3">3,300円（当日入会で0円）</td><td className="px-4 py-3">月2回 19,800円／月4回 33,000円（通常38,000円）／月6回 48,000円（通常54,000円）</td><td className="px-4 py-3">完全個室のマンツーマン・男女可</td><td className="px-4 py-3">徒歩1分／8:00〜21:00</td></tr>
          </tbody></table></div>
          <p className="text-xs text-warm-500 mt-3 leading-relaxed">ピラティスK・ELEMENT・URBAN CLASSIC・CALDO は、下北沢駅の周辺に店舗がないため表から外しています。出典：<a href="https://www.naturaglam.com/shimokitazawa/membershipfee/" target="_blank" rel="noopener noreferrer" className="underline">NATURAglam 会費</a>／<a href="https://www.konami.com/sportsclub/pilatesmirror/shimokitazawa/" target="_blank" rel="noopener noreferrer" className="underline">ピラティスミラー 下北沢</a>／<a href="https://www.zenplace.co.jp/studios/pilates-shimokita" target="_blank" rel="noopener noreferrer" className="underline">zen place 下北沢</a>／<a href="https://www.zenplace.co.jp/price" target="_blank" rel="noopener noreferrer" className="underline">zen place 料金</a>／<a href="https://muni-pilates.com/price" target="_blank" rel="noopener noreferrer" className="underline">Pilates Studio Muni 料金</a>／<a href="https://www.pilates-ivy.jp/studio/shimokitazawa" target="_blank" rel="noopener noreferrer" className="underline">STUDIO IVY 下北沢</a>／<a href="https://drpilates.drtraining.jp/location/shimokita/" target="_blank" rel="noopener noreferrer" className="underline">Dr.ピラティス 下北沢店</a>／<a href="https://t3salon.jp/personalpilates/studio/shimokitazawa/" target="_blank" rel="noopener noreferrer" className="underline">T-ÉLAN 下北沢店</a></p>
        </div></section>
        <TableOfContents areaName="下北沢" studioNames={[...studios].sort((a,b)=>(((b as any).officialUrl||'').includes('felmat')?1:0)-(((a as any).officialUrl||'').includes('felmat')?1:0)).map((s) => s.name)} />

        {/* Introduction */}
        <section className="py-12 bg-white">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="text-warm-600 leading-relaxed mb-8">
              本ページでは、下北沢エリア（世田谷区）でおすすめのピラティススタジオ11選をまとめました。小田急線・京王井の頭線が乗り入れる下北沢駅周辺は、演劇・古着・カフェなどサブカルチャーの街として知られていますが、実はピラティススタジオも充実しています。
            </p>
            <div className="bg-warm-50 border-l-4 border-warm-400 p-6 mb-8">
              <h2 className="text-lg font-bold text-warm-900 mb-4">このような方におすすめです</h2>
              <ul className="space-y-2 text-warm-700">
                <li className="flex items-start">
                  <span className="text-warm-400 mr-2">✓</span>
                  <span>下北沢でピラティススタジオを探している</span>
                </li>
                <li className="flex items-start">
                  <span className="text-warm-400 mr-2">✓</span>
                  <span>安くて料金を抑えられるスタジオがいい</span>
                </li>
                <li className="flex items-start">
                  <span className="text-warm-400 mr-2">✓</span>
                  <span>マシンピラティスを体験してみたい</span>
                </li>
                <li className="flex items-start">
                  <span className="text-warm-400 mr-2">✓</span>
                  <span>パーソナルとグループの料金を比較したい</span>
                </li>
                <li className="flex items-start">
                  <span className="text-warm-400 mr-2">✓</span>
                  <span>女性専用スタジオを探している</span>
                </li>
              </ul>
            </div>
            <p className="text-warm-600 leading-relaxed">
              以下では、各スタジオの料金・体験レッスン・特徴をご紹介します。
            </p>
          </div>
        </section>

        <PriceComparisonTable studios={studios} areaName="下北沢" />
        <AreaMarketComparison studios={studios} areaName="下北沢" />

        {/* Studios List */}
        <section className="py-16 bg-warm-50" id="studios">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">
              下北沢のおすすめピラティススタジオ11選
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
              下北沢のピラティス料金相場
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
                    <td className="px-4 py-3">5,280円〜15,400円</td>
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
              下北沢は住宅地としての人気が高く、地元在住の方が徒歩や自転車で通えるスタジオが充実しています。繁華街ほど料金は高くなく、かつ都心へのアクセスも良いバランスの取れたエリアです。平日昼間のクラスは比較的空いている傾向があります。近隣の三軒茶屋エリアと比較検討する方も多いので、両エリアの体験レッスンを受けてみるのも賢い選び方です。
            </p>
          </div>
        </section>

        {/* Cautions Section */}
        <section className="py-16 bg-warm-50" id="cautions">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">
              下北沢でスタジオを選ぶ際の注意点
            </h2>
            <div className="space-y-6">
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">小田急線・京王井の頭線「下北沢駅」からのアクセスを事前確認</h3>
                <p className="text-warm-600 leading-relaxed">
                  下北沢エリアのスタジオは下北沢駅周辺に集中していますが、出口や改札によって徒歩時間が変わります。初回訪問時は余裕を持って10分前に到着できるよう、事前にルートをご確認ください。下北沢駅は複数路線が乗り入れるため、利用路線によって最適な出口が異なります。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">住宅地ならではの予約の特徴を把握</h3>
                <p className="text-warm-600 leading-relaxed">
                  下北沢は住宅地のため、主婦・ママ層が多い平日午前中と、仕事帰りの平日夜が予約のピークタイムです。土日は意外と空いているスタジオも多いので、比較的空いている時間帯を把握しておくと通いやすくなります。子連れ可のクラスがあるスタジオもあるので、お子さまがいる方はご確認ください。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">料金プランの種類と契約条件をしっかり比較</h3>
                <p className="text-warm-600 leading-relaxed">
                  下北沢エリアのスタジオは月額制・回数券制・チケット制など料金プランが多様です。入会キャンペーンを利用する場合は最低契約期間（通常3〜6ヶ月）が設定されることが多いので、自分のライフスタイルに合った期間かどうかをご確認ください。レッスン前日〜当日のキャンセル規定もスタジオごとに異なるため、事前にご確認ください。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">近隣エリアのスタジオもあわせて比較する</h3>
                <p className="text-warm-600 leading-relaxed">
                  下北沢エリアだけでなく、近隣の<Link href="/area/sangenjaya/" className="text-warm-700 underline hover:text-warm-900">三軒茶屋</Link>、<Link href="/area/yoyogi-uehara/" className="text-warm-700 underline hover:text-warm-900">代々木上原</Link>、<Link href="/area/sasazuka/" className="text-warm-700 underline hover:text-warm-900">笹塚</Link>エリアにもピラティススタジオがあります。通勤経路や生活圏に合わせて複数エリアのスタジオを比較すると、より自分に合ったスタジオが見つかる可能性が高まります。エリアをまたいで通い放題が使えるチェーン店もご検討ください。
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
                  <strong>下北沢エリアの豆知識：</strong>下北沢は地元の方が徒歩や自転車で通うケースが多いエリアです。自転車の方はスタジオ近くの駐輪スペースの有無をご確認ください。近場なら荷物も最小限で済むので、気軽に続けやすいのが下北沢の良さです。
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
                <h3 className="text-xl font-bold text-warm-900 mb-4">割安</h3>
                <p className="text-warm-600 text-sm mb-4">
                  月額5,280円から始められます。
                </p>
                <ul className="space-y-2 text-sm">
                  <li className="text-warm-700">• NATURAglam（月4回 5,280円）</li>
                  <li className="text-warm-700">• zen place（マット月4回 10,450円〜）</li>
                  <li className="text-warm-700">• ピラティスミラー（月6回 12,100円）</li>
                </ul>
              </div>
              <div className="border border-warm-200 rounded-lg p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-warm-900 mb-4">女性専用</h3>
                <p className="text-warm-600 text-sm mb-4">
                  安心して通えるスタジオです。
                </p>
                <ul className="space-y-2 text-sm">
                  <li className="text-warm-700">• NATURAglam（ヨガ・マットピラティス）</li>
                  <li className="text-warm-700">• ピラティスミラー（マシン・グループ）</li>
                  <li className="text-warm-700">• Pilates Studio Muni（マシン・少人数）</li>
                </ul>
              </div>
              <div className="border border-warm-200 rounded-lg p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-warm-900 mb-4">パーソナル重視</h3>
                <p className="text-warm-600 text-sm mb-4">
                  マンツーマン指導で効率よく取り組めます。
                </p>
                <ul className="space-y-2 text-sm">
                  <li className="text-warm-700">• STUDIO IVY（月2回 15,000円〜）</li>
                  <li className="text-warm-700">• Pilates Studio Muni（パーソナル月2回 17,400円〜）</li>
                  <li className="text-warm-700">• T-ÉLAN 下北沢店（月2回 19,800円〜・完全個室）</li>
                  <li className="text-warm-700">• Dr.ピラティス 下北沢店（45分 月4回 29,700円〜）</li>
                  <li className="text-warm-700">• ピラティスミラー（プライベート 4,400円〜）</li>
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
                <h3 className="text-lg font-bold text-warm-900 mb-2">予算 〜9,000円/月</h3>
                <p className="text-3xl font-bold text-warm-800 mb-4">マットグループ</p>
                <p className="text-sm text-warm-600 mb-4">
                  とにかく安く始めたい方におすすめです。
                </p>
                <ul className="text-sm text-warm-700 space-y-1">
                  <li>• NATURAglam（月4回 5,280円・月8回 8,580円）</li>
                </ul>
              </div>
              <div className="border-2 border-warm-500 rounded-lg p-6 text-center bg-warm-50">
                <div className="inline-block bg-warm-800 text-white text-xs px-3 py-1 rounded-full mb-2">人気</div>
                <h3 className="text-lg font-bold text-warm-900 mb-2">予算 10,000〜18,000円/月</h3>
                <p className="text-3xl font-bold text-warm-800 mb-4">マシングループ</p>
                <p className="text-sm text-warm-600 mb-4">
                  マシン完備のスタジオでしっかり取り組めます。
                </p>
                <ul className="text-sm text-warm-700 space-y-1">
                  <li>• zen place（マット月4回 10,450円〜）</li>
                  <li>• ピラティスミラー（月6回 12,100円）</li>
                  <li>• zen place（マシン月4回 15,400円）</li>
                  <li>• Pilates Studio Muni（セミプライベート月4回 17,200円）</li>
                </ul>
              </div>
              <div className="border-2 border-warm-300 rounded-lg p-6 text-center">
                <h3 className="text-lg font-bold text-warm-900 mb-2">パーソナル</h3>
                <p className="text-3xl font-bold text-warm-800 mb-4">効果が期待できる</p>
                <p className="text-sm text-warm-600 mb-4">
                  マンツーマンで最大効果です。
                </p>
                <ul className="text-sm text-warm-700 space-y-1">
                  <li>• STUDIO IVY（月2回 15,000円〜）</li>
                  <li>• Dr.ピラティス 下北沢店（45分 月4回 29,700円）</li>
                  <li>• Pilates Studio Muni（月4回 33,200円）</li>
                  <li>• T-ÉLAN 下北沢店（月4回 33,000円・通常38,000円）</li>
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
                  ダイエット、姿勢改善、体幹強化、肩こり・腰痛改善など、目的に応じてスタジオをお選びください。パーソナルは効果重視、グループは楽しさ重視の方に向いています。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <div className="flex items-center mb-4">
                  <span className="bg-warm-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">2</span>
                  <h3 className="text-xl font-bold text-warm-900">予算を決める</h3>
                </div>
                <p className="text-warm-600 leading-relaxed">
                  下北沢には、NATURAglamの月4回5,280円から、パーソナルの月4回28,000円以上まで幅広い選択肢があります。まずは続けやすい価格帯から始めることをおすすめします。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <div className="flex items-center mb-4">
                  <span className="bg-warm-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">3</span>
                  <h3 className="text-xl font-bold text-warm-900">体験レッスンに行く</h3>
                </div>
                <p className="text-warm-600 leading-relaxed">
                  ピラティスミラー、Pilates Studio Muni、Dr.ピラティス 下北沢店は体験が0円です。NATURAglamは1,000円、T-ÉLANは3,300円（当日入会で0円）、STUDIO IVYは4,500円です。実際の雰囲気やインストラクターとの相性を確かめることをおすすめします。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <div className="flex items-center mb-4">
                  <span className="bg-warm-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">4</span>
                  <h3 className="text-xl font-bold text-warm-900">通いやすさを確認する</h3>
                </div>
                <p className="text-warm-600 leading-relaxed">
                  下北沢は小田急線・京王井の頭線が乗り入れ、渋谷・新宿へのアクセスも良好です。古着屋やカフェ、劇場が並ぶサブカルチャーの街で、レッスン前後の時間も楽しめます。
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
              今回は下北沢エリア（東京都世田谷区）のおすすめピラティススタジオ11選をご紹介しました。
            </p>
            <p className="text-warm-600 leading-relaxed mb-6">
              月4回5,280円のNATURAglamから、STUDIO IVYやPilates Studio Muniの本格パーソナルマシンピラティスまで、下北沢には多彩な選択肢が揃っています。女性専用スタジオは、NATURAglam・ピラティスミラー・Pilates Studio Muniの3つです。
            </p>
            <p className="text-warm-600 leading-relaxed mb-6">
              サブカル・演劇・古着の街として知られる下北沢は、おしゃれなスタジオが多く、レッスン前後にカフェや古着屋巡りも楽しめる魅力的なエリアです。
            </p>
            <p className="text-warm-600 leading-relaxed mb-6">
              体験レッスンで実際の雰囲気を確認したうえで、スタジオをお選びください。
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
              下北沢駅周辺の店の体験レッスンは0円〜4,500円です。<br />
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
              <AreaModifierSections studios={studios} areaName="下北沢" />
      </main>
        {/* boost-nav-202606 */}
        <section className="py-12 bg-white">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <div className="bg-warm-50 border border-warm-200 rounded-lg p-6">
              <h2 className="text-lg font-bold text-warm-900 mb-3">📍 近隣エリア・料金データで比較する</h2>
              <p className="text-warm-600 text-sm mb-4">通勤・生活圏のスタジオもあわせて比べると、自分に合った1校が見つかりやすくなります。</p>
              <div className="flex flex-wrap gap-3">
                <Link href="/area/yoyogi-uehara/" className="inline-block bg-white border border-warm-200 rounded-full px-4 py-2 text-sm text-warm-700 hover:border-warm-400 hover:text-warm-900 transition">代々木上原</Link>
                <Link href="/articles/pilates-ryokin-hakusho/" className="inline-block bg-white border border-warm-200 rounded-full px-4 py-2 text-sm text-warm-700 hover:border-warm-400 hover:text-warm-900 transition">全国ピラティス料金白書2026</Link>
              </div>
            </div>
          </div>
        </section>


      {/* AIスタジオ相談（遅延ロード・エリア自動セット） */}
      <ConsultantSection areaKey="shimokitazawa" areaName="下北沢" />

      <RelatedAreas currentSlug="shimokitazawa" />
      <SiteFooter />
      <Script src="https://unpkg.com/lucide@latest" strategy="lazyOnload" />
    </>
  )
}

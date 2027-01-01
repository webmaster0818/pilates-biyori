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
import { AreaQuickAnswer } from '@/components/AreaQuickAnswer'



export const metadata = {
  alternates: { canonical: 'https://biyori-pilates.com/area/denenchofu/' },
  title: '田園調布のピラティス・マシンピラティス5選｜駅徒歩2分圏4社・体験0円3社・料金比較',
  description: '田園調布のマシンピラティス5社を比較。駅徒歩2分圏に4社（Dr.ピラティス徒歩30秒ほか）、グループ月4回13,200円・セミパーソナル月2回11,000円〜・回数券1回2,850円〜、体験0円はTSUTAYA・Pilates Mee・Dr.ピラティスの3社（各公式・2026年10月確認）。',
  keywords: 'ピラティス,田園調布,奥沢,大田区,東京,スタジオ,おすすめ,マシンピラティス,体験レッスン,料金,比較',
}

const studios = [
  {
    name: 'TSUTAYA Conditioning PILATES 田園調布店',
    officialUrl: 'https://tc.tsite.jp/store/tokyo/2240-denenchofu/',
    image: '/images/studios/tsutaya-conditioning-pilates-shonan.webp',
    price: '月4回 13,200円／月8回 22,000円（税込）', trial: '体験レッスン 0円（1人1回まで）',
    features: ['女性専用', '田園調布駅徒歩約2分', '少人数制マシンピラティス', '2025年1月オープン'],
    description: '2025年1月7日にグランドオープンした女性専用・少人数制のマシンピラティススタジオです。公式サイトでは「鍛えるのではなく“整えるピラティス”」と紹介されています。月会費は月4回まで13,200円・月8回まで22,000円の2プランで、上限を超える分は1回3,850円で追加受講できます。2026年11月25日からは1対1のパーソナル（60分 11,000円・2027年1月31日までは8,250円）も始まりました。店内には本に囲まれたスタジオとブックラウンジがあります（公式店舗ページ・お知らせ・税込・2026年12月25日確認）。',
    access: '東急東横線・東急目黒線「田園調布駅」徒歩約2分',
    address: '〒145-0071 東京都大田区田園調布2-40-19 田園調布フォースDC 1F',
    popularPlan: { name: '通常会員 月4回まで', description: '女性専用・少人数制のマシンピラティスです。月内に4回まで受講できます。', price: '月4回 13,200円（税込）' },
    options: ['月8回まで 22,000円', '回数追加受講 1回 3,850円（店頭申込）', '会員登録料 2,200円（初回のみ・公式の店舗ページ 2026年12月1日確認）', '初月の月会費は利用開始日に応じて日割り', 'パーソナル 60分 11,000円（2027年1月31日までは8,250円・チケットの有効期限90日）', '2026年12月25日〜2027年1月31日は入会特典で月会費2カ月分0円'],
    userProfile: { genderRatio: '女性100%（女性専用）', purpose: ['姿勢改善', 'コンディショニング', '運動習慣づくり'] },
    basicInfo: { hours: 'レッスンスケジュール（公式サイトのPDF）で確認', closed: '年中無休（年末年始を除く）', facilities: ['更衣室', 'ブックラウンジ', '駐輪場'] },
  },
  {
    name: 'Pilates Mee 田園調布店',
    officialUrl: 'https://t.felmat.net/fmcl?ak=F10273P.1.9146255O.U1357808',
    image: '/images/studios/pilates-mee.webp', reviewCount: 112,
    price: '月2回 11,000円〜', priceList: ['体験レッスン無料', 'セミパーソナル：月2回 11,000円／月4回 19,800円（税込）', 'パーソナル：月2回 22,000円／月4回 39,600円／月8回 70,400円（税込）'], trial: '体験レッスン無料',
    features: ['女性専用', 'マシンピラティス専門', '最大3名セミパーソナル＋完全パーソナル'],
    description: '最大3名までの少人数セミパーソナル形式の女性専用マシンピラティススタジオです。田園調布駅から徒歩2分です。当日予約・当日キャンセルが可能で忙しい方にも柔軟に対応しています。通い放題コース（月37,500円）は、公式店舗ページでは1回あたり3,750円（利用頻度 月10回の場合で算出）と案内されています（税込・2026年10月21日確認）。',
    access: '田園調布駅 徒歩2分',
    address: '〒145-0071 東京都大田区田園調布3丁目4-5 田園プラザサイトウビル 202',
    popularPlan: { name: '月4回プラン', description: 'セミパーソナル形式のマシンピラティスです。最大3名の少人数制です。', price: '月4回 19,800円（税込）' },
    userProfile: { ageRange: '20代〜40代が中心', genderRatio: '女性100%（女性専用）', purpose: ['ボディメイク', '姿勢改善', '柔軟性向上', 'ダイエット'] },
    basicInfo: { hours: '9:00〜21:15', closed: '不定休', facilities: ['女性専用トイレ', '着替えスペース', '全身鏡'] },
  },
  {
    name: 'STUDIO IVY 奥沢店',
    officialUrl: 'https://t.afi-b.com/visit.php?a=u15511L-8504149a&p=E9887623',
    image: '/images/studios/studio-ivy.webp',
    price: '月2回 15,000円／月4回 28,000円／月8回 52,000円／月12回 75,000円（税込）', trial: '初回体験レッスン 4,500円（税込・通常1回8,800円・2026年12月25日 公式で確認）',
    features: ['1対1のパーソナル専門', '1レッスン50分', '男性も受講可', '奥沢駅徒歩4分'],
    description: 'インストラクターと1対1で受けるパーソナル専門のマシンピラティススタジオです。リフォーマーを使い、カウンセリングの内容をもとにプログラムを組みます。所在地は世田谷区奥沢で、最寄りは東急目黒線の奥沢駅です（徒歩4分）。田園調布駅からは北東へ直線で約500mです。料金は月2回15,000円・月4回28,000円・月8回52,000円・月12回75,000円です（1回あたり6,250〜7,500円）。月額のほかに回数券（4回券32,000円・6回券45,000円・有効期限2ヶ月）があり、回数券は入会金・事務手数料なしで買えます（公式の店舗ページ・料金ページ・税込・2026年12月25日確認）。',
    access: '東急目黒線「奥沢駅」徒歩4分（田園調布駅から直線約500m）',
    address: '〒158-0083 東京都世田谷区奥沢4-9-11 ルアナ奥沢01',
    popularPlan: { name: 'STANDARD（月4回コース）', description: '1対1のパーソナルマシンピラティスです。週1ペースです。', price: '月4回 28,000円（税込・1回あたり7,000円）' },
    options: ['BASIC 月2回 15,000円（1回あたり7,500円）', 'PREMIUM 月8回 52,000円（1回あたり6,500円）', '月12回 75,000円（1回あたり6,250円）', '回数券 1回 8,800円／4回券 32,000円／6回券 45,000円（有効期限2ヶ月・入会金なし）', '入会金・事務手数料 通常23,300円（月額コース・公式の料金ページ）', '1レッスン50分', 'ウォーターサーバーあり'],
    userProfile: { purpose: ['姿勢改善', 'ボディライン', '肩こり・腰痛ケア'] },
    basicInfo: { hours: '8:00〜21:00', facilities: ['リフォーマー', '更衣室', 'ウォーターサーバー'] },
  },
  {
    name: 'Dr.ピラティス 田園調布店',
    image: '/images/studios/dr-pilates.webp',
    officialUrl: 'https://t.felmat.net/fmcl?ak=Z11979O.1.Z164554L.U1357808', reviewCount: 72,
    price: 'パーソナル 45分 8,300円〜（都度払い）', trial: '体験トレーニング 0円（公式店舗ページ・2026年12月25日確認）',
    features: ['駅徒歩30秒', '医学的アプローチ', 'マンツーマン専門', '9:00〜22:00営業'],
    description: '田園調布駅（東口）から徒歩30秒、「Rehello by BOOKOFF 田園調布店」の2階にあるマンツーマン専門のパーソナルピラティスジムです。「ピラティスで整えて、トレーニングで鍛える」二段階アプローチが特徴で、公式サイトでは、アメリカの準医療資格（ATC）やメジャーリーグでの指導経験をもとにメソッドを構築したと紹介されています。料金は都度払い（45分 8,300円／60分 11,000円／90分 16,500円）と、60分のチケット制（16回 172,800円／24回 252,000円／32回 326,400円）です。入会金・体験トレーニングはどちらも0円です（公式の店舗ページと料金ページ・税込・2026年12月25日確認）。',
    access: '東急東横線・目黒線「田園調布駅」徒歩30秒',
    address: '〒145-0071 東京都大田区田園調布2-50-9 第二開発ビル 2F',
    popularPlan: { name: 'ワークアウトプラン（60分・16回チケット）', description: 'マンツーマンのチケット制です。1回あたり10,800円で、24回は10,500円、32回は10,200円です。', price: '16回 172,800円（税込）' },
    options: ['スポット 45分 8,300円／60分 11,000円／90分 16,500円', '60分チケット 24回 252,000円／32回 326,400円', '入会金 0円（公式店舗ページの表記）', '指名料 1,100円〜5,500円', 'レンタルウェア上下 500円'],
    userProfile: { purpose: ['姿勢改善', '肩こり・腰痛ケア', 'ボディメイク', 'トレーニングとの併用'] },
    basicInfo: { hours: '9:00〜22:00', facilities: ['個室', '更衣室', '体組成計', '水素水サーバー', 'レンタルウェア・タオル'] },
  },
  {
    name: 'ピラティスステーションライト 田園調布stn.',
    officialUrl: 'https://pilates-light.com/%E3%83%94%E3%83%A9%E3%83%86%E3%82%A3%E3%82%B9%E3%82%B9%E3%83%86%E3%83%BC%E3%82%B7%E3%83%A7%E3%83%B3%E3%83%A9%E3%82%A4%E3%83%88-%E7%94%B0%E5%9C%92%E8%AA%BF%E5%B8%83stn/',
    price: 'グループ 1回 2,850円〜3,500円（回数券制）', trial: '体験 グループ3,500円・マシンプライベート7,700円・セミプライベート4,400円/名（公式の料金表・税込・2026年11月11日確認）',
    features: ['田園調布駅徒歩2分', '定員3名のマシングループ', '月謝なしの回数券制', 'フルイクイップメント'],
    description: '2022年5月オープンのピラティス専門スタジオです。田園調布駅から徒歩2分です（公式表記）。リフォーマーなどのフルイクイップメントを備え、定員3名のリフォーマーグループ（45分・60分）、2〜3名のセミプライベート、マシンプライベートから選べます。料金は月謝ではなく、全店舗・全レッスン共通の回数券「WATT」制（1WATT 3,500円／10WATT 30,500円／30WATT 88,500円／60WATT 171,000円・税込）で、グループは1回2,850〜3,500円、プライベートは1回8,550〜10,500円が目安です（公式店舗ページ・2026年10月11日確認）。',
    access: '東急東横線・目黒線「田園調布駅」徒歩2分',
    address: '〒145-0071 東京都大田区田園調布2丁目51-4 フランス屋ビル2F',
    popularPlan: { name: 'リフォーマーグループ（定員3名）', description: '4種のテーマから選べる少人数のマシングループです。45分・60分です。', price: '1回 2,850円〜3,500円（税込・回数券の枚数による）' },
    options: ['マシンプライベート 1回 8,550円〜10,500円', 'セミプライベート（2〜3名）1人 5,700円〜7,000円', '指名プライベート 1回 11,400円〜14,000円', '回数券は会員同士でシェア可'],
    basicInfo: { facilities: ['リフォーマー', 'フルイクイップメント'] },
  },
]

const faqs = [
  { question: 'ピラティス初心者でも大丈夫ですか？', answer: '問題ありません。STUDIO IVY 奥沢店は公式の店舗ページで「入会者の約7割がマシンピラティス未経験の方」と紹介しています。少人数のTSUTAYA Conditioning PILATESや最大3名のPilates Meeも、初めての方が体験から始めやすい形式です。' },
  { question: 'マットピラティスとマシンピラティスの違いは？', answer: 'マットは自重エクササイズ、マシンはリフォーマー等の専用マシンを使用しています。マシンは負荷調整しやすく初心者におすすめです。田園調布はマシン専門スタジオが充実しています。' },
  { question: '田園調布のピラティスの料金相場は？', answer: '掲載5店の公式料金（税込）では、少人数・セミパーソナルの月4回が13,200円（TSUTAYA Conditioning PILATES）〜19,800円です（Pilates Mee）。1対1のパーソナルは1回あたり6,250円（STUDIO IVY 月12回）〜16,500円（Dr.ピラティス 90分スポット）です。' },
  { question: 'どのくらいの頻度で通えばいいですか？', answer: '初心者は週1〜2回がおすすめです。慣れたら週2〜3回に増やすと効果的です。Pilates Meeの通い放題プランなら毎日でも通えます。' },
  { question: 'ピラティスで痩せますか？', answer: 'インナーマッスルを鍛えることで基礎代謝が上がり、太りにくい体質づくりにつながります。2〜3ヶ月の継続で体の変化を実感される方が多くなっています。' },
  { question: '体験レッスンは何を持っていけばいいですか？', answer: '動きやすい服装と飲み物があれば問題ありません。STUDIO IVYはウォーターサーバーがあるので水の持参は不要と案内しています。靴下（グリップソックス推奨）も忘れずにご用意ください。' },
  { question: '男性でも通えるスタジオはありますか？', answer: 'STUDIO IVY 奥沢店は男性も通えます（公式FAQに記載）。Dr.ピラティスはマンツーマン形式で、店舗ページに性別の制限の記載はありません。TSUTAYA Conditioning PILATESとPilates Meeは女性専用です。' },
  { question: 'パーソナルレッスンとグループレッスンどちらがおすすめ？', answer: '初心者や体の悩みがある方はパーソナルがおすすめです。Dr.ピラティスやSTUDIO IVYで個別指導を受けられます。費用を抑えるなら、少人数のマシンレッスンのTSUTAYA Conditioning PILATES（月4回13,200円）か、ピラティスステーションライトのグループです（1回2,850円〜）。' },
  { question: '田園調布駅から近いスタジオは？', answer: 'Dr.ピラティスが駅徒歩30秒で最寄りです。TSUTAYA Conditioning・Pilates Mee・ピラティスステーションライトが徒歩2分です。' },
  { question: 'ピラティスはどのくらいで効果が出ますか？', answer: '2ヶ月を過ぎた頃から効果を実感される方が多くなっています。姿勢改善は比較的早く、ボディメイクは3ヶ月程度の継続がおすすめです。' },
]

export default function DenenchofuPage() {
  return (
    <>
      <FAQSchema faqs={faqs} />
      <Navigation />
      <BreadcrumbSchema items={[
        { name: 'ホーム', url: 'https://biyori-pilates.com/' },
        { name: '地域別', url: 'https://biyori-pilates.com/area/' },
        { name: '田園調布', url: 'https://biyori-pilates.com/area/denenchofu/' },
      ]} />

      <main className="pt-20 bg-white">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-warm-50 to-warm-100 py-12 md:py-16">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="text-warm-400 text-xs mb-2">更新日 @2027年01月01日</p>
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-warm-900 mb-4">
              田園調布のピラティス・マシンピラティスおすすめ5選<br className="hidden md:block" />
              駅徒歩2分圏の料金・体験レッスンを比較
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
              <span className="text-warm-600">田園調布</span>
            </nav>
          </div>
        </section>

        <AreaQuickAnswer areaName="田園調布" rows={[
          { label: '店舗数', text: '田園調布駅から徒歩2分圏に4社（Dr.ピラティス 徒歩30秒、TSUTAYA Conditioning PILATES・Pilates Mee・ピラティスステーションライト 各徒歩2分）、隣の奥沢駅にSTUDIO IVY 奥沢店（徒歩4分）があり、計5社を掲載しています。' },
          { label: '料金', text: 'マシンのグループはTSUTAYA Conditioning PILATES 月4回13,200円（女性専用・少人数）、セミパーソナル（最大3名）はPilates Mee 月2回11,000円〜、回数券制のステーションライトはグループ1回2,850〜3,500円。マンツーマンはSTUDIO IVY 月4回28,000円（50分）、Dr.ピラティス 都度45分8,300円・60分11,000円、TSUTAYAのパーソナル 60分11,000円（2027年1月31日までは8,250円）です（税込）。' },
          { label: '体験', text: 'TSUTAYA Conditioning PILATES・Pilates Mee・Dr.ピラティスが0円。ピラティスステーションライトはグループ3,500円、STUDIO IVYは4,500円です（2026年12月25日 公式で確認）。Pilates Meeの体験は入店から退店まで60分（レッスン40分＋カウンセリング・料金説明20分）と公式FAQにあります。' },
          { label: 'マシン', text: '掲載5店はすべてリフォーマーなどのマシンで受けられます。マットのレッスンもあると公式に書かれているのはDr.ピラティス（公式FAQ「マシンだけでなく、マットやトレーニングなども提供」）です。女性専用はTSUTAYA Conditioning PILATESとPilates Mee、男性も受けられると公式FAQに書かれているのはSTUDIO IVYです。Dr.ピラティスとステーションライトは公式店舗ページに性別の記載がありません。' },
          { label: '回数券', text: '月謝なしで通えるのは3店です。ピラティスステーションライト（グループ1回3,500円・10枚30,500円）、STUDIO IVY（1回8,800円・4回券32,000円・有効期限2ヶ月・入会金なし）、Dr.ピラティス（都度45分8,300円〜・60分16回172,800円・入会金0円）。ステーションライトだけ入会金11,000円がかかります（税込）。' },
          { label: '選び方', text: '月1万円台でマシンを続けたいならTSUTAYAかPilates Mee、月謝なしで通いたいならステーションライト、マンツーマンならDr.ピラティスかSTUDIO IVYが候補です。' },
        ]} note="値は各公式サイトの表記（2026年12月25日確認）。駅からの距離・月額はすぐ下、入会金・営業時間はその下の早見表にまとめています。" />

        {/* 駅別早見表（2026-10-16 追加・徒歩分数は公式表記、直線距離は国土地理院の住所検索の座標から算出） */}
        <section className="py-8 bg-white" id="by-station"><div className="max-w-4xl mx-auto px-6 lg:px-8"><h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-4 text-center">田園調布駅からの距離で比べる早見表</h2><p className="text-warm-600 leading-relaxed mb-6 text-sm">掲載5店のうち4店は田園調布駅から徒歩2分以内に集まっています。STUDIO IVYだけは世田谷区奥沢にあり、最寄りは東急目黒線の奥沢駅です。徒歩分数・住所・料金は各スタジオの公式サイトの表記です（2026年12月25日再確認・税込）。</p><div className="overflow-x-auto"><table className="w-full text-sm border-collapse"><thead><tr className="bg-warm-800 text-white"><th className="px-4 py-3 text-left">スタジオ</th><th className="px-4 py-3 text-left">駅からの距離</th><th className="px-4 py-3 text-left">形式（マシン）</th><th className="px-4 py-3 text-left">女性専用か</th><th className="px-4 py-3 text-left">料金の目安</th><th className="px-4 py-3 text-left">体験</th></tr></thead><tbody>
          <tr className="border-b border-warm-200"><td className="px-4 py-3 font-medium">Dr.ピラティス 田園調布店</td><td className="px-4 py-3">田園調布駅 徒歩30秒（田園調布2-50-9）</td><td className="px-4 py-3">マンツーマン（マシン・マット）</td><td className="px-4 py-3">公式店舗ページに記載なし</td><td className="px-4 py-3">都度 45分 8,300円／60分 11,000円（60分チケットは1回10,200円〜）</td><td className="px-4 py-3">0円</td></tr>
          <tr className="border-b border-warm-200 bg-warm-50"><td className="px-4 py-3 font-medium">Pilates Mee 田園調布店</td><td className="px-4 py-3">田園調布駅 徒歩2分（田園調布3-4-5）</td><td className="px-4 py-3">最大3名のセミパーソナル／パーソナル（マシン）</td><td className="px-4 py-3">女性専用</td><td className="px-4 py-3">月2回 11,000円／月4回 19,800円</td><td className="px-4 py-3">無料</td></tr>
          <tr className="border-b border-warm-200"><td className="px-4 py-3 font-medium">ピラティスステーションライト 田園調布stn.</td><td className="px-4 py-3">田園調布駅 徒歩2分（田園調布2-51-4）</td><td className="px-4 py-3">定員3名のリフォーマーグループ／マシンプライベート</td><td className="px-4 py-3">公式店舗ページに記載なし</td><td className="px-4 py-3">グループ1回 2,850〜3,500円（回数券）</td><td className="px-4 py-3">グループ 3,500円／プライベート 7,700円</td></tr>
          <tr className="border-b border-warm-200 bg-warm-50"><td className="px-4 py-3 font-medium">TSUTAYA Conditioning PILATES 田園調布店</td><td className="px-4 py-3">田園調布駅 徒歩約2分（田園調布2-40-19）</td><td className="px-4 py-3">少人数のマシン／パーソナル（60分）</td><td className="px-4 py-3">女性専用</td><td className="px-4 py-3">月4回 13,200円／月8回 22,000円</td><td className="px-4 py-3">0円（1人1回）</td></tr>
          <tr className="border-b border-warm-200"><td className="px-4 py-3 font-medium">STUDIO IVY 奥沢店</td><td className="px-4 py-3">奥沢駅 徒歩4分／田園調布駅から直線約500m（奥沢4-9-11）</td><td className="px-4 py-3">1対1のパーソナル（リフォーマー）</td><td className="px-4 py-3">男性も可（公式FAQ）</td><td className="px-4 py-3">月2回 15,000円／月4回 28,000円（1回6,250〜7,500円）</td><td className="px-4 py-3">4,500円</td></tr>
        </tbody></table></div><p className="text-warm-600 leading-relaxed mt-4 text-sm">男性も受けられると公式に書かれているのは STUDIO IVY（公式FAQ「男性の方にもお受けいただいております」）です。Dr.ピラティス（マンツーマン）とピラティスステーションライトは公式店舗ページに性別の記載がないため、予約時にご確認ください。Pilates Mee と TSUTAYA Conditioning PILATES は女性専用です。月謝制ではなく回数券で通いたい場合は、ピラティスステーションライトのWATT制（1WATT 3,500円〜60WATT 171,000円）が候補になります。</p></div></section>

        <TableOfContents areaName="田園調布" studioNames={[...studios].sort((a,b)=>(((b as any).officialUrl||'').includes('felmat')?1:0)-(((a as any).officialUrl||'').includes('felmat')?1:0)).map((s) => s.name)} />

        {/* Introduction */}
        <section className="py-12 bg-white">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="text-warm-600 leading-relaxed mb-8">
              本ページでは、田園調布・奥沢エリアでおすすめのピラティススタジオ5選をまとめました。
            </p>
            <div className="bg-warm-50 border-l-4 border-warm-400 p-6 mb-8">
              <h2 className="text-lg font-bold text-warm-900 mb-4">このような方におすすめです</h2>
              <ul className="space-y-2 text-warm-700">
                <li className="flex items-start">
                  <span className="text-warm-400 mr-2">✓</span>
                  <span>田園調布でピラティススタジオを探している</span>
                </li>
                <li className="flex items-start">
                  <span className="text-warm-400 mr-2">✓</span>
                  <span>マシンピラティスを体験してみたい</span>
                </li>
                <li className="flex items-start">
                  <span className="text-warm-400 mr-2">✓</span>
                  <span>閑静な環境で質の高いレッスンを受けたい</span>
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


        {/* 初期費用・営業時間の早見表（2026-10-21 追加・各公式店舗ページで当日確認した表示のみ。記載の無い項目は「記載なし」） */}
        <section className="py-12 bg-warm-50" id="fees-hours"><div className="max-w-4xl mx-auto px-6 lg:px-8"><h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-4 text-center">入会金・体験料金・営業時間の早見表</h2><p className="text-warm-600 leading-relaxed mb-6 text-sm">月額だけでなく、入会時にかかる費用と通える時間帯も店舗ごとに異なります。下表は各スタジオの公式店舗ページ（ステーションライトとSTUDIO IVYの入会時の費用は公式の料金ページ）に表示されている内容です（2026年12月25日確認・税込）。公式店舗ページに記載の無い項目は「記載なし」としています。</p><div className="overflow-x-auto"><table className="w-full text-sm border-collapse"><thead><tr className="bg-warm-800 text-white"><th className="px-4 py-3 text-left">スタジオ</th><th className="px-4 py-3 text-left">入会時の費用</th><th className="px-4 py-3 text-left">体験</th><th className="px-4 py-3 text-left">1回あたりの目安</th><th className="px-4 py-3 text-left">営業時間</th><th className="px-4 py-3 text-left">定休日</th></tr></thead><tbody>
          <tr className="border-b border-warm-200 bg-white"><td className="px-4 py-3 font-medium">Dr.ピラティス 田園調布店</td><td className="px-4 py-3">入会金 0円</td><td className="px-4 py-3">0円</td><td className="px-4 py-3">45分 8,300円（都度）／60分 10,200円（32回チケット）〜11,000円（都度）</td><td className="px-4 py-3">9:00〜22:00</td><td className="px-4 py-3">記載なし</td></tr>
          <tr className="border-b border-warm-200"><td className="px-4 py-3 font-medium">Pilates Mee 田園調布店</td><td className="px-4 py-3">記載なし（公式店舗ページの料金一覧に入会金の表示なし）</td><td className="px-4 py-3">0円</td><td className="px-4 py-3">セミパーソナル 4,950円（月4回）〜5,500円（月2回）</td><td className="px-4 py-3">9:00〜21:15</td><td className="px-4 py-3">不定休</td></tr>
          <tr className="border-b border-warm-200 bg-white"><td className="px-4 py-3 font-medium">ピラティスステーションライト 田園調布stn.</td><td className="px-4 py-3">入会金 11,000円（公式の料金表・月謝なしの回数券制）</td><td className="px-4 py-3">グループ 3,500円・プライベート 7,700円・セミ 4,400円/名</td><td className="px-4 py-3">グループ 2,850〜3,500円（回数券の枚数による）</td><td className="px-4 py-3">記載なし</td><td className="px-4 py-3">記載なし</td></tr>
          <tr className="border-b border-warm-200"><td className="px-4 py-3 font-medium">TSUTAYA Conditioning PILATES 田園調布店</td><td className="px-4 py-3">会員登録料 2,200円（初回のみ）。2026年12月25日〜2027年1月31日は入会特典で月会費2カ月分0円</td><td className="px-4 py-3">0円（1人1回）</td><td className="px-4 py-3">月4回 3,300円／月8回 2,750円（月会費÷回数）</td><td className="px-4 py-3">レッスンスケジュール（PDF）で確認</td><td className="px-4 py-3">年中無休（年末年始を除く）</td></tr>
          <tr className="border-b border-warm-200 bg-white"><td className="px-4 py-3 font-medium">STUDIO IVY 奥沢店</td><td className="px-4 py-3">入会金・事務手数料 通常23,300円（回数券で通う場合はなし）</td><td className="px-4 py-3">4,500円</td><td className="px-4 py-3">6,250円（月12回）〜7,500円（月2回）</td><td className="px-4 py-3">8:00〜21:00</td><td className="px-4 py-3">記載なし</td></tr>
        </tbody></table></div><p className="text-warm-600 leading-relaxed mt-4 text-sm">1回あたりの目安は、Dr.ピラティス・Pilates Mee・STUDIO IVY は公式店舗ページの「1回あたり」表記、TSUTAYA Conditioning PILATES は月会費を月の上限回数で割った値です。Pilates Mee の通い放題コース（月37,500円）は、公式店舗ページでは月10回利用で1回あたり3,750円と案内されています。駐輪場は TSUTAYA Conditioning PILATES の公式店舗ページに「あり」と記載があります。</p></div></section>

        {/* 近隣駅（2026-10-21 追加・駅数は東急線の路線図による） */}
        <section className="py-12 bg-white" id="nearby-stations"><div className="max-w-4xl mx-auto px-6 lg:px-8"><h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-4 text-center">近隣駅から比べる</h2><p className="text-warm-600 leading-relaxed mb-6 text-sm">田園調布駅には東急東横線と東急目黒線が乗り入れています。田園調布駅周辺の5店で条件が合わない場合は、次の駅のスタジオもあわせて比較できます。</p><div className="overflow-x-auto"><table className="w-full text-sm border-collapse"><thead><tr className="bg-warm-800 text-white"><th className="px-4 py-3 text-left">駅</th><th className="px-4 py-3 text-left">田園調布駅からの行き方</th><th className="px-4 py-3 text-left">比較ページ</th></tr></thead><tbody>
          <tr className="border-b border-warm-200"><td className="px-4 py-3 font-medium">奥沢</td><td className="px-4 py-3">東急目黒線で隣の駅（STUDIO IVY 奥沢店の最寄り駅）</td><td className="px-4 py-3">本ページの STUDIO IVY 奥沢店</td></tr>
          <tr className="border-b border-warm-200 bg-warm-50"><td className="px-4 py-3 font-medium">自由が丘</td><td className="px-4 py-3">東急東横線で隣の駅</td><td className="px-4 py-3"><Link href="/area/jiyugaoka/" className="text-warm-700 underline hover:text-warm-900">自由が丘のピラティス</Link></td></tr>
          <tr className="border-b border-warm-200"><td className="px-4 py-3 font-medium">都立大学</td><td className="px-4 py-3">東急東横線で2駅（自由が丘の次）</td><td className="px-4 py-3"><Link href="/area/toritsu-daigaku/" className="text-warm-700 underline hover:text-warm-900">都立大学のピラティス</Link></td></tr>
          <tr className="border-b border-warm-200 bg-warm-50"><td className="px-4 py-3 font-medium">武蔵小杉</td><td className="px-4 py-3">東急東横線・目黒線で3駅（多摩川・新丸子の次）</td><td className="px-4 py-3"><Link href="/area/musashikosugi/" className="text-warm-700 underline hover:text-warm-900">武蔵小杉のピラティス</Link></td></tr>
          <tr className="border-b border-warm-200"><td className="px-4 py-3 font-medium">二子玉川</td><td className="px-4 py-3">自由が丘で東急大井町線に乗り換えて5駅</td><td className="px-4 py-3"><Link href="/area/futakotamagawa/" className="text-warm-700 underline hover:text-warm-900">二子玉川のピラティス</Link></td></tr>
        </tbody></table></div></div></section>

        <PriceComparisonTable studios={studios} areaName="田園調布" />

        {/* Studios List */}
        <section className="py-16 bg-warm-50" id="studios">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">
              田園調布のおすすめピラティススタジオ5選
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
              田園調布のピラティス料金相場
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
                    <td className="px-4 py-3">13,200円〜19,800円</td>
                  </tr>
                  <tr className="border-b border-warm-200 bg-warm-50">
                    <td className="px-4 py-3 font-medium">パーソナルレッスン</td>
                    <td className="px-4 py-3">1回 6,250円〜16,500円</td>
                  </tr>
                  <tr className="border-b border-warm-200">
                    <td className="px-4 py-3 font-medium">体験レッスン</td>
                    <td className="px-4 py-3">0円〜4,500円（パーソナル体験。ステーションライトのマシンプライベート体験は7,700円）</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="text-warm-600 mt-4 text-sm leading-relaxed">
              田園調布は閑静な高級住宅街で、質の高いサービスを提供するスタジオが多いのが特徴です。グループレッスンの料金は都心部と同程度ですが、パーソナルやセミパーソナルの選択肢が豊富で、個々のニーズに合わせた丁寧な指導を受けられます。近隣の<Link href="/area/jiyugaoka/" className="text-warm-700 underline hover:text-warm-900">自由が丘</Link>エリアと比較検討される方も少なくありません。
            </p>
          </div>
        </section>

        {/* Cautions Section */}
        <section className="py-16 bg-warm-50" id="cautions">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">
              田園調布でスタジオを選ぶ際の注意点
            </h2>
            <div className="space-y-6">
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">駅からのアクセスを事前確認</h3>
                <p className="text-warm-600 leading-relaxed">
                  田園調布駅は東急東横線・目黒線が乗り入れています。スタジオは駅周辺に集中していますが、奥沢方面のスタジオもあるため、事前にルートをご確認ください。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">パーソナルとグループの違いを理解する</h3>
                <p className="text-warm-600 leading-relaxed">
                  田園調布エリアはパーソナルやセミパーソナル形式のスタジオが多いのが特徴です。1対1の指導は効果的ですが料金も高めです。予算と目的に合わせて、グループレッスンとパーソナルのバランスを考えることをおすすめします。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">体験レッスンの料金差に注意</h3>
                <p className="text-warm-600 leading-relaxed">
                  田園調布エリアのスタジオは体験レッスンの料金はスタジオにより幅があります。TSUTAYA Conditioning PILATESは0円（1人1回まで）、Pilates Meeは体験レッスン無料、STUDIO IVYは4,500円、Dr.ピラティス田園調布店は0円です（各公式店舗ページ・2026年12月25日確認）。ピラティスステーションライトは店舗ページに記載がなく、公式の料金表ではグループ3,500円・マシンプライベート7,700円・セミプライベート4,400円/名です。事前に確認してからご予約ください。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">近隣エリアのスタジオもあわせて比較する</h3>
                <p className="text-warm-600 leading-relaxed">
                  田園調布エリアだけでなく、近隣の<Link href="/area/jiyugaoka/" className="text-warm-700 underline hover:text-warm-900">自由が丘</Link>、<Link href="/area/futakotamagawa/" className="text-warm-700 underline hover:text-warm-900">二子玉川</Link>エリアにもピラティススタジオがあります。自由が丘は東急東横線で隣の駅、二子玉川は自由が丘で東急大井町線に乗り換えて5駅です。下の「近隣駅から比べる」もご覧ください。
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
                  <strong>田園調布エリアの豆知識：</strong>田園調布は落ち着いた雰囲気の高級住宅街です。スタジオも上品で洗練された空間が多く、リラックスしてレッスンに集中できます。駅周辺にはカフェも多いので、レッスン後のリフレッシュにもおすすめです。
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
                  リーズナブルにグループレッスンです。
                </p>
                <ul className="space-y-2 text-sm">
                  <li className="text-warm-700">• TSUTAYA Conditioning（月4回 13,200円）</li>
                </ul>
              </div>
              <div className="border border-warm-200 rounded-lg p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-warm-900 mb-4">女性専用</h3>
                <p className="text-warm-600 text-sm mb-4">
                  女性だけの安心空間です。
                </p>
                <ul className="space-y-2 text-sm">
                  <li className="text-warm-700">• TSUTAYA Conditioning（月4回 13,200円）</li>
                  <li className="text-warm-700">• Pilates Mee（月2回 11,000円〜）</li>
                </ul>
              </div>
              <div className="border border-warm-200 rounded-lg p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-warm-900 mb-4">パーソナル重視</h3>
                <p className="text-warm-600 text-sm mb-4">
                  個別指導で効果を目指せます。
                </p>
                <ul className="space-y-2 text-sm">
                  <li className="text-warm-700">• Dr.ピラティス（45分 8,300円〜）</li><li className="text-warm-700">• ピラティスステーションライト（プライベート 1回 8,550円〜）</li>
                  <li className="text-warm-700">• STUDIO IVY（月4回 28,000円・1回7,000円）</li>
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
                <h3 className="text-lg font-bold text-warm-900 mb-2">予算 〜15,000円</h3>
                <p className="text-3xl font-bold text-warm-800 mb-4">月4回</p>
                <p className="text-sm text-warm-600 mb-4">
                  少人数・セミパーソナル中心です。
                </p>
                <ul className="text-sm text-warm-700 space-y-1">
                  <li>• TSUTAYA Conditioning（13,200円/月4回）</li>
                  <li>• Pilates Mee月2回（11,000円）</li>
                </ul>
              </div>
              <div className="border-2 border-warm-500 rounded-lg p-6 text-center bg-warm-50">
                <div className="inline-block bg-warm-800 text-white text-xs px-3 py-1 rounded-full mb-2">人気</div>
                <h3 className="text-lg font-bold text-warm-900 mb-2">予算 13,000〜20,000円</h3>
                <p className="text-3xl font-bold text-warm-800 mb-4">月4回〜通い放題</p>
                <p className="text-sm text-warm-600 mb-4">
                  セミパーソナル・通い放題です。
                </p>
                <ul className="text-sm text-warm-700 space-y-1">
                  <li>• Pilates Mee月4回（19,800円）</li>
                </ul>
              </div>
              <div className="border-2 border-warm-300 rounded-lg p-6 text-center">
                <h3 className="text-lg font-bold text-warm-900 mb-2">予算 25,000円〜</h3>
                <p className="text-3xl font-bold text-warm-800 mb-4">パーソナル</p>
                <p className="text-sm text-warm-600 mb-4">
                  マンツーマンで受けるレッスンです。
                </p>
                <ul className="text-sm text-warm-700 space-y-1">
                  <li>• STUDIO IVY（28,000円/月4回）</li>
                  <li>• Pilates Mee通い放題（37,500円）</li>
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
                  田園調布の掲載5店では、少人数・セミパーソナルの月4回が13,200円〜19,800円、1対1のパーソナルは1回あたり6,250円〜です。入会金やキャンペーンもご確認ください。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <div className="flex items-center mb-4">
                  <span className="bg-warm-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">3</span>
                  <h3 className="text-xl font-bold text-warm-900">体験レッスンに行く</h3>
                </div>
                <p className="text-warm-600 leading-relaxed">
                  TSUTAYA Conditioning PILATES・Pilates Mee・Dr.ピラティスは0円、STUDIO IVYは4,500円で体験できます。まずは2-3スタジオの体験を受けて比較することをおすすめします。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <div className="flex items-center mb-4">
                  <span className="bg-warm-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">4</span>
                  <h3 className="text-xl font-bold text-warm-900">通いやすさを確認する</h3>
                </div>
                <p className="text-warm-600 leading-relaxed">
                  掲載5店のうち4店は田園調布駅から徒歩2分以内です。STUDIO IVYは奥沢駅徒歩4分です。東横線・目黒線を利用でき、自由が丘や二子玉川のスタジオにも通うことができます。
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
              本ページでは、田園調布エリアのおすすめピラティススタジオについてご紹介しました。
            </p>
            <p className="text-warm-600 leading-relaxed mb-6">
              本ページでは、田園調布にあるピラティススタジオから選んだスタジオを掲載しています。スタジオ選びの際の候補としてご活用ください。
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
              掲載店の体験レッスンは0円〜7,700円です（ステーションライトのマシンプライベート体験が7,700円・2026年12月25日確認）。<br />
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
      <ConsultantSection areaKey="denenchofu" areaName="田園調布" />

      <RelatedAreas currentSlug="denenchofu" />
      <SiteFooter />
      <Script src="https://unpkg.com/lucide@latest" strategy="lazyOnload" />
    </>
  )
}

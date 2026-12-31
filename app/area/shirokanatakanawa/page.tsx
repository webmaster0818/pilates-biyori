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
  alternates: { canonical: 'https://biyori-pilates.com/area/shirokanatakanawa/' },
  title: 'ピラティス白金高輪おすすめ8選人気スタジオの料金プランの比較',
  description: '白金高輪エリアのおすすめピラティススタジオ8選を比較しています。マシンピラティス、体験レッスン、料金相場、選び方まで詳しくご案内します。白金台・高輪・麻布十番の周辺スタジオも紹介しています。',
  keywords: 'ピラティス,白金高輪,港区,東京,スタジオ,おすすめ,マシンピラティス,体験レッスン,料金,比較,白金台,高輪',
}

const studios = [
  {
    name: 'zen place pilates 高輪スタジオ',
    officialUrl: 'https://t.felmat.net/fmcl?ak=T98993.1.K142573W.U1357808',
    image: '/images/studios/zen-place-pilates.webp', reviewCount: 175,
    price: 'マットグループ 月4回 10,450円〜', trial: 'マットグループ初回体験 500円（2027年1月の体験キャンペーン・通常最大3,300円）／マシングループ初回体験 1,000円（通常5,000円）／2026-12-29公式確認',
    features: ['マット&マシン', '泉岳寺駅徒歩4分', '男性利用可', '全国他店利用'],
    description: '全国150店舗以上展開の大手ピラティススタジオです。泉岳寺駅A2出口から徒歩4分、高輪ゲートウェイ駅から徒歩6分の好立地です。グレード01の充実設備で、マットグループ、マシン（リフォーマー）グループ、プライベートレッスンに対応しています。全国の店舗で他店利用可能です。',
    access: '都営浅草線「泉岳寺駅」A2出口 徒歩4分 / JR「高輪ゲートウェイ駅」徒歩6分',
    address: '東京都港区高輪2丁目14-17 グレイス高輪4階',
    popularPlan: { name: 'リフォーマーグループ（月4回）', description: 'マシンを使ったグループレッスンです。少人数制です。', price: '月4回 15,400円（税込）' },
    options: ['マットグループ（月4回 10,450円〜）', 'リフォーマーグループ（月4回 15,400円）', 'リフォーマーグループ（月8回 25,300円）', 'プライベート（月4回 38,280円〜）'],
    userProfile: { ageRange: '20代〜50代が中心', purpose: ['姿勢改善', '体幹強化', 'リフレッシュ', '健康維持'] },
    basicInfo: { hours: '平日 7:00〜21:00 / 土日祝 7:00〜18:00', closed: '月末不定休', facilities: ['シャワー', 'ロッカー', 'パウダールーム', 'Wi-Fi'] },
  },
  {
    name: 'Premium Yoga&Pilates 白金高輪',
    image: '/images/studios/premium-yoga-shirokanetakanawa.webp',
    price: 'グループ 月3回 17,050円／月4回 21,450円／月8回 40,150円（税込）',
    trial: '体験あり（体験当日の入会で500円キャッシュバック）',
    features: ['マシンのグループ（最大10名）', '白金高輪駅徒歩1分', 'ウェアのレンタル無料', 'パーソナルとのMIXコース'],
    description: '白金高輪駅から徒歩1分の、最大10名のグループマシンピラティスです。公式の店名は「Premium グループマシンピラティス 白金高輪店」です。通い放題は49,800円、平日昼のデイタイムは28,050円です（税込）。年末年始は12月29日〜1月3日が休業です（公式・2026年12月28日確認）。',
    access: '東京メトロ南北線・都営三田線「白金高輪駅」4番出口 徒歩1分',
    address: '東京都港区白金1-14-4 コートモデリア白金 地下1F',
    popularPlan: { name: '月4回プラン', description: '最大10名のマシンのグループレッスンです。', price: '月4回 21,450円（税込）' },
    options: ['土日祝限定 月4回 19,800円（税込）', '通い放題 49,800円／デイタイム 28,050円／アフター5 30,050円（税込）', '1回券 7,150円／10回券 61,050円（税込）', '入会金 11,000円（体験当日の入会で0円・月会費コースは6ヶ月の継続が条件）'],
    userProfile: { ageRange: '20代〜50代が中心', purpose: ['姿勢改善', 'ボディメイク', '体幹強化', '健康維持'] },
    basicInfo: { hours: 'レッスン 9:30〜21:35（曜日により異なる）', closed: '年末年始は休業あり', facilities: ['リフォーマー', 'レンタルウェア', 'ウォーターサーバー'] },
  },
  {
    name: 'STUDIO IVY 広尾店',
    officialUrl: 'https://t.afi-b.com/visit.php?a=u15511L-8504149a&p=E9887623',
    image: '/images/studios/studio-ivy.webp', reviewCount: 95,
    price: '月2回 15,000円／月4回 28,000円／月8回 52,000円／月12回 75,000円（税込）', trial: '初回体験レッスン 4,500円（通常 8,800円）',
    features: ['パーソナル専門', 'マシンピラティス', '広尾駅徒歩8分', '男性可'],
    description: 'マンツーマンのマシンピラティス専門スタジオです。広尾駅から徒歩8分です。月謝制で、月4回は28,000円、月12回なら1回あたり6,250円です（税込・公式・2026年12月28日確認）。',
    access: '東京メトロ日比谷線「広尾駅」徒歩8分',
    address: '東京都渋谷区広尾5-23-23 セレニティー広尾201',
    popularPlan: { name: 'パーソナルレッスン（月4回）', description: 'マンツーマンのレッスンです。', price: '月4回 28,000円（税込）' },
    options: ['月2回 15,000円／月4回 28,000円（税込）', '月8回 52,000円／月12回 75,000円（税込）', '初回体験レッスン 4,500円'],
    userProfile: { ageRange: '20代〜40代が中心', purpose: ['ボディメイク', '姿勢改善', 'ダイエット', 'パフォーマンス向上'] },
    basicInfo: { hours: '8:00〜21:00', closed: '不定休', facilities: ['マシン完備'] },
  },
  {
    name: 'Habit Pilates studio 白金高輪店',
    image: '/images/studios/habit-pilates.webp',
    price: '月2回 9,800円／月4回 18,000円／通い放題 29,800円（税込）',
    trial: '体験レッスン 0円（期間限定・通常 1,980円）',
    features: ['少人数制（最大5名）', '白金高輪駅徒歩5分', 'マシンピラティス専門', 'ウェアのレンタルあり'],
    description: '最大5名の少人数グループを中心にしたマシンピラティススタジオです。白金高輪駅から徒歩5分です。月4回は18,000円、都度払いは1回5,500円、パーソナルは8,980円です（税込・公式・2026年12月28日確認）。',
    access: '東京メトロ南北線・都営三田線「白金高輪駅」徒歩5分',
    address: '東京都港区三田5-11-14 AS ONE白金高輪1F',
    popularPlan: { name: '月4回コース', description: '最大5名のマシンのグループレッスンです。', price: '月4回 18,000円（税込）' },
    options: ['月2回 9,800円／月4回 18,000円（税込）', 'デイタイム通い放題 24,980円／通い放題 29,800円（税込）', '都度払い 5,500円／パーソナル 8,980円（税込）', '入会金 30,000円（体験当日の入会で0円のキャンペーン中）'],
    userProfile: { ageRange: '20代〜50代が中心', purpose: ['姿勢改善', 'ボディメイク', '体幹強化', '健康維持'] },
    basicInfo: { hours: '月〜土 9:00〜21:00 / 日祝 9:00〜18:00', closed: 'なし', facilities: ['ロッカールーム', 'レンタルウェア'] },
  },
  {
    name: 'Pilates Studio eleven 白金台',
    image: '/images/studios/pilates-eleven-shirokanedai.webp', reviewCount: 72,
    price: 'お問い合わせください', trial: '体験レッスンあり',
    features: ['マシンピラティス専門', '白金台エリア', '上質な空間', 'パーソナル対応'],
    description: '港区白金台のマシンピラティス専門スタジオです。白金高輪駅・白金台駅の両方からアクセス可能です。閑静な高級住宅街に位置し、上質な空間で本格的なマシンピラティスを提供しています。パーソナルレッスンにも対応しています。',
    access: '東京メトロ南北線・都営三田線「白金台駅」徒歩圏内 / 「白金高輪駅」からも徒歩圏内',
    address: '東京都港区白金台（白金台エリア）',
    popularPlan: { name: 'マシンピラティスレッスン', description: '専門インストラクターによるマシンピラティスです。', price: 'お問い合わせください' },
    options: ['グループレッスン', 'パーソナルレッスン', '体験レッスン'],
    userProfile: { ageRange: '30代〜50代が中心', purpose: ['姿勢改善', 'ボディメイク', '健康維持', 'エイジングケア'] },
    basicInfo: { hours: 'お問い合わせください', closed: '不定休', facilities: ['マシン完備', 'ロッカー', 'パウダールーム'] },
  },
  {
    name: 'Premium Machine Pilates 白金高輪',
    image: '/images/studios/premium-machine-shirokanetakanawa.webp',
    price: '月2回 22,110円／月4回 40,150円／月8回 77,550円（税込）',
    trial: '体験レッスン 5,500円（50分）',
    features: ['完全個室のマンツーマン', '白金高輪駅徒歩2分', '男性可', 'ウェア・タオル無料'],
    description: '白金高輪駅から徒歩2分の、完全個室のマンツーマンのマシンピラティスです。公式の店名は「Premium Machine Pilates 白金本店」です。近くに白金高輪駅前店（徒歩1分）と白金高輪店（徒歩5分）もあります。年末年始は12月29日〜1月3日が休業です（公式・2026年12月28日確認）。',
    access: '東京メトロ南北線・都営三田線「白金高輪駅」3番出口 徒歩2分',
    address: '東京都港区白金1-25-15 平野ビル301号室',
    popularPlan: { name: '月会費コース（月4回）', description: '完全個室のマンツーマンレッスンです。1回50分です。', price: '月4回 40,150円（税込）' },
    options: ['月2回 22,110円／月3回 31,570円／月4回 40,150円（税込）', '月6回 58,750円／月8回 77,550円（税込）', 'チケット 1回 12,650円／4回 44,550円／8回 86,350円（税込）', '入会金 11,000円（体験当日の入会で0円・6ヶ月の継続が条件）'],
    userProfile: { ageRange: '20代〜50代が中心', purpose: ['姿勢改善', 'ボディメイク', '体幹強化', '健康維持'] },
    basicInfo: { hours: '公式サイトでご確認ください', closed: '年末年始は休業あり', facilities: ['リフォーマー', 'チェア', 'タワー'] },
  },
  {
    name: 'ピラティスK 表参道店',
    officialUrl: 'https://t.afi-b.com/visit.php?a=O11543l-G384824n&p=E9887623',
    image: '/images/studios/pilates-k.webp', reviewCount: 130,
    price: 'マンスリー4メンバー 13,420円〜', trial: '体験レッスン 0円',
    features: ['女性専用', '音楽×ピラティス', '表参道駅徒歩2分', 'マシンのグループ'],
    description: '女性専用のマシンピラティス専門スタジオです。音楽に合わせたグループレッスンが特徴で、楽しみながらボディメイクが可能です。当日予約も対応しています。表参道店は表参道駅から徒歩2分です（公式・2026年12月28日確認）。',
    access: '東京メトロ「表参道駅」徒歩2分',
    address: '東京都港区北青山3-12-7 秋月ビル3F 301',
    popularPlan: { name: 'マンスリー4メンバー', description: '月4回のマシンピラティスグループレッスンです。', price: '月4回 13,420円（税込）' },
    options: ['マンスリー4メンバー（月4回 13,420円）', 'マンスリー8メンバー（月8回 16,170円）', '体験レッスン'],
    userProfile: { ageRange: '20代〜30代が中心', genderRatio: '女性100%（女性専用）', purpose: ['ボディメイク', 'ダイエット', '美脚', 'ヒップアップ'] },
    basicInfo: { hours: '火水金 10:00〜22:00（日中と夜の間は休止）/ 木 17:30〜22:00 / 土祝 10:00〜18:30 / 日 10:00〜17:30', closed: '月曜日', facilities: ['リフォーマー完備', 'パウダールーム', 'ロッカー'] },
  },
  {
    name: 'CORAL 白金 マシンピラティススタジオ',
    image: '/images/studios/coral-shirokane.webp', reviewCount: 45,
    price: 'お問い合わせください', trial: '体験レッスンあり',
    features: ['パーソナル対応', '南麻布エリア', 'マシンピラティス専門', '上質な空間'],
    description: '港区南麻布のマシンピラティス専門スタジオです。白金高輪駅からもアクセス可能な好立地です。パーソナルトレーニングを中心に、一人ひとりの体の状態に合わせたオーダーメイドのプログラムを提供しています。落ち着いた上質な空間でピラティスを楽しめます。',
    access: '東京メトロ南北線・都営三田線「白金高輪駅」徒歩圏内',
    address: '東京都港区南麻布（白金高輪エリア）',
    popularPlan: { name: 'パーソナルレッスン', description: '完全オーダーメイドのマシンピラティスです。', price: 'お問い合わせください' },
    options: ['パーソナルレッスン', '体験レッスン'],
    userProfile: { ageRange: '30代〜50代が中心', purpose: ['姿勢改善', 'ボディメイク', '健康維持', 'エイジングケア'] },
    basicInfo: { hours: 'お問い合わせください', closed: '不定休', facilities: ['マシン完備', 'パウダールーム'] },
  },
]

const faqs = [
  { question: 'ピラティス初心者でも大丈夫ですか？', answer: '問題ありません。白金高輪エリアのスタジオは初心者歓迎です。経験豊富なインストラクターが基礎から丁寧に指導してくれます。' },
  { question: 'マットピラティスとマシンピラティスの違いは？', answer: 'マットは自重エクササイズ、マシンは専用マシン（リフォーマーなど）を使ったトレーニングです。マシンはバネの補助があるので初心者にもおすすめです。' },
  { question: '白金高輪エリアの料金相場は？', answer: 'グループの月4回は、マットが zen place 高輪の10,450円、マシンが zen place 高輪の15,400円・Habit Pilates の18,000円・Premium のグループの21,450円です。マンツーマンの月4回は、Premium Machine Pilates が40,150円、zen place 高輪が38,280円です（税込・各公式・2026年12月28日確認）。' },
  { question: 'どのくらいの頻度で通えばいいですか？', answer: '初心者は週1〜2回がおすすめです。慣れたら週2〜3回に増やすと効果的です。' },
  { question: 'ピラティスで痩せますか？', answer: '過体重・肥満の成人を対象にした研究のまとめでは、ピラティスで体重が平均2.4kg減りました。標準体重の人に同じ結果が当てはまるとは言えないため、体重を落とすなら食事の見直しも合わせてください。' },
  { question: '体験レッスンは何を持っていけばいいですか？', answer: '動きやすい服装と飲み物があれば問題ありません。白金高輪のスタジオにはレンタルウェアやタオル無料のところもあります。' },
  { question: 'ピラティスとヨガの違いは？', answer: 'ピラティスは体幹強化とボディメイクが中心、ヨガは柔軟性とリラックスが中心です。両方受けられるスタジオもあります。' },
  { question: '肩こりや腰痛は改善しますか？', answer: '感じ方には個人差があり、必ず改善するとは言えません。痛みが強いときや、しびれがあるときは、レッスンの前に医師に相談してください。' },
  { question: 'どのくらいで効果が出ますか？', answer: '2ヶ月を過ぎた頃から姿勢の変化や体の軽さを実感される方が多くなっています。' },
  { question: 'パーソナルとグループ、どちらがおすすめ？', answer: 'パーソナルは効果が出やすく自分だけのプログラムが組める点が魅力です。グループはリーズナブルに楽しく続けられます。目的と予算に合わせてお選びください。' },
]

export default function ShirokanatakanwaPage() {
  return (
    <>
      <FAQSchema faqs={faqs} />
      <Navigation />
      <BreadcrumbSchema items={[
        { name: 'ホーム', url: 'https://biyori-pilates.com/' },
        { name: '地域別', url: 'https://biyori-pilates.com/area/' },
        { name: '白金高輪', url: 'https://biyori-pilates.com/area/shirokanatakanawa/' },
      ]} />
      <main className="pt-20 bg-white">
        <section className="bg-gradient-to-br from-warm-50 to-warm-100 py-12 md:py-16"><div className="max-w-4xl mx-auto px-6 lg:px-8"><p className="text-warm-400 text-xs mb-2">更新日 @2027年01月01日</p><h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-warm-900 mb-4">ピラティス白金高輪おすすめ8選<br className="hidden md:block" />人気スタジオの料金プランの比較</h1></div></section>
        <section className="bg-white py-3 border-b border-warm-100"><div className="max-w-6xl mx-auto px-6 lg:px-8"><nav className="text-sm text-warm-400"><Link href="/" className="hover:text-warm-800 transition">ホーム</Link>{' > '}<Link href="/area/" className="hover:text-warm-800 transition">地域別</Link>{' > '}<span className="text-warm-600">白金高輪</span></nav></div></section>
        <section className="py-8 bg-white" id="quick-table"><div className="max-w-5xl mx-auto px-6 lg:px-8"><h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-4 text-center">白金高輪のピラティス早見表（料金・体験・場所）</h2><div className="bg-warm-50 border-l-4 border-warm-700 p-4 mb-5 text-sm text-warm-800 leading-relaxed space-y-2"><p className="font-bold">料金の答え（2026年12月28日に各公式ページで確認）</p><p>白金高輪駅から歩けるマシンのグループは、<strong>Habit Pilates が月2回 9,800円・月4回 18,000円、Premium のグループが月4回 21,450円</strong>です（税込）。マンツーマンの Premium Machine Pilates は月4回 40,150円です。</p><p>マットなら、泉岳寺駅から徒歩4分の zen place 高輪が月4回 10,450円です。</p></div>
          <div className="overflow-x-auto"><table className="w-full min-w-[760px] text-sm border-collapse"><thead><tr className="bg-warm-800 text-white"><th className="px-4 py-3 text-left whitespace-nowrap">スタジオ</th><th className="px-4 py-3 text-left whitespace-nowrap">体験</th><th className="px-4 py-3 text-left whitespace-nowrap">月額・回数の料金</th><th className="px-4 py-3 text-left whitespace-nowrap">形式</th><th className="px-4 py-3 text-left whitespace-nowrap">場所・営業時間</th></tr></thead><tbody>
            <tr className="border-b border-warm-200"><td className="px-4 py-3 font-medium">Habit Pilates studio 白金高輪店</td><td className="px-4 py-3">0円（期間限定・通常 1,980円）</td><td className="px-4 py-3">月2回 9,800円／月4回 18,000円／通い放題 29,800円／1回 5,500円（税込）</td><td className="px-4 py-3">マシンのグループ（最大5名）</td><td className="px-4 py-3">白金高輪駅 徒歩5分（三田5-11-14）／月〜土 9:00〜21:00・日祝 9:00〜18:00</td></tr>
            <tr className="border-b border-warm-200 bg-warm-50"><td className="px-4 py-3 font-medium">Premium グループマシンピラティス 白金高輪店</td><td className="px-4 py-3">あり（当日入会で500円キャッシュバック）</td><td className="px-4 py-3">月3回 17,050円／月4回 21,450円／月8回 40,150円／通い放題 49,800円／1回 7,150円（税込）</td><td className="px-4 py-3">マシンのグループ（最大10名）</td><td className="px-4 py-3">白金高輪駅 徒歩1分（白金1-14-4）／レッスン 9:30〜21:35</td></tr>
            <tr className="border-b border-warm-200"><td className="px-4 py-3 font-medium">Premium Machine Pilates 白金本店</td><td className="px-4 py-3">5,500円（50分）</td><td className="px-4 py-3">月2回 22,110円／月3回 31,570円／月4回 40,150円／月8回 77,550円、1回 12,650円（税込）。入会金 11,000円</td><td className="px-4 py-3">マシンのマンツーマン・完全個室・男性可</td><td className="px-4 py-3">白金高輪駅 徒歩2分（白金1-25-15）</td></tr>
            <tr className="border-b border-warm-200 bg-warm-50"><td className="px-4 py-3 font-medium">zen place pilates 高輪</td><td className="px-4 py-3">マット 500円／マシン 1,000円（2027年1月のキャンペーン価格）</td><td className="px-4 py-3">マット 月4回 10,450円、マシン 月4回 15,400円、プライベート 月4回 38,280円（税込）。別に設備運営管理費 月550円</td><td className="px-4 py-3">マット・マシンのグループ、プライベート</td><td className="px-4 py-3">泉岳寺駅 徒歩4分（高輪2-14-17）</td></tr>
          </tbody></table></div>
          <p className="text-xs text-warm-500 mt-3 leading-relaxed">Premium の2店は、12月29日〜1月3日が年末年始の休業です。Pilates Studio eleven と CORAL は、今回は料金を確認していないため、表に入れていません。出典：<a href="https://www.habit-pilates.com/studio/shirokanetakanawa" target="_blank" rel="noopener noreferrer" className="underline">Habit Pilates 白金高輪店</a>／<a href="https://www.premium-yoga-pilates.com/" target="_blank" rel="noopener noreferrer" className="underline">Premium グループマシンピラティス</a>／<a href="https://www.premium-yoga-pilates.com/machine/shirokane" target="_blank" rel="noopener noreferrer" className="underline">Premium Machine Pilates 白金本店</a>／<a href="https://www.zenplace.co.jp/studios/pilates-takanawa" target="_blank" rel="noopener noreferrer" className="underline">zen place 高輪</a>／<a href="https://www.zenplace.co.jp/price" target="_blank" rel="noopener noreferrer" className="underline">zen place 料金</a></p>
        </div></section>
        <section className="py-12 bg-white">
          <div className="max-w-4xl mx-auto px-6 lg:px-8"><p className="text-warm-600 leading-relaxed mb-8">本ページでは、白金高輪エリアでおすすめのピラティススタジオ8選をまとめました。白金台・高輪・麻布十番など近隣エリアのスタジオも含めてご紹介します。</p>
            <div className="bg-warm-50 border-l-4 border-warm-400 p-6 mb-8">
              <h2 className="text-lg font-bold text-warm-900 mb-4">このような方におすすめです</h2>
              <ul className="space-y-2 text-warm-700"><li className="flex items-start"><span className="text-warm-400 mr-2">✓</span><span>白金高輪でピラティススタジオを探している</span></li><li className="flex items-start"><span className="text-warm-400 mr-2">✓</span><span>上質な空間でトレーニングしたい</span></li><li className="flex items-start"><span className="text-warm-400 mr-2">✓</span><span>マシンピラティスを体験してみたい</span></li><li className="flex items-start"><span className="text-warm-400 mr-2">✓</span><span>料金プランを比較して自分に合うスタジオを見つけたい</span></li></ul>
            </div>
            <p className="text-warm-600 leading-relaxed">以下では、各スタジオの料金・体験レッスン・特徴をご紹介します。</p>
          </div>
        </section>

        <PriceComparisonTable studios={studios} areaName="白金高輪" />
        <section className="py-16 bg-warm-50" id="studios"><div className="max-w-6xl mx-auto px-6 lg:px-8"><h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">白金高輪のおすすめピラティススタジオ8選</h2><div className="space-y-8">{[...studios].sort((a,b)=>(((b as any).officialUrl||'').includes('felmat')?1:0)-(((a as any).officialUrl||'').includes('felmat')?1:0)).map((studio, index) => (<StudioCard key={index} studio={studio} index={index} />))}</div></div></section>

        {/* Price Market Section */}
        <section className="py-16 bg-white" id="price-market">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">
              白金高輪のピラティス料金相場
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
                    <td className="px-4 py-3">マット 10,450円／マシン 15,400円〜21,450円</td>
                  </tr>
                  <tr className="border-b border-warm-200 bg-warm-50">
                    <td className="px-4 py-3 font-medium">パーソナルレッスン</td>
                    <td className="px-4 py-3">月4回 28,000円（IVY 広尾）〜40,150円（Premium）</td>
                  </tr>
                  <tr className="border-b border-warm-200">
                    <td className="px-4 py-3 font-medium">体験レッスン</td>
                    <td className="px-4 py-3">0円（Habit・期間限定）〜5,500円（Premium）</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="text-warm-600 mt-4 text-sm leading-relaxed">
              白金高輪は落ち着いた住環境が魅力のエリアで、プライベートレッスンやセミパーソナルなど少人数制を重視したスタジオが多い傾向です。1回あたりの単価はやや高めですが、その分インストラクターの質や設備にこだわったスタジオが揃っています。近隣の麻布十番エリアと比較検討する方も多いので、両エリアの体験レッスンを受けてみるのも賢い選び方です。
            </p>
          </div>
        </section>

        {/* Cautions Section */}
        <section className="py-16 bg-warm-50" id="cautions">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">
              白金高輪でスタジオを選ぶ際の注意点
            </h2>
            <div className="space-y-6">
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">都営浅草線「泉岳寺駅」からのアクセスを事前確認</h3>
                <p className="text-warm-600 leading-relaxed">
                  白金高輪エリアのスタジオは泉岳寺駅周辺に集中していますが、出口や改札によって徒歩時間が変わります。初回訪問時は余裕を持って10分前に到着できるよう、事前にルートをご確認ください。泉岳寺駅は複数路線が乗り入れるため、利用路線によって最適な出口が異なります。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">少人数制スタジオは早めの予約がカギ</h3>
                <p className="text-warm-600 leading-relaxed">
                  白金高輪は少人数制やプライベートレッスンを重視するスタジオが多く、1クラスの定員が少ないため予約が早く埋まりがちです。特にマシンピラティスは定員4〜8名のスタジオが主流なので、希望の時間帯があれば早めのご予約をおすすめします。キャンセル待ち制度のあるスタジオを選ぶと安心です。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">入会キャンペーンの条件と最低契約期間を確認</h3>
                <p className="text-warm-600 leading-relaxed">
                  白金高輪エリアの多くのスタジオでは、初月無料や入会金無料などの魅力的なキャンペーンを実施しています。ただし、3〜6ヶ月の最低契約期間が条件になっていることが大半です。途中解約すると違約金が発生するケースもあるため、契約前に期間と条件を必ずご確認ください。月の途中入会は日割り計算になるかもご確認ください。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">近隣エリアのスタジオもあわせて比較する</h3>
                <p className="text-warm-600 leading-relaxed">
                  白金高輪エリアだけでなく、近隣の<Link href="/area/azabujuban/" className="text-warm-700 underline hover:text-warm-900">麻布十番</Link>、<Link href="/area/shirokanedai/" className="text-warm-700 underline hover:text-warm-900">白金台</Link>、<Link href="/area/mita/" className="text-warm-700 underline hover:text-warm-900">三田</Link>エリアにもピラティススタジオがあります。通勤経路や生活圏に合わせて複数エリアのスタジオを比較すると、より自分に合ったスタジオが見つかる可能性が高まります。エリアをまたいで通い放題が使えるチェーン店もご検討ください。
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
                  <strong>白金高輪エリアの豆知識：</strong>白金高輪は美意識の高い方が多いエリアで、レッスン後にそのままカフェやショッピングに行く方もいます。着替えやメイク直しのセットを持参しておくと、レッスン後の時間も有効活用できます。おしゃれなウェアで通う方も多いのが白金高輪の特徴です。
                </p>
              </div>
            </div>
          </div>
        </section>


        <section className="py-16 bg-white"><div className="max-w-6xl mx-auto px-6 lg:px-8"><h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">目的別おすすめスタジオ</h2><div className="grid grid-cols-1 md:grid-cols-3 gap-8"><div className="border border-warm-200 rounded-lg p-6 hover:shadow-lg transition"><h3 className="text-xl font-bold text-warm-900 mb-4">料金重視</h3><p className="text-warm-600 text-sm mb-4">月額3,278円から通えるスタジオです。</p><ul className="space-y-2 text-sm"><li className="text-warm-700">• chocoZAP（月額 3,278円・使い放題）</li><li className="text-warm-700">• zen place（マット月4回 10,450円〜）</li><li className="text-warm-700">• ピラティスK（月4回 13,420円〜）</li></ul></div><div className="border border-warm-200 rounded-lg p-6 hover:shadow-lg transition"><h3 className="text-xl font-bold text-warm-900 mb-4">パーソナル・少人数制</h3><p className="text-warm-600 text-sm mb-4">マンツーマンや少人数で丁寧な指導です。</p><ul className="space-y-2 text-sm"><li className="text-warm-700">• STUDIO IVY（パーソナル専門）</li><li className="text-warm-700">• CORAL 白金（パーソナル対応）</li><li className="text-warm-700">• Habit Pilates（最大5名・月4回 18,000円）</li></ul></div><div className="border border-warm-200 rounded-lg p-6 hover:shadow-lg transition"><h3 className="text-xl font-bold text-warm-900 mb-4">駅近・通いやすさ</h3><p className="text-warm-600 text-sm mb-4">白金高輪駅から徒歩すぐのスタジオです。</p><ul className="space-y-2 text-sm"><li className="text-warm-700">• Premium のグループ（駅徒歩1分）</li><li className="text-warm-700">• Premium Machine Pilates（駅徒歩2分）</li><li className="text-warm-700">• zen place 高輪（泉岳寺駅徒歩4分）</li></ul></div></div></div></section>
        <section className="py-16 bg-warm-50"><div className="max-w-4xl mx-auto px-6 lg:px-8"><h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">おすすめの期間・頻度</h2><div className="bg-white rounded-lg p-8 border border-warm-200"><h3 className="text-xl font-bold text-warm-900 mb-4">初心者の方</h3><p className="text-warm-600 leading-relaxed mb-6">週1〜2回から始めることをおすすめします。最低2〜3ヶ月継続で効果を実感できます。</p><h3 className="text-xl font-bold text-warm-900 mb-4">ボディメイク目的の方</h3><p className="text-warm-600 leading-relaxed mb-6">週2〜3回が目安です。3〜6ヶ月で目に見える変化が期待できます。</p><h3 className="text-xl font-bold text-warm-900 mb-4">健康管理目的の方</h3><p className="text-warm-600 leading-relaxed">週1回のペースで無理なく継続することをおすすめします。</p></div></div></section>
        <section className="py-16 bg-white"><div className="max-w-4xl mx-auto px-6 lg:px-8"><h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">失敗しないスタジオの選び方</h2><div className="space-y-8"><div className="bg-white rounded-lg p-6 border border-warm-200"><div className="flex items-center mb-4"><span className="bg-warm-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">1</span><h3 className="text-xl font-bold text-warm-900">目的を明確にする</h3></div><p className="text-warm-600 leading-relaxed">ダイエット、姿勢改善、体幹強化など、目的に応じてスタジオをお選びください。</p></div><div className="bg-white rounded-lg p-6 border border-warm-200"><div className="flex items-center mb-4"><span className="bg-warm-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">2</span><h3 className="text-xl font-bold text-warm-900">予算を決める</h3></div><p className="text-warm-600 leading-relaxed">グループの月4回は、マットが10,450円、マシンが15,400円〜21,450円です。マンツーマンの月4回は28,000円〜40,150円です（掲載店の公式料金・税込・2026年12月28日確認）。</p></div><div className="bg-white rounded-lg p-6 border border-warm-200"><div className="flex items-center mb-4"><span className="bg-warm-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">3</span><h3 className="text-xl font-bold text-warm-900">体験レッスンに行く</h3></div><p className="text-warm-600 leading-relaxed">多くのスタジオで体験レッスンを実施しています。zen placeは初回500円（2027年1月のキャンペーン価格・マットグループ）で試せるのでまずは体験してみてください。</p></div><div className="bg-white rounded-lg p-6 border border-warm-200"><div className="flex items-center mb-4"><span className="bg-warm-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">4</span><h3 className="text-xl font-bold text-warm-900">通いやすさを確認する</h3></div><p className="text-warm-600 leading-relaxed">白金高輪は東京メトロ南北線と都営三田線が利用可能です。白金台・麻布十番・三田も徒歩圏内で、閑静な高級住宅街に位置する港区の落ち着いたエリアです。レッスン後にカフェでくつろぐ時間も楽しめます。</p></div></div></div></section>
        <section className="py-16 bg-warm-50"><div className="max-w-4xl mx-auto px-6 lg:px-8"><h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">よくある質問</h2><div className="space-y-6">{faqs.map((faq, index) => (<div key={index} className="border border-warm-200 rounded-lg overflow-hidden"><details className="group"><summary className="flex items-center justify-between p-6 cursor-pointer hover:bg-warm-50 transition"><h3 className="font-bold text-warm-900 pr-4">【質問{index + 1}】{faq.question}</h3><svg className="w-5 h-5 text-warm-400 group-open:rotate-180 transition-transform flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"/></svg></summary><div className="px-6 pb-6 text-warm-600 leading-relaxed">{faq.answer}</div></details></div>))}</div></div></section>
        <section className="py-16 bg-white"><div className="max-w-4xl mx-auto px-6 lg:px-8"><h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-6 text-center">まとめ</h2><p className="text-warm-600 leading-relaxed mb-6">今回は白金高輪のおすすめピラティススタジオ8選をご紹介しました。</p><p className="text-warm-600 leading-relaxed mb-6">白金高輪は東京メトロ南北線・都営三田線が利用でき、白金台・麻布十番・三田にもアクセスしやすい港区の閑静な高級住宅街です。駅徒歩1分のPremium のグループマシンピラティスから、パーソナル専門のSTUDIO IVY、割安なchocoZAPまで多彩な選択肢があります。</p><p className="text-warm-600 leading-relaxed mb-6">体験レッスンで実際の雰囲気を確認したうえで、スタジオをお選びください。</p><p className="text-warm-700 font-medium text-center">本ページが、スタジオ選びの参考になれば幸いです。</p></div></section>
        <section className="py-16 bg-warm-800 text-white" id="contact"><div className="max-w-4xl mx-auto px-6 lg:px-8 text-center"><h2 className="text-2xl md:text-3xl font-bold mb-4">体験レッスンのご予約</h2><p className="text-warm-200 mb-8 leading-relaxed">白金高輪エリアには体験レッスンを実施しているスタジオが多数あります。<br />まずは体験レッスンへの参加をおすすめします。</p><Link href="/#studios" className="inline-block bg-white text-warm-800 px-10 py-4 text-sm font-bold uppercase tracking-wider hover:bg-warm-100 transition-all rounded">おすすめスタジオ一覧に戻る</Link></div></section>
      </main>
      {/* AIスタジオ相談（遅延ロード・エリア自動セット） */}
      <ConsultantSection areaKey="shirokanatakanawa" areaName="白金高輪" />

      <RelatedAreas currentSlug="shirokanatakanawa" />
      <SiteFooter />
      <Script src="https://unpkg.com/lucide@latest" strategy="lazyOnload" />
    </>
  )
}

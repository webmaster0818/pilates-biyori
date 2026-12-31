import Link from 'next/link'
import { Navigation } from '@/components/Navigation'
import { SiteFooter } from '@/components/SiteFooter'
import { StudioCard } from '@/components/StudioCard'
import { RelatedAreas } from '@/components/RelatedAreas'
import { TableOfContents } from '@/components/TableOfContents'
import Script from 'next/script'
import { PriceComparisonTable } from '@/components/PriceComparisonTable'
import { AreaMarketComparison } from '@/components/AreaMarketComparison'
import { FAQSchema } from '@/components/FAQSchema'
import { BreadcrumbSchema } from '@/components/BreadcrumbSchema'
import ConsultantSection from '@/components/ConsultantSection'

export const metadata = {
  alternates: { canonical: 'https://biyori-pilates.com/area/ibaraki/' },
  title: 'ピラティス茨木おすすめ7選料金・体験レッスン・マシン対応を比較',
  description: '茨木エリアのおすすめピラティススタジオ7選を比較しています。マシンピラティス、体験レッスン、料金相場、選び方まで詳しくご案内します。JR茨木駅・阪急茨木市駅周辺の初心者でも安心して通えるスタジオが見つかります。',
  keywords: 'ピラティス,茨木,茨木市,大阪,スタジオ,おすすめ,マシンピラティス,体験レッスン,料金,比較',
}

const studios = [
  {
    name: 'ピラティスK 茨木店',
    officialUrl: 'https://t.afi-b.com/visit.php?a=O11543l-G384824n&p=E9887623',
    image: '/images/studios/pilates-k.webp',
    price: '月4回 11,220円',
    trial: '体験レッスン 無料',
    features: ['女性専用', 'JR茨木駅徒歩1分', 'マシン専門', '体験無料'],
    description: '女性専用マシンピラティス専門スタジオです。JR茨木駅東口から徒歩1分のサンプラザ茨木駅前ビル2階です。音楽に合わせた楽しいレッスンとボディメイクに特化したプログラムが充実しています。',
    access: 'JR東海道本線「茨木駅」東口 徒歩1分',
    address: '大阪府茨木市駅前1-2-10 サンプラザ茨木駅前ビル 2階',
    popularPlan: { name: 'マンスリー4メンバー（月4回）', description: '女性専用マシンピラティス月4回です。', price: '月4回 11,220円〜（税込）+ 施設維持費 月825円' },
    options: ['マンスリー4メンバー（11,220円）', 'マンスリー8メンバー（月8回 15,070円）', 'マンスリープレミアムメンバー（毎日2レッスン 17,820円）', '施設維持費 月825円'],
    userProfile: { ageRange: '20代〜40代が中心', genderRatio: '女性100%（女性専用）', purpose: ['ボディメイク', 'ダイエット', '姿勢改善', '運動不足解消'] },
    basicInfo: { hours: '公式サイトでご確認ください', closed: '不定休', facilities: ['リフォーマーマシン', '更衣室', 'ロッカー', 'パウダールーム'] },
  },
  {
    name: 'ma-eum（マウム）ピラティス JR茨木店',
    price: '月額制（詳細は公式サイト）',
    trial: '体験レッスンあり',
    features: ['医療系国家資格保有', 'JR茨木駅徒歩3分', '3パターンのレッスン', '2店舗展開'],
    description: '医療系国家資格を持つインストラクターが在籍するピラティススタジオです。JR茨木店と阪急茨木市店の2店舗展開です。プライベート・セミプライベート・グループの3パターンから選択可能です。',
    access: 'JR東海道本線「茨木駅」徒歩3分',
    address: '大阪府茨木市（詳細は公式サイトでご確認ください）',
    popularPlan: { name: 'プライベートレッスン', description: '医療系国家資格保有インストラクターによるマンツーマン指導しています。', price: '詳細は公式サイトでご確認ください' },
    options: ['プライベートレッスン', 'セミプライベートレッスン', 'グループレッスン', '体験レッスン'],
    userProfile: { ageRange: '20代〜60代が中心', purpose: ['姿勢改善', '痛み改善', '体幹強化', '健康維持'] },
    basicInfo: { hours: '公式サイトでご確認ください', closed: '不定休', facilities: ['リフォーマー', 'マット', '更衣室'] },
  },
  {
    name: 'VITARISE（ビタライズ）茨木店',
    price: 'パーソナル 1回 8,000円／6回 45,000円／12回 87,000円',
    trial: '60分体験 6,000円（条件は予約時に確認）',
    features: ['理学療法士在籍', '整形外科提携', 'メディカル対応', '茨木市元町'],
    description: '理学療法士の国家資格保有者が在籍し、整形外科クリニックと提携です。医学的なアプローチに基づいた安全で効果的なマシンピラティスを提供しています。',
    access: '茨木市元町（公式に駅からの徒歩分数の記載なし）',
    address: '大阪府茨木市元町2-9 FLEX茨木202号室 2F',
    popularPlan: { name: 'パーソナルレッスン', description: '理学療法士による医学的アプローチのマシンピラティスです。', price: '1回 8,000円（公式サイトのメニュー欄）' },
    options: ['パーソナルレッスン', '体験レッスン', '整形外科提携プログラム', 'リハビリ対応'],
    userProfile: { ageRange: '30代〜60代が中心', purpose: ['痛み改善', 'リハビリ', '姿勢改善', '健康維持'] },
    basicInfo: { hours: '月・火・木〜日 10:00〜21:00（最終受付20:00）', closed: '不定休', facilities: ['リフォーマー', 'マット', '更衣室'] },
  },
  {
    name: 'Rintosull（リントスル）茨木店',
    officialUrl: 'https://af.moshimo.com/af/c/click?a_id=5718892&p_id=5919&pc_id=16494&pl_id=75683',
    image: '/images/studios/rintosull.webp',
    price: '月4回 8,800円〜',
    trial: '体験会 0円（予約制）',
    features: ['低価格', 'LAVA相互利用', 'マシン専門', '映像レッスン'],
    description: 'ホットヨガLAVAの姉妹ブランドのマシンピラティス専門スタジオです。月4回8,800円〜と低価格です。LAVAなど系列全店も使えるのは、月16,800円のプランです。',
    access: '阪急「茨木市駅」東出口 徒歩1分',
    address: '大阪府茨木市双葉町10-1 茨木東阪急ビル1F',
    popularPlan: { name: 'マンスリーメンバー4（月4回）', description: 'マシンピラティス月4回です。利用できるのは茨木店です。', price: '月4回 8,800円（税込）' },
    options: ['月4回プラン（8,800円）', '通い放題 13,800円（税込）', '系列全店通い放題 16,800円（税込・LAVA含む）', '体験レッスン（予約制）'],
    userProfile: { ageRange: '20代〜40代が中心', genderRatio: '女性100%（女性専用）', purpose: ['ダイエット', '姿勢改善', '運動不足解消', 'リフレッシュ'] },
    basicInfo: { hours: '公式サイトでご確認ください', closed: '不定休', facilities: ['リフォーマー', '更衣室', 'ロッカー'] },
  },
  {
    name: 'URBAN CLASSIC PILATES 南茨木店',
    officialUrl: 'https://t.felmat.net/fmcl?ak=Z11337L.1.X156352B.U1357808',
    image: '/images/studios/urban-classic-pilates.webp',
    price: '月4回 8,580円／月8回 10,780円／通い放題 12,980円（税込）',
    trial: '体験会 無料（予約制）',
    features: ['サーキット形式', '予約不要', '個別ペース', 'ファンクショナルトレーニング'],
    description: 'マシンピラティスとファンクショナルトレーニングを組み合わせたサーキット形式のボディメイクスタジオです。グループレッスンではなく一人ずつ違う動きを行うため、運動が久しぶりの方でも気軽に始められます。',
    access: '阪急京都本線「南茨木駅」徒歩1分',
    address: '大阪府茨木市（詳細は公式サイトでご確認ください）',
    popularPlan: { name: 'サーキットレッスン', description: 'マシンピラティス×ファンクショナルトレーニングのサーキット形式です。', price: '月4回 8,580円〜（税込）' },
    options: ['サーキットレッスン', '体験レッスン', '予約不要プラン', '月額制'],
    userProfile: { ageRange: '20代〜50代が中心', purpose: ['ボディメイク', 'ダイエット', '運動不足解消', '体幹強化'] },
    basicInfo: { hours: '公式サイトでご確認ください', closed: '不定休', facilities: ['リフォーマー', 'ファンクショナルトレーニング器具', '更衣室'] },
  },
  {
    name: '24/7ピラティス 茨木店',
    officialUrl: 'https://t.felmat.net/fmcl?ak=J11817X.1.B1620582.U1357808',
    image: '/images/studios/247-pilates.webp',
    price: '月2回 14,500円〜 / 月4回 27,000円〜 / 月8回 52,000円〜（税込）',
    trial: '体験レッスン 無料（説明含め約60分・手ぶらで参加可能）',
    features: ['マシンピラティス', '女性専用', '完全個室パーソナル', '入会金不要・月謝制'],
    description: '完全個室・マンツーマンの女性専用パーソナルピラティススタジオです。入会金不要の月謝制で、一人ひとりに合わせたオリジナルプログラムを提供しています。茨木市駅から徒歩2分です。',
    access: '茨木市駅から徒歩2分',
    address: '大阪府茨木市双葉町9-14 三島コーポレーション双葉町BLD 2F',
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
    name: 'Pilates Mee茨木店',
    officialUrl: 'https://t.felmat.net/fmcl?ak=F10273P.1.9146255O.U1357808',
    image: '/images/studios/pilates-mee.webp',
    price: 'セミパーソナル月4回 19,800円 / パーソナル月4回 39,600円（税込）',
    priceList: ['体験レッスン無料', 'セミパーソナル：月2回 11,000円／月4回 19,800円／通い放題 37,500円（税込）', 'パーソナル：月2回 22,000円／月4回 39,600円／月8回 70,400円（税込）'],
    trial: '体験レッスン無料',
    features: ['女性専用', 'マシンピラティス専門', '最大3名セミパーソナル＋完全パーソナル'],
    description: '女性専用のマシンピラティス専門スタジオです。1セッション最大3名のセミパーソナル形式で、グループより手厚くパーソナルより通いやすい価格帯が特徴です。茨木駅から徒歩1分です。',
    access: '茨木駅 徒歩1分',
    address: '〒567-0032 大阪府茨木市西駅前町4-35 三和土地ビル 301号室',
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
  { question: 'ピラティス初心者でも大丈夫ですか？', answer: '問題ありません。茨木エリアのスタジオはほとんどが初心者歓迎です。ピラティスKは初心者向けクラスが充実、URBAN CLASSICは個別ペースで進められます。' },
  { question: 'マットピラティスとマシンピラティスの違いは？', answer: 'マットは自重エクササイズ、マシンはリフォーマー等の専用マシンを使用しています。マシンは負荷調整しやすく初心者におすすめです。茨木はマシン専門スタジオが充実しています。' },
  { question: '茨木のピラティスの料金相場は？', answer: '月4回は、URBAN CLASSIC PILATES 南茨木店が8,580円、Rintosull 茨木店が8,800円、ピラティスK 茨木店が11,220円、Pilates Mee 茨木店のセミパーソナルが19,800円です（税込・各公式・2026年12月29日確認）。' },
  { question: 'どのくらいの頻度で通えばいいですか？', answer: '初心者は週1〜2回がおすすめです。慣れてきたら週2〜3回が目安です。大切なのは継続することです。' },
  { question: 'ピラティスで痩せますか？', answer: 'インナーマッスルを鍛えることで基礎代謝が上がり、太りにくい体質づくりにつながります。2〜3ヶ月の継続が大切です。' },
  { question: '体験レッスンは何を持っていけばいいですか？', answer: '動きやすい服装と飲み物があれば問題ありません。ピラティスKは無料体験があります。靴下（滑り止め付き推奨）も用意しておくと安心です。' },
  { question: 'ピラティスとヨガの違いは何ですか？', answer: 'ピラティスは体幹強化・姿勢改善に特化しています。ヨガは柔軟性とリラックス重視です。RintosullはLAVA全店も利用可能で両方楽しめます。' },
  { question: '男性でも通えるスタジオはありますか？', answer: 'ma-eum、VITARISE、URBAN CLASSICは男性も可能です。ピラティスKは女性専用です。' },
  { question: '無料で体験できるスタジオは？', answer: 'ピラティスK・Rintosull・URBAN CLASSIC PILATES 南茨木店・Pilates Mee・24/7ピラティスの5店が無料です（各公式・2026年12月29日確認）。' },
  { question: 'ピラティスはどのくらいで効果が出ますか？', answer: '2ヶ月を過ぎた頃から効果を実感される方が多くなっています。最低2ヶ月は継続することをおすすめします。' },
]

export default function IbarakiPage() {
  return (
    <>
      <FAQSchema faqs={faqs} />
      <Navigation />
      <BreadcrumbSchema items={[
        { name: 'ホーム', url: 'https://biyori-pilates.com/' },
        { name: '地域別', url: 'https://biyori-pilates.com/area/' },
        { name: '茨木', url: 'https://biyori-pilates.com/area/ibaraki/' },
      ]} />
      <main className="pt-20 bg-white">
        <section className="bg-gradient-to-br from-warm-50 to-warm-100 py-12 md:py-16">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="text-warm-400 text-xs mb-2">更新日 @2027年01月01日</p>
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-warm-900 mb-4">ピラティス茨木おすすめ7選<br className="hidden md:block" />人気スタジオの料金プランの比較</h1>
          </div>
        </section>
        <section className="bg-white py-3 border-b border-warm-100">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <nav className="text-sm text-warm-400">
              <Link href="/" className="hover:text-warm-800 transition">ホーム</Link>{' > '}<Link href="/area/" className="hover:text-warm-800 transition">地域別</Link>{' > '}<span className="text-warm-600">茨木</span>
            </nav>
          </div>
        </section>
        <section className="py-8 bg-white" id="quick-table"><div className="max-w-5xl mx-auto px-6 lg:px-8"><h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-4 text-center">茨木のピラティス早見表（料金・体験・場所）</h2><div className="bg-warm-50 border-l-4 border-warm-700 p-4 mb-5 text-sm text-warm-800 leading-relaxed space-y-2"><p className="font-bold">料金の答え（2026年12月29日に各公式ページで確認）</p><p>公式で料金を確認できた店のうち、月4回が一番安いのは、阪急の南茨木駅から徒歩1分の <strong>URBAN CLASSIC PILATES 南茨木店で 8,580円</strong>（税込）です。茨木市駅から徒歩1分の Rintosull 茨木店は 8,800円、JR茨木駅から徒歩1分のピラティスK 茨木店は 11,220円です。</p><p>体験は、下の表の VITARISE 以外の5店が0円です。</p></div>
          <div className="overflow-x-auto"><table className="w-full min-w-[760px] text-sm border-collapse"><thead><tr className="bg-warm-800 text-white"><th className="px-4 py-3 text-left whitespace-nowrap">スタジオ</th><th className="px-4 py-3 text-left whitespace-nowrap">体験</th><th className="px-4 py-3 text-left whitespace-nowrap">月額・回数の料金</th><th className="px-4 py-3 text-left whitespace-nowrap">形式</th><th className="px-4 py-3 text-left whitespace-nowrap">場所・営業時間</th></tr></thead><tbody>
            <tr className="border-b border-warm-200"><td className="px-4 py-3 font-medium">URBAN CLASSIC PILATES 南茨木店</td><td className="px-4 py-3">無料（体験会）</td><td className="px-4 py-3">月4回 8,580円／月8回 10,780円／通い放題 12,980円（税込）</td><td className="px-4 py-3">マシンとTRXのサーキット・予約不要</td><td className="px-4 py-3">南茨木駅 徒歩1分</td></tr>
            <tr className="border-b border-warm-200 bg-warm-50"><td className="px-4 py-3 font-medium">Rintosull 茨木店</td><td className="px-4 py-3">0円（体験会）</td><td className="px-4 py-3">月4回 8,800円／通い放題（1店舗追加可） 13,800円／系列全店通い放題 16,800円（税込）。別に運営管理費 月680円</td><td className="px-4 py-3">マシンのグループ・女性専用</td><td className="px-4 py-3">茨木市駅 東出口 徒歩1分／月〜金 8:50〜22:20・土祝 7:20〜19:45・日曜と第4水曜休</td></tr>
            <tr className="border-b border-warm-200"><td className="px-4 py-3 font-medium">ピラティスK 茨木店</td><td className="px-4 py-3">0円</td><td className="px-4 py-3">月4回 11,220円／月8回 15,070円／毎日2レッスン 17,820円（税込）。別に施設維持費 月825円</td><td className="px-4 py-3">マシンのグループ・女性専用</td><td className="px-4 py-3">JR茨木駅 東口 徒歩1分／火・水・金 10:00〜15:00／17:30〜22:00、木 17:30〜22:00、土・祝 10:00〜19:00、日 10:00〜17:30・月曜休</td></tr>
            <tr className="border-b border-warm-200 bg-warm-50"><td className="px-4 py-3 font-medium">Pilates Mee 茨木店</td><td className="px-4 py-3">0円</td><td className="px-4 py-3">セミパーソナル 月2回 11,000円／月4回 19,800円／通い放題 37,500円。パーソナル 月4回 39,600円（税込）</td><td className="px-4 py-3">マシンのセミパーソナル・パーソナル・女性専用</td><td className="px-4 py-3">茨木駅 徒歩1分／9:00〜21:15・不定休</td></tr>
            <tr className="border-b border-warm-200"><td className="px-4 py-3 font-medium">24/7ピラティス 茨木店</td><td className="px-4 py-3">無料</td><td className="px-4 py-3">月2回 14,500円〜／月4回 27,000円〜／月8回 52,000円〜（税込・入会金不要）</td><td className="px-4 py-3">マシンのパーソナル</td><td className="px-4 py-3">茨木市駅 徒歩2分</td></tr>
            <tr className="border-b border-warm-200 bg-warm-50"><td className="px-4 py-3 font-medium">VITARISE 茨木スタジオ</td><td className="px-4 py-3">60分 6,000円（公式に「体験料金が無料」の表示もあり。条件は予約時に確認）</td><td className="px-4 py-3">1回 8,000円／3回 24,000円／6回 45,000円／12回 87,000円</td><td className="px-4 py-3">パーソナル</td><td className="px-4 py-3">茨木市元町2-9／月・火・木〜日 10:00〜21:00</td></tr>
          </tbody></table></div>
          <p className="text-xs text-warm-500 mt-3 leading-relaxed">ma-eum ピラティス JR茨木店は、公式ページで料金を確認できなかったため、表に入れていません。URBAN CLASSIC PILATES の料金は公式の料金ページの共通料金で、店舗や時期により変わる場合があります。出典：<a href="https://urbanclassic.jp/pilates-studio/minamiibaraki/" target="_blank" rel="noopener noreferrer" className="underline">URBAN CLASSIC PILATES 南茨木店</a>／<a href="https://urbanclassic.jp/price/" target="_blank" rel="noopener noreferrer" className="underline">同・料金</a>／<a href="https://rintosull.jp/shop/osaka/ibaraki/" target="_blank" rel="noopener noreferrer" className="underline">Rintosull 茨木店</a>／<a href="https://pilates-k.jp/studio/osaka/ibaraki" target="_blank" rel="noopener noreferrer" className="underline">ピラティスK 茨木店</a>／<a href="https://m-pilates.com/shop/osaka/ibaraki-ekimae/" target="_blank" rel="noopener noreferrer" className="underline">Pilates Mee 茨木店</a>／<a href="https://247-sports.jp/pilates/studio/kinki/osaka/ibaraki.html" target="_blank" rel="noopener noreferrer" className="underline">24/7ピラティス 茨木店</a>／<a href="https://vitarise.jp/" target="_blank" rel="noopener noreferrer" className="underline">VITARISE</a></p>
        </div></section>

        <TableOfContents areaName="茨木" studioNames={[...studios].sort((a,b)=>(((b as any).officialUrl||'').includes('felmat')?1:0)-(((a as any).officialUrl||'').includes('felmat')?1:0)).map((s) => s.name)} />
        <section className="py-12 bg-white">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="text-warm-600 leading-relaxed mb-8">本ページでは、茨木エリアでおすすめのピラティススタジオ7選をまとめました。</p>
            <div className="bg-warm-50 border-l-4 border-warm-400 p-6 mb-8">
              <h2 className="text-lg font-bold text-warm-900 mb-4">このような方におすすめです</h2>
              <ul className="space-y-2 text-warm-700">
                <li className="flex items-start"><span className="text-warm-400 mr-2">✓</span><span>茨木でピラティススタジオを探している</span></li>
                <li className="flex items-start"><span className="text-warm-400 mr-2">✓</span><span>JR茨木駅・阪急茨木市駅から通いやすいスタジオがいい</span></li>
                <li className="flex items-start"><span className="text-warm-400 mr-2">✓</span><span>マシンピラティスを体験してみたい</span></li>
                <li className="flex items-start"><span className="text-warm-400 mr-2">✓</span><span>医療系の資格を持つインストラクターに教わりたい</span></li>
                <li className="flex items-start"><span className="text-warm-400 mr-2">✓</span><span>料金プランを比較したい</span></li>
              </ul>
            </div>
            <p className="text-warm-600 leading-relaxed">以下では、各スタジオの料金・体験レッスン・特徴をご紹介します。</p>
          </div>
        </section>
        <PriceComparisonTable studios={studios} areaName="茨木" />
        <AreaMarketComparison studios={studios} areaName="茨木" />
        <section className="py-16 bg-warm-50" id="studios">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">茨木のおすすめピラティススタジオ7選</h2>
            <div className="space-y-8">{[...studios].sort((a,b)=>(((b as any).officialUrl||'').includes('felmat')?1:0)-(((a as any).officialUrl||'').includes('felmat')?1:0)).map((studio, index) => (<StudioCard key={index} studio={studio} index={index} />))}</div>
          </div>
        </section>
        <section className="py-16 bg-white" id="kodawari">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">目的別おすすめスタジオ</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="border border-warm-200 rounded-lg p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-warm-900 mb-4">料金重視</h3>
                <p className="text-warm-600 text-sm mb-4">月額1万円前後から通えるスタジオです。</p>
                <ul className="space-y-2 text-sm"><li className="text-warm-700">• Rintosull（月4回 8,800円〜）</li><li className="text-warm-700">• ピラティスK（月4回 11,220円〜）</li></ul>
              </div>
              <div className="border border-warm-200 rounded-lg p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-warm-900 mb-4">医療系サポート</h3>
                <p className="text-warm-600 text-sm mb-4">国家資格保有の専門家が指導です。</p>
                <ul className="space-y-2 text-sm"><li className="text-warm-700">• VITARISE（理学療法士在籍）</li><li className="text-warm-700">• ma-eum（医療系国家資格保有）</li></ul>
              </div>
              <div className="border border-warm-200 rounded-lg p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-warm-900 mb-4">駅近アクセス</h3>
                <p className="text-warm-600 text-sm mb-4">JR茨木駅から徒歩3分以内です。</p>
                <ul className="space-y-2 text-sm"><li className="text-warm-700">• ピラティスK（JR茨木駅 徒歩1分）</li><li className="text-warm-700">• ma-eum（JR茨木駅 徒歩3分）</li></ul>
              </div>
            </div>
          </div>
        </section>
        <section className="py-16 bg-warm-50" id="price-market">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">茨木のピラティス料金相場</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-sm border-collapse">
                <thead><tr className="bg-warm-800 text-white"><th className="px-4 py-3 text-left">種別</th><th className="px-4 py-3 text-left">料金相場</th></tr></thead>
                <tbody>
                  <tr className="border-b border-warm-200"><td className="px-4 py-3 font-medium">グループレッスン（月4回）</td><td className="px-4 py-3">8,580円〜11,220円</td></tr>
                  <tr className="border-b border-warm-200 bg-warm-50"><td className="px-4 py-3 font-medium">パーソナルレッスン</td><td className="px-4 py-3">月4回 27,000円〜39,600円（24/7ピラティス・Pilates Mee）、1回 8,000円（VITARISE）</td></tr>
                  <tr className="border-b border-warm-200"><td className="px-4 py-3 font-medium">体験レッスン</td><td className="px-4 py-3">無料〜6,000円</td></tr>
                </tbody>
              </table>
            </div>
            <p className="text-warm-600 mt-4 text-sm leading-relaxed">茨木はJR・阪急の2路線が通る交通の要衝で、大阪市内へのアクセスも良好です。大阪市内と比べて料金はやや抑えめで、医療系の専門資格を持つインストラクターが在籍するスタジオも複数あり、体の悩みに寄り添った指導が受けられるのが特徴です。</p>
          </div>
        </section>
        <section className="py-16 bg-white" id="cautions">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">茨木でスタジオを選ぶ際の注意点</h2>
            <div className="space-y-6">
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">JR茨木駅と阪急茨木市駅の距離に注意</h3>
                <p className="text-warm-600 leading-relaxed">JR茨木駅と阪急茨木市駅は徒歩約15分離れています。自分の利用路線に合ったスタジオをお選びください。ma-eumは両駅近くに店舗があるので便利です。</p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">体の不調がある場合は医療系スタジオを検討</h3>
                <p className="text-warm-600 leading-relaxed">茨木にはVITARISEやma-eumなど医療系国家資格を持つスタッフが在籍するスタジオがあります。肩こり・腰痛など体の悩みがある方は、専門的な指導が受けられるスタジオを選ぶと安心です。</p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">キャンペーン情報をチェック</h3>
                <p className="text-warm-600 leading-relaxed">各スタジオでは定期的に入会キャンペーンを実施しています。体験当日入会で入会金無料などの特典があることも多いので、公式サイトで最新情報を確認してから体験に行くことをおすすめします。</p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">近隣エリアも比較検討</h3>
                <p className="text-warm-600 leading-relaxed">茨木だけでなく、<Link href="/area/takatsuki/" className="text-warm-700 underline hover:text-warm-900">高槻</Link>や<Link href="/area/suita/" className="text-warm-700 underline hover:text-warm-900">吹田</Link>、<Link href="/area/esaka/" className="text-warm-700 underline hover:text-warm-900">江坂</Link>エリアも比較すると選択肢が広がります。</p>
              </div>
            </div>
          </div>
        </section>
        <section className="py-16 bg-warm-50" id="trial-guide">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">体験レッスン当日の持ち物・服装ガイド</h2>
            <div className="bg-warm-50 rounded-lg p-8 border border-warm-200">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-lg font-bold text-warm-900 mb-4">必須の持ち物</h3>
                  <ul className="space-y-3 text-warm-600">
                    <li className="flex items-start"><span className="text-warm-400 mr-2 mt-0.5">&#9679;</span><span><strong>動きやすいウェア</strong>：Tシャツ＋レギンスが定番です。</span></li>
                    <li className="flex items-start"><span className="text-warm-400 mr-2 mt-0.5">&#9679;</span><span><strong>飲み物（水500ml程度）</strong>：レッスン中の水分補給に必要です。</span></li>
                    <li className="flex items-start"><span className="text-warm-400 mr-2 mt-0.5">&#9679;</span><span><strong>フェイスタオル</strong>：汗拭き用です。</span></li>
                    <li className="flex items-start"><span className="text-warm-400 mr-2 mt-0.5">&#9679;</span><span><strong>靴下（滑り止め付き推奨）</strong>：マシンピラティスでは、着用が必須のスタジオが多くあります。</span></li>
                  </ul>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-warm-900 mb-4">服装のポイント</h3>
                  <ul className="space-y-3 text-warm-600">
                    <li className="flex items-start"><span className="text-warm-400 mr-2 mt-0.5">&#9679;</span><span><strong>伸縮性のある素材</strong>をお選びください。</span></li>
                    <li className="flex items-start"><span className="text-warm-400 mr-2 mt-0.5">&#9679;</span><span><strong>体のラインが見える服</strong>がフォーム確認に効果的です。</span></li>
                    <li className="flex items-start"><span className="text-warm-400 mr-2 mt-0.5">&#9679;</span><span><strong>ウェアレンタル</strong>があるスタジオもあります。</span></li>
                    <li className="flex items-start"><span className="text-warm-400 mr-2 mt-0.5">&#9679;</span><span><strong>アクセサリー類は外して</strong>おくことをおすすめします。</span></li>
                  </ul>
                </div>
              </div>
              <div className="mt-6 p-4 bg-white rounded border border-warm-200">
                <p className="text-sm text-warm-600"><strong>茨木エリアの豆知識：</strong>茨木はJR・阪急の2路線利用可能で、大阪市内や京都方面へのアクセスも良好なベッドタウンです。駅周辺にスタジオが集中しているため、通勤・通学の行き帰りに立ち寄りやすいのが魅力です。</p>
              </div>
            </div>
          </div>
        </section>
        <section className="py-16 bg-white" id="how-to-choose">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">失敗しないスタジオの選び方</h2>
            <div className="space-y-8">
              <div className="bg-white rounded-lg p-6 border border-warm-200"><div className="flex items-center mb-4"><span className="bg-warm-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">1</span><h3 className="text-xl font-bold text-warm-900">目的を明確にする</h3></div><p className="text-warm-600 leading-relaxed">ダイエット、姿勢改善、痛み改善など目的によって最適なスタジオは変わります。VITARISEは痛み改善、ピラティスKはボディメイク向けです。</p></div>
              <div className="bg-white rounded-lg p-6 border border-warm-200"><div className="flex items-center mb-4"><span className="bg-warm-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">2</span><h3 className="text-xl font-bold text-warm-900">予算を決める</h3></div><p className="text-warm-600 leading-relaxed">茨木の料金相場はグループ月4回で8,580円〜11,220円です。一番安いのは URBAN CLASSIC PILATES 南茨木店の月4回8,580円です。</p></div>
              <div className="bg-white rounded-lg p-6 border border-warm-200"><div className="flex items-center mb-4"><span className="bg-warm-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">3</span><h3 className="text-xl font-bold text-warm-900">体験レッスンに行く</h3></div><p className="text-warm-600 leading-relaxed">ピラティスKは無料体験があります。複数のスタジオで体験レッスンを受けて比較することをおすすめします。</p></div>
              <div className="bg-white rounded-lg p-6 border border-warm-200"><div className="flex items-center mb-4"><span className="bg-warm-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">4</span><h3 className="text-xl font-bold text-warm-900">通いやすさを確認する</h3></div><p className="text-warm-600 leading-relaxed">JR茨木駅周辺にスタジオが集中しています。ピラティスKは駅徒歩1分、ma-eumは徒歩3分とアクセス良好です。</p></div>
            </div>
          </div>
        </section>
        <section className="py-16 bg-warm-50" id="faq">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">よくある質問</h2>
            <div className="space-y-6">{faqs.map((faq, index) => (<div key={index} className="border border-warm-200 rounded-lg overflow-hidden"><details className="group"><summary className="flex items-center justify-between p-6 cursor-pointer hover:bg-warm-50 transition"><h3 className="font-bold text-warm-900 pr-4">【質問{index + 1}】{faq.question}</h3><svg className="w-5 h-5 text-warm-400 group-open:rotate-180 transition-transform flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"/></svg></summary><div className="px-6 pb-6 text-warm-600 leading-relaxed">{faq.answer}</div></details></div>))}</div>
          </div>
        </section>
        <section className="py-16 bg-white" id="summary">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-6 text-center">まとめ</h2>
            <p className="text-warm-600 leading-relaxed mb-6">本ページでは、茨木エリアのおすすめピラティススタジオについてご紹介しました。</p>
            <p className="text-warm-600 leading-relaxed mb-6">本ページでは、茨木にあるピラティススタジオから選んだスタジオを掲載しています。スタジオ選びの際の候補としてご活用ください。</p>
            <p className="text-warm-600 leading-relaxed mb-6">本ページの情報を、スタジオ選びにお役立てください。</p>
            <p className="text-warm-700 font-medium text-center">本ページが、ピラティススタジオ選びの参考になれば幸いです。</p>
          </div>
        </section>
        <section className="py-16 bg-warm-800 text-white" id="contact">
          <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
            <h2 className="text-2xl md:text-3xl font-bold mb-4">体験レッスンのご予約</h2>
            <p className="text-warm-200 mb-8 leading-relaxed">初回限定の体験レッスン無料〜6,000円です。<br />まずは体験レッスンへの参加をおすすめします。</p>
            <Link href="/#studios" className="inline-block bg-white text-warm-800 px-10 py-4 text-sm font-bold uppercase tracking-wider hover:bg-warm-100 transition-all rounded">おすすめスタジオ一覧に戻る</Link>
          </div>
        </section>
      </main>
      {/* AIスタジオ相談（遅延ロード・エリア自動セット） */}
      <ConsultantSection areaKey="ibaraki" areaName="茨木" />

                  {/* g1-link-202607 */}
            <div className="my-8 bg-white border border-warm-200 p-5">
              <p className="text-xs text-warm-400 uppercase tracking-[0.15em] mb-2">店舗別ガイド</p>
              <p className="text-sm text-warm-700 font-light leading-relaxed mb-3">このエリアの店舗別に料金・体験レッスン・アクセスを整理した詳細ページがあります。</p>
              <div className="flex flex-wrap gap-2">
                <Link href="/brands/rintosull-ibaraki/" className="text-xs text-warm-800 border border-warm-300 bg-white px-3 py-1.5 hover:border-warm-500 transition-colors">Rintosull（リントスル）茨木店の料金・体験を見る</Link>
              </div>
            </div>
      <RelatedAreas currentSlug="ibaraki" />
      <SiteFooter />
      <Script src="https://unpkg.com/lucide@latest" strategy="lazyOnload" />
    </>
  )
}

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
  alternates: { canonical: 'https://biyori-pilates.com/area/shimbashi/' },
  title: 'ピラティス新橋おすすめ5選料金・体験レッスン・マシン対応を比較',
  description: '新橋・銀座エリアのおすすめピラティススタジオ5選を比較しています。新橋駅徒歩1分のCALDO GINZA9（体験0円）、徒歩4分のCREA（月2回22,000円〜）の料金・体験・場所を早見表にまとめました。JR新橋駅・銀座線・都営浅草線沿線で仕事帰りに通えるスタジオが見つかります。',
  keywords: 'ピラティス,新橋,銀座,港区,スタジオ,おすすめ,マシンピラティス,パーソナル,体験レッスン,料金,比較',
}

const studios = [
  {
    name: 'CREA パーソナルピラティス 新橋・銀座店',
    image: '/images/studios/crea-pilates-shimbashi.webp',
    price: '月2回 22,000円／月4回 38,500円／月8回 70,400円（60分・税込）',
    trial: '初回体験 3,300円（90分・通常12,100円）',
    features: ['パーソナル専門', '完全個室', '女性専用', '新橋駅 徒歩4分'],
    description: '完全個室・女性専用のパーソナルピラティススタジオです。60分のレッスンで、月2回22,000円、月4回38,500円、月8回70,400円（税込）です。入会金は通常55,000円で、毎月先着5名は0円です。別に施設利用料3,300円がかかります。',
    access: '新橋駅 徒歩4分・内幸町駅 徒歩4分・銀座駅 徒歩6分',
    address: '東京都中央区銀座7-2-14 第26ポールスタービルB1階A室',
    popularPlan: { name: '月4回プラン', description: '60分のマンツーマンレッスンです。', price: '月4回 38,500円（税込）' },
    options: ['月2回 22,000円', '月8回 70,400円', '8回券 87,120円〜', '入会金 55,000円（毎月先着5名は0円）'],
    userProfile: {
      ageRange: '20代〜50代が中心',
      genderRatio: '女性専用',
      purpose: ['ボディメイク', '姿勢改善', 'ダイエット', '美しいボディライン'],
    },
    basicInfo: {
      hours: '8:00〜20:00',
      closed: '不定休',
      facilities: ['マシン完備', 'パーソナル専門'],
    },
  },
  {
    name: 'STUDIO IVY 新橋（近隣）',
    officialUrl: 'https://t.afi-b.com/visit.php?a=u15511L-8504149a&p=E9887623',
    image: '/images/studios/studio-ivy.webp',
    price: '月2回 15,000円〜',
    trial: '体験 4,500円（銀座新富町店）',
    features: ['完全個室', 'パーソナル専門', '月2回から', '高品質指導'],
    description: '完全個室のパーソナルピラティス専門スタジオです。公式の店舗一覧に新橋の店舗はなく（2026年12月30日時点）、最寄りは銀座新富町店です。月2回15,000円、月4回28,000円、月8回52,000円、月12回75,000円です。',
    access: '最寄りは銀座新富町店：新富町駅 徒歩2分・東銀座駅 徒歩8分',
    address: '東京都中央区新富2-5-4 アソシエイトタワー4F（銀座新富町店）',
    popularPlan: {
      name: '月2回プラン',
      description: '完全個室のパーソナルマシンピラティスです。月2回から始められます。',
      price: '月2回 15,000円（税込）〜',
    },
    options: ['月4回 28,000円', '月8回 52,000円', '月12回 75,000円'],
    userProfile: {
      ageRange: '20代〜50代が中心',
      genderRatio: 'お問い合わせください',
      purpose: ['ボディメイク', '姿勢改善', 'パフォーマンス向上', '健康維持'],
    },
    basicInfo: {
      hours: 'お問い合わせください',
      closed: '不定休',
      facilities: ['完全個室', 'マシン完備', 'パーソナル専門'],
    },
  },
  {
    name: 'ELEMENT 新橋（近隣）',
    officialUrl: 'https://t.felmat.net/fmcl?ak=U11199J.1.V154352I.U1357808',
    image: '/images/studios/element.webp',
    price: '月4回 22,000円',
    trial: '体験レッスン 3,300円（田町・三田店）',
    features: ['マンツーマン', '30分レッスン', '忙しい方向け', '効率的'],
    description: 'マンツーマン30分のパーソナルピラティス専門スタジオです。公式の店舗一覧に新橋の店舗はなく（2026年12月30日時点）、最寄りは田町・三田店です。月4回22,000円（税込）です。',
    access: '最寄りは田町・三田店：田町駅 徒歩5分',
    address: '東京都港区三田3-3-2 2F（田町・三田店）',
    popularPlan: {
      name: '月4回プラン',
      description: 'マンツーマン30分のパーソナルピラティスです。月4回プランです。',
      price: '月4回 22,000円（税込）',
    },
    options: [
      '月4回プラン（22,000円）',
      '月8回プラン',
      '通い放題プラン',
    ],
    userProfile: {
      ageRange: '30代〜50代が中心',
      purpose: ['体幹強化', '姿勢改善', '仕事帰りのリフレッシュ', '健康管理'],
    },
    basicInfo: {
      hours: '平日 10:00〜22:00 / 土日 10:00〜20:00',
      closed: '不定休',
      facilities: ['マシン完備', 'パーソナル専門'],
    },
  },
  {
    name: 'URBAN CLASSIC PILATES 新橋（近隣）',
    officialUrl: 'https://t.felmat.net/fmcl?ak=Z11337L.1.X156352B.U1357808',
    image: '/images/studios/urban-classic-pilates.webp',
    price: '月4回 8,580円／月8回 10,780円／通い放題 12,980円（税込）',
    trial: '体験レッスン実施中',
    features: ['予約不要', '30分レッスン', '割安', '気軽に通える'],
    description: '予約不要で30分のマシンピラティスを受けられるスタジオです。公式の店舗一覧に新橋の店舗はなく（2026年12月30日時点）、中央区では月島と水天宮にあります。料金は全店共通で月4回8,580円（税込）です。',
    access: '新橋駅の近くに店舗なし（中央区は月島・水天宮）',
    address: '東京都中央区（月島・水天宮）',
    popularPlan: { name: '月4回プラン', description: '予約不要30分のマシンピラティスレッスンです。', price: '月4回 8,580円（税込）' },
    options: ['月8回 10,780円', '通い放題 12,980円'],
    userProfile: {
      ageRange: '20代〜50代が中心',
      genderRatio: 'お問い合わせください',
      purpose: ['気軽にピラティス', '仕事帰りの運動', '体幹強化', '健康維持'],
    },
    basicInfo: {
      hours: '平日 7:00〜22:00 / 土日祝 8:00〜20:00',
      closed: '不定休',
      facilities: ['マシン完備', '予約不要'],
    },
  },
  {
    name: 'CALDO 新橋（近隣）',
    image: '/images/studios/caldo.webp',
    price: 'プレミアム 24,200円／プラチナ 31,900円（税込・マシンピラティスを含むプラン）',
    trial: '体験 0円',
    features: ['ホットヨガ＋マシンピラティス', '24時間ジム・サウナ', '男女可', '新橋駅 徒歩1分'],
    description: '新橋駅3番出口から徒歩1分の「CALDO GINZA9」です。ホットヨガとマシンピラティスを受けられ、24時間ジムとサウナもあります。マシンピラティスを含むのはプレミアム（1日1本）24,200円とプラチナ（受け放題）31,900円です。月4回14,850円とフルタイム18,700円はホットヨガのみのプランです。別に営業管理費が月980円かかります。',
    access: '新橋駅3番出口 徒歩1分',
    address: '東京都中央区銀座8-7 銀座ナイン2号館2F（CALDO GINZA9）',
    popularPlan: { name: 'プレミアム', description: 'ホットヨガに加えてマシンピラティスを1日1本受けられます。', price: '月額 24,200円（税込）' },
    options: ['プラチナ（受け放題）31,900円', 'フルタイム（ホットヨガのみ）18,700円', 'マンスリー4（ホットヨガのみ）14,850円', '営業管理費 月980円'],
    userProfile: {
      ageRange: '20代〜40代が中心',
      genderRatio: '男女可',
      purpose: ['ダイエット', 'デトックス', '姿勢改善', 'リラックス'],
    },
    basicInfo: {
      hours: '火・木 7:00〜22:30／月・水・金 9:30〜22:30／土 7:30〜22:00／日・祝 7:30〜20:00',
      closed: '毎月5日・15日・25日・月末',
      facilities: ['シャワー', 'ロッカー', 'パウダールーム', 'ホットスタジオ'],
    },
  },
]

const faqs = [
  {
    question: 'ピラティス初心者でも大丈夫ですか？',
    answer: '問題ありません。新橋エリアのピラティススタジオのほとんどが初心者向けのレッスンを用意しています。インストラクターが基礎から指導するため、運動が苦手な方でも始めやすい環境です。',
  },
  {
    question: 'マットピラティスとマシンピラティスの違いは？',
    answer: 'マットピラティスは自重を使ったエクササイズで、マシンピラティスは専用マシン（リフォーマーなど）を使ったトレーニングです。マシンは負荷を調整しやすく、初心者におすすめです。マットは場所を選ばず、自宅でも続けやすい点が特徴です。',
  },
  {
    question: '新橋エリアのピラティススタジオの料金相場は？',
    answer: '新橋駅から歩いて通えるスタジオでは、CALDO GINZA9のマシンピラティスを含むプランが月24,200円と31,900円、CREAのパーソナルが月2回22,000円・月4回38,500円です（税込・2026年12月30日に公式で確認）。隣のエリアまで広げると、STUDIO IVY 銀座新富町店が月2回15,000円、ELEMENT 田町・三田店が月4回22,000円です。',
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
    answer: 'ピラティスは体幹（コア）を鍛えることに特化したエクササイズです。ヨガは柔軟性と精神的なリラックスを重視します。ピラティスは筋力強化、ヨガは心身のバランスを整えることが主な目的です。目的に合わせてお選びください。CALDOではホットヨガとピラティスの両方が体験できます。',
  },
  {
    question: 'ピラティスで肩こりや腰痛は改善しますか？',
    answer: '改善が期待できます。ピラティスは姿勢改善に効果的で、正しい姿勢を身につけることで肩こりや腰痛の根本原因を解消できます。デスクワークが多い新橋のオフィスワーカーの方にもおすすめです。',
  },
  {
    question: 'ピラティスはどのくらいで効果が出ますか？',
    answer: 'ピラティスの効果を実感し始めるのは、2ヶ月を過ぎた頃が目安とされています。すぐに変化が表れなくても、最低2ヶ月は継続することをおすすめします。',
  },
  {
    question: 'パーソナルとグループ、どちらがおすすめですか？',
    answer: '一対一で動きを見てほしい方はパーソナル、受けられる回数を増やしたい方はグループが向いています。新橋駅の近くでは、CREAが完全個室のパーソナル、CALDO GINZA9がグループです。体験はCALDOが0円、CREAが3,300円（初回限定）なので、両方試して決められます。',
  },
]

export default function ShimbashiPage() {
  return (
    <>
      <FAQSchema faqs={faqs} />
      <Navigation />
      <BreadcrumbSchema items={[
        { name: 'ホーム', url: 'https://biyori-pilates.com/' },
        { name: '地域別', url: 'https://biyori-pilates.com/area/' },
        { name: '新橋', url: 'https://biyori-pilates.com/area/shimbashi/' },
      ]} />

      <main className="pt-20 bg-white">
        <section className="bg-gradient-to-br from-warm-50 to-warm-100 py-12 md:py-16">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="text-warm-400 text-xs mb-2">更新日 @2027年01月01日</p>
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-warm-900 mb-4">
              ピラティス新橋おすすめ5選<br className="hidden md:block" />
              人気スタジオの料金プランの比較
            </h1>
          </div>
        </section>

        <section className="bg-white py-3 border-b border-warm-100">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <nav className="text-sm text-warm-400">
              <Link href="/" className="hover:text-warm-800 transition">ホーム</Link>
              {' > '}
              <Link href="/area/" className="hover:text-warm-800 transition">地域別</Link>
              {' > '}
              <span className="text-warm-600">新橋</span>
            </nav>
          </div>
        </section>

        <section className="py-8 bg-white" id="quick-table"><div className="max-w-5xl mx-auto px-6 lg:px-8"><h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-4 text-center">新橋のピラティス早見表（料金・体験・場所）</h2><div className="bg-warm-50 border-l-4 border-warm-700 p-4 mb-5 text-sm text-warm-800 leading-relaxed space-y-2"><p className="font-bold">料金の答え（2026年12月30日に各公式ページで確認）</p><p>新橋駅から歩いて通えるのは、<strong>CALDO GINZA9（3番出口 徒歩1分）</strong>と<strong>CREA（徒歩4分）</strong>です。CALDOでマシンピラティスを受けられるプランは月24,200円から、体験は0円です。CREAは個室のパーソナルで月2回22,000円から、体験は初回限定3,300円です。</p><p>STUDIO IVY・ELEMENT・URBAN CLASSIC PILATES は、公式の店舗一覧に新橋の店舗がありません（2026年12月30日時点）。下の表には最寄りの店舗を載せています。</p></div>
          <div className="overflow-x-auto"><table className="w-full min-w-[760px] text-sm border-collapse"><thead><tr className="bg-warm-800 text-white"><th className="px-4 py-3 text-left whitespace-nowrap">スタジオ</th><th className="px-4 py-3 text-left whitespace-nowrap">体験</th><th className="px-4 py-3 text-left whitespace-nowrap">月額・回数の料金</th><th className="px-4 py-3 text-left whitespace-nowrap">形式</th><th className="px-4 py-3 text-left whitespace-nowrap">場所</th></tr></thead><tbody>
            <tr className="border-b border-warm-200"><td className="px-4 py-3 font-medium">CALDO GINZA9</td><td className="px-4 py-3">0円</td><td className="px-4 py-3">プレミアム（ホットヨガ＋マシンピラティス1日1本）24,200円／プラチナ（受け放題）31,900円（税込）。別に営業管理費 月980円</td><td className="px-4 py-3">ホットヨガとマシンピラティス・24時間ジム・男女可</td><td className="px-4 py-3">新橋駅3番出口 徒歩1分（銀座8-7 銀座ナイン2号館2F）</td></tr>
            <tr className="border-b border-warm-200 bg-warm-50"><td className="px-4 py-3 font-medium">CREA 新橋・銀座店</td><td className="px-4 py-3">3,300円（90分・初回限定。通常12,100円）</td><td className="px-4 py-3">60分 月2回 22,000円／月4回 38,500円／月8回 70,400円（税込）。別に施設利用料 3,300円</td><td className="px-4 py-3">マシンのパーソナル・完全個室・女性専用</td><td className="px-4 py-3">新橋駅 徒歩4分・内幸町駅 徒歩4分・銀座駅 徒歩6分（銀座7-2-14）</td></tr>
            <tr className="border-b border-warm-200"><td className="px-4 py-3 font-medium">STUDIO IVY 銀座新富町店（最寄り）</td><td className="px-4 py-3">4,500円</td><td className="px-4 py-3">月2回 15,000円／月4回 28,000円／月8回 52,000円</td><td className="px-4 py-3">マシンのパーソナル</td><td className="px-4 py-3">新富町駅 徒歩2分・東銀座駅 徒歩8分</td></tr>
            <tr className="border-b border-warm-200 bg-warm-50"><td className="px-4 py-3 font-medium">ELEMENT 田町・三田店（最寄り）</td><td className="px-4 py-3">3,300円</td><td className="px-4 py-3">30分 月4回 22,000円（税込）</td><td className="px-4 py-3">マシンのパーソナル</td><td className="px-4 py-3">田町駅 徒歩5分</td></tr>
            <tr className="border-b border-warm-200"><td className="px-4 py-3 font-medium">URBAN CLASSIC PILATES（中央区は月島・水天宮）</td><td className="px-4 py-3">公式の店舗ページを確認</td><td className="px-4 py-3">月4回 8,580円／月8回 10,780円／通い放題 12,980円（税込・全店共通）</td><td className="px-4 py-3">マシンのグループ 30分</td><td className="px-4 py-3">新橋駅の近くに店舗なし</td></tr>
          </tbody></table></div>
          <p className="text-xs text-warm-500 mt-3 leading-relaxed">入会金や事務手数料は別にかかる店があります。出典：<a href="https://www.hotyoga-caldo.com/ginza9/" target="_blank" rel="noopener noreferrer" className="underline">CALDO GINZA9</a>／<a href="https://crea.blue/plan/" target="_blank" rel="noopener noreferrer" className="underline">CREA 料金</a>／<a href="https://www.pilates-ivy.jp/studio/ginzashintomicho" target="_blank" rel="noopener noreferrer" className="underline">STUDIO IVY 銀座新富町店</a>／<a href="https://www.pilates-ivy.jp/studio" target="_blank" rel="noopener noreferrer" className="underline">STUDIO IVY 店舗一覧</a>／<a href="https://element-gym.com/element-top/pilates/pilates-all/tamachi-mita/" target="_blank" rel="noopener noreferrer" className="underline">ELEMENT 田町・三田店</a>／<a href="https://element-gym.com/element-top/pilates/pilates-all/" target="_blank" rel="noopener noreferrer" className="underline">ELEMENT 店舗一覧</a>／<a href="https://urbanclassic.jp/price/" target="_blank" rel="noopener noreferrer" className="underline">URBAN CLASSIC 料金</a>（いずれも2026年12月30日確認）</p></div></section>

        <section className="py-12 bg-white">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="text-warm-600 leading-relaxed mb-8">本ページでは、新橋エリア（港区）でおすすめのピラティススタジオ5選をまとめました。JR山手線・京浜東北線・東海道線新橋駅、東京メトロ銀座線、都営浅草線、ゆりかもめ沿線で通えるスタジオを厳選しています。</p>
            <div className="bg-warm-50 border-l-4 border-warm-400 p-6 mb-8">
              <h2 className="text-lg font-bold text-warm-900 mb-4">このような方におすすめです</h2>
              <ul className="space-y-2 text-warm-700">
                <li className="flex items-start"><span className="text-warm-400 mr-2">✓</span><span>新橋・銀座エリアでピラティススタジオを探している</span></li>
                <li className="flex items-start"><span className="text-warm-400 mr-2">✓</span><span>仕事帰りに通えるスタジオがいい</span></li>
                <li className="flex items-start"><span className="text-warm-400 mr-2">✓</span><span>マシンピラティスを体験してみたい</span></li>
                <li className="flex items-start"><span className="text-warm-400 mr-2">✓</span><span>体験レッスンが安いスタジオを知りたい</span></li>
                <li className="flex items-start"><span className="text-warm-400 mr-2">✓</span><span>パーソナルとグループの料金プランを比較したい</span></li>
              </ul>
            </div>
            <p className="text-warm-600 leading-relaxed">以下では、各スタジオの料金・体験レッスン・特徴をご紹介します。</p>
          </div>
        </section>

        <PriceComparisonTable studios={studios} areaName="新橋" />
        <AreaMarketComparison studios={studios} areaName="新橋" />

        <section className="py-16 bg-warm-50" id="studios">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">新橋エリアのおすすめピラティススタジオ5選</h2>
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
              新橋のピラティス料金相場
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
                    <td className="px-4 py-3 font-medium">グループレッスン（月額）</td>
                    <td className="px-4 py-3">24,200円〜31,900円（CALDO GINZA9・マシンピラティスを含むプラン）</td>
                  </tr>
                  <tr className="border-b border-warm-200 bg-warm-50">
                    <td className="px-4 py-3 font-medium">パーソナルレッスン</td>
                    <td className="px-4 py-3">月2回 22,000円／月4回 38,500円（CREA）</td>
                  </tr>
                  <tr className="border-b border-warm-200">
                    <td className="px-4 py-3 font-medium">体験レッスン</td>
                    <td className="px-4 py-3">0円（CALDO）・3,300円（CREA・初回限定）</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="text-warm-600 mt-4 text-sm leading-relaxed">
              上の表は新橋駅から歩いて通える2店の公式料金です（2026年12月30日確認）。月2万円より抑えたい場合は、近隣エリアのスタジオもあわせてご確認ください。
            </p>
          </div>
        </section>

        {/* Cautions Section */}
        <section className="py-16 bg-warm-50" id="cautions">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">
              新橋でスタジオを選ぶ際の注意点
            </h2>
            <div className="space-y-6">
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">JR「新橋駅」からのアクセスを事前確認</h3>
                <p className="text-warm-600 leading-relaxed">
                  新橋エリアのスタジオは新橋駅周辺に集中していますが、出口や改札によって徒歩時間が変わります。初回訪問時は余裕を持って10分前に到着できるよう、事前にルートをご確認ください。新橋駅は複数路線が乗り入れるため、利用路線によって最適な出口が異なります。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">繁華街ならではの予約混雑に注意</h3>
                <p className="text-warm-600 leading-relaxed">
                  新橋は人が集まる繁華街のため、平日夜（18時〜21時）と土日午前中はレッスン予約が特に集中します。人気クラスは1週間以上前に満席になることもあります。アプリやWebで空き状況をこまめに確認し、キャンセル待ち機能があるスタジオでは積極的にご活用ください。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">入会キャンペーンの条件と最低契約期間を確認</h3>
                <p className="text-warm-600 leading-relaxed">
                  新橋エリアの多くのスタジオでは、初月無料や入会金無料などの魅力的なキャンペーンを実施しています。ただし、3〜6ヶ月の最低契約期間が条件になっていることが大半です。途中解約すると違約金が発生するケースもあるため、契約前に期間と条件を必ずご確認ください。月の途中入会は日割り計算になるかもご確認ください。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">近隣エリアのスタジオもあわせて比較する</h3>
                <p className="text-warm-600 leading-relaxed">
                  新橋エリアだけでなく、近隣の<Link href="/area/yurakucho/" className="text-warm-700 underline hover:text-warm-900">有楽町</Link>、<Link href="/area/hamamatsucho/" className="text-warm-700 underline hover:text-warm-900">浜松町</Link>、<Link href="/area/toranomon/" className="text-warm-700 underline hover:text-warm-900">虎ノ門</Link>エリアにもピラティススタジオがあります。通勤経路や生活圏に合わせて複数エリアのスタジオを比較すると、より自分に合ったスタジオが見つかる可能性が高まります。エリアをまたいで通い放題が使えるチェーン店もご検討ください。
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
                  <strong>新橋エリアの豆知識：</strong>新橋は仕事帰りに立ち寄る方が多いエリアです。荷物が多くなりがちなので、ロッカーの広さやシャワー設備の有無を事前に確認しておくと安心です。ウェアレンタルがあるスタジオなら手ぶらで通えて便利です。
                </p>
              </div>
            </div>
          </div>
        </section>


        <section className="py-16 bg-white">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">目的別おすすめスタジオ</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="border border-warm-200 rounded-lg p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-warm-900 mb-4">料金重視</h3>
                <p className="text-warm-600 text-sm mb-4">新橋駅の近くに店舗はありませんが、中央区内で月額1万円以下から通えます。</p>
                <ul className="space-y-2 text-sm">
                  <li className="text-warm-700">• URBAN CLASSIC PILATES（月4回 8,580円・月島／水天宮）</li>
                </ul>
              </div>
              <div className="border border-warm-200 rounded-lg p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-warm-900 mb-4">パーソナル重視</h3>
                <p className="text-warm-600 text-sm mb-4">マンツーマンの個別指導です。短期間で結果を出したい方におすすめです。</p>
                <ul className="space-y-2 text-sm">
                  <li className="text-warm-700">• CREA（月2回 22,000円〜・新橋駅 徒歩4分）</li>
                  <li className="text-warm-700">• STUDIO IVY（月2回 15,000円〜・銀座新富町店）</li>
                  <li className="text-warm-700">• ELEMENT（マンツーマン30分・田町・三田店）</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 bg-warm-50">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">おすすめの期間・頻度</h2>
            <div className="bg-white rounded-lg p-8 border border-warm-200">
              <h3 className="text-xl font-bold text-warm-900 mb-4">ピラティス初心者の方</h3>
              <p className="text-warm-600 leading-relaxed mb-6">週1〜2回（月4〜8回）からスタートするのがおすすめです。まずは身体を慣らすことが大切です。継続期間は最低でも2〜3ヶ月です。この期間で効果を実感される方が多くみられます。</p>
              <h3 className="text-xl font-bold text-warm-900 mb-4">ボディメイクが目的の方</h3>
              <p className="text-warm-600 leading-relaxed mb-6">週2〜3回（月8〜12回）がおすすめです。3〜6ヶ月継続すると、周りからも「痩せた？」と言われるレベルの変化が期待できます。</p>
              <h3 className="text-xl font-bold text-warm-900 mb-4">体型維持・健康管理が目的の方</h3>
              <p className="text-warm-600 leading-relaxed">週1回（月4回）のペースで継続するのがおすすめです。無理なく長く続けられる頻度が理想です。</p>
            </div>
          </div>
        </section>

        <section className="py-16 bg-white">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">予算別の料金相場</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="border-2 border-warm-300 rounded-lg p-6 text-center">
                <h3 className="text-lg font-bold text-warm-900 mb-2">予算 〜10,000円/月</h3>
                <p className="text-3xl font-bold text-warm-800 mb-4">お手軽</p>
                <p className="text-sm text-warm-600 mb-4">グループレッスンです。新橋駅の近くに店舗はありません。</p>
                <ul className="text-sm text-warm-700 space-y-1">
                  <li>• URBAN CLASSIC PILATES（月4回 8,580円・月島／水天宮）</li>
                </ul>
              </div>
              <div className="border-2 border-warm-500 rounded-lg p-6 text-center bg-warm-50">
                <div className="inline-block bg-warm-800 text-white text-xs px-3 py-1 rounded-full mb-2">人気</div>
                <h3 className="text-lg font-bold text-warm-900 mb-2">予算 10,000〜15,000円/月</h3>
                <p className="text-3xl font-bold text-warm-800 mb-4">グループ</p>
                <p className="text-sm text-warm-600 mb-4">マシン完備の大手スタジオです。グループレッスン月4回です。</p>
                <ul className="text-sm text-warm-700 space-y-1">
                  <li>• このページの掲載スタジオでは該当なし（各スタジオの料金は上の店舗カードを参照）</li>
                </ul>
              </div>
              <div className="border-2 border-warm-300 rounded-lg p-6 text-center">
                <h3 className="text-lg font-bold text-warm-900 mb-2">予算 15,000円〜/月</h3>
                <p className="text-3xl font-bold text-warm-800 mb-4">パーソナル</p>
                <p className="text-sm text-warm-600 mb-4">マンツーマンの個別指導です。完全個室のスタジオもあります。</p>
                <ul className="text-sm text-warm-700 space-y-1">
                  <li>• CREA（月2回 22,000円〜）</li>
                  <li>• STUDIO IVY（月2回 15,000円〜・銀座新富町店）</li>
                  <li>• ELEMENT（月4回 22,000円・田町・三田店）</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 bg-warm-50">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">失敗しないピラティススタジオの選び方</h2>
            <div className="space-y-8">
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <div className="flex items-center mb-4">
                  <span className="bg-warm-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">1</span>
                  <h3 className="text-xl font-bold text-warm-900">目的を明確にする</h3>
                </div>
                <p className="text-warm-600 leading-relaxed">まずは自分がピラティスで何を達成したいのかを明確にすることをおすすめします。ダイエット、姿勢改善、体幹強化、リラックスなど、目的によって最適なスタジオやプログラムは変わります。</p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <div className="flex items-center mb-4">
                  <span className="bg-warm-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">2</span>
                  <h3 className="text-xl font-bold text-warm-900">予算を決める</h3>
                </div>
                <p className="text-warm-600 leading-relaxed">新橋駅の近くでは、CALDO GINZA9のマシンピラティスを含むプランが月24,200円から、CREAのパーソナルが月2回22,000円からです。無理なく継続できる予算を決めることをおすすめします。</p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <div className="flex items-center mb-4">
                  <span className="bg-warm-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">3</span>
                  <h3 className="text-xl font-bold text-warm-900">体験レッスンに行く</h3>
                </div>
                <p className="text-warm-600 leading-relaxed">気になるスタジオを2-3つピックアップしたら、必ず体験レッスンに行くことをおすすめします。多くのスタジオで体験レッスンを実施しているので、体験レッスンをご利用ください。</p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <div className="flex items-center mb-4">
                  <span className="bg-warm-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">4</span>
                  <h3 className="text-xl font-bold text-warm-900">通いやすさを確認する</h3>
                </div>
                <p className="text-warm-600 leading-relaxed">新橋はJR山手線・京浜東北線・東海道線、東京メトロ銀座線、都営浅草線、ゆりかもめと多くの路線が利用でき、銀座エリアも徒歩圏内です。サラリーマンの街として知られる港区新橋エリアは、仕事帰りに立ち寄りやすい環境が整っています。CALDO GINZA9は火・木曜が朝7時から、CREAは毎日8時から営業しています。</p>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 bg-white">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">よくある質問</h2>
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
                    <div className="px-6 pb-6 text-warm-600 leading-relaxed">{faq.answer}</div>
                  </details>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 bg-warm-50">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-6 text-center">まとめ</h2>
            <p className="text-warm-600 leading-relaxed mb-6">本ページでは、新橋エリア（港区）のおすすめピラティススタジオ5選についてご紹介しました。</p>
            <p className="text-warm-600 leading-relaxed mb-6">新橋はJR山手線・京浜東北線・東海道線、東京メトロ銀座線、都営浅草線、ゆりかもめと多くの路線が利用でき、銀座エリアも徒歩圏内という抜群のアクセスです。駅の近くではCALDO GINZA9とCREAに通えます。STUDIO IVY・ELEMENT・URBAN CLASSIC PILATESは隣のエリアの店舗が最寄りです。</p>
            <p className="text-warm-600 leading-relaxed mb-6">本ページの情報を、スタジオ選びにお役立てください。</p>
            <p className="text-warm-700 font-medium text-center">本ページが、ピラティススタジオ選びの参考になれば幸いです。</p>
          </div>
        </section>

        <section className="py-16 bg-warm-800 text-white" id="contact">
          <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
            <h2 className="text-2xl md:text-3xl font-bold mb-4">体験レッスンのご予約</h2>
            <p className="text-warm-200 mb-8 leading-relaxed">各スタジオで体験レッスンを実施中です。<br />まずは体験レッスンへの参加をおすすめします。</p>
            <Link href="/#studios" className="inline-block bg-white text-warm-800 px-10 py-4 text-sm font-bold uppercase tracking-wider hover:bg-warm-100 transition-all rounded">おすすめスタジオ一覧に戻る</Link>
          </div>
        </section>
      </main>

      {/* AIスタジオ相談（遅延ロード・エリア自動セット） */}
      <ConsultantSection areaKey="shimbashi" areaName="新橋" />

      <RelatedAreas currentSlug="shimbashi" />
      <SiteFooter />
      <Script src="https://unpkg.com/lucide@latest" strategy="lazyOnload" />
    </>
  )
}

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
  alternates: { canonical: 'https://biyori-pilates.com/area/fukuoka/' },
  title: 'ピラティス福岡おすすめ9選人気スタジオの料金プランの比較',
  description: '福岡のおすすめピラティススタジオ9選を比較しています。グループ月4回10,450円〜の料金相場、天神・博多エリアのスタジオ情報、体験レッスンの持ち物・服装まで完全網羅しています。',
  keywords: 'ピラティス,福岡,スタジオ,おすすめ,マシンピラティス,体験レッスン,料金,比較',
}

const studios = [
  {
    name: 'zen place pilates 福岡天神',
    officialUrl: 'https://t.felmat.net/fmcl?ak=T98993.1.K142573W.U1357808',
    image: '/images/studios/zen-place-pilates.webp',
    price: '月4回 10,450円〜',
    trial: 'マットグループ初回体験 500円（2027年1月の体験キャンペーン・通常3,300円〜）／マシングループ初回体験 1,000円（通常5,000円）／2026-12-29公式確認',
    trialSource: { url: 'https://www.zenplace.co.jp/studios/pilates-fukuoka', checkedAt: '2026-12-02' },
    features: ['全国150店舗', 'マット＆マシン', '男性利用可', '福岡県2スタジオ目'],
    description: 'zen place pilates 福岡天神スタジオは2026年12月1日にオープンしました。福岡県で2スタジオ目になります。全国150店舗以上を展開する大手ピラティススタジオです。マットグループ、マシン（リフォーマー）グループ、プライベートのレッスンがあり、男性も可能です。ご自身の目指したい姿やライフスタイルに合わせて、自由にプランを選ぶことができます。初心者から経験者まで幅広く対応しています。',
    access: '地下鉄空港線「天神駅」西1出口 徒歩5分 / 「赤坂駅」5番出口 徒歩5分',
    address: '福岡県福岡市中央区舞鶴1-1-11 天神グラスビルディング9階',
    popularPlan: {
      name: 'マットグループ 月4',
      description: 'マットピラティスのグループレッスンです。初心者にもおすすめの基本プランです。',
      price: '月4回 10,450円（税込）',
    },
    options: [
      'フリープラン（通い放題 16,940円）',
      'マット＆マシングループ MM22（各2回 12,650円）',
      'リフォーマーグループ RG4（月4回 15,400円）',
      'プライベートレッスン（月4回 38,280円）',
    ],
    userProfile: {
      ageRange: '20代〜60代まで幅広い',
      purpose: ['姿勢改善', '体幹強化', 'ボディメイク', 'リハビリ'],
    },
    basicInfo: {
      hours: '詳細は公式サイト参照（早朝〜夜まで開催）',
      closed: '不定休',
      facilities: ['ロッカー', 'パウダールーム', 'Wi-Fi', 'マシン完備', '男女共用'],
    },
  },
  {
    name: 'ピラティスラボ 福岡（薬院）',
    image: '/images/studios/pilates-lab-fukuoka.webp',
    price: '要問合せ',
    trial: '体験レッスン あり',
    features: ['薬院', '少人数制', 'マット＆マシン', '東京代官山・南青山にも展開'],
    description: '福岡市薬院、東京代官山、南青山にあるピラティススタジオ「ピラティスラボ」です。グループセッションのスタジオです。マットは最大８名、機械は最大６名と少人数制のセッションで、初めての方でも続けやすいクラスです。一人ひとりに丁寧な指導を提供しています。',
    access: '薬院（詳細は公式サイト参照）',
    address: '福岡県福岡市中央区薬院（詳細は公式サイト参照）',
    popularPlan: {
      name: '少人数グループセッション',
      description: 'マット最大8名、マシン最大6名の少人数制です。初心者でも続けやすいスタジオです。',
      price: '要問合せ',
    },
    options: [
      'マットグループ（最大8名）',
      'マシングループ（最大6名）',
      'プライベートレッスン',
    ],
    userProfile: {
      ageRange: '30代〜50代が中心',
      purpose: ['少人数希望', 'ボディメイク', '丁寧な指導', '初心者歓迎'],
    },
    basicInfo: {
      hours: '詳細は公式サイト参照',
      closed: '詳細は公式サイト参照',
      facilities: ['ロッカー', 'パウダールーム', 'マシン完備', '少人数制'],
    },
  },
  {
    name: 'ピラティススタジオ エアー（今泉）',
    image: '/images/studios/pilates-air-fukuoka.webp',
    price: '要問合せ',
    trial: '体験レッスン あり',
    features: ['今泉', 'マンツーマン', '20-40代向け', '麗なライン作り'],
    description: '福岡今泉のマンツーマンレッスン ピラティススタジオ エアーです。姿勢が変われば、"印象"が変わります。20・30・40代の麗なライン作りです。ピラティス・コンディショニングスタジオです。一人ひとりの姿勢や身体の状態に合わせた丁寧な指導を提供しています。',
    access: '今泉（詳細は公式サイト参照）',
    address: '福岡県福岡市中央区今泉（詳細は公式サイト参照）',
    popularPlan: {
      name: 'マンツーマンレッスン',
      description: '20-40代の麗なライン作りです。姿勢改善で印象が変わります。',
      price: '要問合せ',
    },
    options: [
      'マンツーマンレッスン',
      '姿勢改善プログラム',
      'コンディショニング',
    ],
    userProfile: {
      ageRange: '20代〜40代が中心',
      purpose: ['姿勢改善', '麗なライン作り', 'マンツーマン希望', 'ボディメイク'],
    },
    basicInfo: {
      hours: '詳細は公式サイト参照',
      closed: '詳細は公式サイト参照',
      facilities: ['マンツーマン空間', 'ロッカー', 'マシン完備'],
    },
  },
  {
    name: 'PILATES JAPAN（大名）',
    image: '/images/studios/pilates-japan-daimyo.webp',
    price: '要問合せ',
    trial: '体験レッスン あり',
    features: ['福岡大名', '老舗', 'セミプライベート', 'マシン専門'],
    description: 'PILATES JAPANは福岡大名の中心部に位置し、老舗として多くの実績を誇るピラティス専門スタジオです。セミプライベートをメインに、マシンを使った質の高いレッスンを展開しています。一人ひとりに合わせた丁寧な指導で、長年の実績と信頼があります。',
    access: '福岡大名（詳細は公式サイト参照）',
    address: '福岡県福岡市中央区大名（詳細は公式サイト参照）',
    popularPlan: {
      name: 'セミプライベートレッスン',
      description: '老舗の実績です。マシンを使った質の高いレッスンです。',
      price: '要問合せ',
    },
    options: [
      'セミプライベートレッスン',
      'プライベートレッスン',
      'マシンピラティス',
    ],
    userProfile: {
      ageRange: '30代〜50代が中心',
      purpose: ['老舗の実績', 'セミプライベート', '質の高い指導', 'ボディメイク'],
    },
    basicInfo: {
      hours: '詳細は公式サイト参照',
      closed: '詳細は公式サイト参照',
      facilities: ['ロッカー', 'パウダールーム', 'マシン完備', '老舗'],
    },
  },
  {
    name: 'kuon ピラティススタジオ（六本松・桜坂）',
    image: '/images/studios/kuon-pilates-fukuoka.webp',
    price: '要問合せ',
    trial: '体験レッスン あり',
    features: ['六本松・桜坂', '予約制', 'グループ＆パーソナル', 'マシン専門'],
    description: '福岡（六本松・桜坂）のピラティススタジオkuonです。予約制のスタジオです。マシンピラティスでのグループとパーソナルレッスンをご提供しております。一人ひとりの身体に合わせた丁寧な指導を提供しています。落ち着いた環境でレッスンを受けられます。',
    access: '六本松・桜坂（詳細は公式サイト参照）',
    address: '福岡県福岡市（詳細は公式サイト参照）',
    popularPlan: {
      name: 'マシンピラティス',
      description: '予約制です。グループ＆パーソナルレッスン対応です。',
      price: '要問合せ',
    },
    options: [
      'グループレッスン',
      'パーソナルレッスン',
      'マシンピラティス',
    ],
    userProfile: {
      ageRange: '30代〜50代が中心',
      purpose: ['予約制希望', 'ボディメイク', 'グループ＆パーソナル', '落ち着いた環境'],
    },
    basicInfo: {
      hours: '詳細は公式サイト参照',
      closed: '詳細は公式サイト参照',
      facilities: ['予約制', 'ロッカー', 'パウダールーム', 'マシン完備'],
    },
  },
  {
    name: 'STUDIO IVY 福岡大橋店',
    officialUrl: 'https://t.afi-b.com/visit.php?a=u15511L-8504149a&p=E9887623',
    image: '/images/studios/studio-ivy.webp',
    price: '月2回 15,000円／月4回 28,000円／月8回 52,000円（税込）',
    trial: '初回体験 無料（1月31日まで・通常 4,500円）',
    features: ['福岡大橋', 'パーソナル専門', '完全プライベート', '人目を気にせず'],
    description: '福岡大橋のパーソナルマシンピラティス STUDIO IVY福岡大橋店です。当スタジオでは、インストラクターとお客様が1対1で向き合う完全プライベート制を採用しています。人目を気にせず、自分だけの時間に集中できる環境をご用意しています。パーソナルでのマシンピラティスが初めての方でも、安心して通っていただけます。',
    access: '西鉄天神大牟田線「大橋駅」徒歩3分',
    address: '福岡県福岡市南区大橋1-11-18 メゾンストローム 102',
    popularPlan: {
      name: 'パーソナルレッスン',
      description: '完全プライベート制です。人目を気にせず集中できます。',
      price: '月4回 28,000円（税込）',
    },
    options: [
      'パーソナルレッスン',
      '完全プライベート',
      'マシンピラティス',
    ],
    userProfile: {
      ageRange: '30代〜50代が中心',
      purpose: ['パーソナル希望', '完全プライベート', '人目を気にしない', 'ボディメイク'],
    },
    basicInfo: {
      hours: '8:00〜21:00',
      closed: '詳細は公式サイト参照',
      facilities: ['完全個室', 'ロッカー', 'パウダールーム', 'マシン完備'],
    },
  },
  {
    name: 'スタジオKANON（大濠）',
    image: '/images/studios/studio-kanon-ohori.webp',
    price: '要問合せ',
    trial: '体験レッスン あり',
    features: ['大濠', 'ピラティス＆ヨガ', '大手門', 'アットホーム'],
    description: '福岡の大濠にあるピラティス・ヨガ スタジオKANONです（カノン）。〒810-0074 福岡県福岡市中央区大手門3-7-13 エステート芳賀大手門201です。ピラティスとヨガの両方を楽しめるアットホームなスタジオです。一人ひとりに合わせた丁寧な指導を提供しています。',
    access: '大濠（大手門）',
    address: '福岡県福岡市中央区大手門3-7-13 エステート芳賀大手門201',
    popularPlan: {
      name: 'ピラティス＆ヨガ',
      description: 'ピラティスとヨガの両方を楽しめます。アットホームな雰囲気です。',
      price: '要問合せ',
    },
    options: [
      'ピラティスレッスン',
      'ヨガレッスン',
      'グループレッスン',
    ],
    userProfile: {
      ageRange: '30代〜60代が中心',
      purpose: ['ピラティス＆ヨガ', 'アットホーム', 'ボディメイク', 'リラックス'],
    },
    basicInfo: {
      hours: '詳細は公式サイト参照',
      closed: '詳細は公式サイト参照',
      facilities: ['ロッカー', 'パウダールーム', 'アットホーム'],
    },
  },
  {
    name: 'La pilates 福岡天神店',
    officialUrl: 'https://t.afi-b.com/visit.php?a=816076W-u518546p&p=E9887623',
    image: '/images/studios/la-pilates.webp',
    price: 'サブスク 月1回 12,000円／月2回 22,000円／月4回 40,000円（税込）',
    trial: '初回トライアル 3,000円（90分・通常14,000円）',
    features: ['整体×マシンピラティス', '西鉄福岡駅徒歩4分', '女性専用'],
    description: '福岡のマシンピラティスならLa pilates｜女性専用・整体×ピラティススタジオです。「西鉄福岡駅」中央口から徒歩4分です。La pilates福岡天神店は、整体とマシンピラティスを融合させた、女性専用のスタジオです。身体の歪みを整えながらボディメイクです。明るいスタジオで楽しくレッスンです。',
    access: '「西鉄福岡駅」中央口 徒歩4分',
    address: '福岡県福岡市中央区天神2-4-12 天神矢野ビル6階B',
    popularPlan: {
      name: 'サブスクプラン',
      description: '整体×マシンピラティスの組み合わせです。女性専用のため安心して通えます。',
      price: 'サブスク月1回 12,000円〜、体験 3,000円',
    },
    options: [
      'サブスクプラン（月1回〜）',
      '整体施術',
      'マシンピラティス',
      '女性専用',
    ],
    userProfile: {
      ageRange: '20代〜40代が中心',
      genderRatio: '女性100%（女性専用）',
      purpose: ['整体×ピラティス', '身体の歪み改善', 'ボディメイク', '女性専用'],
    },
    basicInfo: {
      hours: '詳細は公式サイト参照',
      closed: '詳細は公式サイト参照',
      facilities: ['ロッカー', 'パウダールーム', '整体施術', '女性専用', '明るいスタジオ'],
    },
  },
  {
    name: 'Pilates Mee Life志免店',
    personal: false, // 2026-10-08 運営者指示（MediaXAI経由・AUN nwy7eb） Life店舗にパーソナルプランは無い
    officialUrl: 'https://t.felmat.net/fmcl?ak=F10273P.1.9146255O.U1357808',
    image: '/images/studios/pilates-mee.webp',
    price: '5人制少人数 月4回 14,800円〜（税込）',
    priceList: ['体験レッスン無料', '5人制少人数：月2回 8,800円／月4回 14,800円／月8回 22,000円／通い放題 24,600円（税込）', 'パーソナル：月2回 22,000円／月4回 39,600円／月8回 70,400円（税込）'],
    trial: '体験レッスン無料',
    features: ['女性専用', 'マシンピラティス専門', '最大5名セミパーソナル'],
    description: '女性専用のマシンピラティス専門スタジオです。1セッション最大5名のセミパーソナル形式で、グループより手厚くパーソナルより通いやすい価格帯が特徴です。福岡空港駅から徒歩8分です。',
    access: '福岡空港駅から徒歩8分',
    address: '福岡県糟屋郡志免町別府2丁目22-3 MODERN PALAZZO空港前CIEL 1F',
    userProfile: {
      ageRange: '20代〜40代が中心',
      ageRangeVerified: true, // 2026-10-08 運営者指示（MediaXAI経由・AUN nwy7eb）
      genderRatio: '女性100%（女性専用）',
      purpose: ['姿勢改善', 'ボディメイク', '体幹強化', '運動習慣づくり'],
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
    question: '福岡でピラティス初心者におすすめのスタジオはどこですか？',
    answer: 'zen place pilates 福岡天神がおすすめです。全国150店舗以上を展開する大手ピラティススタジオで、初心者から経験者まで幅広く対応しています。また、ピラティスラボ 福岡（薬院）は少人数制で初めての方でも続けやすいクラスです。',
  },
  {
    question: '天神駅から一番近いピラティススタジオはどこですか？',
    answer: 'zen place pilates 福岡天神が天神駅近くにあります。また、La pilates 福岡天神店は西鉄福岡駅の中央口から徒歩4分です。天神エリアは地下鉄空港線と西鉄の両方が使えるので、福岡市内からの通いやすさは抜群です。',
  },
  {
    question: '福岡で一番安いピラティススタジオはどこですか？',
    answer: 'zen place pilates 福岡天神が月4回10,450円で最もリーズナブルです。また、La pilates 福岡天神店はサブスク月1回12,000円〜で通えます。STUDIO IVY 福岡大橋店は月2回15,000円です。それ以外のスタジオは要問合せとなりますので、体験レッスン時に料金をご確認ください。',
  },
  {
    question: '女性専用のピラティススタジオはありますか？',
    answer: 'はい、La pilates 福岡天神店は女性専用スタジオです。整体×マシンピラティスで身体の歪みを整えながらボディメイクできます。西鉄福岡駅の中央口から徒歩4分です。',
  },
  {
    question: '体験レッスンはありますか？料金はいくらですか？',
    answer: 'Pilates Mee Life 志免店は無料、STUDIO IVY 福岡大橋店は1月31日まで無料（通常4,500円）、zen place pilates 福岡天神はマットグループが500円（2027年1月のキャンペーン価格）、La pilates 福岡天神店は3,000円です（各公式・2026年12月29日確認）。ほかの店の体験料は、公式で確認できませんでした。',
  },
  {
    question: 'マシンピラティスとマットピラティスの違いは何ですか？',
    answer: 'マシンピラティスは専用マシン（リフォーマー）を使用し、初心者でも正しいフォームで効果的にトレーニングできます。マットピラティスはマットの上で行い、体幹を鍛えるのに効果的です。初心者にはマシンピラティスがおすすめです。福岡のスタジオではマシン完備のスタジオが多いので安心です。',
  },
  {
    question: 'どのくらいの期間で効果が出ますか？',
    answer: '週1回（月4回）通った場合、1ヶ月で体の使い方が変わり、2ヶ月で姿勢の変化を実感、3ヶ月で見た目の変化が現れます。週2回通うとさらに早く効果を実感できます。継続が大切なので、無理のないペースで通うことをおすすめします。',
  },
  {
    question: '運動が苦手でも大丈夫ですか？',
    answer: 'はい、大丈夫です。ピラティスはもともとリハビリ用に開発されたエクササイズなので、運動が苦手な方や体力に自信がない方でも無理なく始められます。マシンがサポートしてくれるので、正しいフォームで効果的にトレーニングできます。',
  },
  {
    question: '博多駅周辺から通いやすいスタジオはどこですか？',
    answer: '博多駅から天神までは地下鉄空港線で約5分です。zen place pilates 福岡天神やLa pilates 福岡天神店（赤坂駅）は地下鉄一本で通えます。また、西鉄を利用すればSTUDIO IVY 福岡大橋店やピラティスラボ 福岡（薬院）にもアクセス可能です。',
  },
  {
    question: 'パーソナルとグループ、どちらがおすすめですか？',
    answer: 'それぞれに利点があります。パーソナルは一人ひとりに合わせた指導で効果が出やすく、短期間で結果を出したい方におすすめです。グループは料金を抑えやすく、ほかの参加者と一緒に続けられる点が利点です。福岡にはピラティススタジオ エアーやSTUDIO IVYのようなパーソナル専門のスタジオもあるので、まずは体験レッスンで両方を試すことをおすすめします。',
  },
]

export default function FukuokaAreaPage() {
  return (
    <>
      <FAQSchema faqs={faqs} />
      <Navigation />
      <BreadcrumbSchema items={[
        { name: 'ホーム', url: 'https://biyori-pilates.com/' },
        { name: '地域別', url: 'https://biyori-pilates.com/area/' },
        { name: '福岡', url: 'https://biyori-pilates.com/area/fukuoka/' },
      ]} />

      <main className="pt-20 bg-white">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-warm-50 to-warm-100 py-12 md:py-16">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="text-warm-400 text-xs mb-2">更新日 @2027年01月01日</p>
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-warm-900 mb-4">
              ピラティス福岡おすすめ9選<br className="hidden md:block" />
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
              <span className="text-warm-600">福岡</span>
            </nav>
          </div>
        </section>

        <section className="py-8 bg-white" id="quick-table"><div className="max-w-5xl mx-auto px-6 lg:px-8"><h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-4 text-center">福岡のピラティス早見表（料金・体験・場所）</h2><div className="bg-warm-50 border-l-4 border-warm-700 p-4 mb-5 text-sm text-warm-800 leading-relaxed space-y-2"><p className="font-bold">料金の答え（2026年12月29日に各公式ページで確認）</p><p>公式で料金を確認できた店のうち、月4回が一番安いのは <strong>天神駅 西1出口から徒歩5分の zen place pilates 福岡天神のマットグループで 10,450円</strong>（税込）です。マシンのグループは、Pilates Mee Life 志免店の5人制が 14,800円、zen place のリフォーマーが 15,400円です。</p><p>パーソナルは STUDIO IVY 福岡大橋店の月2回 15,000円・月4回 28,000円が下限です。</p></div>
          <div className="overflow-x-auto"><table className="w-full min-w-[640px] text-sm border-collapse"><thead><tr className="bg-warm-800 text-white"><th className="px-4 py-3 text-left">スタジオ</th><th className="px-4 py-3 text-left">体験</th><th className="px-4 py-3 text-left">月額・回数の料金</th><th className="px-4 py-3 text-left">形式</th><th className="px-4 py-3 text-left">場所</th></tr></thead><tbody>
            <tr className="border-b border-warm-200"><td className="px-4 py-3 font-medium">zen place pilates 福岡天神</td><td className="px-4 py-3">マット 500円（1/31までの体験予約・通常 3,300円〜）</td><td className="px-4 py-3">マット 月4回 10,450円／通い放題 16,940円。リフォーマー 月4回 15,400円（税込）</td><td className="px-4 py-3">マットとマシンのグループ・プライベート・男性可</td><td className="px-4 py-3">天神駅 西1出口 徒歩5分・赤坂駅 5番出口 徒歩5分</td></tr>
            <tr className="border-b border-warm-200 bg-warm-50"><td className="px-4 py-3 font-medium">Pilates Mee Life 志免店</td><td className="px-4 py-3">0円</td><td className="px-4 py-3">5人制 月2回 8,800円／月4回 14,800円／月8回 22,000円／通い放題 24,600円（税込）</td><td className="px-4 py-3">マシンの5人制・女性専用</td><td className="px-4 py-3">福岡空港駅 徒歩8分</td></tr>
            <tr className="border-b border-warm-200"><td className="px-4 py-3 font-medium">STUDIO IVY 福岡大橋店</td><td className="px-4 py-3">無料（1/31まで・通常 4,500円）</td><td className="px-4 py-3">月2回 15,000円／月4回 28,000円／月8回 52,000円（税込）</td><td className="px-4 py-3">マシンのパーソナル</td><td className="px-4 py-3">大橋駅 徒歩3分</td></tr>
            <tr className="border-b border-warm-200 bg-warm-50"><td className="px-4 py-3 font-medium">La pilates 福岡天神店</td><td className="px-4 py-3">3,000円（90分・通常 14,000円）</td><td className="px-4 py-3">月1回 12,000円／月2回 22,000円／月4回 40,000円（税込）</td><td className="px-4 py-3">整体とマシンのパーソナル・女性専用</td><td className="px-4 py-3">西鉄福岡駅 中央口 徒歩4分</td></tr>
          </tbody></table></div>
          <p className="text-xs text-warm-500 mt-3 leading-relaxed">ピラティスラボ・エアー・PILATES JAPAN・kuon・スタジオKANON は、公式で料金を確認できなかったため表に入れていません。出典：<a href="https://www.zenplace.co.jp/studios/pilates-fukuoka" target="_blank" rel="noopener noreferrer" className="underline">zen place 福岡天神</a>／<a href="https://www.zenplace.co.jp/price" target="_blank" rel="noopener noreferrer" className="underline">zen place 料金</a>／<a href="https://m-pilates.com/shop/fukuoka/" target="_blank" rel="noopener noreferrer" className="underline">Pilates Mee 福岡の店舗</a>／<a href="https://www.pilates-ivy.jp/studio/fukuokaoohashi" target="_blank" rel="noopener noreferrer" className="underline">STUDIO IVY 福岡大橋店</a>／<a href="https://la-pilates.jp/studio/tenjin/" target="_blank" rel="noopener noreferrer" className="underline">La pilates 福岡天神店</a></p>
        </div></section>

        <TableOfContents areaName="福岡" studioNames={[...studios].sort((a,b)=>(((b as any).officialUrl||'').includes('felmat')?1:0)-(((a as any).officialUrl||'').includes('felmat')?1:0)).map((s) => s.name)} />

        {/* Introduction */}
        <section className="py-12 bg-white">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="text-warm-600 leading-relaxed mb-8">
              本ページでは、福岡エリアでおすすめのピラティススタジオ9選をまとめました。
            </p>
            <div className="bg-warm-50 border-l-4 border-warm-400 p-6 mb-8">
              <h2 className="text-lg font-bold text-warm-900 mb-4">このような方におすすめです</h2>
              <ul className="space-y-2 text-warm-700">
                <li className="flex items-start">
                  <span className="text-warm-400 mr-2">✓</span>
                  <span>福岡でピラティススタジオを探している</span>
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
                  <span>天神・博多駅から通いやすいスタジオがいい</span>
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

        <PriceComparisonTable studios={studios} areaName="福岡" />

        {/* Studios List */}
        <section className="py-16 bg-warm-50" id="studios">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">
              福岡のおすすめピラティススタジオ9選
            </h2>
            <div className="space-y-8">
              {[...studios].sort((a,b)=>(((b as any).officialUrl||'').includes('felmat')?1:0)-(((a as any).officialUrl||'').includes('felmat')?1:0)).map((studio, index) => (
                <StudioCard key={index} studio={studio} index={index} />
              ))}
            </div>
          </div>
        </section>

        {/* Search by Preference - 目的別おすすめスタジオ */}
        <section className="py-16 bg-white">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">
              目的別おすすめスタジオ
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="border border-warm-200 rounded-lg p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-warm-900 mb-4">大手・安心感重視</h3>
                <p className="text-warm-600 text-sm mb-4">
                  全国展開の大手スタジオです。実績豊富で初心者でも安心して通える環境です。
                </p>
                <ul className="space-y-2 text-sm">
                  <li className="text-warm-700">• zen place pilates 福岡天神（月4回 10,450円〜）</li>
                  <li className="text-warm-700">• ピラティスラボ 福岡（東京にも展開）</li>
                </ul>
              </div>
              <div className="border border-warm-200 rounded-lg p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-warm-900 mb-4">パーソナル・プライベート</h3>
                <p className="text-warm-600 text-sm mb-4">
                  マンツーマンや完全個室で人目を気にせずレッスンです。短期間で結果を出したい方におすすめです。
                </p>
                <ul className="space-y-2 text-sm">
                  <li className="text-warm-700">• ピラティススタジオ エアー（マンツーマン）</li>
                  <li className="text-warm-700">• STUDIO IVY 福岡大橋店（完全プライベート）</li>
                </ul>
              </div>
              <div className="border border-warm-200 rounded-lg p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-warm-900 mb-4">女性専用・整体併用</h3>
                <p className="text-warm-600 text-sm mb-4">
                  女性専用の安心空間や、整体と組み合わせた独自アプローチのスタジオです。
                </p>
                <ul className="space-y-2 text-sm">
                  <li className="text-warm-700">• La pilates 福岡天神店（整体×マシン・女性専用）</li>
                  <li className="text-warm-700">• スタジオKANON（ピラティス＆ヨガ）</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Frequency Guide - おすすめの期間・頻度 */}
        <section className="py-16 bg-warm-50">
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

        {/* Price Guide - 予算別の料金相場 */}
        <section className="py-16 bg-white">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">
              予算別の料金相場
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="border-2 border-warm-300 rounded-lg p-6 text-center">
                <h3 className="text-lg font-bold text-warm-900 mb-2">予算 〜11,000円</h3>
                <p className="text-3xl font-bold text-warm-800 mb-4">月4回</p>
                <p className="text-sm text-warm-600 mb-4">
                  グループレッスンが中心です。手軽に始めたい方向けです。
                </p>
                <ul className="text-sm text-warm-700 space-y-1">
                  <li>• zen place pilates 福岡天神（10,450円〜）</li>
                </ul>
              </div>
              <div className="border-2 border-warm-500 rounded-lg p-6 text-center bg-warm-50">
                <div className="inline-block bg-warm-800 text-white text-xs px-3 py-1 rounded-full mb-2">人気</div>
                <h3 className="text-lg font-bold text-warm-900 mb-2">予算 10,000〜15,000円</h3>
                <p className="text-3xl font-bold text-warm-800 mb-4">月1〜4回</p>
                <p className="text-sm text-warm-600 mb-4">
                  整体併用やマシン完備のスタジオです。少人数制・セミプライベートのスタジオもあります。
                </p>
                <ul className="text-sm text-warm-700 space-y-1">
                  <li>• La pilates 福岡天神店（12,000円〜）</li>
                  <li>• zen place フリープラン（16,940円）</li>
                </ul>
              </div>
              <div className="border-2 border-warm-300 rounded-lg p-6 text-center">
                <h3 className="text-lg font-bold text-warm-900 mb-2">要問合せ</h3>
                <p className="text-3xl font-bold text-warm-800 mb-4">各スタジオ</p>
                <p className="text-sm text-warm-600 mb-4">
                  パーソナル・セミプライベート中心です。体験レッスン時に料金ご確認ください。
                </p>
                <ul className="text-sm text-warm-700 space-y-1">
                  <li>• ピラティスラボ 福岡</li>
                  <li>• PILATES JAPAN</li>
                  <li>• STUDIO IVY 福岡大橋店</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* How to Choose - 失敗しない選び方 */}
        <section className="py-16 bg-warm-50">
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
                  福岡エリアの料金相場はグループで月4回10,450円〜、サブスクで月1回12,000円〜です。パーソナルやセミプライベートは、要問合せとしているスタジオが大半です。無理なく継続できる予算を決めることをおすすめします。入会金やレンタル料などもご確認ください。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <div className="flex items-center mb-4">
                  <span className="bg-warm-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">3</span>
                  <h3 className="text-xl font-bold text-warm-900">体験レッスンに行く</h3>
                </div>
                <p className="text-warm-600 leading-relaxed">
                  気になるスタジオを2-3つピックアップしたら、必ず体験レッスンに行くことをおすすめします。スタジオの雰囲気、インストラクターとの相性、設備の充実度などは実際に行ってみないとわかりません。福岡のスタジオはほとんどが体験レッスンを実施しているので、体験レッスンをご利用ください。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <div className="flex items-center mb-4">
                  <span className="bg-warm-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">4</span>
                  <h3 className="text-xl font-bold text-warm-900">通いやすさを確認する</h3>
                </div>
                <p className="text-warm-600 leading-relaxed">
                  通いにくい場所にあるスタジオは、継続が難しくなります。福岡は天神・博多駅を中心に地下鉄空港線や西鉄でアクセスしやすいエリアです。天神、薬院、今泉、大名、赤坂など、自宅や職場からの通いやすさを重視してお選びください。レッスン後にキャナルシティ博多でショッピングを楽しむこともできます。
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Price Market Section */}
        <section className="py-16 bg-white" id="price-market">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">
              福岡のピラティス料金相場
            </h2>
            <div className="bg-warm-50 rounded-lg p-8 border border-warm-200 mb-8">
              <p className="text-warm-600 leading-relaxed mb-6">
                福岡のピラティスシーンは天神・博多エリアを中心に急速に拡大中です。全国チェーンの進出に加え、地元密着のスタジオも多く、個性的な選択肢が揃っています。東京に比べると全体的にやや割安な傾向で、料金を抑えられるスタジオが見つかりやすいエリアです。
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div className="bg-white rounded-lg p-5 border border-warm-200">
                  <h3 className="font-bold text-warm-900 mb-3">グループレッスン（月4回）</h3>
                  <p className="text-3xl font-bold text-warm-800 mb-2">10,450円〜</p>
                  <p className="text-sm text-warm-600">zen place pilates福岡天神のマットグループ月4回10,450円〜が最安クラスです。La pilatesはサブスク月1回12,000円〜です。地元スタジオは要問合せが多いですが、体験で確認できます。</p>
                </div>
                <div className="bg-white rounded-lg p-5 border border-warm-200">
                  <h3 className="font-bold text-warm-900 mb-3">パーソナル・セミプライベート</h3>
                  <p className="text-3xl font-bold text-warm-800 mb-2">要問合せが多い</p>
                  <p className="text-sm text-warm-600">福岡の地元スタジオ（ピラティスラボ・ピラティスエアー・PILATES JAPAN・kuon・スタジオKANON）は、パーソナル料金を公開していないケースが大半です。STUDIO IVY 福岡大橋店は公式に料金があり、月2回 15,000円・月4回 28,000円（税込）です。</p>
                </div>
              </div>
              <div className="bg-white rounded-lg p-5 border border-warm-200">
                <h3 className="font-bold text-warm-900 mb-3">入会金・体験レッスン費用</h3>
                <p className="text-sm text-warm-600">入会金は10,000円〜22,000円程度です。キャンペーン期間中は無料になるスタジオもあります。体験レッスンの料金はスタジオにより異なります。まずは体験レッスンへの参加をおすすめします。</p>
              </div>
            </div>
          </div>
        </section>

        {/* Cautions Section */}
        <section className="py-16 bg-warm-50" id="cautions">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">
              福岡でスタジオを選ぶ際の注意点
            </h2>
            <div className="space-y-6">
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">天神と博多でスタジオの特色が異なる</h3>
                <p className="text-warm-600 leading-relaxed">
                  福岡のピラティスは天神エリア（大名・今泉・薬院）と博多エリアに大きく分かれます。天神エリアはトレンド感のあるスタジオが多く、博多エリアはビジネスパーソン向けの効率重視スタジオが充実しています。西鉄天神大牟田線・地下鉄空港線沿線での使い分けも考えることをおすすめします。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">地元スタジオは雰囲気重視で選ぼう</h3>
                <p className="text-warm-600 leading-relaxed">
                  福岡には個性的な地元スタジオが多いのが特徴です。ピラティスラボ（薬院）、ピラティスエアー（今泉）、PILATES JAPAN（大名）、kuon（六本松・桜坂）、スタジオKANON（大濠）など、それぞれコンセプトが異なります。料金だけでなく、インストラクターの指導スタイルやスタジオの雰囲気を体験レッスンでご確認ください。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">季節に応じた通い方の工夫</h3>
                <p className="text-warm-600 leading-relaxed">
                  福岡は夏の湿度が高く、冬は比較的温暖ですが雨が多い時期もあります。天神地下街を活用すれば雨の日でも快適にアクセスできるスタジオもあります。長く継続するためには、天候に左右されにくいアクセスの良さも重要なポイントです。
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
                    <li className="flex items-start"><span className="text-warm-400 mr-2 mt-0.5">&#9679;</span><span><strong>動きやすいウェア</strong>：Tシャツ＋レギンスが定番です。フード付きやジッパー付きはマシンに引っかかるので避けることをおすすめします。</span></li>
                    <li className="flex items-start"><span className="text-warm-400 mr-2 mt-0.5">&#9679;</span><span><strong>水分（500ml以上）</strong>：福岡は特に夏場の湿度が高いため、水分補給を十分に行ってください。</span></li>
                    <li className="flex items-start"><span className="text-warm-400 mr-2 mt-0.5">&#9679;</span><span><strong>タオル</strong>：汗拭き用にフェイスタオルを1枚ご持参ください。</span></li>
                    <li className="flex items-start"><span className="text-warm-400 mr-2 mt-0.5">&#9679;</span><span><strong>グリップソックス</strong>：マシンピラティスでは滑り止め付き靴下が必須のスタジオが大半です。</span></li>
                  </ul>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-warm-900 mb-4">服装のポイント</h3>
                  <ul className="space-y-3 text-warm-600">
                    <li className="flex items-start"><span className="text-warm-400 mr-2 mt-0.5">&#9679;</span><span><strong>伸縮性のある素材</strong>がマストです。ピラティスは全身を使うため、動きやすさが第一です。</span></li>
                    <li className="flex items-start"><span className="text-warm-400 mr-2 mt-0.5">&#9679;</span><span><strong>体のラインが見える服</strong>の方がフォーム指導を受けやすく効果的です。</span></li>
                    <li className="flex items-start"><span className="text-warm-400 mr-2 mt-0.5">&#9679;</span><span><strong>ウェアレンタル対応</strong>のスタジオもあります。事前に確認しておくと仕事帰りでも安心です。</span></li>
                    <li className="flex items-start"><span className="text-warm-400 mr-2 mt-0.5">&#9679;</span><span><strong>ネイルは短めに</strong>しておくと安心です。マシンのストラップを掴む際に長い爪は折れる恐れがあります。</span></li>
                  </ul>
                </div>
              </div>
              <div className="mt-6 p-4 bg-white rounded border border-warm-200">
                <p className="text-sm text-warm-600">
                  <strong>福岡エリアの豆知識：</strong>天神エリアのスタジオは大名・今泉エリアのおしゃれなカフェ街に近く、レッスン後のランチやスイーツも楽しめます。大濠公園に近いスタジオKANONなら、レッスン前後に公園をウォーキングして有酸素運動とピラティスを組み合わせる方もいます。福岡ならではのコンパクトシティの利便性を活かすことをおすすめします。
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

        {/* Summary - まとめ */}
        <section className="py-16 bg-warm-50">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-6 text-center">
              まとめ
            </h2>
            <p className="text-warm-600 leading-relaxed mb-6">
              本ページでは、福岡のおすすめピラティススタジオについてご紹介しました。
            </p>
            <p className="text-warm-600 leading-relaxed mb-6">
              本ページでは、福岡に数多くあるピラティススタジオから選んだスタジオを掲載しています。スタジオ選びの際の候補としてご活用ください。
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
              初回限定の体験レッスン実施中です。<br />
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
      <ConsultantSection areaKey="fukuoka" areaName="福岡" />

      <RelatedAreas currentSlug="fukuoka" />
      <SiteFooter />
      <Script src="https://unpkg.com/lucide@latest" strategy="lazyOnload" />
    </>
  )
}

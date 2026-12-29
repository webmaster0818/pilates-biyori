import Link from 'next/link'
import { AreaQuickAnswer } from '@/components/AreaQuickAnswer'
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
  alternates: { canonical: 'https://biyori-pilates.com/area/nishinomiya/' },
  title: '西宮のピラティス｜初心者可・無料体験で選ぶ料金比較',
  description: '西宮・西宮北口エリアのピラティススタジオ8選を料金・無料体験・マシン対応で比較しています。クラブピラティス西宮北口店の公式料金表（月4回13,090円・入会金・休会/キャンセル条件）、Rintosull西宮北口店の公式プランも掲載しています。',
  keywords: 'ピラティス,西宮,西宮北口,兵庫,スタジオ,おすすめ,マシンピラティス,体験レッスン,料金,比較',
}

const studios = [
  {
    name: 'ピラティスK 阪急西宮ガーデンズ店',
    officialUrl: 'https://t.afi-b.com/visit.php?a=O11543l-G384824n&p=E9887623',
    image: '/images/studios/pilates-k.webp',
    price: '月4回 13,420円',
    trial: '体験レッスン 無料',
    features: ['女性専用', '西宮北口駅徒歩3分', '阪急西宮ガーデンズ内', '体験無料'],
    description: '女性専用マシンピラティス専門スタジオです。阪急西宮ガーデンズ プラス館8Fに位置し、西宮北口駅から直結デッキで徒歩約3分です。音楽に合わせた楽しいレッスンと部位別ボディメイクプログラムが充実しています。買い物ついでに通える便利さも魅力です。',
    access: '阪急神戸線「西宮北口駅」東改札口から直結デッキで徒歩約3分（阪急西宮ガーデンズ プラス館8F）',
    address: '兵庫県西宮市高松町8-25 阪急西宮ガーデンズ プラス館8F',
    popularPlan: {
      name: 'マンスリー4メンバー（月4回）',
      description: '女性専用マシンピラティス月4回です。部位別プログラムも選べます。',
      price: '月4回 13,420円〜（税込）+ 施設維持費 月825円',
    },
    options: [
      'マンスリー4メンバー（13,420円）',
      'マンスリー8メンバー（月8回 16,170円）',
      'マンスリープレミアムメンバー（毎日2レッスン 18,920円）',
      '施設維持費 月825円',
    ],
    userProfile: {
      ageRange: '20代〜40代が中心',
      genderRatio: '女性100%（女性専用）',
      purpose: ['ボディメイク', 'ダイエット', '姿勢改善', '運動不足解消'],
    },
    basicInfo: {
      hours: '公式サイトでご確認ください',
      closed: '不定休',
      facilities: ['リフォーマーマシン', '更衣室', 'ロッカー', 'パウダールーム'],
    },
  },
  {
    name: 'zen place pilates 西宮北口',
    officialUrl: 'https://t.felmat.net/fmcl?ak=T98993.1.K142573W.U1357808',
    image: '/images/studios/zen-place-pilates.webp',
    price: '月4回 10,450円〜',
    trial: 'マットグループ初回体験 500円（2027年1月の体験キャンペーン・通常最大3,300円）／2026-12-29公式確認',
    features: ['西宮北口駅徒歩2分', '男性利用可', '全国他店利用', '大手の安心感'],
    description: 'ピラティス専門の大手スタジオです。西宮北口駅北西口から徒歩2分です。全国150店舗以上で他店利用可能です。マットグループ・マシングループ・プライベートの3タイプです。体験当日入会で入会金無料です。',
    access: '阪急神戸線「西宮北口駅」北西口 徒歩2分',
    address: '兵庫県西宮市甲風園1丁目9-3 プラザビル1階 103号室',
    popularPlan: {
      name: 'フリープラン（マットグループ）',
      description: 'マットグループレッスン通い放題です。全国店舗で他店利用可能です。',
      price: '月額 16,940円（税込）',
    },
    options: [
      '月4回プラン（10,450円〜）',
      'マシングループ体験（3,000円）',
      'プライベートレッスン（体験 9,900円）',
      '体験当日入会で入会金無料',
    ],
    userProfile: {
      ageRange: '20代〜50代が中心',
      purpose: ['姿勢改善', '体幹強化', 'リフレッシュ', '健康維持'],
    },
    basicInfo: {
      hours: '平日 7:00〜21:00 / 土日祝 7:00〜18:00',
      closed: '不定休',
      facilities: ['リフォーマー', 'キャデラック', 'チェア', 'マット', 'ロッカー'],
    },
  },
  {
    name: 'CLUB PILATES 西宮北口店',
    officialUrl: 'https://af.moshimo.com/af/c/click?a_id=5805739&p_id=4728&pc_id=12432&pl_id=67547',
    image: '/images/studios/club-pilates.webp',
    price: '月4回 13,090円／月8回 24,090円／通い放題 37,290円（公式店舗ページ・税表記なし）',
    trial: '体験レッスン 無料（30分イントロクラス）',
    features: ['世界最大級', '西宮北口駅徒歩5分', '15種類の器具', '男性利用可'],
    description: '世界最大級のマシンピラティスブランドです。西宮北口駅から徒歩5分です。最大12名のグループレッスンが中心で、リフォーマーなど15種類の専用器具を使い、8種類のクラスと4段階のレベルが用意されています（公式サイト）。マンツーマンのプライベートレッスンもあります。',
    access: '阪急「西宮北口駅」徒歩5分（公式店舗ページ）',
    address: '〒662-0835 兵庫県西宮市平木町2-18',
    popularPlan: {
      name: 'グループ月4回プラン',
      description: '15種類の器具を使った本格グループレッスンです。4段階のレベル分けで安心です。',
      price: '月4回 13,090円（税表記なし）',
    },
    options: ['月8回 24,090円', '通い放題 37,290円', '入会金 5,500円（税表記なし）・入会時の事務手数料 2,200円（税込）', '30分の体験レッスン 無料', '料金は公式の店舗ページ（2026年11月8日確認）'],
    userProfile: {
      ageRange: '20代〜60代',
      genderRatio: '男女とも利用可',
      purpose: ['体幹強化', '姿勢改善', 'ボディメイク', 'パフォーマンス向上'],
    },
    basicInfo: {
      hours: '月・水・金 8:30〜21:00／火・木 7:30〜21:00／土 7:30〜17:00／日 7:30〜17:00（公式店舗ページ）',
      closed: '公式の営業時間表に定休日の記載なし',
      facilities: ['リフォーマー', 'チェア', 'プライベートルーム'],
    },
  },
  {
    name: 'Rintosull（リントスル）西宮北口店',
    officialUrl: 'https://af.moshimo.com/af/c/click?a_id=5718892&p_id=5919&pc_id=16494&pl_id=75683',
    image: '/images/studios/rintosull.webp',
    price: '月4回 8,800円（税込）',
    trial: '体験会 無料（約45分・ウェア/ソックス無料貸出）',
    features: ['女性専用', '西宮北口駅南改札口徒歩1分', '低価格', 'マシン専門'],
    description: 'ホットヨガLAVAのグループが展開する女性専用のマシンピラティススタジオです。西宮北口駅南改札口から徒歩1分です。月4回8,800円（税込）から通えます。系列のLAVA・BurnesStyle等も通い放題になるのは月16,800円の「プレミアム フリー・フルタイム」のみで、月4回プランは西宮北口店のみの利用です（公式店舗ページ・2026年10月17日確認）。',
    access: '阪急「西宮北口駅」南改札口 徒歩1分',
    address: '〒663-8204 兵庫県西宮市高松町3-34 パセオ・エスタシオン5F',
    popularPlan: {
      name: '4・フルタイム（月4回）',
      description: 'マシンピラティス月4回・1日1回・西宮北口店で利用できます。',
      price: '月4回 8,800円（税込）＋運営管理費 月680円',
    },
    options: [
      '4・フルタイム 月8,800円（税込・西宮北口店のみ・月4回）',
      'ライト・フルタイム 月13,800円（税込・西宮北口店＋1店舗・通い放題）',
      'プレミアム フリー・フルタイム 月16,800円（税込・LAVA等の系列全店・通い放題）',
      '1回券 3,300円／運営管理費 月680円（税込）',
    ],
    userProfile: {
      ageRange: '20代〜40代が中心',
      genderRatio: '女性100%（女性専用）',
      purpose: ['ダイエット', '姿勢改善', '運動不足解消', 'リフレッシュ'],
    },
    basicInfo: {
      hours: '公式サイトでご確認ください',
      closed: '毎週日曜・第4水曜（公式店舗ページ）',
      facilities: ['リフォーマー', '更衣室', '鍵付きロッカー', 'パウダースペース', '水素水サーバー'],
    },
  },
  {
    name: 'La pilates（ラピラティス）西宮北口店',
    officialUrl: 'https://t.afi-b.com/visit.php?a=816076W-u518546p&p=E9887623',
    image: '/images/studios/la-pilates.webp',
    price: 'パーソナル制（詳細は公式サイト）',
    trial: '体験レッスンあり',
    features: ['女性専用', '西宮北口駅徒歩4分', '整体×ピラティス', '完全個室'],
    description: '整体×マシンピラティスの女性専用プライベートスタジオです。西宮北口駅南西口から徒歩4分です。独自の「骨膜整体×マシンピラティス」プログラムで、肩こりや腰痛の改善、体の使い方の向上をサポートしています。ウッド調のおしゃれな空間です。',
    access: '阪急神戸線「西宮北口駅」南西口 徒歩4分',
    address: '兵庫県西宮市（詳細は公式サイトでご確認ください）',
    popularPlan: {
      name: '骨膜整体×マシンピラティス',
      description: '整体とマシンピラティスを組み合わせた独自プログラムです。完全個室です。',
      price: '詳細は公式サイトでご確認ください',
    },
    options: [
      '体験レッスン',
      '骨膜整体×マシンピラティス',
      'パーソナルレッスン',
      'ビフォーアフター写真付き',
    ],
    userProfile: {
      ageRange: '30代〜50代が中心',
      genderRatio: '女性100%（女性専用）',
      purpose: ['肩こり改善', '腰痛改善', '姿勢改善', 'ボディメイク'],
    },
    basicInfo: {
      hours: '公式サイトでご確認ください',
      closed: '不定休',
      facilities: ['リフォーマー', '整体ベッド', '完全個室', '更衣室'],
    },
  },
  {
    name: 'Movement Plus PILATES & FITNESS',
    image: '/images/studios/movement-plus-nishinomiya.webp',
    price: 'マット月4回 11,000円〜',
    trial: 'マット体験 1,650円 / リフォーマー体験 4,400円',
    features: ['西宮北口駅徒歩2分', '定員3名リフォーマー', '低価格', '3タイプのレッスン'],
    description: '西宮北口駅から徒歩2分です。リフォーマー・マット・サーキットフュージョンの3タイプのレッスンを提供しています。リフォーマーグループは定員3名、マットグループも5〜7名の少人数制で一人ひとり丁寧な指導です。入会金は3,300円で、始めやすい料金設定です。',
    access: '阪急神戸線「西宮北口駅」徒歩2分',
    address: '兵庫県西宮市甲風園1-9-8 睦ビル4C',
    popularPlan: {
      name: 'マットグループ月4回',
      description: '少人数制マットピラティスグループレッスンです。',
      price: '月4回 11,000円（税込）',
    },
    options: [
      'マットグループ月4回（11,000円〜）',
      'リフォーマーグループレッスン',
      'サーキットフュージョン',
      '入会金 3,300円',
    ],
    userProfile: {
      ageRange: '20代〜50代が中心',
      purpose: ['体幹強化', '姿勢改善', 'ダイエット', '運動不足解消'],
    },
    basicInfo: {
      hours: '公式サイトでご確認ください',
      closed: '不定休',
      facilities: ['リフォーマー', 'マット', '更衣室', 'ロッカー'],
    },
  },
  {
    name: 'Dr.ピラティス 西宮店',
    officialUrl: 'https://t.felmat.net/fmcl?ak=Z11979O.1.Z164554L.U1357808',
    image: '/images/studios/dr-pilates.webp',
    price: '月4回(45分) 35,980円 / 月4回(60分) 40,380円（月会費21,980円＋1回ごとの料金・税込）',
    priceList: ['ライフメイクプラン：月会費 21,980円＋1回ごとに 45分3,500円／60分4,600円／90分6,800円（利用は月8回まで）', '月4回通う場合：45分 35,980円（当サイト計算）／60分 40,380円（公式の例）', '回数券（60分）：16回 148,800円／24回 213,600円／32回 275,200円', '税込・公式の料金ページと店舗ページ・2026年12月25日確認'],
    trial: '体験トレーニング 無料（入会金も0円・公式の店舗ページ表示・2026年10月23日確認）',
    features: ['マンツーマン（パーソナル）', 'マシン・マット両対応', '医師推奨パーソナルジムNo.1受賞'],
    description: '医師推奨のパーソナルジム受賞歴を持つDr.トレーニング系列のパーソナルピラティススタジオです。マシン・マット両対応のマンツーマン指導で、姿勢改善やボディメイクを目指せます。西宮エリアです（詳細は公式サイト参照）。',
    access: '西宮エリア（詳細は公式サイト参照）',
    address: '兵庫県（詳細は公式サイト参照）',
  },
  {
    name: 'Pilates Mee西宮店',
    officialUrl: 'https://t.felmat.net/fmcl?ak=F10273P.1.9146255O.U1357808',
    image: '/images/studios/pilates-mee.webp',
    price: 'セミパーソナル月4回 19,800円 / パーソナル月4回 39,600円（税込）',
    priceList: ['体験レッスン無料', 'セミパーソナル：月2回 11,000円／月4回 19,800円／通い放題 37,500円（税込）', 'パーソナル：月2回 22,000円／月4回 39,600円／月8回 70,400円（税込）'],
    trial: '体験レッスン無料',
    features: ['女性専用', 'マシンピラティス専門', '最大3名セミパーソナル＋完全パーソナル'],
    description: '女性専用のマシンピラティス専門スタジオです。1セッション最大3名のセミパーソナル形式で、グループより手厚くパーソナルより通いやすい価格帯が特徴です。西宮駅から徒歩5分です。',
    access: 'JR神戸線 西宮駅 徒歩5分／阪神本線 西宮駅 徒歩8分',
    address: '〒662-0918 兵庫県西宮市六湛寺町2-1 セントラルガーデンタワー104号',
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
    answer: '問題ありません。西宮エリアのスタジオはほとんどが初心者歓迎です。CLUB PILATESは4段階のレベル分け、ピラティスKは初心者向けクラスが充実しています。',
  },
  {
    question: 'マットピラティスとマシンピラティスの違いは？',
    answer: 'マットは自重エクササイズ、マシンはリフォーマー等の専用マシンを使用しています。マシンは負荷調整しやすく初心者におすすめです。西宮はマシン専門スタジオが特に充実しています。',
  },
  {
    question: '西宮のピラティスの料金相場は？',
    answer: 'グループ月4回で8,800円〜13,090円程度です。Rintosullが月4回8,800円（税込）で最もリーズナブルです。zen placeは月4回10,450円〜、ピラティスKは月4回13,420円、CLUB PILATES 西宮北口店は月4回13,090円（公式店舗ページ・税表記なし）です。',
  },
  {
    question: 'クラブピラティス 西宮北口店の料金はいくらですか？',
    answer: '公式の店舗ページでは、月4回（EFT4）13,090円・月8回（EFT8）24,090円・通い放題（UNLIMITED）37,290円です（税表記なし）。入会金5,500円と、入会時に事務手数料2,200円（税込）がかかります。30分の体験レッスンは無料です。休会は1年間で4ヶ月まで・休会費は税別1,500円です（2026年10月17日確認）。',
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
    answer: '動きやすい服装と飲み物があれば問題ありません。ピラティスKは無料体験があります。zen placeはマットグループ体験500円（2027年1月のキャンペーン価格）、Movement Plusはマット体験1,650円です。CLUB PILATESは無料イントロクラスがあります。',
  },
  {
    question: 'ピラティスとヨガの違いは何ですか？',
    answer: 'ピラティスは体幹強化・姿勢改善に特化しています。ヨガは柔軟性とリラックス重視です。Rintosullは姉妹ブランドのLAVA全店も利用可能で、両方楽しめます。',
  },
  {
    question: '男性でも通えるスタジオはありますか？',
    answer: 'zen place西宮北口、CLUB PILATES西宮北口、Movement Plusは男性も通えます。ピラティスK・Rintosull・La pilates・Pilates Meeは女性専用です。',
  },
  {
    question: '無料で体験できるスタジオは？',
    answer: 'ピラティスK・CLUB PILATES・Dr.ピラティスは無料体験があります。zen placeはマットグループ体験500円（2027年1月のキャンペーン価格）です。Movement Plusはマット体験1,650円です。',
  },
  {
    question: 'ピラティスはどのくらいで効果が出ますか？',
    answer: '2ヶ月を過ぎた頃から効果を実感される方が多くなっています。最低2ヶ月は継続することをおすすめします。',
  },
]

export default function NishinomiyaPage() {
  return (
    <>
      <FAQSchema faqs={faqs} />
      <Navigation />
      <BreadcrumbSchema items={[
        { name: 'ホーム', url: 'https://biyori-pilates.com/' },
        { name: '地域別', url: 'https://biyori-pilates.com/area/' },
        { name: '西宮', url: 'https://biyori-pilates.com/area/nishinomiya/' },
      ]} />

      <main className="pt-20 bg-white">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-warm-50 to-warm-100 py-12 md:py-16">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="text-warm-400 text-xs mb-2">更新日 @2026年12月25日</p>
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-warm-900 mb-4">
              ピラティス西宮おすすめ8選<br className="hidden md:block" />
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
              <span className="text-warm-600">西宮</span>
            </nav>
          </div>
        </section>

        <AreaQuickAnswer areaName="西宮北口" rows={[
          { label: '月会費', text: 'クラブピラティス（CLUB PILATES）西宮北口店の月会費は、月4回 13,090円・月8回 24,090円・通い放題 37,290円です（公式は税表記なし）。年間一括払いの金額は店舗への問い合わせです。' },
          { label: '入会時', text: '入会金 5,500円（税表記なし）と事務手数料 2,200円（税込）がかかります。' },
          { label: '体験', text: '30分の体験レッスンは無料です。' },
          { label: '場所', text: '西宮市平木町2-18（阪急 西宮北口駅 徒歩5分）。月・水・金 8:30〜21:00、火・木 7:30〜21:00、土日 7:30〜17:00（年末年始は12/29〜1/3休み）。' },
        ]} note={<>CLUB PILATES 西宮北口店の公式店舗ページの表記です（2026年11月8日確認）。休会費・キャンセル条件は<a href="#club-pilates-price" className="underline">クラブピラティス 西宮北口店の料金</a>、ほかの7スタジオの料金は<a href="#studios" className="underline">スタジオ紹介</a>をご覧ください。出典: <a href="https://clubpilates.co.jp/studio/nishinomiyakitaguchi/" target="_blank" rel="noopener noreferrer" className="underline">CLUB PILATES 西宮北口店 公式店舗ページ</a></>} />

        <TableOfContents areaName="西宮" studioNames={[...studios].sort((a,b)=>(((b as any).officialUrl||'').includes('felmat')?1:0)-(((a as any).officialUrl||'').includes('felmat')?1:0)).map((s) => s.name)} />

        {/* Introduction */}
        <section className="py-12 bg-white">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="text-warm-600 leading-relaxed mb-8">
              本ページでは、西宮エリアでおすすめのピラティススタジオ8選をまとめました。
            </p>
            <div className="bg-warm-50 border-l-4 border-warm-400 p-6 mb-8">
              <h2 className="text-lg font-bold text-warm-900 mb-4">このような方におすすめです</h2>
              <ul className="space-y-2 text-warm-700">
                <li className="flex items-start">
                  <span className="text-warm-400 mr-2">✓</span>
                  <span>西宮でピラティススタジオを探している</span>
                </li>
                <li className="flex items-start">
                  <span className="text-warm-400 mr-2">✓</span>
                  <span>マシンピラティスを体験してみたい</span>
                </li>
                <li className="flex items-start">
                  <span className="text-warm-400 mr-2">✓</span>
                  <span>無料体験や格安体験のスタジオを知りたい</span>
                </li>
                <li className="flex items-start">
                  <span className="text-warm-400 mr-2">✓</span>
                  <span>西宮北口駅から通いやすいスタジオがいい</span>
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

        <PriceComparisonTable studios={studios} areaName="西宮" />

        {/* Studios List */}
        <section className="py-16 bg-warm-50" id="studios">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">
              西宮のおすすめピラティススタジオ8選
            </h2>
            <div className="space-y-8">
              {[...studios].sort((a,b)=>(((b as any).officialUrl||'').includes('felmat')?1:0)-(((a as any).officialUrl||'').includes('felmat')?1:0)).map((studio, index) => (
                <StudioCard key={index} studio={studio} index={index} />
              ))}
            </div>
          </div>
        </section>


        {/* CLUB PILATES 西宮北口店 料金表（公式・2026-10-17） */}
        <section className="py-16 bg-white" id="club-pilates-price">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-4 text-center">
              クラブピラティス 西宮北口店の料金
            </h2>
            <p className="text-warm-600 text-sm leading-relaxed mb-6">
              CLUB PILATES（クラブピラティス）西宮北口店の料金・入会時の費用・休会/キャンセルの条件を、公式の店舗ページの表記どおりに掲載しています。月会費の金額は公式ページに税込・税抜の表記がありません。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full text-sm border-collapse">
                <thead>
                  <tr className="bg-warm-800 text-white">
                    <th className="px-4 py-3 text-left">プラン・費用</th>
                    <th className="px-4 py-3 text-left">料金</th>
                    <th className="px-4 py-3 text-left">内容</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-warm-200"><td className="px-4 py-3 font-medium">体験レッスン</td><td className="px-4 py-3">無料</td><td className="px-4 py-3">30分</td></tr>
                  <tr className="border-b border-warm-200 bg-warm-50"><td className="px-4 py-3 font-medium">EFT4 MEMBERSHIP</td><td className="px-4 py-3">13,090円</td><td className="px-4 py-3">月4回（予約上限4枠）</td></tr>
                  <tr className="border-b border-warm-200"><td className="px-4 py-3 font-medium">EFT8 MEMBERSHIP</td><td className="px-4 py-3">24,090円</td><td className="px-4 py-3">月8回（予約上限8枠）</td></tr>
                  <tr className="border-b border-warm-200 bg-warm-50"><td className="px-4 py-3 font-medium">UNLIMITED MEMBERSHIP</td><td className="px-4 py-3">37,290円</td><td className="px-4 py-3">通い放題（予約上限15枠）</td></tr>
                  <tr className="border-b border-warm-200"><td className="px-4 py-3 font-medium">入会金</td><td className="px-4 py-3">5,500円</td><td className="px-4 py-3">入会時</td></tr>
                  <tr className="border-b border-warm-200 bg-warm-50"><td className="px-4 py-3 font-medium">事務手数料</td><td className="px-4 py-3">2,200円（税込）</td><td className="px-4 py-3">入会時</td></tr>
                  <tr className="border-b border-warm-200"><td className="px-4 py-3 font-medium">休会費</td><td className="px-4 py-3">税別1,500円</td><td className="px-4 py-3">1年間で4ヶ月まで・前月10日までに申請</td></tr>
                  <tr className="border-b border-warm-200 bg-warm-50"><td className="px-4 py-3 font-medium">グループのキャンセル</td><td className="px-4 py-3">12時間前まで無料</td><td className="px-4 py-3">過ぎるとEFT4/EFT8は1回消化、通い放題はキャンセル料（連絡あり税別1,000円・無断等 税別1,500円）</td></tr>
                </tbody>
              </table>
            </div>
            <ul className="text-warm-600 text-sm leading-relaxed mt-4 space-y-1">
              <li>・年間一括払いもあり、金額は店舗への問い合わせと案内されています。</li>
              <li>・当月に使わなかった回数は翌月に繰り越せません。キャンペーンでの入会は契約必須期間があり、期間中のダウングレード・休会・退会はできず、退会には早期退会料がかかります。</li>
              <li>・退会・プラン変更は前月10日までに契約スタジオへ申請し、申請フォームを提出すると翌月から適用されます。</li>
              <li>・所在地: 〒662-0835 兵庫県西宮市平木町2-18（西宮北口駅 徒歩5分）／営業時間: 月・水・金 8:30〜21:00、火・木 7:30〜21:00、土・日 7:30〜17:00</li>
            </ul>
            <p className="text-xs text-warm-400 mt-4">
              出典: <a href="https://clubpilates.co.jp/studio/nishinomiyakitaguchi/" target="_blank" rel="noopener noreferrer" className="underline">CLUB PILATES 西宮北口店 公式店舗ページ</a>（2026年11月8日確認）。最新の料金・キャンペーンは公式サイトでご確認ください。
              <Link href="/brands/club-pilates-nishinomiyakitaguchi/" className="underline ml-2">CLUB PILATES 西宮北口店の店舗ページ</Link>
            </p>
          </div>
        </section>

        {/* Price Market Section */}
        <section className="py-16 bg-white" id="price-market">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">
              西宮のピラティス料金相場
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
                    <td className="px-4 py-3">8,800円〜16,940円</td>
                  </tr>
                  <tr className="border-b border-warm-200 bg-warm-50">
                    <td className="px-4 py-3 font-medium">パーソナルレッスン</td>
                    <td className="px-4 py-3">1回あたり 約9,000円〜（月4回の場合・Dr.ピラティス 西宮店 45分）</td>
                  </tr>
                  <tr className="border-b border-warm-200">
                    <td className="px-4 py-3 font-medium">体験レッスン</td>
                    <td className="px-4 py-3">無料〜4,400円</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="text-warm-600 mt-4 text-sm leading-relaxed">
              西宮エリアでは全国展開チェーンのスタジオが駅近に出店しているほか、地元のパーソナルスタジオも個性的な料金プランを用意しています。大都市圏と比べると料金水準はやや低めなので、初めてのピラティスにも挑戦しやすい環境です。近隣の三宮エリアと比較検討する方も多いので、両エリアの体験レッスンを受けてみるのも賢い選び方です。
            </p>
          </div>
        </section>

        {/* Cautions Section */}
        <section className="py-16 bg-warm-50" id="cautions">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">
              西宮でスタジオを選ぶ際の注意点
            </h2>
            <div className="space-y-6">
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">阪急神戸線「西宮北口駅」からのアクセスを事前確認</h3>
                <p className="text-warm-600 leading-relaxed">
                  西宮エリアのスタジオは西宮北口駅周辺に集中していますが、出口や改札によって徒歩時間が変わります。初回訪問時は余裕を持って10分前に到着できるよう、事前にルートをご確認ください。西宮北口駅は複数路線が乗り入れるため、利用路線によって最適な出口が異なります。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">西宮エリアの人気時間帯を把握して予約を</h3>
                <p className="text-warm-600 leading-relaxed">
                  西宮エリアでは平日夕方以降と土日午前中が予約の集中する時間帯です。特にマシンピラティスは定員が少ないため、希望の日時があれば早めの予約がおすすめです。スタジオによってはキャンセル待ち機能やLINE通知で空き枠をお知らせしてくれるところもあります。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">料金プランの種類と契約条件をしっかり比較</h3>
                <p className="text-warm-600 leading-relaxed">
                  西宮エリアのスタジオは月額制・回数券制・チケット制など料金プランが多様です。入会キャンペーンを利用する場合は最低契約期間（通常3〜6ヶ月）が設定されることが多いので、自分のライフスタイルに合った期間かどうかをご確認ください。レッスン前日〜当日のキャンセル規定もスタジオごとに異なるため、事前にご確認ください。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">近隣エリアのスタジオもあわせて比較する</h3>
                <p className="text-warm-600 leading-relaxed">
                  西宮エリアだけでなく、近隣の<Link href="/area/sannomiya/" className="text-warm-700 underline hover:text-warm-900">三宮</Link>、<Link href="/area/kobe/" className="text-warm-700 underline hover:text-warm-900">神戸</Link>、<Link href="/area/umeda/" className="text-warm-700 underline hover:text-warm-900">梅田</Link>エリアにもピラティススタジオがあります。通勤経路や生活圏に合わせて複数エリアのスタジオを比較すると、より自分に合ったスタジオが見つかる可能性が高まります。エリアをまたいで通い放題が使えるチェーン店もご検討ください。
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
                  <strong>西宮エリアの豆知識：</strong>西宮は地元の方に愛されるスタジオが中心です。車で通う場合は駐車場の有無を事前にご確認ください。電車の場合は駅からの距離だけでなく、帰りの電車の時刻も確認しておくとスムーズです。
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
                  <li className="text-warm-700">• zen place（月4回 10,450円〜）</li>
                </ul>
              </div>
              <div className="border border-warm-200 rounded-lg p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-warm-900 mb-4">女性専用</h3>
                <p className="text-warm-600 text-sm mb-4">
                  女性だけの安心空間です。
                </p>
                <ul className="space-y-2 text-sm">
                  <li className="text-warm-700">• ピラティスK 阪急西宮ガーデンズ</li>
                  <li className="text-warm-700">• La pilates 西宮北口（完全個室）</li>
                </ul>
              </div>
              <div className="border border-warm-200 rounded-lg p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-warm-900 mb-4">駅近アクセス</h3>
                <p className="text-warm-600 text-sm mb-4">
                  西宮北口駅から徒歩3分以内です。
                </p>
                <ul className="space-y-2 text-sm">
                  <li className="text-warm-700">• Rintosull（南改札口 徒歩1分）</li>
                  <li className="text-warm-700">• zen place（北西口 徒歩2分）</li>
                  <li className="text-warm-700">• Movement Plus（徒歩2分）</li>
                  <li className="text-warm-700">• ピラティスK（直結デッキ 徒歩3分）</li>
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
                <h3 className="text-lg font-bold text-warm-900 mb-2">予算 〜11,000円</h3>
                <p className="text-3xl font-bold text-warm-800 mb-4">月4回</p>
                <p className="text-sm text-warm-600 mb-4">
                  グループレッスンが中心です。
                </p>
                <ul className="text-sm text-warm-700 space-y-1">
                  <li>• Rintosull（8,800円〜/月4回）</li>
                  <li>• zen place（10,450円〜/月4回）</li>
                  <li>• Movement Plus マット（11,000円〜/月4回）</li>
                </ul>
              </div>
              <div className="border-2 border-warm-500 rounded-lg p-6 text-center bg-warm-50">
                <div className="inline-block bg-warm-800 text-white text-xs px-3 py-1 rounded-full mb-2">人気</div>
                <h3 className="text-lg font-bold text-warm-900 mb-2">予算 11,000〜15,000円</h3>
                <p className="text-3xl font-bold text-warm-800 mb-4">月4回</p>
                <p className="text-sm text-warm-600 mb-4">
                  マシン専門スタジオです。
                </p>
                <ul className="text-sm text-warm-700 space-y-1">
                  <li>• ピラティスK（13,420円）</li>
                  <li>• CLUB PILATES（月4回 13,090円）</li>
                  <li>• Rintosull（13,800円/通い放題・2店舗）</li>
                </ul>
              </div>
              <div className="border-2 border-warm-300 rounded-lg p-6 text-center">
                <h3 className="text-lg font-bold text-warm-900 mb-2">予算 14,000〜29,000円</h3>
                <p className="text-3xl font-bold text-warm-800 mb-4">通い放題</p>
                <p className="text-sm text-warm-600 mb-4">
                  毎日通いたい方向けです。
                </p>
                <ul className="text-sm text-warm-700 space-y-1">
                  <li>• zen place（16,940円/通い放題）</li>
                  <li>• CLUB PILATES（通い放題 37,290円）</li>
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
                  ダイエット、姿勢改善、体幹強化など目的によって最適なスタジオは変わります。La pilatesは整体と組み合わせた肩こり・腰痛改善に特化しています。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <div className="flex items-center mb-4">
                  <span className="bg-warm-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">2</span>
                  <h3 className="text-xl font-bold text-warm-900">予算を決める</h3>
                </div>
                <p className="text-warm-600 leading-relaxed">
                  西宮の料金相場はグループ月4回で8,800円〜13,090円です。Rintosullが最安の月4回8,800円です。入会金やキャンペーンもご確認ください。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <div className="flex items-center mb-4">
                  <span className="bg-warm-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">3</span>
                  <h3 className="text-xl font-bold text-warm-900">体験レッスンに行く</h3>
                </div>
                <p className="text-warm-600 leading-relaxed">
                  ピラティスK・CLUB PILATES・Dr.ピラティスは無料体験を実施しています。zen placeのマットグループは500円（2027年1月のキャンペーン価格）、Movement Plusはマット体験1,650円で体験可能です。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <div className="flex items-center mb-4">
                  <span className="bg-warm-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">4</span>
                  <h3 className="text-xl font-bold text-warm-900">通いやすさを確認する</h3>
                </div>
                <p className="text-warm-600 leading-relaxed">
                  西宮北口駅は阪急神戸線の主要駅です。Rintosullは南改札口から徒歩1分、zen placeとMovement Plusは徒歩2分、ピラティスKは阪急西宮ガーデンズ直結で徒歩3分とアクセス抜群です。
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
              本ページでは、西宮エリアのおすすめピラティススタジオについてご紹介しました。
            </p>
            <p className="text-warm-600 leading-relaxed mb-6">
              本ページでは、西宮にあるピラティススタジオから選んだスタジオを掲載しています。スタジオ選びの際の候補としてご活用ください。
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
              初回限定の体験レッスン無料〜4,400円です。<br />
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
      <ConsultantSection areaKey="nishinomiya" areaName="西宮" />

                  {/* g1-link-202607 */}
            <div className="my-8 bg-white border border-warm-200 p-5">
              <p className="text-xs text-warm-400 uppercase tracking-[0.15em] mb-2">店舗別ガイド</p>
              <p className="text-sm text-warm-700 font-light leading-relaxed mb-3">このエリアの店舗別に料金・体験レッスン・アクセスを整理した詳細ページがあります。</p>
              <div className="flex flex-wrap gap-2">
                <Link href="/brands/club-pilates-nishinomiyakitaguchi/" className="text-xs text-warm-800 border border-warm-300 bg-white px-3 py-1.5 hover:border-warm-500 transition-colors">CLUB PILATES 西宮北口店の料金・体験を見る</Link>
              </div>
            </div>
      <RelatedAreas currentSlug="nishinomiya" />
      <SiteFooter />
      <Script src="https://unpkg.com/lucide@latest" strategy="lazyOnload" />
    </>
  )
}

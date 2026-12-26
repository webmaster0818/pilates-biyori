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
  alternates: { canonical: 'https://biyori-pilates.com/area/honmachi/' },
  title: '本町のピラティス｜初心者可・無料体験で選ぶ料金比較',
  description: '本町エリアでおすすめのピラティススタジオを料金・無料体験・マシン対応で比較しています。初心者向けの選び方、駅近スタジオ、体験レッスンの有無までわかります。',
  keywords: 'ピラティス,本町,大阪,堺筋本町,スタジオ,おすすめ,マシンピラティス,体験レッスン,料金,比較',
}

const studios = [
  {
    name: 'スタジオカラーズ',
    image: '/images/studios/studio-colors-honmachi.webp',
    price: 'パーソナル 1回 8,800円〜',
    trial: '体験レッスン 55分 5,500円（税込）',
    features: ['マンツーマン基本', '本町駅徒歩3分', '多彩なメソッド', 'マシン豊富'],
    description: 'ピラティス・ボディコード・ジャイロキネシス・ヨガを融合させたオリジナルのコンディショニングスタジオです。本町駅3番出口から徒歩3分です。マンツーマンレッスンを基本とし、カウンセリング後に体調や姿勢に合わせたプログラムを提供しています。豊富なマシンを完備しています。',
    access: '大阪メトロ御堂筋線「本町駅」3番出口 徒歩3分',
    address: '大阪府大阪市中央区安土町3-2-4 4F',
    popularPlan: {
      name: 'パーソナルレッスン',
      description: 'カウンセリング＋マシンを使ったマンツーマンレッスンです。',
      price: '1回 8,800円〜（税込）',
    },
    options: [
      'デュエットレッスン（2名）11,000円（1名あたり 5,500円）',
      'グループレッスン（マット・定員4名）2,200円',
      'ボディコードレッスン',
      'ジャイロキネシスレッスン',
    ],
    userProfile: {
      ageRange: '30代〜50代が中心',
      purpose: ['姿勢改善', 'コンディショニング', '体幹強化', 'リハビリ'],
    },
    basicInfo: {
      hours: '公式サイトでご確認ください',
      closed: '木曜日',
      facilities: ['リフォーマー', 'キャデラック', 'チェア', 'バレル', '更衣室'],
    },
  },
  {
    name: 'STABE 本町スタジオ',
    image: '/images/studios/stabe-honmachi.webp',
    price: 'グループ 1回 3,500円／プライベート 1回 8,000円（税込）',
    trial: 'プライベート体験 7,000円（税込）',
    features: ['STOTT PILATES公認インストラクター', '1クラス3〜5名の少人数制', '四つ橋線本町徒歩3分', '男女とも利用可'],
    description: '靱公園の近くにあるマシンピラティス・ヨガのスタジオです。四つ橋線本町駅から徒歩3分です。STOTT PILATES公認のインストラクターによるマンツーマンと、1クラス3〜5名の少人数グループ（ヨガ・マット・チェア・シルクサスペンション）があります（公式サイト・2026年12月26日確認）。',
    access: '大阪メトロ四つ橋線「本町駅」徒歩3分',
    address: '大阪府大阪市西区靱本町1-15-20 大洋ビル 5F',
    popularPlan: {
      name: 'プライベート 4回チケット',
      description: 'マンツーマンのレッスン4回分です（有効期間2ヶ月）。',
      price: '30,000円（税込・1回あたり 7,500円）',
    },
    options: [
      'プライベートレッスン（1回 8,000円）',
      'シルクサスペンション（土曜・月2回不定期）',
      'ヨガ・マット・チェアの少人数グループ（1回 3,500円）',
    ],
    userProfile: {
      ageRange: '20代〜50代が中心',
      purpose: ['姿勢改善', 'ボディメイク', '体幹強化'],
    },
    basicInfo: {
      hours: '月〜日・祝 10:00〜20:00',
      closed: '不定休',
      facilities: ['リフォーマー', 'シルクサスペンション', 'マット', '更衣室', 'ロッカー'],
    },
  },
  {
    name: 'ヴィオラトリコロール 本町リフォーマースタジオ',
    image: '/images/studios/viola-honmachi.webp',
    price: '会員4回券 14,500円（2ヶ月有効）／非会員 1回 5,000円（税込）',
    trial: 'グループ体験 3,000円／プライベート体験 7,000円（税込）',
    features: ['老舗20年', 'リフォーマー専用', '3路線アクセス', 'インストラクター養成'],
    description: '2005年創業の大阪老舗ヨガ・ピラティススタジオによるリフォーマー専用スタジオです。御堂筋線本町駅・堺筋線堺筋本町駅・中央線の3路線アクセスです。インストラクター養成スクールも運営する本格派です。グループ・プライベートに対応しています。',
    access: '大阪メトロ御堂筋線「本町駅」徒歩5分 / 堺筋線・中央線「堺筋本町駅」17番出口 徒歩3分',
    address: '大阪府大阪市中央区安土町2-5-5 本町明大ビル 3F',
    popularPlan: {
      name: 'リフォーマーグループ 会員4回券',
      description: 'リフォーマー専用スタジオのグループレッスン4回分です（有効期間2ヶ月）。',
      price: '14,500円（税込）',
    },
    options: [
      '会員 1回券 4,000円／8回券 25,600円（4ヶ月）',
      'パーソナル 1回 10,400円／4回 38,000円',
      '入会金 7,700円・施設利用料 2,500円',
    ],
    userProfile: {
      ageRange: '20代〜50代が中心',
      purpose: ['姿勢改善', '体幹強化', 'ボディメイク', 'リフレッシュ'],
    },
    basicInfo: {
      hours: '公式サイトでご確認ください',
      closed: '不定休',
      facilities: ['リフォーマー', 'マット', '更衣室', 'ロッカー'],
    },
  },
  {
    name: 'SHIN pilates studio 堺筋本町店',
    image: '/images/studios/shin-pilates-honmachi.webp',
    price: 'プライベート 月2回 18,600円／月4回 35,000円（税込）',
    trial: 'プライベート体験 6,600円（税込）',
    features: ['ピラティス専門', '堺筋本町駅徒歩2分', 'マンツーマン', '男性も利用可'],
    description: '堺筋本町・谷町四丁目に2拠点を構えるピラティス専門スタジオです。マシンを使う1対1のプライベートレッスン（1時間）が中心で、グループレッスンは公式の料金ページで「中止中」と案内されています（2026年12月26日確認）。',
    access: '大阪メトロ「堺筋本町駅」3番・7番出口 徒歩2分',
    address: '大阪府大阪市中央区北久宝寺町1丁目7番7号 藤和シティーコープビル202室',
    popularPlan: {
      name: 'プライベート 月4回',
      description: 'マシンを使う1対1のレッスン（1時間）を月4回受けるプランです。',
      price: '月額 35,000円（税込・1回あたり 8,750円）',
    },
    options: [
      '1回 9,500円／5回チケット 45,000円（2ヶ月有効）',
      '月2回 18,600円／月3回 27,000円／月6回 51,000円',
      '入会金 11,000円・事務手数料 2,200円',
    ],
    userProfile: {
      ageRange: '20代〜40代が中心',
      purpose: ['ボディメイク', '姿勢改善', '体幹強化', 'ダイエット'],
    },
    basicInfo: {
      hours: '平日 8:00〜21:00 / 土日祝 8:00〜16:00',
      closed: '不定休',
      facilities: ['リフォーマー', 'マット', '更衣室', 'ロッカー'],
    },
  },  {
    name: 'studio COLERE 靱公園スタジオ',
    image: '/images/studios/studio-colere.webp',
    officialUrl: 'https://pilates-colere.com/',
    price: '月4回 27,200円（税込）',
    trial: '初回体験レッスン（45分）4,000円 ※オープン記念キャンペーンで無料予約可（実施状況は公式サイトでご確認ください）',
    features: ['女性専用', '完全個室・マンツーマン', 'タワーリフォーマー', '全店舗利用可'],
    description: '女性専用のパーソナルマシンピラティススタジオです。タワーリフォーマーを使った55分のマンツーマンレッスンで、一人ひとりの身体や目的に合わせて指導します（グループレッスンは実施していません）。大阪市内に5店舗を展開し、会員はどの店舗も利用できます。',
    access: '大阪メトロ中央線 阿波座駅①番出口から徒歩5分',
    address: '大阪府大阪市西区京町堀2丁目14-26 RE-007 203号室',
    popularPlan: {
      name: '月4回券',
      description: 'タワーリフォーマーを使ったパーソナルレッスンです（1回55分）。会員はどのスタジオでも利用可能です。',
      price: '27,200円（税込・有効期限1ヶ月）',
    },
    options: ['月2回券 14,000円（税込・有効期限1ヶ月）', '月8回券 50,400円（税込・有効期限1ヶ月）', '10回券 68,000円（税込・有効期限3ヶ月）'],
    userProfile: {
      ageRange: '公式サイトでご確認ください',
      genderRatio: '女性100%（女性専用）',
      purpose: ['姿勢改善', 'ボディメイク', '体幹強化'],
    },
    basicInfo: {
      hours: '8:00〜21:00',
      closed: 'お盆（8月14日〜16日）、年末年始',
      facilities: ['タワーリフォーマー', '完全個室・プライベート空間'],
    },
  },
  {
    name: 'studio COLERE 谷町四丁目スタジオ',
    image: '/images/studios/studio-colere.webp',
    officialUrl: 'https://pilates-colere.com/',
    price: '月4回 27,200円（税込）',
    trial: '初回体験レッスン（45分）4,000円 ※オープン記念キャンペーンで無料予約可（実施状況は公式サイトでご確認ください）',
    features: ['女性専用', '完全個室・マンツーマン', 'タワーリフォーマー', '全店舗利用可'],
    description: '女性専用のパーソナルマシンピラティススタジオです。タワーリフォーマーを使った55分のマンツーマンレッスンで、一人ひとりの身体や目的に合わせて指導します（グループレッスンは実施していません）。大阪市内に5店舗を展開し、会員はどの店舗も利用できます。',
    access: '大阪メトロ谷町線 谷町四丁目駅③番出口から徒歩3分30秒',
    address: '大阪府大阪市中央区内本町1丁目4-15 クリスタルブライト本町東 403号室',
    popularPlan: {
      name: '月4回券',
      description: 'タワーリフォーマーを使ったパーソナルレッスンです（1回55分）。会員はどのスタジオでも利用可能です。',
      price: '27,200円（税込・有効期限1ヶ月）',
    },
    options: ['月2回券 14,000円（税込・有効期限1ヶ月）', '月8回券 50,400円（税込・有効期限1ヶ月）', '10回券 68,000円（税込・有効期限3ヶ月）'],
    userProfile: {
      ageRange: '公式サイトでご確認ください',
      genderRatio: '女性100%（女性専用）',
      purpose: ['姿勢改善', 'ボディメイク', '体幹強化'],
    },
    basicInfo: {
      hours: '8:00〜21:00',
      closed: 'お盆（8月14日〜16日）、年末年始',
      facilities: ['タワーリフォーマー', '完全個室・プライベート空間'],
    },
  },

  {
    name: 'MIKOTO pilates studio',
    officialUrl: 'https://mikoto-pilates.com/',
    image: '/images/studios/mikoto-pilates-interior.webp',
    price: 'ライト（月4回）月額4,980円／スタンダード（通い放題）月額7,980円／プレミアム（通い放題＋パーソナル月2回）月額17,980円／プライベートパーソナルレッスン 1回7,980円（単発）（いずれも税込）',
    trial: '初回体験レッスン無料',
    features: ['肥後橋駅6番出口 徒歩1分', 'マットピラティス中心の少人数制グループ', 'ヨガ・ヒップアップ・バレエも選択可', '月額4,980円から', 'グループ＋プライベート（マンツーマン）'],
    description: '肥後橋駅6番出口から徒歩1分、淀屋橋駅から徒歩5分、江戸堀1丁目のアール肥後橋5階にあるピラティススタジオです。マットピラティス中心の少人数制グループレッスンで、ヨガ・ヒップアップ・バレエなども選べます。1クラスの定員は14名で、10名以下のクラスもあります。月額はライト（月4回）4,980円・スタンダード（通い放題）7,980円・プレミアム（通い放題＋パーソナル月2回）17,980円、入会金は19,800円で、初回体験レッスンは無料です。2026年10月からは、インストラクターがマンツーマンで指導するプライベートパーソナルレッスン（1回7,980円・単発）も受けられます。（スタジオからのご案内・公式サイト・税込・2026年10月21日確認。プライベートパーソナルレッスンは2026年10月21日のスタジオからのご案内）。',
    access: '肥後橋駅（Osaka Metro四つ橋線）6番出口 徒歩1分／淀屋橋駅 徒歩5分',
    address: '〒550-0002 大阪府大阪市西区江戸堀1-8-17 アール肥後橋5F',
    popularPlan: {
      name: 'スタンダード（通い放題）',
      description: 'マットピラティス中心のグループレッスンに、回数の上限なく通えるプランです。',
      price: '月額7,980円（税込）',
    },
    options: [
      '入会金 19,800円',
      'ライト（月4回）月額4,980円',
      'プレミアム（通い放題＋パーソナル月2回）月額17,980円',
      'プライベートパーソナルレッスン（マンツーマン）1回7,980円（単発・税込）',
      'パーソナル（マンツーマン・1回50分）の都度払い・月4回プラン',
    ],
    userProfile: {
      purpose: ['姿勢改善', '体の不調の改善', 'ヒップアップ', 'リフレッシュ'],
    },
    basicInfo: {
      hours: '9:00〜22:00',
      closed: '不定休',
      closedVerified: true, // 2026-10-20 スタジオからの問い合わせ本文（MediaXAI承認で掲載）
      facilities: ['更衣室', 'マット（スタジオで用意）'],
    },
  },
]

const faqs = [
  {
    question: 'ピラティス初心者でも大丈夫ですか？',
    answer: '問題ありません。本町エリアのスタジオはほとんどが初心者歓迎です。STABEやスタジオカラーズはマンツーマンで受けられるので、自分のペースで始められます。',
  },
  {
    question: 'マットピラティスとマシンピラティスの違いは？',
    answer: 'マットは自重エクササイズ、マシンはリフォーマー等の専用マシンを使用しています。マシンは負荷調整しやすく初心者におすすめです。本町はマシン対応スタジオが充実しています。',
  },
  {
    question: '本町エリアのピラティスの料金相場は？',
    answer: 'グループは、MIKOTO pilates studio のライト（マット中心・月4回）が4,980円、ヴィオラトリコロールのリフォーマー会員4回券が14,500円（2ヶ月有効）です。1回ごとならスタジオカラーズのマット2,200円、STABE 3,500円です。マンツーマンは MIKOTO 1回7,980円、STABE 8,000円、スタジオカラーズ 8,800円、SHIN pilates studio 9,500円です（税込・2026年12月26日に各公式で確認）。',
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
    answer: '動きやすい服装と飲み物があれば問題ありません。体験料金は MIKOTO pilates studio が無料、ヴィオラトリコロールのグループが3,000円、スタジオカラーズが5,500円です。',
  },
  {
    question: 'ピラティスとヨガの違いは何ですか？',
    answer: 'ピラティスは体幹強化・姿勢改善に特化しています。ヨガは柔軟性とリラックス重視です。STABEやヴィオラトリコロールは両方楽しめます。',
  },
  {
    question: '男性でも通えるスタジオはありますか？',
    answer: 'STABE は公式で「年齢、男女問わず」、SHIN pilates studio も男性の利用に対応しています。スタジオカラーズは、男性は現会員の紹介がある場合のみの受付です。studio COLERE は女性専用です。',
  },
  {
    question: '産前産後でも通えますか？',
    answer: 'SHIN pilates studio には産前産後コースを修了したインストラクターがいて、公式で産前の方にも対応すると案内しています。通えるかどうかは体の状態によって変わるため、主治医に確認したうえで、予約前にスタジオへご相談ください。',
  },
  {
    question: 'ピラティスはどのくらいで効果が出ますか？',
    answer: '2ヶ月を過ぎた頃から効果を実感される方が多くなっています。最低2ヶ月は継続することをおすすめします。',
  },
]

export default function HonmachiPage() {
  return (
    <>
      <FAQSchema faqs={faqs} />
      <Navigation />
      <BreadcrumbSchema items={[
        { name: 'ホーム', url: 'https://biyori-pilates.com/' },
        { name: '地域別', url: 'https://biyori-pilates.com/area/' },
        { name: '本町', url: 'https://biyori-pilates.com/area/honmachi/' },
      ]} />

      <main className="pt-20 bg-white">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-warm-50 to-warm-100 py-12 md:py-16">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="text-warm-400 text-xs mb-2">更新日 @2026年12月26日</p>
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-warm-900 mb-4">
              ピラティス本町おすすめ7選<br className="hidden md:block" />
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
              <span className="text-warm-600">本町</span>
            </nav>
          </div>
        </section>

        <section className="py-8 bg-white" id="quick-table"><div className="max-w-5xl mx-auto px-6 lg:px-8"><h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-4 text-center">本町のピラティス早見表（料金・体験・駅徒歩分）</h2><div className="bg-warm-50 border-l-4 border-warm-700 p-4 mb-5 text-sm text-warm-800 leading-relaxed"><p className="font-bold mb-1">料金の答え（税込・2026年12月26日に各公式ページで確認）</p><p>本町でグループに月4回通う場合、いちばん安いのは MIKOTO pilates studio のライト <strong>4,980円</strong>（マット中心・肥後橋駅 徒歩1分）で、初回体験は無料です。リフォーマーのグループに通うなら、ヴィオラトリコロールの会員4回券が14,500円（2ヶ月有効）です。</p><p className="mt-2">マンツーマンの1回料金は、MIKOTO 7,980円・STABE 8,000円・スタジオカラーズ 8,800円・SHIN pilates studio 9,500円・ヴィオラトリコロール 10,400円です。SHIN のグループレッスンは公式の料金ページで「中止中」となっています。</p></div><div className="overflow-x-auto"><table className="w-full text-sm border-collapse"><thead><tr className="bg-warm-800 text-white"><th className="px-4 py-3 text-left">スタジオ</th><th className="px-4 py-3 text-left">アクセス</th><th className="px-4 py-3 text-left">形式</th><th className="px-4 py-3 text-left">料金</th><th className="px-4 py-3 text-left">体験</th></tr></thead><tbody>
          <tr className="border-b border-warm-200"><td className="px-4 py-3 font-medium">MIKOTO pilates studio</td><td className="px-4 py-3">肥後橋駅 6番出口 徒歩1分</td><td className="px-4 py-3">マット中心のグループ・プライベート</td><td className="px-4 py-3">ライト（月4回）4,980円／通い放題 7,980円／パーソナル 1回 7,980円（入会金 19,800円）</td><td className="px-4 py-3">無料</td></tr>
          <tr className="border-b border-warm-200 bg-warm-50"><td className="px-4 py-3 font-medium">ヴィオラトリコロール 本町リフォーマースタジオ</td><td className="px-4 py-3">御堂筋線 本町駅 徒歩5分・堺筋本町駅 17番出口 徒歩3分</td><td className="px-4 py-3">リフォーマーのグループ・プライベート</td><td className="px-4 py-3">会員：1回券 4,000円／4回券 14,500円（2ヶ月）／8回券 25,600円（4ヶ月）。非会員 1回 5,000円。パーソナル 1回 10,400円（入会金 7,700円・施設利用料 2,500円）</td><td className="px-4 py-3">グループ 3,000円／プライベート 7,000円</td></tr>
          <tr className="border-b border-warm-200"><td className="px-4 py-3 font-medium">STABE 本町スタジオ</td><td className="px-4 py-3">四つ橋線 本町駅 徒歩3分</td><td className="px-4 py-3">プライベート・少人数グループ（3〜5名）</td><td className="px-4 py-3">プライベート 1回 8,000円／4回チケット 30,000円（2ヶ月）、グループ 1回 3,500円</td><td className="px-4 py-3">プライベート 7,000円</td></tr>
          <tr className="border-b border-warm-200 bg-warm-50"><td className="px-4 py-3 font-medium">スタジオカラーズ</td><td className="px-4 py-3">本町駅 3番出口 徒歩3分</td><td className="px-4 py-3">プライベート中心・マットのグループ（定員4名）</td><td className="px-4 py-3">プライベート60分 8,800円／デュエット 11,000円（2名分）／グループ 2,200円</td><td className="px-4 py-3">55分 5,500円</td></tr>
          <tr className="border-b border-warm-200"><td className="px-4 py-3 font-medium">SHIN pilates studio 堺筋本町店</td><td className="px-4 py-3">堺筋本町駅 3番・7番出口 徒歩2分</td><td className="px-4 py-3">プライベート（グループは中止中）</td><td className="px-4 py-3">1回 9,500円／月2回 18,600円／月4回 35,000円／月6回 51,000円（入会金 11,000円・事務手数料 2,200円）</td><td className="px-4 py-3">6,600円</td></tr>
        </tbody></table></div><p className="text-warm-500 leading-relaxed mt-3 text-xs">確認した公式ページ: <a href="https://mikoto-pilates.com/" target="_blank" rel="noopener" className="underline">MIKOTO pilates studio</a>／<a href="https://yoga-viola.com/wp/reformer-studio/reformer_price/" target="_blank" rel="noopener" className="underline">ヴィオラトリコロール</a>／<a href="https://stabe.jp/lesson/" target="_blank" rel="noopener" className="underline">STABE</a>／<a href="https://www.studio-colors.com/price/" target="_blank" rel="noopener" className="underline">スタジオカラーズ</a>／<a href="https://shin-pilates.com/plan/" target="_blank" rel="noopener" className="underline">SHIN pilates studio</a>。studio COLERE の2店は公式サイトを今回確認できなかったため表に入れていません（下のカードは以前に確認した値です）。</p></div></section>

        <TableOfContents areaName="本町" studioNames={[...studios].sort((a,b)=>(((b as any).officialUrl||'').includes('felmat')?1:0)-(((a as any).officialUrl||'').includes('felmat')?1:0)).map((s) => s.name)} />

        {/* Introduction */}
        <section className="py-12 bg-white">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="text-warm-600 leading-relaxed mb-8">
              本ページでは、本町・堺筋本町エリアでおすすめのピラティススタジオ7選をまとめました。
            </p>
            <div className="bg-warm-50 border-l-4 border-warm-400 p-6 mb-8">
              <h2 className="text-lg font-bold text-warm-900 mb-4">このような方におすすめです</h2>
              <ul className="space-y-2 text-warm-700">
                <li className="flex items-start">
                  <span className="text-warm-400 mr-2">✓</span>
                  <span>本町・堺筋本町でピラティススタジオを探している</span>
                </li>
                <li className="flex items-start">
                  <span className="text-warm-400 mr-2">✓</span>
                  <span>マシンピラティスを体験してみたい</span>
                </li>
                <li className="flex items-start">
                  <span className="text-warm-400 mr-2">✓</span>
                  <span>体験レッスンがお手頃なスタジオを知りたい</span>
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

        <PriceComparisonTable studios={studios} areaName="本町" />

        {/* Studios List */}
        <section className="py-16 bg-warm-50" id="studios">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">
              本町のおすすめピラティススタジオ7選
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
              本町のピラティス料金相場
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
                    <td className="px-4 py-3">月4回 4,980円（MIKOTO・マット中心）〜4回券 14,500円（ヴィオラ・リフォーマー）／1回 2,200円〜5,000円</td>
                  </tr>
                  <tr className="border-b border-warm-200 bg-warm-50">
                    <td className="px-4 py-3 font-medium">パーソナルレッスン</td>
                    <td className="px-4 py-3">1回 6,800円（COLERE 月4回券）〜10,400円（ヴィオラ）</td>
                  </tr>
                  <tr className="border-b border-warm-200">
                    <td className="px-4 py-3 font-medium">体験レッスン</td>
                    <td className="px-4 py-3">無料（MIKOTO）〜7,000円（STABE・ヴィオラのプライベート）</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="text-warm-600 mt-4 text-sm leading-relaxed">
              本町はビジネス街としての性格が強く、仕事帰りの利用を想定した夜間プランや回数券プランが充実しています。賃料が高めのエリアのため料金は全体的にやや高い傾向ですが、法人契約や福利厚生割引に対応しているスタジオもあるのでご確認ください。近隣の心斎橋エリアと比較検討する方も多いので、両エリアの体験レッスンを受けてみるのも賢い選び方です。
            </p>
          </div>
        </section>

        {/* Cautions Section */}
        <section className="py-16 bg-warm-50" id="cautions">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">
              本町でスタジオを選ぶ際の注意点
            </h2>
            <div className="space-y-6">
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">大阪メトロ御堂筋線「本町駅」からのアクセスを事前確認</h3>
                <p className="text-warm-600 leading-relaxed">
                  本町エリアのスタジオは本町駅周辺に集中していますが、出口や改札によって徒歩時間が変わります。初回訪問時は余裕を持って10分前に到着できるよう、事前にルートをご確認ください。本町駅は複数路線が乗り入れるため、利用路線によって最適な出口が異なります。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">ビジネス街特有の予約傾向を把握</h3>
                <p className="text-warm-600 leading-relaxed">
                  本町はオフィス街のため、平日ランチタイム（12時〜13時）と夕方以降（18時〜21時）に予約が集中する傾向があります。逆に土日は比較的空いているスタジオが多いので、平日に通いづらい方は週末を狙うのも手です。また、祝日は営業時間が変更になることがあるので事前にご確認ください。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">入会キャンペーンの条件と最低契約期間を確認</h3>
                <p className="text-warm-600 leading-relaxed">
                  本町エリアの多くのスタジオでは、初月無料や入会金無料などの魅力的なキャンペーンを実施しています。ただし、3〜6ヶ月の最低契約期間が条件になっていることが大半です。途中解約すると違約金が発生するケースもあるため、契約前に期間と条件を必ずご確認ください。月の途中入会は日割り計算になるかもご確認ください。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">近隣エリアのスタジオもあわせて比較する</h3>
                <p className="text-warm-600 leading-relaxed">
                  本町エリアだけでなく、近隣の<Link href="/area/shinsaibashi/" className="text-warm-700 underline hover:text-warm-900">心斎橋</Link>、<Link href="/area/namba/" className="text-warm-700 underline hover:text-warm-900">なんば</Link>、<Link href="/area/umeda/" className="text-warm-700 underline hover:text-warm-900">梅田</Link>エリアにもピラティススタジオがあります。通勤経路や生活圏に合わせて複数エリアのスタジオを比較すると、より自分に合ったスタジオが見つかる可能性が高まります。エリアをまたいで通い放題が使えるチェーン店もご検討ください。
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
                  <strong>本町エリアの豆知識：</strong>本町はビジネスパーソンの利用が多いエリアです。スーツやオフィスカジュアルで来てそのまま着替えたい方は、ロッカールームの広さやシャワーの有無を重視してスタジオをお選びください。ウェアレンタルがあれば、大きな荷物を持ち歩く必要がありません。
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
                  グループの費用を抑えて通えるスタジオです。
                </p>
                <ul className="space-y-2 text-sm">
                  <li className="text-warm-700">• MIKOTO pilates studio（ライト 月4回 4,980円）</li>
                  <li className="text-warm-700">• ヴィオラトリコロール（リフォーマー 会員4回券 14,500円）</li>
                </ul>
              </div>
              <div className="border border-warm-200 rounded-lg p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-warm-900 mb-4">パーソナル重視</h3>
                <p className="text-warm-600 text-sm mb-4">
                  マンツーマン指導で効率よく取り組めます。
                </p>
                <ul className="space-y-2 text-sm">
                  <li className="text-warm-700">• スタジオカラーズ（1回 8,800円〜）</li>
                  <li className="text-warm-700">• MIKOTO pilates studio（プライベートパーソナル 1回7,980円）</li>
                </ul>
              </div>
              <div className="border border-warm-200 rounded-lg p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-warm-900 mb-4">専門性重視</h3>
                <p className="text-warm-600 text-sm mb-4">
                  資格やメソッドで選びたい方向けです。
                </p>
                <ul className="space-y-2 text-sm">
                  <li className="text-warm-700">• STABE（STOTT PILATES公認インストラクター）</li>
                  <li className="text-warm-700">• スタジオカラーズ（多彩なメソッド）</li>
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
                  グループレッスンが中心です。
                </p>
                <ul className="text-sm text-warm-700 space-y-1">
                  <li>• MIKOTO pilates studio（4,980円/ライト 月4回）</li>
                  <li>• ヴィオラトリコロール（14,500円/会員4回券）</li>
                </ul>
              </div>
              <div className="border-2 border-warm-500 rounded-lg p-6 text-center bg-warm-50">
                <div className="inline-block bg-warm-800 text-white text-xs px-3 py-1 rounded-full mb-2">人気</div>
                <h3 className="text-lg font-bold text-warm-900 mb-2">1回 2,200円〜</h3>
                <p className="text-3xl font-bold text-warm-800 mb-4">都度払い</p>
                <p className="text-sm text-warm-600 mb-4">
                  少人数制グループです。
                </p>
                <ul className="text-sm text-warm-700 space-y-1">
                  <li>• スタジオカラーズ（マット 2,200円/回）</li>
                  <li>• STABE（3,500円/回）</li>
                </ul>
              </div>
              <div className="border-2 border-warm-300 rounded-lg p-6 text-center">
                <h3 className="text-lg font-bold text-warm-900 mb-2">予算 8,000円〜/回</h3>
                <p className="text-3xl font-bold text-warm-800 mb-4">パーソナル</p>
                <p className="text-sm text-warm-600 mb-4">
                  完全オーダーメイドです。
                </p>
                <ul className="text-sm text-warm-700 space-y-1">
                  <li>• STABE（8,000円/回）</li>
                  <li>• スタジオカラーズ（8,800円/回）</li>
                  <li>• SHIN pilates studio（9,500円/回）</li>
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
                  ダイエット、姿勢改善、体幹強化、リハビリなど目的によって最適なスタジオは変わります。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <div className="flex items-center mb-4">
                  <span className="bg-warm-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">2</span>
                  <h3 className="text-xl font-bold text-warm-900">予算を決める</h3>
                </div>
                <p className="text-warm-600 leading-relaxed">
                  本町エリアのグループは、マット中心なら月4回4,980円（MIKOTO）、リフォーマーなら会員4回券14,500円（ヴィオラトリコロール）が目安です。都度払い2,200円〜のスタジオもあります。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <div className="flex items-center mb-4">
                  <span className="bg-warm-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">3</span>
                  <h3 className="text-xl font-bold text-warm-900">体験レッスンに行く</h3>
                </div>
                <p className="text-warm-600 leading-relaxed">
                  MIKOTO pilates studio は無料、ヴィオラトリコロールのグループは3,000円で体験できます。体験レッスンで実際の雰囲気をご確認ください。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <div className="flex items-center mb-4">
                  <span className="bg-warm-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">4</span>
                  <h3 className="text-xl font-bold text-warm-900">通いやすさを確認する</h3>
                </div>
                <p className="text-warm-600 leading-relaxed">
                  本町エリアは御堂筋線・四つ橋線・堺筋線・中央線と4路線が利用可能です。スタジオカラーズは本町駅徒歩3分、STABEも徒歩3分とアクセス抜群です。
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
              本ページでは、本町・堺筋本町エリアのおすすめピラティススタジオについてご紹介しました。
            </p>
            <p className="text-warm-600 leading-relaxed mb-6">
              本ページでは、本町エリアにあるピラティススタジオから選んだスタジオを掲載しています。スタジオ選びの際の候補としてご活用ください。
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
              体験料金は無料〜7,000円です（スタジオと形式で異なります）。<br />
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
      <ConsultantSection areaKey="honmachi" areaName="本町" />

            {/* boost-p1-kitahama-202607 */}
            <div className="my-8 bg-white border border-warm-200 p-5">
              <p className="text-xs text-warm-400 uppercase tracking-[0.15em] mb-2">近隣エリア</p>
              <p className="text-sm text-warm-700 font-light leading-relaxed">
                近隣の<Link href="/area/kitahama/" className="text-warm-800 underline decoration-warm-300 hover:text-warm-900">北浜・淀屋橋エリアのピラティススタジオ比較</Link>もあわせて検討できます。無料体験・料金・アクセスをまとめて確認できます。
              </p>
            </div>
      <RelatedAreas currentSlug="honmachi" />
      <SiteFooter />
      <Script src="https://unpkg.com/lucide@latest" strategy="lazyOnload" />
    </>
  )
}

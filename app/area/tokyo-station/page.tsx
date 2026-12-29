import Link from 'next/link'
import { Navigation } from '@/components/Navigation'
import { AreaModifierSections } from '@/components/AreaModifierSections'
import { SiteFooter } from '@/components/SiteFooter'
import { StudioCard } from '@/components/StudioCard'
import { RelatedAreas } from '@/components/RelatedAreas'
import { TableOfContents } from '@/components/TableOfContents'
import Script from 'next/script'
import { PriceComparisonTable } from '@/components/PriceComparisonTable'
import { AreaMarketComparison } from '@/components/AreaMarketComparison'
import { AreaConclusion } from '@/components/AreaConclusion'
import { FAQSchema } from '@/components/FAQSchema'
import { BreadcrumbSchema } from '@/components/BreadcrumbSchema'
import ConsultantSection from '@/components/ConsultantSection'



export const metadata = {
  alternates: { canonical: 'https://biyori-pilates.com/area/tokyo-station/' },
  title: '東京駅のピラティスおすすめ12選｜東京駅直結・八重洲から徒歩分順に体験料金を比較',
  description: '東京駅 ピラティスを探す方向けに、八重洲地下街の駅直結店・八重洲口徒歩3〜5分の店から銀座まで、東京駅からの徒歩分・乗り換え順に比較。体験料金・営業時間・定休日は各公式ページで確認した早見表つき（2026年10月26日確認）。',
  keywords: 'ピラティス,東京駅,八重洲,丸の内,大手町,日本橋,スタジオ,おすすめ,マシンピラティス,体験レッスン,料金,比較',
}

const studios = [
  {
    name: 'the SILK 東京八重洲店',
    officialUrl: 'https://t.felmat.net/fmcl?ak=X10489B.1.E162842X.U1357808',
    image: '/images/studios/the-silk.webp',
    price: 'Standard4 15,280円〜（別途施設利用料 月700円・税込）',
    trial: '体験レッスン 0円（キャンペーン中）',
    features: ['女性専用', 'マシンピラティス専門', '東京駅徒歩3分', '音楽×マシン'],
    description: '女性専用マシンピラティス専門スタジオです。公式の店舗情報では東京駅から徒歩3分（八重洲北口から徒歩5分）、日本橋駅から徒歩2分、大手町駅から徒歩5分とされています。PMA加盟団体監修のレッスンで、音楽に合わせながら楽しくボディメイクを目指せます。初心者が8割で安心して始められます。',
    access: 'JR「東京駅」徒歩3分（八重洲北口から徒歩5分） / 東京メトロ「日本橋駅」徒歩2分 / 東京メトロ「大手町駅」徒歩5分（公式・2026年10月25日確認）',
    address: '東京都中央区八重洲1-5-9 八重洲加藤ビルディング5階',
    popularPlan: {
      name: 'Standard4（月4回）',
      description: '女性専用マシンピラティスの基本プランです。',
      price: '月4回 15,280円（税込）〜',
    },
    options: [
      'Standard4（月4回 15,280円〜）',
      'Full（通い放題）',
      'Full Day（デイタイム通い放題）',
      'Light3（月3回 13,280円）',
    ],
    userProfile: {
      ageRange: '20代〜40代が中心',
      genderRatio: '女性100%（女性専用）',
      purpose: ['ボディメイク', '姿勢改善', 'ダイエット', '仕事帰りのリフレッシュ'],
    },
    basicInfo: {
      hours: '7:30〜21:00',
      closed: '年末年始（12/29〜1/3）',
      facilities: ['シャワー', 'ロッカー', 'パウダールーム', 'Wi-Fi', '女性専用'],
    },
  },
  {
    name: 'zen place pilates 八重洲スタジオ',
    officialUrl: 'https://t.felmat.net/fmcl?ak=T98993.1.K142573W.U1357808',
    image: '/images/studios/zen-place-pilates.webp',
    price: 'マットグループ 月4回 10,450円〜',
    trial: 'マットグループ初回体験 500円（2027年1月の体験キャンペーン・通常最大3,300円）／2026-12-29公式確認',
    features: ['マット&マシン', '東京駅徒歩5分', '男性利用可', 'AI背骨解析'],
    description: '全国135店舗以上展開の大手ピラティススタジオです。東京駅八重洲北口から徒歩5分、日本橋駅A7出口から徒歩3分、大手町駅B10出口から徒歩7分です。マットグループ、マシングループ、プライベートに対応しています。世界初のAI「背骨ムーブメント解析」導入です。',
    access: '日本橋駅A7出口 徒歩3分 / 東京駅八重洲北口 徒歩5分 / 大手町駅B10出口 徒歩7分',
    address: '東京都中央区日本橋2-3-21 八重洲セントラルビル6F',
    popularPlan: {
      name: 'リフォーマーグループ（月4回）',
      description: 'マシンを使ったグループレッスンです。',
      price: '月4回 15,400円（税込）〜',
    },
    options: [
      'マットグループ（月4回 10,450円〜）',
      'リフォーマーグループ（月4回 15,400円〜）',
      'フリープラン（月16,940円〜）',
      'プライベート（1回 9,900円〜）',
    ],
    userProfile: {
      ageRange: '20代〜50代が中心',
      purpose: ['姿勢改善', '体幹強化', '仕事帰りのリフレッシュ', '健康維持'],
    },
    basicInfo: {
      hours: '平日 7:30〜22:00 / 土日祝 8:00〜19:30',
      closed: '月末不定休',
      facilities: ['シャワー', 'ロッカー', 'パウダールーム', 'Wi-Fi'],
    },
  },
  {
    name: 'ルルト 銀座店', officialUrl: 'https://t.felmat.net/fmcl?ak=L12015F.1.E165311J.U1357808',
    image: '/images/studios/luluto.webp',
    price: 'パーソナル 月4回 38,400円（1回あたり9,600円）',
    trial: '公式の店舗一覧で体験受付停止中と表示（公式サイトでご確認ください）',
    features: ['完全パーソナル', '理学療法士監修', '銀座一丁目駅徒歩1分', '医学的アプローチ'],
    description: '理学療法士が考案した完全個別指導のマシンピラティススタジオです。銀座一丁目駅から徒歩1分、東京駅から有楽町線で1駅です。医学的知識に基づいたマンツーマンレッスンで、腰痛・肩こり・姿勢改善に定評があります。全国95店舗展開です。',
    access: '有楽町線「銀座一丁目駅」徒歩1分 / 丸ノ内線「銀座駅」徒歩4分',
    address: '東京都中央区銀座2-11-9 三和産工ビル6F',
  },
  {
    name: 'ピラティスK 銀座店',
    officialUrl: 'https://t.afi-b.com/visit.php?a=O11543l-G384824n&p=E9887623',
    image: '/images/studios/pilates-k.webp',
    price: 'マンスリー4メンバー 13,420円（別途施設維持費 月825円、2027年2月度の会費から月1,210円・税込）',
    trial: '体験レッスン 0円（公式・2026年10月25日確認）',
    features: ['女性専用', 'マシンピラティス専門', '銀座一丁目駅徒歩1分', 'ボディメイク特化'],
    description: '女性専用マシンピラティス専門スタジオです。銀座一丁目駅6番出口から徒歩1分、有楽町駅から徒歩6分です。東京駅から有楽町線で1駅です。お腹・お尻・二の腕・脚・背中の部位特化プログラムが充実しています。音楽に合わせたカジュアルなレッスンスタイルです。',
    access: '有楽町線「銀座一丁目駅」6番出口 徒歩1分 / 銀座線「銀座駅」A13出口 徒歩4分 / JR「有楽町駅」京橋口 徒歩6分',
    address: '東京都中央区銀座1-6-10 上一ビルディング7F',
    popularPlan: {
      name: 'マンスリー4メンバー',
      description: '月4回のマシンピラティスグループレッスンです。',
      price: '月4回 13,420円（税込）',
    },
    options: [
      'マンスリー4メンバー（月4回 13,420円）',
      'マンスリー8メンバー（月8回 16,170円）',
      '追加受講（1回 2,200円）',
    ],
    userProfile: {
      ageRange: '20代〜30代が中心',
      genderRatio: '女性100%（女性専用）',
      purpose: ['ボディメイク', 'ダイエット', '部分痩せ', '美姿勢'],
    },
    basicInfo: {
      hours: '平日 9:30〜16:00・17:30〜22:00 / 土日祝 9:30〜20:00',
      closed: '第1月曜日（公式のレッスンスケジュールで要確認）',
      facilities: ['ロッカー', 'パウダールーム', '女性専用'],
    },
  },
  {
    name: 'BDC PILATES 銀座スタジオ',
    officialUrl: 'https://af.moshimo.com/af/c/click?a_id=5719218&p_id=3095&pc_id=7153&pl_id=40590',
    image: '/images/studios/bdc-pilates.webp',
    price: 'グループ月4回 16,280円（税込）',
    trial: 'グループ体験 1,100円（税込・12/28までのキャンペーン・限定15名／通常4,070円・体験当日の入会で体験料キャッシュバック・公式・2026年12月1日確認）',
    features: ['プロダンサー養成校プロデュース', '少人数制（最大8名）', '銀座駅C8出口徒歩30秒', '本格メソッド'],
    description: '40年以上の実績を持つプロダンサー養成校「ブロードウェイダンスセンター（BDC）」プロデュースのマシンピラティス専門スタジオです。銀座駅C8出口から徒歩30秒です。最大8名の少人数制グループレッスンで丁寧な指導です。',
    access: '銀座駅C8出口から徒歩30秒（公式表記）',
    address: '東京都中央区銀座4-2-1 銀座教会堂ビル7F',
    popularPlan: {
      name: 'グループレッスン（月4回）',
      description: '最大8名の少人数制マシンピラティスです。',
      price: '月4回 16,280円（税込）',
    },
    options: [
      'グループ 月6回 23,100円／月8回 29,260円・追加レッスン 4,070円（税込）',
      'プライベート 月1回 11,000円／月2回 20,900円（税込）',
      '入会金 11,000円・事務手数料 2,200円・施設維持費 月770円（税込）',
    ],
    userProfile: {
      ageRange: '20代〜50代が中心',
      purpose: ['姿勢改善', 'ボディメイク', '身体の使い方改善', 'パフォーマンス向上'],
    },
    basicInfo: {
      hours: '店舗ページに記載なし（電話受付 平日10:00〜20:00・土日10:00〜17:00）',
      closed: '店舗ページに記載なし',
      facilities: ['ロッカー', 'レンタルウェア', 'Wi-Fi'],
    },
  },
  {
    name: 'the SILK 銀座店',
    officialUrl: 'https://t.felmat.net/fmcl?ak=X10489B.1.E162842X.U1357808',
    image: '/images/studios/the-silk.webp',
    price: 'Standard4 15,280円〜（別途施設利用料 月700円・税込）',
    trial: '体験レッスン 0円（キャンペーン中）',
    features: ['女性専用', 'マシンピラティス専門', '銀座駅徒歩2分', 'パウダールーム充実'],
    description: '女性専用マシンピラティス専門スタジオです。銀座駅A3出口から徒歩2分、東銀座駅A1出口から徒歩3分です。東京駅から銀座線で1駅の好立地です。パウダールームにライト付きミラーやドライヤー完備で、レッスン後そのままお出かけ可能です。',
    access: '銀座線「銀座駅」A3出口 徒歩2分 / 日比谷線「東銀座駅」A1出口 徒歩3分',
    address: '東京都中央区銀座5-9-12 ダイヤモンドビル3F',
  },
  {
    name: 'zen place pilates 銀座二丁目スタジオ',
    officialUrl: 'https://t.felmat.net/fmcl?ak=T98993.1.K142573W.U1357808',
    image: '/images/studios/zen-place-pilates.webp',
    price: 'マットグループ 月4回 10,450円〜',
    trial: 'マットグループ初回体験 500円（2027年1月の体験キャンペーン・通常最大3,300円）／2026-12-29公式確認',
    features: ['マット&マシン', '銀座一丁目駅徒歩1分', '男女共用', '早朝レッスンあり'],
    description: '全国135店舗以上のzen placeの銀座スタジオです。銀座一丁目駅10番出口から徒歩1分、東銀座駅A7出口から徒歩2分です。八重洲スタジオと他店利用可能で、通勤ルートに合わせて使い分けができます。早朝レッスンも開講しています。',
    access: '有楽町線「銀座一丁目駅」10番出口 徒歩1分 / 都営浅草線「東銀座駅」A7出口 徒歩2分 / 「銀座駅」A13出口 徒歩4分',
    address: '東京都中央区銀座2丁目11-15 SF銀座ビル 2階',
  },
  {
    name: 'ピラティスガーデン銀座',
    image: '/images/studios/pilates-garden-ginza.webp',
    price: '月4回 10,200円〜',
    trial: '体験レッスン お問い合わせ',
    features: ['女性専用', 'マット&マシン', '東銀座駅徒歩2分', '割安'],
    description: '女性専用のマット・マシンピラティス専門スタジオです。東銀座駅3番出口から徒歩2分、銀座駅A12出口から徒歩5分です。月4回10,200円からの良心的な料金設定で、フリー会員なら月15,300円で通い放題です。平日22時まで営業しています。',
    access: '日比谷線「東銀座駅」3番出口 徒歩2分 / 銀座線「銀座駅」A12出口 徒歩5分',
    address: '東京都中央区銀座3-14-13 第一厚生館ビル2F',
  },
  {
    name: 'バース ピラティス スタジオ 銀座',
    image: '/images/studios/birth-pilates-ginza-station.webp',
    price: 'パーソナル 1回 8,800円〜',
    trial: '初回体験レッスン 4,500円',
    features: ['完全個室パーソナル', '身体の不調対応', '銀座駅徒歩6分', 'オーダーメイド'],
    description: '個室空間でマシンピラティスによるパーソナルレッスンを提供しています。銀座駅から徒歩6分です。ボディメイクだけでなく、腰痛・肩こり・膝や股関節の痛みなど身体の不調にも対応しています。一人ひとりの状態に合わせたオーダーメイドプログラムです。',
    access: '銀座線「銀座駅」徒歩6分 / 丸ノ内線「銀座駅」徒歩6分',
    address: '東京都中央区銀座（銀座駅徒歩6分）',
  },
  {
    name: 'Pilates Studio excel 日本橋店',
    image: '/images/studios/pilates-excel-nihonbashi.webp',
    price: 'マンスリー4 月4回 13,970円（別途施設運営費 月440円・税込）',
    trial: '体験レッスン 0円（約2時間・手ぶらOK）',
    features: ['女性専用', 'マシンピラティス', '馬喰町駅徒歩1分', '月曜定休'],
    description: '女性専用のマシンピラティススタジオです。店舗は日本橋の東側（馬喰町エリア）にあり、JR総武線「馬喰町駅」・都営新宿線「馬喰横山駅」から徒歩1分です。東京駅からはJR総武快速線で新日本橋の次の馬喰町まで2駅です。営業は火〜金 9:30〜22:30・土日祝 8:30〜18:30、月曜定休です（公式店舗ページ・2026年10月25日確認）。',
    access: 'JR総武線「馬喰町駅」徒歩1分 / 都営新宿線「馬喰横山駅」徒歩1分 / 都営浅草線「東日本橋駅」徒歩4分 / 日比谷線「小伝馬町駅」徒歩5分',
    address: '東京都中央区（馬喰町駅 徒歩1分）',
  },
  {
    name: 'the SILK 銀座一丁目店',
    officialUrl: 'https://t.felmat.net/fmcl?ak=X10489B.1.E162842X.U1357808',
    image: '/images/studios/the-silk.webp',
    price: 'Standard4 15,280円〜（別途施設利用料 月700円・税込）',
    trial: '体験レッスン 0円（キャンペーン中）',
    features: ['女性専用', 'マシンピラティス専門', '銀座一丁目駅徒歩1分', '手ぶらで体験可能'],
    description: '女性専用マシンピラティス専門スタジオです。公式の店舗情報では銀座一丁目駅から徒歩1分、京橋駅から徒歩4分、有楽町駅から徒歩5分とされています。八重洲店・銀座店との相互利用が可能で、予約の取りやすさも魅力です。手ぶらで無料体験レッスンが受けられるキャンペーン実施中です。',
    access: '有楽町線「銀座一丁目駅」徒歩1分 / 銀座線「京橋駅」徒歩4分 / JR「有楽町駅」徒歩5分',
    address: '東京都中央区銀座1丁目5-8 Ginza Willow Avenue BLDG. 4階',
  },
  {
    name: 'Bloom Pilates 銀座スタジオ',
    image: '/images/studios/bloom-pilates.webp',
    price: 'パーソナル 1回 9,900円〜',
    trial: '体験レッスン お問い合わせ',
    features: ['マシンピラティス', 'パーソナル対応', '銀座エリア', '丁寧なカウンセリング'],
    description: '銀座エリアのマシンピラティススタジオです。東京駅から銀座線で数分の好立地です。丁寧なカウンセリングで一人ひとりの目標に合わせたプログラムを提案しています。マシンピラティスで効率的にボディメイクを目指せます。',
    access: '銀座線「銀座駅」徒歩5分 / 東京駅から銀座線で約5分',
    address: '東京都中央区銀座（銀座駅徒歩5分）',
  },
]

const faqs = [
  {
    question: 'ピラティス初心者でも大丈夫ですか？',
    answer: '問題ありません。東京駅周辺のスタジオは初心者歓迎のところがほとんどです。the SILKは初心者が8割以上、ピラティスKもビギナー向けプログラムが充実しています。',
  },
  {
    question: 'マットピラティスとマシンピラティスの違いは？',
    answer: 'マットは自重を使ったエクササイズ、マシンはリフォーマーなどの専用マシンを使ったトレーニングです。マシンはバネの負荷を調整でき、初心者でも正しいフォームで効果的に鍛えられます。',
  },
  {
    question: '東京駅エリアの料金相場は？',
    answer: 'グループレッスン月4回で、公式サイトで料金を確認できた店舗は10,450円〜16,280円です（税込・2026年10月25日確認）。パーソナルは1回8,800円〜10,000円です。体験は0円〜4,500円です。銀座エリアはやや高めですが、キャンペーンを利用するとお得に始められます。',
  },
  {
    question: 'どのくらいの頻度で通えばいいですか？',
    answer: '初心者は週1〜2回からスタートがおすすめです。慣れてきたら週2〜3回に増やすと効果を実感しやすくなります。',
  },
  {
    question: 'ピラティスで痩せますか？',
    answer: 'はい、インナーマッスルが鍛えられ基礎代謝が上がることで太りにくい体質になります。最低2〜3ヶ月は継続することが大切です。',
  },
  {
    question: '体験レッスンは何を持っていけばいいですか？',
    answer: '動きやすい服装と飲み物があれば問題ありません。the SILKなど手ぶら体験キャンペーンを実施しているスタジオもあります。',
  },
  {
    question: 'ピラティスとヨガの違いは？',
    answer: 'ピラティスは体幹強化・姿勢改善が中心、ヨガは柔軟性とリラクゼーションが中心です。筋力アップや姿勢改善を重視するならピラティスがおすすめです。',
  },
  {
    question: '肩こりや腰痛は改善しますか？',
    answer: 'はい、ピラティスは姿勢改善を通じて肩こりや腰痛の根本原因にアプローチします。ルルトのように理学療法士監修のスタジオなら、より専門的なケアが受けられます。',
  },
  {
    question: 'どのくらいで効果が出ますか？',
    answer: '個人差はありますが、2ヶ月を過ぎた頃から姿勢改善やボディラインの変化を実感される方が多くなっています。週2回以上通うとより早く効果を感じられます。',
  },
  {
    question: 'パーソナルとグループ、どちらがおすすめ？',
    answer: 'パーソナルは自分だけのプログラムで効果が出やすく、グループは安く楽しく続けられます。初心者はまずグループ体験から始めて、もっと効果を高めたい方はパーソナルに移行するのがおすすめです。',
  },
]

export default function TokyoStationPage() {
  return (
    <>
      <FAQSchema faqs={faqs} />
      <Navigation />
      <BreadcrumbSchema items={[
        { name: 'ホーム', url: 'https://biyori-pilates.com/' },
        { name: '地域別', url: 'https://biyori-pilates.com/area/' },
        { name: '東京駅', url: 'https://biyori-pilates.com/area/tokyo-station/' },
      ]} />

      <main className="pt-20 bg-white">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-warm-50 to-warm-100 py-12 md:py-16">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="text-warm-400 text-xs mb-2">更新日 @2026年12月01日</p>
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-warm-900 mb-4">
              東京駅のピラティスおすすめ12選<br className="hidden md:block" />
              駅からの徒歩分・体験料金・営業時間を比較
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
              <span className="text-warm-600">東京駅</span>
            </nav>
          </div>
        </section>
        <AreaConclusion studios={studios} areaName="東京駅" />


        <TableOfContents areaName="東京駅" studioNames={[...studios].sort((a,b)=>(((b as any).officialUrl||'').includes('felmat')?1:0)-(((a as any).officialUrl||'').includes('felmat')?1:0)).map((s) => s.name)} />

        {/* Introduction */}
        <section className="py-12 bg-white">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="text-warm-600 leading-relaxed mb-8">
              本ページでは、東京駅・八重洲・丸の内・大手町・日本橋・銀座エリアから通えるおすすめのピラティススタジオ12選をまとめました。千代田区・中央区のビジネス街に位置するスタジオを中心に、料金・特徴・アクセスを比較しています。
            </p>
            <div className="bg-warm-50 border-l-4 border-warm-400 p-6 mb-8">
              <h2 className="text-lg font-bold text-warm-900 mb-4">このような方におすすめです</h2>
              <ul className="space-y-2 text-warm-700">
                <li className="flex items-start">
                  <span className="text-warm-400 mr-2">✓</span>
                  <span>東京駅・丸の内・八重洲・大手町周辺でピラティススタジオを探している</span>
                </li>
                <li className="flex items-start">
                  <span className="text-warm-400 mr-2">✓</span>
                  <span>仕事帰りに通えるビジネス街近くのスタジオがいい</span>
                </li>
                <li className="flex items-start">
                  <span className="text-warm-400 mr-2">✓</span>
                  <span>マシンピラティスを体験してみたい</span>
                </li>
                <li className="flex items-start">
                  <span className="text-warm-400 mr-2">✓</span>
                  <span>料金プランを比較して自分に合うスタジオを見つけたい</span>
                </li>
              </ul>
            </div>
            <p className="text-warm-600 leading-relaxed">
              以下では、各スタジオの料金・体験レッスン・特徴をご紹介します。
            </p>
          </div>
        </section>

        <section className="py-12 bg-white" id="by-station"><div className="max-w-4xl mx-auto px-6 lg:px-8"><h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-4 text-center">東京駅からの徒歩分・乗り換えで比べる早見表</h2><p className="text-warm-600 leading-relaxed mb-6 text-sm">東京駅から近い順に並べました。東京駅から歩いて行けるのは、八重洲地下街にある駅直結の Hain pilates 東京駅店（徒歩2分）と、八重洲側の2店（徒歩3〜5分）です。銀座の各店は丸ノ内線またはJRで1駅です。徒歩分・体験料金・営業時間・定休日は各スタジオの公式ページの表記です（2026年10月25日確認・Hain pilates は10月26日確認・税込）。公式ページに記載がない項目は「記載なし」としています。</p><div className="overflow-x-auto"><table className="w-full text-sm border-collapse"><thead><tr className="bg-warm-800 text-white"><th className="px-4 py-3 text-left">スタジオ（住所）</th><th className="px-4 py-3 text-left">東京駅から</th><th className="px-4 py-3 text-left">ほかの最寄駅</th><th className="px-4 py-3 text-left">形式</th><th className="px-4 py-3 text-left">体験</th><th className="px-4 py-3 text-left">営業時間・定休日</th></tr></thead><tbody>
          <tr className="border-b border-warm-200 bg-warm-50"><td className="px-4 py-3 font-medium">Hain pilates 東京駅店（中央区八重洲2-1 八重洲地下街B2階）<br /><span className="text-xs text-warm-500">※下のカードには未掲載（2026年10月26日追加）</span></td><td className="px-4 py-3">JR東京駅直結 徒歩2分</td><td className="px-4 py-3">大手町駅 徒歩1分・有楽町駅 徒歩6分</td><td className="px-4 py-3">30分のパーソナル（女性専用）／月4回22,000円・月6回31,350円・月8回39,600円・通い放題44,000円</td><td className="px-4 py-3">2,200円</td><td className="px-4 py-3">平日 10:00〜21:00・土祝 9:00〜20:00／日曜定休</td></tr>
          <tr className="border-b border-warm-200"><td className="px-4 py-3 font-medium">the SILK 東京八重洲店（中央区八重洲1-5-9 八重洲加藤ビルディング5階）</td><td className="px-4 py-3">徒歩3分（八重洲北口から徒歩5分）</td><td className="px-4 py-3">日本橋駅 徒歩2分・大手町駅 徒歩5分</td><td className="px-4 py-3">マシンのグループ（女性限定）</td><td className="px-4 py-3">0円（50分・期間限定）</td><td className="px-4 py-3">7:30〜21:00（年末年始 12/29〜1/3 休み）</td></tr>
          <tr className="border-b border-warm-200 bg-warm-50"><td className="px-4 py-3 font-medium">zen place pilates 八重洲（中央区日本橋2-3-21 八重洲セントラルビル6階）</td><td className="px-4 py-3">八重洲北口 徒歩5分</td><td className="px-4 py-3">日本橋駅A7・B3出口 徒歩3分・大手町駅B10出口 徒歩7分</td><td className="px-4 py-3">マット・マシンのグループ・プライベート（男女共用）</td><td className="px-4 py-3">初回キャンペーン マット500円・マシン1,000円（2027年1月のキャンペーン価格）／プライベート9,900円〜</td><td className="px-4 py-3">平日 7:30〜22:00・土日祝 8:00〜19:30（定休日は記載なし）</td></tr>
          <tr className="border-b border-warm-200"><td className="px-4 py-3 font-medium">BDC PILATES 銀座（中央区銀座4-2-1 銀座教会堂ビル7F）</td><td className="px-4 py-3">丸ノ内線で1駅（銀座駅C8出口 徒歩30秒）</td><td className="px-4 py-3">—</td><td className="px-4 py-3">少人数のマシングループ・プライベート</td><td className="px-4 py-3">グループ 1,100円（12/28までのキャンペーン・通常4,070円・12月1日確認）</td><td className="px-4 py-3">店舗ページに記載なし（電話受付 平日10〜20時・土日10〜17時）</td></tr>
          <tr className="border-b border-warm-200 bg-warm-50"><td className="px-4 py-3 font-medium">the SILK 銀座店（中央区銀座5-9-12 ダイヤモンドビル3階）</td><td className="px-4 py-3">丸ノ内線で1駅（銀座駅 徒歩2分）</td><td className="px-4 py-3">東銀座駅 徒歩3分・新橋駅 徒歩10分</td><td className="px-4 py-3">マシンのグループ（女性限定）</td><td className="px-4 py-3">0円（50分・期間限定）</td><td className="px-4 py-3">7:30〜21:00（年末年始 12/29〜1/3 休み）</td></tr>
          <tr className="border-b border-warm-200"><td className="px-4 py-3 font-medium">ルルト 銀座店（中央区銀座2-11-9 三和産工ビル6F）</td><td className="px-4 py-3">丸ノ内線で1駅（銀座駅 徒歩約4分）</td><td className="px-4 py-3">銀座一丁目駅 徒歩1分</td><td className="px-4 py-3">マシンのパーソナル</td><td className="px-4 py-3">新規の体験受付は停止中（定員満了）</td><td className="px-4 py-3">9:00〜21:00（定休日は記載なし）</td></tr>
          <tr className="border-b border-warm-200 bg-warm-50"><td className="px-4 py-3 font-medium">zen place pilates 銀座二丁目（中央区銀座2-11-15 SF銀座ビル2階）</td><td className="px-4 py-3">丸ノ内線で1駅（銀座駅A13出口 徒歩4分）</td><td className="px-4 py-3">銀座一丁目駅10番出口 徒歩1分・東銀座駅A7出口 徒歩2分</td><td className="px-4 py-3">マット・マシンのグループ・プライベート（男女共用）</td><td className="px-4 py-3">初回キャンペーン マット500円・マシン1,000円（2027年1月のキャンペーン価格）／プライベート9,900円〜</td><td className="px-4 py-3">平日 7:00〜21:00・土日祝 7:30〜17:00（定休日は記載なし）</td></tr>
          <tr className="border-b border-warm-200"><td className="px-4 py-3 font-medium">ピラティスK 銀座店（中央区銀座1-6-10 上一ビルディング7F）</td><td className="px-4 py-3">丸ノ内線で1駅（銀座駅C8出口 徒歩5分）</td><td className="px-4 py-3">銀座一丁目駅6番出口 徒歩1分・有楽町駅京橋口 徒歩6分</td><td className="px-4 py-3">マシンのグループ（女性専用）</td><td className="px-4 py-3">0円</td><td className="px-4 py-3">平日 9:30〜16:00・17:30〜22:00／土日祝 9:30〜20:00（第1月曜定休）</td></tr>
          <tr className="border-b border-warm-200 bg-warm-50"><td className="px-4 py-3 font-medium">the SILK 銀座一丁目店（中央区銀座1-5-8 Ginza Willow Avenue BLDG. 4階）</td><td className="px-4 py-3">JRで1駅（有楽町駅 徒歩5分）</td><td className="px-4 py-3">銀座一丁目駅 徒歩1分・京橋駅 徒歩4分</td><td className="px-4 py-3">マシンのグループ・パーソナル（女性限定）</td><td className="px-4 py-3">グループ 0円（50分・期間限定）</td><td className="px-4 py-3">7:30〜21:00（年末年始 12/29〜1/3 休み）</td></tr>
          <tr className="border-b border-warm-200"><td className="px-4 py-3 font-medium">Pilates Studio excel 日本橋店（中央区・馬喰町駅前）</td><td className="px-4 py-3">JR総武快速線で2駅（馬喰町駅 徒歩1分）</td><td className="px-4 py-3">馬喰横山駅 徒歩1分・東日本橋駅 徒歩4分・小伝馬町駅 徒歩5分</td><td className="px-4 py-3">マシンのグループ（女性専用）</td><td className="px-4 py-3">0円（約2時間）</td><td className="px-4 py-3">火〜金 9:30〜22:30・土日祝 8:30〜18:30（月曜定休）</td></tr>
        </tbody></table></div><p className="text-warm-600 leading-relaxed mt-4 text-sm">乗り換えの合間に通うなら、改札から地下でつながる Hain pilates 東京駅店（30分パーソナル・女性専用・日曜定休）が最短です。仕事帰りに東京駅から歩いて通うなら、八重洲側の the SILK 東京八重洲店（女性限定・体験0円）か zen place 八重洲（男女共用・マットとマシン）が候補です。丸ノ内線で1駅の銀座駅周辺には5店が集まり、ピラティスKは月4回13,420円・体験0円、BDC PILATES は少人数のマシングループです。ルルト 銀座店は確認時点で新規の体験受付を停止しています。ピラティスガーデン銀座・バース ピラティス スタジオ 銀座・Bloom Pilates 銀座スタジオは公式ページで今回の項目を確認できなかったため、早見表には載せていません。</p><p className="text-warm-500 leading-relaxed mt-2 text-xs">情報引用元（2026年10月25日確認）: <a href="https://the-silk.co.jp/studios/tokyo/yaesu/" target="_blank" rel="noopener" className="underline">the SILK公式サイト（東京八重洲店）</a>・<a href="https://the-silk.co.jp/studios/tokyo/ginza/" target="_blank" rel="noopener" className="underline">同（銀座店）</a>・<a href="https://the-silk.co.jp/studios/tokyo/ginza-itchome/" target="_blank" rel="noopener" className="underline">同（銀座一丁目店）</a>／<a href="https://www.zenplace.co.jp/studios/basipilates-yaesu" target="_blank" rel="noopener" className="underline">zen place 八重洲</a>・<a href="https://www.zenplace.co.jp/studios/pilates-ginza2chome" target="_blank" rel="noopener" className="underline">zen place 銀座二丁目</a>／<a href="https://bdcpilates.com/ginza" target="_blank" rel="noopener" className="underline">BDC PILATES 銀座</a>／<a href="https://luluto.kabushikigaisya-rigakubody.co.jp/tenpo/pilates_ginza/" target="_blank" rel="noopener" className="underline">ルルト 銀座店</a>／<a href="https://pilates-k.jp/studio/tokyo/ginza" target="_blank" rel="noopener" className="underline">ピラティスK 銀座店</a>／<a href="https://pilates-excel.com/studio/nihonbashi/" target="_blank" rel="noopener" className="underline">Pilates Studio excel 日本橋店</a>／<a href="https://www.shapes-international.co.jp/hain-pilates/store/tokyoeki/" target="_blank" rel="noopener" className="underline">Hain pilates 東京駅店</a>（10月26日確認）</p></div></section>

        <PriceComparisonTable studios={studios} areaName="東京駅" />
        <AreaMarketComparison studios={studios} areaName="東京駅" />

        {/* Studios List */}
        <section className="py-16 bg-warm-50" id="studios">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">
              東京駅周辺のおすすめピラティススタジオ12選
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
              東京駅のピラティス料金相場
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
                    <td className="px-4 py-3">10,450円〜16,280円（公式で確認できた店舗・税込）</td>
                  </tr>
                  <tr className="border-b border-warm-200 bg-warm-50">
                    <td className="px-4 py-3 font-medium">パーソナルレッスン</td>
                    <td className="px-4 py-3">1回 10,200円〜13,200円</td>
                  </tr>
                  <tr className="border-b border-warm-200">
                    <td className="px-4 py-3 font-medium">体験レッスン</td>
                    <td className="px-4 py-3">0円〜（the SILK・ピラティスK・excel は0円、zen place はマット500円・2027年1月のキャンペーン価格）</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="text-warm-600 mt-4 text-sm leading-relaxed">
              東京駅は商業施設やオフィスが集まる繁華街エリアのため、駅近の好立地スタジオが多く、やや高めの料金設定が目立ちます。一方で大手チェーンの進出も多いため、キャンペーンや月額通い放題プランを上手に活用すれば、実質的なコストを抑えることも可能です。近隣の丸の内エリアと比較検討する方も多いので、両エリアの体験レッスンを受けてみるのも賢い選び方です。
            </p>
          </div>
        </section>

        {/* Cautions Section */}
        <section className="py-16 bg-warm-50" id="cautions">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">
              東京駅でスタジオを選ぶ際の注意点
            </h2>
            <div className="space-y-6">
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">JR「東京駅」からのアクセスを事前確認</h3>
                <p className="text-warm-600 leading-relaxed">
                  東京駅エリアのスタジオは東京駅周辺に集中していますが、出口や改札によって徒歩時間が変わります。初回訪問時は余裕を持って10分前に到着できるよう、事前にルートをご確認ください。東京駅は複数路線が乗り入れるため、利用路線によって最適な出口が異なります。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">繁華街ならではの予約混雑に注意</h3>
                <p className="text-warm-600 leading-relaxed">
                  東京駅は人が集まる繁華街のため、平日夜（18時〜21時）と土日午前中はレッスン予約が特に集中します。人気クラスは1週間以上前に満席になることもあります。アプリやWebで空き状況をこまめに確認し、キャンセル待ち機能があるスタジオでは積極的にご活用ください。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">入会キャンペーンの条件と最低契約期間を確認</h3>
                <p className="text-warm-600 leading-relaxed">
                  東京駅エリアの多くのスタジオでは、初月無料や入会金無料などの魅力的なキャンペーンを実施しています。ただし、3〜6ヶ月の最低契約期間が条件になっていることが大半です。途中解約すると違約金が発生するケースもあるため、契約前に期間と条件を必ずご確認ください。月の途中入会は日割り計算になるかもご確認ください。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">近隣エリアのスタジオもあわせて比較する</h3>
                <p className="text-warm-600 leading-relaxed">
                  東京駅エリアだけでなく、近隣の<Link href="/area/marunouchi/" className="text-warm-700 underline hover:text-warm-900">丸の内</Link>、<Link href="/area/nihonbashi/" className="text-warm-700 underline hover:text-warm-900">日本橋</Link>、<Link href="/area/otemachi/" className="text-warm-700 underline hover:text-warm-900">大手町</Link>エリアにもピラティススタジオがあります。通勤経路や生活圏に合わせて複数エリアのスタジオを比較すると、より自分に合ったスタジオが見つかる可能性が高まります。エリアをまたいで通い放題が使えるチェーン店もご検討ください。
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
                  <strong>東京駅エリアの豆知識：</strong>東京駅は仕事帰りに立ち寄る方が多いエリアです。荷物が多くなりがちなので、ロッカーの広さやシャワー設備の有無を事前に確認しておくと安心です。ウェアレンタルがあるスタジオなら手ぶらで通えて便利です。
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
                  月額1万円前後から通えます。
                </p>
                <ul className="space-y-2 text-sm">
                  <li className="text-warm-700">• zen place（マット月4回 10,450円〜）</li>
                  <li className="text-warm-700">• ピラティスガーデン銀座（月4回 10,200円）</li>
                  <li className="text-warm-700">• the SILK（月4回 15,280円〜）</li>
                </ul>
              </div>
              <div className="border border-warm-200 rounded-lg p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-warm-900 mb-4">少人数・本格派</h3>
                <p className="text-warm-600 text-sm mb-4">
                  少人数制やパーソナルで丁寧な指導です。
                </p>
                <ul className="space-y-2 text-sm">
                  <li className="text-warm-700">• BDC PILATES（最大8名）</li>
                  <li className="text-warm-700">• ルルト（完全パーソナル・理学療法士監修）</li>
                  <li className="text-warm-700">• バース ピラティス（完全個室パーソナル）</li>
                </ul>
              </div>
              <div className="border border-warm-200 rounded-lg p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-warm-900 mb-4">東京駅からの近さ</h3>
                <p className="text-warm-600 text-sm mb-4">
                  JR東京駅から徒歩圏内・1駅圏内です。
                </p>
                <ul className="space-y-2 text-sm">
                  <li className="text-warm-700">• the SILK 八重洲（東京駅徒歩5分）</li>
                  <li className="text-warm-700">• zen place 八重洲（東京駅徒歩5分）</li>
                  <li className="text-warm-700">• ピラティスK 銀座（有楽町線で1駅）</li>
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
                週2〜3回が目安です。3〜6ヶ月で目に見える変化を感じられます。
              </p>
              <h3 className="text-xl font-bold text-warm-900 mb-4">健康管理目的の方</h3>
              <p className="text-warm-600 leading-relaxed">
                週1回のペースで無理なく継続することをおすすめします。東京駅周辺はビジネス街なので仕事帰りに立ち寄る習慣を作りやすいエリアです。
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
                <h3 className="text-lg font-bold text-warm-900 mb-2">予算 〜13,000円/月</h3>
                <p className="text-3xl font-bold text-warm-800 mb-4">グループ</p>
                <p className="text-sm text-warm-600 mb-4">
                  マットグループやリーズナブルなプランです。
                </p>
                <ul className="text-sm text-warm-700 space-y-1">
                  <li>• zen place（マット月4回 10,450円〜）</li>
                  <li>• ピラティスガーデン銀座（月4回 10,200円）</li>
                  <li>• the SILK（月4回 15,280円〜）</li>
                </ul>
              </div>
              <div className="border-2 border-warm-500 rounded-lg p-6 text-center bg-warm-50">
                <div className="inline-block bg-warm-800 text-white text-xs px-3 py-1 rounded-full mb-2">人気</div>
                <h3 className="text-lg font-bold text-warm-900 mb-2">予算 13,000〜16,000円/月</h3>
                <p className="text-3xl font-bold text-warm-800 mb-4">月4回</p>
                <p className="text-sm text-warm-600 mb-4">
                  マシン完備の充実レッスンです。
                </p>
                <ul className="text-sm text-warm-700 space-y-1">
                  <li>• ピラティスK（月4回 13,420円）</li>
                  <li>• BDC PILATES（月4回 16,280円）</li>
                  <li>• zen place リフォーマー（月4回 15,400円〜）</li>
                </ul>
              </div>
              <div className="border-2 border-warm-300 rounded-lg p-6 text-center">
                <h3 className="text-lg font-bold text-warm-900 mb-2">パーソナル</h3>
                <p className="text-3xl font-bold text-warm-800 mb-4">1対1</p>
                <p className="text-sm text-warm-600 mb-4">
                  自分だけのプログラムで効果を最大化です。
                </p>
                <ul className="text-sm text-warm-700 space-y-1">
                  <li>• バース ピラティス（1回 8,800円〜）</li>
                  <li>• ルルト（月4回 38,400円）</li>
                  <li>• zen place プライベート（1回 9,900円〜）</li>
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
                  ダイエット、姿勢改善、体幹強化、腰痛改善など、目的に応じてスタジオをお選びください。身体の不調がある方はルルトやバース ピラティスのようなパーソナル対応のスタジオがおすすめです。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <div className="flex items-center mb-4">
                  <span className="bg-warm-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">2</span>
                  <h3 className="text-xl font-bold text-warm-900">予算を決める</h3>
                </div>
                <p className="text-warm-600 leading-relaxed">
                  グループ月4回で10,450円〜16,280円（公式で確認できた店舗・税込）、パーソナルは1回8,800円〜が目安です。通い放題プランなら1回あたりの単価を抑えられます。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <div className="flex items-center mb-4">
                  <span className="bg-warm-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">3</span>
                  <h3 className="text-xl font-bold text-warm-900">体験レッスンに行く</h3>
                </div>
                <p className="text-warm-600 leading-relaxed">
                  0円〜4,500円で体験できるスタジオが多いので、2〜3件は体験してから決めることをおすすめします。the SILKは無料体験キャンペーン、zen placeのマットグループは500円（2027年1月のキャンペーン価格）から体験可能です。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <div className="flex items-center mb-4">
                  <span className="bg-warm-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">4</span>
                  <h3 className="text-xl font-bold text-warm-900">通いやすさを確認する</h3>
                </div>
                <p className="text-warm-600 leading-relaxed">
                  東京駅はJR各線・東京メトロ丸ノ内線・東西線・銀座線など多数の路線が集まる日本最大のターミナル駅です。八重洲口側（中央区）と丸の内口側（千代田区）それぞれにスタジオがあり、有楽町線で1駅の銀座・銀座一丁目にも多数の選択肢があります。仕事帰りに無理なく立ち寄れる場所をお選びください。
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
              今回は東京駅周辺のおすすめピラティススタジオ12選をご紹介しました。
            </p>
            <p className="text-warm-600 leading-relaxed mb-6">
              東京駅は日本最大のターミナル駅で、八重洲・丸の内・大手町・日本橋・銀座も徒歩圏内または地下鉄1駅圏内です。千代田区・中央区のビジネス街に位置するため、仕事帰りに通える質の高いスタジオが充実しています。
            </p>
            <p className="text-warm-600 leading-relaxed mb-6">
              女性専用スタジオならthe SILKやピラティスK、男性も可ならzen place、身体の不調を改善したいならルルトやバース ピラティス、料金重視ならピラティスガーデン銀座がおすすめです。
            </p>
            <p className="text-warm-600 leading-relaxed mb-6">
              ぜひ体験レッスンに足を運んで、自分に合うスタジオを見つけてください。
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
              初回限定の体験レッスン0円〜4,500円です。<br />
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
              <AreaModifierSections studios={studios} areaName="東京駅" />
      </main>

      {/* AIスタジオ相談（遅延ロード・エリア自動セット） */}
      <ConsultantSection areaKey="tokyo-station" areaName="東京駅" />

            {/* boost-hamamatsucho-202607 */}
            <div className="my-8 bg-white border border-warm-200 p-5">
              <p className="text-xs text-warm-400 uppercase tracking-[0.15em] mb-2">近隣エリア</p>
              <p className="text-sm text-warm-700 font-light leading-relaxed">
                オフィス街で仕事帰りに通うなら、<Link href="/area/hamamatsucho/" className="text-warm-800 underline decoration-warm-300 hover:text-warm-900">浜松町・大門エリアのピラティススタジオ比較</Link>もあわせて検討できます。無料体験・料金・アクセスをまとめて比較できます。
              </p>
            </div>
            {/* boost-p1-otemachi-202607 */}
            <div className="my-8 bg-white border border-warm-200 p-5">
              <p className="text-xs text-warm-400 uppercase tracking-[0.15em] mb-2">近隣エリア</p>
              <p className="text-sm text-warm-700 font-light leading-relaxed">
                近隣の<Link href="/area/otemachi/" className="text-warm-800 underline decoration-warm-300 hover:text-warm-900">大手町・東京駅エリアのピラティススタジオ比較</Link>もあわせて検討できます。無料体験・料金・アクセスをまとめて確認できます。
              </p>
            </div>
      {/* g1-link-202609 */}
      <div className="my-8 bg-white border border-warm-200 p-5">
        <p className="text-xs text-warm-400 uppercase tracking-[0.15em] mb-2">店舗別ガイド</p>
        <p className="text-sm text-warm-700 font-light leading-relaxed mb-3">このエリアの店舗別に料金・体験レッスン・アクセスを整理した詳細ページがあります。</p>
        <div className="flex flex-wrap gap-2">
          <Link href="/brands/the-silk-ginza-itchome/" className="text-xs text-warm-800 border border-warm-300 bg-white px-3 py-1.5 hover:border-warm-500 transition-colors">the SILK 銀座一丁目店の料金・体験を見る</Link>
        </div>
      </div>

      <RelatedAreas currentSlug="tokyo-station" />
      <SiteFooter />
      <Script src="https://unpkg.com/lucide@latest" strategy="lazyOnload" />
    </>
  )
}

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
  alternates: { canonical: 'https://biyori-pilates.com/area/takatsuki/' },
  title: 'ピラティス高槻おすすめ9選料金・体験レッスン・マシン対応を比較',
  description: '高槻エリアのおすすめピラティススタジオ9選を比較しています。マシンピラティス、体験レッスン、料金相場、選び方まで詳しくご案内します。JR高槻駅・阪急高槻市駅から通いやすいスタジオが見つかります。',
  keywords: 'ピラティス,高槻,高槻市,大阪,京都,ベッドタウン,スタジオ,おすすめ,マシンピラティス,体験レッスン,料金,比較',
}

const studios = [
  {
    name: 'zen place pilates 高槻',
    officialUrl: 'https://t.felmat.net/fmcl?ak=T98993.1.K142573W.U1357808',
    image: '/images/studios/zen-place-pilates.webp', reviewCount: 148,
    price: '月4回 9,625円〜', trial: 'マットグループ初回体験 500円（2027年1月の体験キャンペーン・通常最大3,300円）／2026-12-29公式確認',
    features: ['JR高槻駅徒歩2分', '阪急徒歩3分', '男性利用可', '全国他店利用'],
    description: 'ピラティス専門の大手スタジオです。JR高槻駅南口から徒歩2分、阪急高槻市駅から徒歩3分の好立地です。国際資格を持つ経験豊富なエデュケーターが在籍しています。マットグループ・マシングループ・プライベートの3タイプから選べます。',
    access: 'JR京都線「高槻駅」南口 徒歩2分 / 阪急京都線「高槻市駅」徒歩3分',
    address: '大阪府高槻市紺屋町6-5 イマホリビル 3階',
    popularPlan: { name: 'フリープラン（マットグループ）', description: 'マットグループレッスン通い放題です。全国店舗で他店利用可能です。', price: '月額 14,960円〜（税込）' },
    options: ['月4回プラン（9,625円〜）', 'マシングループ体験（3,000円）', 'プライベートレッスン', '体験当日入会で入会金無料'],
    userProfile: { ageRange: '30代〜60代が中心', purpose: ['姿勢改善', '体幹強化', '健康維持', 'リフレッシュ'] },
    basicInfo: { hours: '月〜金 10:00〜20:00 / 土日祝 10:00〜16:00', closed: '不定休', facilities: ['リフォーマー', 'マット', 'ロッカー', '更衣室'] },
  },
  {
    name: 'URBAN CLASSIC PILATES 高槻店',
    officialUrl: 'https://t.felmat.net/fmcl?ak=Z11337L.1.X156352B.U1357808',
    image: '/images/studios/urban-classic-pilates.webp', reviewCount: 95,
    price: '月4回 8,580円〜／通い放題 12,980円（税込）', trial: '無料体験あり',
    features: ['月4回8,580円〜', '予約不要', 'サーキット形式', '2024年オープン'],
    description: '2024年9月グランドオープンです。マシンピラティスとファンクショナルトレーニング（TRX）を組み合わせたサーキット形式のボディメイクスタジオです。予約不要で1回30分です。一人ずつ違う動きを行うため周りを気にせずトレーニング可能です。',
    access: 'JR京都線「高槻駅」徒歩5分 / 阪急京都線「高槻市駅」徒歩5分',
    address: '大阪府高槻市高槻町9-17 第3吉廣ビル3階',
    popularPlan: { name: '通い放題プラン', description: 'マシンピラティス＋TRXサーキットです。予約不要・30分です。', price: '月額 12,980円（税込・1日1回まで）' },
    options: ['マンスリー4（月4回）8,580円／マンスリー8（月8回）10,780円／レギュラー（通い放題）12,980円（税込）', '入会時 施設利用料 2,200円・4か月目以降 運営管理費 月480円（税込・公式 2026年12月24日確認）', '無料体験あり', '予約不要', '30分レッスン'],
    userProfile: { ageRange: '20代〜50代が中心', purpose: ['ボディメイク', '運動不足解消', '体幹強化', 'ダイエット'] },
    basicInfo: { hours: '平日 9:30-21:30 / 土祝 9:30-19:30', closed: '日曜日', facilities: ['リフォーマー', 'TRX', 'ロッカー', '更衣室'] },
  },
  {
    name: 'luluto（ルルト）高槻店', officialUrl: 'https://t.felmat.net/fmcl?ak=L12015F.1.E165311J.U1357808',
    image: '/images/studios/luluto.webp', reviewCount: 72,
    price: '月3回 29,700円〜', trial: '公式の店舗一覧で体験受付停止中と表示（公式サイトでご確認ください）',
    features: ['理学療法士監修', '完全マンツーマン', 'JR高槻駅 徒歩5分', 'リハビリ対応'],
    description: '理学療法士が監修する完全マンツーマンのパーソナルピラティススタジオです。医学的知識に基づいた安心の指導で、体の不調やリハビリにも対応しています。高槻店は公式の店舗一覧で体験受付停止中と表示されています（公式サイトでご確認ください）。',
    access: 'JR高槻駅から徒歩5分（公式の店舗一覧）',
    address: '大阪府高槻市高槻町16-19 高槻ビル3階B',
    popularPlan: { name: '月4回プラン', description: '理学療法士監修のマンツーマンレッスンです（公式の店舗ページの「おすすめ」）。', price: '月4回 38,400円（税込・1回9,600円）' },
    options: ['月3回 29,700円／月4回 38,400円／月6回 55,800円／月8回 72,000円（税込・公式の店舗ページ）', '入会金 22,000円（体験当日入会で無料）'],
    userProfile: { ageRange: '30代〜70代が中心', purpose: ['リハビリ', '痛み改善', '姿勢改善', '健康維持'] },
    basicInfo: { hours: '9:00〜21:00（公式の店舗ページ・店舗により異なる場合あり）', closed: '不定休', facilities: ['リフォーマー', 'マット', '完全個室', '更衣室'] },
  },
  {
    name: 'ピラティスミラー 高槻',
    image: '/images/studios/pilates-mirror.webp', reviewCount: 82,
    price: '月額 12,100円（月6回）', trial: '体験レッスン 0円',
    features: ['女性専用', 'コナミ運営', '最大7名', '1回30分'],
    description: 'コナミスポーツクラブが展開する女性専用マシンピラティススタジオです。最大7名の少人数制でインストラクターがきめ細やかにサポートしています。「鏡」を活用したレッスンで自分のフォームを確認しながら効果的にトレーニングです。',
    access: 'JR高槻駅から徒歩5分（公式の店舗一覧）',
    address: '大阪府高槻市内（詳細は公式サイトでご確認ください）',
    popularPlan: { name: '月会員プラン', description: '女性専用です。鏡を活用した30分マシンピラティスです。月6回までです。', price: '月額 11,000円（税込）' },
    options: ['月6回まで利用可能', '7回目以降 1回1,100円', '体験レッスン2,200円', '入会金11,000円'],
    userProfile: { ageRange: '30代〜60代が中心', genderRatio: '女性100%（女性専用）', purpose: ['姿勢改善', 'ボディメイク', '健康維持', '運動不足解消'] },
    basicInfo: { hours: '公式サイトでご確認ください', closed: '不定休', facilities: ['リフォーマー', 'ミラー', 'フィッティングルーム（カーテン仕切り）', '荷物置きBOX（鍵なし）'] },
  },
  {
    name: 'なちゅーるピラティススタジオ', reviewCount: 65,
    price: 'パーソナル 1回 7,200円〜', trial: '体験レッスン 7,000円',
    features: ['完全マンツーマン', '肩こり・腰痛改善', '産前産後対応', 'アットホーム'],
    description: '高槻の完全マンツーマンパーソナルピラティススタジオです。肩こりや腰痛を抱える方、産前産後の体力づくりなど、目的に合わせて丁寧な指導を提供しています。完全プライベートで自分と向き合いながらレッスンに集中できる環境です。',
    access: 'JR高槻駅から徒歩5分（公式の店舗一覧）',
    address: '大阪府高槻市内（詳細は公式サイトでご確認ください）',
    popularPlan: { name: 'パーソナルレッスン', description: '完全マンツーマンです。肩こり・腰痛改善から産前産後ケアまでです。', price: '1回 7,200円〜（税込）' },
    options: ['4回券あり', '体験レッスン7,000円', '産前産後対応', '肩こり・腰痛改善コース'],
    userProfile: { ageRange: '30代〜60代が中心', purpose: ['肩こり・腰痛改善', '産前産後ケア', '姿勢改善', '体幹強化'] },
    basicInfo: { hours: '9:00〜21:00（公式の店舗ページ・店舗により異なる場合あり）', closed: '不定休', facilities: ['リフォーマー', 'マット', '完全個室', '更衣室'] },
  },
  {
    name: 'SOELU（ソエル）高槻店',
    image: '/images/studios/soelu-minamikoshigaya.webp', reviewCount: 68,
    price: '月額 9,878円〜', trial: '体験レッスンあり',
    features: ['マシン×ファンクショナル', 'オンライン併用可', '30分レッスン', 'リーズナブル'],
    description: 'マシンピラティスとファンクショナルトレーニングを融合したフィットネススタジオです。1回30分の短時間レッスンで効率的にボディメイクを目指せます。オンラインレッスンも充実しており、スタジオとオンラインを組み合わせた柔軟な通い方が可能です。',
    access: 'JR高槻駅から徒歩5分（公式の店舗一覧）',
    address: '大阪府高槻市内（詳細は公式サイトでご確認ください）',
    popularPlan: { name: 'スタンダードプラン', description: 'マシンピラティス＋ファンクショナルトレーニングです。', price: '月額 9,878円〜（税込）' },
    options: ['ライトプラン', 'プレミアムプラン', 'オンライン併用可', '体験レッスンあり'],
    userProfile: { ageRange: '20代〜40代が中心', purpose: ['ボディメイク', 'ダイエット', '運動不足解消', '体幹強化'] },
    basicInfo: { hours: '公式サイトでご確認ください', closed: '不定休', facilities: ['リフォーマー', 'ファンクショナルトレーニング機器', '更衣室', 'ロッカー'] },
  },
  {
    name: 'Dr.ピラティス 高槻店',
    officialUrl: 'https://t.felmat.net/fmcl?ak=Z11979O.1.Z164554L.U1357808',
    image: '/images/studios/dr-pilates.webp',
    price: '月4回(45分) 35,980円 / 月4回(60分) 40,380円（月会費21,980円＋1回ごとの料金・税込）',
    priceList: ['ライフメイクプラン：月会費 21,980円＋1回ごとに 45分3,500円／60分4,600円／90分6,800円（利用は月8回まで）', '月4回通う場合：45分 35,980円（当サイト計算）／60分 40,380円（公式の例）', '回数券（60分）：16回 148,800円／24回 213,600円／32回 275,200円', '税込・公式の料金ページと店舗ページ・2026年12月25日確認'],
    trial: '体験トレーニング 無料（入会金も0円・公式の店舗ページ表示・2026年10月23日確認）',
    features: ['マンツーマン（パーソナル）', 'マシン・マット両対応', '医師推奨パーソナルジムNo.1受賞'],
    description: '医師推奨のパーソナルジム受賞歴を持つDr.トレーニング系列のパーソナルピラティススタジオです。マシン・マット両対応のマンツーマン指導で、姿勢改善やボディメイクを目指せます。高槻エリアです（詳細は公式サイト参照）。',
    access: '高槻エリア（詳細は公式サイト参照）',
    address: '大阪府（詳細は公式サイト参照）',
  },
  {
    name: '24/7ピラティス 高槻店',
    officialUrl: 'https://t.felmat.net/fmcl?ak=J11817X.1.B1620582.U1357808',
    image: '/images/studios/247-pilates.webp',
    price: '月2回 14,500円〜 / 月4回 27,000円〜 / 月8回 52,000円〜（税込）',
    trial: '体験レッスン 無料（説明含め約60分・手ぶらで参加可能）',
    features: ['マシンピラティス', '女性専用', '完全個室パーソナル', '入会金不要・月謝制'],
    description: '完全個室・マンツーマンの女性専用パーソナルピラティススタジオです。入会金不要の月謝制で、一人ひとりに合わせたオリジナルプログラムを提供しています。高槻駅から徒歩3分です。※一部のご案内やサポート対応は、男性スタッフが行う場合がございます。※24/7Workout併設店舗のため、パーソナルトレーニングの男性会員様がご来店される場合もございます。',
    access: '高槻駅から徒歩3分',
    address: '大阪府高槻市芥川町2丁目14-1 ロハス・ケアーズビル3F',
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
  },  {
    // 出典: 店舗責任者 原坂様よりメールでご提供（2026-09-05）。
    // ⚠️ MediaXAI指示（2026-09-06）により **メールの内容を正** とする。
    //    ブランド公式(la-pilates.jp)には別記載（定休日=年末年始／JR徒歩5分／月1回・月6回・一般コース）が
    //    あるが、店舗責任者の申告を優先する。公式側で確認できる追加プランは載せていない。
    // ⚠️ 5タブは全て明示指定する。未設定だとStudioCardが架空のダミー値を描画する。
    name: 'La pilates（ラピラティス）高槻店',
    officialUrl: 'https://t.afi-b.com/visit.php?a=816076W-u518546p&p=E9887623',
    price: '月2回 22,000円〜（税込・1回11,000円）',
    trial: '体験レッスン 3,000円',
    features: ['女性専用', '整体×マシンピラティス', '阪急高槻駅 徒歩1分', 'パーソナル50分'],
    description:
      '整体とマシンピラティスを組み合わせたパーソナルセッションを行う女性専用スタジオです。1回50分のセッションで、姿勢や身体の悩みにアプローチします。阪急高槻駅から徒歩1分、JR高槻駅からは徒歩6分です。',
    access: '阪急「高槻駅」徒歩1分 / JR「高槻駅」徒歩6分',
    address: '〒569-0802 大阪府高槻市北園町14-11 G.R. 高槻ビル 3F',
    popularPlan: {
      name: '月4回コース',
      description: '整体×マシンピラティスのパーソナルセッション（1回50分）を月4回です。1回あたり10,000円です。',
      price: '月額 40,000円（税込・1回10,000円）',
    },
    options: [
      '月2回コース 1回11,000円（月22,000円・税込）',
      '月4回コース 1回10,000円（月40,000円・税込）',
      '体験レッスン 3,000円',
    ],
    userProfile: {
      ageRange: '公式サイトでご確認ください',
      genderRatio: '女性専用',
      purpose: ['姿勢改善', '肩こり・腰痛のケア', 'ボディメイク'],
    },
    basicInfo: {
      hours: '9:00〜21:00',
      closed: '不定休',
      facilities: ['ロッカー', 'パウダールーム', 'ウェアレンタル'],
    },
  },
]

const faqs = [
  { question: 'ピラティス初心者でも大丈夫ですか？', answer: '問題ありません。高槻エリアのスタジオはほとんどが初心者歓迎です。URBAN CLASSIC PILATESは予約不要のサーキット形式で手軽に始められ、zen placeは丁寧な指導で初心者にも安心です。' },
  { question: 'マットピラティスとマシンピラティスの違いは？', answer: 'マットは自重エクササイズ、マシンはリフォーマー等の専用マシンを使用しています。マシンは負荷調整しやすく初心者におすすめです。高槻はマシン専門スタジオが充実しています。' },
  { question: '高槻のピラティスの料金相場は？', answer: 'グループ月4回で9,625円程度です。通い放題はURBAN CLASSICが月額12,980円（税込）とリーズナブルです。パーソナルは1回あたり7,200円〜約10,100円です（lulutoは月3回 29,700円＝1回9,900円、Dr.ピラティス 高槻店は60分を月4回で40,380円＝1回約10,100円）。大阪市内に比べてお手頃です。' },
  { question: 'どのくらいの頻度で通えばいいですか？', answer: '初心者は週1〜2回がおすすめです。慣れたら週2〜3回に増やすと効果的です。URBAN CLASSICは予約不要で通い放題なので毎日でも気軽に通えます。' },
  { question: 'ピラティスで痩せますか？', answer: 'インナーマッスルを鍛えることで基礎代謝が上がり、太りにくい体質づくりにつながります。2〜3ヶ月の継続で体の変化を実感される方が多くなっています。' },
  { question: '体験レッスンは何を持っていけばいいですか？', answer: '動きやすい服装と飲み物があれば問題ありません。zen placeはマットグループ体験500円（2027年1月のキャンペーン価格）で試せます（luluto 高槻店は公式の店舗一覧で体験受付停止中と表示）。靴下（グリップソックス推奨）も忘れずにご用意ください。' },
  { question: '男性でも通えるスタジオはありますか？', answer: 'zen place高槻、URBAN CLASSIC PILATES、SOELU、lulutoは男性も通えます。ピラティスミラーは女性専用です。' },
  { question: 'JR高槻と阪急高槻市、どちらが便利？', answer: '両駅は徒歩5分程度の距離で、zen placeやURBAN CLASSICはどちらからも徒歩圏内です。JR新快速停車駅なので大阪・京都方面からのアクセスも良好です。' },
  { question: '高槻は大阪と京都のどちらに近い？', answer: '高槻はJR京都線で大阪駅まで約15分、京都駅まで約12分とほぼ中間地点です。zen placeなら全国他店利用で大阪（梅田）や京都のスタジオにも通えます。' },
  { question: 'ピラティスはどのくらいで効果が出ますか？', answer: '2ヶ月を過ぎた頃から効果を実感される方が多くなっています。姿勢改善は比較的早く、ボディメイクは3ヶ月程度の継続がおすすめです。' },
]

export default function TakatsukiPage() {
  return (
    <>
      <FAQSchema faqs={faqs} />
      <Navigation />
      <BreadcrumbSchema items={[
        { name: 'ホーム', url: 'https://biyori-pilates.com/' },
        { name: '地域別', url: 'https://biyori-pilates.com/area/' },
        { name: '高槻', url: 'https://biyori-pilates.com/area/takatsuki/' },
      ]} />

      <main className="pt-20 bg-white">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-warm-50 to-warm-100 py-12 md:py-16">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="text-warm-400 text-xs mb-2">更新日 @2027年01月01日</p>
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-warm-900 mb-4">
              ピラティス高槻おすすめ9選<br className="hidden md:block" />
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
              <span className="text-warm-600">高槻</span>
            </nav>
          </div>
        </section>

        <TableOfContents areaName="高槻" studioNames={[...studios].sort((a,b)=>(((b as any).officialUrl||'').includes('felmat')?1:0)-(((a as any).officialUrl||'').includes('felmat')?1:0)).map((s) => s.name)} />

        {/* Introduction */}
        <section className="py-12 bg-white">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="text-warm-600 leading-relaxed mb-8">
              本ページでは、高槻エリアでおすすめのピラティススタジオ9選をまとめました。高槻はJR京都線（東海道線）と阪急京都線が通る大阪・京都間のベッドタウンです。JR新快速停車駅で大阪まで約15分、京都まで約12分と両方面へのアクセスが抜群です。
            </p>
            <div className="bg-warm-50 border-l-4 border-warm-400 p-6 mb-8">
              <h2 className="text-lg font-bold text-warm-900 mb-4">このような方におすすめです</h2>
              <ul className="space-y-2 text-warm-700">
                <li className="flex items-start"><span className="text-warm-400 mr-2">✓</span><span>高槻でピラティススタジオを探している</span></li>
                <li className="flex items-start"><span className="text-warm-400 mr-2">✓</span><span>マシンピラティスを体験してみたい</span></li>
                <li className="flex items-start"><span className="text-warm-400 mr-2">✓</span><span>JR高槻駅・阪急高槻市駅から通いやすいスタジオがいい</span></li>
                <li className="flex items-start"><span className="text-warm-400 mr-2">✓</span><span>大阪・京都間で通えるスタジオを見つけたい</span></li>
                <li className="flex items-start"><span className="text-warm-400 mr-2">✓</span><span>料金プランを比較したい</span></li>
              </ul>
            </div>
            <p className="text-warm-600 leading-relaxed">以下では、各スタジオの料金・体験レッスン・特徴をご紹介します。</p>
          </div>
        </section>

        <PriceComparisonTable studios={studios} areaName="高槻" />
        <AreaMarketComparison studios={studios} areaName="高槻" />

        {/* Studios List */}
        <section className="py-16 bg-warm-50" id="studios">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">
              高槻のおすすめピラティススタジオ9選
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
              高槻のピラティス料金相場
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
                    <td className="px-4 py-3">9,625円〜11,000円</td>
                  </tr>
                  <tr className="border-b border-warm-200 bg-warm-50">
                    <td className="px-4 py-3 font-medium">通い放題プラン</td>
                    <td className="px-4 py-3">月額 12,980円〜14,960円</td>
                  </tr>
                  <tr className="border-b border-warm-200">
                    <td className="px-4 py-3 font-medium">パーソナルレッスン</td>
                    <td className="px-4 py-3">1回あたり 7,200円〜約10,100円</td>
                  </tr>
                  <tr className="border-b border-warm-200 bg-warm-50">
                    <td className="px-4 py-3 font-medium">体験レッスン</td>
                    <td className="px-4 py-3">無料〜7,000円</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="text-warm-600 mt-4 text-sm leading-relaxed">
              高槻は大阪・京都間のベッドタウンで、都心部に比べて料金がリーズナブルです。特にURBAN CLASSIC PILATESの月額12,980円の通い放題はエリア最安クラスです。JR新快速で大阪や京都にもすぐ出られるため、zen placeの全国他店利用を活用される方もいます。
            </p>
          </div>
        </section>

        {/* Cautions Section */}
        <section className="py-16 bg-warm-50" id="cautions">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">
              高槻でスタジオを選ぶ際の注意点
            </h2>
            <div className="space-y-6">
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">JRと阪急の両方からアクセス可能</h3>
                <p className="text-warm-600 leading-relaxed">
                  高槻はJR京都線「高槻駅」と阪急京都線「高槻市駅」が徒歩5分圏内にあり、両駅から主要スタジオにアクセス可能です。JR新快速が停車するため、大阪方面（約15分）・京都方面（約12分）どちらからも通いやすいのが魅力です。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">サーキット形式と通常レッスンの違い</h3>
                <p className="text-warm-600 leading-relaxed">
                  高槻にはURBAN CLASSICのようなサーキット形式（予約不要・30分）と、zen placeのような通常レッスン形式（予約制・60分）の両タイプがあります。忙しい方はサーキット形式、じっくり学びたい方は通常レッスンがおすすめです。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">体の不調がある方はパーソナルスタジオを</h3>
                <p className="text-warm-600 leading-relaxed">
                  肩こり・腰痛などの体の不調がある方は、luluto（理学療法士監修）やなちゅーる（産前産後対応）などパーソナル専門スタジオがおすすめです。医学的知識に基づいた安全な指導を受けられます。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">URBAN CLASSICの定休日に注意</h3>
                <p className="text-warm-600 leading-relaxed">
                  URBAN CLASSIC PILATESは日曜定休です。日曜しか通えない方はzen placeやピラティスミラーなど他のスタジオをご検討ください。また平日13:00-14:00はマシンメンテナンス時間なので利用できません。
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
                    <li className="flex items-start"><span className="text-warm-400 mr-2 mt-0.5">&#9679;</span><span><strong>URBAN CLASSICなら動きやすければ問題ありません</strong>。サーキット形式で30分なので、気軽な服装で問題ありません。</span></li>
                    <li className="flex items-start"><span className="text-warm-400 mr-2 mt-0.5">&#9679;</span><span><strong>アクセサリー類は外して</strong>おくことをおすすめします。マシンに引っかかる恐れがあるため、ピアス・ネックレス・腕時計はロッカーに預けるのが安全です。</span></li>
                  </ul>
                </div>
              </div>
              <div className="mt-6 p-4 bg-white rounded border border-warm-200">
                <p className="text-sm text-warm-600">
                  <strong>高槻エリアの豆知識：</strong>高槻は大阪と京都のちょうど中間に位置するベッドタウンです。摂津峡や芥川桜堤公園など自然豊かなスポットが多く、レッスン後のウォーキングやリフレッシュにも最適です。駅前には商業施設や飲食店も充実しており、レッスン前後の時間も有効活用できます。
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Search by Preference */}
        <section className="py-16 bg-white" id="kodawari">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">目的別おすすめスタジオ</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="border border-warm-200 rounded-lg p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-warm-900 mb-4">料金重視</h3>
                <p className="text-warm-600 text-sm mb-4">リーズナブルな通い放題です。</p>
                <ul className="space-y-2 text-sm">
                  <li className="text-warm-700">• URBAN CLASSIC（月4回 8,580円〜）</li>
                  <li className="text-warm-700">• zen place（月4回 9,625円〜）</li>
                </ul>
              </div>
              <div className="border border-warm-200 rounded-lg p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-warm-900 mb-4">リハビリ・痛み改善</h3>
                <p className="text-warm-600 text-sm mb-4">医学的知識に基づく安心指導しています。</p>
                <ul className="space-y-2 text-sm">
                  <li className="text-warm-700">• luluto（理学療法士監修）</li>
                  <li className="text-warm-700">• なちゅーる（産前産後対応）</li>
                </ul>
              </div>
              <div className="border border-warm-200 rounded-lg p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-warm-900 mb-4">忙しい方向け</h3>
                <p className="text-warm-600 text-sm mb-4">短時間・予約不要で通えます。</p>
                <ul className="space-y-2 text-sm">
                  <li className="text-warm-700">• URBAN CLASSIC（予約不要・30分）</li>
                  <li className="text-warm-700">• ピラティスミラー（30分）</li>
                  <li className="text-warm-700">• SOELU（30分＋オンライン）</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Frequency Guide */}
        <section className="py-16 bg-warm-50" id="frequency">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">おすすめの期間・頻度</h2>
            <div className="bg-white rounded-lg p-8 border border-warm-200">
              <h3 className="text-xl font-bold text-warm-900 mb-4">ピラティス初心者の方</h3>
              <p className="text-warm-600 leading-relaxed mb-6">週1〜2回から始めることをおすすめします。最低2〜3ヶ月継続で効果を実感できます。</p>
              <h3 className="text-xl font-bold text-warm-900 mb-4">ボディメイクが目的の方</h3>
              <p className="text-warm-600 leading-relaxed mb-6">週2〜3回が目安です。3〜6ヶ月で目に見える変化が期待できます。</p>
              <h3 className="text-xl font-bold text-warm-900 mb-4">体型維持・健康管理</h3>
              <p className="text-warm-600 leading-relaxed">週1回のペースで無理なく継続することをおすすめします。</p>
            </div>
          </div>
        </section>

        {/* Price Guide */}
        <section className="py-16 bg-white" id="price-guide">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">予算別の料金相場</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="border-2 border-warm-300 rounded-lg p-6 text-center">
                <h3 className="text-lg font-bold text-warm-900 mb-2">予算 〜10,000円</h3>
                <p className="text-3xl font-bold text-warm-800 mb-4">通い放題</p>
                <p className="text-sm text-warm-600 mb-4">割安の選択肢です。</p>
                <ul className="text-sm text-warm-700 space-y-1">
                  <li>• URBAN CLASSIC（月4回 8,580円〜）</li>
                  <li>• zen place月4回（9,625円〜）</li>
                  <li>• SOELU（9,878円〜）</li>
                </ul>
              </div>
              <div className="border-2 border-warm-500 rounded-lg p-6 text-center bg-warm-50">
                <div className="inline-block bg-warm-800 text-white text-xs px-3 py-1 rounded-full mb-2">人気</div>
                <h3 className="text-lg font-bold text-warm-900 mb-2">予算 11,000〜15,000円</h3>
                <p className="text-3xl font-bold text-warm-800 mb-4">月6回〜通い放題</p>
                <p className="text-sm text-warm-600 mb-4">頻度高く通う方におすすめです。</p>
                <ul className="text-sm text-warm-700 space-y-1">
                  <li>• ピラティスミラー月6回（12,100円）</li>
                  <li>• zen placeフリー（14,960円〜）</li>
                </ul>
              </div>
              <div className="border-2 border-warm-300 rounded-lg p-6 text-center">
                <h3 className="text-lg font-bold text-warm-900 mb-2">予算 7,200円〜/回</h3>
                <p className="text-3xl font-bold text-warm-800 mb-4">パーソナル</p>
                <p className="text-sm text-warm-600 mb-4">マンツーマンで受けるレッスンです。</p>
                <ul className="text-sm text-warm-700 space-y-1">
                  <li>• なちゅーる（7,200円〜/回）</li>
                  <li>• luluto（月3回 29,700円〜）</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* How to Choose */}
        <section className="py-16 bg-warm-50" id="how-to-choose">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">失敗しないスタジオの選び方</h2>
            <div className="space-y-8">
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <div className="flex items-center mb-4">
                  <span className="bg-warm-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">1</span>
                  <h3 className="text-xl font-bold text-warm-900">目的を明確にする</h3>
                </div>
                <p className="text-warm-600 leading-relaxed">ダイエット、姿勢改善、リハビリなど目的によって最適なスタジオは変わります。</p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <div className="flex items-center mb-4">
                  <span className="bg-warm-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">2</span>
                  <h3 className="text-xl font-bold text-warm-900">予算を決める</h3>
                </div>
                <p className="text-warm-600 leading-relaxed">高槻の料金相場は通い放題で12,980円〜です。パーソナルは1回7,200円〜です。入会金やキャンペーンもご確認ください。</p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <div className="flex items-center mb-4">
                  <span className="bg-warm-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">3</span>
                  <h3 className="text-xl font-bold text-warm-900">体験レッスンに行く</h3>
                </div>
                <p className="text-warm-600 leading-relaxed">zen placeはマットグループ体験500円（2027年1月のキャンペーン価格）です（luluto 高槻店は公式の店舗一覧で体験受付停止中と表示）。まずは2-3スタジオの体験を受けて比較することをおすすめします。</p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <div className="flex items-center mb-4">
                  <span className="bg-warm-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">4</span>
                  <h3 className="text-xl font-bold text-warm-900">ライフスタイルに合わせる</h3>
                </div>
                <p className="text-warm-600 leading-relaxed">忙しい方はURBAN CLASSICの予約不要・30分が便利です。じっくり取り組みたい方はzen placeのフルレッスンがおすすめです。</p>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-16 bg-white" id="faq">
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

        {/* Summary */}
        <section className="py-16 bg-warm-50" id="summary">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-6 text-center">まとめ</h2>
            <p className="text-warm-600 leading-relaxed mb-6">本ページでは、高槻エリアのおすすめピラティススタジオについてご紹介しました。</p>
            <p className="text-warm-600 leading-relaxed mb-6">本ページでは、高槻にあるピラティススタジオから選んだスタジオを掲載しています。スタジオ選びの際の候補としてご活用ください。</p>
            <p className="text-warm-600 leading-relaxed mb-6">本ページの情報を、スタジオ選びにお役立てください。</p>
            <p className="text-warm-700 font-medium text-center">本ページが、ピラティススタジオ選びの参考になれば幸いです。</p>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 bg-warm-800 text-white" id="contact">
          <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
            <h2 className="text-2xl md:text-3xl font-bold mb-4">体験レッスンのご予約</h2>
            <p className="text-warm-200 mb-8 leading-relaxed">初回限定の体験レッスン1,000円〜です。<br />まずは体験レッスンへの参加をおすすめします。</p>
            <Link href="/#studios" className="inline-block bg-white text-warm-800 px-10 py-4 text-sm font-bold uppercase tracking-wider hover:bg-warm-100 transition-all rounded">
              おすすめスタジオ一覧に戻る
            </Link>
          </div>
        </section>
      </main>

      {/* AIスタジオ相談（遅延ロード・エリア自動セット） */}
      <ConsultantSection areaKey="takatsuki" areaName="高槻" />

      <RelatedAreas currentSlug="takatsuki" />
      <SiteFooter />
      <Script src="https://unpkg.com/lucide@latest" strategy="lazyOnload" />
    </>
  )
}

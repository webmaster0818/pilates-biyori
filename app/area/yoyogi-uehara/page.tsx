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
  alternates: { canonical: 'https://biyori-pilates.com/area/yoyogi-uehara/' },
  title: '代々木上原のピラティススタジオおすすめ12選｜無料体験・料金で比較',
  description: '代々木上原のピラティススタジオ12社の料金・無料体験・マシン対応を比較しています。初心者向けの選び方、駅近スタジオ、体験レッスン当日の流れまでわかります。',
  keywords: 'ピラティス,代々木上原,東京,渋谷区,スタジオ,おすすめ,マシンピラティス,体験レッスン,料金,比較,代々木公園,代々木八幡,下北沢',
}

const studios = [
  {
    name: 'zen place pilates 代々木上原スタジオ',
    officialUrl: 'https://t.felmat.net/fmcl?ak=T98993.1.K142573W.U1357808',
    image: '/images/studios/zen-place-pilates.webp',
    price: '月4回 10,450円〜',
    trial: 'マットグループ初回体験 500円（2027年1月の体験キャンペーン・通常最大3,300円）／2026-12-29公式確認',
    features: ['マット&マシン', '初心者歓迎', '代々木上原駅徒歩2分', '男性利用可'],
    description: '全国100店舗以上展開の大手ピラティススタジオです。代々木上原駅南口から徒歩2分の好立地です。マットグループ、マシン（リフォーマー）グループ、プライベートレッスンと幅広いメニューを提供しています。経験豊富なエデュケーターが一人ひとりに合わせた丁寧な指導を行います。',
    access: '小田急線・東京メトロ千代田線「代々木上原駅」南口2番出口 徒歩2分',
    address: '東京都渋谷区上原1-24-3 コリドール大川3F',
    popularPlan: {
      name: 'マットグループ月4回',
      description: 'マットグループレッスン（マットピラティス・ヨガ）を月4回受講できます。マシンのリフォーマーグループは別プラン（月4回 15,400円・グレード共通・開催の有無はスタジオにより異なります）です。',
      price: '月4回 10,450円（税込）〜',
    },
    options: [
      'プライベートレッスン追加（1回 9,900円〜）',
      'ウェアレンタル（月額 2,200円）',
      'タオルレンタル（月額 1,100円）',
      'エデュケーター養成コース（別途）',
    ],
    userProfile: {
      ageRange: '20代〜50代が中心',
      purpose: ['姿勢改善', '体幹強化', 'リフレッシュ', '健康維持'],
    },
    basicInfo: {
      hours: '月〜金 11:00〜21:30 / 土日祝 10:00〜17:00',
      closed: '月末不定休',
      facilities: ['シャワー', 'ロッカー', 'パウダールーム', 'Wi-Fi', 'ウォーターサーバー'],
    },
  },
  {
    name: 'URBAN CLASSIC PILATES 代々木上原店',
    officialUrl: 'https://t.felmat.net/fmcl?ak=Z11337L.1.X156352B.U1357808',
    image: '/images/studios/urban-classic-pilates.webp',
    price: '月4回 8,580円〜（通い放題 12,980円・税込）',
    trial: '無料体験あり（要予約）',
    features: ['予約不要', '30分サーキット', '代々木上原駅徒歩1分', 'マシン完備'],
    description: 'マシンピラティスとファンクショナルトレーニングを組み合わせたサーキット形式のスタジオです。代々木上原駅から徒歩1分の好立地です。1回30分の短時間設計で、予約不要で通えるのが特徴です。忙しい方でも気軽に続けられます。',
    access: '小田急線・東京メトロ千代田線「代々木上原駅」徒歩1分',
    address: '東京都渋谷区西原3-7-6 株式会社大又ビル 2F',
    popularPlan: {
      name: '通い放題プラン',
      description: '予約不要・30分のサーキット形式で何度でも通える人気プランです。',
      price: '月額 12,980円（税込）',
    },
    options: [
      'マンスリー4（月4回）8,580円（税込）',
      'マンスリー8（月8回）10,780円（税込）',
      'レギュラー（通い放題・1日1回まで）12,980円（税込）',
      '入会時 施設利用料 2,200円・4か月目以降 運営管理費 月480円（税込・公式 2026年12月24日確認）',
    ],
    userProfile: {
      ageRange: '20代〜40代が中心',
      purpose: ['ボディメイク', '運動不足解消', '体幹強化', '時短トレーニング'],
    },
    basicInfo: {
      hours: '平日 9:30〜21:30（13:00〜14:00は利用不可） / 土祝 9:30〜19:30',
      closed: '日曜日',
      facilities: ['ロッカー', 'Wi-Fi', 'マシン完備'],
    },
  },
  {
    name: 'Olaピラティススタジオ',
    image: '/images/studios/ola-pilates-yoyogiuehara.webp',
    price: '10回 45,000円〜',
    trial: 'お問い合わせください',
    features: ['ピラティス専門', '少人数制', '代々木上原駅徒歩3分', '丁寧な指導'],
    description: '代々木上原駅から徒歩3分のピラティス専門スタジオです。少人数制で一人ひとりに合わせた丁寧な指導が特徴です。ピラティスの本質に基づいた質の高いレッスンを提供しています。',
    access: '小田急線・東京メトロ千代田線「代々木上原駅」徒歩3分',
    address: '東京都渋谷区元代々木町12-7 ザ・サード代々木上原202',
    popularPlan: {
      name: '10回コース',
      description: 'ピラティス専門スタジオの質の高いレッスンを10回受講できるプランです。',
      price: '10回 / 10週 45,000円（税込）〜',
    },
    options: [
      '回数券プラン（10回〜）',
      '体験レッスン（お問い合わせ）',
    ],
    userProfile: {
      ageRange: '30代〜50代が中心',
      purpose: ['姿勢改善', '体幹強化', '不調改善', '健康維持'],
    },
    basicInfo: {
      hours: '水〜金 9:00〜21:00 / 土日 9:00〜15:00',
      closed: '月曜日・火曜日',
      facilities: ['ロッカー', 'マシン完備'],
    },
  },
  {
    name: 'PILATES YOGA &a（アンドエー）代々木上原店',
    image: '/images/studios/pilates-and-a-yoga.webp',
    price: '1回 約9,075円〜',
    trial: '体験レッスン 5,500円',
    features: ['プライベート専門', 'マシンピラティス', '代々木上原駅徒歩2分', '空間デザインにこだわり'],
    description: '東京都内に複数店舗を展開するプライベート専門マシンピラティススタジオです。代々木上原駅東口から徒歩2分です。心地よくリラックスした空間で、マンツーマンの丁寧な指導が受けられます。',
    access: '小田急線「代々木上原駅」東口 徒歩2分',
    address: '東京都渋谷区元代々木町10-6 Type Sevenビル4F',
  },
  {
    name: 'Econa pilates studio 代々木上原',
    image: '/images/studios/econa-pilates-yoyogiuehara.webp',
    price: '1回 8,900円〜',
    trial: '体験レッスン 0円',
    features: ['完全マンツーマン', '完全個室', '40代〜対応', '姿勢改善特化'],
    description: '40代からの姿勢改善・下半身引き締め・肩こり腰痛ケアに特化した完全マンツーマンのマシンピラティススタジオです。完全個室で、一人ひとりに合わせたオーダーメイドのレッスンを提供しています。体験レッスンは無料です。',
    access: '小田急線・東京メトロ千代田線「代々木上原駅」徒歩圏内',
    address: '東京都渋谷区元代々木町23-11 park-yoyogiuehara #205',
  },
  {
    name: 'パーソナルマシンピラティスYUZU 代々木上原店',
    image: '/images/studios/yuzu-pilates.webp',
    price: 'お問い合わせください',
    trial: '体験レッスン あり',
    features: ['全員女性インストラクター', 'キッズスペース完備', '代々木上原駅徒歩5分', 'パーソナル'],
    description: '全員女性インストラクターによるパーソナルマシンピラティススタジオです。代々木上原駅から徒歩5分です。キッズスペース完備でお子様連れでの来店も可能です。一人ひとりに合わせたオーダーメイドのレッスンを提供します。',
    access: '小田急線・東京メトロ千代田線「代々木上原駅」徒歩5分',
    address: '東京都渋谷区上原3-1-5 ヴァルボォーレ代々木上原101',
  },
  {
    name: '3731BODYWORX',
    image: '/images/studios/3731bodyworx-yoyogiuehara.webp',
    price: '1回 8,600円〜',
    trial: '体験レッスン 8,800円',
    features: ['理学療法士・トレーナー在籍', 'マシンピラティス&筋トレ', '代々木上原駅徒歩2分', 'パーソナル'],
    description: '理学療法士・トレーナーが在籍する「整え」の専門パーソナルジムです。代々木上原駅から徒歩2分です。マシンピラティスと筋力トレーニングを組み合わせた50分のセッションで、姿勢改善や身体の不調にアプローチします。',
    access: '小田急線・東京メトロ千代田線「代々木上原駅」徒歩2分',
    address: '東京都渋谷区西原3丁目（代々木上原駅徒歩2分）',
  },
  {
    name: 'studio GOD 代々木上原',
    image: '/images/studios/studio-god-yoyogiuehara.webp',
    price: 'チケット制',
    trial: '初回体験キャンペーンあり',
    features: ['ヨガ&ピラティス', 'チケット制', '代々木上原駅徒歩1分', '入会金なし'],
    description: '代々木上原駅から徒歩1分のヨガ・ピラティススタジオです。入会金・月会費なしのチケット制で、好きな日に好きなレッスンに通える自由なスタイルです。初心者から上級者まで多彩なクラスを用意しています。',
    access: '小田急線・東京メトロ千代田線「代々木上原駅」徒歩1分',
    address: '東京都渋谷区上原1-24-13 永興ビル2F',
  },
  {
    name: 'Wellness Hub TOKYO 代々木上原',
    image: '/images/studios/wellness-hub-yoyogiuehara.webp',
    price: 'お問い合わせください',
    trial: '初回体験 3,300円',
    features: ['少人数制（最大6名）', 'ヨガ&ピラティス', '代々木上原駅徒歩1分', 'よもぎ蒸しあり'],
    description: '代々木上原駅から徒歩1分の少人数制ヨガ・ピラティススタジオです。最大6名の少人数クラスで丁寧な指導です。ピラティスだけでなく、プライベートヨガやよもぎ蒸し、ヘッドショルダーセラピーなどのウェルネスメニューも充実しています。',
    access: '東京メトロ千代田線・小田急線「代々木上原駅」徒歩1分',
    address: '東京都渋谷区西原3-13-15 フラット代々木上原B棟303',
  },
  {
    name: 'zen place pilates 下北沢スタジオ',
    officialUrl: 'https://t.felmat.net/fmcl?ak=T98993.1.K142573W.U1357808',
    image: '/images/studios/zen-place-pilates.webp',
    price: '月4回 10,450円〜',
    trial: 'マットグループ初回体験 500円（2027年1月の体験キャンペーン・通常最大3,300円）／2026-12-29公式確認',
    features: ['マット&マシン', '初心者歓迎', '下北沢駅徒歩2分', '男性利用可'],
    description: '下北沢駅から徒歩2分の好立地です。代々木上原から小田急線で1駅のアクセスです。全国展開のzen placeブランドならではの質の高いレッスンを、マットグループ・マシングループ・プライベートの3形式で提供しています。代々木上原エリアからも通いやすい人気スタジオです。',
    access: '小田急線・京王井の頭線「下北沢駅」徒歩2分（代々木上原から1駅）',
    address: '東京都世田谷区北沢2丁目26-3 Nビル 1階',
  },
  {
    name: 'the SILK 渋谷店',
    officialUrl: 'https://t.felmat.net/fmcl?ak=X10489B.1.E162842X.U1357808',
    image: '/images/studios/the-silk.webp',
    price: '月4回 15,280円〜（別途施設利用料 月700円・税込）',
    trial: '無料（50分の初回体験レッスン・グループ）',
    features: ['女性専用', 'マシンピラティス', 'グループレッスン専門', '渋谷駅徒歩2分'],
    description: '代々木上原駅周辺ではなく、渋谷駅近くの店舗です。JR渋谷駅から徒歩2分のビルの6階にある、女性専用のマシンピラティススタジオで、リフォーマーを使った50分のグループレッスンを行っています。渋谷店はグループレッスンのみで、パーソナルレッスンは受け付けていません（the SILK 公式の店舗ページ・2026年11月28日確認）。',
    access: 'JR「渋谷駅」徒歩2分（公式表記）',
    address: '東京都渋谷区神南1丁目11-1 渋谷市野ビル 6階',
  },
  {
    name: 'Dee Pilates 代々木上原店',
    officialUrl: 'https://t.afi-b.com/visit.php?a=S16521f-J540703r&p=E9887623',
    price: '月4回 33,600円（税込・マンツーマン50分）',
    trial: '無料（60分・おひとり様1回）',
    features: ['完全マンツーマン', 'マシン&マット', '男性も利用可', '代々木上原駅徒歩1分'],
    description: 'トーキョーフィットネス株式会社が運営する、マンツーマン専門のパーソナルピラティスです。50分のレッスンで、リフォーマーなどのマシンとマットを組み合わせます。個室のレンタルスタジオ（b-pilates）を使って指導します。料金は全店共通で、月1回9,900円〜月8回52,800円（税込）です（2026年11月27日 公式サイトで確認）。',
    access: '「代々木上原駅」徒歩1分',
    address: '東京都渋谷区西原3-17-4（b-pilatesの施設を利用）',
    popularPlan: {
      name: '月額会員 月4回',
      description: '50分のマンツーマンレッスンを月4回受けるプランです（1回あたり8,400円）。',
      price: '月4回 33,600円（税込）',
    },
    options: [
      '月1回 9,900円／月2回 18,800円／月8回 52,800円（税込）',
      'チケット 4回 48,400円（有効3ヶ月）〜16回 140,800円（有効6ヶ月）',
      'インストラクター指名料 1回550円〜3,300円（指名なしは追加料金なし）',
      '入会時の費用は無料体験のときに案内（公式サイトに金額の記載なし）',
      '入会時は初月分と翌月分の会費を先払い（初月会費無料のキャンペーンは2026年12月31日まで。公式の表示は12月31日までのまま・2027年1月1日確認）',
    ],
    userProfile: {
      genderRatio: '男女とも利用可（公式に「男性のお客様も多数」と記載）',
    },
    basicInfo: {
      hours: '9:00〜22:00（日曜のみ18:00まで）',
      closed: '公式サイトに記載なし',
      facilities: ['個室（レンタルスタジオ）', 'ウェア・靴下のレンタルなし'],
    },
  },
]

const faqs = [
  {
    question: '代々木八幡・代々木公園からピラティスに通えますか？',
    answer: '通えます。代々木上原駅は小田急線で隣の代々木八幡駅、千代田線の代々木公園駅と徒歩圏でつながっており、このページで比較しているスタジオはこれらの駅からも徒歩圏内です。「zen place pilates 代々木上原スタジオ」や「URBAN CLASSIC PILATES 代々木上原店」などが候補になります。代々木八幡・代々木公園エリアをお探しの方も、代々木上原のスタジオを候補に料金・体験を比較するのがおすすめです。',
  },
  {
    question: 'ピラティス初心者でも大丈夫ですか？',
    answer: '問題ありません。代々木上原エリアのピラティススタジオのほとんどが初心者向けのレッスンを用意しています。インストラクターが基礎から指導するため、運動が苦手な方でも始めやすい環境です。',
  },
  {
    question: 'マットピラティスとマシンピラティスの違いは？',
    answer: 'マットピラティスは自重を使ったエクササイズで、マシンピラティスは専用マシン（リフォーマーなど）を使ったトレーニングです。マシンは負荷を調整しやすく、初心者におすすめです。マットは場所を選ばず、自宅でも続けやすい点が特徴です。',
  },
  {
    question: '代々木上原のピラティススタジオの料金相場は？',
    answer: '代々木上原エリアのピラティススタジオの料金相場は、グループレッスン月4回で10,000円〜15,000円程度です。プライベートレッスンは1回8,000円〜10,000円が相場です。体験レッスンは無料〜5,500円と幅広く、まずは体験で試してみるのがおすすめです。',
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
    answer: 'ピラティスは体幹（コア）を鍛えることに特化したエクササイズです。ヨガは柔軟性と精神的なリラックスを重視します。ピラティスは筋力強化、ヨガは心身のバランスを整えることが主な目的です。目的に合わせてお選びください。',
  },
  {
    question: 'ピラティスで肩こりや腰痛は改善しますか？',
    answer: '改善が期待できます。ピラティスは姿勢改善に効果的で、正しい姿勢を身につけることで肩こりや腰痛の根本原因を解消できます。デスクワークが多い方や立ち仕事の方にもおすすめです。',
  },
  {
    question: 'ピラティスはどのくらいで効果が出ますか？',
    answer: 'ピラティスの効果を実感し始めるのは、2ヶ月を過ぎた頃が目安とされています。すぐに変化が表れなくても、最低2ヶ月は継続することをおすすめします。',
  },
  {
    question: 'パーソナルとグループ、どちらがおすすめですか？',
    answer: 'それぞれに利点があります。パーソナルは一人ひとりに合わせた指導で効果が出やすく、短期間で結果を出したい方におすすめです。グループは料金を抑えやすく、ほかの参加者と一緒に続けられる点が利点です。まずは体験レッスンで両方を試すことをおすすめします。',
  },
  {
    question: '代々木上原の近隣駅のスタジオも通えますか？',
    answer: 'はい、代々木上原は小田急線と東京メトロ千代田線の2路線が利用できるため、下北沢（小田急線で1駅）、代々木公園（千代田線で1駅）、代々木八幡（徒歩圏内）など近隣のスタジオにも気軽に通えます。選択肢が広がるのも代々木上原エリアの魅力です。',
  },
]

export default function YoyogiUeharaPage() {
  return (
    <>
      <FAQSchema faqs={faqs} />
      <Navigation />
      <BreadcrumbSchema items={[
        { name: 'ホーム', url: 'https://biyori-pilates.com/' },
        { name: '地域別', url: 'https://biyori-pilates.com/area/' },
        { name: '代々木上原', url: 'https://biyori-pilates.com/area/yoyogi-uehara/' },
      ]} />

      <main className="pt-20 bg-white">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-warm-50 to-warm-100 py-12 md:py-16">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="text-warm-400 text-xs mb-2">更新日 @2027年01月01日</p>
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-warm-900 mb-4">
              ピラティス代々木上原おすすめ12選<br className="hidden md:block" />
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
              <span className="text-warm-600">代々木上原</span>
            </nav>
          </div>
        </section>
        {/* 2026-10-28 自社カニバリ「代々木 ピラティス」: 代々木駅側の主ページは /area/yoyogi/ */}
        <section className="bg-white pt-6"><div className="max-w-4xl mx-auto px-6 lg:px-8"><p className="border border-warm-300 bg-warm-50 px-4 py-3 text-sm text-warm-800 leading-relaxed">🔀 このページは小田急線・東京メトロ千代田線の<strong>代々木上原駅</strong>周辺のスタジオの比較です。JR・都営大江戸線の<strong>代々木駅</strong>（南新宿・新宿駅南口側）で探す方は、代々木駅から徒歩5分以内の3店を含めて比べた<Link href="/area/yoyogi/" className="underline decoration-warm-400 hover:text-warm-900 font-medium">代々木のピラティス比較（代々木駅基準）</Link>をご覧ください（代々木上原駅とは路線も場所も異なります）。</p></div></section>
        <AreaConclusion studios={studios} areaName="代々木上原" />


        <TableOfContents areaName="代々木上原" studioNames={[...studios].sort((a,b)=>(((b as any).officialUrl||'').includes('felmat')?1:0)-(((a as any).officialUrl||'').includes('felmat')?1:0)).map((s) => s.name)} />

        {/* Introduction */}
        <section className="py-12 bg-white">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="text-warm-600 leading-relaxed mb-8">
              本ページでは、代々木上原エリアでおすすめのピラティススタジオ12選をまとめました。代々木上原駅周辺はもちろん、代々木公園・代々木八幡・下北沢など近隣エリアの人気スタジオもご紹介します。
            </p>
            <div className="bg-warm-50 border-l-4 border-warm-400 p-6 mb-8">
              <h2 className="text-lg font-bold text-warm-900 mb-4">このような方におすすめです</h2>
              <ul className="space-y-2 text-warm-700">
                <li className="flex items-start">
                  <span className="text-warm-400 mr-2">✓</span>
                  <span>代々木上原でピラティススタジオを探している</span>
                </li>
                <li className="flex items-start">
                  <span className="text-warm-400 mr-2">✓</span>
                  <span>料金やレッスン内容を比較したい</span>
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
                  <span>駅近で通いやすいスタジオがいい</span>
                </li>
                <li className="flex items-start">
                  <span className="text-warm-400 mr-2">✓</span>
                  <span>代々木公園・下北沢など近隣のスタジオも知りたい</span>
                </li>
              </ul>
            </div>
            <p className="text-warm-600 leading-relaxed">
              以下では、各スタジオの料金・体験レッスン・特徴をご紹介します。
            </p>
          </div>
        </section>

        <PriceComparisonTable studios={studios} areaName="代々木上原" />
        <AreaMarketComparison studios={studios} areaName="代々木上原" />

        {/* Studios List */}
        <section className="py-16 bg-warm-50" id="studios">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">
              代々木上原のおすすめピラティススタジオ12選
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
              代々木上原のピラティス料金相場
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
                    <td className="px-4 py-3">10,450円〜15,280円</td>
                  </tr>
                  <tr className="border-b border-warm-200 bg-warm-50">
                    <td className="px-4 py-3 font-medium">パーソナルレッスン</td>
                    <td className="px-4 py-3">1回 8,600円〜9,075円</td>
                  </tr>
                  <tr className="border-b border-warm-200">
                    <td className="px-4 py-3 font-medium">体験レッスン</td>
                    <td className="px-4 py-3">無料〜8,800円</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="text-warm-600 mt-4 text-sm leading-relaxed">
              代々木上原は商業施設やオフィスが集まる繁華街エリアのため、駅近の好立地スタジオが多く、やや高めの料金設定が目立ちます。一方で大手チェーンの進出も多いため、キャンペーンや月額通い放題プランを上手に活用すれば、実質的なコストを抑えることも可能です。近隣の代々木エリアと比較検討する方も多いので、両エリアの体験レッスンを受けてみるのも賢い選び方です。
            </p>
          </div>
        </section>

        {/* Cautions Section */}
        <section className="py-16 bg-white" id="yoyogi-hachiman">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-4 text-center">
              代々木八幡・代々木公園エリアから通うなら
            </h2>
            <p className="text-warm-600 leading-relaxed text-center mb-8 max-w-2xl mx-auto">
              代々木上原駅は、小田急線で隣の代々木八幡駅、東京メトロ千代田線の代々木公園駅と徒歩圏でつながるエリアです。「代々木八幡 ピラティス」「代々木公園 ピラティス」で探している場合も、このページで比較している代々木上原エリアのスタジオが徒歩圏内の候補になります。
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-warm-50 rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">代々木八幡から徒歩で通えるスタジオ</h3>
                <p className="text-warm-600 leading-relaxed">
                  代々木上原駅周辺のスタジオは、小田急線で1駅隣の代々木八幡駅からも徒歩圏内です。「zen place pilates 代々木上原スタジオ」（マット・マシン対応・全国他店利用可）や「URBAN CLASSIC PILATES 代々木上原店」（通い放題プランあり）は、代々木八幡方面から通う方の候補になります。最新のアクセス・営業時間は各スタジオ公式サイトでご確認ください。
                </p>
              </div>
              <div className="bg-warm-50 rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">代々木公園エリアで選ぶポイント</h3>
                <p className="text-warm-600 leading-relaxed">
                  代々木公園・代々木上原は落ち着いた住宅地で、通い放題プランやプライベート中心のスタジオが揃っています。運動習慣として週数回通いたい方は通い放題、じっくり体を整えたい方はパーソナルと、通い方に合わせて代々木上原エリアのスタジオを料金で比較するのがおすすめです。
                </p>
              </div>
            </div>
            <p className="text-center mt-8">
              <a href="#studios" className="inline-block bg-warm-800 text-white rounded-full px-6 py-3 text-sm font-medium hover:bg-warm-900 transition">代々木上原エリアのスタジオを料金で比較する</a>
            </p>
          </div>
        </section>

        <section className="py-16 bg-warm-50" id="cautions">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">
              代々木上原でスタジオを選ぶ際の注意点
            </h2>
            <div className="space-y-6">
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">小田急線・東京メトロ千代田線「代々木上原駅」からのアクセスを事前確認</h3>
                <p className="text-warm-600 leading-relaxed">
                  代々木上原エリアのスタジオは代々木上原駅周辺に集中していますが、出口や改札によって徒歩時間が変わります。初回訪問時は余裕を持って10分前に到着できるよう、事前にルートをご確認ください。代々木上原駅は複数路線が乗り入れるため、利用路線によって最適な出口が異なります。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">繁華街ならではの予約混雑に注意</h3>
                <p className="text-warm-600 leading-relaxed">
                  代々木上原は人が集まる繁華街のため、平日夜（18時〜21時）と土日午前中はレッスン予約が特に集中します。人気クラスは1週間以上前に満席になることもあります。アプリやWebで空き状況をこまめに確認し、キャンセル待ち機能があるスタジオでは積極的にご活用ください。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">入会キャンペーンの条件と最低契約期間を確認</h3>
                <p className="text-warm-600 leading-relaxed">
                  代々木上原エリアの多くのスタジオでは、初月無料や入会金無料などの魅力的なキャンペーンを実施しています。ただし、3〜6ヶ月の最低契約期間が条件になっていることが大半です。途中解約すると違約金が発生するケースもあるため、契約前に期間と条件を必ずご確認ください。月の途中入会は日割り計算になるかもご確認ください。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">近隣エリアのスタジオもあわせて比較する</h3>
                <p className="text-warm-600 leading-relaxed">
                  代々木上原エリアだけでなく、近隣の<Link href="/area/yoyogi/" className="text-warm-700 underline hover:text-warm-900">代々木</Link>、<Link href="/area/shimokitazawa/" className="text-warm-700 underline hover:text-warm-900">下北沢</Link>、<Link href="/area/sasazuka/" className="text-warm-700 underline hover:text-warm-900">笹塚</Link>エリアにもピラティススタジオがあります。通勤経路や生活圏に合わせて複数エリアのスタジオを比較すると、より自分に合ったスタジオが見つかる可能性が高まります。エリアをまたいで通い放題が使えるチェーン店もご検討ください。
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
                  <strong>代々木上原エリアの豆知識：</strong>代々木上原は仕事帰りに立ち寄る方が多いエリアです。荷物が多くなりがちなので、ロッカーの広さやシャワー設備の有無を事前に確認しておくと安心です。ウェアレンタルがあるスタジオなら手ぶらで通えて便利です。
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
                  月額1万円前後で通えるスタジオです。グループレッスンやサーキット形式で気軽に始められます。
                </p>
                <ul className="space-y-2 text-sm">
                  <li className="text-warm-700">• URBAN CLASSIC PILATES（月額8,580円〜）</li>
                  <li className="text-warm-700">• zen place pilates（月4回 10,450円〜）</li>
                  <li className="text-warm-700">• studio GOD（チケット制・入会金なし）</li>
                </ul>
              </div>
              <div className="border border-warm-200 rounded-lg p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-warm-900 mb-4">パーソナル重視</h3>
                <p className="text-warm-600 text-sm mb-4">
                  マンツーマン指導で効率よく取り組めます。姿勢改善や身体の不調にしっかり向き合いたい方におすすめです。
                </p>
                <ul className="space-y-2 text-sm">
                  <li className="text-warm-700">• Econa pilates studio（体験無料）</li>
                  <li className="text-warm-700">• PILATES YOGA &a</li>
                  <li className="text-warm-700">• 3731BODYWORX</li>
                  <li className="text-warm-700">• パーソナルマシンピラティスYUZU</li>
                </ul>
              </div>
              <div className="border border-warm-200 rounded-lg p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-warm-900 mb-4">駅近・通いやすさ</h3>
                <p className="text-warm-600 text-sm mb-4">
                  代々木上原駅から徒歩2分以内です。小田急線・千代田線からのアクセスが抜群です。
                </p>
                <ul className="space-y-2 text-sm">
                  <li className="text-warm-700">• URBAN CLASSIC PILATES（駅徒歩1分）</li>
                  <li className="text-warm-700">• studio GOD（駅徒歩1分）</li>
                  <li className="text-warm-700">• Wellness Hub TOKYO（駅徒歩1分）</li>
                  <li className="text-warm-700">• zen place pilates（駅徒歩2分）</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Nearby Area Guide */}
        <section className="py-16 bg-warm-50">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">
              代々木上原から通える近隣エリア
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white border border-warm-200 rounded-lg p-6">
                <h3 className="text-lg font-bold text-warm-900 mb-2">代々木公園・代々木八幡</h3>
                <p className="text-sm text-warm-600 mb-3">
                  千代田線で1駅です。徒歩でも約10分です。代々木公園の緑豊かな環境が魅力のエリアです。
                </p>
              </div>
              <div className="bg-white border border-warm-200 rounded-lg p-6">
                <h3 className="text-lg font-bold text-warm-900 mb-2">下北沢</h3>
                <p className="text-sm text-warm-600 mb-3">
                  小田急線で1駅です。若者に人気のカルチャータウンです。スタジオの選択肢も豊富です。
                </p>
                <p className="text-sm text-warm-700 font-medium">• zen place pilates 下北沢スタジオ</p>
              </div>
              <div className="bg-white border border-warm-200 rounded-lg p-6">
                <h3 className="text-lg font-bold text-warm-900 mb-2">渋谷</h3>
                <p className="text-sm text-warm-600 mb-3">
                  千代田線で明治神宮前経由約10分です。大手スタジオが集中するターミナル駅です。
                </p>
                <p className="text-sm text-warm-700 font-medium">• the SILK 渋谷店</p>
              </div>
            </div>
          </div>
        </section>

        {/* Frequency Guide */}
        <section className="py-16 bg-white" id="frequency">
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

        {/* Price Guide */}
        <section className="py-16 bg-warm-50" id="price-guide">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">
              予算別の料金相場
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="border-2 border-warm-300 rounded-lg p-6 text-center">
                <h3 className="text-lg font-bold text-warm-900 mb-2">予算 〜10,000円/月</h3>
                <p className="text-3xl font-bold text-warm-800 mb-4">グループ</p>
                <p className="text-sm text-warm-600 mb-4">
                  サーキット形式やグループレッスンが中心です。初心者が気軽に始められます。
                </p>
                <ul className="text-sm text-warm-700 space-y-1">
                  <li>• URBAN CLASSIC PILATES（月額8,580円〜）</li>
                  <li>• studio GOD（チケット制）</li>
                </ul>
              </div>
              <div className="border-2 border-warm-500 rounded-lg p-6 text-center bg-warm-50">
                <div className="inline-block bg-warm-800 text-white text-xs px-3 py-1 rounded-full mb-2">人気</div>
                <h3 className="text-lg font-bold text-warm-900 mb-2">予算 10,000〜15,000円/月</h3>
                <p className="text-3xl font-bold text-warm-800 mb-4">月4回</p>
                <p className="text-sm text-warm-600 mb-4">
                  マシン完備の大手スタジオです。zen place pilates はグループ・プライベートを選べます。the SILK 渋谷店はグループレッスンのみ、URBAN CLASSIC PILATES はサーキット形式です（各公式サイト・2026年10月確認）。
                </p>
                <ul className="text-sm text-warm-700 space-y-1">
                  <li>• zen place pilates（月4回 10,450円〜）</li>
                  <li>• URBAN CLASSIC PILATES（通い放題 12,980円）</li>
                  <li>• the SILK（月4回 15,280円〜）</li>
                </ul>
              </div>
              <div className="border-2 border-warm-300 rounded-lg p-6 text-center">
                <h3 className="text-lg font-bold text-warm-900 mb-2">予算 30,000円〜/月</h3>
                <p className="text-3xl font-bold text-warm-800 mb-4">パーソナル</p>
                <p className="text-sm text-warm-600 mb-4">
                  完全プライベートレッスンです。短期集中で成果を目指したい方向けです。
                </p>
                <ul className="text-sm text-warm-700 space-y-1">
                  <li>• Econa pilates（1回 8,900円〜）</li>
                  <li>• &a アンドエー（1回 約9,075円〜）</li>
                  <li>• 3731BODYWORX（1回 8,600円〜）</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* How to Choose */}
        <section className="py-16 bg-white" id="how-to-choose">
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
                  代々木上原エリアの料金相場は、グループレッスン月4回で10,000円〜15,000円程度、パーソナルは1回8,000円〜10,000円程度です。無理なく継続できる予算を決めることをおすすめします。料金だけでなく、入会金やレンタル料などもご確認ください。長く続けるためには、金銭的な負担が少ないことも大切です。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <div className="flex items-center mb-4">
                  <span className="bg-warm-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">3</span>
                  <h3 className="text-xl font-bold text-warm-900">体験レッスンに行く</h3>
                </div>
                <p className="text-warm-600 leading-relaxed">
                  気になるスタジオを2-3つピックアップしたら、必ず体験レッスンに行くことをおすすめします。スタジオの雰囲気、インストラクターとの相性、設備の充実度などは実際に行ってみないとわかりません。代々木上原エリアでは無料〜5,500円程度で体験レッスンを提供しているスタジオが多いので、体験レッスンをご利用ください。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <div className="flex items-center mb-4">
                  <span className="bg-warm-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">4</span>
                  <h3 className="text-xl font-bold text-warm-900">通いやすさを確認する</h3>
                </div>
                <p className="text-warm-600 leading-relaxed">
                  通いにくい場所にあるスタジオは、継続が難しくなります。代々木上原は小田急小田原線と東京メトロ千代田線が利用でき、渋谷・新宿・表参道からのアクセスも良好です。閑静な住宅街で落ち着いた雰囲気のエリアです。駅から近いスタジオを選ぶと、仕事帰りや買い物ついでにも通えて便利です。
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-16 bg-warm-50" id="faq">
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
        <section className="py-16 bg-white" id="summary">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-6 text-center">
              まとめ
            </h2>
            <p className="text-warm-600 leading-relaxed mb-6">
              本ページでは、代々木上原のおすすめピラティススタジオについてご紹介しました。
            </p>
            <p className="text-warm-600 leading-relaxed mb-6">
              代々木上原は小田急線と千代田線が利用できる便利な立地で、駅徒歩1〜5分圏内に多くのピラティススタジオが集まっています。さらに代々木公園や下北沢、渋谷など近隣エリアまで足を伸ばせば、グループレッスンからパーソナルまで、自分に合ったスタイルで始められるのが魅力です。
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
              初回限定の体験レッスン無料〜5,500円です。<br />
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
              <AreaModifierSections studios={studios} areaName="代々木上原" />
      </main>
        {/* boost-nav-202606 */}
        <section className="py-12 bg-white">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <div className="bg-warm-50 border border-warm-200 rounded-lg p-6">
              <h2 className="text-lg font-bold text-warm-900 mb-3">📍 近隣エリア・料金データで比較する</h2>
              <p className="text-warm-600 text-sm mb-4">通勤・生活圏のスタジオもあわせて比べると、自分に合った1校が見つかりやすくなります。</p>
              <div className="flex flex-wrap gap-3">
                <Link href="/area/yoyogi/" className="inline-block bg-white border border-warm-200 rounded-full px-4 py-2 text-sm text-warm-700 hover:border-warm-400 hover:text-warm-900 transition">代々木</Link>
                <Link href="/area/shimokitazawa/" className="inline-block bg-white border border-warm-200 rounded-full px-4 py-2 text-sm text-warm-700 hover:border-warm-400 hover:text-warm-900 transition">下北沢</Link>
                <Link href="/area/shibuya/" className="inline-block bg-white border border-warm-200 rounded-full px-4 py-2 text-sm text-warm-700 hover:border-warm-400 hover:text-warm-900 transition">渋谷</Link>
                <Link href="/area/sasazuka/" className="inline-block bg-white border border-warm-200 rounded-full px-4 py-2 text-sm text-warm-700 hover:border-warm-400 hover:text-warm-900 transition">笹塚</Link>
                <Link href="/articles/pilates-ryokin-hakusho/" className="inline-block bg-white border border-warm-200 rounded-full px-4 py-2 text-sm text-warm-700 hover:border-warm-400 hover:text-warm-900 transition">全国ピラティス料金白書2026</Link>
              </div>
            </div>
          </div>
        </section>


      {/* AIスタジオ相談（遅延ロード・エリア自動セット） */}
      <ConsultantSection areaKey="yoyogi-uehara" areaName="代々木上原" />

      {/* g1-link-202609 */}

      <div className="my-8 bg-white border border-warm-200 p-5">

        <p className="text-xs text-warm-400 uppercase tracking-[0.15em] mb-2">店舗別ガイド</p>

        <p className="text-sm text-warm-700 font-light leading-relaxed mb-3">このエリアの店舗別に料金・体験レッスン・アクセスを整理した詳細ページがあります。</p>

        <div className="flex flex-wrap gap-2">

          <Link href="/brands/the-silk-shibuya/" className="text-xs text-warm-800 border border-warm-300 bg-white px-3 py-1.5 hover:border-warm-500 transition-colors">the SILK 渋谷店の料金・体験を見る</Link>

        </div>

      </div>


      <RelatedAreas currentSlug="yoyogi-uehara" />
      <SiteFooter />
      <Script src="https://unpkg.com/lucide@latest" strategy="lazyOnload" />
    </>
  )
}

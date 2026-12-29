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
  alternates: { canonical: 'https://biyori-pilates.com/area/jiyugaoka/' },
  title: '自由が丘のピラティス7社を比較｜無料体験4社・月額最安10,450円〜',
  description: '自由が丘エリアでおすすめのピラティススタジオを料金・無料体験・マシン対応で比較しています。初心者向けの選び方、駅近スタジオ、体験レッスンの有無までわかります。',
  keywords: 'ピラティス,自由が丘,東京,スタジオ,おすすめ,マシンピラティス,体験レッスン,料金,比較',
}

const studios = [
  {
    name: 'zen place pilates 自由が丘 第1スタジオ',
    officialUrl: 'https://t.felmat.net/fmcl?ak=T98993.1.K142573W.U1357808',
    image: '/images/studios/zen-place-pilates.webp',
    price: '月4回 10,450円〜',
    trial: 'マットグループ初回体験 500円（2027年1月の体験キャンペーン・通常最大3,300円）／2026-12-29公式確認',
    features: ['自由が丘駅徒歩2分', '男性利用可', 'マット&マシン', '2スタジオ展開'],
    description: 'ピラティス専門の大手スタジオです。自由が丘駅から徒歩2分です。自由が丘エリアに第1・第2（奥沢）の2スタジオを展開しており、予約が取りやすくなっています。マットグループ・マシングループ・プライベートの3タイプです。全国150店舗以上で他店利用可能です。',
    access: '東急東横線・大井町線「自由が丘駅」徒歩2分',
    address: '東京都目黒区自由が丘2-9-15 中村ビル B1F',
    popularPlan: {
      name: 'フリープラン（マットグループ）',
      description: 'マットグループレッスン通い放題です。全国店舗で他店利用可能です。',
      price: '月額 16,940円（税込）',
    },
    options: [
      '月4回プラン（10,450円〜）',
      'マシングループ体験（3,000円）',
      'プライベートレッスン（体験 9,900円）',
      '第2スタジオ（奥沢）との併用可',
    ],
    userProfile: {
      ageRange: '20代〜50代が中心',
      purpose: ['姿勢改善', '体幹強化', 'リフレッシュ', '健康維持'],
    },
    basicInfo: {
      hours: '平日 7:00〜21:00 / 土日祝 7:00〜18:00',
      closed: '不定休',
      facilities: ['リフォーマー', 'マット', 'ロッカー', '更衣室', 'Wi-Fi'],
    },
  },
  {
    name: 'the SILK 自由が丘店',
    officialUrl: 'https://t.felmat.net/fmcl?ak=X10489B.1.E162842X.U1357808',
    image: '/images/studios/the-silk.webp',
    price: '月3回 13,280円〜（別途施設利用料 月700円・税込）',
    trial: '体験レッスン 無料',
    features: ['女性専用', '自由が丘駅徒歩4分', '手ぶらで体験可能', '音楽レッスン'],
    description: '女性専用マシンピラティススタジオです。自由が丘駅から徒歩4分です。音楽のリズムに合わせた独自のレッスンスタイルで初心者でも楽しく続けられます。手ぶらで体験可能です（ウェア・タオル無料貸出）。体験者の約8割がピラティス未経験者です。',
    access: '東急東横線・大井町線「自由が丘駅」徒歩4分',
    address: '東京都目黒区自由が丘2-17-10 HALEMA’O JIYUGAOKA 2階',
    popularPlan: {
      name: 'Standard4（月4回）',
      description: '女性専用マシンピラティス月4回です。音楽に合わせた楽しいレッスンです。',
      price: '月4回 15,280円（税込）',
    },
    options: [
      'Light3（月3回 13,280円）',
      'Full（毎日1回 22,280円）',
      'Full Day（19,280円）',
      '体験・入会金・登録手数料 無料キャンペーンあり',
    ],
    userProfile: {
      ageRange: '20代〜40代が中心',
      genderRatio: '女性100%（女性専用）',
      purpose: ['ボディメイク', '姿勢改善', 'ダイエット', 'リフレッシュ'],
    },
    basicInfo: {
      hours: '7:30〜21:00',
      closed: '年末年始（12/29〜1/3）',
      facilities: ['リフォーマーマシン', '更衣室', 'ロッカー', 'パウダールーム', 'ウォーターサーバー'],
    },
  },
  {
    name: 'ピラティスミラー 自由が丘',
    image: '/images/studios/pilates-mirror.webp',
    price: '月6回 12,100円',
    trial: '体験レッスン 0円',
    features: ['コナミ運営', '天井ミラー', '30分レッスン', '月6回12,100円'],
    description: 'コナミスポーツ運営のマシンピラティススタジオです。天井に設置した鏡で自分の動きを確認しながらレッスンです。1レッスン30分で効率的です。月6回12,100円の手頃な料金設定です。グループ・プライベートに対応しています。',
    access: '東急東横線・大井町線「自由が丘駅」周辺',
    address: '東京都目黒区自由が丘エリア（詳細は公式サイトでご確認ください）',
    popularPlan: {
      name: '月会費プラン（月6回）',
      description: '30分のマシンピラティス月6回です。天井ミラーでフォーム確認です。',
      price: '月6回 11,000円（税込）',
    },
    options: [
      '7回目以降 追加1回1,100円',
      'プライベート30分（4,400円）',
      'プライベート50分（6,600円）',
      '入会金 11,000円',
    ],
    userProfile: {
      ageRange: '20代〜50代が中心',
      purpose: ['姿勢改善', '運動不足解消', 'ボディメイク', '体幹強化'],
    },
    basicInfo: {
      hours: '公式サイトでご確認ください',
      closed: '不定休',
      facilities: ['リフォーマーマシン', '天井ミラー', 'フィッティングルーム（カーテン仕切り）', '荷物置きBOX（鍵なし）'],
    },
  },
  {
    name: '自由が丘ピラティススタジオ',
    image: '/images/studios/jiyugaoka-pilates.webp',
    price: 'パーソナル 1回 8,800円〜',
    trial: '体験レッスンあり',
    features: ['全マシン完備', '託児サービス', '少人数制', 'パーソナル充実'],
    description: '自由が丘で唯一の全ピラティスマシン完備スタジオです。リフォーマー・キャデラック・チェア・バレルすべてを備え、体の状態や目標に応じた質の高いトレーニングを提供しています。託児サービスもあり子連れ可能です。武蔵小山にも店舗展開しています。',
    access: '東急東横線・大井町線「自由が丘駅」周辺',
    address: '東京都目黒区自由が丘エリア（詳細は公式サイトでご確認ください）',
    popularPlan: {
      name: 'パーソナルレッスン',
      description: '全マシン完備のパーソナルピラティスです。一人ひとりに合わせたオーダーメイドです。',
      price: '1回 8,800円〜（税込）',
    },
    options: [
      'グループレッスン',
      '託児サービス',
      '武蔵小山店との併用可',
      '回数券プランあり',
    ],
    userProfile: {
      ageRange: '20代〜50代が中心',
      purpose: ['産後ケア', '姿勢改善', 'リハビリ', '体幹強化'],
    },
    basicInfo: {
      hours: '公式サイトでご確認ください',
      closed: '不定休',
      facilities: ['リフォーマー', 'キャデラック', 'チェア', 'バレル', '託児スペース'],
    },
  },
  {
    name: 'Dr.ピラティス 自由が丘店',
    officialUrl: 'https://t.felmat.net/fmcl?ak=Z11979O.1.Z164554L.U1357808',
    image: '/images/studios/dr-pilates.webp',
    price: '月4回(45分) 29,700円〜 / 月4回(60分) 39,600円〜',
    trial: '体験トレーニング 無料（入会金も0円・公式の店舗ページ表示・2026年10月23日確認）',
    features: ['マンツーマン（パーソナル）', 'マシン・マット両対応', '医師推奨パーソナルジムNo.1受賞'],
    description: '医師推奨のパーソナルジム受賞歴を持つDr.トレーニング系列のパーソナルピラティススタジオです。マシン・マット両対応のマンツーマン指導で、姿勢改善やボディメイクを目指せます。自由が丘エリアです（詳細は公式サイト参照）。',
    access: '自由が丘エリア（詳細は公式サイト参照）',
    address: '東京都（詳細は公式サイト参照）',
  },
  {
    // 2026-12-02 追加。値はすべて公式 https://lalaaasha.jp/studio/p_jiyugaoka/ と料金ページ https://lalaaasha.jp/pilates/price-pilates/ （2026-12-02 確認）。もしも 5708 は 12/4 に提携中を確認しアフィリエイトリンクに差し替え
    name: 'LaLa Pilates 自由が丘',
    // 2026-12-04 もしも 5708（Lala Mellow＝LaLa Pilates・12/4 提携中を確認）の自由テキスト pl_id=73591 を発行どおり設置。計測URLは開いていない
    officialUrl: 'https://af.moshimo.com/af/c/click?a_id=5939233&p_id=5708&pc_id=15777&pl_id=73591',
    trialSource: { url: 'https://lalaaasha.jp/pilates/price-pilates/', checkedAt: '2026-12-02' },
    image: '/images/studios/lala-pilates.webp',
    price: 'マンスリー3（月3回）11,275円／マンスリー4（月4回）13,640円（税込・1店舗利用）',
    priceList: ['初回体験 0円（通常1,000円・初回限定）', 'マンスリー：月3回 11,275円／月4回 13,640円／月6回 18,260円（税込）', 'プライベート1回付き：月3回＋P1 20,075円／月4回＋P1 22,440円／月6回＋P1 27,060円（税込）'],
    trial: '初回体験 0円（通常1,000円・初回限定／2026-12-02公式確認）',
    features: ['マシンピラティス', 'リフォーマー', '少人数制グループ', '女性のためのスタジオ（公式表記）', '自由が丘駅正面口徒歩3分'],
    description: 'リフォーマー（マシン）を使う少人数制のピラティススタジオです。公式サイトでは「女性のためのピラティススタジオ」と案内されています。レッスンはBeginner・Stretch・Basic・Body Control・Style Up・Hip & Legの6種類です。料金はマンスリー会員（1店舗・全営業日）の月3回11,275円・月4回13,640円・月6回18,260円（税込）で、初回体験は0円（通常1,000円）です。旧ドメイン lalamellow.jp（LALA MELLOW）は2026年12月2日時点でLaLa Pilatesの公式ページへ転送されています（公式サイト 2026年12月2日確認）。',
    access: '東急東横線「自由が丘」駅正面口から徒歩3分',
    address: '〒152-0035 東京都目黒区自由が丘2-9-15 ユレカビルB1',
    popularPlan: {
      name: 'マンスリー4（月4回）',
      description: '1店舗の全営業日に月4回受講できるマンスリー会員のプランです。毎月1回分のみ翌月へ自動で繰り越せます（公式の料金ページ）。',
      price: '月4回 13,640円（税込）',
    },
    options: [
      '入会金 10,000円・事務手数料 5,500円（税込）※体験当日の入会で0円',
      '1回券 4,125円（税込・非月会費会員）',
      'プライベートレッスン1回券 11,550円（税込・非月会費会員）',
      'プライベート1回付きプラン（月20,075円〜・税込）',
      'レンタル：公式サイトに記載なし（持ち物は動きやすいウェア・タオル・靴下・飲み物）',
    ],
    userProfile: {
      genderRatio: '女性専用（公式表記「女性のためのピラティススタジオ」）',
      purpose: ['姿勢改善', '体幹強化', '柔軟性向上', 'ボディメイク'],
    },
    basicInfo: {
      hours: '平日 10:00-13:00/18:00-21:00／土日祝 10:00-15:00',
      closed: '毎週木曜日',
      facilities: ['リフォーマー'],
    },
  },
  {
    // 2026-12-25 掲載依頼（相互リンク了承済み・店舗からの返信 12/25）。値は店舗の連絡と公式 https://personal-gym-lea.com/price/ （2026-12-25 確認）
    name: 'パーソナルジム＆ピラティスLea 自由が丘店',
    officialUrl: 'https://personal-gym-lea.com/',
    trialSource: { url: 'https://personal-gym-lea.com/price/', checkedAt: '2026-12-25' },
    image: '/images/studios/lea-jiyugaoka.webp',
    price: '都度払い 45分 7,200円／60分 8,900円、月4回 45分 26,400円／60分 32,000円（税込）',
    priceList: [
      '体験トレーニング：3,400円（70〜80分・当日にコースへ入会すると無料）',
      '都度払い：45分 7,200円／60分 8,900円／90分 13,300円（90分はストレッチ30分を含む）',
      '月額プラン 45分：月2回 13,800円／月4回 26,400円／月8回 48,000円',
      '月額プラン 60分：月2回 17,200円／月4回 32,000円／月8回 60,800円',
      '回数券：60分 3回 25,500円／5回 40,000円／10回 76,000円、45分 8回 52,800円（有効期限6か月）',
      '入会金：35,600円 → 今なら0円（2026年12月25日時点の公式表示）',
    ],
    trial: '体験トレーニング 3,400円（70〜80分・税込。当日にコースへ入会すると無料）',
    features: ['マンツーマン', 'マシンピラティス', '月会費なしの都度払いあり', '自由が丘駅南口徒歩30秒', '男女利用可'],
    description: 'パーソナルトレーニングとマシンピラティスを、マンツーマンで受けられるジムです。ピラティスではタワー付きリフォーマーやチェアを使い、料金はパーソナルトレーニングと同じです。月会費なしの都度払いのほか、月額プランと回数券があります。マットピラティスやペアストレッチも行っています。',
    access: '東急東横線・大井町線「自由が丘駅」南口から徒歩30秒',
    address: '〒152-0035 東京都目黒区自由が丘1丁目9-4 ホワイトビル3階',
    popularPlan: {
      name: '回数券（アフターコース・60分）',
      description: '公式サイトで「1番人気のコース」と案内されている回数券です。3回・5回・10回から選べて、有効期限は6か月です。',
      price: '3回 25,500円／5回 40,000円／10回 76,000円（税込）',
    },
    options: [
      '指名料 1,100円〜1,650円（税込）',
      '初回体験時限定の回数券（60分 3回 21,000円／5回 33,000円／10回 64,000円・税込・利用は1回のみ）',
    ],
    userProfile: {
      genderRatio: '男女利用可',
      purpose: ['姿勢改善', 'ボディメイク', '健康維持'],
    },
    basicInfo: {
      hours: '7:45〜22:00',
      closed: '年中無休',
      closedVerified: true,
      facilities: ['タワー付きリフォーマー', 'チェア'],
    },
  },
]

const faqs = [
  {
    question: 'ピラティス初心者でも大丈夫ですか？',
    answer: '問題ありません。自由が丘エリアのスタジオはほとんどが初心者歓迎です。the SILKは体験者の約8割がピラティス未経験者です。',
  },
  {
    question: 'マットピラティスとマシンピラティスの違いは？',
    answer: 'マットは自重エクササイズ、マシンはリフォーマー等の専用マシンを使用しています。マシンは負荷調整しやすく初心者におすすめです。自由が丘はマシン対応スタジオが充実しています。',
  },
  {
    question: '自由が丘のピラティスの料金相場は？',
    answer: '当サイト掲載店のうち、公式サイトで料金を確認できた店舗のグループ月4回は10,450円〜15,280円（zen place pilates 自由が丘 第1スタジオ（マット）・the SILK 自由が丘店・2026年10月確認）です。ピラティスミラーは月6回12,100円と割安です。zen placeが月4回10,450円〜で最もリーズナブルです。',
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
    answer: '動きやすい服装と飲み物があれば問題ありません。the SILKは手ぶらで体験可能です（ウェア・タオル無料貸出）。',
  },
  {
    question: '男性でも通えるスタジオはありますか？',
    answer: 'zen place自由が丘と、パーソナルジム＆ピラティスLea 自由が丘店は男性も通えます。ピラティスミラー（18歳以上の女性専用）とthe SILKは女性専用です。',
  },
  {
    question: '子連れで通えるスタジオはありますか？',
    answer: '自由が丘ピラティススタジオは託児サービスがあり子連れ可能です。産後のボディケアプログラムも充実しています。',
  },
  {
    question: '短時間で効果的なスタジオは？',
    answer: 'ピラティスミラーは1レッスン30分で効率的です。コナミスポーツ運営で安心です。月6回12,100円の料金設定です。',
  },
  {
    question: 'ピラティスはどのくらいで効果が出ますか？',
    answer: '2ヶ月を過ぎた頃から効果を実感される方が多くなっています。最低2ヶ月は継続することをおすすめします。',
  },
]

export default function JiyugaokaPage() {
  return (
    <>
      <FAQSchema faqs={faqs} />
      <Navigation />
      <BreadcrumbSchema items={[
        { name: 'ホーム', url: 'https://biyori-pilates.com/' },
        { name: '地域別', url: 'https://biyori-pilates.com/area/' },
        { name: '自由が丘', url: 'https://biyori-pilates.com/area/jiyugaoka/' },
      ]} />

      <main className="pt-20 bg-white">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-warm-50 to-warm-100 py-12 md:py-16">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="text-warm-400 text-xs mb-2">更新日 @2026年12月26日</p>
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-warm-900 mb-4">
              ピラティス自由が丘おすすめ7選<br className="hidden md:block" />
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
              <span className="text-warm-600">自由が丘</span>
            </nav>
          </div>
        </section>

        <TableOfContents areaName="自由が丘" studioNames={[...studios].sort((a,b)=>(((b as any).officialUrl||'').includes('felmat')?1:0)-(((a as any).officialUrl||'').includes('felmat')?1:0)).map((s) => s.name)} />

        {/* Introduction */}
        <section className="py-12 bg-white">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="text-warm-600 leading-relaxed mb-8">
              本ページでは、自由が丘エリアでおすすめのピラティススタジオ7選をまとめました。
            </p>
            <div className="bg-warm-50 border-l-4 border-warm-400 p-6 mb-8">
              <h2 className="text-lg font-bold text-warm-900 mb-4">このような方におすすめです</h2>
              <ul className="space-y-2 text-warm-700">
                <li className="flex items-start">
                  <span className="text-warm-400 mr-2">✓</span>
                  <span>自由が丘でピラティススタジオを探している</span>
                </li>
                <li className="flex items-start">
                  <span className="text-warm-400 mr-2">✓</span>
                  <span>マシンピラティスを体験してみたい</span>
                </li>
                <li className="flex items-start">
                  <span className="text-warm-400 mr-2">✓</span>
                  <span>無料体験やお手頃な体験レッスンを受けたい</span>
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

        <PriceComparisonTable studios={studios} areaName="自由が丘" />

        {/* Studios List */}
        <section className="py-16 bg-warm-50" id="studios">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">
              自由が丘のおすすめピラティススタジオ7選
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
              自由が丘のピラティス料金相場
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
                    <td className="px-4 py-3">1回 7,200円〜（45分）</td>
                  </tr>
                  <tr className="border-b border-warm-200">
                    <td className="px-4 py-3 font-medium">体験レッスン</td>
                    <td className="px-4 py-3">無料〜3,400円</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="text-warm-600 mt-4 text-sm leading-relaxed">
              自由が丘は落ち着いた住環境が魅力のエリアで、プライベートレッスンやセミパーソナルなど少人数制を重視したスタジオが多い傾向です。1回あたりの単価はやや高めですが、その分インストラクターの質や設備にこだわったスタジオが揃っています。近隣の中目黒エリアと比較検討する方も多いので、両エリアの体験レッスンを受けてみるのも賢い選び方です。
            </p>
          </div>
        </section>

        {/* Cautions Section */}
        <section className="py-16 bg-warm-50" id="cautions">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">
              自由が丘でスタジオを選ぶ際の注意点
            </h2>
            <div className="space-y-6">
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">東急東横線・大井町線「自由が丘駅」からのアクセスを事前確認</h3>
                <p className="text-warm-600 leading-relaxed">
                  自由が丘エリアのスタジオは自由が丘駅周辺に集中していますが、出口や改札によって徒歩時間が変わります。初回訪問時は余裕を持って10分前に到着できるよう、事前にルートをご確認ください。自由が丘駅は複数路線が乗り入れるため、利用路線によって最適な出口が異なります。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">少人数制スタジオは早めの予約がカギ</h3>
                <p className="text-warm-600 leading-relaxed">
                  自由が丘は少人数制やプライベートレッスンを重視するスタジオが多く、1クラスの定員が少ないため予約が早く埋まりがちです。特にマシンピラティスは定員4〜8名のスタジオが主流なので、希望の時間帯があれば早めのご予約をおすすめします。キャンセル待ち制度のあるスタジオを選ぶと安心です。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">入会キャンペーンの条件と最低契約期間を確認</h3>
                <p className="text-warm-600 leading-relaxed">
                  自由が丘エリアの多くのスタジオでは、初月無料や入会金無料などの魅力的なキャンペーンを実施しています。ただし、3〜6ヶ月の最低契約期間が条件になっていることが大半です。途中解約すると違約金が発生するケースもあるため、契約前に期間と条件を必ずご確認ください。月の途中入会は日割り計算になるかもご確認ください。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">近隣エリアのスタジオもあわせて比較する</h3>
                <p className="text-warm-600 leading-relaxed">
                  自由が丘エリアだけでなく、近隣の<Link href="/area/nakameguro/" className="text-warm-700 underline hover:text-warm-900">中目黒</Link>、<Link href="/area/futakotamagawa/" className="text-warm-700 underline hover:text-warm-900">二子玉川</Link>、<Link href="/area/musashikoyama/" className="text-warm-700 underline hover:text-warm-900">武蔵小山</Link>エリアにもピラティススタジオがあります。通勤経路や生活圏に合わせて複数エリアのスタジオを比較すると、より自分に合ったスタジオが見つかる可能性が高まります。エリアをまたいで通い放題が使えるチェーン店もご検討ください。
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
                  <strong>自由が丘エリアの豆知識：</strong>自由が丘は美意識の高い方が多いエリアで、レッスン後にそのままカフェやショッピングに行く方もいます。着替えやメイク直しのセットを持参しておくと、レッスン後の時間も有効活用できます。おしゃれなウェアで通う方も多いのが自由が丘の特徴です。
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
                  月額1万円台で通えるスタジオです。
                </p>
                <ul className="space-y-2 text-sm">
                  <li className="text-warm-700">• zen place（月4回 10,450円〜）</li>
                  <li className="text-warm-700">• ピラティスミラー（月6回 12,100円）</li>
                </ul>
              </div>
              <div className="border border-warm-200 rounded-lg p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-warm-900 mb-4">女性専用</h3>
                <p className="text-warm-600 text-sm mb-4">
                  女性だけの安心空間です。
                </p>
                <ul className="space-y-2 text-sm">
                  <li className="text-warm-700">• the SILK（月3回 13,280円〜）</li>
                </ul>
              </div>
              <div className="border border-warm-200 rounded-lg p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-warm-900 mb-4">子連れ可</h3>
                <p className="text-warm-600 text-sm mb-4">
                  託児サービスありのスタジオです。
                </p>
                <ul className="space-y-2 text-sm">
                  <li className="text-warm-700">• 自由が丘ピラティススタジオ（全マシン完備）</li>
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
                <h3 className="text-lg font-bold text-warm-900 mb-2">予算 〜12,000円</h3>
                <p className="text-3xl font-bold text-warm-800 mb-4">月4〜6回</p>
                <p className="text-sm text-warm-600 mb-4">
                  グループレッスンが中心です。
                </p>
                <ul className="text-sm text-warm-700 space-y-1">
                  <li>• zen place（10,450円〜/月4回）</li>
                  <li>• ピラティスミラー（12,100円/月6回）</li>
                </ul>
              </div>
              <div className="border-2 border-warm-500 rounded-lg p-6 text-center bg-warm-50">
                <div className="inline-block bg-warm-800 text-white text-xs px-3 py-1 rounded-full mb-2">人気</div>
                <h3 className="text-lg font-bold text-warm-900 mb-2">予算 13,000〜15,000円</h3>
                <p className="text-3xl font-bold text-warm-800 mb-4">月3〜4回</p>
                <p className="text-sm text-warm-600 mb-4">
                  マシン専門スタジオです。
                </p>
                <ul className="text-sm text-warm-700 space-y-1">
                  <li>• the SILK（13,280円〜）</li>
                </ul>
              </div>
              <div className="border-2 border-warm-300 rounded-lg p-6 text-center">
                <h3 className="text-lg font-bold text-warm-900 mb-2">予算 7,200円〜/回</h3>
                <p className="text-3xl font-bold text-warm-800 mb-4">パーソナル</p>
                <p className="text-sm text-warm-600 mb-4">
                  完全オーダーメイドです。
                </p>
                <ul className="text-sm text-warm-700 space-y-1">
                  <li>• パーソナルジム＆ピラティスLea（45分 7,200円〜/回）</li>
                  <li>• 自由が丘ピラティススタジオ（8,800円〜/回）</li>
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
                  ダイエット、姿勢改善、体幹強化、産後ケアなど目的によって最適なスタジオは変わります。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <div className="flex items-center mb-4">
                  <span className="bg-warm-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">2</span>
                  <h3 className="text-xl font-bold text-warm-900">予算を決める</h3>
                </div>
                <p className="text-warm-600 leading-relaxed">
                  自由が丘の掲載店のうち、公式サイトで料金を確認できた店舗のグループ月4回は10,450円〜15,280円（zen place pilates 自由が丘 第1スタジオ（マット）・the SILK 自由が丘店・2026年10月確認）です。入会金やキャンペーンもご確認ください。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <div className="flex items-center mb-4">
                  <span className="bg-warm-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">3</span>
                  <h3 className="text-xl font-bold text-warm-900">体験レッスンに行く</h3>
                </div>
                <p className="text-warm-600 leading-relaxed">
                  the SILK・Dr.ピラティス・ピラティスミラー・LaLa Pilatesは体験0円です。zen placeのマットグループは500円（2027年1月のキャンペーン価格）、パーソナルジム＆ピラティスLeaは3,400円（当日にコースへ入会すると無料）で体験できます。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <div className="flex items-center mb-4">
                  <span className="bg-warm-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">4</span>
                  <h3 className="text-xl font-bold text-warm-900">通いやすさを確認する</h3>
                </div>
                <p className="text-warm-600 leading-relaxed">
                  自由が丘は東急東横線・大井町線の2路線が利用可能です。zen placeは駅徒歩2分、the SILKは徒歩4分とアクセス良好です。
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
              本ページでは、自由が丘エリアのおすすめピラティススタジオについてご紹介しました。
            </p>
            <p className="text-warm-600 leading-relaxed mb-6">
              本ページでは、自由が丘にあるピラティススタジオから選んだスタジオを掲載しています。スタジオ選びの際の候補としてご活用ください。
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
              初回限定の体験レッスンは無料〜3,400円です。<br />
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
      <ConsultantSection areaKey="jiyugaoka" areaName="自由が丘" />

      {/* g1-link-202609 */}

      <div className="my-8 bg-white border border-warm-200 p-5">

        <p className="text-xs text-warm-400 uppercase tracking-[0.15em] mb-2">店舗別ガイド</p>

        <p className="text-sm text-warm-700 font-light leading-relaxed mb-3">このエリアの店舗別に料金・体験レッスン・アクセスを整理した詳細ページがあります。</p>

        <div className="flex flex-wrap gap-2">

          <Link href="/brands/the-silk-jiyugaoka/" className="text-xs text-warm-800 border border-warm-300 bg-white px-3 py-1.5 hover:border-warm-500 transition-colors">the SILK 自由が丘店の料金・体験を見る</Link>

        </div>

      </div>


      <RelatedAreas currentSlug="jiyugaoka" />
      <SiteFooter />
      <Script src="https://unpkg.com/lucide@latest" strategy="lazyOnload" />
    </>
  )
}

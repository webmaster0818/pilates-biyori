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
  alternates: { canonical: 'https://biyori-pilates.com/area/nagatacho/' },
  title: 'ピラティス永田町おすすめ5選人気スタジオの料金プランの比較',
  description: '永田町エリアのおすすめピラティススタジオ5選を比較しています。zen place pilates、the SILK、ピラティススタジオnoa、Lume、STUDIO IVYなど実在スタジオの料金・体験レッスン・アクセスを詳しくご案内します。グループ・女性専用・完全パーソナルまでです。',
  keywords: 'ピラティス,永田町,赤坂,赤坂見附,千代田区,東京,スタジオ,おすすめ,マシンピラティス,体験レッスン,料金,比較,zen place pilates,the SILK,noa,Lume,STUDIO IVY',
}

const studios = [
  {
    name: 'zen place pilates 赤坂',
    officialUrl: 'https://t.felmat.net/fmcl?ak=T98993.1.K142573W.U1357808',
    image: '/images/studios/zen-place-pilates.webp',
    price: '月4回 10,450円〜',
    trial: 'マットグループ初回体験 500円（2027年1月の体験キャンペーン・通常最大3,300円）／2026-12-29公式確認',
    features: ['全国150店舗他店利用', '男性利用可', '駅徒歩3分', 'マットグループ体験500円（2027年1月のキャンペーン価格）'],
    description: '全国150店舗以上を展開する大手ピラティススタジオ「zen place pilates」の赤坂店です。赤坂見附駅10番出口から徒歩3分で、永田町からも好アクセスです。月4回10,450円〜のリーズナブルな料金設定で、マットグループ体験は500円（2027年1月のキャンペーン価格）と気軽にお試し可能です。男性も利用可能です。全国の店舗を他店利用できるため、出張先や旅行先でもピラティスを継続できます。',
    access: '東京メトロ「赤坂見附駅」10番出口徒歩3分（永田町駅の隣駅）',
    address: '東京都港区赤坂3丁目7-13 HMビル 5階',
    popularPlan: {
      name: 'グループレッスン月4回',
      description: '全国150店舗で他店利用可能なグループレッスンです。月4回から始められるスタンダードプランです。',
      price: '月4回 10,450円〜（税込）',
    },
    options: [
      'マットグループ月4回（10,450円）',
      'マシングループ月4回（15,400円）', 'プライベート月4回（38,280円）',
      '全国150店舗他店利用可能',
      '男性利用可',
    ],
    userProfile: {
      ageRange: '20代〜50代が中心',
      purpose: ['姿勢改善', '体幹強化', 'ボディメイク', '健康維持'],
    },
    basicInfo: {
      hours: '公式サイトでご確認ください',
      closed: '不定休',
      facilities: ['リフォーマー', 'マット', '更衣室', 'ロッカー'],
    },
  },
  {
    name: 'the SILK 赤坂見附店',
    officialUrl: 'https://t.felmat.net/fmcl?ak=X10489B.1.E162842X.U1357808',
    image: '/images/studios/the-silk.webp',
    price: '月3回 13,280円／月4回 15,280円（別途施設利用料 月700円・税込）',
    trial: '体験レッスン 無料（手ぶらで参加可能）',
    features: ['女性専用', '駅徒歩30秒', '音楽レッスン', '体験無料・手ぶらで参加可能'],
    description: '女性専用のマシンピラティススタジオ「the SILK」赤坂見附店です。赤坂見附駅から徒歩30秒です。音楽に合わせた独自のレッスンスタイルが特徴で、楽しみながら効果的にボディメイクできます。月3回13,280円〜のプランがあり、体験レッスンは無料で手ぶらで参加可能です。女性専用なので安心して通えます。',
    access: '東京メトロ「赤坂見附駅」徒歩30秒 / 「赤坂駅」徒歩6分 / 「溜池山王駅」徒歩9分',
    address: '東京都港区赤坂3丁目8-1 赤坂アルトビル 7F',
    popularPlan: {
      name: '月3回プラン',
      description: '女性専用・音楽レッスンのマシンピラティスです。月3回から気軽に始められるプランです。',
      price: '月3回 13,280円〜（税込）',
    },
    options: [
      '月3回プラン（13,280円〜）',
      '体験レッスン 無料',
      '手ぶらで参加可能（ウェア・タオルレンタル）',
      '女性専用スタジオ',
    ],
    userProfile: {
      ageRange: '20代〜40代が中心',
      genderRatio: '女性100%（女性専用）',
      purpose: ['ボディメイク', 'ダイエット', '姿勢改善', 'ストレス解消'],
    },
    basicInfo: {
      hours: '公式サイトでご確認ください',
      closed: '不定休',
      facilities: ['リフォーマーマシン', '更衣室', 'ロッカー', 'レンタルウェア'],
    },
  },
  {
    name: 'ピラティススタジオnoa 赤坂',
    image: '/images/studios/pilates-studio-noa.webp',
    price: '公式サイトでご確認ください',
    trial: '体験レッスンあり',
    features: ['マシンピラティス専用', '赤坂駅徒歩30秒', '複数駅利用可', '初心者歓迎'],
    description: 'マシンピラティス専用スタジオ「ピラティススタジオnoa」赤坂店です。赤坂駅1番出口から徒歩わずか30秒、赤坂見附駅から徒歩7分、溜池山王駅から徒歩7分と3駅利用可能な好立地です。マシンピラティスに特化したスタジオで、リフォーマーをはじめとする充実した設備を完備しています。初心者から経験者まで幅広いレベルに対応したレッスンを提供しています。',
    access: '東京メトロ「赤坂駅」1番出口徒歩30秒 / 「赤坂見附駅」徒歩7分 / 「溜池山王駅」徒歩7分',
    address: '東京都港区赤坂エリア（詳細は公式サイトでご確認ください）',
    popularPlan: {
      name: 'マシンピラティスグループレッスン',
      description: 'マシンピラティス専用スタジオでの本格グループレッスンです。初心者向けクラスも充実しています。',
      price: '公式サイトでご確認ください',
    },
    options: [
      'マシンピラティス専用スタジオ',
      '3駅利用可能（赤坂・赤坂見附・溜池山王）',
      '初心者向けクラスあり',
      '体験レッスンあり',
    ],
    userProfile: {
      ageRange: '20代〜50代が中心',
      purpose: ['姿勢改善', 'ボディメイク', '体幹強化', '運動不足解消'],
    },
    basicInfo: {
      hours: '公式サイトでご確認ください',
      closed: '不定休',
      facilities: ['リフォーマーマシン', '更衣室', 'ロッカー'],
    },
  },
  {
    name: 'Lume（ルーメ）赤坂',
    image: '/images/studios/lume-akasaka.webp',
    price: 'グループ月4回 24,000円／パーソナル月4回 48,000円（税込）',
    trial: '体験レッスンあり',
    features: ['最大4名のグループ（女性限定）','パーソナル', '赤坂駅徒歩30秒', 'タワーリフォーマー完備', '複数駅利用可'],
    description: '赤坂駅から徒歩30秒の少人数制マシンピラティススタジオ「Lume（ルーメ）」です。赤坂見附駅から徒歩5分、溜池山王駅から徒歩6分と複数路線利用可能です。タワーリフォーマーを完備しており、通常のリフォーマーに加えてより多彩なエクササイズが可能です。少人数制ならではの丁寧な指導で、一人ひとりの体の状態に合わせたレッスンを提供しています。',
    access: '東京メトロ「赤坂駅」徒歩30秒 / 「赤坂見附駅」徒歩5分 / 「溜池山王駅」徒歩6分',
    address: '東京都港区赤坂3-13-3 赤坂セントラルビル3F',
    popularPlan: {
      name: '少人数グループレッスン',
      description: 'タワーリフォーマー完備の少人数制レッスンです。定員は最大4名で、女性限定です。',
      price: '月4回 24,000円（税込）',
    },
    options: [
      'グループ 月2回 13,000円／通い放題 44,000円', 'パーソナル 月2回 25,000円／1回券 14,000円', '2名制（Duo） 1回券 16,000円',
      'タワーリフォーマー完備',
      '3駅利用可能（赤坂・赤坂見附・溜池山王）',
      '体験レッスンあり',
    ],
    userProfile: {
      ageRange: '20代〜40代が中心',
      purpose: ['ボディメイク', '姿勢改善', '体幹強化', '柔軟性向上'],
    },
    basicInfo: {
      hours: '平日 9:00〜22:00 / 土日祝 10:00〜18:00',
      closed: '不定休',
      facilities: ['タワーリフォーマー', 'リフォーマー', '更衣室', 'ロッカー'],
    },
  },
  {
    name: 'STUDIO IVY 赤坂エリア',
    officialUrl: 'https://t.afi-b.com/visit.php?a=u15511L-8504149a&p=E9887623',
    image: '/images/studios/studio-ivy.webp',
    price: '月2回 15,000円／月4回 28,000円（税込）',
    trial: '体験レッスン 4,500円',
    features: ['完全パーソナル', '完全プライベート空間', 'オーダーメイド', '月2回15,000円〜'],
    description: '完全パーソナルのマシンピラティススタジオ「STUDIO IVY」赤坂エリアです。完全プライベート空間でのマンツーマン指導により、一人ひとりの体の状態・目的に合わせたオーダーメイドのプログラムを提供しています。月2回15,000円〜のプランから始められ、体験レッスンは4,500円です。人目を気にせず集中してレッスンを受けたい方、効率よく成果を出したい方におすすめです。',
    access: '赤坂店：銀座線・丸ノ内線「赤坂見附駅」徒歩3分 / 赤坂ANNEX店：千代田線「赤坂駅」徒歩3分',
    address: '東京都港区赤坂4-2-12 エスセナーリオ赤坂WEST 011（赤坂店）',
    popularPlan: {
      name: 'パーソナルレッスン月2回',
      description: '完全プライベート空間でのオーダーメイドマンツーマンレッスンです。',
      price: '月2回 15,000円〜（税込）',
    },
    options: [
      '月2回 15,000円・月4回 28,000円', '月8回 52,000円・月12回 75,000円',
      '体験レッスン 4,500円',
      '完全プライベート空間',
      'オーダーメイドプログラム',
    ],
    userProfile: {
      ageRange: '30代〜50代が中心',
      purpose: ['ボディメイク', '姿勢改善', 'パフォーマンス向上', 'リハビリ'],
    },
    basicInfo: {
      hours: '8:00〜21:00',
      closed: '不定休',
      facilities: ['リフォーマーマシン', '完全個室', '更衣室'],
    },
  },
]

const faqs = [
  {
    question: 'ピラティス初心者でも大丈夫ですか？',
    answer: '問題ありません。永田町・赤坂エリアのスタジオはほとんどが初心者歓迎です。zen place pilatesはマットグループ体験500円（2027年1月のキャンペーン価格）で気軽にお試し可能、the SILKは体験無料で手ぶらで参加可能です。ピラティススタジオnoaやLumeも初心者向けクラスがあり安心して始められます。',
  },
  {
    question: '永田町・赤坂エリアのピラティスの料金相場は？',
    answer: '月4回の料金は、zen place pilates 赤坂がマット10,450円・マシン15,400円、the SILK 赤坂見附店が15,280円、Lumeのグループが24,000円です。マンツーマンの月4回は、STUDIO IVYが28,000円、Lumeが48,000円です（いずれも税込・2026年12月31日に各公式ページで確認）。',
  },
  {
    question: 'どのくらいの頻度で通えばいいですか？',
    answer: '初心者は週1〜2回がおすすめです。慣れてきたら週2〜3回に増やすと効果を実感しやすくなります。zen place pilatesは全国150店舗で他店利用できるので、出張先でもレッスンを受けられます。大切なのは無理なく継続することです。最低2〜3ヶ月続けることをおすすめします。',
  },
  {
    question: 'ピラティスで痩せますか？',
    answer: 'インナーマッスルを鍛えることで基礎代謝が上がり、太りにくい体質づくりにつながります。the SILKは音楽レッスンで楽しみながらボディメイク、STUDIO IVYはオーダーメイドプログラムで効率的にアプローチです。2〜3ヶ月の継続で効果を実感される方が多くなっています。',
  },
  {
    question: '体験レッスンは何を持っていけばいいですか？',
    answer: '動きやすい服装と飲み物があれば問題ありません。the SILKは体験無料で手ぶらで参加可能です（ウェア・タオルレンタルあり）。zen place pilatesはマットグループ体験500円（2027年1月のキャンペーン価格）、STUDIO IVYは体験4,500円です。',
  },
  {
    question: '男性でも通えるスタジオはありますか？',
    answer: 'zen place pilates赤坂は男性も通えます。STUDIO IVY赤坂エリアも男性利用可能です。the SILKは女性専用スタジオです。Lumeのグループは女性限定です。ピラティススタジオnoaについては公式サイトでご確認ください。',
  },
  {
    question: '永田町駅から近いスタジオはどこですか？',
    answer: '永田町駅と赤坂見附駅は連絡通路で繋がっています。赤坂見附駅から最も近いのはthe SILK（徒歩30秒）とzen place pilatesです（徒歩3分）。赤坂駅からはピラティススタジオnoa（徒歩30秒）とLume（徒歩30秒）が至近です。',
  },
  {
    question: 'ピラティスはどのくらいで効果が出ますか？',
    answer: '個人差はありますが、2ヶ月を過ぎた頃から姿勢の改善や体の変化を実感される方が多くなっています。週1〜2回のペースで最低2〜3ヶ月は継続することをおすすめします。',
  },
]

export default function NagatachoPage() {
  return (
    <>
      <FAQSchema faqs={faqs} />
      <Navigation />
      <BreadcrumbSchema items={[
        { name: 'ホーム', url: 'https://biyori-pilates.com/' },
        { name: '地域別', url: 'https://biyori-pilates.com/area/' },
        { name: '永田町', url: 'https://biyori-pilates.com/area/nagatacho/' },
      ]} />
      <main className="pt-20 bg-white">
        {/* Hero */}
        <section className="bg-gradient-to-br from-warm-50 to-warm-100 py-12 md:py-16">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="text-warm-400 text-xs mb-2">更新日 @2026年12月31日</p>
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-warm-900 mb-4">
              ピラティス永田町おすすめ5選
              <br className="hidden md:block" />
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
              <span className="text-warm-600">永田町</span>
            </nav>
          </div>
        </section>

        <section className="py-8 bg-white" id="quick-table"><div className="max-w-5xl mx-auto px-6 lg:px-8"><h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-4 text-center">永田町・赤坂見附のピラティス早見表（料金・体験・場所）</h2><div className="bg-warm-50 border-l-4 border-warm-700 p-4 mb-5 text-sm text-warm-800 leading-relaxed space-y-2"><p className="font-bold">料金の答え（2026年12月31日に各公式ページで確認）</p><p>月4回で通う場合、<strong>マットのグループはzen place 赤坂が10,450円、マシンのグループはthe SILK 赤坂見附店が15,280円、zen place 赤坂が15,400円</strong>です。最大4名のグループは、Lumeの24,000円です。</p><p>マンツーマンは、STUDIO IVYが月4回 28,000円（1回あたり7,000円）、Lumeが月4回 48,000円です。</p></div>
          <div className="overflow-x-auto"><table className="w-full min-w-[760px] text-sm border-collapse"><thead><tr className="bg-warm-800 text-white"><th className="px-4 py-3 text-left whitespace-nowrap">スタジオ</th><th className="px-4 py-3 text-left whitespace-nowrap">体験</th><th className="px-4 py-3 text-left whitespace-nowrap">月額・回数の料金</th><th className="px-4 py-3 text-left whitespace-nowrap">形式</th><th className="px-4 py-3 text-left whitespace-nowrap">場所・営業時間</th></tr></thead><tbody>
            <tr className="border-b border-warm-200"><td className="px-4 py-3 font-medium">the SILK 赤坂見附店</td><td className="px-4 py-3">0円（50分）</td><td className="px-4 py-3">月3回 13,280円／月4回 15,280円／平日昼の通い放題 19,280円／通い放題 22,280円。別に施設利用料 毎月700円（税込）</td><td className="px-4 py-3">マシンのグループ・女性専用</td><td className="px-4 py-3">赤坂見附駅 徒歩30秒（赤坂3-8-1 7F）／7:30〜21:00</td></tr>
            <tr className="border-b border-warm-200 bg-warm-50"><td className="px-4 py-3 font-medium">zen place pilates 赤坂</td><td className="px-4 py-3">マット 500円・マシン 1,000円（2027年1月のキャンペーン。通常は最大3,300円・5,000円）</td><td className="px-4 py-3">マット 月4回 10,450円・通い放題 16,940円／マシン 月4回 15,400円・月8回 25,300円／プライベート 月4回 38,280円。別に設備運営管理費 毎月550円（税込）</td><td className="px-4 py-3">マットとマシンのグループ・プライベート</td><td className="px-4 py-3">赤坂見附駅10番出口 徒歩3分（赤坂3-7-13 5階）／平日 7:45〜21:00・土日祝 9:00〜16:30</td></tr>
            <tr className="border-b border-warm-200"><td className="px-4 py-3 font-medium">STUDIO IVY 赤坂店</td><td className="px-4 py-3">4,500円（50分）</td><td className="px-4 py-3">月2回 15,000円／月4回 28,000円／月8回 52,000円／月12回 75,000円（税込）</td><td className="px-4 py-3">マシンのマンツーマン・男性も可</td><td className="px-4 py-3">赤坂見附駅 徒歩3分（赤坂4-2-12）／8:00〜21:00</td></tr>
            <tr className="border-b border-warm-200 bg-warm-50"><td className="px-4 py-3 font-medium">Lume（ルーメ）赤坂</td><td className="px-4 py-3">あり（公式ページに料金の記載なし）</td><td className="px-4 py-3">グループ 月2回 13,000円・月4回 24,000円・通い放題 44,000円／パーソナル 月2回 25,000円・月4回 48,000円・1回券 14,000円（税込）</td><td className="px-4 py-3">最大4名のグループ（女性限定）・マンツーマン・2名制</td><td className="px-4 py-3">赤坂見附駅 徒歩5分・赤坂駅 徒歩30秒（赤坂3-13-3 3F）／平日 9:00〜22:00・土日祝 10:00〜18:00</td></tr>
            <tr className="border-b border-warm-200"><td className="px-4 py-3 font-medium">ピラティススタジオnoa 赤坂</td><td className="px-4 py-3">公式サイトを確認</td><td className="px-4 py-3">公式サイトを確認</td><td className="px-4 py-3">マシン</td><td className="px-4 py-3">赤坂駅1番出口 徒歩30秒</td></tr>
          </tbody></table></div>
          <p className="text-xs text-warm-500 mt-3 leading-relaxed">永田町駅は、赤坂見附駅と連絡通路でつながっています。noa は公式ページを当サイトで確認できなかったため、金額を載せていません。Lume の最低利用期間は3か月です。出典：<a href="https://the-silk.co.jp/price/" target="_blank" rel="noopener noreferrer" className="underline">the SILK 料金</a>／<a href="https://the-silk.co.jp/studios/tokyo/akasakamitsuke/" target="_blank" rel="noopener noreferrer" className="underline">the SILK 赤坂見附店</a>／<a href="https://www.zenplace.co.jp/price" target="_blank" rel="noopener noreferrer" className="underline">zen place 料金</a>／<a href="https://www.zenplace.co.jp/campaign" target="_blank" rel="noopener noreferrer" className="underline">zen place 体験キャンペーン</a>／<a href="https://www.zenplace.co.jp/studios/pilates-akasaka" target="_blank" rel="noopener noreferrer" className="underline">zen place 赤坂</a>／<a href="https://www.pilates-ivy.jp/studio/akasaka" target="_blank" rel="noopener noreferrer" className="underline">STUDIO IVY 赤坂店</a>／<a href="https://lume-pilates.com/" target="_blank" rel="noopener noreferrer" className="underline">Lume</a>（いずれも2026年12月31日確認）</p></div></section>

        <TableOfContents areaName="永田町" studioNames={[...studios].sort((a,b)=>(((b as any).officialUrl||'').includes('felmat')?1:0)-(((a as any).officialUrl||'').includes('felmat')?1:0)).map((s) => s.name)} />

        {/* Introduction */}
        <section className="py-12 bg-white">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="text-warm-600 leading-relaxed mb-8">
              永田町は東京メトロ有楽町線・半蔵門線・南北線が乗り入れるビジネス街で、赤坂見附駅とも連絡通路で繋がっています。国会議事堂や官庁街が近く、ビジネスパーソンが多く行き交うエリアです。そんな永田町・赤坂エリアには、大手チェーンのグループレッスンから完全プライベートのパーソナルまで、多彩なピラティススタジオが揃っています。
            </p>
            <p className="text-warm-600 leading-relaxed mb-8">
              本ページでは、永田町エリアでおすすめの実在するピラティススタジオ5選をまとめました。
            </p>
            <div className="bg-warm-50 border-l-4 border-warm-400 p-6 mb-8">
              <h2 className="text-lg font-bold text-warm-900 mb-4">このような方におすすめです</h2>
              <ul className="space-y-2 text-warm-700">
                <li className="flex items-start">
                  <span className="text-warm-400 mr-2">✓</span>
                  <span>永田町・赤坂でピラティススタジオを探している</span>
                </li>
                <li className="flex items-start">
                  <span className="text-warm-400 mr-2">✓</span>
                  <span>マシンピラティスを体験してみたい</span>
                </li>
                <li className="flex items-start">
                  <span className="text-warm-400 mr-2">✓</span>
                  <span>料金を抑えられるスタジオを知りたい</span>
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
            <p className="text-warm-600 leading-relaxed">以下では、各スタジオの料金・体験レッスン・特徴をご紹介します。</p>
          </div>
        </section>

        <PriceComparisonTable studios={studios} areaName="永田町" />

        {/* Studios List */}
        <section className="py-16 bg-warm-50" id="studios">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">
              永田町のおすすめピラティススタジオ5選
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
              永田町のピラティス料金相場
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
                    <td className="px-4 py-3">10,450円〜24,000円</td>
                  </tr>
                  <tr className="border-b border-warm-200 bg-warm-50">
                    <td className="px-4 py-3 font-medium">パーソナルレッスン（月4回）</td>
                    <td className="px-4 py-3">28,000円〜48,000円</td>
                  </tr>
                  <tr className="border-b border-warm-200">
                    <td className="px-4 py-3 font-medium">体験レッスン</td>
                    <td className="px-4 py-3">無料〜4,500円</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="text-warm-600 mt-4 text-sm leading-relaxed">
              グループの下限はzen place 赤坂のマット、上限はLumeの最大4名のグループです。月額とは別に、the SILKは施設利用料が毎月700円、zen placeは設備運営管理費が毎月550円かかります（いずれも税込・2026年12月31日に各公式ページで確認）。
            </p>
          </div>
        </section>

        {/* Cautions Section */}
        <section className="py-16 bg-warm-50" id="cautions">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">
              永田町でスタジオを選ぶ際の注意点
            </h2>
            <div className="space-y-6">
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">東京メトロ「赤坂見附駅」からのアクセスを事前確認</h3>
                <p className="text-warm-600 leading-relaxed">
                  永田町エリアのスタジオは赤坂見附駅周辺に集中していますが、出口や改札によって徒歩時間が変わります。初回訪問時は余裕を持って10分前に到着できるよう、事前にルートをご確認ください。赤坂見附駅は複数路線が乗り入れるため、利用路線によって最適な出口が異なります。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">ビジネス街特有の予約傾向を把握</h3>
                <p className="text-warm-600 leading-relaxed">
                  永田町はオフィス街のため、平日ランチタイム（12時〜13時）と夕方以降（18時〜21時）に予約が集中する傾向があります。逆に土日は比較的空いているスタジオが多いので、平日に通いづらい方は週末を狙うのも手です。また、祝日は営業時間が変更になることがあるので事前にご確認ください。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">入会キャンペーンの条件と最低契約期間を確認</h3>
                <p className="text-warm-600 leading-relaxed">
                  永田町エリアの多くのスタジオでは、初月無料や入会金無料などの魅力的なキャンペーンを実施しています。ただし、3〜6ヶ月の最低契約期間が条件になっていることが大半です。途中解約すると違約金が発生するケースもあるため、契約前に期間と条件を必ずご確認ください。月の途中入会は日割り計算になるかもご確認ください。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">近隣エリアのスタジオもあわせて比較する</h3>
                <p className="text-warm-600 leading-relaxed">
                  永田町エリアだけでなく、近隣の<Link href="/area/toranomon/" className="text-warm-700 underline hover:text-warm-900">虎ノ門</Link>、<Link href="/area/akasaka/" className="text-warm-700 underline hover:text-warm-900">赤坂</Link>、<Link href="/area/yotsuya/" className="text-warm-700 underline hover:text-warm-900">四ツ谷</Link>エリアにもピラティススタジオがあります。通勤経路や生活圏に合わせて複数エリアのスタジオを比較すると、より自分に合ったスタジオが見つかる可能性が高まります。エリアをまたいで通い放題が使えるチェーン店もご検討ください。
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
                  <strong>永田町エリアの豆知識：</strong>永田町はビジネスパーソンの利用が多いエリアです。スーツやオフィスカジュアルで来てそのまま着替えたい方は、ロッカールームの広さやシャワーの有無を重視してスタジオをお選びください。ウェアレンタルがあれば、大きな荷物を持ち歩く必要がありません。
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
                <p className="text-warm-600 text-sm mb-4">月1万円台から始められるスタジオもあります。</p>
                <ul className="space-y-2 text-sm">
                  <li className="text-warm-700">• zen place pilates（月4回 10,450円〜）</li>
                  <li className="text-warm-700">• the SILK（月3回 13,280円〜）</li>
                  <li className="text-warm-700">• STUDIO IVY（月2回 15,000円〜）</li>
                </ul>
              </div>
              <div className="border border-warm-200 rounded-lg p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-warm-900 mb-4">パーソナル重視</h3>
                <p className="text-warm-600 text-sm mb-4">マンツーマンや少人数で丁寧な指導です。</p>
                <ul className="space-y-2 text-sm">
                  <li className="text-warm-700">• STUDIO IVY（完全パーソナル）</li>
                  <li className="text-warm-700">• Lume（最大4名のグループ・パーソナル）</li>
                </ul>
              </div>
              <div className="border border-warm-200 rounded-lg p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-warm-900 mb-4">駅チカ重視</h3>
                <p className="text-warm-600 text-sm mb-4">徒歩30秒〜3分の好立地です。</p>
                <ul className="space-y-2 text-sm">
                  <li className="text-warm-700">• the SILK（赤坂見附駅 徒歩30秒）</li>
                  <li className="text-warm-700">• noa（赤坂駅 徒歩30秒）</li>
                  <li className="text-warm-700">• Lume（赤坂駅 徒歩30秒）</li>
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
              <p className="text-warm-600 leading-relaxed mb-6">
                週1〜2回からスタートするのがおすすめです。最低2〜3ヶ月継続することで効果を実感できます。zen place pilatesはマットグループ体験500円（2027年1月のキャンペーン価格）、the SILKは体験無料で気軽に始められます。
              </p>
              <h3 className="text-xl font-bold text-warm-900 mb-4">ボディメイクが目的の方</h3>
              <p className="text-warm-600 leading-relaxed mb-6">
                週2〜3回が目安です。3〜6ヶ月で目に見える変化を実感できます。STUDIO IVYのオーダーメイドパーソナルなら効率よくボディメイクが可能です。
              </p>
              <h3 className="text-xl font-bold text-warm-900 mb-4">体型維持・健康管理</h3>
              <p className="text-warm-600 leading-relaxed">
                週1回のペースで無理なく継続することをおすすめします。zen place pilatesは全国150店舗で他店利用できるので、忙しいビジネスパーソンでも出張先でレッスンを受けられます。
              </p>
            </div>
          </div>
        </section>

        {/* Price Guide */}
        <section className="py-16 bg-white" id="price-guide">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">予算別の料金相場</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="border-2 border-warm-300 rounded-lg p-6 text-center">
                <h3 className="text-lg font-bold text-warm-900 mb-2">予算 〜13,000円/月</h3>
                <p className="text-3xl font-bold text-warm-800 mb-4">月3〜4回</p>
                <p className="text-sm text-warm-600 mb-4">手軽に始めたい方に適しています。</p>
                <ul className="text-sm text-warm-700 space-y-1">
                  <li>• zen place pilates（10,450円/月4回〜）</li>
                  <li>• the SILK（13,280円/月3回〜）</li>
                </ul>
              </div>
              <div className="border-2 border-warm-500 rounded-lg p-6 text-center bg-warm-50">
                <div className="inline-block bg-warm-800 text-white text-xs px-3 py-1 rounded-full mb-2">人気</div>
                <h3 className="text-lg font-bold text-warm-900 mb-2">予算 15,000円/月</h3>
                <p className="text-3xl font-bold text-warm-800 mb-4">月2回パーソナル</p>
                <p className="text-sm text-warm-600 mb-4">効率よく成果を出したい方におすすめです。</p>
                <ul className="text-sm text-warm-700 space-y-1">
                  <li>• STUDIO IVY（15,000円/月2回〜）</li>
                  <li>• 完全オーダーメイドプログラム</li>
                </ul>
              </div>
              <div className="border-2 border-warm-300 rounded-lg p-6 text-center">
                <h3 className="text-lg font-bold text-warm-900 mb-2">体験から始める</h3>
                <p className="text-3xl font-bold text-warm-800 mb-4">0円〜</p>
                <p className="text-sm text-warm-600 mb-4">まずはお試しで体験したい方におすすめです。</p>
                <ul className="text-sm text-warm-700 space-y-1">
                  <li>• the SILK（体験無料・手ぶらで参加可能）</li>
                  <li>• zen place pilates（マットグループの体験500円・2027年1月のキャンペーン価格）</li>
                  <li>• STUDIO IVY（体験4,500円）</li>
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
                <p className="text-warm-600 leading-relaxed">
                  ダイエット、姿勢改善、体幹強化など、目的によって最適なスタジオは変わります。効率重視ならSTUDIO IVYのオーダーメイドパーソナル、楽しみながらボディメイクならthe SILKの音楽レッスンがおすすめです。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <div className="flex items-center mb-4">
                  <span className="bg-warm-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">2</span>
                  <h3 className="text-xl font-bold text-warm-900">レッスン形式を選ぶ</h3>
                </div>
                <p className="text-warm-600 leading-relaxed">
                  永田町・赤坂エリアはグループ（zen place pilates、noa）、少人数制（Lume）、女性専用（the SILK）、完全パーソナル（STUDIO IVY）と多彩な形式が揃っています。自分の好みや予算に合わせてお選びください。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <div className="flex items-center mb-4">
                  <span className="bg-warm-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">3</span>
                  <h3 className="text-xl font-bold text-warm-900">体験レッスンに行く</h3>
                </div>
                <p className="text-warm-600 leading-relaxed">
                  the SILKは体験無料で手ぶらで参加可能、zen place pilatesはマットグループ体験500円（2027年1月のキャンペーン価格）と気軽にお試し可能です。STUDIO IVYは体験4,500円で、レッスンの前にカウンセリングがあります。まずは体験で雰囲気やインストラクターとの相性をご確認ください。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <div className="flex items-center mb-4">
                  <span className="bg-warm-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">4</span>
                  <h3 className="text-xl font-bold text-warm-900">通いやすさを確認する</h3>
                </div>
                <p className="text-warm-600 leading-relaxed">
                  永田町駅と赤坂見附駅は連絡通路で繋がっています。the SILKは赤坂見附駅から徒歩30秒、ピラティススタジオnoaとLumeは赤坂駅から徒歩30秒です。複数路線が利用できるので、通勤経路に合わせてスタジオを選べます。
                </p>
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
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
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
            <p className="text-warm-600 leading-relaxed mb-6">
              今回は永田町エリアのおすすめピラティススタジオ5選をご紹介しました。
            </p>
            <p className="text-warm-600 leading-relaxed mb-6">
              永田町は東京メトロ3路線が乗り入れ、赤坂見附駅とも連絡通路で繋がるビジネス街です。全国150店舗で他店利用できるzen place pilates（月4回10,450円〜）、女性専用で音楽レッスンが楽しいthe SILK（体験無料・手ぶらで参加可能）、マシンピラティス専用のピラティススタジオnoa（赤坂駅徒歩30秒）、少人数制でタワーリフォーマー完備のLume（赤坂駅徒歩30秒）、完全オーダーメイドのSTUDIO IVY（月2回15,000円〜）と、それぞれ特徴の異なるスタジオが揃っています。
            </p>
            <p className="text-warm-600 leading-relaxed mb-6">
              まずは体験無料のthe SILKや、500円（マットグループ・2027年1月のキャンペーン価格）で体験できるzen place pilatesから試してみるのがおすすめです。本ページの情報を、スタジオ選びにお役立てください。
            </p>
            <p className="text-warm-700 font-medium text-center">本ページが、ピラティススタジオ選びの参考になれば幸いです。</p>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 bg-warm-800 text-white" id="contact">
          <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
            <h2 className="text-2xl md:text-3xl font-bold mb-4">体験レッスンのご予約</h2>
            <p className="text-warm-200 mb-8 leading-relaxed">
              the SILKは体験無料・手ぶらで参加可能です。zen place pilatesはマットグループ体験500円（2027年1月のキャンペーン価格）です。<br />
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
      <ConsultantSection areaKey="nagatacho" areaName="永田町" />

      <RelatedAreas currentSlug="nagatacho" />
      <SiteFooter />
      <Script src="https://unpkg.com/lucide@latest" strategy="lazyOnload" />
    </>
  )
}

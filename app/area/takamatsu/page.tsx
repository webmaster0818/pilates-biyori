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
  alternates: { canonical: 'https://biyori-pilates.com/area/takamatsu/' },
  title: '高松のピラティススタジオおすすめ5選｜無料体験・料金で比較',
  description: '高松のピラティススタジオ5社の料金・無料体験・マシン対応を比較しています。初心者向けの選び方、駅近スタジオ、体験レッスン当日の流れまでわかります。',
  keywords: 'ピラティス,高松,香川県,スタジオ,おすすめ,マシンピラティス,体験レッスン,料金,比較',
}

const studios = [
  {
    name: 'Rintosull（リントスル）高松店',
    officialUrl: 'https://af.moshimo.com/af/c/click?a_id=5718892&p_id=5919&pc_id=16494&pl_id=75683',
    image: '/images/studios/rintosull.webp',
    price: '月4回 8,800円（税込）',
    trial: '無料体験会（公式の店舗ページ・2026年12月7日確認）',
    features: ['LAVA運営', '女性専用', '通い放題あり', '無料駐車場'],
    description: 'ホットヨガ大手LAVAが運営するマシンピラティス専門スタジオです（公式の店舗ページで「女性専用」）。ハローズ仏生山店の敷地内（国道193号線沿い）にあり、無料駐車場があります。プレミアム フリー・フルタイムはRintosull・LAVAなど系列ブランドの全店を利用できます。キャッシュレス専用の店舗です（公式 2026年12月7日確認）。',
    access: '国道193号線沿い・ハローズ仏生山店の敷地内（無料駐車場あり・公式の店舗ページ）',
    address: '香川県高松市仏生山町甲1319-1 ハローズ仏生山店 1F',
    popularPlan: {
      name: '４・フルタイム（月4回）',
      description: '月4回、時間帯を問わず受講できるプランです。',
      price: '月4回 8,800円（税込）',
    },
    options: [
      '４・フルタイム（月4回 8,800円）',
      'ライト・フルタイム（13,800円）',
      'プレミアム フリー・フルタイム（16,800円）',
      '別途 運営管理費 月680円（税込・公式の店舗ページ）',
    ],
    userProfile: {
      ageRange: '20代〜50代が中心',
      genderRatio: '女性100%（女性専用）',
      purpose: ['ボディメイク', 'ダイエット', '姿勢改善', '運動不足解消'],
    },
    basicInfo: {
      hours: '月〜金 8:40〜22:00・土祝 7:30〜18:30（公式 2026年12月7日確認）',
      closed: '毎週日曜・第4木曜',
      facilities: ['リフォーマーマシン', '更衣室', '鍵付きロッカー', 'パウダースペース'],
    },
  },
  {
    name: 'GRANLAB（グランラボ）高松丸の内',
    image: '/images/studios/granlab-takamatsu.webp',
    price: '月4回 10,450円（税込）',
    trial: '初回体験 無料（約60分）',
    features: ['片原町駅徒歩1分', '男性も利用可', '体験無料', '30分・50分'],
    description: '高松市丸の内12-3のマシンピラティススタジオ「GRANLAB Pilates」です。通常のレッスンは50分（基礎）と30分（集中）の2種類で、初回体験はカウンセリングを含めて約60分・無料です。公式FAQで男性も利用できると案内されています。月4回 10,450円・通い放題フル 14,850円（税込・公式 2026年12月7日確認）です。',
    access: 'ことでん「片原町駅」徒歩1分（同じ住所のGRANLAB AIフィットネス公式の店舗案内）',
    address: '香川県高松市丸の内12-3',
    popularPlan: {
      name: '通い放題フルプラン',
      description: '全営業日のどの時間帯でも1日2レッスンまで通い放題のプランです（公式）。',
      price: '月額 14,850円（税込）',
    },
    options: [
      '月4回プラン 10,450円（税込）',
      '通い放題フルプラン 14,850円（税込）',
      '初回体験 無料（約60分）',
      'フィットネス追加 +3,980円（税込）',
    ],
    userProfile: {
      ageRange: '20代〜50代が中心',
      purpose: ['ダイエット', '体幹強化', 'ボディメイク', '運動不足解消'],
    },
    basicInfo: {
      hours: '7:00〜22:00（公式FAQ）',
      closed: '公式に記載なし',
      facilities: ['リフォーマー', '水素水サーバー'],
    },
  },
  {
    name: 'La pilates（ラピラティス）高松店',
    officialUrl: 'https://t.afi-b.com/visit.php?a=816076W-u518546p&p=E9887623',
    image: '/images/studios/la-pilates.webp',
    price: '月2回 22,000円〜（税込）',
    trial: '90分お試し体験 3,000円（税込・通常14,000円・初回限定）',
    features: ['女性専用', '整体×ピラティス', '理学療法士監修', 'ウェア無料'],
    description: '整体とマシンピラティスを融合した女性専用パーソナルスタジオです。理学療法士が監修するオリジナルプログラムで、美脚骨ピラティス・猫背骨ピラティスなど目的別メニューを提供しています。ウェアレンタル無料で手ぶらで通えます。',
    access: '最寄り駅 栗林駅・サンフラワー通り沿い・敷地内に駐車場あり（公式の店舗ページ）',
    address: '香川県高松市今里町1-8-12',
    popularPlan: {
      name: 'サブスク 月4回コース',
      description: '整体×マシンピラティスのパーソナルレッスンです（1回あたり10,000円）。',
      price: '月額 40,000円（税込）',
    },
    options: [
      '90分お試し体験 3,000円（通常14,000円）',
      'サブスク 月1回 12,000円／月2回 22,000円／月4回 40,000円／月6回 54,000円（税込）',
      'ウェアレンタル無料',
      '無料駐車場あり',
    ],
    userProfile: {
      ageRange: '30代〜50代が中心',
      genderRatio: '女性100%（女性専用）',
      purpose: ['美脚', '猫背改善', '骨盤矯正', 'ボディメイク'],
    },
    basicInfo: {
      hours: '公式サイトでご確認ください',
      closed: '不定休',
      facilities: ['リフォーマー', '整体ベッド', '更衣室', 'パウダールーム'],
    },
  },
  {
    name: 'ピラティススタジオDEP 高松店',
    officialUrl: 'https://px.a8.net/svt/ejp?a8mat=4B650J+3U4MO2+5IM0+5YJRM',
    image: '/images/studios/pilates-studio-dep.webp',
    price: 'ライト 月2回 17,000円〜（税込）',
    trial: '初回体験 2,980円（税込・通常9,900円・LINE予約限定）',
    features: ['理学療法士・作業療法士が担当', '50分パーソナル', '駐車場5台', '料金エリアB'],
    description: 'ピラティススタジオDEP（株式会社DEP・公式の店舗一覧に全国58店舗）の高松店です。理学療法士または作業療法士の国家資格を持つインストラクターが担当する50分のパーソナルマシンピラティスで、初回は90〜120分かけてカウンセリングと身体評価を行います（DEP公式）。月額は料金エリアB（ライト月2回 17,000円〜）です。',
    access: 'ことでん伏石駅から2.6km・車で6分（最寄りのバス停「労住協不動産センタービル」から徒歩1分・公式の店舗ページ）',
    address: '香川県高松市松縄町1022-4 ビューティーリゾートアイリス2F',
    popularPlan: {
      name: '月額会員プラン',
      description: '50分のパーソナルレッスンです（初回は90〜120分）。ライト月2回・スタンダード月4回・プレミアム月7回です。',
      price: 'ライト 17,000円／スタンダード 32,000円／プレミアム 54,600円（税込）',
    },
    options: [
      'ライト 月2回 17,000円／スタンダード 月4回 32,000円／プレミアム 月7回 54,600円（税込・エリアB）',
      '都度払い 1回 9,900円（エリアA）',
      '初回レッスン 90〜120分（カウンセリング＋身体評価）',
      'オンラインレッスン 月4回受け放題 3,000円（公式の料金ページ）',
    ],
    userProfile: {
      ageRange: '30代〜50代が中心',
      purpose: ['姿勢改善', '腰痛改善', '体幹強化', 'リハビリ'],
    },
    basicInfo: {
      hours: '月・火・金 9:00〜20:00／水・木・土・日 9:00〜19:00',
      closed: '年末年始',
      facilities: ['ピラティスマシン', '駐車場5台'],
    },
  },
  {
    name: 'd.branch studio（ディ・ブランチ スタジオ）',
    image: '/images/studios/d-branch-takamatsu.webp',
    price: '月4回 4,600円',
    trial: '体験レッスン 500円',
    features: ['少人数制6名', '体験500円', '月4回4,600円', 'マタニティ対応'],
    description: '高松市高松町にある少人数制ヨガ＆ピラティス教室です。全クラス完全予約制・定員6名のセミプライベートレッスンです。ピラティス・ヨガ・ストレッチポール・マタニティ・産後ピラティスなど多彩なプログラムです。月4回4,600円と高松で最もリーズナブルです。',
    access: '高松市高松町エリア',
    address: '香川県高松市高松町3012-20',
    popularPlan: {
      name: 'ピラティス月4回プラン',
      description: '少人数制セミプライベートレッスンです。定員6名で丁寧な指導です。',
      price: '月4回 4,600円（公式に税表記なし）',
    },
    options: [
      'ピラティス月4回（4,600円）',
      'ヨーガ月4回（4,600円）',
      '朝のストレッチ月4回（3,800円）',
      '入会金5,000円・年会費無料',
    ],
    userProfile: {
      ageRange: '20代〜60代が中心',
      purpose: ['健康維持', '柔軟性向上', 'マタニティケア', 'リフレッシュ'],
    },
    basicInfo: {
      hours: '完全予約制',
      closed: '不定休',
      facilities: ['マット', 'ストレッチポール', 'ピラティス器具', '更衣スペース'],
    },
  },
]

const faqs = [
  {
    question: 'ピラティス初心者でも大丈夫ですか？',
    answer: '問題ありません。高松エリアのスタジオはほとんどが初心者歓迎です。Rintosullは目的別プログラムが豊富、DEPは有資格者によるパーソナル指導で安心です。',
  },
  {
    question: 'マットピラティスとマシンピラティスの違いは？',
    answer: 'マットは自重エクササイズ、マシンはリフォーマー等の専用マシンを使用しています。マシンは負荷調整しやすく初心者におすすめです。高松ではRintosull、GRANLAB、DEPでマシンピラティスが受けられます。',
  },
  {
    question: '高松のピラティスの料金相場は？',
    answer: '公式で確認できたマシンピラティスの月4回は、グループが Rintosull 高松店 8,800円・GRANLAB Pilates 10,450円、パーソナルが DEP 高松店 32,000円・La pilates 高松店 40,000円です（税込・2026年12月26日確認）。マシンにこだわらなければ、少人数制教室の d.branch studio が月4回4,600円です。通い放題は GRANLAB のフルプラン 14,850円・Rintosull のライト・フルタイム 13,800円です。',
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
    answer: '動きやすい服装と飲み物があれば問題ありません。Rintosull 高松店の無料体験会は公式で「手ぶらでOK」と案内されています。',
  },
  {
    question: 'ピラティスとヨガの違いは何ですか？',
    answer: 'ピラティスは体幹強化・姿勢改善に特化しています。ヨガは柔軟性とリラックス重視です。d.branchでは両方楽しめます。',
  },
  {
    question: '男性でも通えるスタジオはありますか？',
    answer: 'GRANLAB、DEPは男性も通えます。Rintosull 高松店（公式の店舗ページで「女性専用」）とLa pilatesは女性専用です。',
  },
  {
    question: '無料で体験できるスタジオは？',
    answer: 'GRANLAB Pilates（初回体験 約60分）と Rintosull 高松店（無料体験会）が無料です。DEP 高松店は初回体験（90〜120分）が2,980円（税込・通常9,900円・LINE予約限定）、La pilates 高松店は90分のお試し体験が3,000円（税込・通常14,000円）です（各公式・2026年12月7日確認）。',
  },
  {
    question: 'ピラティスはどのくらいで効果が出ますか？',
    answer: '2ヶ月を過ぎた頃から効果を実感される方が多くなっています。最低2ヶ月は継続することをおすすめします。',
  },
]

export default function TakamatsuPage() {
  return (
    <>
      <FAQSchema faqs={faqs} />
      <Navigation />
      <BreadcrumbSchema items={[
        { name: 'ホーム', url: 'https://biyori-pilates.com/' },
        { name: '地域別', url: 'https://biyori-pilates.com/area/' },
        { name: '高松', url: 'https://biyori-pilates.com/area/takamatsu/' },
      ]} />

      <main className="pt-20 bg-white">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-warm-50 to-warm-100 py-12 md:py-16">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="text-warm-400 text-xs mb-2">更新日 @2026年12月26日</p>
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-warm-900 mb-4">
              ピラティス高松おすすめ5選<br className="hidden md:block" />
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
              <span className="text-warm-600">高松</span>
            </nav>
          </div>
        </section>

        <section className="py-6 bg-white" id="by-price"><div className="max-w-4xl mx-auto px-6 lg:px-8"><h2 className="text-xl md:text-2xl font-bold text-warm-900 mb-3">高松のピラティス料金早見表｜月額・体験・アクセス</h2><p className="text-warm-700 leading-relaxed mb-4 text-sm"><strong>高松のマシンピラティスの月4回は Rintosull 高松店 8,800円・GRANLAB Pilates 10,450円</strong>（グループ・税込）。体験が無料なのはこの2店で、マンツーマンのパーソナルは DEP 高松店（スタンダード月4回 32,000円）と La pilates 高松店（月4回 40,000円）です。駅から近いのは片原町駅徒歩1分の GRANLAB、ほかの3店は駐車場があり車で通いやすい立地です。</p><div className="overflow-x-auto"><table className="w-full text-sm border-collapse"><thead><tr className="bg-warm-800 text-white"><th className="px-4 py-3 text-left">スタジオ（住所）</th><th className="px-4 py-3 text-left">アクセス</th><th className="px-4 py-3 text-left">月額（税込）</th><th className="px-4 py-3 text-left">形式</th><th className="px-4 py-3 text-left">体験</th><th className="px-4 py-3 text-left">営業時間・定休日</th></tr></thead><tbody><tr className="border-b border-warm-200"><td className="px-4 py-3 font-medium">GRANLAB Pilates（丸の内12-3）</td><td className="px-4 py-3">ことでん片原町駅 徒歩1分</td><td className="px-4 py-3">月4回 10,450円／通い放題フル 14,850円</td><td className="px-4 py-3">マシン（リフォーマー）・50分/30分・男性も可</td><td className="px-4 py-3">初回体験 無料（約60分）</td><td className="px-4 py-3">7:00〜22:00</td></tr><tr className="border-b border-warm-200 bg-warm-50"><td className="px-4 py-3 font-medium">Rintosull 高松店（仏生山町甲1319-1 ハローズ仏生山店1F）</td><td className="px-4 py-3">車：国道193号線沿い（無料駐車場）</td><td className="px-4 py-3">月4回 8,800円／ライト・フルタイム 13,800円／プレミアム 16,800円（別途 運営管理費 月680円）</td><td className="px-4 py-3">マシンのグループ・女性専用</td><td className="px-4 py-3">無料体験会</td><td className="px-4 py-3">月〜金 8:40〜22:00・土祝 7:30〜18:30／毎週日曜・第4木曜休み</td></tr><tr className="border-b border-warm-200"><td className="px-4 py-3 font-medium">ピラティススタジオDEP 高松店（松縄町1022-4 ビューティーリゾートアイリス2F）</td><td className="px-4 py-3">車：駐車スペース5台</td><td className="px-4 py-3">ライト月2回 17,000円／スタンダード月4回 32,000円／プレミアム月7回 54,600円（都度 1回 9,900円）</td><td className="px-4 py-3">マシンのパーソナル50分（初回90〜120分）</td><td className="px-4 py-3">初回 2,980円（通常9,900円・LINE予約限定）</td><td className="px-4 py-3">月火金 9:00〜20:00・水木土日 9:00〜19:00／12/29〜1/3休み</td></tr><tr className="border-b border-warm-200 bg-warm-50"><td className="px-4 py-3 font-medium">La pilates 高松店（今里町1-8-12）</td><td className="px-4 py-3">最寄り駅 栗林駅（徒歩分の記載なし）・敷地内に駐車場</td><td className="px-4 py-3">月2回 22,000円／月4回 40,000円／月6回 54,000円（1回あたり 9,000〜11,000円）</td><td className="px-4 py-3">整体×マシンのパーソナル・女性専用</td><td className="px-4 py-3">90分お試し 3,000円（通常14,000円・初回限定）</td><td className="px-4 py-3">9:00〜21:00（最終受付20:00）／年末年始休み</td></tr><tr className="border-b border-warm-200"><td className="px-4 py-3 font-medium">d.branch studio（高松町3012-20）</td><td className="px-4 py-3">高松市高松町</td><td className="px-4 py-3">ピラティス 月4回 4,600円（入会金 5,000円・年会費無料）</td><td className="px-4 py-3">少人数のヨガ・ピラティス教室</td><td className="px-4 py-3">500円</td><td className="px-4 py-3">完全予約制</td></tr></tbody></table></div><p className="text-warm-500 text-xs leading-relaxed mt-3">料金・体験・営業時間は各スタジオの公式サイトの表記です（2026年12月26日確認・d.branch studio は税表記なし、ほかは税込）。確認元: <a href="https://granlab.info/" target="_blank" rel="noopener" className="underline">GRANLAB Pilates</a>（片原町駅徒歩1分は<a href="https://granlab.jp/fitness/" target="_blank" rel="noopener" className="underline">同じ住所のGRANLAB AIフィットネスの店舗案内</a>）／<a href="https://rintosull.jp/shop/kagawa/takamatsu/" target="_blank" rel="noopener" className="underline">Rintosull 高松店</a>／<a href="https://dep-pilates.com/shop/shikoku/takamatsu/" target="_blank" rel="noopener" className="underline">DEP 高松店</a>・<a href="https://dep-pilates.com/price/" target="_blank" rel="noopener" className="underline">DEP 料金</a>（高松店は料金エリアB）／<a href="https://la-pilates.jp/studio/takamatsu/" target="_blank" rel="noopener" className="underline">La pilates 高松店</a>／<a href="http://www.d-branch.jp/schedule/" target="_blank" rel="noopener" className="underline">d.branch studio</a>。</p></div></section>

        <TableOfContents areaName="高松" studioNames={[...studios].sort((a,b)=>(((b as any).officialUrl||'').includes('felmat')?1:0)-(((a as any).officialUrl||'').includes('felmat')?1:0)).map((s) => s.name)} />

        {/* Introduction */}
        <section className="py-12 bg-white">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="text-warm-600 leading-relaxed mb-8">
              本ページでは、高松エリアでおすすめのピラティススタジオ5選をまとめました。
            </p>
            <div className="bg-warm-50 border-l-4 border-warm-400 p-6 mb-8">
              <h2 className="text-lg font-bold text-warm-900 mb-4">このような方におすすめです</h2>
              <ul className="space-y-2 text-warm-700">
                <li className="flex items-start">
                  <span className="text-warm-400 mr-2">✓</span>
                  <span>高松でピラティススタジオを探している</span>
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

        <PriceComparisonTable studios={studios} areaName="高松" />

        {/* Studios List */}
        <section className="py-16 bg-warm-50" id="studios">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">
              高松のおすすめピラティススタジオ5選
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
              高松のピラティス料金相場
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
                    <td className="px-4 py-3">8,800円（Rintosull）〜10,450円（GRANLAB）</td>
                  </tr>
                  <tr className="border-b border-warm-200 bg-warm-50">
                    <td className="px-4 py-3 font-medium">パーソナルレッスン</td>
                    <td className="px-4 py-3">月4回 32,000円（DEP）〜40,000円（La pilates）</td>
                  </tr>
                  <tr className="border-b border-warm-200">
                    <td className="px-4 py-3 font-medium">体験レッスン</td>
                    <td className="px-4 py-3">0円（GRANLAB・Rintosull）〜3,000円（La pilates）</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="text-warm-600 mt-4 text-sm leading-relaxed">
              高松エリアでは全国展開チェーンのスタジオが駅近に出店しているほか、地元のパーソナルスタジオも個性的な料金プランを用意しています。大都市圏と比べると料金水準はやや低めなので、初めてのピラティスにも挑戦しやすい環境です。近隣の岡山エリアと比較検討する方も多いので、両エリアの体験レッスンを受けてみるのも賢い選び方です。
            </p>
          </div>
        </section>

        {/* Cautions Section */}
        <section className="py-16 bg-warm-50" id="cautions">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">
              高松でスタジオを選ぶ際の注意点
            </h2>
            <div className="space-y-6">
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">駅から通うか車で通うかを先に決める</h3>
                <p className="text-warm-600 leading-relaxed">
                  駅から歩いて通えるのは、ことでん片原町駅徒歩1分の GRANLAB Pilates です。Rintosull 高松店（ハローズ仏生山店の敷地内・無料駐車場）、DEP 高松店（駐車スペース5台）、La pilates 高松店（敷地内に駐車場）は車で通いやすい立地です（各公式・2026年12月7日確認）。初回は余裕を持って到着できるよう、事前にルートをご確認ください。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">高松エリアの人気時間帯を把握して予約を</h3>
                <p className="text-warm-600 leading-relaxed">
                  高松エリアでは平日夕方以降と土日午前中が予約の集中する時間帯です。特にマシンピラティスは定員が少ないため、希望の日時があれば早めの予約がおすすめです。スタジオによってはキャンセル待ち機能やLINE通知で空き枠をお知らせしてくれるところもあります。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">料金プランの種類と契約条件をしっかり比較</h3>
                <p className="text-warm-600 leading-relaxed">
                  高松エリアのスタジオは月額制・回数券制・チケット制など料金プランが多様です。入会キャンペーンを利用する場合は最低契約期間（通常3〜6ヶ月）が設定されることが多いので、自分のライフスタイルに合った期間かどうかをご確認ください。レッスン前日〜当日のキャンセル規定もスタジオごとに異なるため、事前にご確認ください。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">近隣エリアのスタジオもあわせて比較する</h3>
                <p className="text-warm-600 leading-relaxed">
                  高松エリアだけでなく、近隣の<Link href="/area/okayama/" className="text-warm-700 underline hover:text-warm-900">岡山</Link>、<Link href="/area/kobe/" className="text-warm-700 underline hover:text-warm-900">神戸</Link>、<Link href="/area/hiroshima/" className="text-warm-700 underline hover:text-warm-900">広島</Link>エリアにもピラティススタジオがあります。通勤経路や生活圏に合わせて複数エリアのスタジオを比較すると、より自分に合ったスタジオが見つかる可能性が高まります。エリアをまたいで通い放題が使えるチェーン店もご検討ください。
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
                  <strong>高松エリアの豆知識：</strong>高松は地元の方に愛されるスタジオが中心です。車で通う場合は駐車場の有無を事前にご確認ください。電車の場合は駅からの距離だけでなく、帰りの電車の時刻も確認しておくとスムーズです。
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
                  月額2万円未満で通えるスタジオです（店舗カードの料金）。
                </p>
                <ul className="space-y-2 text-sm">
                  <li className="text-warm-700">• d.branch studio（ディ・ブランチ スタジオ）（月4回 4,600円）</li>
                  <li className="text-warm-700">• Rintosull（リントスル）高松店（月4回 8,800円）</li>
                  <li className="text-warm-700">• GRANLAB Pilates 高松丸の内（月4回 10,450円）</li>
                </ul>
              </div>
              <div className="border border-warm-200 rounded-lg p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-warm-900 mb-4">女性専用</h3>
                <p className="text-warm-600 text-sm mb-4">
                  女性だけの安心空間です。
                </p>
                <ul className="space-y-2 text-sm">
                  <li className="text-warm-700">• Rintosull（リントスル）高松店</li>
                  <li className="text-warm-700">• La pilates（ラピラティス）高松店</li>
                </ul>
              </div>
              <div className="border border-warm-200 rounded-lg p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-warm-900 mb-4">駅近アクセス</h3>
                <p className="text-warm-600 text-sm mb-4">
                  駅から徒歩2分以内です。
                </p>
                <ul className="space-y-2 text-sm">
                  <li className="text-warm-700">• GRANLAB（グランラボ）高松丸の内（ことでん「片原町駅」徒歩1分・駐車場完備）</li>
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
                <h3 className="text-lg font-bold text-warm-900 mb-2">予算 〜13,000円</h3>
                <p className="text-3xl font-bold text-warm-800 mb-4">月3〜4回</p>
                <p className="text-sm text-warm-600 mb-4">
                  グループレッスンが中心です。
                </p>
                <ul className="text-sm text-warm-700 space-y-1">
                  <li>• d.branch studio（月4回 4,600円）</li>
                  <li>• Rintosull 高松店（月4回 8,800円）</li>
                  <li>• GRANLAB Pilates 高松丸の内（月4回 10,450円）</li>
                </ul>
              </div>
              <div className="border-2 border-warm-500 rounded-lg p-6 text-center bg-warm-50">
                <div className="inline-block bg-warm-800 text-white text-xs px-3 py-1 rounded-full mb-2">人気</div>
                <h3 className="text-lg font-bold text-warm-900 mb-2">予算 17,000円〜</h3>
                <p className="text-3xl font-bold text-warm-800 mb-4">月2回〜</p>
                <p className="text-sm text-warm-600 mb-4">
                  マンツーマンのマシンピラティスです。
                </p>
                <ul className="text-sm text-warm-700 space-y-1">
                  <li>• ピラティススタジオDEP 高松店（ライト 月2回 17,000円〜）</li>
                </ul>
              </div>
              <div className="border-2 border-warm-300 rounded-lg p-6 text-center">
                <h3 className="text-lg font-bold text-warm-900 mb-2">予算 16,000〜29,000円</h3>
                <p className="text-3xl font-bold text-warm-800 mb-4">通い放題</p>
                <p className="text-sm text-warm-600 mb-4">
                  毎日通いたい方向けです。
                </p>
                <ul className="text-sm text-warm-700 space-y-1">
                  <li>• このページの掲載スタジオでは該当なし（各スタジオの料金は上の店舗カードを参照）</li>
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
                  ダイエット、姿勢改善、体幹強化など目的によって最適なスタジオは変わります。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <div className="flex items-center mb-4">
                  <span className="bg-warm-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">2</span>
                  <h3 className="text-xl font-bold text-warm-900">予算を決める</h3>
                </div>
                <p className="text-warm-600 leading-relaxed">
                  高松の掲載店のうち、公式サイトで料金を確認できたグループ月4回は Rintosull 高松店 8,800円・GRANLAB Pilates 10,450円です（税込・2026年12月7日確認）。入会金やキャンペーンもご確認ください。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <div className="flex items-center mb-4">
                  <span className="bg-warm-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">3</span>
                  <h3 className="text-xl font-bold text-warm-900">体験レッスンに行く</h3>
                </div>
                <p className="text-warm-600 leading-relaxed">
                  体験料金は、GRANLAB Pilates 高松丸の内が「初回体験 無料」、Rintosull 高松店が「無料体験会」、La pilates（ラピラティス）高松店が「90分お試し体験 3,000円（通常14,000円）」、ピラティススタジオDEP 高松店が「初回体験 2,980円（税込・通常9,900円・LINE予約限定）」、d.branch studio（ディ・ブランチ スタジオ）が「体験レッスン 500円」です（店舗カードの記載）。最新の条件は各公式サイトでご確認ください。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <div className="flex items-center mb-4">
                  <span className="bg-warm-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">4</span>
                  <h3 className="text-xl font-bold text-warm-900">通いやすさを確認する</h3>
                </div>
                <p className="text-warm-600 leading-relaxed">
                  高松の掲載スタジオでは、GRANLAB（グランラボ）高松丸の内（ことでん「片原町駅」徒歩1分・駐車場完備）が駅から近いスタジオです。通う時間帯の経路もご確認ください。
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
              本ページでは、高松エリアのおすすめピラティススタジオについてご紹介しました。
            </p>
            <p className="text-warm-600 leading-relaxed mb-6">
              本ページでは、高松にあるピラティススタジオから選んだスタジオを掲載しています。スタジオ選びの際の候補としてご活用ください。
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
              初回限定の体験レッスン無料〜3,850円です。<br />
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
      <ConsultantSection areaKey="takamatsu" areaName="高松" />

                  {/* g1-link-202607 */}
            <div className="my-8 bg-white border border-warm-200 p-5">
              <p className="text-xs text-warm-400 uppercase tracking-[0.15em] mb-2">店舗別ガイド</p>
              <p className="text-sm text-warm-700 font-light leading-relaxed mb-3">このエリアの店舗別に料金・体験レッスン・アクセスを整理した詳細ページがあります。</p>
              <div className="flex flex-wrap gap-2">
                <Link href="/brands/rintosull-takamatsu/" className="text-xs text-warm-800 border border-warm-300 bg-white px-3 py-1.5 hover:border-warm-500 transition-colors">Rintosull（リントスル）高松店の料金・体験を見る</Link>
              </div>
            </div>
      <RelatedAreas currentSlug="takamatsu" />
      <SiteFooter />
      <Script src="https://unpkg.com/lucide@latest" strategy="lazyOnload" />
    </>
  )
}

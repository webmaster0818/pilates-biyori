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
  alternates: { canonical: 'https://biyori-pilates.com/area/nagoya-station/' },
  title: '名古屋駅のピラティス｜初心者可・無料体験で選ぶ料金比較',
  description: '名古屋駅エリアでおすすめのピラティススタジオを料金・無料体験・マシン対応で比較しています。初心者向けの選び方、駅近スタジオ、体験レッスンの有無までわかります。',
  keywords: 'ピラティス,名古屋駅,名駅,スタジオ,おすすめ,マシンピラティス,体験レッスン,料金,比較',
}

const studios = [
  {
    name: 'メルメイク 女性専用・名古屋駅店【マシンピラティス】',
    officialUrl: 'https://mermake.co.jp/f-nagoya-pilates/',
    image: '/images/studios/mermake.webp',
    price: '月謝制（50分）プライベート2 17,300円／プライベート4 33,000円／プライベート6 47,100円（税込）',
    trial: 'ピラティス体験・カウンセリング 7,700円（税込・当日入会で免除）',
    features: ['女性専用', 'マシンピラティス', '完全個室・パーソナル（マンツーマン）', '24時間営業', 'ウェア・タオル無料レンタル', '水素水飲み放題', '地下鉄東山線・桜通線「名古屋駅」徒歩4分'],
    description: '完全個室のパーソナルジム＆マシンピラティスを展開するメルメイクの女性専用・名古屋駅店です。完全個室のマンツーマン指導、24時間営業、ウェア・タオル無料レンタル、セッション中の水素水飲み放題、管理栄養士監修の食事アドバイス付きです。ダイエット・ボディメイク・姿勢矯正（反り腰・巻き肩・猫背・骨盤矯正）に対応します。',
    access: '地下鉄東山線・桜通線「名古屋駅」徒歩4分',
    address: '〒450-0002 愛知県名古屋市中村区名駅2丁目28-9 ブライトビル301号室',
    popularPlan: { name: 'プライベート4（月4回・50分）', description: '完全個室のパーソナルマシンピラティスを月4回のペースで継続したい方向けの人気プランです。姿勢矯正・インナーマッスル強化を中心に一人ひとりに合わせて指導します。', price: '月額 33,000円（税込・1回あたり8,250円）' },
    options: ['ピラティス体験・カウンセリング 7,700円（税込・当日入会で無料）', '月謝制プライベート2（月2回・50分）17,300円／プライベート6（月6回・50分）47,100円（税込）', '75分月謝制 プライベート2 22,800円／プライベート4 44,000円／プライベート6 63,600円（税込）', '単発（都度）1回50分 9,050円／75分 11,800円（税込）', '入会金・事務手数料 33,000円（カウンセリング時の入会で無料）', 'インストラクター指名料 550円（税込）'],
    userProfile: { ageRange: '女性専用（年代問わず）', genderRatio: '女性専用', purpose: ['ダイエット・ボディメイク', '姿勢矯正（反り腰・巻き肩・猫背）', '骨盤矯正', 'マシンピラティス'] },
    basicInfo: { hours: '24時間営業（電話受付 平日10:00〜19:00）', closed: '年中無休', facilities: ['マシンピラティス', '完全個室', 'シャワー・更衣スペース', 'ウェア・タオル無料レンタル', '水素水'] },
  },

  {
    name: 'zen place pilates 名駅',
    officialUrl: 'https://t.felmat.net/fmcl?ak=T98993.1.K142573W.U1357808',
    image: '/images/studios/zen-place-pilates.webp',
    price: 'マットグループ月4回 10,450円／通い放題 16,940円（税込）',
    trial: 'マットグループ初回体験 500円（2027年1月の体験キャンペーン・通常最大3,300円）／マシングループ初回体験 1,000円（通常5,000円）／2026-12-29公式確認',
    trialSource: { url: 'https://www.zenplace.co.jp/studios/pilates-meieki', checkedAt: '2026-12-27' },
    features: ['マット&マシン', '名古屋駅ミヤコ2出口徒歩1分', '体験あり', '全国展開'],
    description: '全国100店舗以上を展開するzen placeの名駅スタジオです。名古屋駅ミヤコ地下街2番出口から徒歩1分の好立地で、マットピラティスとマシンピラティスの両方が受けられる総合型スタジオです。マットグループは月4回10,450円、マシングループは月4回15,400円です。経験豊富なエデュケーターが一人ひとりに合わせた丁寧な指導を提供します。',
    access: '名古屋駅ミヤコ地下街2番出口 徒歩1分',
    address: '愛知県名古屋市中村区名駅4丁目26-10 名駅ファーストビル 6B',
    popularPlan: { name: 'マットグループレッスン', description: 'マット・マシン両対応です。初心者から経験者まで幅広く対応しています。', price: '月4回 10,450円（税込）' },
    options: ['マットグループ 月4回 10,450円／月6回 14,520円', 'マシングループ 月4回 15,400円／月8回 25,300円', 'プライベート 月4回 38,280円（体験 9,900円〜）', '入会金 33,000円（キャンペーンあり）'],
    userProfile: { ageRange: '20代〜50代が中心', purpose: ['姿勢改善', '体幹強化', 'ボディメイク', '健康維持'] },
    basicInfo: { hours: '平日 7:00〜21:30 / 土日祝 8:00〜19:00', closed: '不定休', facilities: ['マットスタジオ', 'リフォーマーマシン', 'ロッカー', '更衣室', 'ウォーターサーバー'] },
  },

  {
    name: 'ルルト 名駅店', officialUrl: 'https://t.felmat.net/fmcl?ak=L12015F.1.E165311J.U1357808',
    image: '/images/studios/luluto.webp',
    price: '月3回 29,700円／月4回 38,400円／月8回 72,000円',
    trial: '初回体験 平日3,000円・土日祝5,000円（45分）',
    features: ['理学療法士監修', '完全マンツーマン', '名古屋駅徒歩5分', '不調改善対応'],
    description: '理学療法士が監修する完全マンツーマンのピラティススタジオです。名古屋駅から徒歩5分です。医学的根拠に基づいた安全で効果的なレッスンで、姿勢改善はもちろん、肩こり・腰痛などの身体の不調改善にも対応しています。一人ひとりの身体の状態を丁寧に評価し、オーダーメイドのプログラムを提供します。',
    access: '名古屋駅 徒歩5分',
    address: '愛知県名古屋市中村区竹橋町14-2 ブラン・ド・ブラン5B',
    popularPlan: { name: '完全マンツーマンレッスン', description: '理学療法士監修の完全個別プログラムです。不調改善にも対応しています。', price: '月4回 38,400円' },
    options: ['月3回 29,700円', '月6回 55,800円／月8回 72,000円', '入会金 22,000円'],
    userProfile: { ageRange: '30代〜60代が中心', purpose: ['不調改善', '姿勢改善', 'リハビリ', '健康維持'] },
    basicInfo: { hours: '9:00〜21:00', closed: '不定休', facilities: ['完全個室', 'マシン完備', 'ロッカー', '更衣室'] },
  },

  {
    name: 'ピラティス&ジム 1to1 名古屋駅店',
    officialUrl: 'https://px.a8.net/svt/ejp?a8mat=45E3Q1+1E0H4Y+5G1I+5YJRM',
    image: '/images/studios/pilates-gym-1to1.webp',
    price: '都度払い 40分 6,600円〜（税込）',
    trial: '体験レッスン 無料（通常5,500円・2026年12月27日 公式で確認）',
    features: ['完全パーソナル', '女性専用', 'ピラティス&ジム', 'オーダーメイド'],
    description: 'JR名古屋駅太閤通口から徒歩3分の女性専用パーソナルピラティス&ジムスタジオです。ピラティスとジムトレーニングを組み合わせた完全オーダーメイドのプログラムで、一人ひとりの目標に合わせた効率的なボディメイクを実現しています。マンツーマンだから周りを気にせず集中してトレーニングに取り組めます。',
    access: 'JR名古屋駅 太閤通口 徒歩3分',
    address: '愛知県名古屋市中村区椿町1-3 チサンマンション名古屋第一ビル8F Bフロア',
    popularPlan: { name: 'パーソナルレッスン', description: 'ピラティス×ジムの完全オーダーメイドプログラムです。', price: '40分 6,600円／60分 9,900円／80分 13,200円（税込）' },
    options: ['パーソナルピラティス', 'ジムトレーニング', 'ピラティス&ジム複合プログラム', '回数券あり'],
    userProfile: { ageRange: '20代〜50代が中心', genderRatio: '女性100%（女性専用）', purpose: ['ボディメイク', '姿勢改善', 'ダイエット', '体幹強化'] },
    basicInfo: { hours: '7:00〜23:00', closed: '不定休', facilities: ['マシン完備', 'ジム設備', 'ロッカー', '更衣室'] },
  },

  {
    name: 'Rintosull 名古屋駅前店',
    officialUrl: 'https://af.moshimo.com/af/c/click?a_id=5718892&p_id=5919&pc_id=16494&pl_id=75683',
    image: '/images/studios/rintosull.webp',
    price: '月4回 8,800円',
    trial: '無料体験会 0円',
    features: ['女性専用', 'マシンピラティス', '月4回8,800円〜', 'スクリーン指導'],
    description: '女性専用のマシンピラティススタジオです。大型スクリーンの映像とインストラクターのダブル指導で、正しいフォームを効率的に習得できる独自メソッドです。月4回8,800円〜のリーズナブルな価格設定で、マシンピラティスを気軽に始められます。清潔感のあるスタジオ環境で、女性が安心して通えます。',
    access: '地下鉄「名古屋駅」L2出入口 徒歩1分',
    address: '愛知県名古屋市西区牛島町6-24 アクロスキューブ名古屋 7F',
    popularPlan: { name: '月4回プラン', description: '女性専用マシンピラティスです。スクリーン+インストラクターのダブル指導です。', price: '月4回 8,800円（税込）〜' },
    options: ['ライト・フルタイム（2店舗通い放題 13,800円）', 'プレミアム フリー・フルタイム（全店通い放題 16,800円）', '運営管理費 月680円', '入会時の施設使用料 2,500円'],
    userProfile: { ageRange: '20代〜40代が中心', genderRatio: '女性100%（女性専用）', purpose: ['ボディメイク', 'ダイエット', '姿勢改善', '運動不足解消'] },
    basicInfo: { hours: '月〜金 9:00〜22:20 / 土・祝 7:30〜18:10', closed: '毎週日曜・第4木曜', facilities: ['リフォーマーマシン', '大型スクリーン', 'パウダールーム', 'ロッカー', '更衣室'] },
  },
]

const faqs = [
  {
    question: 'ピラティス初心者でも大丈夫ですか？',
    answer: '問題ありません。名古屋駅エリアのピラティススタジオのほとんどが初心者向けのレッスンを用意しています。zen place pilates 名駅のマットグループは初回体験500円（2027年1月のキャンペーン価格）、ルルト名駅店は理学療法士監修の完全マンツーマンで一人ひとりに合わせた丁寧な指導を受けられます。',
  },
  {
    question: 'マットピラティスとマシンピラティスの違いは？',
    answer: 'マットピラティスは自重を使ったエクササイズで、マシンピラティスは専用マシン（リフォーマーなど）を使ったトレーニングです。マシンは負荷を調整しやすく、初心者におすすめです。zen place pilates 名駅ではマット・マシン両方に対応、Rintosull名古屋はマシンピラティス専門です。',
  },
  {
    question: '名古屋駅のピラティススタジオの料金相場は？',
    answer: '名古屋駅エリアの料金は、Rintosull 名古屋駅前店の月4回8,800円が最安です。zen place 名駅はマット月4回10,450円、マシン月4回15,400円です。マンツーマンは、1to1 が40分6,600円の都度払い、メルメイクが月4回33,000円、ルルトが月4回38,400円です（2026年12月27日 各公式で確認）。',
  },
  {
    question: 'どのくらいの頻度で通えばいいですか？',
    answer: 'ピラティス初心者は週1〜2回（月4〜8回）からスタートするのがおすすめです。慣れてきたら週2〜3回に増やすと効果を実感しやすくなります。大切なのは継続することです。無理のないペースで長く続けることが、目標達成への近道です。',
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
    question: 'パーソナルとグループ、どちらがおすすめですか？',
    answer: 'それぞれに利点があります。パーソナルは1to1名古屋駅店やルルト名駅店のように一人ひとりに合わせた指導で効果が出やすく、短期間で結果を出したい方におすすめです。グループはzen place pilates名駅やRintosull名古屋のように料金が手頃で、仲間と楽しく続けられるのが魅力です。',
  },
  {
    question: '名古屋駅エリアで女性専用のスタジオはありますか？',
    answer: 'Rintosull 名古屋駅前店（グループ・月4回8,800円）と 1to1 名古屋駅店（マンツーマン）が女性専用です。メルメイク 名古屋駅店は店名に「女性専用」とありますが、公式では試験的に男性も受け入れていると案内しています。',
  },
  {
    question: 'ピラティスで肩こりや腰痛は改善しますか？',
    answer: '改善が期待できます。特にルルト名駅店は理学療法士が監修しており、肩こりや腰痛などの身体の不調改善にも対応しています。正しい姿勢を身につけることで根本原因を解消できます。',
  },
]

export default function NagoyaStationPage() {
  return (
    <>
      <FAQSchema faqs={faqs} />
      <Navigation />
      <BreadcrumbSchema items={[
        { name: 'ホーム', url: 'https://biyori-pilates.com/' },
        { name: '地域別', url: 'https://biyori-pilates.com/area/' },
        { name: '名古屋駅', url: 'https://biyori-pilates.com/area/nagoya-station/' },
      ]} />

      <main className="pt-20 bg-white">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-warm-50 to-warm-100 py-12 md:py-16">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="text-warm-400 text-xs mb-2">更新日 @2027年01月01日</p>
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-warm-900 mb-4">
              ピラティス名古屋駅おすすめ5選<br className="hidden md:block" />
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
              <span className="text-warm-600">名古屋駅</span>
            </nav>
          </div>
        </section>

        <section className="py-8 bg-white" id="quick-table"><div className="max-w-5xl mx-auto px-6 lg:px-8"><h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-4 text-center">名古屋駅のピラティス早見表（料金・体験・場所）</h2><div className="bg-warm-50 border-l-4 border-warm-700 p-4 mb-5 text-sm text-warm-800 leading-relaxed space-y-2"><p className="font-bold">料金の答え（2026年12月27日に各公式ページで確認）</p><p>名古屋駅のグループレッスン月4回は、<strong>Rintosull 名古屋駅前店の8,800円が最安</strong>です。zen place 名駅はマットが10,450円、マシンが15,400円です（税込）。</p><p>体験が無料なのは、Rintosull と 1to1 の2店です。マンツーマンは、1to1 の40分 6,600円（都度払い）、メルメイクの月4回 33,000円、ルルトの月4回 38,400円から選べます。</p></div>
          <div className="overflow-x-auto"><table className="w-full min-w-[760px] text-sm border-collapse"><thead><tr className="bg-warm-800 text-white"><th className="px-4 py-3 text-left whitespace-nowrap">スタジオ</th><th className="px-4 py-3 text-left whitespace-nowrap">体験</th><th className="px-4 py-3 text-left whitespace-nowrap">月額・回数の料金</th><th className="px-4 py-3 text-left whitespace-nowrap">形式</th><th className="px-4 py-3 text-left whitespace-nowrap">場所・営業時間</th></tr></thead><tbody>
            <tr className="border-b border-warm-200"><td className="px-4 py-3 font-medium">Rintosull 名古屋駅前店</td><td className="px-4 py-3">0円</td><td className="px-4 py-3">月4回 8,800円／2店舗通い放題 13,800円／全店通い放題 16,800円（税込）。別に運営管理費 月680円</td><td className="px-4 py-3">マシンのグループ・女性専用</td><td className="px-4 py-3">地下鉄L2出入口 徒歩1分／月〜金 9:00〜22:20・土祝 7:30〜18:10・日曜と第4木曜休</td></tr>
            <tr className="border-b border-warm-200 bg-warm-50"><td className="px-4 py-3 font-medium">zen place pilates 名駅</td><td className="px-4 py-3">マット 500円／マシン 1,000円（2027年1月のキャンペーン価格）</td><td className="px-4 py-3">マット 月4回 10,450円／通い放題 16,940円、マシン 月4回 15,400円（税込）</td><td className="px-4 py-3">マット・マシンのグループ、プライベート・男女可</td><td className="px-4 py-3">ミヤコ地下街2番出口 徒歩1分／平日 7:00〜21:30・土日祝 8:00〜19:00</td></tr>
            <tr className="border-b border-warm-200"><td className="px-4 py-3 font-medium">ピラティス&amp;ジム 1to1 名古屋駅店</td><td className="px-4 py-3">0円（通常5,500円）</td><td className="px-4 py-3">40分 6,600円／60分 9,900円／80分 13,200円（税込・都度払い）</td><td className="px-4 py-3">マンツーマン・女性専用</td><td className="px-4 py-3">太閤通口 徒歩3分／7:00〜23:00</td></tr>
            <tr className="border-b border-warm-200 bg-warm-50"><td className="px-4 py-3 font-medium">メルメイク 名古屋駅店</td><td className="px-4 py-3">7,700円（当日入会で0円）</td><td className="px-4 py-3">50分 月2回 17,300円／月4回 33,000円／月6回 47,100円（税込）</td><td className="px-4 py-3">個室のマンツーマン</td><td className="px-4 py-3">地下鉄名古屋駅 徒歩4分／24時間</td></tr>
            <tr className="border-b border-warm-200"><td className="px-4 py-3 font-medium">ルルト 名駅店</td><td className="px-4 py-3">平日 3,000円／土日祝 5,000円（45分）</td><td className="px-4 py-3">月3回 29,700円／月4回 38,400円／月6回 55,800円／月8回 72,000円</td><td className="px-4 py-3">理学療法士監修のマンツーマン</td><td className="px-4 py-3">名古屋駅 徒歩5分／9:00〜21:00</td></tr>
          </tbody></table></div>
          <p className="text-xs text-warm-500 mt-3 leading-relaxed">入会金や初期費用は別にかかる店があります。出典：<a href="https://rintosull.jp/shop/aichi/nagoyaekimae/" target="_blank" rel="noopener noreferrer" className="underline">Rintosull 名古屋駅前店</a>／<a href="https://www.zenplace.co.jp/studios/pilates-meieki" target="_blank" rel="noopener noreferrer" className="underline">zen place 名駅</a>／<a href="https://www.zenplace.co.jp/price" target="_blank" rel="noopener noreferrer" className="underline">zen place 料金</a>／<a href="https://azure-collaboration.co.jp/studios/nagoya/" target="_blank" rel="noopener noreferrer" className="underline">1to1 名古屋駅店</a>／<a href="https://azure-collaboration.co.jp/price/" target="_blank" rel="noopener noreferrer" className="underline">1to1 料金</a>／<a href="https://mermake.co.jp/f-nagoya-pilates/" target="_blank" rel="noopener noreferrer" className="underline">メルメイク 名古屋駅店</a>／<a href="https://luluto.kabushikigaisya-rigakubody.co.jp/tenpo/pilates_meieki/" target="_blank" rel="noopener noreferrer" className="underline">ルルト 名駅店</a></p>
        </div></section>
        <TableOfContents areaName="名古屋駅" studioNames={[...studios].sort((a,b)=>(((b as any).officialUrl||'').includes('felmat')?1:0)-(((a as any).officialUrl||'').includes('felmat')?1:0)).map((s) => s.name)} />

        {/* Introduction */}
        <section className="py-12 bg-white">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="text-warm-600 leading-relaxed mb-8">
              本ページでは、名古屋駅エリアでおすすめのピラティススタジオ5選をまとめました。JR・名鉄・近鉄・地下鉄東山線・桜通線が集まる中部地方最大のターミナル駅である名古屋駅周辺には、マット&マシン両対応のスタジオからパーソナル専門、理学療法士監修の本格スタジオまで、さまざまなピラティススタジオがあります。
            </p>
            <div className="bg-warm-50 border-l-4 border-warm-400 p-6 mb-8">
              <h2 className="text-lg font-bold text-warm-900 mb-4">このような方におすすめです</h2>
              <ul className="space-y-2 text-warm-700">
                <li className="flex items-start">
                  <span className="text-warm-400 mr-2">✓</span>
                  <span>名古屋駅でピラティススタジオを探している</span>
                </li>
                <li className="flex items-start">
                  <span className="text-warm-400 mr-2">✓</span>
                  <span>マシンピラティスを体験してみたい</span>
                </li>
                <li className="flex items-start">
                  <span className="text-warm-400 mr-2">✓</span>
                  <span>体験レッスンがあるスタジオを知りたい</span>
                </li>
                <li className="flex items-start">
                  <span className="text-warm-400 mr-2">✓</span>
                  <span>パーソナルレッスンで集中して通いたい</span>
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

        <PriceComparisonTable studios={studios} areaName="名古屋駅" />

        {/* Studios List */}
        <section className="py-16 bg-warm-50" id="studios">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">
              名古屋駅のおすすめピラティススタジオ5選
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
              名古屋駅のピラティス料金相場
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
                    <td className="px-4 py-3">8,800円〜15,400円</td>
                  </tr>
                  <tr className="border-b border-warm-200 bg-warm-50">
                    <td className="px-4 py-3 font-medium">パーソナルレッスン</td>
                    <td className="px-4 py-3">月4回 33,000円〜38,400円（1to1 は40分 6,600円の都度払い）</td>
                  </tr>
                  <tr className="border-b border-warm-200">
                    <td className="px-4 py-3 font-medium">体験レッスン</td>
                    <td className="px-4 py-3">無料（1to1・Rintosull）〜7,700円（メルメイク・当日入会で0円）。zen place のマットは500円（2027年1月のキャンペーン価格）、ルルトは平日3,000円・土日祝5,000円</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="text-warm-600 mt-4 text-sm leading-relaxed">
              名古屋駅はビジネス街としての性格が強く、仕事帰りの利用を想定した夜間プランや回数券プランが充実しています。賃料が高めのエリアのため料金は全体的にやや高い傾向ですが、法人契約や福利厚生割引に対応しているスタジオもあるのでご確認ください。近隣の栄エリアと比較検討する方も多いので、両エリアの体験レッスンを受けてみるのも賢い選び方です。
            </p>
          </div>
        </section>

        {/* Cautions Section */}
        <section className="py-16 bg-warm-50" id="cautions">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">
              名古屋駅でスタジオを選ぶ際の注意点
            </h2>
            <div className="space-y-6">
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">名古屋駅からのルートは事前に確認を</h3>
                <p className="text-warm-600 leading-relaxed">
                  名古屋駅エリアのスタジオは名古屋駅周辺が中心です。駅の出口によってスタジオまでの距離が変わることがあるため、初めて訪れる際はGoogleマップで経路を確認し、余裕を持って到着できるようにすることをおすすめします。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">ビジネス街特有の予約傾向を把握</h3>
                <p className="text-warm-600 leading-relaxed">
                  名古屋駅はオフィス街のため、平日ランチタイム（12時〜13時）と夕方以降（18時〜21時）に予約が集中する傾向があります。逆に土日は比較的空いているスタジオが多いので、平日に通いづらい方は週末を狙うのも手です。また、祝日は営業時間が変更になることがあるので事前にご確認ください。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">入会キャンペーンの条件と最低契約期間を確認</h3>
                <p className="text-warm-600 leading-relaxed">
                  名古屋駅エリアの多くのスタジオでは、初月無料や入会金無料などの魅力的なキャンペーンを実施しています。ただし、3〜6ヶ月の最低契約期間が条件になっていることが大半です。途中解約すると違約金が発生するケースもあるため、契約前に期間と条件を必ずご確認ください。月の途中入会は日割り計算になるかもご確認ください。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">近隣エリアのスタジオもあわせて比較する</h3>
                <p className="text-warm-600 leading-relaxed">
                  名古屋駅エリアだけでなく、近隣の<Link href="/area/sakae/" className="text-warm-700 underline hover:text-warm-900">栄</Link>、<Link href="/area/nagoya/" className="text-warm-700 underline hover:text-warm-900">名古屋</Link>、<Link href="/area/kanazawa/" className="text-warm-700 underline hover:text-warm-900">金沢</Link>エリアにもピラティススタジオがあります。通勤経路や生活圏に合わせて複数エリアのスタジオを比較すると、より自分に合ったスタジオが見つかる可能性が高まります。エリアをまたいで通い放題が使えるチェーン店もご検討ください。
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
                  <strong>名古屋駅エリアの豆知識：</strong>名古屋駅はビジネスパーソンの利用が多いエリアです。スーツやオフィスカジュアルで来てそのまま着替えたい方は、ロッカールームの広さやシャワーの有無を重視してスタジオをお選びください。ウェアレンタルがあれば、大きな荷物を持ち歩く必要がありません。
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
                  リーズナブルな価格でマシンピラティスを始めたい方におすすめです。グループレッスン中心で気軽に通えます。
                </p>
                <ul className="space-y-2 text-sm">
                  <li className="text-warm-700">• Rintosull 名古屋駅前店（月4回 8,800円）</li>
                  <li className="text-warm-700">• zen place pilates 名駅（マット月4回 10,450円）</li>
                </ul>
              </div>
              <div className="border border-warm-200 rounded-lg p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-warm-900 mb-4">パーソナル重視</h3>
                <p className="text-warm-600 text-sm mb-4">
                  完全マンツーマンで短期間で効果を出したい方向けです。オーダーメイドのプログラムで効率的にトレーニングです。
                </p>
                <ul className="space-y-2 text-sm">
                  <li className="text-warm-700">• ピラティス&ジム 1to1 名古屋駅店</li>
                  <li className="text-warm-700">• ルルト 名駅店（理学療法士監修）</li>
                </ul>
              </div>
              <div className="border border-warm-200 rounded-lg p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-warm-900 mb-4">駅近・通いやすさ</h3>
                <p className="text-warm-600 text-sm mb-4">
                  名古屋駅から徒歩5分以内です。JR・名鉄・近鉄・地下鉄からアクセス抜群のスタジオです。
                </p>
                <ul className="space-y-2 text-sm">
                  <li className="text-warm-700">• zen place pilates 名駅（ミヤコ2出口徒歩1分）</li>
                  <li className="text-warm-700">• Rintosull 名古屋駅前店（L2出入口徒歩1分）</li>
                  <li className="text-warm-700">• 1to1 名古屋駅店（太閤通口徒歩3分）</li>
                  <li className="text-warm-700">• ルルト 名駅店（徒歩5分）</li>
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
                週1〜2回（月4〜8回）からスタートするのがおすすめです。まずは身体を慣らすことが大切です。継続期間は最低でも2〜3ヶ月です。この期間で効果を実感される方が多くみられます。
              </p>
              <h3 className="text-xl font-bold text-warm-900 mb-4">ボディメイクが目的の方</h3>
              <p className="text-warm-600 leading-relaxed mb-6">
                週2〜3回（月8〜12回）がおすすめです。しっかりと身体を変えたい方は頻度を上げることで効果も早く現れます。3〜6ヶ月継続すると、周りからも変化を実感してもらえるレベルの変化が期待できます。
              </p>
              <h3 className="text-xl font-bold text-warm-900 mb-4">体型維持・健康管理が目的の方</h3>
              <p className="text-warm-600 leading-relaxed">
                週1回（月4回）のペースで継続するのがおすすめです。無理なく長く続けられる頻度が理想です。ピラティスは継続が何より大切です。無理のないペースで通うことが大切です。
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
                <h3 className="text-lg font-bold text-warm-900 mb-2">予算 〜10,000円</h3>
                <p className="text-3xl font-bold text-warm-800 mb-4">月4回</p>
                <p className="text-sm text-warm-600 mb-4">
                  グループレッスンが中心です。マシンピラティスも手頃な価格で始められます。
                </p>
                <ul className="text-sm text-warm-700 space-y-1">
                  <li>• Rintosull 名古屋駅前店（月4回 8,800円）</li>
                </ul>
              </div>
              <div className="border-2 border-warm-500 rounded-lg p-6 text-center bg-warm-50">
                <div className="inline-block bg-warm-800 text-white text-xs px-3 py-1 rounded-full mb-2">人気</div>
                <h3 className="text-lg font-bold text-warm-900 mb-2">予算 10,000〜20,000円</h3>
                <p className="text-3xl font-bold text-warm-800 mb-4">月4回</p>
                <p className="text-sm text-warm-600 mb-4">
                  マシン完備の大手スタジオです。マット・マシン選択可能です。
                </p>
                <ul className="text-sm text-warm-700 space-y-1">
                  <li>• zen place 名駅（マット月4回 10,450円・マシン月4回 15,400円）</li>
                </ul>
              </div>
              <div className="border-2 border-warm-300 rounded-lg p-6 text-center">
                <h3 className="text-lg font-bold text-warm-900 mb-2">予算 20,000円〜</h3>
                <p className="text-3xl font-bold text-warm-800 mb-4">月4回</p>
                <p className="text-sm text-warm-600 mb-4">
                  完全パーソナルレッスンです。短期集中で成果を目指したい方向けです。
                </p>
                <ul className="text-sm text-warm-700 space-y-1">
                  <li>• 1to1 名古屋駅店（40分 6,600円・都度払い）</li>
                  <li>• メルメイク 名古屋駅店（月4回 33,000円）</li>
                  <li>• ルルト 名駅店（月4回 38,400円）</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* How to Choose */}
        <section className="py-16 bg-warm-50" id="how-to-choose">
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
                  まずは自分がピラティスで何を達成したいのかを明確にすることをおすすめします。ダイエット、姿勢改善、体幹強化、リラックスなど、目的によって最適なスタジオやプログラムは変わります。身体の不調改善ならルルト名駅店、ボディメイクなら1to1名古屋駅店など、目的に合ったスタジオをお選びください。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <div className="flex items-center mb-4">
                  <span className="bg-warm-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">2</span>
                  <h3 className="text-xl font-bold text-warm-900">予算を決める</h3>
                </div>
                <p className="text-warm-600 leading-relaxed">
                  名古屋駅エリアの料金は、グループレッスンの月4回で8,800円〜15,400円です。マンツーマンは月4回33,000円からです。無理なく継続できる予算を決めることをおすすめします。長く続けるためには、金銭的な負担が少ないことも大切です。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <div className="flex items-center mb-4">
                  <span className="bg-warm-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">3</span>
                  <h3 className="text-xl font-bold text-warm-900">体験レッスンに行く</h3>
                </div>
                <p className="text-warm-600 leading-relaxed">
                  気になるスタジオを2-3つピックアップしたら、必ず体験レッスンに行くことをおすすめします。スタジオの雰囲気、インストラクターとの相性、設備の充実度などは実際に行ってみないとわかりません。今回紹介した4スタジオはいずれも体験レッスンを提供しているので、体験レッスンをご利用ください。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <div className="flex items-center mb-4">
                  <span className="bg-warm-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">4</span>
                  <h3 className="text-xl font-bold text-warm-900">通いやすさを確認する</h3>
                </div>
                <p className="text-warm-600 leading-relaxed">
                  通いにくい場所にあるスタジオは、継続が難しくなります。名古屋駅はJR・名鉄・近鉄・地下鉄東山線・桜通線が集まる中部地方最大のターミナル駅です。zen place pilates名駅はミヤコ2出口徒歩1分、1to1名古屋駅店は太閤通口徒歩3分と、いずれも駅近で通いやすい立地にあります。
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
              今回は名古屋駅のおすすめピラティススタジオ5選をご紹介しました。
            </p>
            <p className="text-warm-600 leading-relaxed mb-6">
              名古屋駅はJR・名鉄・近鉄・地下鉄東山線・桜通線が集まる中部地方最大のターミナル駅です。マット&マシン両対応のzen place pilates名駅、パーソナル専門の1to1名古屋駅店、理学療法士監修のルルト名駅店、女性専用のRintosull名古屋と、それぞれ特徴の異なるスタジオが揃っています。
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
              名古屋駅エリアのスタジオはいずれも体験レッスンを実施中です。<br />
              まずは体験レッスンへの参加をおすすめします。
            </p>
            <Link
              href="#studios"
              className="inline-block bg-white text-warm-800 px-10 py-4 text-sm font-bold uppercase tracking-wider hover:bg-warm-100 transition-all rounded"
            >
              おすすめスタジオ一覧に戻る
            </Link>
          </div>
        </section>
      </main>

      {/* AIスタジオ相談（遅延ロード・エリア自動セット） */}
      <ConsultantSection areaKey="nagoya-station" areaName="名古屋駅" />

      <RelatedAreas currentSlug="nagoya-station" />
      <SiteFooter />
      <Script src="https://unpkg.com/lucide@latest" strategy="lazyOnload" />
    </>
  )
}

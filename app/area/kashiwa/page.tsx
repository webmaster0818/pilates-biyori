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
  alternates: { canonical: 'https://biyori-pilates.com/area/kashiwa/' },
  title: '柏のピラティス6社を比較｜無料体験3社・月額最安7,700円〜',
  description: '柏エリアでおすすめのピラティススタジオを料金・無料体験・マシン対応で比較しています。初心者向けの選び方、駅近スタジオ、体験レッスンの有無までわかります。',
  keywords: 'ピラティス,柏,千葉,スタジオ,おすすめ,マシンピラティス,体験レッスン,料金,比較',
}

const studios = [
  {
    name: 'ピラティスK 柏店',
    officialUrl: 'https://t.afi-b.com/visit.php?a=O11543l-G384824n&p=E9887623',
    image: '/images/studios/pilates-k.webp',
    price: '月4回 13,420円',
    trial: '体験レッスン 0円',
    features: ['女性専用', '柏駅徒歩3分', '部位別プログラム', '0円体験'],
    description: '女性専用マシンピラティス専門スタジオです。柏駅東口から徒歩3分です。音楽に合わせた楽しいレッスンと部位別ボディメイクプログラムが充実しています。お腹・お尻・二の腕・脚・背中に特化したプログラムで効率的にボディメイクを目指せます。',
    access: 'JR常磐線・東武野田線「柏駅」東口 徒歩3分',
    address: '千葉県柏市柏1丁目4-26 第二藤川ビル 7F',
    popularPlan: {
      name: 'マンスリー4メンバー（月4回）',
      description: '女性専用マシンピラティス月4回です。部位別プログラムも選べます。',
      price: '月4回 13,420円（税込）',
    },
    options: ['マンスリー8メンバー（月8回 16,170円）', 'マンスリープレミアムメンバー（毎日2レッスン 18,920円）', '施設維持費 月825円', '初期費用 13,530円（入会時・キャンペーンあり）'],
    userProfile: {
      ageRange: '20代〜40代が中心',
      genderRatio: '女性100%（女性専用）',
      purpose: ['ボディメイク', 'ダイエット', '姿勢改善', '運動不足解消'],
    },
    basicInfo: {
      hours: '火・金 10:00-15:00,17:30-22:00 / 水 10:00-14:00,17:30-22:00 / 木 17:30-22:00 / 土祝 10:00-18:30 / 日 10:00-17:30',
      closed: '月曜日',
      facilities: ['リフォーマーマシン', '更衣室', 'ロッカー', 'パウダールーム'],
    },
  },
  {
    name: 'zen place pilates 柏スタジオ',
    officialUrl: 'https://t.felmat.net/fmcl?ak=T98993.1.K142573W.U1357808',
    image: '/images/studios/zen-place-pilates.webp',
    price: '月4回 9,625円〜',
    trial: 'マットグループ初回体験 500円（2027年1月の体験キャンペーン・通常最大3,300円）／マシングループ初回体験 1,000円（通常5,000円）／2026-12-29公式確認',
    features: ['柏駅徒歩1分', '2025年新規OPEN', '男性利用可', '全国他店利用'],
    description: 'ピラティス専門の大手スタジオです。柏駅から徒歩1分です。2025年1月にオープンした新しいスタジオです。マットグループ・マシングループ・プライベートの3タイプです。全国150店舗以上で他店利用可能です。朝7時から夜22時まで幅広い時間帯でレッスンを提供しています。',
    access: 'JR常磐線・東武野田線「柏駅」東口 徒歩1分',
    address: '千葉県柏市柏1-2-37 柏ちば興銀ビル4F402',
    popularPlan: {
      name: 'フリープラン（マットグループ）',
      description: 'マットグループレッスン通い放題です。全国店舗で他店利用可能です。',
      price: '月額 14,960円（税込）',
    },
    options: ['マットグループ 月4回 9,625円／月6回 13,200円', 'マシングループ 月4回 15,400円／月8回 25,300円', 'プライベート 月4回 33,880円（体験 8,250円〜）', '入会金 22,000円（キャンペーンあり）'],
    userProfile: {
      ageRange: '20代〜50代が中心',
      purpose: ['姿勢改善', '体幹強化', 'リフレッシュ', '健康維持'],
    },
    basicInfo: {
      hours: '平日 8:30〜21:00 / 土日祝 8:30〜17:00',
      closed: '不定休',
      facilities: ['リフォーマー', 'キャデラック', 'チェア', 'ラダーバレル', 'マット', 'ロッカー'],
    },
  },
  {
    name: 'the SILK 柏店',
    officialUrl: 'https://t.felmat.net/fmcl?ak=X10489B.1.E162842X.U1357808',
    image: '/images/studios/the-silk.webp',
    price: '月3回 12,280円〜（別途施設利用料 月700円・税込）',
    trial: '体験レッスン 無料',
    features: ['女性専用', '柏駅徒歩1分', '手ぶらで体験可能', '初心者8割'],
    description: '女性専用マシンピラティススタジオです。柏駅から徒歩1分です。初心者が8割のスタジオで、難易度別・部位別にレッスンが分かれているため自分に合ったクラスが見つかります。パウダールームも充実しています。手ぶらで体験可能です。',
    access: 'JR常磐線・東武野田線「柏駅」徒歩1分',
    address: '千葉県柏市末広町4-13 関口由蔵ビル 3F',
    popularPlan: {
      name: 'Standard4（月4回）',
      description: '女性専用マシンピラティス月4回です。音楽に合わせた楽しいレッスンです。',
      price: '月4回 14,370円（税込）',
    },
    options: [
      'Light3（月3回 12,280円）',
      'Full（毎日1回 19,980円）',
      'Full Day（17,780円）',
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
    name: 'Mapila（マピラ）柏店',
    officialUrl: 'https://af.moshimo.com/af/c/click?a_id=5912521&p_id=6687&pc_id=19098&pl_id=85402',
    price: '月4回 7,700円／月8回 11,550円／フルタイム 14,300円（税込）',
    trial: '体験レッスンあり',
    features: ['女性専用', '柏駅徒歩1分', '予約不要', '割安'],
    description: '女性専用のマシンピラティススタジオです。柏駅東口改札から徒歩1分の柏モア2階です。ハーフタワーを使い、姿勢改善・体幹強化・ボディメイクを目的としたレッスンを行っています。柏店のレッスンは予約不要です。月会費7,700円〜で、このページの掲載店では最も低い料金です（公式の柏店ページ 2026年11月28日確認）。',
    access: 'JR・東武野田線「柏駅」東口改札から徒歩1分（柏モア 2階）',
    address: '千葉県柏市柏2丁目10-1 柏モア 2階',
    popularPlan: {
      name: '月額会員プラン',
      description: '女性専用マシンピラティスです。ハーフタワーを使います。柏店は予約不要です。',
      price: '月会費 7,700円〜（税込）',
    },
    options: [
      'マンスリー4 7,700円／マンスリー8 11,550円／デイタイム 11,550円／フルタイム 14,300円／プレミアム 15,950円／プラチナ 19,800円（税込）',
      '利用開始月の翌月から営業管理費 月980円',
      '料金・営業時間は公式の柏店ページ（2026年11月9日確認）',
      'ハーフタワーを使用',
      '柏店のみ予約不要（他店舗利用時は予約）',
    ],
    userProfile: {
      ageRange: '20代〜40代が中心',
      genderRatio: '女性100%（女性専用）',
      purpose: ['ボディメイク', 'ダイエット', '姿勢改善', '運動不足解消'],
    },
    basicInfo: {
      hours: '月・金 10:00〜22:00 / 火・水・木 9:30〜22:00 / 土日祝 8:30〜18:00',
      closed: '毎月5日・15日・25日・月末最終日・年末年始等',
      facilities: ['ハーフタワー', '更衣室', 'ロッカー'],
    },
  },
  {
    name: 'KASHIWA DE PILATES SHIP',
    image: '/images/studios/pilates-ship-kashiwa.webp',
    price: 'プライベートレッスン（詳細は公式サイト）',
    trial: '体験レッスンあり',
    features: ['理学療法士', 'プライベート専門', '柏駅近く', '医学的アプローチ'],
    description: '柏駅エリア唯一の理学療法士によるマシンピラティス専門スタジオです。完全プライベートレッスンで、医学的知識と運動療法の専門知識を持った指導者が一人ひとりの状態に合わせた安全で効果的なトレーニングを提供しています。腰痛・肩こりなど体の不調改善にも対応しています。',
    access: 'JR常磐線・東武野田線「柏駅」西口 徒歩圏内',
    address: '千葉県柏市旭町1丁目12-13 M\'s旭町Bld 3F',
    popularPlan: {
      name: 'プライベートレッスン',
      description: '理学療法士によるマンツーマンマシンピラティスです。完全オーダーメイドです。',
      price: '詳細は公式サイトでご確認ください',
    },
    options: [
      '完全プライベートレッスン',
      '回数券・月額プランあり',
      '理学療法士による指導',
      '体の不調改善にも対応',
    ],
    userProfile: {
      ageRange: '30代〜60代が中心',
      purpose: ['姿勢改善', '腰痛・肩こり改善', 'リハビリ', '体幹強化'],
    },
    basicInfo: {
      hours: '月〜火 10:00〜20:30（その他は公式サイトでご確認ください）',
      closed: '不定休',
      facilities: ['リフォーマー', 'キャデラック', '更衣室'],
    },
  },
  {
    name: 'Pilates Mee柏店',
    officialUrl: 'https://t.felmat.net/fmcl?ak=F10273P.1.9146255O.U1357808',
    image: '/images/studios/pilates-mee.webp',
    price: 'セミパーソナル月4回 19,800円 / パーソナル月4回 39,600円（税込）',
    priceList: ['体験レッスン無料', 'セミパーソナル：月2回 11,000円／月4回 19,800円／通い放題 37,500円（税込）', 'パーソナル：月2回 22,000円／月4回 39,600円／月8回 70,400円（税込）'],
    trial: '体験レッスン無料',
    features: ['女性専用', 'マシンピラティス専門', '最大3名セミパーソナル＋完全パーソナル'],
    description: '女性専用のマシンピラティス専門スタジオです。1セッション最大3名のセミパーソナル形式で、グループより手厚くパーソナルより通いやすい価格帯が特徴です。柏駅から徒歩4分です。',
    access: '柏駅 徒歩4分',
    address: '〒277-0021 千葉県柏市中央町２−２８ アーク柏中央402',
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
    answer: '問題ありません。柏エリアのスタジオはほとんどが初心者歓迎です。the SILKは体験者の約8割がピラティス未経験者です。KASHIWA DE PILATES SHIPは理学療法士によるプライベートレッスンで初心者にも丁寧に指導しています。',
  },
  {
    question: 'マットピラティスとマシンピラティスの違いは？',
    answer: 'マットは自重エクササイズ、マシンはリフォーマー等の専用マシンを使用しています。マシンは負荷調整しやすく初心者におすすめです。柏はマシン専門スタジオが特に充実しています。',
  },
  {
    question: '柏のピラティスの料金相場は？',
    answer: 'グループの月4回は、Mapila が7,700円、zen place のマットが9,625円、ピラティスK が13,420円、the SILK が14,370円です。セミパーソナルは Pilates Mee の月4回19,800円です（税込・2026年12月27日 各公式で確認）。',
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
    answer: '動きやすい服装と飲み物があれば問題ありません。the SILKは手ぶらで体験可能です（ウェア・タオル無料貸出）。ピラティスKは0円体験があります。',
  },
  {
    question: 'ピラティスとヨガの違いは何ですか？',
    answer: 'ピラティスは体幹強化・姿勢改善に特化しています。ヨガは柔軟性とリラックス重視です。zen placeはヨガスタジオも運営しており、両方楽しめます。',
  },
  {
    question: '男性でも通えるスタジオはありますか？',
    answer: 'zen place柏とKASHIWA DE PILATES SHIPは男性も通えます。the SILK、ピラティスK、Mapila、Pilates Meeは女性専用です。',
  },
  {
    question: '無料で体験できるスタジオは？',
    answer: 'ピラティスK・the SILK・Pilates Meeは体験が無料です。zen placeはマットグループ体験500円（2027年1月のキャンペーン価格）です。Mapilaも体験レッスンがあります。',
  },
  {
    question: 'ピラティスはどのくらいで効果が出ますか？',
    answer: '2ヶ月を過ぎた頃から効果を実感される方が多くなっています。最低2ヶ月は継続することをおすすめします。',
  },
]

export default function KashiwaPage() {
  return (
    <>
      <FAQSchema faqs={faqs} />
      <Navigation />
      <BreadcrumbSchema items={[
        { name: 'ホーム', url: 'https://biyori-pilates.com/' },
        { name: '地域別', url: 'https://biyori-pilates.com/area/' },
        { name: '柏', url: 'https://biyori-pilates.com/area/kashiwa/' },
      ]} />

      <main className="pt-20 bg-white">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-warm-50 to-warm-100 py-12 md:py-16">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="text-warm-400 text-xs mb-2">更新日 @2027年01月01日</p>
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-warm-900 mb-4">
              ピラティス柏おすすめ6選<br className="hidden md:block" />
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
              <span className="text-warm-600">柏</span>
            </nav>
          </div>
        </section>

        <AreaQuickAnswer areaName="柏（マピラ 柏店）" rows={[
          { label: '口コミ', text: '公式の柏店ページの「ユーザーの声」は5件（イニシャルのみ・日付と評点なし）で、内容は「インナーマッスルを意識できた」「姿勢が良くなった気がする」「手ぶらで仕事帰りに通える」「インストラクターが親切・丁寧」「体が軽くなった」です。柏店の利用者に限った声かは公式に記載がありません。Google の評点・件数は確認できなかったため載せていません。' },
          { label: '月会費', text: 'マンスリー4（月4回）7,700円・マンスリー8 11,550円・デイタイム（平日18時まで）11,550円・フルタイム 14,300円・プレミアム 15,950円・プラチナ 19,800円（税込）。利用開始月の翌月から営業管理費 月980円。柏店は予約不要で受けられます。' },
          { label: '入会時', text: '体験当日に入会すると事務手数料が無料です（公式のキャンペーン欄）。入会金の記載はありません。' },
          { label: '場所', text: '柏市柏2-10-1 柏モア 2階（柏駅 東口改札 徒歩1分）・女性専用。月・金 10:00〜22:00、火・水・木 9:30〜22:00、土日祝 8:30〜18:00。定休は毎月5日・15日・25日・月末最終日・年末年始等。' },
        ]} note={<>Mapila 柏店の公式ページの表記です（2026年11月9日確認）。ほかの5スタジオの料金は<a href="#studios" className="underline">スタジオ紹介</a>をご覧ください。出典: <a href="https://pilates-mapila.jp/kashiwa/" target="_blank" rel="noopener noreferrer" className="underline">Mapila 柏店 公式ページ</a></>} />

        <section className="py-8 bg-white" id="quick-table"><div className="max-w-5xl mx-auto px-6 lg:px-8"><h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-4 text-center">柏のピラティス早見表（料金・体験・場所）</h2><div className="bg-warm-50 border-l-4 border-warm-700 p-4 mb-5 text-sm text-warm-800 leading-relaxed space-y-2"><p className="font-bold">料金の答え（2026年12月27日に各公式ページで確認）</p><p>柏のグループレッスン月4回は、<strong>Mapila（マピラ）柏店の7,700円が最安</strong>です。zen place のマットが9,625円、ピラティスK が13,420円、the SILK が14,370円です（税込）。</p><p>体験が無料なのは、ピラティスK・the SILK・Pilates Mee の3店です。3名までのセミパーソナルは Pilates Mee の月4回 19,800円です。</p></div>
          <div className="overflow-x-auto"><table className="w-full min-w-[760px] text-sm border-collapse"><thead><tr className="bg-warm-800 text-white"><th className="px-4 py-3 text-left whitespace-nowrap">スタジオ</th><th className="px-4 py-3 text-left whitespace-nowrap">体験</th><th className="px-4 py-3 text-left whitespace-nowrap">月額・回数の料金</th><th className="px-4 py-3 text-left whitespace-nowrap">形式</th><th className="px-4 py-3 text-left whitespace-nowrap">場所・営業時間</th></tr></thead><tbody>
            <tr className="border-b border-warm-200"><td className="px-4 py-3 font-medium">Mapila 柏店</td><td className="px-4 py-3">公式サイトで確認</td><td className="px-4 py-3">月4回 7,700円／月8回 11,550円／平日昼 11,550円／フルタイム 14,300円（税込）。別に営業管理費 月980円</td><td className="px-4 py-3">予約不要のマシン・女性専用</td><td className="px-4 py-3">柏駅東口改札 徒歩1分／月金 10:00〜22:00・火〜木 9:30〜22:00・土日祝 8:30〜18:00</td></tr>
            <tr className="border-b border-warm-200 bg-warm-50"><td className="px-4 py-3 font-medium">zen place pilates 柏</td><td className="px-4 py-3">マット 500円／マシン 1,000円（2027年1月のキャンペーン価格）</td><td className="px-4 py-3">マット 月4回 9,625円／通い放題 14,960円、マシン 月4回 15,400円（税込）</td><td className="px-4 py-3">マット・マシンのグループ、プライベート・男女可</td><td className="px-4 py-3">柏駅東口 徒歩1分／平日 8:30〜21:00・土日祝 8:30〜17:00</td></tr>
            <tr className="border-b border-warm-200"><td className="px-4 py-3 font-medium">ピラティスK 柏店</td><td className="px-4 py-3">0円</td><td className="px-4 py-3">月4回 13,420円／月8回 16,170円（税込）。別に施設維持費 月825円</td><td className="px-4 py-3">マシンのグループ・女性専用</td><td className="px-4 py-3">柏駅東口 徒歩3分／火金 10:00〜15:00・17:30〜22:00、土祝 10:00〜18:30・月曜休</td></tr>
            <tr className="border-b border-warm-200 bg-warm-50"><td className="px-4 py-3 font-medium">the SILK 柏店</td><td className="px-4 py-3">0円（50分）</td><td className="px-4 py-3">月3回 12,280円／月4回 14,370円／平日昼の通い放題 17,780円／通い放題 19,980円（税込）。別に施設利用料 月700円</td><td className="px-4 py-3">マシンのグループ・女性専用</td><td className="px-4 py-3">柏駅 徒歩1分／7:30〜21:00</td></tr>
            <tr className="border-b border-warm-200"><td className="px-4 py-3 font-medium">Pilates Mee 柏店</td><td className="px-4 py-3">0円</td><td className="px-4 py-3">セミパーソナル 月2回 11,000円／月4回 19,800円／通い放題 37,500円、パーソナル 月4回 39,600円（税込）</td><td className="px-4 py-3">3名までのセミパーソナル・個別・女性専用</td><td className="px-4 py-3">柏駅 徒歩4分／9:00〜21:15</td></tr>
          </tbody></table></div>
          <p className="text-xs text-warm-500 mt-3 leading-relaxed">理学療法士が教える KASHIWA DE PILATES SHIP は、公式ページで料金を確認できていないため表に入れていません。出典：<a href="https://pilates-mapila.jp/kashiwa/" target="_blank" rel="noopener noreferrer" className="underline">Mapila 柏店</a>／<a href="https://www.zenplace.co.jp/studios/pilates-kashiwa" target="_blank" rel="noopener noreferrer" className="underline">zen place 柏</a>／<a href="https://www.zenplace.co.jp/price" target="_blank" rel="noopener noreferrer" className="underline">zen place 料金</a>／<a href="https://pilates-k.jp/studio/chiba-ken/kashiwa" target="_blank" rel="noopener noreferrer" className="underline">ピラティスK 柏店</a>／<a href="https://the-silk.co.jp/studios/chiba/kashiwa/" target="_blank" rel="noopener noreferrer" className="underline">the SILK 柏店</a>／<a href="https://m-pilates.com/shop/chiba/kashiwa/" target="_blank" rel="noopener noreferrer" className="underline">Pilates Mee 柏店</a></p>
        </div></section>
        <TableOfContents areaName="柏" studioNames={[...studios].sort((a,b)=>(((b as any).officialUrl||'').includes('felmat')?1:0)-(((a as any).officialUrl||'').includes('felmat')?1:0)).map((s) => s.name)} />

        {/* Introduction */}
        <section className="py-12 bg-white">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="text-warm-600 leading-relaxed mb-8">
              本ページでは、柏エリアでおすすめのピラティススタジオ6選をまとめました。
            </p>
            <div className="bg-warm-50 border-l-4 border-warm-400 p-6 mb-8">
              <h2 className="text-lg font-bold text-warm-900 mb-4">このような方におすすめです</h2>
              <ul className="space-y-2 text-warm-700">
                <li className="flex items-start">
                  <span className="text-warm-400 mr-2">✓</span>
                  <span>柏でピラティススタジオを探している</span>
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

        <PriceComparisonTable studios={studios} areaName="柏" />

        {/* Studios List */}
        <section className="py-16 bg-warm-50" id="studios">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">
              柏のおすすめピラティススタジオ6選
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
              柏のピラティス料金相場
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
                    <td className="px-4 py-3">7,700円〜15,400円</td>
                  </tr>
                  <tr className="border-b border-warm-200 bg-warm-50">
                    <td className="px-4 py-3 font-medium">パーソナルレッスン</td>
                    <td className="px-4 py-3">月4回 33,880円（zen place）〜39,600円（Pilates Mee）</td>
                  </tr>
                  <tr className="border-b border-warm-200">
                    <td className="px-4 py-3 font-medium">体験レッスン</td>
                    <td className="px-4 py-3">無料〜1,000円（プライベート体験を除く）</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="text-warm-600 mt-4 text-sm leading-relaxed">
              柏エリアは都心部と比較してテナント賃料が抑えめのため、同じ内容のレッスンでも料金がリーズナブルな傾向があります。通い放題プランの割安感が大きいエリアのため、週2回以上通える方には月額制プランをおすすめします。近隣の船橋エリアと比較検討する方も多いので、両エリアの体験レッスンを受けてみるのも賢い選び方です。
            </p>
          </div>
        </section>

        {/* Cautions Section */}
        <section className="py-16 bg-warm-50" id="cautions">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">
              柏でスタジオを選ぶ際の注意点
            </h2>
            <div className="space-y-6">
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">JR常磐線・東武野田線「柏駅」からのアクセスを事前確認</h3>
                <p className="text-warm-600 leading-relaxed">
                  柏エリアのスタジオは柏駅周辺に集中していますが、出口や改札によって徒歩時間が変わります。初回訪問時は余裕を持って10分前に到着できるよう、事前にルートをご確認ください。柏駅は複数路線が乗り入れるため、利用路線によって最適な出口が異なります。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">スタジオ数が限られるため早めの予約を</h3>
                <p className="text-warm-600 leading-relaxed">
                  柏エリアは都心と比べてスタジオの選択肢が限られるため、人気のスタジオ・時間帯は予約が埋まりやすい傾向があります。特に土曜午前は混み合うことが多いので、1週間前には予約を入れておくのがおすすめです。車で通う方は駐車場の有無もご確認ください。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">通い放題プランと回数制プランを比較検討</h3>
                <p className="text-warm-600 leading-relaxed">
                  柏エリアでは、通い放題プランが都心部より割安に設定されている傾向があります。週2回以上通う場合は通い放題が割安ですが、月1〜2回のペースであれば回数券やドロップインの方が割安な場合もあります。自分の通う頻度を想定してプランをお選びください。初月は回数制で様子を見る方法もあります。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">近隣エリアのスタジオもあわせて比較する</h3>
                <p className="text-warm-600 leading-relaxed">
                  柏エリアだけでなく、近隣の<Link href="/area/funabashi/" className="text-warm-700 underline hover:text-warm-900">船橋</Link>、<Link href="/area/chiba/" className="text-warm-700 underline hover:text-warm-900">千葉</Link>、<Link href="/area/kita-senju/" className="text-warm-700 underline hover:text-warm-900">北千住</Link>エリアにもピラティススタジオがあります。通勤経路や生活圏に合わせて複数エリアのスタジオを比較すると、より自分に合ったスタジオが見つかる可能性が高まります。エリアをまたいで通い放題が使えるチェーン店もご検討ください。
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
                  <strong>柏エリアの豆知識：</strong>柏エリアは車で通う方も多いため、駐車場の有無や提携コインパーキングを事前にご確認ください。車なら荷物の心配が少ないので、シャワー後の着替えやヘアドライヤーなども余裕を持って準備できます。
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
                  月額1万円以下で通えるスタジオです。
                </p>
                <ul className="space-y-2 text-sm">
                  <li className="text-warm-700">• Mapila（月会費 7,700円〜）</li>
                  <li className="text-warm-700">• zen place（マット月4回 9,625円）</li>
                </ul>
              </div>
              <div className="border border-warm-200 rounded-lg p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-warm-900 mb-4">女性専用</h3>
                <p className="text-warm-600 text-sm mb-4">
                  女性だけの安心空間です。
                </p>
                <ul className="space-y-2 text-sm">
                  <li className="text-warm-700">• the SILK 柏（手ぶら体験無料）</li>
                  <li className="text-warm-700">• ピラティスK 柏（0円体験）</li>
                  <li className="text-warm-700">• Mapila 柏（予約不要）</li>
                </ul>
              </div>
              <div className="border border-warm-200 rounded-lg p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-warm-900 mb-4">プライベート</h3>
                <p className="text-warm-600 text-sm mb-4">
                  マンツーマンで丁寧に指導しています。
                </p>
                <ul className="space-y-2 text-sm">
                  <li className="text-warm-700">• PILATES SHIP（理学療法士指導）</li>
                  <li className="text-warm-700">• zen place（プライベートレッスン）</li>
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
                  費用を抑えたい方向けです。
                </p>
                <ul className="text-sm text-warm-700 space-y-1">
                  <li>• Mapila（7,700円〜）</li>
                  <li>• zen place（9,625円〜/月4回）</li>
                </ul>
              </div>
              <div className="border-2 border-warm-500 rounded-lg p-6 text-center bg-warm-50">
                <div className="inline-block bg-warm-800 text-white text-xs px-3 py-1 rounded-full mb-2">人気</div>
                <h3 className="text-lg font-bold text-warm-900 mb-2">予算 13,000〜15,000円</h3>
                <p className="text-3xl font-bold text-warm-800 mb-4">月4回</p>
                <p className="text-sm text-warm-600 mb-4">
                  充実のプログラムです。
                </p>
                <ul className="text-sm text-warm-700 space-y-1">
                  <li>• ピラティスK（13,420円〜）</li>
                  <li>• the SILK（14,370円〜/月4回）</li>
                </ul>
              </div>
              <div className="border-2 border-warm-300 rounded-lg p-6 text-center">
                <h3 className="text-lg font-bold text-warm-900 mb-2">予算 16,000〜21,000円</h3>
                <p className="text-3xl font-bold text-warm-800 mb-4">通い放題</p>
                <p className="text-sm text-warm-600 mb-4">
                  毎日通いたい方向けです。
                </p>
                <ul className="text-sm text-warm-700 space-y-1">
                  <li>• ピラティスK（16,170円/月8回）</li>
                  <li>• the SILK（19,980円/通い放題）</li>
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
                  ダイエット、姿勢改善、体幹強化など目的によって最適なスタジオは変わります。体の不調改善ならPILATES SHIPがおすすめです。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <div className="flex items-center mb-4">
                  <span className="bg-warm-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">2</span>
                  <h3 className="text-xl font-bold text-warm-900">予算を決める</h3>
                </div>
                <p className="text-warm-600 leading-relaxed">
                  柏のグループ月4回は7,700円〜15,400円です。入会金やキャンペーンもご確認ください。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <div className="flex items-center mb-4">
                  <span className="bg-warm-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">3</span>
                  <h3 className="text-xl font-bold text-warm-900">体験レッスンに行く</h3>
                </div>
                <p className="text-warm-600 leading-relaxed">
                  ピラティスK・the SILK・Pilates Meeは体験が無料です。zen placeのマットは500円（2027年1月のキャンペーン価格）で体験可能です。まずは気になるスタジオで体験してみることをおすすめします。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <div className="flex items-center mb-4">
                  <span className="bg-warm-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">4</span>
                  <h3 className="text-xl font-bold text-warm-900">通いやすさを確認する</h3>
                </div>
                <p className="text-warm-600 leading-relaxed">
                  柏はJR常磐線・東武野田線が乗り入れる主要駅です。zen place・the SILK・Mapilaは徒歩1分、ピラティスKは徒歩3分と駅近スタジオが充実しています。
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
              本ページでは、柏エリアのおすすめピラティススタジオについてご紹介しました。
            </p>
            <p className="text-warm-600 leading-relaxed mb-6">
              本ページでは、柏にあるピラティススタジオから選んだスタジオを掲載しています。スタジオ選びの際の候補としてご活用ください。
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
              ピラティスK・the SILK・Pilates Meeは体験が無料です。<br />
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
      <ConsultantSection areaKey="kashiwa" areaName="柏" />

      {/* g1-link-202609 */}

      <div className="my-8 bg-white border border-warm-200 p-5">

        <p className="text-xs text-warm-400 uppercase tracking-[0.15em] mb-2">店舗別ガイド</p>

        <p className="text-sm text-warm-700 font-light leading-relaxed mb-3">このエリアの店舗別に料金・体験レッスン・アクセスを整理した詳細ページがあります。</p>

        <div className="flex flex-wrap gap-2">

          <Link href="/brands/the-silk-kashiwa/" className="text-xs text-warm-800 border border-warm-300 bg-white px-3 py-1.5 hover:border-warm-500 transition-colors">the SILK 柏店の料金・体験を見る</Link>

        </div>

      </div>


      <RelatedAreas currentSlug="kashiwa" />
      <SiteFooter />
      <Script src="https://unpkg.com/lucide@latest" strategy="lazyOnload" />
    </>
  )
}

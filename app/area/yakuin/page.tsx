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
  alternates: { canonical: 'https://biyori-pilates.com/area/yakuin/' },
  title: '薬院のピラティス｜初心者可・無料体験で選ぶ料金比較',
  description: '薬院エリアでおすすめのピラティススタジオを料金・無料体験・マシン対応で比較しています。初心者向けの選び方、駅近スタジオ、体験レッスンの有無までわかります。',
  keywords: 'ピラティス,薬院,福岡,スタジオ,おすすめ,マシンピラティス,体験レッスン,料金,比較,zen place,CLUB PILATES,AR pilates,edgy pilates',
}

const studios = [
  {
    name: 'zen place pilates 福岡薬院',
    officialUrl: 'https://t.felmat.net/fmcl?ak=T98993.1.K142573W.U1357808',
    image: '/images/studios/zen-place-pilates.webp',
    price: '月4回 10,450円〜',
    trial: 'マットグループ初回体験 500円（2027年1月の体験キャンペーン・通常最大3,300円）／2026-12-29公式確認',
    features: ['マット&マシン完備', '各プラン最安価格帯', '薬院エリア', 'エデュケーター養成'],
    description: '全国130店舗以上を展開する大手ピラティススタジオの福岡薬院スタジオです。マットピラティスからマシンピラティスまで豊富なレッスンメニューを用意しています。各プランが最安価格帯で設定されており、コストパフォーマンスに優れています。解剖学に基づいた科学的なアプローチと経験豊富なエデュケーターによる質の高い指導が特徴です。初心者から経験者まで幅広いレベルに対応しています。',
    access: '地下鉄七隈線「薬院大通駅」動植物園口 徒歩4分',
    address: '福岡県福岡市中央区薬院4丁目3-5 セレス薬院 3階',
    popularPlan: {
      name: 'マットグループ月4回',
      description: 'マットグループレッスン（マットピラティス・ヨガ）を月4回受講できます。マシンのリフォーマーグループは別プラン（月4回 15,400円・グレード共通・開催の有無はスタジオにより異なります）です。',
      price: '月4回 10,450円〜（税込）',
    },
    options: [
      'マットグループレッスン',
      'マシングループレッスン',
      'プライベートレッスン（月4回 38,280円）',
      '全店舗利用可能プランあり',
      'エデュケーター養成コース（別途）',
    ],
    userProfile: {
      ageRange: '20代〜50代が中心',
      purpose: ['姿勢改善', '体幹強化', 'リフレッシュ', '健康維持'],
    },
    basicInfo: {
      hours: '平日 7:00〜21:00 / 土日祝 7:00〜18:00（店舗により異なる）',
      closed: '不定休',
      facilities: ['リフォーマー', 'チェア', 'バレル', 'シャワー', 'ロッカー', 'Wi-Fi'],
    },
  },
  {
    name: 'CLUB PILATES 福岡赤坂薬院店',
    officialUrl: 'https://af.moshimo.com/af/c/click?a_id=5805739&p_id=4728&pc_id=12432&pl_id=62359',
    image: '/images/studios/club-pilates.webp',
    price: '公式の店舗ページに月額の記載なし（12月29日確認）',
    trial: '体験レッスン 無料（30分）',
    features: ['世界最大級チェーン', '警固交差点徒歩1分', '8種類のマシン', 'レベル別クラス'],
    description: '世界最大級のピラティスチェーン「CLUB PILATES」の福岡赤坂薬院店です。警固交差点から徒歩1分の立地です。リフォーマーをはじめ8種類の本格マシンを使ったグループレッスンを提供しています。レベル1（初心者）からレベル2.5（上級）まで段階別のクラス構成で、自分のペースでステップアップ可能です。海外研修を受けた質の高いインストラクターが在籍しています。',
    access: '警固交差点から徒歩1分',
    address: '福岡県福岡市中央区警固1-12-11 アーバンスクエア警固 1階',
    popularPlan: {
      name: 'EFTプラン（月4回）',
      description: '世界最大級チェーンの本格マシンピラティスです。レベル別クラスで初心者でも安心です。',
      price: '店舗により異なる（公式の店舗ページで確認）',
    },
    options: ['料金は店舗により異なる（公式の店舗ページで確認）', '参考：公式店舗ページの月4回 10,890〜17,050円／通い放題 17,490〜40,590円（2026年10月14日・86店舗）', '入会金 5,500円（税込）'],
    userProfile: {
      ageRange: '20代〜40代が中心（全体の75%）',
      purpose: ['ボディメイク', '姿勢改善', '体幹強化', 'ダイエット'],
    },
    basicInfo: {
      hours: '月〜金 7:00〜21:00・日 7:00〜18:00（公式の店舗ページ）',
      closed: '不定休',
      facilities: ['リフォーマー', 'EXOチェア', 'スプリングボード', 'TRX', 'ロッカー', '更衣室'],
    },
  },
  {
    name: 'AR pilates',
    image: '/images/studios/ar-pilates-yakuin.webp',
    price: '都度利用 8,800円〜/回',
    trial: '初回カウンセリング付き体験あり',
    features: ['女性専用', '完全プライベート', '理学療法士在籍', '都度利用制'],
    description: '女性専用・完全プライベートのピラティススタジオです。理学療法士が在籍しており、体の状態を専門的に評価したうえで一人ひとりに最適なプログラムを提供しています。産後ケアや姿勢改善、慢性的な不調の改善など、医学的な視点からのアプローチが特徴です。都度利用制なので月額に縛られず自分のペースで通えます。完全個室のプライベート空間で集中してレッスンを受けられます。',
    access: '薬院エリア（詳細は公式サイトでご確認ください）',
    address: '福岡県福岡市中央区薬院（詳細は公式サイトでご確認ください）',
    popularPlan: {
      name: '都度利用プラン',
      description: '完全プライベート・理学療法士による専門指導しています。月額制ではなく都度利用で自分のペースで通えます。',
      price: '1回 8,800円〜（税込）',
    },
    options: [
      '都度利用（1回 8,800円〜）',
      '初回カウンセリング付き体験あり',
      '回数券あり（詳細は公式サイトで確認）',
      '産後ケアプログラム対応',
    ],
    userProfile: {
      ageRange: '30代〜50代が中心',
      genderRatio: '女性100%（女性専用）',
      purpose: ['産後ケア', '姿勢改善', '慢性不調改善', '体幹強化'],
    },
    basicInfo: {
      hours: '完全予約制（公式サイトでご確認ください）',
      closed: '不定休',
      facilities: ['リフォーマー', '完全個室', '更衣室'],
    },
  },
  {
    name: 'edgy pilates studio',
    image: '/images/studios/edgy-pilates-yakuin.webp',
    price: 'マットグループ 月4回 12,000円〜（税抜）',
    trial: '体験 マット2,500円／シルクサスペンション3,000円／マシン4,000円／パーソナル6,500円（税抜・1回限り）',
    features: ['マット・マシン・シルクサスペンション・パーソナル', '福岡市中央区薬院', 'マットは定員8名・マシンは定員4名', '入会金/年会費 11,000円'],
    description: '福岡市中央区薬院のピラティススタジオです。公式の料金ページでは、マットピラティス（定員8名）・シルクサスペンション（定員8名）・マシンのグループ（定員4名）と、パーソナルのレッスンが案内されています。月謝（月4回）はマット12,000円・シルクサスペンション14,000円・マシン18,000円・パーソナル28,000円（税抜）で、別に入会金/年会費11,000円がかかります（公式 edgy-pilates.com/price/・2026年11月13日確認）。',
    access: '西鉄「薬院駅」徒歩5分・地下鉄「薬院大通駅」徒歩2分（公式サイトの表記）',
    address: '福岡県福岡市中央区薬院（詳細は公式サイトでご確認ください）',
    popularPlan: {
      name: '月謝（月4回）',
      description: '1週間に1回、特定の曜日に参加する月謝制です（公式の料金ページ）。',
      price: 'マット 12,000円／シルクサスペンション 14,000円／マシン 18,000円／パーソナル 28,000円（税抜）',
    },
    options: [
      '月謝（月4回）',
      '5回チケット（3ヶ月有効）：マット 17,500円／マシン 25,000円（税抜）',
      '都度（1回）：マット 4,000円／マシン 5,500円（税抜）',
      '体験（1回限り）：マット 2,500円〜（税抜）',
    ],
    userProfile: {
      ageRange: '20代〜40代が中心',
      purpose: ['ボディメイク', '姿勢改善', 'リフレッシュ', 'ダイエット'],
    },
    basicInfo: {
      hours: '公式サイトでご確認ください',
      closed: '不定休',
      facilities: ['リフォーマー', '更衣室', 'ロッカー'],
    },
  },
]

const faqs = [
  {
    question: 'ピラティス初心者でも大丈夫ですか？',
    answer: '問題ありません。薬院エリアのスタジオはほとんどが初心者歓迎です。zen place pilates福岡薬院は初心者向けクラスが充実しています。CLUB PILATES福岡赤坂薬院店はレベル別クラスで段階的にステップアップ可能です。AR pilatesは理学療法士が一人ひとりに合わせたプログラムを提供してくれます。',
  },
  {
    question: 'マットピラティスとマシンピラティスの違いは？',
    answer: 'マットピラティスは自重を使ったエクササイズ、マシンピラティスはリフォーマーなどの専用マシンを使用します。マシンはバネの力で負荷を調整できるため初心者にもおすすめです。薬院エリアではzen place pilates（マット&マシン両対応）、CLUB PILATES・edgy pilates studio（マシン専門）が対応しています。',
  },
  {
    question: '薬院のピラティスの料金相場は？',
    answer: 'zen place pilates福岡薬院はマットの月4回が10,450円、リフォーマーの月4回が15,400円（税込）です。CLUB PILATES福岡赤坂薬院店は、公式の店舗ページに月額の記載がありません。edgy pilates studioはマットグループの月謝（月4回）12,000円〜（税抜）、AR pilatesは都度利用で1回8,800円〜です。目的と頻度に合わせてお選びください。',
  },
  {
    question: 'どのくらいの頻度で通えばいいですか？',
    answer: '初心者は週1〜2回がおすすめです。慣れてきたら週2〜3回に増やすと効果を実感しやすくなります。AR pilatesの都度利用制なら、自分のペースで無理なく通えます。大切なのは継続することです。最低2〜3ヶ月続けることをおすすめします。',
  },
  {
    question: 'ピラティスで痩せますか？',
    answer: 'インナーマッスルを鍛えることで基礎代謝が上がり、太りにくい体質づくりにつながります。edgy pilates studioやCLUB PILATESのマシンピラティスなら効率的にボディメイクが可能です。2〜3ヶ月の継続で効果を実感される方が多くなっています。',
  },
  {
    question: '体験レッスンは何を持っていけばいいですか？',
    answer: '動きやすい服装と飲み物があれば問題ありません。zen place pilates福岡薬院はマットグループの体験500円（2027年1月のキャンペーン価格）、CLUB PILATES福岡赤坂薬院店・edgy pilates studioも体験レッスンを実施中です。AR pilatesは初回カウンセリング付き体験があります。まずは体験レッスンで実際の雰囲気をご確認ください。',
  },
  {
    question: '女性専用のスタジオはありますか？',
    answer: 'AR pilatesが女性専用・完全プライベートのスタジオです。理学療法士が在籍しており、産後ケアや体の不調改善にも対応しています。人目を気にせず集中できる個室環境が特徴です。',
  },
  {
    question: '薬院駅からのアクセスは？',
    answer: '薬院駅は西鉄天神大牟田線・地下鉄七隈線が利用でき、天神に隣接する便利なエリアです。zen place pilates福岡薬院は薬院大通駅から徒歩4分、edgy pilates studioは薬院駅から徒歩5分です。CLUB PILATES福岡赤坂薬院店は警固交差点から徒歩1分です。',
  },
  {
    question: 'プライベートレッスンを受けたいのですが？',
    answer: 'AR pilatesは完全プライベート専門で、理学療法士による専門的な指導が受けられます（都度利用1回8,800円〜）。zen place pilates福岡薬院もプライベートレッスン（月4回38,280円）を提供しています。',
  },
  {
    question: 'ピラティスはどのくらいで効果が出ますか？',
    answer: '個人差はありますが、2ヶ月を過ぎた頃から姿勢の改善や体の変化を実感される方が多くなっています。週1〜2回のペースで最低2〜3ヶ月は継続することをおすすめします。',
  },
]

export default function YakuinPage() {
  return (
    <>
      <FAQSchema faqs={faqs} />
      <Navigation />
      <BreadcrumbSchema items={[
        { name: 'ホーム', url: 'https://biyori-pilates.com/' },
        { name: '地域別', url: 'https://biyori-pilates.com/area/' },
        { name: '薬院', url: 'https://biyori-pilates.com/area/yakuin/' },
      ]} />
      <main className="pt-20 bg-white">
        {/* Hero */}
        <section className="bg-gradient-to-br from-warm-50 to-warm-100 py-12 md:py-16">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="text-warm-400 text-xs mb-2">更新日 @2027年01月01日</p>
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-warm-900 mb-4">
              ピラティス薬院おすすめ4選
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
              <span className="text-warm-600">薬院</span>
            </nav>
          </div>
        </section>

        <section className="py-8 bg-white" id="quick-table"><div className="max-w-5xl mx-auto px-6 lg:px-8"><h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-4 text-center">薬院のピラティス早見表（料金・体験・場所）</h2><div className="bg-warm-50 border-l-4 border-warm-700 p-4 mb-5 text-sm text-warm-800 leading-relaxed space-y-2"><p className="font-bold">料金の答え（2026年12月29日に各公式ページで確認）</p><p>公式で料金を確認できた店のうち、月4回が一番安いのは <strong>zen place pilates 福岡薬院のマットグループで 10,450円</strong>（税込）です。マシンのグループは同じ店のリフォーマーが 15,400円、エッジィが 19,800円（税抜 18,000円）です。</p><p>無料で体験できるのは CLUB PILATES 福岡赤坂薬院店（30分）です。</p></div>
          <div className="overflow-x-auto"><table className="w-full min-w-[640px] text-sm border-collapse"><thead><tr className="bg-warm-800 text-white"><th className="px-4 py-3 text-left">スタジオ</th><th className="px-4 py-3 text-left">体験</th><th className="px-4 py-3 text-left">月額・回数の料金</th><th className="px-4 py-3 text-left">形式</th><th className="px-4 py-3 text-left">場所</th></tr></thead><tbody>
            <tr className="border-b border-warm-200"><td className="px-4 py-3 font-medium">zen place pilates 福岡薬院</td><td className="px-4 py-3">マット 500円（1/31までの体験予約・通常 3,300円〜）</td><td className="px-4 py-3">マット 月4回 10,450円／通い放題 16,940円。リフォーマー 月4回 15,400円（税込）</td><td className="px-4 py-3">マットとマシンのグループ・プライベート・男性可</td><td className="px-4 py-3">薬院大通駅 動植物園口 徒歩4分</td></tr>
            <tr className="border-b border-warm-200 bg-warm-50"><td className="px-4 py-3 font-medium">CLUB PILATES 福岡赤坂薬院店</td><td className="px-4 py-3">無料（30分）</td><td className="px-4 py-3">公式の店舗ページに月額の記載なし。入会金 5,500円</td><td className="px-4 py-3">マシンのグループ・男性可</td><td className="px-4 py-3">警固1-12-11・警固交差点 徒歩1分</td></tr>
            <tr className="border-b border-warm-200"><td className="px-4 py-3 font-medium">エッジィ ピラティススタジオ（edgy pilates studio）</td><td className="px-4 py-3">マット 2,500円／シルクサスペンション 3,000円／マシン 4,000円／パーソナル 6,500円（税抜）</td><td className="px-4 py-3">月4回 マット 12,000円／シルクサスペンション 14,000円／マシン 18,000円／パーソナル 28,000円（税抜）</td><td className="px-4 py-3">グループとパーソナル</td><td className="px-4 py-3">薬院駅 徒歩5分</td></tr>
          </tbody></table></div>
          <p className="text-xs text-warm-500 mt-3 leading-relaxed">AR pilates は公式サイトを確認できなかったため、表に入れていません。エッジィの体験料は、公式の料金ページの額です（体験の案内ページではマシン 3,000円・シルクサスペンション 4,000円と逆に書かれています）。出典：<a href="https://www.zenplace.co.jp/studios/pilates-fukuokatenjin" target="_blank" rel="noopener noreferrer" className="underline">zen place 福岡薬院</a>／<a href="https://www.zenplace.co.jp/price" target="_blank" rel="noopener noreferrer" className="underline">zen place 料金</a>／<a href="https://clubpilates.co.jp/studio/akasakayakuin/" target="_blank" rel="noopener noreferrer" className="underline">CLUB PILATES 福岡赤坂薬院</a>／<a href="https://edgy-pilates.com/price/" target="_blank" rel="noopener noreferrer" className="underline">エッジィ 料金</a></p>
        </div></section>

        <TableOfContents areaName="薬院" studioNames={[...studios].sort((a,b)=>(((b as any).officialUrl||'').includes('felmat')?1:0)-(((a as any).officialUrl||'').includes('felmat')?1:0)).map((s) => s.name)} />

        {/* Introduction */}
        <section className="py-12 bg-white">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="text-warm-600 leading-relaxed mb-8">
              薬院は西鉄天神大牟田線・地下鉄七隈線「薬院駅」が最寄りで、天神に隣接するおしゃれなカフェやレストランが並ぶエリアです。住宅街と商業地が程よく混在し、落ち着いた雰囲気の中でショッピングやグルメも楽しめる人気の街です。そんな薬院エリアには、全国展開の大手から女性専用プライベートスタジオ、マシンピラティス専門店まで、多彩なピラティススタジオが揃っています。
            </p>
            <p className="text-warm-600 leading-relaxed mb-8">
              本ページでは、薬院エリアでおすすめの実在するピラティススタジオ4選をまとめました。
            </p>
            <div className="bg-warm-50 border-l-4 border-warm-400 p-6 mb-8">
              <h2 className="text-lg font-bold text-warm-900 mb-4">このような方におすすめです</h2>
              <ul className="space-y-2 text-warm-700">
                <li className="flex items-start">
                  <span className="text-warm-400 mr-2">✓</span>
                  <span>薬院でピラティススタジオを探している</span>
                </li>
                <li className="flex items-start">
                  <span className="text-warm-400 mr-2">✓</span>
                  <span>マシンピラティスを体験してみたい</span>
                </li>
                <li className="flex items-start">
                  <span className="text-warm-400 mr-2">✓</span>
                  <span>女性専用・プライベートスタジオに興味がある</span>
                </li>
                <li className="flex items-start">
                  <span className="text-warm-400 mr-2">✓</span>
                  <span>理学療法士のいるスタジオで安心して通いたい</span>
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

        <PriceComparisonTable studios={studios} areaName="薬院" />

        {/* Studios List */}
        <section className="py-16 bg-warm-50" id="studios">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">
              薬院のおすすめピラティススタジオ4選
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
              薬院のピラティス料金相場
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
                    <td className="px-4 py-3">10,450円〜19,800円（zen place・エッジィ、税込）</td>
                  </tr>
                  <tr className="border-b border-warm-200 bg-warm-50">
                    <td className="px-4 py-3 font-medium">パーソナルレッスン</td>
                    <td className="px-4 py-3">月4回 30,800円〜38,280円（エッジィ・zen place、税込）</td>
                  </tr>
                  <tr className="border-b border-warm-200">
                    <td className="px-4 py-3 font-medium">体験レッスン</td>
                    <td className="px-4 py-3">グループは無料〜4,400円（税込）</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="text-warm-600 mt-4 text-sm leading-relaxed">
              薬院は商業施設やオフィスが集まる繁華街エリアのため、駅近の好立地スタジオが多く、やや高めの料金設定が目立ちます。一方で大手チェーンの進出も多いため、キャンペーンや月額通い放題プランを上手に活用すれば、実質的なコストを抑えることも可能です。近隣の天神エリアと比較検討する方も多いので、両エリアの体験レッスンを受けてみるのも賢い選び方です。
            </p>
          </div>
        </section>

        {/* Cautions Section */}
        <section className="py-16 bg-warm-50" id="cautions">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">
              薬院でスタジオを選ぶ際の注意点
            </h2>
            <div className="space-y-6">
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">西鉄天神大牟田線「薬院駅」からのアクセスを事前確認</h3>
                <p className="text-warm-600 leading-relaxed">
                  薬院エリアのスタジオは薬院駅周辺に集中していますが、出口や改札によって徒歩時間が変わります。初回訪問時は余裕を持って10分前に到着できるよう、事前にルートをご確認ください。薬院駅は複数路線が乗り入れるため、利用路線によって最適な出口が異なります。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">繁華街ならではの予約混雑に注意</h3>
                <p className="text-warm-600 leading-relaxed">
                  薬院は人が集まる繁華街のため、平日夜（18時〜21時）と土日午前中はレッスン予約が特に集中します。人気クラスは1週間以上前に満席になることもあります。アプリやWebで空き状況をこまめに確認し、キャンセル待ち機能があるスタジオでは積極的にご活用ください。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">入会キャンペーンの条件と最低契約期間を確認</h3>
                <p className="text-warm-600 leading-relaxed">
                  薬院エリアの多くのスタジオでは、初月無料や入会金無料などの魅力的なキャンペーンを実施しています。ただし、3〜6ヶ月の最低契約期間が条件になっていることが大半です。途中解約すると違約金が発生するケースもあるため、契約前に期間と条件を必ずご確認ください。月の途中入会は日割り計算になるかもご確認ください。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">近隣エリアのスタジオもあわせて比較する</h3>
                <p className="text-warm-600 leading-relaxed">
                  薬院エリアだけでなく、近隣の<Link href="/area/tenjin/" className="text-warm-700 underline hover:text-warm-900">天神</Link>、<Link href="/area/hakata/" className="text-warm-700 underline hover:text-warm-900">博多</Link>、<Link href="/area/fukuoka/" className="text-warm-700 underline hover:text-warm-900">福岡</Link>エリアにもピラティススタジオがあります。通勤経路や生活圏に合わせて複数エリアのスタジオを比較すると、より自分に合ったスタジオが見つかる可能性が高まります。エリアをまたいで通い放題が使えるチェーン店もご検討ください。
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
                  <strong>薬院エリアの豆知識：</strong>薬院は仕事帰りに立ち寄る方が多いエリアです。荷物が多くなりがちなので、ロッカーの広さやシャワー設備の有無を事前に確認しておくと安心です。ウェアレンタルがあるスタジオなら手ぶらで通えて便利です。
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
                <p className="text-warm-600 text-sm mb-4">月額1万円台から始めることをおすすめします。</p>
                <ul className="space-y-2 text-sm">
                  <li className="text-warm-700">• zen place pilates（月4回 10,450円〜）</li>
                  <li className="text-warm-700">• CLUB PILATES（月額は店舗に確認・体験は無料）</li>
                  <li className="text-warm-700">• edgy pilates studio（マット月4回 12,000円〜・税抜）</li>
                </ul>
              </div>
              <div className="border border-warm-200 rounded-lg p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-warm-900 mb-4">プライベート重視</h3>
                <p className="text-warm-600 text-sm mb-4">マンツーマンで丁寧な指導です。</p>
                <ul className="space-y-2 text-sm">
                  <li className="text-warm-700">• AR pilates（完全プライベート・理学療法士）</li>
                  <li className="text-warm-700">• zen place pilates（プライベート 月4回 38,280円）</li>
                  <li className="text-warm-700">• 都度利用で自分のペースで通える</li>
                </ul>
              </div>
              <div className="border border-warm-200 rounded-lg p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-warm-900 mb-4">女性専用・安心</h3>
                <p className="text-warm-600 text-sm mb-4">女性専用や大手運営で安心です。</p>
                <ul className="space-y-2 text-sm">
                  <li className="text-warm-700">• AR pilates（女性専用・完全個室）</li>
                  <li className="text-warm-700">• CLUB PILATES（世界最大級チェーン）</li>
                  <li className="text-warm-700">• zen place pilates（全国130店舗以上）</li>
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
                週1〜2回からスタートするのがおすすめです。最低2〜3ヶ月継続することで効果を実感できます。zen place pilates福岡薬院の月4回プラン（10,450円〜）なら週1回ペースで無理なく始められます。
              </p>
              <h3 className="text-xl font-bold text-warm-900 mb-4">ボディメイクが目的の方</h3>
              <p className="text-warm-600 leading-relaxed mb-6">
                週2〜3回が目安です。3〜6ヶ月で目に見える変化を実感できます。CLUB PILATES福岡赤坂薬院店のフリープランなら集中的にトレーニングできます（edgy pilates studioの公式の料金ページには通い放題プランの記載がありません）。
              </p>
              <h3 className="text-xl font-bold text-warm-900 mb-4">体の不調改善が目的の方</h3>
              <p className="text-warm-600 leading-relaxed">
                AR pilatesは理学療法士が在籍し、都度利用制なので自分のペースで通えます。産後ケアや慢性的な不調の改善など、医学的な視点からのアプローチを受けたい方におすすめです。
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
                <h3 className="text-lg font-bold text-warm-900 mb-2">予算 〜11,000円/月</h3>
                <p className="text-3xl font-bold text-warm-800 mb-4">月4回</p>
                <p className="text-sm text-warm-600 mb-4">手軽に始めたい方に適しています。</p>
                <ul className="text-sm text-warm-700 space-y-1">
                  <li>• zen place pilates（10,450円〜/月4回）</li>
                </ul>
              </div>
              <div className="border-2 border-warm-500 rounded-lg p-6 text-center bg-warm-50">
                <div className="inline-block bg-warm-800 text-white text-xs px-3 py-1 rounded-full mb-2">人気</div>
                <h3 className="text-lg font-bold text-warm-900 mb-2">予算 12,000円前後/月</h3>
                <p className="text-3xl font-bold text-warm-800 mb-4">月4回</p>
                <p className="text-sm text-warm-600 mb-4">マシンピラティスで着実に成果です。</p>
                <ul className="text-sm text-warm-700 space-y-1">
                  <li>• CLUB PILATES（月額は店舗に確認・体験は無料）</li>
                  <li>• edgy pilates studio（マット 12,000円〜/月4回・税抜）</li>
                </ul>
              </div>
              <div className="border-2 border-warm-300 rounded-lg p-6 text-center">
                <h3 className="text-lg font-bold text-warm-900 mb-2">プライベートレッスン</h3>
                <p className="text-3xl font-bold text-warm-800 mb-4">1回8,800円〜</p>
                <p className="text-sm text-warm-600 mb-4">専門家による個別指導しています。</p>
                <ul className="text-sm text-warm-700 space-y-1">
                  <li>• zen place（プライベート 月4回 38,280円）</li>
                  <li>• AR pilates（都度利用 8,800円〜）</li>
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
                  ダイエット、姿勢改善、健康維持、産後ケアなど、目的によって最適なスタジオは変わります。体の不調改善ならAR pilates（理学療法士在籍）、ボディメイクならCLUB PILATESやedgy pilates studioのマシンピラティスがおすすめです。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <div className="flex items-center mb-4">
                  <span className="bg-warm-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">2</span>
                  <h3 className="text-xl font-bold text-warm-900">レッスン形式を選ぶ</h3>
                </div>
                <p className="text-warm-600 leading-relaxed">
                  薬院エリアはグループレッスン（zen place pilates・CLUB PILATES・edgy pilates studio）と完全プライベート（AR pilates）の両方が揃っています。マットとマシンの両方を試したいならzen place pilates、マシン専門ならCLUB PILATESやedgy pilates studioがおすすめです。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <div className="flex items-center mb-4">
                  <span className="bg-warm-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">3</span>
                  <h3 className="text-xl font-bold text-warm-900">体験レッスンに行く</h3>
                </div>
                <p className="text-warm-600 leading-relaxed">
                  zen place pilates福岡薬院はマットグループの体験500円（2027年1月のキャンペーン価格）です。CLUB PILATES福岡赤坂薬院店・edgy pilates studioも体験レッスンを実施中です。AR pilatesは初回カウンセリング付き体験があります。まずは気軽に体験で雰囲気やインストラクターとの相性をご確認ください。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <div className="flex items-center mb-4">
                  <span className="bg-warm-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">4</span>
                  <h3 className="text-xl font-bold text-warm-900">通いやすさを確認する</h3>
                </div>
                <p className="text-warm-600 leading-relaxed">
                  薬院は西鉄天神大牟田線・地下鉄七隈線の2路線が利用でき、天神にも隣接する交通の便が良いエリアです。zen place pilatesは薬院大通駅から徒歩4分、edgy pilates studioは薬院駅から徒歩5分、CLUB PILATESは警固交差点から徒歩1分です。仕事帰りやお出かけの前後にも通いやすい立地です。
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
              今回は薬院エリアのおすすめピラティススタジオ4選をご紹介しました。
            </p>
            <p className="text-warm-600 leading-relaxed mb-6">
              薬院は天神に隣接するおしゃれなカフェやレストランが並ぶ人気エリアで、西鉄天神大牟田線・地下鉄七隈線の2路線が利用できる交通至便な街です。全国展開のzen place pilates福岡薬院（月4回10,450円〜）、世界最大級チェーンのCLUB PILATES福岡赤坂薬院店（月4回 10,890〜17,050円・店舗により異なる）、女性専用・完全プライベートのAR pilates（都度利用8,800円〜）、マット・マシン・シルクサスペンション・パーソナルがあるedgy pilates studio（マットの月謝 月4回12,000円〜・税抜）と、それぞれ特徴の異なるスタジオが揃っています。
            </p>
            <p className="text-warm-600 leading-relaxed mb-6">
              まずはマットグループ体験500円（2027年1月のキャンペーン価格）のzen place pilates福岡薬院や、各スタジオの体験レッスンから試してみるのがおすすめです。本ページの情報を、スタジオ選びにお役立てください。
            </p>
            <p className="text-warm-700 font-medium text-center">本ページが、ピラティススタジオ選びの参考になれば幸いです。</p>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 bg-warm-800 text-white" id="contact">
          <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
            <h2 className="text-2xl md:text-3xl font-bold mb-4">体験レッスンのご予約</h2>
            <p className="text-warm-200 mb-8 leading-relaxed">
              zen place pilates福岡薬院はマットグループの体験500円（2027年1月のキャンペーン価格）です。<br />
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
      <ConsultantSection areaKey="yakuin" areaName="薬院" />

      <RelatedAreas currentSlug="yakuin" />
      <SiteFooter />
      <Script src="https://unpkg.com/lucide@latest" strategy="lazyOnload" />
    </>
  )
}

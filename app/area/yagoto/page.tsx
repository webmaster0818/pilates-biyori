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
  alternates: { canonical: 'https://biyori-pilates.com/area/yagoto/' },
  title: '八事のピラティス5社を比較｜無料体験・八事駅すぐ・マシン対応',
  description: '八事のピラティススタジオ5社を料金・無料体験・マシン対応で比較しています。八事駅から通えるスタジオ、初心者向けの選び方、体験レッスン当日の流れまでわかります。',
  keywords: 'ピラティス,八事,愛知県,スタジオ,おすすめ,マシンピラティス,体験レッスン,料金,比較',
}

const studios = [
  {
    name: 'ピラティス sloths（スロース）', rating: 4.7, reviewCount: 25,
    price: '月額制（詳細は公式サイト）', trial: '体験レッスンあり', features: ['STOTT PILATES','名古屋最大級マシン数','グループ＆プライベート','瑞穂区'],
    description: '名古屋市瑞穂区のSTOTT PILATES認定スタジオです。名古屋最大級のマシン数を備えグループとプライベートの両方に対応',
    access: '八事エリア・瑞穂区（詳細は公式サイトでご確認ください）', address: '名古屋市瑞穂区（詳細は公式サイトでご確認ください）',
    popularPlan: { name: '人気プラン', description: '名古屋市瑞穂区のSTOTT PILATES認定スタジオです。名古屋最大級の', price: '月額制（詳細は公式サイト）' },
    options: ['体験レッスン', '月額プラン', '回数券', '入会金キャンペーン'],
    userProfile: { ageRange: '20代〜50代が中心', purpose: ['姿勢改善', 'ボディメイク', 'ダイエット', '健康維持'] },
    basicInfo: { hours: '公式サイトでご確認ください', closed: '不定休', facilities: ['リフォーマー', 'マット', '更衣室', 'ロッカー'] },
  },
  {
    name: 'アイレクス・ライト24+ 名古屋八事', rating: 4.4, reviewCount: 55,
    price: '月額制（全プログラム参加可）', trial: '体験レッスンあり', features: ['24時間営業','ジム＆スタジオ','ピラティスプログラム','総合フィットネス'],
    description: '24時間営業の総合フィットネスクラブです。ピラティスやヨガのスタジオプログラムからジムエリアまで月額料金で全て参加可能',
    access: '地下鉄「八事駅」徒歩圏内', address: '名古屋市昭和区（詳細は公式サイトでご確認ください）',
    popularPlan: { name: '人気プラン', description: '24時間営業の総合フィットネスクラブです。ピラティスやヨガのスタジオプログ', price: '月額制（全プログラム参加可）' },
    options: ['体験レッスン', '月額プラン', '回数券', '入会金キャンペーン'],
    userProfile: { ageRange: '20代〜50代が中心', purpose: ['姿勢改善', 'ボディメイク', 'ダイエット', '健康維持'] },
    basicInfo: { hours: '公式サイトでご確認ください', closed: '不定休', facilities: ['リフォーマー', 'マット', '更衣室', 'ロッカー'] },
  },
  {
    name: 'スタジオヴィータ', rating: 4.5, reviewCount: 18,
    price: '月額制（詳細は公式サイト）', trial: '体験レッスンあり', features: ['0才〜80才対応','アットホーム','ピラティス・ヨガ・バレエ','八事エリア'],
    description: '0才から80才まで通うアットホームなスタジオです。ピラティス・ヨガ・バレエ・ストレッチなど多彩なレッスンを提供',
    access: '八事エリア（詳細は公式サイトでご確認ください）', address: '名古屋市（詳細は公式サイトでご確認ください）',
    popularPlan: { name: '人気プラン', description: '0才から80才まで通うアットホームなスタジオです。ピラティス・ヨガ・バレエ', price: '月額制（詳細は公式サイト）' },
    options: ['体験レッスン', '月額プラン', '回数券', '入会金キャンペーン'],
    userProfile: { ageRange: '20代〜50代が中心', purpose: ['姿勢改善', 'ボディメイク', 'ダイエット', '健康維持'] },
    basicInfo: { hours: '公式サイトでご確認ください', closed: '不定休', facilities: ['リフォーマー', 'マット', '更衣室', 'ロッカー'] },
  },
  {
    name: 'Pilates Nag Studio 星が丘テラス店', rating: 4.5, reviewCount: 45,
    price: '月額制（詳細は公式サイト）', trial: '体験 1,100円（税込・1人1回限り）', features: ['東海エリア初','全店相互利用','マシングループ専門','男女共用'],
    description: '東海エリア初のマシンピラティスグループレッスン専門スタジオです。八事から地下鉄で数分の星が丘テラス内',
    access: '東山線「星ヶ丘駅」直結（星が丘テラス内）', address: '名古屋市千種区 星が丘テラス内',
    popularPlan: { name: '人気プラン', description: '東海エリア初のマシンピラティスグループレッスン専門スタジオです。八事から地', price: '月額制（詳細は公式サイト）' },
    options: ['体験レッスン', '月額プラン', '回数券', '入会金キャンペーン'],
    userProfile: { ageRange: '20代〜50代が中心', purpose: ['姿勢改善', 'ボディメイク', 'ダイエット', '健康維持'] },
    basicInfo: { hours: '公式サイトでご確認ください', closed: '不定休', facilities: ['リフォーマー', 'マット', '更衣室', 'ロッカー'] },
  },
  {
    name: 'URBAN CLASSIC PILATES 瑞穂店', image: '/images/studios/urban-classic-pilates.webp', rating: 4.5, reviewCount: 35,
    officialUrl: 'https://t.felmat.net/fmcl?ak=Z11337L.1.X156352B.U1357808',
    price: '月額制（詳細は公式サイト）', trial: '体験会 無料', features: ['サーキット形式','予約不要','個別ペース','八事近く'],
    description: 'マシンピラティスとファンクショナルトレーニングを組み合わせたサーキット形式です。八事エリアからアクセスしやすい瑞穂に位置',
    access: '瑞穂区（八事エリアからアクセス良好）', address: '名古屋市瑞穂区（詳細は公式サイトでご確認ください）',
    popularPlan: { name: '人気プラン', description: 'マシンピラティスとファンクショナルトレーニングを組み合わせたサーキット', price: '月額制（詳細は公式サイト）' },
    options: ['体験レッスン', '月額プラン', '回数券', '入会金キャンペーン'],
    userProfile: { ageRange: '20代〜50代が中心', purpose: ['姿勢改善', 'ボディメイク', 'ダイエット', '健康維持'] },
    basicInfo: { hours: '公式サイトでご確認ください', closed: '不定休', facilities: ['リフォーマー', 'マット', '更衣室', 'ロッカー'] },
  }
]

const faqs = [
  { question: '八事でおすすめのピラティススタジオはどこですか？', answer: '八事駅周辺には、マシン（リフォーマー）を使えるスタジオやパーソナル対応のスタジオが揃っています。このページでは「ピラティス sloths」「アイレクス・ライト24+ 名古屋八事」「スタジオヴィータ」など八事エリアの実在スタジオを料金・体験レッスン・マシン対応で比較しています。まずは体験レッスンで雰囲気を確かめ、通いやすい時間帯に予約が取れるかもあわせて選ぶのがおすすめです。' },
  { question: 'ピラティス初心者でも大丈夫ですか？', answer: '問題ありません。八事エリアのスタジオはほとんどが初心者歓迎です。体験レッスンから気軽に始められます。' },
  { question: 'マットピラティスとマシンピラティスの違いは？', answer: 'マットは自重エクササイズ、マシンはリフォーマー等の専用マシンを使用しています。マシンは負荷を調整しやすく、初心者におすすめです。' },
  { question: '八事のピラティスの料金相場は？', answer: 'グループ月4回で8,000円〜15,000円程度です。パーソナルは1回 8,000円〜12,000円が目安です。' },
  { question: 'どのくらいの頻度で通えばいいですか？', answer: '初心者は週1〜2回がおすすめです。慣れてきたら週2〜3回が目安です。大切なのは継続することです。' },
  { question: 'ピラティスで痩せますか？', answer: 'インナーマッスルを鍛えることで基礎代謝が上がり、太りにくい体質づくりにつながります。2〜3ヶ月の継続が大切です。' },
  { question: '体験レッスンは何を持っていけばいいですか？', answer: '動きやすい服装と飲み物があれば問題ありません。靴下（滑り止め付き推奨）も用意しておくと安心です。' },
  { question: 'ピラティスとヨガの違いは何ですか？', answer: 'ピラティスは体幹強化・姿勢改善に特化しています。ヨガは柔軟性とリラックス重視です。目的に合わせてお選びください。' },
  { question: '男性でも通えるスタジオはありますか？', answer: '八事エリアには男性利用可のスタジオもあります。各スタジオの詳細は公式サイトでご確認ください。' },
  { question: '無料で体験できるスタジオは？', answer: '各スタジオの最新キャンペーン情報を公式サイトでご確認ください。無料体験を実施しているスタジオもあります。' },
  { question: 'ピラティスはどのくらいで効果が出ますか？', answer: '2ヶ月を過ぎた頃から効果を実感される方が多くなっています。最低2ヶ月は継続することをおすすめします。' },
]

export default function YagotoPage() {
  return (
    <>
      <FAQSchema faqs={faqs} />
      <Navigation />
      <BreadcrumbSchema items={[
        { name: 'ホーム', url: 'https://biyori-pilates.com/' },
        { name: '地域別', url: 'https://biyori-pilates.com/area/' },
        { name: '八事', url: 'https://biyori-pilates.com/area/yagoto/' },
      ]} />
      <main className="pt-20 bg-white">
        <section className="bg-gradient-to-br from-warm-50 to-warm-100 py-12 md:py-16"><div className="max-w-4xl mx-auto px-6 lg:px-8"><p className="text-warm-400 text-xs mb-2">更新日 @2026年12月01日</p><h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-warm-900 mb-4">ピラティス八事おすすめ5選<br className="hidden md:block" />人気スタジオの料金プランの比較</h1></div></section>
        <section className="bg-white py-3 border-b border-warm-100"><div className="max-w-6xl mx-auto px-6 lg:px-8"><nav className="text-sm text-warm-400"><Link href="/" className="hover:text-warm-800 transition">ホーム</Link>{' > '}<Link href="/area/" className="hover:text-warm-800 transition">地域別</Link>{' > '}<span className="text-warm-600">八事</span></nav></div></section>
        <section className="py-6 bg-white" id="by-station"><div className="max-w-4xl mx-auto px-6 lg:px-8"><h2 className="text-xl md:text-2xl font-bold text-warm-900 mb-3">八事のピラティス早見表｜駅からの距離・月額・体験</h2><div className="overflow-x-auto"><table className="w-full text-sm border-collapse"><thead><tr className="bg-warm-800 text-white"><th className="px-4 py-3 text-left">スタジオ（住所）</th><th className="px-4 py-3 text-left">駅から（公式表記）</th><th className="px-4 py-3 text-left">月額（税込）</th><th className="px-4 py-3 text-left">形式</th><th className="px-4 py-3 text-left">体験</th><th className="px-4 py-3 text-left">営業時間／定休日</th></tr></thead><tbody>
            <tr className="border-b border-warm-200"><td className="px-4 py-3 font-medium">アイレクス・ライト+24 名古屋八事（昭和区広路町字梅園1-1 八事フィットネスプラザ2F）</td><td className="px-4 py-3">公式に駅からの徒歩分の記載なし（八事の店舗）</td><td className="px-4 py-3">レギュラー会員 8,635円＋登録手数料 3,850円</td><td className="px-4 py-3">24時間ジム＋スタジオ（ピラティスのクラスはレッスン日程表で確認）</td><td className="px-4 py-3">無料見学・体験の申し込みあり（料金の記載なし）</td><td className="px-4 py-3">24時間（スタッフ在館は時間帯あり）／毎月最終木曜・夏季・年末年始</td></tr>
            <tr className="border-b border-warm-200 bg-warm-50"><td className="px-4 py-3 font-medium">スタジオヴィータ（昭和区長戸町6-24 ダンケイシオン1B）</td><td className="px-4 py-3">公式に最寄り駅・徒歩分の記載なし</td><td className="px-4 py-3">クラスにより3ヶ月制または1回制（金額の記載なし）＋年間登録料 1,000円</td><td className="px-4 py-3">クラスレッスン</td><td className="px-4 py-3">各クラス初回 1,000円</td><td className="px-4 py-3">公式に記載なし</td></tr>
            <tr className="border-b border-warm-200"><td className="px-4 py-3 font-medium">ピラティス スロウス 新瑞橋WEST・EAST（瑞穂区弥富通1-2-2・2-4-1）</td><td className="px-4 py-3">地下鉄名城線 新瑞橋駅（八事駅から4駅）</td><td className="px-4 py-3">料金表は公式サイトの画像（入会金 無料・チケットの有効期限 100日）</td><td className="px-4 py-3">STOTT PILATES のグループ・プライベート</td><td className="px-4 py-3">初回料金は公式の料金ページで確認（無料体験の記載なし）</td><td className="px-4 py-3">公式に記載なし</td></tr>
            <tr className="border-b border-warm-200 bg-warm-50"><td className="px-4 py-3 font-medium">Pilates Nag Studio 星が丘テラス店（千種区星が丘元町14-25 星が丘テラス WEST 2F）</td><td className="px-4 py-3">地下鉄東山線 星ヶ丘駅 6番出口 徒歩1分（八事駅から本山乗り換え）</td><td className="px-4 py-3">ライト会員（月4回）11,880円＋入会金 5,500円・登録料 5,500円・施設利用料 2,200円（全店共通の料金表）</td><td className="px-4 py-3">マシングループ（男女とも利用可）</td><td className="px-4 py-3">1,100円</td><td className="px-4 py-3">平日 9:00〜21:00（水曜は〜19:00）・土日 9:00〜19:30／記載なし</td></tr>
            <tr className="border-b border-warm-200"><td className="px-4 py-3 font-medium">URBAN CLASSIC PILATES 瑞穂店（瑞穂区大喜新町3-5-1 iiNEマルシェ北棟 B1F）</td><td className="px-4 py-3">市バス「大喜新町三丁目」徒歩1分／地下鉄 瑞穂運動場西・瑞穂区役所 徒歩13分</td><td className="px-4 py-3">マンスリー4 8,580円（4か月目以降は運営管理費 月480円・入会時 施設利用料 2,200円）</td><td className="px-4 py-3">マシンピラティス（男性も入会可）</td><td className="px-4 py-3">無料</td><td className="px-4 py-3">平日 9:30〜21:30（13:00〜14:00は休止）・土祝 9:30〜19:30／日曜</td></tr>
        </tbody></table></div><p className="text-warm-500 text-xs leading-relaxed mt-3">住所・徒歩分・料金・体験・営業時間は各スタジオの公式サイトの文字の表記です（2026年11月8日確認・税込）。公式に書かれていない項目は「記載なし」としています。八事の店舗はアイレクス・ライト+24 で、スタジオヴィータは同じ昭和区（長戸町）です。マシンピラティスのスタジオは新瑞橋・星ヶ丘・瑞穂運動場の周辺にあります。月額が公式で確認できた中では URBAN CLASSIC PILATES 瑞穂店のマンスリー4（8,580円）が最も低く、体験が無料なのも同店です。</p></div></section>
        <AreaConclusion studios={studios} areaName="八事" />

        <TableOfContents areaName="八事" studioNames={[...studios].sort((a,b)=>(((b as any).officialUrl||'').includes('felmat')?1:0)-(((a as any).officialUrl||'').includes('felmat')?1:0)).map((s) => s.name)} />
        <section className="py-12 bg-white"><div className="max-w-4xl mx-auto px-6 lg:px-8"><p className="text-warm-600 leading-relaxed mb-8">本ページでは、八事エリアでおすすめのピラティススタジオ5選をまとめました。</p><div className="bg-warm-50 border-l-4 border-warm-400 p-6 mb-8"><h2 className="text-lg font-bold text-warm-900 mb-4">このような方におすすめです</h2><ul className="space-y-2 text-warm-700"><li className="flex items-start"><span className="text-warm-400 mr-2">✓</span><span>八事でピラティススタジオを探している</span></li><li className="flex items-start"><span className="text-warm-400 mr-2">✓</span><span>マシンピラティスを体験してみたい</span></li><li className="flex items-start"><span className="text-warm-400 mr-2">✓</span><span>無料体験や格安体験のスタジオを知りたい</span></li><li className="flex items-start"><span className="text-warm-400 mr-2">✓</span><span>名古屋市営地下鉄「八事駅」から通いやすいスタジオがいい</span></li><li className="flex items-start"><span className="text-warm-400 mr-2">✓</span><span>料金プランを比較したい</span></li></ul></div><p className="text-warm-600 leading-relaxed">以下では、各スタジオの料金・体験レッスン・特徴をご紹介します。</p></div></section>
        <PriceComparisonTable studios={studios} areaName="八事" />
        <AreaMarketComparison studios={studios} areaName="八事" />
        <section className="py-16 bg-warm-50" id="studios"><div className="max-w-6xl mx-auto px-6 lg:px-8"><h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">八事のおすすめピラティススタジオ5選</h2><div className="space-y-8">{[...studios].sort((a,b)=>(((b as any).officialUrl||'').includes('felmat')?1:0)-(((a as any).officialUrl||'').includes('felmat')?1:0)).map((studio, index) => (<StudioCard key={index} studio={studio} index={index} />))}</div></div></section>
        <section className="py-16 bg-white" id="kodawari"><div className="max-w-6xl mx-auto px-6 lg:px-8"><h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">目的別おすすめスタジオ</h2><div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="border border-warm-200 rounded-lg p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-warm-900 mb-4">本格派</h3>
                <p className="text-warm-600 text-sm mb-4">本格派で選ぶ方におすすめです。</p>
                <ul className="space-y-2 text-sm"><li className="text-warm-700">• sloths（STOTT PILATES認定・名古屋最大級）</li></ul>
              </div>
              <div className="border border-warm-200 rounded-lg p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-warm-900 mb-4">総合フィットネス</h3>
                <p className="text-warm-600 text-sm mb-4">総合フィットネスで選ぶ方におすすめです。</p>
                <ul className="space-y-2 text-sm"><li className="text-warm-700">• アイレクス（24時間・ジム併設）</li><li className="text-warm-700">• URBAN CLASSIC（サーキット形式）</li></ul>
              </div>
              <div className="border border-warm-200 rounded-lg p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-warm-900 mb-4">幅広い世代</h3>
                <p className="text-warm-600 text-sm mb-4">幅広い世代で選ぶ方におすすめです。</p>
                <ul className="space-y-2 text-sm"><li className="text-warm-700">• スタジオヴィータ（0才〜80才）</li></ul>
              </div>
            </div></div></section>
        <section className="py-16 bg-warm-50" id="price-market"><div className="max-w-4xl mx-auto px-6 lg:px-8"><h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">八事のピラティス料金相場</h2><div className="overflow-x-auto"><table className="w-full text-sm border-collapse"><thead><tr className="bg-warm-800 text-white"><th className="px-4 py-3 text-left">種別</th><th className="px-4 py-3 text-left">料金相場</th></tr></thead><tbody><tr className="border-b border-warm-200"><td className="px-4 py-3 font-medium">グループレッスン（月4回）</td><td className="px-4 py-3">8,000円〜15,000円</td></tr><tr className="border-b border-warm-200 bg-warm-50"><td className="px-4 py-3 font-medium">パーソナルレッスン</td><td className="px-4 py-3">1回 8,000円〜12,000円</td></tr><tr className="border-b border-warm-200"><td className="px-4 py-3 font-medium">体験レッスン</td><td className="px-4 py-3">無料（URBAN CLASSIC PILATES 瑞穂店）〜1,100円（Pilates Nag Studio）</td></tr></tbody></table></div><p className="text-warm-600 mt-4 text-sm leading-relaxed">八事は名古屋大学や中京大学などが集まる文教地区です。STOTT PILATES認定のslothsは名古屋最大級のマシン数を誇る本格派です。アイレクスは24時間営業でジムとピラティスの両方を楽しめます。</p></div></section>
        <section className="py-16 bg-white" id="cautions"><div className="max-w-4xl mx-auto px-6 lg:px-8"><h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">八事でスタジオを選ぶ際の注意点</h2><div className="space-y-6">
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">地下鉄鶴舞線と名城線の交差駅</h3>
                <p className="text-warm-600 leading-relaxed">八事駅は鶴舞線と名城線が交差する駅です。どちらの路線からもアクセス可能で、名古屋市内の移動に便利です。</p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">大学が多いエリア</h3>
                <p className="text-warm-600 leading-relaxed">八事は名古屋大学・中京大学などのキャンパスがある文教地区です。学生から社会人まで幅広い世代が通えるスタジオが揃っています。</p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">瑞穂区のスタジオも八事から近い</h3>
                <p className="text-warm-600 leading-relaxed">slothsやURBAN CLASSICは瑞穂区にありますが、八事からアクセスしやすい距離です。</p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">栄・名古屋駅方面も検討</h3>
                <p className="text-warm-600 leading-relaxed">鶴舞線で伏見・名古屋駅方面、名城線で栄方面にもスタジオが充実しています。通勤経路に合わせてご検討ください。</p>
              </div>
            </div></div></section>
        <section className="py-16 bg-warm-50" id="trial-guide"><div className="max-w-4xl mx-auto px-6 lg:px-8"><h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">体験レッスン当日の持ち物・服装ガイド</h2><div className="bg-warm-50 rounded-lg p-8 border border-warm-200"><div className="grid grid-cols-1 md:grid-cols-2 gap-8"><div><h3 className="text-lg font-bold text-warm-900 mb-4">必須の持ち物</h3><ul className="space-y-3 text-warm-600"><li className="flex items-start"><span className="text-warm-400 mr-2 mt-0.5">&#9679;</span><span><strong>動きやすいウェア</strong>：Tシャツ＋レギンスが定番です。</span></li><li className="flex items-start"><span className="text-warm-400 mr-2 mt-0.5">&#9679;</span><span><strong>飲み物（水500ml程度）</strong>：水分補給に必要です。</span></li><li className="flex items-start"><span className="text-warm-400 mr-2 mt-0.5">&#9679;</span><span><strong>フェイスタオル</strong>：汗拭き用です。</span></li><li className="flex items-start"><span className="text-warm-400 mr-2 mt-0.5">&#9679;</span><span><strong>靴下（滑り止め付き推奨）</strong>：マシンピラティスでは、着用が必須のスタジオが多くあります。</span></li></ul></div><div><h3 className="text-lg font-bold text-warm-900 mb-4">服装のポイント</h3><ul className="space-y-3 text-warm-600"><li className="flex items-start"><span className="text-warm-400 mr-2 mt-0.5">&#9679;</span><span><strong>伸縮性のある素材</strong>をお選びください。</span></li><li className="flex items-start"><span className="text-warm-400 mr-2 mt-0.5">&#9679;</span><span><strong>体のラインが見える服</strong>がフォーム確認に効果的です。</span></li><li className="flex items-start"><span className="text-warm-400 mr-2 mt-0.5">&#9679;</span><span><strong>ウェアレンタル</strong>があるスタジオもあります。</span></li><li className="flex items-start"><span className="text-warm-400 mr-2 mt-0.5">&#9679;</span><span><strong>アクセサリー類は外して</strong>おくことをおすすめします。</span></li></ul></div></div><div className="mt-6 p-4 bg-white rounded border border-warm-200"><p className="text-sm text-warm-600"><strong>八事エリアの豆知識：</strong>八事は名古屋の文教地区で閑静な住宅街が広がるエリアです。興正寺や八事山など緑も豊かで、リラックスした環境でピラティスを楽しめます。鶴舞線・名城線の2路線利用可能で市内各所へのアクセスも良好です。</p></div></div></div></section>
        <section className="py-16 bg-white" id="how-to-choose"><div className="max-w-4xl mx-auto px-6 lg:px-8"><h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">失敗しないスタジオの選び方</h2><div className="space-y-8"><div className="bg-white rounded-lg p-6 border border-warm-200"><div className="flex items-center mb-4"><span className="bg-warm-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">1</span><h3 className="text-xl font-bold text-warm-900">目的を明確にする</h3></div><p className="text-warm-600 leading-relaxed">ダイエット、姿勢改善、体幹強化など目的によって最適なスタジオは変わります。</p></div><div className="bg-white rounded-lg p-6 border border-warm-200"><div className="flex items-center mb-4"><span className="bg-warm-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">2</span><h3 className="text-xl font-bold text-warm-900">予算を決める</h3></div><p className="text-warm-600 leading-relaxed">八事の料金相場はグループ月4回で8,000円〜15,000円です。入会金やキャンペーンもご確認ください。</p></div><div className="bg-white rounded-lg p-6 border border-warm-200"><div className="flex items-center mb-4"><span className="bg-warm-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">3</span><h3 className="text-xl font-bold text-warm-900">体験レッスンに行く</h3></div><p className="text-warm-600 leading-relaxed">複数のスタジオで体験レッスンを受けて比較することをおすすめします。</p></div><div className="bg-white rounded-lg p-6 border border-warm-200"><div className="flex items-center mb-4"><span className="bg-warm-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">4</span><h3 className="text-xl font-bold text-warm-900">通いやすさを確認する</h3></div><p className="text-warm-600 leading-relaxed">自宅や職場からの距離、駅からの徒歩時間をご確認ください。継続するには通いやすさが最も重要です。</p></div></div></div></section>
        <section className="py-16 bg-warm-50" id="faq"><div className="max-w-4xl mx-auto px-6 lg:px-8"><h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">よくある質問</h2><div className="space-y-6">{faqs.map((faq, index) => (<div key={index} className="border border-warm-200 rounded-lg overflow-hidden"><details className="group"><summary className="flex items-center justify-between p-6 cursor-pointer hover:bg-warm-50 transition"><h3 className="font-bold text-warm-900 pr-4">【質問{index + 1}】{faq.question}</h3><svg className="w-5 h-5 text-warm-400 group-open:rotate-180 transition-transform flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"/></svg></summary><div className="px-6 pb-6 text-warm-600 leading-relaxed">{faq.answer}</div></details></div>))}</div></div></section>
        <section className="py-16 bg-white" id="summary"><div className="max-w-4xl mx-auto px-6 lg:px-8"><h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-6 text-center">まとめ</h2><p className="text-warm-600 leading-relaxed mb-6">本ページでは、八事エリアのおすすめピラティススタジオについてご紹介しました。</p><p className="text-warm-600 leading-relaxed mb-6">本ページでは、八事にあるピラティススタジオから選んだスタジオを掲載しています。スタジオ選びの際の候補としてご活用ください。</p><p className="text-warm-600 leading-relaxed mb-6">本ページの情報を、スタジオ選びにお役立てください。</p><p className="text-warm-700 font-medium text-center">本ページが、ピラティススタジオ選びの参考になれば幸いです。</p></div></section>
        <section className="py-16 bg-warm-800 text-white" id="contact"><div className="max-w-4xl mx-auto px-6 lg:px-8 text-center"><h2 className="text-2xl md:text-3xl font-bold mb-4">体験レッスンのご予約</h2><p className="text-warm-200 mb-8 leading-relaxed">初回限定の体験レッスン無料（URBAN CLASSIC PILATES 瑞穂店）〜1,100円（Pilates Nag Studio）です。<br />まずは体験レッスンへの参加をおすすめします。</p><Link href="/#studios" className="inline-block bg-white text-warm-800 px-10 py-4 text-sm font-bold uppercase tracking-wider hover:bg-warm-100 transition-all rounded">おすすめスタジオ一覧に戻る</Link></div></section>
              <AreaModifierSections studios={studios} areaName="八事" />
      </main>
        {/* boost-nav-202606 */}
        <section className="py-12 bg-white">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <div className="bg-warm-50 border border-warm-200 rounded-lg p-6">
              <h2 className="text-lg font-bold text-warm-900 mb-3">📍 近隣エリア・料金データで比較する</h2>
              <p className="text-warm-600 text-sm mb-4">通勤・生活圏のスタジオもあわせて比べると、自分に合った1校が見つかりやすくなります。</p>
              <div className="flex flex-wrap gap-3">
                <Link href="/area/nagoya/" className="inline-block bg-white border border-warm-200 rounded-full px-4 py-2 text-sm text-warm-700 hover:border-warm-400 hover:text-warm-900 transition">名古屋</Link>
                <Link href="/area/sakae/" className="inline-block bg-white border border-warm-200 rounded-full px-4 py-2 text-sm text-warm-700 hover:border-warm-400 hover:text-warm-900 transition">栄</Link>
                <Link href="/area/kanayama/" className="inline-block bg-white border border-warm-200 rounded-full px-4 py-2 text-sm text-warm-700 hover:border-warm-400 hover:text-warm-900 transition">金山</Link>
                <Link href="/articles/pilates-ryokin-hakusho/" className="inline-block bg-white border border-warm-200 rounded-full px-4 py-2 text-sm text-warm-700 hover:border-warm-400 hover:text-warm-900 transition">全国ピラティス料金白書2026</Link>
              </div>
            </div>
          </div>
        </section>

      {/* AIスタジオ相談（遅延ロード・エリア自動セット） */}
      <ConsultantSection areaKey="yagoto" areaName="八事" />

      <RelatedAreas currentSlug="yagoto" />
      <SiteFooter />
      <Script src="https://unpkg.com/lucide@latest" strategy="lazyOnload" />
    </>
  )
}

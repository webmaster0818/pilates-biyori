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
  alternates: { canonical: 'https://biyori-pilates.com/area/kobe/' },
  title: '神戸のピラティス｜初心者可・無料体験で選ぶ料金比較',
  description: '神戸エリアでおすすめのピラティススタジオを料金・無料体験・マシン対応で比較しています。初心者向けの選び方、駅近スタジオ、体験レッスンの有無までわかります。',
  keywords: 'ピラティス,神戸,スタジオ,おすすめ,マシンピラティス,体験レッスン,料金,比較',
}

const studios = [
  {
    name: 'ピラティスK 神戸三宮店',
    officialUrl: 'https://t.afi-b.com/visit.php?a=O11543l-G384824n&p=E9887623',
    image: '/images/studios/pilates-k.webp',
    price: '月4回 13,420円',
    trial: '無料体験レッスン',
    features: ['音楽×マシン', '女性専用', '神戸三宮駅徒歩3分', '暗闇レッスン'],
    description: '神戸の三宮にある女性専用マシンピラティススタジオです。阪急線「神戸三宮駅」西口より徒歩3分と、公共交通機関でのアクセスも便利です。カジュアルかつスタイリッシュな店内で、音楽にあわせたグループレッスンを楽しめます。お腹、お尻、二の腕、脚、背中の部位に特化したボディメイクプログラムが充実しています。',
    access: '阪急神戸三宮駅西口より徒歩3分',
    address: '兵庫県神戸市中央区三宮（詳細は公式サイト参照）',
    popularPlan: {
      name: 'マンスリー4メンバー',
      description: '暗闇×音楽×マシンピラティスの融合レッスンです。楽しく続けられると人気のプランです。',
      price: '月4回 13,420円（税込）+ 施設維持費 825円',
    },
    options: [
      'マンスリー8メンバー（月8回 16,170円）',
      'マンスリープレミアムメンバー（毎日2レッスン 18,920円）',
      '追加レッスン（1回 2,200円）',
    ],
    userProfile: {
      ageRange: '20代〜30代が中心',
      genderRatio: '女性100%（女性専用）',
      purpose: ['楽しく痩せたい', 'ストレス発散', 'ボディメイク', '仲間と運動'],
    },
    basicInfo: {
      hours: '詳細は公式サイト参照',
      closed: '詳細は公式サイト参照',
      facilities: ['シャワー', 'ロッカー', 'パウダールーム', 'Wi-Fi', '暗闇スタジオ', '女性専用'],
    },
  },
  {
    name: 'ピラティススタジオDEP Resho 元町店',
    officialUrl: 'https://px.a8.net/svt/ejp?a8mat=4B650J+3U4MO2+5IM0+5YJRM',
    image: '/images/studios/pilates-studio-dep.webp',
    price: 'ライト 月2回 19,200円〜（税込）',
    trial: '初回体験 2,980円（税込・通常9,900円・LINE予約限定）',
    features: ['理学療法士・作業療法士が担当', '50分パーソナル', 'JR元町駅 徒歩5分', '料金エリアS'],
    description: 'ピラティススタジオDEP（株式会社DEP・公式の店舗一覧に全国59店舗）の神戸の店舗で、公式の店舗名は「Resho 元町店」です（旧表記「神戸店 Resho」。三宮には別に Resho 三宮店があります）。理学療法士または作業療法士の国家資格を持つインストラクターが担当する50分のパーソナルマシンピラティスで、初回は90〜120分かけてカウンセリングと身体評価を行います。月額は料金エリアSの金額です（2026年10月29日 公式の店舗ページで確認）。',
    access: 'JR元町駅 西出口から300m・徒歩5分（公式の店舗ページ）',
    address: '兵庫県神戸市中央区元町通4丁目4-8 タイムスビル10F',
    popularPlan: {
      name: '月額会員プラン',
      description: '50分のパーソナルレッスンです（初回は90〜120分）。ライト月2回・スタンダード月4回・プレミアム月7回です。',
      price: 'ライト 19,200円／スタンダード 37,200円／プレミアム 63,000円（税込）',
    },
    options: [
      'ライト 月2回 19,200円／スタンダード 月4回 37,200円／プレミアム 月7回 63,000円（税込・エリアS）',
      '都度払い：エリアSの1回料金は公式の料金ページに記載なし（2026年11月13日確認）',
      '初回レッスン 90〜120分（カウンセリング＋身体評価）',
    ],
    userProfile: {
      ageRange: '30代〜60代が中心',
      purpose: ['姿勢改善', '腰痛改善', '猫背改善', 'リハビリ'],
    },
    basicInfo: {
      hours: '月・火・水・金 9:00〜20:00／木・土・日 9:00〜18:00',
      closed: '年末年始',
      facilities: ['ピラティスマシン', '駐車場なし（近くの花隈公園の立体駐車場ほか）'],
    },
  },
  {
    name: 'luluto 神戸店',
    officialUrl: 'https://t.felmat.net/fmcl?ak=L12015F.1.E165311J.U1357808',
    image: '/images/studios/luluto.webp',
    price: '月3回 29,700円〜',
    trial: '公式の店舗ページで「定員満了のため新規のお客様の受付を停止」と表示（2026年12月5日確認）',
    features: ['理学療法士考案（公式表記）', '完全マンツーマン', 'JR神戸駅 徒歩2分', 'マシンピラティス'],
    description: '株式会社理学ボディが運営するマシンピラティススタジオ『ルルト』の神戸店です。公式サイトでは「理学療法士が考案」したスタジオと案内されています。レッスンは50分の完全マンツーマン（グループレッスンはありません）で、マシンを使い一人ひとりの体の状態に合わせて内容を組みます（2026年10月29日 公式の店舗ページで確認）。',
    access: 'JR神戸駅 徒歩2分（公式の店舗ページ）',
    address: '兵庫県神戸市中央区相生町4丁目5-7 神戸パシフィックビル5F',
    popularPlan: {
      name: '月額制（50分・完全マンツーマン）',
      description: '月の回数を選ぶ月額制です。担当者の指名は別料金です。',
      price: '月3回 29,700円／月4回 38,400円／月6回 55,800円／月8回 72,000円',
    },
    options: [
      '入会金 22,000円（体験日の入会で無料）',
      '月4回 38,400円（1回あたり9,600円）',
      '月8回 72,000円（1回あたり9,000円）',
      '初回体験 45分（2026年12月5日時点は定員満了のため新規受付停止中・再開は公式LINEで案内）',
    ],
    userProfile: {
      ageRange: '30代〜60代が中心',
      purpose: ['リハビリ', '身体の不調改善', '正しい動き習得', 'ボディメイク'],
    },
    basicInfo: {
      hours: '9:00〜21:00（受付時間 平日9:30〜17:00）',
      closed: '公式の店舗ページに記載なし',
      facilities: ['マシン（完全マンツーマン）'],
    },
  },
  {
    name: 'TOKI PILATES STUDIO 元町',
    image: '/images/studios/toki-pilates-kobe.webp',
    price: '要問合せ',
    trial: '体験レッスン あり',
    features: ['神戸元町', 'パーソナル専門', '産後ケア', '骨盤矯正'],
    description: 'TOKI PILATES STUDIO｜神戸元町のピラティススタジオです。パーソナルレッスン・産後・骨盤矯正・骨盤リカバリ・マシンピラティス・体幹トレーニング・姿勢矯正を専門に行うスタジオです。一人ひとりの身体に合わせた丁寧な指導を提供しています。',
    access: '神戸元町（詳細は公式サイト参照）',
    address: '兵庫県神戸市中央区元町（詳細は公式サイト参照）',
    popularPlan: {
      name: 'パーソナルレッスン',
      description: '産後ケア・骨盤矯正に特化しています。一人ひとりに合わせた丁寧な指導です。',
      price: '要問合せ',
    },
    options: [
      'パーソナルレッスン',
      '産後ケアプログラム',
      '骨盤矯正',
      '姿勢矯正',
    ],
    userProfile: {
      ageRange: '30代〜40代が中心',
      purpose: ['産後ケア', '骨盤矯正', '姿勢矯正', 'ボディメイク'],
    },
    basicInfo: {
      hours: '詳細は公式サイト参照',
      closed: '詳細は公式サイト参照',
      facilities: ['パーソナル空間', 'ロッカー', 'マシン完備', '産後ケア対応'],
    },
  },
  {
    name: 'STUDIO TOU 三宮',
    image: '/images/studios/studio-tou-sannomiya.webp',
    price: 'グループ 月2回 8,800円／月5回 12,100円／通い放題 14,300円・プライベート 月2回 13,200円／月4回 26,400円',
    trial: 'グループ体験 3回 3,000円／プライベート体験 5,000円（税込・公式の店舗ページ・2026年12月25日確認）',
    features: ['三宮・花時計前駅 徒歩約3分', 'グループ＆プライベート', '通い放題あり', 'マシン専門'],
    description: 'STUDIO TOU（スタジオトゥーユー）の神戸三宮店です。三宮・花時計前駅から徒歩約3分、日住神戸三宮ビルディング4階のマシンピラティススタジオです。マンツーマンのプライベートレッスンと、少人数のマシングループレッスンの両方を受けられます。グループは月5回まで12,100円、通い放題14,300円、プライベートは月4回26,400円です（税込・グループは他店利用なしのプラン・2026年12月25日に公式の店舗ページで確認）。',
    access: '地下鉄海岸線「三宮・花時計前駅」徒歩約3分／JR「三ノ宮駅」徒歩約5分',
    address: '兵庫県神戸市中央区三宮町1-2-1 日住神戸三宮ビルディング4階',
    popularPlan: {
      name: 'グループ 週1回（月5回まで）',
      description: '少人数のマシングループレッスンを月5回まで受けられるプランです（他店利用なし）。',
      price: '月額 12,100円（税込）',
    },
    options: [
      'グループ（他店利用なし）：月2回 8,800円・月5回まで 12,100円・通い放題 14,300円',
      'プライベート：月2回 13,200円・月4回 26,400円・月8回 52,800円',
      '回数券（マンツーマン）：1回 8,800円・5回 38,500円・10回 66,000円',
      '男性会員のマンツーマン：1回券 15,400円・10回券 132,000円',
      '入会金（システム手数料）1,100円',
    ],
    userProfile: {
      ageRange: '30代〜50代が中心',
      purpose: ['ボディメイク', '姿勢改善', '体幹強化'],
    },
    basicInfo: {
      hours: '9:00〜21:00',
      closed: '詳細は公式サイト参照',
      facilities: ['ロッカー', 'パウダールーム', 'マシン完備'],
    },
  },
  {
    name: 'La pilates 神戸元町店',
    officialUrl: 'https://t.afi-b.com/visit.php?a=816076W-u518546p&p=E9887623',
    image: '/images/studios/la-pilates.webp',
    price: 'サブスク月1回 12,000円〜',
    trial: '体験レッスン 3,000円',
    features: ['整体×マシンピラティス', '元町駅徒歩2分', '女性専用', '明るいスタジオ'],
    description: '神戸元町のマシンピラティスならLa pilates｜女性専用・整体×ピラティススタジオです。「元町駅」から徒歩2分です。La pilates神戸元町店は、整体とマシンピラティスを融合させた、女性専用のスタジオです。身体の歪みを整えながらボディメイクです。明るいスタジオで楽しくレッスンです。',
    access: '元町駅から徒歩2分',
    address: '兵庫県神戸市中央区元町（詳細は公式サイト参照）',
    popularPlan: {
      name: 'サブスクプラン',
      description: '整体×マシンピラティスの組み合わせです。女性専用のため安心して通えます。',
      price: 'サブスク月1回 12,000円〜、体験 3,000円',
    },
    options: [
      'サブスクプラン（月1回〜）',
      '整体施術',
      'マシンピラティス',
      '女性専用',
    ],
    userProfile: {
      ageRange: '20代〜40代が中心',
      genderRatio: '女性100%（女性専用）',
      purpose: ['整体×ピラティス', '身体の歪み改善', 'ボディメイク', '女性専用'],
    },
    basicInfo: {
      hours: '詳細は公式サイト参照',
      closed: '詳細は公式サイト参照',
      facilities: ['ロッカー', 'パウダールーム', '整体施術', '女性専用', '明るいスタジオ'],
    },
  },
  {
    name: 'ピラティスアヴニール 神戸三宮店',
    officialUrl: 'https://pilates.avenir-training.com/stores-2-4/sannomiya/',
    image: '/images/studios/pilates-avenir-sannomiya.webp',
    price: 'マンツーマン（30分）月2回 9,900円〜・月4回 19,360円〜／1回 5,170円〜（税込・担当トレーナーのランクにより異なります）',
    trial: '初回体験 90分 2,980円（税込）',
    features: ['完全個室マンツーマン', 'JR三ノ宮駅中央口 徒歩2分', 'マシンピラティス', '7:00〜23:00 年中無休'],
    description: 'JR三ノ宮駅中央口から徒歩2分、中央区琴ノ緒町の三経ビル4階にある、完全個室・マンツーマンのマシンピラティススタジオです。リフォーマー・チェア・バレルを使い、目的や体力に合わせてレッスンを組み立てます。営業時間は7:00〜23:00（年中無休）。妊娠中・産後の方のマタニティピラティスにも対応し、お子さま連れでも通えます（保育はありません）。初回体験は90分2,980円、マンツーマン30分の月4回は19,360円〜です。料金は担当トレーナーのランクにより異なります（公式の店舗ページ・税込・2026年10月22日確認）。',
    access: 'JR「三ノ宮駅」中央口 徒歩2分／地下鉄「三宮駅」東出口2 徒歩3分／阪急「神戸三宮駅」東出口2 徒歩6分',
    address: '〒651-0094 兵庫県神戸市中央区琴ノ緒町5丁目5-29 三経ビル4階',
    popularPlan: {
      name: 'マンツーマン（30分）月4回',
      description: '完全個室でトレーナーとマンツーマンのマシンピラティスを月4回受けられるプランです。',
      price: '月額19,360円〜（税込）',
    },
    options: [
      'マンツーマン（60分）月2回 18,040円〜・月4回 35,200円〜',
      'ペア・セミパーソナル（3人）のプランもあります',
      '回数券 30分1回 5,170円〜・60分1回 9,350円〜',
      '入会金 8,800円（体験当日に32回券を購入すると無料）',
    ],
    basicInfo: {
      hours: '7:00〜23:00',
      closed: '年中無休',
      facilities: ['リフォーマー', 'チェア', 'バレル', '更衣室', 'ウォーターサーバー'],
    },
  },
  {
    name: 'ピラティスアヴニール 岡本店',
    officialUrl: 'https://pilates.avenir-training.com/stores-2-4/okamoto/',
    image: '/images/studios/pilates-avenir-okamoto.webp',
    price: 'マンツーマン（30分）月2回 9,900円〜・月4回 19,360円〜／1回 5,170円〜（税込・担当トレーナーのランクにより異なります）',
    trial: '初回体験 90分 2,980円（税込）',
    features: ['完全個室マンツーマン', 'マシンピラティス', '阪急岡本駅 徒歩2分', 'JR摂津本山駅 徒歩4分', '7:00〜23:00 年中無休'],
    description: '阪急岡本駅から徒歩2分、東灘区岡本1丁目のココリコビル3階にある、完全個室・マンツーマンのマシンピラティススタジオです。リフォーマー・チェア・バレルを使い、目的や体力に合わせてレッスンを組み立てます。営業時間は7:00〜23:00（年中無休）。妊娠中・産後の方のマタニティピラティスにも対応し、お子さま連れでも通えます（保育はありません）。初回体験は90分2,980円、マンツーマン30分の月4回は19,360円〜です。料金は担当トレーナーのランクにより異なります（公式の店舗ページ・税込・2026年10月22日確認）。',
    access: '阪急「岡本駅」徒歩2分／JR「摂津本山駅」徒歩4分',
    address: '〒658-0072 兵庫県神戸市東灘区岡本1丁目14-20 ココリコビル3階',
    popularPlan: {
      name: 'マンツーマン（30分）月4回',
      description: '完全個室でトレーナーとマンツーマンのマシンピラティスを月4回受けられるプランです。',
      price: '月額19,360円〜（税込）',
    },
    options: [
      'マンツーマン（60分）月2回 18,040円〜・月4回 35,200円〜',
      'ペア・セミパーソナル（3人）のプランもあります',
      '回数券 30分1回 5,170円〜・60分1回 9,350円〜',
      '入会金 8,800円（体験当日に32回券を購入すると無料）',
    ],
    basicInfo: {
      hours: '7:00〜23:00',
      closed: '年中無休',
      facilities: ['リフォーマー', 'チェア', 'バレル', '更衣室', 'ウォーターサーバー'],
    },
  },

]

const faqs = [
  {
    question: 'ピラティス初心者でも大丈夫ですか？',
    answer: '問題ありません。神戸エリアのピラティススタジオのほとんどが初心者向けのレッスンを用意しています。',
  },
  {
    question: 'マットピラティスとマシンピラティスの違いは？',
    answer: 'マットピラティスは自重を使ったエクササイズで、マシンピラティスは専用マシン（リフォーマーなど）を使ったトレーニングです。マシンは負荷を調整しやすく、初心者におすすめです。マットは場所を選ばず、自宅でも続けやすい点が特徴です。',
  },
  {
    question: '神戸のピラティススタジオの料金相場は？',
    answer: '神戸エリアのピラティススタジオの料金相場は、グループレッスンで月4回13,000円〜15,000円程度です。パーソナルレッスンはピラティススタジオDEP Resho 元町店の月2回19,200円〜（料金エリアS・2026年11月13日に公式で確認）やLa pilatesのサブスク月1回12,000円〜が目安です。ピラティスK 神戸三宮店の月4回13,420円が一つの目安になります。STUDIO TOU 三宮は、グループが月5回まで12,100円・通い放題14,300円、プライベートが月4回26,400円です（税込・グループは他店利用なし・2026年12月25日に公式で確認）。完全個室マンツーマンのピラティスアヴニール（神戸三宮店・岡本店）は30分1回5,170円〜・30分の月4回19,360円〜です（税込）。',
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
    answer: '改善が期待できます。ピラティスは姿勢改善に効果的で、正しい姿勢を身につけることで肩こりや腰痛の根本原因を解消できます。特にピラティススタジオDEP Resho 元町店（理学療法士または作業療法士が担当）やルルト神戸店（理学療法士が考案・公式表記）は、身体の不調改善に強みがあります。',
  },
  {
    question: 'ピラティスはどのくらいで効果が出ますか？',
    answer: 'ピラティスの効果を実感し始めるのは、2ヶ月を過ぎた頃が目安とされています。すぐに変化が表れなくても、最低2ヶ月は継続することをおすすめします。',
  },
  {
    question: 'パーソナルとグループ、どちらがおすすめですか？',
    answer: 'それぞれに利点があります。パーソナルは一人ひとりに合わせた指導で効果が出やすく、短期間で結果を出したい方におすすめです。グループは料金を抑えやすく、ほかの参加者と一緒に続けられる点が利点です。まずは体験レッスンで両方を試すことをおすすめします。',
  },
]

export default async function KobeAreaPage() {
  return (
    <>
      <FAQSchema faqs={faqs} />
      <Navigation />
      <BreadcrumbSchema items={[
        { name: 'ホーム', url: 'https://biyori-pilates.com/' },
        { name: '地域別', url: 'https://biyori-pilates.com/area/' },
        { name: '神戸', url: 'https://biyori-pilates.com/area/kobe/' },
      ]} />

      <main className="pt-20 bg-white">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-warm-50 to-warm-100 py-12 md:py-16">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="text-warm-400 text-xs mb-2">更新日 @2027年01月01日</p>
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-warm-900 mb-4">
              神戸のピラティススタジオおすすめ8選<br className="hidden md:block" />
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
              <span className="text-warm-600">神戸</span>
            </nav>
          </div>
        </section>

        <TableOfContents areaName="神戸" studioNames={[...studios].sort((a,b)=>(((b as any).officialUrl||'').includes('felmat')?1:0)-(((a as any).officialUrl||'').includes('felmat')?1:0)).map((s) => s.name)} />

        {/* Introduction */}
        <section className="py-12 bg-white">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="text-warm-600 leading-relaxed mb-8">
              本ページでは、神戸エリアでおすすめのピラティススタジオ8選をまとめました。
            </p>
            <div className="bg-warm-50 border-l-4 border-warm-400 p-6 mb-8">
              <h2 className="text-lg font-bold text-warm-900 mb-4">このような方におすすめです</h2>
              <ul className="space-y-2 text-warm-700">
                <li className="flex items-start">
                  <span className="text-warm-400 mr-2">✓</span>
                  <span>神戸でピラティススタジオを探している</span>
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
                  <span>三宮駅・元町駅から通いやすいスタジオがいい</span>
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

        <PriceComparisonTable studios={studios} areaName="スタジオ" />

        {/* Studios List */}
        <section className="py-16 bg-warm-50" id="studios">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">
              神戸のおすすめピラティススタジオ8選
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
              神戸のピラティス料金相場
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
                    <td className="px-4 py-3">13,420円〜</td>
                  </tr>
                  <tr className="border-b border-warm-200 bg-warm-50">
                    <td className="px-4 py-3 font-medium">パーソナルレッスン</td>
                    <td className="px-4 py-3">1回 5,170円（30分）〜</td>
                  </tr>
                  <tr className="border-b border-warm-200">
                    <td className="px-4 py-3 font-medium">体験レッスン</td>
                    <td className="px-4 py-3">無料〜3,000円（プライベート体験を除く）</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="text-warm-600 mt-4 text-sm leading-relaxed">
              神戸エリアでは全国展開チェーンのスタジオが駅近に出店しているほか、地元のパーソナルスタジオも個性的な料金プランを用意しています。大都市圏と比べると料金水準はやや低めなので、初めてのピラティスにも挑戦しやすい環境です。近隣の三宮エリアと比較検討する方も多いので、両エリアの体験レッスンを受けてみるのも賢い選び方です。
            </p>
          </div>
        </section>

        {/* Cautions Section */}
        <section className="py-16 bg-warm-50" id="cautions">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">
              神戸でスタジオを選ぶ際の注意点
            </h2>
            <div className="space-y-6">
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">阪急神戸三宮駅からのルートは事前に確認を</h3>
                <p className="text-warm-600 leading-relaxed">
                  神戸エリアのスタジオは阪急神戸三宮駅周辺が中心です。駅の出口によってスタジオまでの距離が変わることがあるため、初めて訪れる際はGoogleマップで経路を確認し、余裕を持って到着できるようにすることをおすすめします。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">神戸エリアの人気時間帯を把握して予約を</h3>
                <p className="text-warm-600 leading-relaxed">
                  神戸エリアでは平日夕方以降と土日午前中が予約の集中する時間帯です。特にマシンピラティスは定員が少ないため、希望の日時があれば早めの予約がおすすめです。スタジオによってはキャンセル待ち機能やLINE通知で空き枠をお知らせしてくれるところもあります。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">料金プランの種類と契約条件をしっかり比較</h3>
                <p className="text-warm-600 leading-relaxed">
                  神戸エリアのスタジオは月額制・回数券制・チケット制など料金プランが多様です。入会キャンペーンを利用する場合は最低契約期間（通常3〜6ヶ月）が設定されることが多いので、自分のライフスタイルに合った期間かどうかをご確認ください。レッスン前日〜当日のキャンセル規定もスタジオごとに異なるため、事前にご確認ください。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">近隣エリアのスタジオもあわせて比較する</h3>
                <p className="text-warm-600 leading-relaxed">
                  神戸エリアだけでなく、近隣の<Link href="/area/sannomiya/" className="text-warm-700 underline hover:text-warm-900">三宮</Link>、<Link href="/area/nishinomiya/" className="text-warm-700 underline hover:text-warm-900">西宮</Link>、<Link href="/area/umeda/" className="text-warm-700 underline hover:text-warm-900">梅田</Link>エリアにもピラティススタジオがあります。通勤経路や生活圏に合わせて複数エリアのスタジオを比較すると、より自分に合ったスタジオが見つかる可能性が高まります。エリアをまたいで通い放題が使えるチェーン店もご検討ください。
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
                  <strong>神戸エリアの豆知識：</strong>神戸は地元の方に愛されるスタジオが中心です。車で通う場合は駐車場の有無を事前にご確認ください。電車の場合は駅からの距離だけでなく、帰りの電車の時刻も確認しておくとスムーズです。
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
                  まず体験で試しやすいスタジオです。DEPは初回体験2,980円です（税込・LINE予約限定）。
                </p>
                <ul className="space-y-2 text-sm">
                  <li className="text-warm-700">• ピラティススタジオDEP Resho 元町店（初回体験 2,980円）</li>
                  <li className="text-warm-700">• La pilates 神戸元町店（月1回 12,000円〜）</li>
                  <li className="text-warm-700">• ピラティスK 神戸三宮店（月4回 13,420円〜）</li>
                </ul>
              </div>
              <div className="border border-warm-200 rounded-lg p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-warm-900 mb-4">女性専用</h3>
                <p className="text-warm-600 text-sm mb-4">
                  女性専用スタジオで気兼ねなくレッスンに集中しています。男性の目を気にせずトレーニングできます。
                </p>
                <ul className="space-y-2 text-sm">
                  <li className="text-warm-700">• ピラティスK 神戸三宮店</li>
                  <li className="text-warm-700">• La pilates 神戸元町店</li>
                </ul>
              </div>
              <div className="border border-warm-200 rounded-lg p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-warm-900 mb-4">身体の不調改善</h3>
                <p className="text-warm-600 text-sm mb-4">
                  理学療法士監修・医療的視点から身体を整えたい方向けです。腰痛・姿勢改善に特化しています。
                </p>
                <ul className="space-y-2 text-sm">
                  <li className="text-warm-700">• ピラティススタジオDEP Resho 元町店</li>
                  <li className="text-warm-700">• luluto 神戸店</li>
                  <li className="text-warm-700">• TOKI PILATES STUDIO 元町</li>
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
        <section className="py-16 bg-white" id="price-guide">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">
              予算別の料金相場
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="border-2 border-warm-300 rounded-lg p-6 text-center">
                <h3 className="text-lg font-bold text-warm-900 mb-2">予算 〜5,000円</h3>
                <p className="text-3xl font-bold text-warm-800 mb-4">単発〜月1回</p>
                <p className="text-sm text-warm-600 mb-4">
                  パーソナルレッスンを手頃な価格で体験できます。初回限定の体験料金を利用できます。
                </p>
                <ul className="text-sm text-warm-700 space-y-1">
                  <li>• DEP Resho 元町店 初回体験（2,980円）</li>
                  <li>• ピラティスアヴニール 初回体験（90分 2,980円）</li>
                  <li>• La pilates 体験（3,000円）</li>
                </ul>
              </div>
              <div className="border-2 border-warm-500 rounded-lg p-6 text-center bg-warm-50">
                <div className="inline-block bg-warm-800 text-white text-xs px-3 py-1 rounded-full mb-2">人気</div>
                <h3 className="text-lg font-bold text-warm-900 mb-2">予算 10,000〜15,000円</h3>
                <p className="text-3xl font-bold text-warm-800 mb-4">月4回</p>
                <p className="text-sm text-warm-600 mb-4">
                  大手マシンスタジオのグループレッスンです。週1回ペースで通いたい方向けです。
                </p>
                <ul className="text-sm text-warm-700 space-y-1">
                  <li>• La pilates（月1回 12,000円〜）</li>
                  <li>• ピラティスK（月4回 13,420円〜）</li>
                </ul>
              </div>
              <div className="border-2 border-warm-300 rounded-lg p-6 text-center">
                <h3 className="text-lg font-bold text-warm-900 mb-2">予算 26,000円〜</h3>
                <p className="text-3xl font-bold text-warm-800 mb-4">月3〜4回</p>
                <p className="text-sm text-warm-600 mb-4">
                  マンツーマンのレッスンです（税込）。
                </p>
                <ul className="text-sm text-warm-700 space-y-1">
                  <li>• STUDIO TOU 三宮（プライベート 月4回 26,400円）</li>
                  <li>• luluto 神戸店（月3回 29,700円・新規受付停止中）</li>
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
                  まずは自分がピラティスで何を達成したいのかを明確にすることをおすすめします。ダイエット、姿勢改善、産後ケア、腰痛改善など、目的によって最適なスタジオやプログラムは変わります。目的を明確にしておくと、スタジオを選びやすくなります。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <div className="flex items-center mb-4">
                  <span className="bg-warm-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">2</span>
                  <h3 className="text-xl font-bold text-warm-900">予算を決める</h3>
                </div>
                <p className="text-warm-600 leading-relaxed">
                  神戸エリアの料金相場はグループで月4回13,000円〜15,000円程度です。無理なく継続できる予算を決めることをおすすめします。料金だけでなく、入会金やマット・ウェアのレンタル料などもご確認ください。長く続けるためには、金銭的な負担が少ないことも大切です。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <div className="flex items-center mb-4">
                  <span className="bg-warm-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">3</span>
                  <h3 className="text-xl font-bold text-warm-900">体験レッスンに行く</h3>
                </div>
                <p className="text-warm-600 leading-relaxed">
                  気になるスタジオを2-3つピックアップしたら、必ず体験レッスンに行くことをおすすめします。スタジオの雰囲気、インストラクターとの相性、設備の充実度などは実際に行ってみないとわかりません。ピラティスK 神戸三宮店は無料体験、ピラティススタジオDEP Resho 元町店は2,980円で体験できるので、体験レッスンをご利用ください。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <div className="flex items-center mb-4">
                  <span className="bg-warm-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">4</span>
                  <h3 className="text-xl font-bold text-warm-900">通いやすさを確認する</h3>
                </div>
                <p className="text-warm-600 leading-relaxed">
                  通いにくい場所にあるスタジオは、継続が難しくなります。神戸は三宮駅・元町駅を中心に、神戸阪急やハーバーランド周辺など商業エリアが充実しています。駅近のスタジオを選ぶと、仕事帰りやお出かけついでにも通えて便利です。ポートアイランド方面からも三宮は好アクセスです。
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
              本ページでは、神戸のおすすめピラティススタジオについてご紹介しました。
            </p>
            <p className="text-warm-600 leading-relaxed mb-6">
              本ページでは、神戸に数多くあるピラティススタジオから選んだスタジオを掲載しています。スタジオ選びの際の候補としてご活用ください。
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
              初回限定の体験レッスン無料〜3,000円（プライベート体験を除く）です。<br />
              まずは体験レッスンへの参加をおすすめします。
            </p>
            <Link
              href="/area/kobe/#studios"
              className="inline-block bg-white text-warm-800 px-10 py-4 text-sm font-bold uppercase tracking-wider hover:bg-warm-100 transition-all rounded"
            >
              おすすめスタジオ一覧に戻る
            </Link>
          </div>
        </section>
      </main>

      {/* AIスタジオ相談（遅延ロード・エリア自動セット） */}
      <ConsultantSection areaKey="kobe" areaName="神戸" />

      <RelatedAreas currentSlug="kobe" />
      <SiteFooter />

      <Script
        type="application/ld+json"
        id="breadcrumb-schema"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              {
                '@type': 'ListItem',
                position: 1,
                name: 'ホーム',
                item: 'https://biyori-pilates.com',
              },
              {
                '@type': 'ListItem',
                position: 2,
                name: 'エリアから探す',
                item: 'https://biyori-pilates.com/area',
              },
              {
                '@type': 'ListItem',
                position: 3,
                name: '神戸',
                item: 'https://biyori-pilates.com/area/kobe',
              },
            ],
          }),
        }}
      />
    </>
  )
}

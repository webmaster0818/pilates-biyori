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
  alternates: { canonical: 'https://biyori-pilates.com/area/sangenjaya/' },
  title: '三軒茶屋のピラティス｜初心者可・無料体験で選ぶ料金比較',
  description: '三軒茶屋エリアでおすすめのピラティススタジオを料金・無料体験・マシン対応で比較しています。初心者向けの選び方、駅近スタジオ、体験レッスンの有無までわかります。',
  keywords: 'ピラティス,三軒茶屋,東京,世田谷区,スタジオ,おすすめ,マシンピラティス,体験レッスン,料金,比較',
}

const studios = [
  {
    name: 'zen place pilates 三軒茶屋',
    officialUrl: 'https://t.felmat.net/fmcl?ak=T98993.1.K142573W.U1357808',
    image: '/images/studios/zen-place-pilates.webp',
    price: 'マットグループ月4回 10,450円〜',
    trial: 'マットグループ初回体験 500円（2027年1月の体験キャンペーン・通常最大3,300円）／マシングループ初回体験 1,000円（通常5,000円）／2026-12-29公式確認',
    trialSource: { url: 'https://www.zenplace.co.jp/studios/pilates-sancha', checkedAt: '2026-12-27' },
    features: ['マット&マシン', '初心者歓迎', '三軒茶屋駅世田谷通り口徒歩3分', '男性利用可'],
    description: '全国100店舗以上展開の大手ピラティススタジオです。三軒茶屋駅世田谷通り口から徒歩3分の好立地です。マットグループ、マシン（リフォーマー）グループ、プライベートレッスンと幅広いメニューを提供しています。マットグループ月4回10,450円〜とリーズナブルです。経験豊富なエデュケーターが一人ひとりに合わせた丁寧な指導を行います。男性も利用可能です。',
    access: '東急田園都市線・世田谷線「三軒茶屋駅」世田谷通り口 徒歩3分',
    address: '東京都世田谷区三軒茶屋2丁目15-8 ファッションビル第1 5階',
    popularPlan: {
      name: 'マットグループ月4回プラン',
      description: 'マットグループレッスンを月4回受講できる人気プランです。三軒茶屋駅から徒歩3分の通いやすい立地です。',
      price: '月4回 10,450円〜（税込）',
    },
    options: ['マットグループ月6回 14,520円／通い放題 16,940円', 'リフォーマーグループ月4回 15,400円／月8回 25,300円', 'プライベート月4回 38,280円（体験 9,900円〜）', '入会金 33,000円（キャンペーンあり）'],
    userProfile: {
      ageRange: '20代〜50代が中心',
      purpose: ['姿勢改善', '体幹強化', 'リフレッシュ', '健康維持'],
    },
    basicInfo: {
      hours: '平日 7:15〜21:10 / 土日祝 7:00〜18:30',
      closed: '不定休',
      facilities: ['シャワー', 'ロッカー', 'パウダールーム', 'Wi-Fi', 'ウォーターサーバー'],
    },
  },
  {
    name: 'luluto（ルルト）三軒茶屋', officialUrl: 'https://t.felmat.net/fmcl?ak=L12015F.1.E165311J.U1357808',
    image: '/images/studios/luluto.webp',
    price: '月3回 29,700円〜',
    trial: '初回体験 期間限定5,000円（45分・公式の店舗ページ 2026年12月27日確認）',
    features: ['理学療法士監修', '完全マンツーマン', '体験 期間限定5,000円', '三軒茶屋駅 徒歩10分'],
    description: '理学療法士が監修する完全マンツーマンのマシンピラティススタジオです。一人ひとりの身体の状態を丁寧にカウンセリングし、オーダーメイドのプログラムを提供しています。腰痛・肩こりなどの身体の不調改善から、ボディメイクまで幅広く対応しています。体験レッスン5,000円（期間限定）、月3回29,700円、月4回38,400円です。',
    access: '東急田園都市線・世田谷線「三軒茶屋駅」徒歩10分 / 東急世田谷線「西太子堂駅」徒歩8分',
    address: '東京都世田谷区三軒茶屋2丁目51−34 カッサトレスB1階',
    popularPlan: {
      name: '月4回プラン',
      description: '完全マンツーマンで理学療法士監修のオーダーメイドレッスンです。',
      price: '月4回 38,400円（税込）',
    },
    options: ['月3回プラン（29,700円）', '月6回プラン（55,800円）／月8回プラン（72,000円）', '入会金（体験当日入会で免除）'],
    userProfile: {
      ageRange: '30代〜50代が中心',
      purpose: ['不調改善', '姿勢改善', 'リハビリ', 'ボディメイク'],
    },
    basicInfo: {
      hours: '9:00〜21:00',
      closed: '店舗にお問い合わせください',
      facilities: ['ロッカー', 'マシン完備', '完全個室'],
    },
  },
  {
    name: 'ELEMENT 三軒茶屋本店',
    officialUrl: 'https://t.felmat.net/fmcl?ak=U11199J.1.V154352I.U1357808',
    image: '/images/studios/element.webp',
    price: '月4回 22,000円',
    trial: '体験レッスン 3,300円（2027年1月は当日入会で0円）',
    features: ['マンツーマン30分', '月4回 22,000円', '体験3,300円', '三軒茶屋駅 徒歩8分'],
    description: 'マシンピラティス専門のパーソナルジムです。1回30分の短時間マンツーマンレッスンで、忙しい方でも効率的にトレーニングが可能です。月4回22,000円とパーソナルの中ではリーズナブルな料金設定です。体験レッスンは3,300円です。マシンピラティスの専門トレーナーが正しいフォームで効果的に指導します。',
    access: '東急田園都市線・世田谷線「三軒茶屋駅」徒歩8分（太子堂店は徒歩6分・三宿店は徒歩8分）',
    address: '東京都世田谷区下馬2-20-2 マガザン三軒茶屋3F',
    popularPlan: {
      name: '月4回プラン',
      description: 'マシンピラティス専門トレーナーによる30分マンツーマンレッスンです。',
      price: '月4回 22,000円（税込）',
    },
    options: ['月8回プラン（40,000円）', '通い放題プラン（55,000円）', '入会金 33,000円', '30分マンツーマンレッスン'],
    userProfile: {
      ageRange: '20代〜40代が中心',
      purpose: ['ボディメイク', '体幹強化', '姿勢改善', '運動不足解消'],
    },
    basicInfo: {
      hours: '10:00〜22:00',
      closed: '店舗にお問い合わせください',
      facilities: ['ロッカー', 'マシン完備'],
    },
  },
  {
    name: 'NATURAglam 三軒茶屋',
    image: '/images/studios/naturaglam.webp',
    price: '月4回 5,280円／月8回 8,580円（税込）',
    trial: '体験レッスン 1,000円',
    features: ['女性専用', 'ヨガ&ピラティス', '体験1,000円', '南口B 徒歩1分'],
    description: '女性専用のヨガ・ピラティススタジオです。月4回5,280円（税別4,800円）、月8回8,580円（税別7,800円）で、都内7スタジオを追加料金なしで利用できます。体験レッスンは1,000円、入会金と事務手数料は0円です。',
    access: '東急田園都市線・世田谷線「三軒茶屋駅」南口B 徒歩1分',
    address: '東京都世田谷区三軒茶屋1-32-12',
    popularPlan: {
      name: '月8回プラン',
      description: 'ヨガ・ピラティスのどちらも受講できるプランです。1回あたり1,073円です。',
      price: '月8回 8,580円（税込）',
    },
    options: ['月4回 5,280円（税別4,800円）', '7スタジオ相互利用（追加料金なし）', '入会金・事務手数料 0円'],
    userProfile: {
      ageRange: '20代〜50代が中心',
      genderRatio: '女性100%（女性専用）',
      purpose: ['リラックス', '姿勢改善', 'ダイエット', '健康維持'],
    },
    basicInfo: {
      hours: '店舗にお問い合わせください',
      closed: '店舗にお問い合わせください',
      facilities: ['ロッカー', 'マット完備'],
    },
  },
  {
    name: 'ピラティスミラー 三軒茶屋',
    image: '/images/studios/pilates-mirror.webp',
    price: '月6回 12,100円',
    trial: '体験レッスン 0円',
    features: ['女性専用', 'マシンのグループ', 'プライベート30分 4,400円', '南口B 徒歩2分'],
    description: 'コナミスポーツが運営する女性専用のマシンピラティススタジオです。グループは月6回12,100円で、7回目以降は1回1,100円です。プライベートレッスンは30分4,400円、50分6,600円です。',
    access: '東急田園都市線・世田谷線「三軒茶屋駅」南口B 徒歩2分',
    address: '東京都世田谷区三軒茶屋1-32-9 I-AREA三軒茶屋8階',
    popularPlan: {
      name: '月会費プラン（月6回）',
      description: 'マシンピラティスのグループを月6回まで受けられるプランです。7回目以降は1回1,100円です。',
      price: '月6回 12,100円（税込）',
    },
    options: ['プライベート 30分 4,400円／50分 6,600円', 'チケット 1回 2,750円', '入会金 11,000円'],
    userProfile: {
      ageRange: '20代〜50代が中心',
      genderRatio: '女性100%（女性専用）',
      purpose: ['ボディメイク', '姿勢改善', '運動不足解消', '健康維持'],
    },
    basicInfo: {
      hours: 'レッスンスケジュールによる（公式サイトでご確認ください）',
      closed: '毎週水曜日',
      facilities: ['マシン完備', 'フィッティングルーム（カーテン仕切り）', '荷物置きBOX（鍵なし）'],
    },
  },
  {
    name: 'STUDIO IVY 三軒茶屋',
    officialUrl: 'https://t.afi-b.com/visit.php?a=u15511L-8504149a&p=E9887623',
    image: '/images/studios/studio-ivy.webp',
    price: '月2回 15,000円／月4回 28,000円／月8回 52,000円',
    trial: '初回体験 4,500円（通常8,800円）',
    features: ['完全個室', 'パーソナル', '月2回 15,000円', '三軒茶屋駅 徒歩2分'],
    description: '完全個室のパーソナルピラティススタジオです。プライベートな空間でマンツーマン指導を受けられるので、人目を気にせずトレーニングに集中できます。月2回15,000円〜と始めやすい料金設定です。一人ひとりの目標に合わせたオーダーメイドプログラムを提供しています。',
    access: '東急田園都市線・世田谷線「三軒茶屋駅」徒歩2分',
    address: '東京都世田谷区三軒茶屋1-35-17 ルーエプラッツ三軒茶屋303',
    popularPlan: {
      name: '月2回プラン',
      description: '完全個室でのパーソナルレッスンです。まずは気軽に始めたい方におすすめです。',
      price: '月2回 15,000円',
    },
    options: ['月4回 28,000円／月8回 52,000円／月12回 75,000円', '1回券 8,800円／4回券 32,000円／6回券 45,000円', '入会金 20,000円・事務手数料 3,300円'],
    userProfile: {
      ageRange: '20代〜40代が中心',
      purpose: ['ボディメイク', '体幹強化', '姿勢改善', 'ダイエット'],
    },
    basicInfo: {
      hours: '8:00〜21:00',
      closed: '店舗にお問い合わせください',
      facilities: ['ロッカー', 'マシン完備', '完全個室'],
    },
  },
  {
    name: 'CLUB PILATES 三軒茶屋（近隣）',
    officialUrl: 'https://af.moshimo.com/af/c/click?a_id=5805739&p_id=4728&pc_id=12432&pl_id=62407',
    image: '/images/studios/club-pilates.webp',
    price: '月4回 13,090円／月8回 24,090円／通い放題 37,290円（公式店舗ページ・税表記なし）',
    trial: '体験レッスン 無料（30分イントロクラス）',
    features: ['最大12名グループ', 'リフォーマー使用', '月4回13,090円', '三軒茶屋駅 徒歩3分'],
    description: 'アメリカ発のマシンピラティス専門スタジオです。最大12名のグループレッスンで、リフォーマーを使った本格的なマシンピラティスを体験できます。月4回13,090円（公式店舗ページ）とグループならではのリーズナブルな料金です。レベル別にクラスが分かれているので初心者も安心です。',
    access: '「三軒茶屋駅」徒歩3分',
    address: '東京都世田谷区三軒茶屋1-34-11 荻原ビル2階',
    popularPlan: {
      name: '月4回プラン',
      description: '最大12名のグループリフォーマーレッスンです。',
      price: '月4回 13,090円（税表記なし）',
    },
    options: ['月8回 24,090円', '通い放題 37,290円', '入会金 5,500円（税込）・事務手数料 2,200円（税込）', '料金は公式の店舗ページ（2026年12月27日確認）'],
    userProfile: {
      ageRange: '20代〜40代が中心',
      purpose: ['ボディメイク', '体幹強化', '姿勢改善', '楽しくトレーニング'],
    },
    basicInfo: {
      hours: '平日 7:00〜21:00（月・木 8:00〜） / 土 8:00〜17:00 / 日 7:00〜19:00',
      closed: '店舗にお問い合わせください',
      facilities: ['ロッカー', 'リフォーマー完備'],
    },
  },
  {
    name: 'Rintosull 三軒茶屋（近隣）',
    officialUrl: 'https://af.moshimo.com/af/c/click?a_id=5718892&p_id=5919&pc_id=16494&pl_id=75683',
    image: '/images/studios/rintosull.webp',
    price: '月4回 9,800円／2店舗通い放題 14,800円／全店通い放題 16,800円（税込）',
    trial: '無料体験会 0円',
    features: ['男女共用', 'LAVA三軒茶屋店内', 'マシンピラティス', '世田谷通り口 徒歩2分'],
    description: 'LAVA三軒茶屋店内のマシンピラティススタジオで、公式の店舗ページでは「男女共用」と案内されています。LAVA会員には割引が適用されるなど、ホットヨガとの併用に適しています。清潔で明るいスタジオ環境で、初心者でも安心してマシンピラティスを始められます。',
    access: '「三軒茶屋駅」世田谷通り口 徒歩2分',
    address: '東京都世田谷区三軒茶屋2-11-20 サンタワーズD棟 3F',
    popularPlan: {
      name: '月4回プラン',
      description: 'LAVA系列のマシンピラティスレッスンです（男女共用）。',
      price: '月4回 9,800円（税込）',
    },
    options: ['デイタイム 12,800円', 'ライト・フルタイム（2店舗通い放題 14,800円）', 'プレミアム フリー・フルタイム（全店通い放題 16,800円）', '運営管理費 月680円'],
    userProfile: {
      ageRange: '20代〜40代が中心',
      genderRatio: '男女共用（公式の店舗ページ表記）',
      purpose: ['ボディメイク', '姿勢改善', 'ホットヨガとの併用', '健康維持'],
    },
    basicInfo: {
      hours: '月〜金 8:30〜22:45 / 土日祝 7:30〜20:15',
      closed: '毎週水曜日',
      facilities: ['ロッカー', 'マシン完備', 'シャワー'],
    },
  },
  {
    name: 'CALDO（カルド）三軒茶屋店',
    image: '/images/studios/caldo.webp',
    price: 'マンスリー4（月4回）9,790円〜（税込）',
    priceList: [
      'マンスリー4（月4回・ホットヨガ）9,790円',
      'デイタイム（平日18:00まで）12,760円',
      'フルタイム 14,410円',
      'プレミアム（マシンピラティス 1日1本・レンタル付き）17,710円',
      'プラチナ（マシンピラティス 1日1本・全店利用・レンタル付き）19,800円',
      '（税込・別途 営業管理費 月980円〔利用開始の翌月から〕）',
    ],
    trial: '0円体験あり（公式の店舗ページ）',
    trialSource: { url: 'https://www.hotyoga-caldo.com/sangenjaya/', checkedAt: '2026-12-27' },
    features: ['女性専用', 'ホットヨガ＋マシンピラティス', '予約不要（ホットヨガ）', '駅徒歩1分'],
    description: '女性専用のホットヨガスタジオです。ホットヨガのレッスンは予約不要で、スタジオは最大45名まで参加できます。マシンピラティスはプレミアム・プラチナ会員が1日1本受講でき、セミパーソナルのマシンピラティス「マピラセミ」（1回30分・月2回15,400円／月4回24,200円・税込）もあります。岩盤浴（8床）・有酸素マシン・シャワールーム（19室）を備えています。',
    access: '東急田園都市線「三軒茶屋駅」北口Aから徒歩1分／東急世田谷線「三軒茶屋駅」から徒歩2分',
    address: '東京都世田谷区太子堂2-16-5 さいとうビル2F',
    popularPlan: {
      name: 'プレミアム',
      description: 'ホットヨガが受け放題で、マシンピラティスを1日1本受講できるプランです。タオルセット・ウェア上下・水素水・ジム用シューズのレンタルが付きます。',
      price: '月会費 17,710円（税込）',
    },
    options: [
      'マピラセミ（セミパーソナル・マシンピラティス＆加圧・1回30分）月2回15,400円・月4回24,200円（税込・新規会員向け）',
      'マルチストアサービス（他店舗の利用・料金は会員種別により異なる）',
    ],
    userProfile: {
      purpose: ['ホットヨガ', 'マシンピラティス', '柔軟性向上', 'リラックス'],
    },
    basicInfo: {
      hours: '平日 10:00〜22:30／土日 8:30〜19:30／祝日 10:00〜19:30（平日にクローズ時間あり）',
      closed: '毎月6日・16日・26日・月末最終日',
      facilities: ['シャワールーム（19室）', 'パウダールーム', 'フリーロッカー', '岩盤浴（8床）', '有酸素マシン'],
    },
  },
  {
    name: 'Dr.ピラティス 三軒茶屋店',
    officialUrl: 'https://t.felmat.net/fmcl?ak=Z11979O.1.Z164554L.U1357808',
    image: '/images/studios/dr-pilates.webp',
    price: '月4回(45分) 29,700円〜 / 月4回(60分) 39,600円〜',
    trial: '体験トレーニング 無料（入会金も0円・公式の店舗ページ・2026年12月27日確認）',
    features: ['マンツーマン（パーソナル）', 'マシン・マット両対応', '医師推奨パーソナルジムNo.1受賞'],
    description: '医師推奨のパーソナルジム受賞歴を持つDr.トレーニング系列のパーソナルピラティススタジオです。マシン・マット両対応のマンツーマン指導で、姿勢改善やボディメイクを目指せます。三軒茶屋駅から徒歩5分で、営業時間は9:00〜22:00です。月8回は45分57,600円、60分76,800円です。',
    access: '「三軒茶屋駅」徒歩5分',
    address: '東京都世田谷区太子堂1-15-12 セントラルビル1F',
  },
]

const faqs = [
  {
    question: 'ピラティス初心者でも大丈夫ですか？',
    answer: '問題ありません。三軒茶屋エリアのピラティススタジオのほとんどが初心者向けのレッスンを用意しています。zen place pilatesはマット&マシンの両方に対応、lulutoは理学療法士監修で身体の状態に合わせた指導が受けられます。NATURAglamやAGNIYOGAのようなアットホームなスタジオも初心者に人気です。',
  },
  {
    question: 'マットピラティスとマシンピラティスの違いは？',
    answer: 'マットピラティスは自重を使ったエクササイズで、マシンピラティスは専用マシン（リフォーマーなど）を使ったトレーニングです。マシンは負荷を調整しやすく、初心者におすすめです。マットは場所を選ばず、自宅でも続けやすい点が特徴です。三軒茶屋ではzen place pilatesが両方に対応、CLUB PILATESがマシン専門です。',
  },
  {
    question: '三軒茶屋のピラティススタジオの料金相場は？',
    answer: 'グループは、NATURAglam が月4回5,280円、Rintosull が月4回9,800円、zen place のマットが月4回10,450円、ピラティスミラーが月6回12,100円、CLUB PILATES が月4回13,090円です。マンツーマンの月4回は、ELEMENT（30分）22,000円、STUDIO IVY 28,000円、Dr.ピラティス（45分）29,700円、luluto 38,400円です。体験は0円〜5,000円です（2026年12月27日 各公式で確認）。',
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
    answer: 'ピラティスは体幹（コア）を鍛えることに特化したエクササイズです。ヨガは柔軟性と精神的なリラックスを重視します。ピラティスは筋力強化、ヨガは心身のバランスを整えることが主な目的です。三軒茶屋にはNATURAglamやAGNIYOGAのようにヨガとピラティスの両方が受けられるスタジオもあります。',
  },
  {
    question: 'ピラティスで肩こりや腰痛は改善しますか？',
    answer: '改善が期待できます。特にluluto（ルルト）は理学療法士が監修しているため、腰痛や肩こりなどの身体の不調改善に強みがあります。ピラティスは姿勢改善に効果的で、正しい姿勢を身につけることで根本原因を解消できます。',
  },
  {
    question: 'ピラティスはどのくらいで効果が出ますか？',
    answer: 'ピラティスの効果を実感し始めるのは、2ヶ月を過ぎた頃が目安とされています。すぐに変化が表れなくても、最低2ヶ月は継続することをおすすめします。',
  },
  {
    question: 'パーソナルとグループ、どちらがおすすめですか？',
    answer: 'それぞれに利点があります。パーソナルは一人ひとりに合わせた指導で効果が出やすく、短期間で結果を出したい方にはluluto、ELEMENT、STUDIO IVYがおすすめです。グループはzen place pilates、CLUB PILATESで料金を抑えながら楽しく続けられます。まずは体験レッスンで両方を試すことをおすすめします。',
  },
]

export default function SangenjayaPage() {
  return (
    <>
      <FAQSchema faqs={faqs} />
      <Navigation />
      <BreadcrumbSchema items={[
        { name: 'ホーム', url: 'https://biyori-pilates.com/' },
        { name: '地域別', url: 'https://biyori-pilates.com/area/' },
        { name: '三軒茶屋', url: 'https://biyori-pilates.com/area/sangenjaya/' },
      ]} />

      <main className="pt-20 bg-white">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-warm-50 to-warm-100 py-12 md:py-16">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="text-warm-400 text-xs mb-2">更新日 @2026年12月27日</p>
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-warm-900 mb-4">
              ピラティス三軒茶屋おすすめ10選<br className="hidden md:block" />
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
              <span className="text-warm-600">三軒茶屋</span>
            </nav>
          </div>
        </section>

        <section className="py-8 bg-white" id="quick-table"><div className="max-w-5xl mx-auto px-6 lg:px-8"><h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-4 text-center">三軒茶屋のピラティス早見表（料金・体験・場所）</h2><div className="bg-warm-50 border-l-4 border-warm-700 p-4 mb-5 text-sm text-warm-800 leading-relaxed space-y-2"><p className="font-bold">料金の答え（2026年12月27日に各公式ページで確認）</p><p>三軒茶屋で月額が最も安いのは <strong>NATURAglam の月4回 5,280円（税込）</strong>で、ヨガとマットのグループです。マシンのグループは <strong>Rintosull 三軒茶屋店の月4回 9,800円</strong>が最安で、ピラティスミラーの月6回 12,100円、CLUB PILATES の月4回 13,090円が続きます。</p><p>体験が0円なのは、Rintosull・ピラティスミラー・CLUB PILATES・CALDO・Dr.ピラティスの5店です。マンツーマンの月4回は、ELEMENT（30分）22,000円、STUDIO IVY 28,000円、Dr.ピラティス（45分）29,700円、ルルト 38,400円です。</p></div>
          <div className="overflow-x-auto"><table className="w-full min-w-[760px] text-sm border-collapse"><thead><tr className="bg-warm-800 text-white"><th className="px-4 py-3 text-left whitespace-nowrap">スタジオ</th><th className="px-4 py-3 text-left whitespace-nowrap">体験</th><th className="px-4 py-3 text-left whitespace-nowrap">月額・回数の料金</th><th className="px-4 py-3 text-left whitespace-nowrap">形式</th><th className="px-4 py-3 text-left whitespace-nowrap">場所・営業時間</th></tr></thead><tbody>
            <tr className="border-b border-warm-200"><td className="px-4 py-3 font-medium">NATURAglam 三軒茶屋</td><td className="px-4 py-3">1,000円</td><td className="px-4 py-3">月4回 5,280円／月8回 8,580円（税込）</td><td className="px-4 py-3">ヨガ・マットのグループ・女性専用</td><td className="px-4 py-3">南口B 徒歩1分</td></tr>
            <tr className="border-b border-warm-200 bg-warm-50"><td className="px-4 py-3 font-medium">Rintosull 三軒茶屋店</td><td className="px-4 py-3">0円</td><td className="px-4 py-3">月4回 9,800円／2店舗通い放題 14,800円／全店通い放題 16,800円（税込）。別に運営管理費 月680円</td><td className="px-4 py-3">マシンのグループ・男女共用</td><td className="px-4 py-3">世田谷通り口 徒歩2分／月〜金 8:30〜22:45・土日祝 7:30〜20:15・水曜休</td></tr>
            <tr className="border-b border-warm-200"><td className="px-4 py-3 font-medium">CALDO 三軒茶屋店</td><td className="px-4 py-3">0円</td><td className="px-4 py-3">ホットヨガ 月4回 9,790円、マシンピラティス付き 17,710円／19,800円（税込）。別に営業管理費 月980円</td><td className="px-4 py-3">ホットヨガ＋マシン・女性専用</td><td className="px-4 py-3">北口A 徒歩1分／平日 10:00〜22:30・土日 8:30〜19:30</td></tr>
            <tr className="border-b border-warm-200 bg-warm-50"><td className="px-4 py-3 font-medium">zen place pilates 三軒茶屋</td><td className="px-4 py-3">マット 500円／マシン 1,000円（2027年1月のキャンペーン価格）</td><td className="px-4 py-3">マット 月4回 10,450円／通い放題 16,940円、マシン 月4回 15,400円（税込）</td><td className="px-4 py-3">マット・マシンのグループ、プライベート・男女可</td><td className="px-4 py-3">世田谷通り口 徒歩3分／平日 7:15〜21:10・土日祝 7:00〜18:30</td></tr>
            <tr className="border-b border-warm-200"><td className="px-4 py-3 font-medium">ピラティスミラー 三軒茶屋</td><td className="px-4 py-3">0円</td><td className="px-4 py-3">月6回 12,100円（追加 1回 1,100円）、プライベート 30分 4,400円／50分 6,600円</td><td className="px-4 py-3">マシンのグループ・女性専用</td><td className="px-4 py-3">南口B 徒歩2分／水曜休</td></tr>
            <tr className="border-b border-warm-200 bg-warm-50"><td className="px-4 py-3 font-medium">CLUB PILATES 三軒茶屋店</td><td className="px-4 py-3">0円（30分）</td><td className="px-4 py-3">月4回 13,090円／月8回 24,090円／通い放題 37,290円（公式に税表記なし）</td><td className="px-4 py-3">マシンのグループ・男女可</td><td className="px-4 py-3">徒歩3分／平日 7:00〜21:00（月木 8:00〜）・土 8:00〜17:00・日 7:00〜19:00</td></tr>
            <tr className="border-b border-warm-200"><td className="px-4 py-3 font-medium">ELEMENT 三軒茶屋本店</td><td className="px-4 py-3">3,300円</td><td className="px-4 py-3">月4回 22,000円／月8回 40,000円／通い放題 55,000円</td><td className="px-4 py-3">30分のマンツーマン</td><td className="px-4 py-3">徒歩8分／10:00〜22:00</td></tr>
            <tr className="border-b border-warm-200 bg-warm-50"><td className="px-4 py-3 font-medium">STUDIO IVY 三軒茶屋</td><td className="px-4 py-3">4,500円</td><td className="px-4 py-3">月2回 15,000円／月4回 28,000円／月8回 52,000円／月12回 75,000円。1回券 8,800円</td><td className="px-4 py-3">完全個室のマンツーマン</td><td className="px-4 py-3">徒歩2分／8:00〜21:00</td></tr>
            <tr className="border-b border-warm-200"><td className="px-4 py-3 font-medium">Dr.ピラティス 三軒茶屋店</td><td className="px-4 py-3">0円</td><td className="px-4 py-3">45分 月4回 29,700円／月8回 57,600円、60分 月4回 39,600円／月8回 76,800円</td><td className="px-4 py-3">マンツーマン</td><td className="px-4 py-3">徒歩5分／9:00〜22:00</td></tr>
            <tr className="border-b border-warm-200 bg-warm-50"><td className="px-4 py-3 font-medium">ルルト 三軒茶屋</td><td className="px-4 py-3">5,000円（期間限定・45分）</td><td className="px-4 py-3">月3回 29,700円／月4回 38,400円／月6回 55,800円／月8回 72,000円</td><td className="px-4 py-3">理学療法士監修のマンツーマン</td><td className="px-4 py-3">三軒茶屋駅 徒歩10分・西太子堂駅 徒歩8分／9:00〜21:00</td></tr>
          </tbody></table></div>
          <p className="text-xs text-warm-500 mt-3 leading-relaxed">入会金や初期費用は別にかかる店があります。出典：<a href="https://www.naturaglam.com/sangenjaya/" target="_blank" rel="noopener noreferrer" className="underline">NATURAglam 三軒茶屋</a>／<a href="https://rintosull.jp/shop/tokyo/sangenjaya/" target="_blank" rel="noopener noreferrer" className="underline">Rintosull 三軒茶屋店</a>／<a href="https://www.hotyoga-caldo.com/sangenjaya/" target="_blank" rel="noopener noreferrer" className="underline">CALDO 三軒茶屋店</a>／<a href="https://www.zenplace.co.jp/studios/pilates-sancha" target="_blank" rel="noopener noreferrer" className="underline">zen place 三軒茶屋</a>／<a href="https://www.zenplace.co.jp/price" target="_blank" rel="noopener noreferrer" className="underline">zen place 料金</a>／<a href="https://www.konami.com/sportsclub/pilatesmirror/sangenjaya/" target="_blank" rel="noopener noreferrer" className="underline">ピラティスミラー 三軒茶屋</a>／<a href="https://clubpilates.co.jp/studio/sangenjaya/" target="_blank" rel="noopener noreferrer" className="underline">CLUB PILATES 三軒茶屋店</a>／<a href="https://element-gym.com/sangenjaya-lp-2027-01/" target="_blank" rel="noopener noreferrer" className="underline">ELEMENT 三軒茶屋</a>／<a href="https://www.pilates-ivy.jp/studio/sangenjaya" target="_blank" rel="noopener noreferrer" className="underline">STUDIO IVY 三軒茶屋</a>／<a href="https://drpilates.drtraining.jp/location/sangenjaya/" target="_blank" rel="noopener noreferrer" className="underline">Dr.ピラティス 三軒茶屋店</a>／<a href="https://luluto.kabushikigaisya-rigakubody.co.jp/tenpo/pilates_sangenjaya/" target="_blank" rel="noopener noreferrer" className="underline">ルルト 三軒茶屋</a></p>
        </div></section>
        <TableOfContents areaName="三軒茶屋" studioNames={[...studios].sort((a,b)=>(((b as any).officialUrl||'').includes('felmat')?1:0)-(((a as any).officialUrl||'').includes('felmat')?1:0)).map((s) => s.name)} />

        {/* Introduction */}
        <section className="py-12 bg-white">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="text-warm-600 leading-relaxed mb-8">
              本ページでは、東急田園都市線・世田谷線「三軒茶屋駅」周辺でおすすめのピラティススタジオ10選をまとめました。三軒茶屋は渋谷まで田園都市線で2駅というアクセスの良さに加え、おしゃれなカフェや雑貨店が多い世田谷区の人気エリアです。駅近のスタジオから近隣エリアの大手スタジオまで幅広くご紹介します。
            </p>
            <div className="bg-warm-50 border-l-4 border-warm-400 p-6 mb-8">
              <h2 className="text-lg font-bold text-warm-900 mb-4">このような方におすすめです</h2>
              <ul className="space-y-2 text-warm-700">
                <li className="flex items-start">
                  <span className="text-warm-400 mr-2">✓</span>
                  <span>三軒茶屋でピラティススタジオを探している</span>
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
                  <span>女性専用スタジオを探している</span>
                </li>
              </ul>
            </div>
            <p className="text-warm-600 leading-relaxed">
              以下では、各スタジオの料金・体験レッスン・特徴をご紹介します。
            </p>
          </div>
        </section>

        <PriceComparisonTable studios={studios} areaName="三軒茶屋" />
        <AreaMarketComparison studios={studios} areaName="三軒茶屋" />

        {/* Studios List */}
        <section className="py-16 bg-warm-50" id="studios">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">
              三軒茶屋のおすすめピラティススタジオ10選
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
              三軒茶屋のピラティス料金相場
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
                    <td className="px-4 py-3">5,280円〜15,400円</td>
                  </tr>
                  <tr className="border-b border-warm-200 bg-warm-50">
                    <td className="px-4 py-3 font-medium">パーソナルレッスン</td>
                    <td className="px-4 py-3">月4回 22,000円（30分）〜39,600円（60分）</td>
                  </tr>
                  <tr className="border-b border-warm-200">
                    <td className="px-4 py-3 font-medium">体験レッスン</td>
                    <td className="px-4 py-3">無料〜5,000円（zen place のプライベート体験は通常9,900円・2027年1月のキャンペーン価格5,000円・2026年12月27日 各公式で確認、zen place は12月29日）</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="text-warm-600 mt-4 text-sm leading-relaxed">
              三軒茶屋は住宅地としての人気が高く、地元在住の方が徒歩や自転車で通えるスタジオが充実しています。繁華街ほど料金は高くなく、かつ都心へのアクセスも良いバランスの取れたエリアです。平日昼間のクラスは比較的空いている傾向があります。近隣の下北沢エリアと比較検討する方も多いので、両エリアの体験レッスンを受けてみるのも賢い選び方です。
            </p>
          </div>
        </section>

        {/* Cautions Section */}
        <section className="py-16 bg-warm-50" id="cautions">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">
              三軒茶屋でスタジオを選ぶ際の注意点
            </h2>
            <div className="space-y-6">
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">東急田園都市線・世田谷線「三軒茶屋駅」からのアクセスを事前確認</h3>
                <p className="text-warm-600 leading-relaxed">
                  三軒茶屋エリアのスタジオは三軒茶屋駅周辺に集中していますが、出口や改札によって徒歩時間が変わります。初回訪問時は余裕を持って10分前に到着できるよう、事前にルートをご確認ください。三軒茶屋駅は複数路線が乗り入れるため、利用路線によって最適な出口が異なります。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">住宅地ならではの予約の特徴を把握</h3>
                <p className="text-warm-600 leading-relaxed">
                  三軒茶屋は住宅地のため、主婦・ママ層が多い平日午前中と、仕事帰りの平日夜が予約のピークタイムです。土日は意外と空いているスタジオも多いので、比較的空いている時間帯を把握しておくと通いやすくなります。子連れ可のクラスがあるスタジオもあるので、お子さまがいる方はご確認ください。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">料金プランの種類と契約条件をしっかり比較</h3>
                <p className="text-warm-600 leading-relaxed">
                  三軒茶屋エリアのスタジオは月額制・回数券制・チケット制など料金プランが多様です。入会キャンペーンを利用する場合は最低契約期間（通常3〜6ヶ月）が設定されることが多いので、自分のライフスタイルに合った期間かどうかをご確認ください。レッスン前日〜当日のキャンセル規定もスタジオごとに異なるため、事前にご確認ください。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">近隣エリアのスタジオもあわせて比較する</h3>
                <p className="text-warm-600 leading-relaxed">
                  三軒茶屋エリアだけでなく、近隣の<Link href="/area/shimokitazawa/" className="text-warm-700 underline hover:text-warm-900">下北沢</Link>、<Link href="/area/shibuya/" className="text-warm-700 underline hover:text-warm-900">渋谷</Link>、<Link href="/area/futakotamagawa/" className="text-warm-700 underline hover:text-warm-900">二子玉川</Link>エリアにもピラティススタジオがあります。通勤経路や生活圏に合わせて複数エリアのスタジオを比較すると、より自分に合ったスタジオが見つかる可能性が高まります。エリアをまたいで通い放題が使えるチェーン店もご検討ください。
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
                  <strong>三軒茶屋エリアの豆知識：</strong>三軒茶屋は地元の方が徒歩や自転車で通うケースが多いエリアです。自転車の方はスタジオ近くの駐輪スペースの有無をご確認ください。近場なら荷物も最小限で済むので、気軽に続けやすいのが三軒茶屋の良さです。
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
                  月額1万円前後で通えるスタジオです。グループレッスンで気軽に始められます。
                </p>
                <ul className="space-y-2 text-sm">
                  <li className="text-warm-700">• NATURAglam（月4回 5,280円）</li>
                  <li className="text-warm-700">• Rintosull（月4回 9,800円）</li>
                  <li className="text-warm-700">• zen place pilates（マット月4回 10,450円）</li>
                  <li className="text-warm-700">• ピラティスミラー（月6回 12,100円）</li>
                  <li className="text-warm-700">• CLUB PILATES（月4回 13,090円）</li>
                </ul>
              </div>
              <div className="border border-warm-200 rounded-lg p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-warm-900 mb-4">パーソナル重視</h3>
                <p className="text-warm-600 text-sm mb-4">
                  マンツーマン指導で効率よく取り組めます。姿勢改善や身体の不調にしっかり向き合いたい方におすすめです。
                </p>
                <ul className="space-y-2 text-sm">
                  <li className="text-warm-700">• luluto（理学療法士監修・完全マンツーマン）</li>
                  <li className="text-warm-700">• ELEMENT（マンツーマン30分・月4回 22,000円）</li>
                  <li className="text-warm-700">• STUDIO IVY（完全個室・月2回 15,000円〜）</li>
                  <li className="text-warm-700">• ピラティスミラー（プライベート30分 4,400円〜）</li>
                </ul>
              </div>
              <div className="border border-warm-200 rounded-lg p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-warm-900 mb-4">女性専用スタジオ</h3>
                <p className="text-warm-600 text-sm mb-4">
                  女性だけの空間で安心してトレーニングしたい方におすすめです。
                </p>
                <ul className="space-y-2 text-sm">
                  <li className="text-warm-700">• ピラティスミラー（プライベート30分 4,400円〜）</li>
                  <li className="text-warm-700">• NATURAglam（ヨガ&ピラティス）</li>
                  <li className="text-warm-700">• AGNIYOGA（ヨガ&ピラティス）</li>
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
                <h3 className="text-lg font-bold text-warm-900 mb-2">予算 〜14,000円/月</h3>
                <p className="text-3xl font-bold text-warm-800 mb-4">グループ</p>
                <p className="text-sm text-warm-600 mb-4">
                  グループレッスンが中心です。費用を抑えて始めたい方におすすめです。
                </p>
                <ul className="text-sm text-warm-700 space-y-1">
                  <li>• NATURAglam（月4回 5,280円）</li>
                  <li>• Rintosull（月4回 9,800円）</li>
                  <li>• zen place pilates（マット月4回 10,450円）</li>
                  <li>• CLUB PILATES（月4回 13,090円）</li>
                </ul>
              </div>
              <div className="border-2 border-warm-500 rounded-lg p-6 text-center bg-warm-50">
                <div className="inline-block bg-warm-800 text-white text-xs px-3 py-1 rounded-full mb-2">人気</div>
                <h3 className="text-lg font-bold text-warm-900 mb-2">予算 15,000〜22,000円/月</h3>
                <p className="text-3xl font-bold text-warm-800 mb-4">パーソナル</p>
                <p className="text-sm text-warm-600 mb-4">
                  マンツーマン指導で効率的に通えます。個室やプライベートレッスンが人気です。
                </p>
                <ul className="text-sm text-warm-700 space-y-1">
                  <li>• STUDIO IVY（月2回 15,000円〜）</li>
                  <li>• ELEMENT（月4回 22,000円）</li>
                  <li>• ピラティスミラー（30分 4,400円〜）</li>
                </ul>
              </div>
              <div className="border-2 border-warm-300 rounded-lg p-6 text-center">
                <h3 className="text-lg font-bold text-warm-900 mb-2">予算 30,000円〜/月</h3>
                <p className="text-3xl font-bold text-warm-800 mb-4">プレミアム</p>
                <p className="text-sm text-warm-600 mb-4">
                  専門家監修の完全マンツーマンです。短期集中で成果を目指したい方向けです。
                </p>
                <ul className="text-sm text-warm-700 space-y-1">
                  <li>• luluto（月3回 29,700円〜）</li>
                  <li>• luluto（月4回 38,400円）</li>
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
                  まずは自分がピラティスで何を達成したいのかを明確にすることをおすすめします。ダイエット、姿勢改善、体幹強化、リラックスなど、目的によって最適なスタジオやプログラムは変わります。身体の不調改善が目的ならlulutoの理学療法士監修プログラム、効率的なボディメイクならELEMENTの30分パーソナルやSTUDIO IVYの完全個室パーソナルがおすすめです。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <div className="flex items-center mb-4">
                  <span className="bg-warm-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">2</span>
                  <h3 className="text-xl font-bold text-warm-900">予算を決める</h3>
                </div>
                <p className="text-warm-600 leading-relaxed">
                  三軒茶屋エリアの料金相場は、グループレッスン月4回で5,280円〜15,400円、パーソナルは月2回15,000円〜月4回38,400円です。無理なく継続できる予算を決めることをおすすめします。料金重視なら、マットはNATURAglamの月4回5,280円、マシンはRintosullの月4回9,800円が候補です。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <div className="flex items-center mb-4">
                  <span className="bg-warm-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">3</span>
                  <h3 className="text-xl font-bold text-warm-900">体験レッスンに行く</h3>
                </div>
                <p className="text-warm-600 leading-relaxed">
                  気になるスタジオを2-3つピックアップしたら、必ず体験レッスンに行くことをおすすめします。スタジオの雰囲気、インストラクターとの相性、設備の充実度などは実際に行ってみないとわかりません。三軒茶屋エリアの掲載スタジオの体験レッスンは無料〜5,000円（2026年12月27日 各公式で確認）なので、体験レッスンをご利用ください。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <div className="flex items-center mb-4">
                  <span className="bg-warm-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">4</span>
                  <h3 className="text-xl font-bold text-warm-900">通いやすさを確認する</h3>
                </div>
                <p className="text-warm-600 leading-relaxed">
                  通いにくい場所にあるスタジオは、継続が難しくなります。三軒茶屋は東急田園都市線と世田谷線が利用でき、渋谷まで田園都市線で2駅という好アクセスです。おしゃれなカフェや雑貨店が並ぶ世田谷区の人気エリアなので、レッスン後のリフレッシュも楽しめます。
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
              本ページでは、三軒茶屋のおすすめピラティススタジオ10選をご紹介しました。
            </p>
            <p className="text-warm-600 leading-relaxed mb-6">
              三軒茶屋は渋谷まで田園都市線で2駅という好立地ながら、おしゃれなカフェや雑貨店が並ぶ世田谷区の住みやすいエリアです。月4回5,280円からのグループレッスンから、理学療法士監修のパーソナル、女性専用スタジオまで、多彩な選択肢が揃っています。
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
              初回の体験レッスンは無料〜5,000円です（2026年12月27日 各公式で確認）。<br />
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
      <ConsultantSection areaKey="sangenjaya" areaName="三軒茶屋" />

      <RelatedAreas currentSlug="sangenjaya" />
      <SiteFooter />
      <Script src="https://unpkg.com/lucide@latest" strategy="lazyOnload" />
    </>
  )
}

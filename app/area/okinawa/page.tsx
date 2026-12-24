import Link from 'next/link'
import { Navigation } from '@/components/Navigation'
import { SiteFooter } from '@/components/SiteFooter'
import { StudioCard } from '@/components/StudioCard'
import { AreaQuickAnswer } from '@/components/AreaQuickAnswer'
import { RelatedAreas } from '@/components/RelatedAreas'
import { TableOfContents } from '@/components/TableOfContents'
import Script from 'next/script'
import { PriceComparisonTable } from '@/components/PriceComparisonTable'
import { FAQSchema } from '@/components/FAQSchema'
import { BreadcrumbSchema } from '@/components/BreadcrumbSchema'
import ConsultantSection from '@/components/ConsultantSection'



export const metadata = {
  alternates: { canonical: 'https://biyori-pilates.com/area/okinawa/' },
  title: 'ピラティス沖縄おすすめ12選人気スタジオの料金プランの比較',
  description: '沖縄エリアのおすすめピラティススタジオ12選を比較しています。豊見城市豊崎（イーアス沖縄豊崎）・那覇・北谷のマシンピラティスを、体験料・月額・営業時間の早見表で掲載しています（2026年12月24日確認）。',
  keywords: 'ピラティス,沖縄,スタジオ,おすすめ,マシンピラティス,体験レッスン,料金,比較',
}

const studios = [
  {
    name: 'CLUB PILATES 那覇',
    officialUrl: 'https://af.moshimo.com/af/c/click?a_id=5805739&p_id=4728&pc_id=12432&pl_id=87046',
    image: '/images/studios/club-pilates.webp',
    price: '月4回 11,990円／月8回 15,290円／通い放題 18,590円（公式店舗ページ・税表記なし）',
    trial: '体験レッスン 無料',
    features: ['世界1000店舗以上', 'グループ&プライベート', '県庁前駅徒歩9分', '初心者〜上級者'],
    description: 'アメリカ発・世界最大級のピラティススタジオチェーンです。8種類のクラス×4段階の難易度で初心者から上級者まで対応しています。最大12名のグループレッスンとプライベートレッスンを選べます。全スタッフが公式資格保有で質の高い指導が魅力です。',
    access: 'ゆいレール県庁前駅から徒歩9分',
    address: '沖縄県那覇市松尾1丁目20-15',
    popularPlan: {
      name: 'EFT4（月4回）',
      description: 'グループレッスン月4回プランです。初心者から始められる人気プランです。',
      price: '月4回 11,990円（税表記なし）',
    },
    options: ['月8回 15,290円', '通い放題 18,590円', '入会金 5,500円（税表記なし・現在はキャンペーンで0円）', '事務手数料 2,200円（税込）', '30分の体験レッスン 無料', '料金は公式の店舗ページ（2026年12月24日確認）'],
    userProfile: {
      ageRange: '20代〜50代が中心',
      purpose: ['ボディメイク', '姿勢改善', '体幹強化', 'リハビリ'],
    },
    basicInfo: {
      hours: '月 7:30〜20:50 / 火〜木 6:30〜20:50 / 金 7:30〜20:50 / 土 6:30〜20:20 / 日 7:30〜17:20（公式 2026年12月24日確認）',
      closed: '公式に記載なし',
      facilities: ['ロッカー', 'パウダールーム', '最新マシン完備'],
    },
  },
  {
    name: 'Rintosull（リントスル）那覇新都心店',
    officialUrl: 'https://af.moshimo.com/af/c/click?a_id=5718892&p_id=5919&pc_id=16494&pl_id=75683',
    image: '/images/studios/rintosull.webp',
    price: '月4回 8,800円〜',
    trial: '体験レッスン 無料',
    features: ['女性専用', 'マシンピラティス', 'おもろまち駅徒歩3分', 'LAVA系列'],
    description: 'ホットヨガLAVA系列のマシンピラティス専門スタジオです。リフォーマーを使ったグループレッスンをスクリーンガイド付きで提供しています。女性専用のため安心して通えます。LAVA会員はヨガスタジオも利用可能です。沖縄県内ではイオンタウン豊見城店（2026年10月開店）なども展開しています。',
    access: 'ゆいレールおもろまち駅から徒歩3分',
    address: '沖縄県那覇市おもろまち4-2-8 2F',
    popularPlan: {
      name: 'マシンピラティス月4回',
      description: 'リフォーマーを使ったグループレッスンです。インストラクターのサポート付きです。',
      price: '月4回 8,800円（税込）',
    },
    options: [
      'ライト・フルタイム（那覇新都心店＋1店舗で通い放題）月額 13,800円',
      'プレミアム フリー・フルタイム（Rintosull・LAVA等の系列全店で通い放題）月額 16,800円',
      '運営管理費 月680円',
      '料金はいずれも税込（公式店舗ページ・2026年12月24日確認）',
      '水素水サーバー利用可',
    ],
    userProfile: {
      ageRange: '20代〜40代が中心',
      genderRatio: '女性100%（女性専用）',
      purpose: ['ボディメイク', 'ダイエット', '姿勢改善', 'ヨガも楽しみたい'],
    },
    basicInfo: {
      hours: '公式の店舗ページに記載なし',
      closed: '毎週日曜・第4木曜（12月28日〜30日は臨時休業・公式 2026年12月24日確認）',
      facilities: ['ロッカー', 'パウダールーム', '水素水サーバー', '女性専用', '無料駐車場'],
    },
  },
  {
    name: 'luluto（ルルト）那覇小禄店', officialUrl: 'https://t.felmat.net/fmcl?ak=L12015F.1.E165311J.U1357808',
    image: '/images/studios/luluto.webp',
    price: '月3回 29,700円〜',
    trial: '体験レッスン 1,000円（期間限定・45分）',
    features: ['理学療法士監修', '完全プライベート', '小禄駅徒歩4分', 'マシン専門'],
    description: '理学療法士が監修する本格的なパーソナルマシンピラティススタジオです。完全プライベートレッスンで一人ひとりの身体に合わせたオーダーメイドプログラムを提供しています。医療知識に基づいた安全で効果的な指導が特徴です。ケガのリハビリにも対応しています。',
    access: 'ゆいレール小禄駅から徒歩4分',
    address: '沖縄県那覇市田原1-4-5 サニーハウス101号室',
    popularPlan: {
      name: 'パーソナル月4回',
      description: '理学療法士監修の完全プライベートレッスンです。効果を最大限に引き出すプランです。',
      price: '月4回 38,400円（税表記は公式になし）',
    },
    options: [
      '月3回プラン（29,700円）',
      '月6回プラン（55,800円）',
      '月8回プラン（72,000円）',
      '入会金 22,000円（当日入会で無料）',
      'ダイエットサポート（別途）',
    ],
    userProfile: {
      ageRange: '30代〜50代が中心',
      purpose: ['リハビリ', '姿勢改善', 'ダイエット', '身体の不調改善'],
    },
    basicInfo: {
      hours: '9:00〜21:00',
      closed: '不定休',
      facilities: ['完全個室', 'ロッカー', 'リフォーマー', 'キャデラック'],
    },
  },
  {
    name: 'ピラティスisM（イズム）那覇',
    image: '/images/studios/pilates-ism-naha.webp',
    price: '月2回 18,000円〜',
    trial: '体験レッスン 1,000円',
    features: ['韓国式メソッド', '完全個室', '県庁前駅徒歩6分'],
    description: '韓国式リフォーマーピラティスの完全プライベートスタジオです。防音個室でマンツーマンレッスンです。月4回プラン以上の会員は週3回のオンラインレッスンを無料で受けられると公式に案内されています。手ぶらで通えるのも魅力です。',
    access: 'ゆいレール県庁前駅から徒歩6分・美栄橋駅から徒歩7分（公式 2026年11月10日確認）',
    address: '沖縄県那覇市久茂地2丁目11-8 ウィル久茂地3F',
    popularPlan: {
      name: '月4回プラン',
      description: '韓国式リフォーマーの完全プライベートレッスンです。オンラインクラス無料付帯です。',
      price: '月4回 30,000円（税込）',
    },
    options: [
      '月2回プラン（18,000円）',
      '月8回プラン（57,000円）',
      '1回都度払い（15,000円）',
      'オンラインレッスン 週3回まで無料（月4回プラン以上）',
      '体験 1,000円は沖縄県民限定（通常5,000円）',
    ],
    userProfile: {
      ageRange: '20代〜40代が中心',
      purpose: ['ボディメイク', 'ダイエット', '姿勢改善', '体幹強化'],
    },
    basicInfo: {
      hours: '公式に記載なし',
      closed: '公式に記載なし',
      facilities: ['完全防音個室', 'ロッカー', 'ウェアレンタル', 'リフォーマー'],
    },
  },
  {
    name: 'ヒーレストピラティス',
    image: '/images/studios/healest-pilates-naha.webp',
    price: '月2回 20,000円〜（月額ポイント制）',
    trial: '体験レッスン 2,000円（通常5,000円・毎月先着5名）',
    features: ['理学療法士在籍', '完全個室', '儀保駅徒歩7分', 'ダイエットサポート'],
    description: '那覇市首里にある完全個室のパーソナルマシンピラティススタジオです。理学療法士の資格を持つ身体のプロが在籍しています。姿勢改善・肩こり腰痛改善・ダイエット・ボディメイクまで幅広く対応しています。料金は月額ポイント制で、公式では「1回あたり最安で5,000円〜」と案内されています。',
    access: 'ゆいレール儀保駅から徒歩7分',
    address: '沖縄県那覇市首里久場川町1-20 マンション春101',
    popularPlan: {
      name: 'ピラティスコース ゴールド（月3回）',
      description: '理学療法士による完全プライベートレッスンです。月額料金分のポイントが付与され、1回ごとにポイントを支払う方式です。',
      price: '月30,000円（1回 9,400p・税表記は公式になし）',
    },
    options: [
      'シルバー 月2回 20,000円（1回 9,600p）／プラチナ 月4回 40,000円（1回 9,200p）',
      '入会金・事務手数料 0円',
      'ダイエットプログラム（別途）',
      '自宅トレーニング指導付き',
      '体験レッスン 2,000円',
    ],
    userProfile: {
      ageRange: '30代〜60代が中心',
      purpose: ['腰痛改善', '肩こり改善', '姿勢改善', 'ダイエット'],
    },
    basicInfo: {
      hours: '平日 10:00〜21:00 / 土 10:00〜19:00',
      closed: '日曜・祝日（公式 2026年11月10日確認）',
      facilities: ['完全個室', 'ロッカー', 'リフォーマー', 'キャデラック'],
    },
  },
  {
    name: 'ピラティスアクス 那覇新都心店',
    image: '/images/studios/pilates-axe.webp',
    price: '月4回 10,780円〜',
    trial: 'グループ体験 1,000円（12月29日までのキャンペーン・通常2,750円）／パーソナル体験 4,400円（税込・公式 2026年12月24日確認）',
    features: ['グループ&パーソナル', 'マシン完備', 'おもろまち駅徒歩8分', 'トップインストラクター'],
    description: 'グループレッスンとパーソナルレッスンの両方に対応するマシンピラティススタジオです。おもろまち駅から徒歩8分です。グループレッスンは女性限定、パーソナルレッスンは男女とも対象です。月額制のほか、1回ごとのビジター料金（グループ 4,180円・パーソナル 10,450円）もあります（公式店舗ページ・税込・2026年12月24日確認）。',
    access: 'ゆいレールおもろまち駅から徒歩8分',
    address: '沖縄県那覇市おもろまち4丁目9-3-1 CREビル4F',
    popularPlan: {
      name: 'グループ月4回メンバー',
      description: 'マシンピラティスのグループレッスンです。費用対効果の良い人気プランです。',
      price: '月4回 10,780円（税込）',
    },
    options: [
      'グループ月8回（18,400円）',
      'パーソナル月2回（16,500円）・月4回（30,800円）・月8回（52,800円）',
      'ビジター 1回 グループ 4,180円／パーソナル 10,450円',
      '入会金 11,000円・事務手数料 3,300円（12月29日までのキャンペーンでは入会金0円、体験当日の入会で事務手数料0円）',
    ],
    userProfile: {
      ageRange: '20代〜40代が中心',
      purpose: ['ボディメイク', '姿勢改善', '体幹強化', '運動不足解消'],
    },
    basicInfo: {
      hours: '平日 10:00〜20:00 / 土日祝 10:00〜16:00',
      closed: '月曜日',
      facilities: ['シャワー', 'ロッカー', '更衣室', '駐輪場'],
    },
  },
  {
    name: 'ピラティス＆ストレッチ トリム',
    image: '/images/studios/trim-okinawa.webp',
    price: '1回 8,800円〜',
    trial: '体験レッスン 3,300円',
    features: ['ストレッチ併用', 'パーソナル', '市立病院前駅徒歩12分', 'リラクゼーション'],
    description: 'ピラティスとストレッチを組み合わせたパーソナルスタジオです。リフォーマーを使ったマシンピラティスに加え、整体的なストレッチやリラクゼーションも提供しています。身体の不調を総合的にケアしたい方におすすめです。',
    access: 'ゆいレール市立病院前駅から徒歩12分',
    address: '沖縄県那覇市松島1-11-12 202',
    popularPlan: {
      name: 'パーソナル4回パッケージ',
      description: 'リフォーマー＋ストレッチの複合レッスンです。身体の不調を総合ケアです。',
      price: '4回 35,200円（税込）※1回あたり8,800円',
    },
    options: [
      '都度払い（ピラティス60分 11,000円・税込）',
      'ストレッチ＆リラクゼーション（別途）',
      '回数券割引あり',
      '体験レッスン 3,300円',
    ],
    userProfile: {
      ageRange: '30代〜50代が中心',
      purpose: ['身体の不調改善', 'リラクゼーション', '姿勢改善', '柔軟性向上'],
    },
    basicInfo: {
      hours: '10:00〜21:00',
      closed: '不定休',
      facilities: ['ロッカー', '更衣室', 'リフォーマー'],
    },
  },
  {
    name: 'Pilates KASANE イーアス沖縄豊崎店',
    officialUrl: 'https://t.afi-b.com/visit.php?a=T15562j-7505717Y&p=E9887623',
    image: '/images/studios/pilates-kasane.webp',
    price: '月4回 15,400円〜',
    trial: '体験レッスン 0円（Basic プログラム・公式 2026年11月9日確認）',
    features: ['セミパーソナル', 'ショッピングモール内', '手ぶらで参加可能', '男女共用'],
    description: 'イーアス沖縄豊崎3Fにあるセミパーソナル制マシンピラティススタジオです。最大12名のグループレッスンながら、一人ひとりに合わせた指導を受けられるのが特徴です。ショッピングモール内で買い物ついでに通えます。年中無休・8:00〜21:00で、ウェアのレンタルは無料です。',
    access: '豊崎美らSUNビーチ前バス停 徒歩3分／イーアス沖縄豊崎バス停 徒歩4分／那覇空港から車で約20分・路線バスで約30分（那覇バス95番ほか）',
    address: '沖縄県豊見城市豊崎3-35 iias沖縄豊崎3F',
    popularPlan: {
      name: 'グループ月4回',
      description: 'セミパーソナル制のグループレッスンです。手ぶらで通えます。',
      price: '月4回 15,400円（税込）',
    },
    options: [
      'パーソナル月4回（39,600円）',
      '月6回 19,800円／月8回 24,200円（税込）',
      'ウェア（トップス・レギンス・ソックス）のレンタル 0円',
      '入会金 15,400円→0円（公式の料金ページ）',
      '月の回数は翌月に持ち越せません（追加チケット 3,850円は翌月末まで有効）',
      '料金は公式の料金ページ（2026年11月9日確認）',
    ],
    userProfile: {
      ageRange: '20代〜40代が中心',
      purpose: ['ボディメイク', 'ダイエット', '姿勢改善', '買い物ついでに'],
    },
    basicInfo: {
      hours: '8:00〜21:00',
      closed: '年中無休',
      facilities: ['ロッカー', 'パウダールーム', 'レンタルウェア', '駐車場（イーアス沖縄豊崎）'],
    },
  },
  {
    name: 'ピラティスアクス 北谷店',
    image: '/images/studios/pilates-axe.webp',
    price: '月4回 10,780円〜',
    trial: 'グループ体験 1,000円（12月29日までのキャンペーン・通常2,750円）／パーソナル体験 4,400円（税込・公式 2026年12月24日確認）',
    features: ['グループ&パーソナル', '北谷エリア', '24時間ジム併設', 'マシン完備'],
    description: '北谷エリアのマシンピラティススタジオです。グループレッスンとパーソナルレッスンの両方に対応しています。24時間利用可能なジムも併設されており、ピラティスと合わせてトレーニングを楽しめます。北谷バス停から徒歩2分の好アクセスです。',
    access: '北谷バス停から徒歩2分',
    address: '沖縄県中頭郡北谷町北谷1-3-1 當山ビル3階',
    popularPlan: {
      name: 'グループ月4回メンバー',
      description: '女性限定のマシンピラティスのグループレッスンです。24時間ジム使い放題付きは通常16,280円で、12月29日までのキャンペーンでは10,780円です（公式の店舗ページ）。',
      price: '月4回 10,780円（税込）',
    },
    options: [
      'グループ月8回＋24時間ジム 23,980円（12月29日までのキャンペーンで18,400円・税込・公式 2026年12月24日確認）',
      'パーソナル月2回 16,500円・月2回＋24時間ジム 22,000円・月4回＋24時間ジム 33,000円（12月29日までのキャンペーンで月2回＋ジム 16,500円、月4回＋ジム 30,800円・税込）',
      '入会金 11,000円・事務手数料 3,300円（12月29日までのキャンペーンでは入会金0円、体験当日の入会で事務手数料0円）',
      '会員は北谷店の24時間ジムも利用可（公式の店舗ページ）',
      'バーチャルレッスンは現在停止中・体験予約は公式LINEから（公式 2026年12月24日確認）',
    ],
    userProfile: {
      ageRange: '20代〜40代が中心',
      purpose: ['ボディメイク', '体幹強化', 'ジムも利用したい', '運動習慣'],
    },
    basicInfo: {
      hours: '受付 平日 10:00〜20:00 / 土日祝 10:00〜16:00',
      closed: '毎週月曜（ほかお盆・年末年始）',
      facilities: ['ロッカー', '更衣室', '24時間ジム', 'マシン完備'],
    },
  },
  {
    name: 'ピラティススタジオgg',
    image: '/images/studios/pilates-gg-okinawa.webp',
    price: '月2回 15,450円〜（税込）',
    trial: '体験レッスン 5,150円（45分）',
    features: ['完全プライベート', '北谷エリア', '女性インストラクター', '3ヶ月コース'],
    description: '北谷町の隠れ家的プライベートピラティススタジオです。経験豊富な女性インストラクターがマンツーマンで指導しています。3ヶ月集中コースで身体の変化を実感できるプログラムが人気です。リフォーマーを使った本格的なマシンピラティスを体験できます。',
    access: '北谷町吉原エリア（車でのアクセス推奨）',
    address: '沖縄県中頭郡北谷町吉原955',
    popularPlan: {
      name: '3ヶ月集中コース',
      description: '12回の集中レッスンで身体の変化を実感できます。パーソナル指導です。',
      price: '12回 74,160円／3ヶ月（税込）※1回あたり6,180円',
    },
    options: [
      '月2回コース（15,450円・税込）',
      '月4回コース（28,840円・税込）',
      '単発レッスン（1回 8,240円/45分）',
      '体験レッスン（5,150円/45分）',
      'オーダーメイドプログラム',
    ],
    userProfile: {
      ageRange: '30代〜50代が中心',
      purpose: ['短期集中ボディメイク', '姿勢改善', 'ダイエット', 'パーソナル指導'],
    },
    basicInfo: {
      hours: '10:00〜20:00',
      closed: '不定休',
      facilities: ['完全個室', 'ロッカー', 'リフォーマー'],
    },
  },
  {
    name: 'Mohi Pilates 沖縄スタジオ',
    image: '/images/studios/mohi-pilates-okinawa.webp',
    price: '1回 6,000円〜',
    trial: '体験レッスン 4,000円〜',
    features: ['多彩なマシン', 'オーダーメイド', '嘉手納エリア', 'インストラクター養成'],
    description: '全国展開のピラティス専門スタジオの沖縄店です。リフォーマー、キャデラック、チェアなど多彩なマシンを完備し、一人ひとりの身体に合わせたオーダーメイドレッスンを提供しています。インストラクター養成コースも開講しています。',
    access: '嘉手納バス停から徒歩1分',
    address: '沖縄県中頭郡嘉手納町嘉手納270-19 平安名ビル2F',
    popularPlan: {
      name: 'パーソナルレッスン',
      description: '多彩なマシンを使った完全オーダーメイドのプライベートレッスンです。',
      price: '1回 6,000円〜（税込）',
    },
    options: [
      '回数券割引あり',
      'インストラクター養成コース（別途）',
      '各種マシン完備',
      '体験レッスン 4,000円〜',
    ],
    userProfile: {
      ageRange: '20代〜50代が中心',
      purpose: ['本格的なピラティス', 'インストラクター志望', '姿勢改善', 'リハビリ'],
    },
    basicInfo: {
      hours: '8:00〜21:00（公式 2026年12月24日確認）',
      closed: '年末年始',
      facilities: ['ロッカー', 'リフォーマー', 'キャデラック', 'チェア', 'バレル'],
    },
  },
  {
    name: 'Studio KRN',
    image: '/images/studios/studio-krn-okinawa.webp',
    price: '1回 7,500円〜9,000円（税込・60分・担当者により異なる）',
    trial: '体験メニューの記載なし（新規は初回にアセスメント15分 1,000円が別途）',
    features: ['国際資格保有', '完全予約制', '銘苅エリア', '多彩なマシン'],
    description: '那覇市銘苅にある完全予約制のプライベートピラティススタジオです。国際資格を持つインストラクターが多彩なマシンを使って指導しています。リフォーマー、キャデラック、チェアなど本格的な設備で、一人ひとりの目標に合わせたレッスンを提供します。',
    access: 'ゆいレール古島駅から徒歩15分',
    address: '沖縄県那覇市銘苅2-6-10 共立クリエイトMS銘苅A101',
    popularPlan: {
      name: 'パーソナルレッスン',
      description: '国際資格保有インストラクターによる完全プライベートレッスンです。',
      price: '1回 7,500円（ゆうか）／9,000円（代表かりん）（税込/60分）',
    },
    options: [
      '入会費・年会費なし（公式の料金ページ・2026年12月24日確認）',
      '新規の男性は紹介のみ',
      '完全予約制',
      '各種マシン完備',
      '詳細は公式サイト参照',
    ],
    userProfile: {
      ageRange: '30代〜50代が中心',
      purpose: ['本格的なピラティス', '姿勢改善', '体幹強化', 'ボディメイク'],
    },
    basicInfo: {
      hours: '9:00〜21:00',
      closed: '12月30日〜1月2日（1月3日は10:00〜17:00・公式 2026年12月24日確認）',
      facilities: ['完全個室', 'ロッカー', 'リフォーマー', 'キャデラック', 'チェア'],
    },
  },
]

const faqs = [
  {
    question: 'ピラティス初心者でも大丈夫ですか？',
    answer: '問題ありません。沖縄エリアのピラティススタジオのほとんどが初心者向けのレッスンを用意しています。インストラクターが基礎から指導するため、運動が苦手な方でも始めやすい環境です。',
  },
  {
    question: 'マットピラティスとマシンピラティスの違いは？',
    answer: 'マットピラティスは自重を使ったエクササイズで、マシンピラティスは専用マシン（リフォーマーなど）を使ったトレーニングです。マシンは負荷を調整しやすく、初心者におすすめです。マットは場所を選ばず、自宅でも続けやすい点が特徴です。',
  },
  {
    question: '沖縄のピラティススタジオの料金相場は？',
    answer: '沖縄エリアのピラティススタジオの料金相場は、グループレッスンで月4回8,800円〜15,400円です。パーソナルレッスンは1回6,000円〜15,000円です。体験レッスンは無料〜6,000円と幅があります。Rintosullやピラティスアクスは比較的リーズナブルです。',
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
    answer: '基本的には、動きやすい服装（Tシャツ、レギンスなど）と飲み物があれば問題ありません。マットやタオルは、スタジオでレンタルできる場合が一般的です。ピラティスisMなど手ぶらで参加可能のスタジオもあります。詳細は各スタジオの体験レッスン案内でご確認ください。',
  },
  {
    question: 'ピラティスとヨガの違いは何ですか？',
    answer: 'ピラティスは体幹（コア）を鍛えることに特化したエクササイズです。ヨガは柔軟性と精神的なリラックスを重視します。ピラティスは筋力強化、ヨガは心身のバランスを整えることが主な目的です。Rintosullならマシンピラティスとホットヨガの両方を楽しめます。',
  },
  {
    question: 'ピラティスで肩こりや腰痛は改善しますか？',
    answer: '改善が期待できます。ピラティスは姿勢改善に効果的で、正しい姿勢を身につけることで肩こりや腰痛の根本原因を解消できます。特にlulutoやヒーレストピラティスなど理学療法士が在籍するスタジオは、身体の不調改善に特化しています。',
  },
  {
    question: 'ピラティスはどのくらいで効果が出ますか？',
    answer: 'ピラティスの効果を実感し始めるのは、2ヶ月を過ぎた頃が目安とされています。すぐに変化が表れなくても、最低2ヶ月は継続することをおすすめします。',
  },
  {
    question: '沖縄は車社会ですが、駅近のスタジオはありますか？',
    answer: 'はい、ゆいレール沿線にはいくつかのスタジオがあります。おもろまち駅徒歩3分のRintosull、県庁前駅徒歩6分のピラティスisM（那覇店）などが駅近です。北谷や豊崎エリアのスタジオは車でのアクセスが便利で、無料駐車場を完備しているところが大半です。',
  },
]

export default function OkinawaPage() {
  return (
    <>
      <FAQSchema faqs={faqs} />
      <Navigation />
      <BreadcrumbSchema items={[
        { name: 'ホーム', url: 'https://biyori-pilates.com/' },
        { name: '地域別', url: 'https://biyori-pilates.com/area/' },
        { name: '沖縄', url: 'https://biyori-pilates.com/area/okinawa/' },
      ]} />

      <main className="pt-20 bg-white">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-warm-50 to-warm-100 py-12 md:py-16">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="text-warm-400 text-xs mb-2">更新日 @2026年12月24日</p>
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-warm-900 mb-4">
              ピラティス沖縄おすすめ12選<br className="hidden md:block" />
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
              <span className="text-warm-600">沖縄</span>
            </nav>
          </div>
        </section>

        <AreaQuickAnswer areaName="沖縄（豊崎・那覇・北谷）" rows={[
          { label: '豊崎', text: '豊崎のマシンピラティスは、イーアス沖縄豊崎 3階の Pilates KASANE イーアス沖縄豊崎店です。体験は0円（Basic プログラム）、月4回15,400円、8:00〜21:00の営業で、男女とも通えます。ウェアは無料で借りられます。イーアス沖縄豊崎の館の営業時間は、12月31日が10:00〜19:00、1月1日からは通常の10:00〜21:00です。スタジオの年末年始の時間は店舗にご確認ください。' },
          { label: '豊見城', text: '同じ豊見城市の田頭には Rintosull イオンタウン豊見城店（女性専用・無料駐車場）があります。月4回8,800円に運営管理費680円を足して毎月9,480円、体験会は無料です。12月28日〜30日は臨時休業です。' },
          { label: '那覇', text: 'グループは、おもろまち駅 徒歩3分の Rintosull 那覇新都心店（女性専用・月4回8,800円＋運営管理費680円）、同駅 徒歩8分のピラティスアクス（月4回10,780円）、県庁前駅 徒歩9分の CLUB PILATES 那覇（男女可・月4回11,990円）です。' },
          { label: '北谷', text: 'グループはピラティスアクス 北谷店（月4回10,780円）、マンツーマンは gg（月2回15,450円〜・体験5,150円）です。' },
        ]} note="料金・時間は各公式サイトの表記です（2026年12月24日確認）。Pilates KASANE の料金・体験は11月9日の確認、場所と営業時間は12月24日にイーアス沖縄豊崎の公式ページで確認しました。" />
        <section className="py-12 bg-white" id="by-station"><div className="max-w-4xl mx-auto px-6 lg:px-8"><h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-4 text-center">豊崎・豊見城と那覇のマシンピラティス早見表（アクセス・体験・月額）</h2><p className="text-warm-600 leading-relaxed mb-6 text-sm">「マシンピラティス 豊崎」で探す方向けに、豊見城市豊崎（イーアス沖縄豊崎）の店を先頭に、豊見城・那覇のグループ形式のマシン店を並べました。豊崎で公式に確認できたマシンピラティスの店は Pilates KASANE の1店です。住所・アクセス・体験・月額・営業時間は各スタジオの公式サイトの表記です（2026年12月24日確認。Pilates KASANE の料金・体験は11月9日確認・特記のない金額は税込）。</p><div className="overflow-x-auto"><table className="w-full text-sm border-collapse"><thead><tr className="bg-warm-800 text-white"><th className="px-4 py-3 text-left">スタジオ（住所）</th><th className="px-4 py-3 text-left">アクセス</th><th className="px-4 py-3 text-left">形式</th><th className="px-4 py-3 text-left">体験</th><th className="px-4 py-3 text-left">月額</th><th className="px-4 py-3 text-left">営業時間・定休日</th></tr></thead><tbody>
          <tr className="border-b border-warm-200 bg-warm-50"><td className="px-4 py-3 font-medium">Pilates KASANE イーアス沖縄豊崎店（豊見城市豊崎3-35 iias沖縄豊崎3階）</td><td className="px-4 py-3">豊崎美らSUNビーチ前バス停 徒歩3分・イーアス沖縄豊崎バス停 徒歩4分／那覇空港から車で約20分。駐車場あり</td><td className="px-4 py-3">マシン（リフォーマー）の少人数グループ・パーソナル／男女可</td><td className="px-4 py-3">0円（Basic プログラム）</td><td className="px-4 py-3">月4回 15,400円・月6回 19,800円・月8回 24,200円（入会金 15,400円→0円）</td><td className="px-4 py-3">8:00〜21:00・年中無休</td></tr>
          <tr className="border-b border-warm-200"><td className="px-4 py-3 font-medium">Rintosull イオンタウン豊見城店（豊見城市字田頭155-1 イオンタウン豊見城1F）<br /><span className="text-xs text-warm-500">※下のスタジオ紹介には未掲載（2026年10月開店・豊崎ではなく田頭）</span></td><td className="px-4 py-3">車：小禄バイパス「名嘉地」交差点付近。無料駐車場あり</td><td className="px-4 py-3">マシン（リフォーマー）のグループ／女性専用</td><td className="px-4 py-3">無料体験会</td><td className="px-4 py-3">月4回 8,800円・通い放題 13,800円〜16,800円（入会金・登録金 各5,000円は体験当日の入会で0円）</td><td className="px-4 py-3">月〜金 8:40〜22:20・土祝 8:50〜21:00／毎週日曜と第4水曜休み（12月28日〜30日は臨時休業）</td></tr>
          <tr className="border-b border-warm-200 bg-warm-50"><td className="px-4 py-3 font-medium">Rintosull 那覇新都心店（那覇市おもろまち4-2-8 2F）</td><td className="px-4 py-3">ゆいレール おもろまち駅 徒歩3分。駐車場あり（2時間まで無料）</td><td className="px-4 py-3">マシン（リフォーマー）のグループ／女性専用</td><td className="px-4 py-3">無料体験会</td><td className="px-4 py-3">月4回 8,800円・通い放題 13,800円〜16,800円（入会金・登録金 各5,000円は体験当日の入会で0円）</td><td className="px-4 py-3">月〜金 8:30〜22:20・土祝 8:00〜19:50／毎週日曜と第4木曜休み（12月28日〜30日は臨時休業）</td></tr>
          <tr className="border-b border-warm-200"><td className="px-4 py-3 font-medium">CLUB PILATES 那覇（那覇市松尾1-20-15）</td><td className="px-4 py-3">ゆいレール 県庁前駅 徒歩9分</td><td className="px-4 py-3">マシン（リフォーマー）のグループ・最大12名／男女可</td><td className="px-4 py-3">30分の体験レッスン 無料</td><td className="px-4 py-3">月4回 11,990円・月8回 15,290円・通い放題 18,590円（税表記なし・入会金 5,500円は現在0円・事務手数料 2,200円）</td><td className="px-4 py-3">月 7:30〜20:50・火〜木 6:30〜20:50・金 7:30〜20:50・土 6:30〜20:20・日 7:30〜17:20</td></tr>
        </tbody></table></div><p className="text-warm-700 text-sm leading-relaxed mb-3"><strong>マシンピラティスに月4回通うと毎月いくら？</strong> 運営管理費680円を足した額は、Rintosull イオンタウン豊見城店・那覇新都心店が各9,480円です。月会費だけで見ると、ピラティスアクス 那覇新都心店・北谷店が10,780円、CLUB PILATES 那覇が11,990円、豊崎の Pilates KASANE が15,400円です。マンツーマンは、gg が28,840円、ピラティスisM 那覇店が30,000円、ルルト 那覇小禄が38,400円です。</p><p className="text-warm-600 leading-relaxed mt-4 text-sm">那覇・北谷・嘉手納のほかのスタジオ（ルルト・isM・アクス・gg など）は<a href="#studios" className="underline">スタジオ紹介</a>をご覧ください。</p><p className="text-warm-500 leading-relaxed mt-2 text-xs">確認元（2026年12月24日。Pilates KASANE の公式ページは11月9日）: <a href="https://toyosaki.iias.jp/shop/detail/934301" target="_blank" rel="noopener" className="underline">イーアス沖縄豊崎の店舗ページ</a>・<a href="https://pilates-kasane.jp/studio/studio-iias_okinawatoyosaki/" target="_blank" rel="noopener" className="underline">Pilates KASANE イーアス沖縄豊崎店</a>・<a href="https://pilates-kasane.jp/price/" target="_blank" rel="noopener" className="underline">料金</a>／<a href="https://rintosull.jp/shop/okinawa/aeon_tomigusuku/" target="_blank" rel="noopener" className="underline">Rintosull イオンタウン豊見城店</a>／<a href="https://rintosull.jp/shop/okinawa/nahashintoshin/" target="_blank" rel="noopener" className="underline">Rintosull 那覇新都心店</a>／<a href="https://clubpilates.co.jp/studio/naha/" target="_blank" rel="noopener" className="underline">CLUB PILATES 那覇</a></p></div></section>

        <TableOfContents areaName="沖縄" studioNames={[...studios].sort((a,b)=>(((b as any).officialUrl||'').includes('felmat')?1:0)-(((a as any).officialUrl||'').includes('felmat')?1:0)).map((s) => s.name)} />

        {/* Introduction */}
        <section className="py-12 bg-white">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="text-warm-600 leading-relaxed mb-8">
              本ページでは、沖縄エリアでおすすめのピラティススタジオ12選をまとめました。
            </p>
            <div className="bg-warm-50 border-l-4 border-warm-400 p-6 mb-8">
              <h2 className="text-lg font-bold text-warm-900 mb-4">このような方におすすめです</h2>
              <ul className="space-y-2 text-warm-700">
                <li className="flex items-start">
                  <span className="text-warm-400 mr-2">✓</span>
                  <span>沖縄でピラティススタジオを探している</span>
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
                  <span>料金プランを比較したい</span>
                </li>
              </ul>
            </div>
            <p className="text-warm-600 leading-relaxed">
              以下では、各スタジオの料金・体験レッスン・特徴をご紹介します。
            </p>
          </div>
        </section>

        <PriceComparisonTable studios={studios} areaName="沖縄" />

        {/* Studios List */}
        <section className="py-16 bg-warm-50" id="studios">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">
              沖縄のおすすめピラティススタジオ12選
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
              沖縄のピラティス料金相場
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
                    <td className="px-4 py-3">1回 約5,000円〜15,000円（各スタジオの公式表記）</td>
                  </tr>
                  <tr className="border-b border-warm-200">
                    <td className="px-4 py-3 font-medium">体験レッスン</td>
                    <td className="px-4 py-3">無料〜5,150円</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="text-warm-600 mt-4 text-sm leading-relaxed">
              沖縄は海に近い開放的な雰囲気が魅力のエリアです。観光客向けの体験クラスからしっかり通える月額プランまで幅広く、リゾート感覚で通えるスタジオもあります。地元密着型スタジオは料金も良心的なのでご確認ください。近隣の那覇エリアと比較検討する方も多いので、両エリアの体験レッスンを受けてみるのも賢い選び方です。
            </p>
          </div>
        </section>

        {/* Cautions Section */}
        <section className="py-16 bg-warm-50" id="cautions">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">
              沖縄でスタジオを選ぶ際の注意点
            </h2>
            <div className="space-y-6">
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">ゆいレール県庁前駅からのルートは事前に確認を</h3>
                <p className="text-warm-600 leading-relaxed">
                  沖縄エリアのスタジオはゆいレール県庁前駅周辺が中心です。駅の出口によってスタジオまでの距離が変わることがあるため、初めて訪れる際はGoogleマップで経路を確認し、余裕を持って到着できるようにすることをおすすめします。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">観光シーズンの混雑に備えた予約を</h3>
                <p className="text-warm-600 leading-relaxed">
                  沖縄は観光エリアとしても人気のため、GW・夏休み・年末年始は体験レッスンの申し込みが増加します。地元の方は観光シーズンを避けた平日昼間が快適に通える時間帯です。ビジター利用を受け付けるスタジオもあるので、旅行のついでに体験するのもおすすめです。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">季節による料金プランの違いに注意</h3>
                <p className="text-warm-600 leading-relaxed">
                  沖縄エリアでは季節限定のキャンペーンや、夏季限定の短期集中プランを提供するスタジオもあります。年間を通して通うなら月額制が割安ですが、特定の時期だけ通いたい方は回数券をご検討ください。入会時のキャンペーンは時期によって内容が変わるので、タイミングを見計らうのもポイントです。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">近隣エリアのスタジオもあわせて比較する</h3>
                <p className="text-warm-600 leading-relaxed">
                  沖縄エリアだけでなく、近隣の<Link href="/area/naha/" className="text-warm-700 underline hover:text-warm-900">那覇</Link>、<Link href="/area/kagoshima/" className="text-warm-700 underline hover:text-warm-900">鹿児島</Link>、<Link href="/area/fukuoka/" className="text-warm-700 underline hover:text-warm-900">福岡</Link>エリアにもピラティススタジオがあります。通勤経路や生活圏に合わせて複数エリアのスタジオを比較すると、より自分に合ったスタジオが見つかる可能性が高まります。エリアをまたいで通い放題が使えるチェーン店もご検討ください。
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
                  <strong>沖縄エリアの豆知識：</strong>沖縄は海沿いのエリアならではの開放感が魅力です。特に夏場は汗をかきやすいので、制汗スプレーや替えのTシャツを持参すると快適です。海風で髪が乱れやすい時期は、ヘアバンドやヘアゴムも忘れずにご用意ください。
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
                  月額10,000円以下で通える格安スタジオです。体験レッスン無料のスタジオも多数あります。費用を抑えたい方におすすめです。
                </p>
                <ul className="space-y-2 text-sm">
                  <li className="text-warm-700">• Rintosull 那覇新都心（月4回 8,800円〜）</li>
                  <li className="text-warm-700">• ピラティスアクス（月4回 10,780円〜）</li>
                </ul>
              </div>
              <div className="border border-warm-200 rounded-lg p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-warm-900 mb-4">女性専用</h3>
                <p className="text-warm-600 text-sm mb-4">
                  女性専用スタジオで安心してレッスンを受けたい方におすすめです。周りの目を気にせず集中できます。
                </p>
                <ul className="space-y-2 text-sm">
                  <li className="text-warm-700">• Rintosull 那覇新都心（LAVA系列）</li>
                </ul>
              </div>
              <div className="border border-warm-200 rounded-lg p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-warm-900 mb-4">駅近・好アクセス</h3>
                <p className="text-warm-600 text-sm mb-4">
                  ゆいレール駅から徒歩圏内です。仕事帰りや買い物ついでに通いやすい好立地なスタジオです。
                </p>
                <ul className="space-y-2 text-sm">
                  <li className="text-warm-700">• Rintosull（おもろまち駅徒歩3分）</li>
                  <li className="text-warm-700">• ピラティスisM（県庁前駅徒歩6分）</li>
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
                <h3 className="text-lg font-bold text-warm-900 mb-2">予算 〜11,000円</h3>
                <p className="text-3xl font-bold text-warm-800 mb-4">月4回</p>
                <p className="text-sm text-warm-600 mb-4">
                  グループレッスンが中心です。リーズナブルに始めたい方向けです。
                </p>
                <ul className="text-sm text-warm-700 space-y-1">
                  <li>• Rintosull（月4回 8,800円）</li>
                  <li>• ピラティスアクス（月4回 10,780円）</li>
                </ul>
              </div>
              <div className="border-2 border-warm-500 rounded-lg p-6 text-center bg-warm-50">
                <div className="inline-block bg-warm-800 text-white text-xs px-3 py-1 rounded-full mb-2">人気</div>
                <h3 className="text-lg font-bold text-warm-900 mb-2">予算 11,000〜16,000円</h3>
                <p className="text-3xl font-bold text-warm-800 mb-4">月4回</p>
                <p className="text-sm text-warm-600 mb-4">
                  大手チェーンやセミパーソナルです。バランスの良い選択肢です。
                </p>
                <ul className="text-sm text-warm-700 space-y-1">
                  <li>• CLUB PILATES（月4回 11,990円）</li>
                  <li>• Pilates KASANE（月4回 15,400円）</li>
                </ul>
              </div>
              <div className="border-2 border-warm-300 rounded-lg p-6 text-center">
                <h3 className="text-lg font-bold text-warm-900 mb-2">予算 30,000円〜</h3>
                <p className="text-3xl font-bold text-warm-800 mb-4">月4回</p>
                <p className="text-sm text-warm-600 mb-4">
                  完全プライベートレッスンです。短期集中で成果を目指したい方向けです。
                </p>
                <ul className="text-sm text-warm-700 space-y-1">
                  <li>• luluto（月4回 38,400円）</li>
                  <li>• ピラティスisM（月4回 30,000円）</li>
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
                  まずは自分がピラティスで何を達成したいのかを明確にすることをおすすめします。ダイエット、姿勢改善、体幹強化、リラックスなど、目的によって最適なスタジオやプログラムは変わります。目的を明確にしておくと、スタジオを選びやすくなります。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <div className="flex items-center mb-4">
                  <span className="bg-warm-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">2</span>
                  <h3 className="text-xl font-bold text-warm-900">予算を決める</h3>
                </div>
                <p className="text-warm-600 leading-relaxed">
                  沖縄エリアの料金相場はグループレッスンで月4回8,800円〜15,400円程度です。パーソナルレッスンは1回6,000円〜15,000円です。無理なく継続できる予算を決めることをおすすめします。入会金やレンタル料などもご確認ください。長く続けるためには、金銭的な負担が少ないことも大切です。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <div className="flex items-center mb-4">
                  <span className="bg-warm-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">3</span>
                  <h3 className="text-xl font-bold text-warm-900">体験レッスンに行く</h3>
                </div>
                <p className="text-warm-600 leading-relaxed">
                  気になるスタジオを2-3つピックアップしたら、必ず体験レッスンに行くことをおすすめします。スタジオの雰囲気、インストラクターとの相性、設備の充実度などは実際に行ってみないとわかりません。CLUB PILATESやRintosullは無料体験を提供しているので、体験レッスンをご利用ください。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <div className="flex items-center mb-4">
                  <span className="bg-warm-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">4</span>
                  <h3 className="text-xl font-bold text-warm-900">通いやすさを確認する</h3>
                </div>
                <p className="text-warm-600 leading-relaxed">
                  沖縄は車社会なので、駐車場の有無も重要なポイントです。ゆいレール沿線ならRintosull（おもろまち駅）が便利です。車移動が中心の方は、Pilates KASANEやピラティスアクス北谷店など駐車場完備のスタジオがおすすめです。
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
              本ページでは、沖縄のおすすめピラティススタジオについてご紹介しました。
            </p>
            <p className="text-warm-600 leading-relaxed mb-6">
              本ページでは、沖縄に数多くあるピラティススタジオから選んだスタジオを掲載しています。スタジオ選びの際の候補としてご活用ください。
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
              CLUB PILATESやRintosullは体験レッスン無料です。<br />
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
      <ConsultantSection areaKey="okinawa" areaName="沖縄" />

                  {/* g1-link-202607 */}
            <div className="my-8 bg-white border border-warm-200 p-5">
              <p className="text-xs text-warm-400 uppercase tracking-[0.15em] mb-2">店舗別ガイド</p>
              <p className="text-sm text-warm-700 font-light leading-relaxed mb-3">このエリアの店舗別に料金・体験レッスン・アクセスを整理した詳細ページがあります。</p>
              <div className="flex flex-wrap gap-2">
                <Link href="/brands/kasane-okinawa-toyosaki/" className="text-xs text-warm-800 border border-warm-300 bg-white px-3 py-1.5 hover:border-warm-500 transition-colors">Pilates KASANE イーアス沖縄豊崎店の料金・体験を見る</Link>
              </div>
            </div>
      <RelatedAreas currentSlug="okinawa" />
      <SiteFooter />
      <Script src="https://unpkg.com/lucide@latest" strategy="lazyOnload" />
    </>
  )
}

import Link from 'next/link'
import { Navigation } from '@/components/Navigation'
import { AreaModifierSections } from '@/components/AreaModifierSections'
import { SiteFooter } from '@/components/SiteFooter'
import { StudioCard } from '@/components/StudioCard'
import { RelatedAreas } from '@/components/RelatedAreas'
import { TableOfContents } from '@/components/TableOfContents'
import Script from 'next/script'
import { PriceComparisonTable } from '@/components/PriceComparisonTable'
import { AreaMarketComparison } from '@/components/AreaMarketComparison'
import { AreaConclusion } from '@/components/AreaConclusion'
import { FAQSchema } from '@/components/FAQSchema'
import { BreadcrumbSchema } from '@/components/BreadcrumbSchema'
import ConsultantSection from '@/components/ConsultantSection'



export const metadata = {
  alternates: { canonical: 'https://biyori-pilates.com/area/shin-okubo/' },
  title: '新大久保・新宿のピラティススタジオおすすめ8選｜無料体験・料金で比較',
  description: '新大久保・新宿のピラティススタジオ8店を、最寄り駅・月額・体験料金の早見表で比較。高田馬場のRintosull 月4回9,800円、zen place 10,450円、ピラティスK 13,420円ほか（2026年11月7日公式確認）。',
  keywords: 'ピラティス,新大久保,新宿,高田馬場,東京,スタジオ,おすすめ,マシンピラティス,体験レッスン,料金,比較',
}

const studios = [
  {
    name: 'the SILK 新宿店',
    officialUrl: 'https://t.felmat.net/fmcl?ak=X10489B.1.E162842X.U1357808',
    image: '/images/studios/the-silk.webp',
    price: 'Full 22,280円/月、Standard4 15,280円/月（別途施設利用料 月700円・税込）',
    trial: '体験レッスン 無料（期間限定）',
    features: ['女性専用', '音楽×マシン', '新宿西口駅1分', 'PMA加盟団体監修'],
    description: 'PMA加盟団体監修の本格マシンピラティススタジオです。新宿西口駅D5出口から徒歩1分の好立地です。音楽に合わせて身体を動かす独自のレッスンスタイルで、運動経験を問わず楽しめます。駅チカのスタイリッシュなスタジオで、清潔感と上質な空間を体験できるのも魅力です。',
    access: '都営大江戸線「新宿西口駅」D5出口より徒歩1分、JR「新宿駅」西口徒歩5分',
    address: '東京都新宿区西新宿7-1-8 ヒノデビル6階',
    popularPlan: {
      name: 'Standard 4（月4回）',
      description: '毎月1~末日までの間で4回グループレッスン受講可能',
      price: '15,280円/月（税込）',
    },
    options: [
      'Full（毎日1回まで）: 22,280円/月',
      'Full Day（平日昼のみ毎日1回）: 19,280円/月',
      'Light 3（月3回）: 13,280円/月',
      '月額ウェア/タオルレンタル: 2,200円',
    ],
    userProfile: {
      ageRange: '20代〜40代が中心',
      genderRatio: '女性専用',
      purpose: ['ボディメイク', '姿勢改善', '運動不足解消', 'リフレッシュ'],
    },
    basicInfo: {
      hours: '8:00〜22:00',
      closed: '年末年始（12/29～1/3）',
      facilities: ['パウダールーム', 'ロッカー', 'ウォーターサーバー', 'リファ（メイク直しスペース）'],
    },
  },
  {
    name: 'ピラティスK 新宿西口店',
    officialUrl: 'https://t.afi-b.com/visit.php?a=O11543l-G384824n&p=E9887623',
    image: '/images/studios/pilates-k.webp',
    price: '月4回 13,420円〜',
    trial: '体験レッスン 無料',
    features: ['女性専用', '音楽×マシン', '新宿駅3分', 'ボディメイク特化'],
    description: '2025年7月20日オープンの新しい女性専用マシンピラティススタジオです。新宿駅から徒歩3分の好立地です。音楽にあわせたグループレッスンを楽しめるスタジオです。お腹、お尻、二の腕、脚、背中の部位に特化したボディメイクプログラムが充実しており、強度や目的に合わせて選べます。',
    access: '京王線「新宿駅」京王百貨店口より徒歩3分、JR山手線他「新宿駅」中央西改札出口より徒歩3分',
    address: '東京都新宿区西新宿1丁目12番1号 高倉第一ビル5階',
    popularPlan: {
      name: 'マンスリー4メンバー',
      description: '月4回レッスンです。平日・土日祝のお好きな時間で受講',
      price: '13,420円/月（税込）+ 施設維持費 月825円（2027年2月度から月1,210円・税込）',
    },
    options: [
      'マンスリー8メンバー: 16,170円/月',
      'マンスリープレミアムメンバー（毎日2レッスン）: 18,920円/月',
      '追加受講: 2,200円/回',
    ],
    userProfile: {
      ageRange: '20代〜50代が中心',
      genderRatio: '女性専用',
      purpose: ['ダイエット', 'ボディメイク', '姿勢改善', '運動不足解消'],
    },
    basicInfo: {
      hours: '火・金 10:00-15:00/17:30-22:00、水 10:00-14:00/17:30-22:00、木 17:30-22:00、土・祝 10:00-18:30、日 10:00-17:30',
      closed: '月曜日',
      facilities: ['ロッカー', 'パウダールーム', 'レンタルウェア', 'レンタルタオル'],
    },
  },
  {
    name: 'zen place pilates 高田馬場店',
    officialUrl: 'https://t.felmat.net/fmcl?ak=T98993.1.K142573W.U1357808',
    image: '/images/studios/zen-place-pilates.webp',
    price: '月4回 10,450円〜',
    trial: 'マットグループ初回体験 500円（2027年1月の体験キャンペーン・通常最大3,300円）／2026-12-29公式確認',
    features: ['男女共用', '少人数制', '高田馬場駅1分', '全国150店舗他店利用'],
    description: '2024年5月17日拡張移転オープンの大手ピラティススタジオです。JR・西武新宿線高田馬場駅戸山口から徒歩1分です。マットグループ、マシン（リフォーマー）グループ、プライベートのレッスンがあり、男性も可能です。当スタジオの会員さんの2人に1人は運動経験もなく、ピラティスを始めた人ばかりです。ピラティス指導歴10年以上のベテランエデュケーターが呼吸の仕方から丁寧に指導しています。',
    access: 'JR山手線・西武新宿線「高田馬場駅」戸山改札西側徒歩1分、東京メトロ東西線「高田馬場駅」1番出口徒歩4分',
    address: '東京都新宿区高田馬場4丁目3-8 松島第二ビル3階 3F号室',
    popularPlan: {
      name: 'マットグループ月4',
      description: 'マットグループレッスン月4回です。全国150店舗どこでも受講可能',
      price: '10,450円/月（税込）',
    },
    options: [
      'フリープラン（回数無制限）: 16,940円/月',
      'デイフリー（平日昼のみ無制限）: 13,552円/月',
      'マットグループ月6: 14,520円/月',
      'リフォーマーグループRG4（月4回）: 15,400円/月',
      'プライベート月4: 38,280円/月',
    ],
    userProfile: {
      ageRange: '20代〜60代まで幅広い',
      purpose: ['運動不足解消', '腰痛・肩こり改善', '自律神経の調整', 'パフォーマンス向上'],
    },
    basicInfo: {
      hours: '平日 8:00-21:30 / 土日祝 8:00-18:00',
      closed: '不定休',
      facilities: ['ロッカー', '更衣室（男女別）', 'ウォーターサーバー'],
    },
  },
  {
    name: 'Rintosull 高田馬場店',
    officialUrl: 'https://af.moshimo.com/af/c/click?a_id=5718892&p_id=5919&pc_id=16494&pl_id=75683',
    image: '/images/studios/rintosull.webp',
    price: '月4回 9,800円（税込・別途運営管理費 月680円）',
    trial: '無料体験会 0円',
    features: ['女性専用', 'LAVAグループ', '高田馬場駅3分', '多彩なプログラム'],
    description: 'ホットヨガスタジオLAVAから生まれたマシンピラティス専門スタジオです。高田馬場駅徒歩3分の女性専用スタジオです。目的に合わせた多彩なプログラムをご用意しています。専用のマシン（リフォーマー）使用し、効率よく体幹を鍛え、身体の柔軟性アップを促すエクササイズです。気になる部位・お悩み部分にピンポイントで効果的に効かせることができます。',
    access: 'JR山手線・西武新宿線「高田馬場駅」早稲田口より徒歩3分',
    address: '東京都新宿区高田馬場2-16-2 土屋ビル2F・3F',
    popularPlan: {
      name: '月4回プラン',
      description: '月4回のグループレッスンです。女性専用で安心',
      price: '詳細は公式サイト参照',
    },
    options: [
      '月8回プラン',
      '通い放題プラン',
      'プライベートレッスン',
    ],
    userProfile: {
      ageRange: '20代〜40代が中心',
      genderRatio: '女性専用',
      purpose: ['ボディメイク', '姿勢改善', '運動不足解消', 'リラックス'],
    },
    basicInfo: {
      hours: '詳細は公式サイト参照',
      closed: '不定休',
      facilities: ['ロッカー', '更衣室', 'パウダールーム'],
    },
  },
  {
    name: 'Rintosull 新宿西口駅前店',
    officialUrl: 'https://af.moshimo.com/af/c/click?a_id=5718892&p_id=5919&pc_id=16494&pl_id=75683',
    image: '/images/studios/rintosull.webp',
    price: '月4回 10,800円（税込・別途運営管理費 月680円）',
    trial: '無料体験会 0円',
    features: ['女性専用', '新宿西口駅前', 'LAVAグループ', '駅近'],
    description: 'ホットヨガスタジオLAVAから生まれたマシンピラティス専門スタジオです。新宿西口駅前の好立地で、通いやすい環境です。女性専用スタジオで安心して通えます。全国に続々スタジオ拡大中の人気スタジオです。専用のマシン（リフォーマー）を使用し、効率よく体幹を鍛え、身体の柔軟性アップを促します。',
    access: 'JR「新宿駅」中央西口より徒歩3分、東京メトロ丸ノ内線「新宿駅」B17出口より徒歩2分',
    address: '東京都新宿区西新宿1-5-11 新宿三葉ビル 4F',
    popularPlan: {
      name: '月4回プラン',
      description: '月4回のグループレッスンです。女性専用',
      price: '詳細は公式サイト参照',
    },
    options: [
      '月8回プラン',
      '通い放題プラン',
      'プライベートレッスン',
    ],
    userProfile: {
      ageRange: '20代〜40代が中心',
      genderRatio: '女性専用',
      purpose: ['ボディメイク', '姿勢改善', '運動不足解消'],
    },
    basicInfo: {
      hours: '詳細は公式サイト参照',
      closed: '不定休',
      facilities: ['ロッカー', '更衣室', 'パウダールーム'],
    },
  },
  {
    name: 'zen place pilates 新宿（西口）',
    officialUrl: 'https://t.felmat.net/fmcl?ak=T98993.1.K142573W.U1357808',
    image: '/images/studios/zen-place-pilates.webp',
    price: '月4回 10,450円〜',
    trial: 'マットグループ初回体験 500円（2027年1月の体験キャンペーン・通常最大3,300円）／2026-12-29公式確認',
    features: ['男女共用', '少人数制', '新宿西口駅2分', '全国150店舗他店利用'],
    description: '全国展開の大手ピラティススタジオです。地下鉄大江戸線新宿西口駅D5出口から徒歩約2分、JR新宿駅西口から徒歩約7分です。マットグループ、マシン（リフォーマー）グループ、プライベートのレッスンがあり、男性も可能です。医療機関も推奨している、大人の方にこそ受けてほしいzen placeのレッスンでいつまでもアクティブに人生を愉しめます。',
    access: '地下鉄大江戸線「新宿西口駅」D5出口徒歩約2分、JR「新宿駅」西口徒歩約7分',
    address: '東京都新宿区西新宿7丁目8-13 栗原ビル 5F',
    popularPlan: {
      name: 'マットグループ月4',
      description: 'マットグループレッスン月4回です。全国150店舗どこでも受講可能',
      price: '10,450円/月（税込）',
    },
    options: [
      'フリープラン（回数無制限）: 16,940円/月',
      'デイフリー（平日昼のみ無制限）: 13,552円/月',
      'マットグループ月6: 14,520円/月',
      'リフォーマーグループRG4（月4回）: 15,400円/月',
      'プライベート月4: 38,280円/月',
    ],
    userProfile: {
      ageRange: '20代〜60代まで幅広い',
      purpose: ['運動不足解消', '腰痛・肩こり改善', '姿勢改善', '健康維持'],
    },
    basicInfo: {
      hours: '詳細は公式サイト参照',
      closed: '不定休',
      facilities: ['ロッカー', '更衣室（男女別）', 'ウォーターサーバー'],
    },
  },
  {
    name: 'zen place pilates 新宿南口',
    officialUrl: 'https://t.felmat.net/fmcl?ak=T98993.1.K142573W.U1357808',
    image: '/images/studios/zen-place-pilates.webp',
    price: '月4回 10,450円〜',
    trial: 'マットグループ初回体験 500円（2027年1月の体験キャンペーン・通常最大3,300円）／2026-12-29公式確認',
    features: ['男女共用', '少人数制', '新宿三丁目駅1分', '全国150店舗他店利用'],
    description: '全国展開の大手ピラティススタジオです。東京メトロ丸の内・副都心・都営新宿線新宿三丁目駅E6出口から徒歩1分、JR各線新宿駅ミライナタワー改札から徒歩3分です。マットグループ、マシン（リフォーマー）グループ、プライベートのレッスンがあり、男性も可能です。医療機関も推奨している、質の高いレッスンでいつまでもアクティブに人生を愉しめます。',
    access: '東京メトロ丸の内・副都心・都営新宿線「新宿三丁目駅」E6出口徒歩1分、JR各線「新宿駅」ミライナタワー改札徒歩3分',
    address: '東京都新宿区新宿4丁目1-22 新宿コムロビル 2階',
    popularPlan: {
      name: 'マットグループ月4',
      description: 'マットグループレッスン月4回です。全国150店舗どこでも受講可能',
      price: '10,450円/月（税込）',
    },
    options: [
      'フリープラン（回数無制限）: 16,940円/月',
      'デイフリー（平日昼のみ無制限）: 13,552円/月',
      'マットグループ月6: 14,520円/月',
      'リフォーマーグループRG4（月4回）: 15,400円/月',
      'プライベート月4: 38,280円/月',
    ],
    userProfile: {
      ageRange: '20代〜60代まで幅広い',
      purpose: ['運動不足解消', '姿勢改善', '健康維持', 'リフレッシュ'],
    },
    basicInfo: {
      hours: '詳細は公式サイト参照',
      closed: '不定休',
      facilities: ['ロッカー', '更衣室（男女別）', 'ウォーターサーバー'],
    },
  },
  {
    name: 'CLUB PILATES 西新宿店',
    officialUrl: 'https://af.moshimo.com/af/c/click?a_id=5805739&p_id=4728&pc_id=12432&pl_id=73079',
    image: '/images/studios/club-pilates.webp',
    price: '月4回 13,090円／月8回 24,090円／通い放題 37,290円（公式店舗ページ・税表記なし）',
    trial: '体験レッスン 無料',
    features: ['世界最大級', '15種類の機器', '少人数制', '初心者〜上級者対応'],
    description: '世界各国で800店舗以上展開している、世界最大級のピラティススタジオです。初心者から上級者まで幅広いレベルに対応できるプログラムで、未経験でもステップアップしながら通えます。リフォーマーだけでなく、15種類もの機器を使用した本格的なマシンピラティスが体験できます。最大12名までの少人数制で丁寧な指導が受けられます。',
    access: '大江戸線「西新宿五丁目駅」徒歩5分、丸ノ内線「西新宿駅」徒歩10分',
    address: '東京都新宿区西新宿6-20-7 コンシェリア西新宿 TOWER\'S WEST 1F',
    popularPlan: {
      name: 'グループレッスン',
      description: '最大12名までの少人数制です。15種類の機器を使用',
      price: '月4回 13,090円（税表記なし）',
    },
    options: ['月8回 24,090円', '通い放題 37,290円', '入会金 5,500円（税込）・事務手数料 2,200円（税込）', '料金は公式の店舗ページ（2026年10月14日確認）'],
    userProfile: {
      ageRange: '20代〜50代が中心',
      purpose: ['本格的なピラティス', '筋力強化', '柔軟性向上', 'パフォーマンス向上'],
    },
    basicInfo: {
      hours: '詳細は公式サイト参照',
      closed: '不定休',
      facilities: ['ロッカー', '更衣室', 'シャワー'],
    },
  },
]

const faqs = [
  {
    question: 'ピラティス初心者でも大丈夫ですか？',
    answer: '問題ありません。新大久保・新宿エリアのピラティススタジオのほとんどが初心者向けのレッスンを用意しています。インストラクターが基礎から指導するため、運動が苦手な方でも始めやすい環境です。',
  },
  {
    question: 'マットピラティスとマシンピラティスの違いは？',
    answer: 'マットピラティスは自重を使ったエクササイズで、マシンピラティスは専用マシン（リフォーマーなど）を使ったトレーニングです。マシンは負荷を調整しやすく、初心者におすすめです。マットは場所を選ばず、自宅でも続けやすい点が特徴です。',
  },
  {
    question: '新大久保・新宿エリアのピラティススタジオの料金相場は？',
    answer: '新大久保・新宿エリアのピラティススタジオの料金相場は、グループレッスンで月4回10,000円〜15,000円程度です。女性専用の音楽系スタジオは月4回13,000円〜15,000円、zen placeは月4回10,450円〜が目安です。体験レッスンは、無料〜1,000円で受けられるスタジオが中心です。',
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
    answer: '基本的には、動きやすい服装（Tシャツ、レギンスなど）と飲み物があれば問題ありません。マットやタオルは、スタジオでレンタルできる場合が一般的です。the SILKやピラティスKでは手ぶら体験が可能なスタジオもあります。詳細は各スタジオの体験レッスン案内でご確認ください。',
  },
  {
    question: 'ピラティスとヨガの違いは何ですか？',
    answer: 'ピラティスは体幹（コア）を鍛えることに特化したエクササイズです。ヨガは柔軟性と精神的なリラックスを重視します。ピラティスは筋力強化、ヨガは心身のバランスを整えることが主な目的です。目的に合わせてお選びください。',
  },
  {
    question: 'ピラティスで肩こりや腰痛は改善しますか？',
    answer: '改善が期待できます。ピラティスは姿勢改善に効果的で、正しい姿勢を身につけることで肩こりや腰痛の根本原因を解消できます。新大久保からすぐの新宿・高田馬場エリアには、デスクワーカーの方にも通いやすい駅近スタジオが集まっています。',
  },
  {
    question: 'ピラティスはどのくらいで効果が出ますか？',
    answer: 'ピラティスの効果を実感し始めるのは、2ヶ月を過ぎた頃が目安とされています。すぐに変化が表れなくても、最低2ヶ月は継続することをおすすめします。',
  },
  {
    question: '新大久保駅周辺にピラティススタジオはありますか？',
    answer: '新大久保駅の周辺（大久保通り・コリアタウン付近）には専門ピラティススタジオは少ないですが、JR山手線で1駅の新宿駅・高田馬場駅に多数のスタジオが集中しています。新大久保駅からは各駅わずか2〜3分で、乗り換えなしでアクセスできるため、通いやすい立地です。',
  },
]

export default function ShinOkuboAreaPage() {
  return (
    <>
      <Script
        id="structured-data"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'ItemList',
            itemListElement: [...studios].sort((a,b)=>(((b as any).officialUrl||'').includes('felmat')?1:0)-(((a as any).officialUrl||'').includes('felmat')?1:0)).map((studio, index) => ({
              '@type': 'ListItem',
              position: index + 1,
              item: {
                '@type': 'LocalBusiness',
                name: studio.name,
                address: studio.address,
              },
            })),
          }),
        }}
      />
      <FAQSchema faqs={faqs} />
      <Navigation />
      <BreadcrumbSchema items={[
        { name: 'ホーム', url: 'https://biyori-pilates.com/' },
        { name: '地域別', url: 'https://biyori-pilates.com/area/' },
        { name: '新大久保', url: 'https://biyori-pilates.com/area/shin-okubo/' },
      ]} />

      <main className="pt-20 bg-white">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-warm-50 to-warm-100 py-12 md:py-16">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="text-warm-400 text-xs mb-2">更新日 @2026年12月01日</p>
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-warm-900 mb-4">
              ピラティス新大久保・新宿おすすめ8選<br className="hidden md:block" />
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
              <span className="text-warm-600">新大久保・新宿</span>
            </nav>
          </div>
        </section>
        <section className="py-6 bg-white" id="by-station"><div className="max-w-4xl mx-auto px-6 lg:px-8"><h2 className="text-xl md:text-2xl font-bold text-warm-900 mb-3">新大久保・新宿のピラティス早見表｜最寄り駅・月額・体験</h2><div className="overflow-x-auto"><table className="w-full text-sm border-collapse"><thead><tr className="bg-warm-800 text-white"><th className="px-4 py-3 text-left">スタジオ（住所）</th><th className="px-4 py-3 text-left">最寄り駅</th><th className="px-4 py-3 text-left">月額（税込）</th><th className="px-4 py-3 text-left">体験</th><th className="px-4 py-3 text-left">形式</th></tr></thead><tbody><tr className="border-b border-warm-200"><td className="px-4 py-3 font-medium">zen place pilates 高田馬場（高田馬場4-3-8 松島第二ビル3階）</td><td className="px-4 py-3">JR・西武新宿線 高田馬場駅 戸山改札西側 徒歩1分</td><td className="px-4 py-3">マット月4回 10,450円／マシン月4回 15,400円＋設備運営管理費 月550円</td><td className="px-4 py-3">マットグループ 500円／マシングループ 1,000円（2027年1月のキャンペーン価格）</td><td className="px-4 py-3">マット・マシンのグループ・プライベート（男女共用）</td></tr><tr className="border-b border-warm-200 bg-warm-50"><td className="px-4 py-3 font-medium">Rintosull 高田馬場店（高田馬場2-16-2 土屋ビル2F・3F）</td><td className="px-4 py-3">JR・西武新宿線 高田馬場駅 早稲田口 徒歩3分</td><td className="px-4 py-3">月4回 9,800円＋運営管理費 月680円</td><td className="px-4 py-3">無料体験会 0円</td><td className="px-4 py-3">マシンのグループ（女性専用）</td></tr><tr className="border-b border-warm-200"><td className="px-4 py-3 font-medium">the SILK 新宿店（西新宿7-1-8 ヒノデビル6階）</td><td className="px-4 py-3">都営新宿西口駅 徒歩1分・西武新宿駅 徒歩4分</td><td className="px-4 py-3">Standard 4（月4回）15,280円＋施設利用料 月700円</td><td className="px-4 py-3">無料（50分・期間限定）</td><td className="px-4 py-3">マシンのグループ（女性限定）</td></tr><tr className="border-b border-warm-200 bg-warm-50"><td className="px-4 py-3 font-medium">zen place pilates 新宿（西新宿7-8-13 栗原ビル5F）</td><td className="px-4 py-3">都営新宿西口駅 D5出口 徒歩約2分</td><td className="px-4 py-3">マット月4回 10,450円／マシン月4回 15,400円＋設備運営管理費 月550円</td><td className="px-4 py-3">マットグループ 500円／マシングループ 1,000円（2027年1月のキャンペーン価格）</td><td className="px-4 py-3">マット・マシンのグループ・プライベート（男女共用）</td></tr><tr className="border-b border-warm-200"><td className="px-4 py-3 font-medium">Rintosull 新宿西口駅前店（西新宿1-5-11 新宿三葉ビル4F）</td><td className="px-4 py-3">JR新宿駅 中央西口 徒歩3分・丸ノ内線新宿駅 B17出口 徒歩2分</td><td className="px-4 py-3">月4回 10,800円＋運営管理費 月680円</td><td className="px-4 py-3">無料体験会 0円</td><td className="px-4 py-3">マシンのグループ（女性専用）</td></tr><tr className="border-b border-warm-200 bg-warm-50"><td className="px-4 py-3 font-medium">ピラティスK 新宿西口店（西新宿1-12-1 高倉第一ビル5階）</td><td className="px-4 py-3">JR新宿駅 中央西改札 徒歩3分・京王線新宿駅 徒歩3分</td><td className="px-4 py-3">月4回 13,420円＋施設維持費 月825円（2027年2月度から月1,210円・税込）</td><td className="px-4 py-3">0円</td><td className="px-4 py-3">マシンのグループ（女性専用）</td></tr><tr className="border-b border-warm-200"><td className="px-4 py-3 font-medium">zen place pilates 新宿南口（新宿4-1-22 新宿コムロビル2階）</td><td className="px-4 py-3">新宿三丁目駅 E6出口 徒歩1分・JR新宿駅ミライナタワー改札 徒歩3分</td><td className="px-4 py-3">マット月4回 10,450円／マシン月4回 15,400円＋設備運営管理費 月550円</td><td className="px-4 py-3">マットグループ 500円／マシングループ 1,000円（2027年1月のキャンペーン価格）</td><td className="px-4 py-3">マット・マシンのグループ・プライベート（男女共用）</td></tr><tr className="border-b border-warm-200 bg-warm-50"><td className="px-4 py-3 font-medium">CLUB PILATES 西新宿店（西新宿6-20-7 コンシェリア西新宿 TOWER'S WEST 1F）</td><td className="px-4 py-3">西新宿五丁目駅 徒歩5分・西新宿駅 徒歩10分</td><td className="px-4 py-3">月4回 13,090円（税表記なし）</td><td className="px-4 py-3">無料</td><td className="px-4 py-3">マシンのグループ</td></tr></tbody></table></div><p className="text-warm-500 text-xs leading-relaxed mt-3">新大久保駅の周辺には掲載店がなく、JR山手線で隣の高田馬場駅（1駅）・新宿駅（1駅）の店舗を載せています。各スタジオの公式ページの表記です（2026年11月7日確認）。確認した公式ページ: <a href="https://www.zenplace.co.jp/studios/pilates-takadanobaba" target="_blank" rel="noopener noreferrer" className="underline">zen place 高田馬場</a> ／ <a href="https://rintosull.jp/shop/tokyo/takadanobaba/" target="_blank" rel="noopener noreferrer" className="underline">Rintosull 高田馬場店</a> ／ <a href="https://the-silk.co.jp/studios/tokyo/shinjuku/" target="_blank" rel="noopener noreferrer" className="underline">the SILK 新宿店</a> ／ <a href="https://the-silk.co.jp/price/" target="_blank" rel="noopener noreferrer" className="underline">the SILK 料金</a> ／ <a href="https://www.zenplace.co.jp/studios/pilates-shinjukunisi" target="_blank" rel="noopener noreferrer" className="underline">zen place 新宿</a> ／ <a href="https://rintosull.jp/shop/tokyo/shinjukunishi/" target="_blank" rel="noopener noreferrer" className="underline">Rintosull 新宿西口駅前店</a> ／ <a href="https://pilates-k.jp/studio/tokyo/shinjuku-nishiguchi" target="_blank" rel="noopener noreferrer" className="underline">ピラティスK 新宿西口店</a> ／ <a href="https://www.zenplace.co.jp/studios/pilates-shinjuku" target="_blank" rel="noopener noreferrer" className="underline">zen place 新宿南口</a> ／ <a href="https://clubpilates.co.jp/studio/nishishinjuku/" target="_blank" rel="noopener noreferrer" className="underline">CLUB PILATES 西新宿店</a></p></div></section>
        <AreaConclusion studios={studios} areaName="新大久保・新宿" />


        <TableOfContents areaName="新大久保・新宿" studioNames={[...studios].sort((a,b)=>(((b as any).officialUrl||'').includes('felmat')?1:0)-(((a as any).officialUrl||'').includes('felmat')?1:0)).map((s) => s.name)} />

        {/* Introduction */}
        <section className="py-12 bg-white">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="text-warm-600 leading-relaxed mb-8">
              本ページでは、新大久保駅（新宿区・コリアタウン・大久保通りエリア）から通いやすいおすすめのピラティススタジオ8選をまとめました。
            </p>
            <div className="bg-warm-50 border-l-4 border-warm-400 p-6 mb-8">
              <h2 className="text-lg font-bold text-warm-900 mb-4">このような方におすすめです</h2>
              <ul className="space-y-2 text-warm-700">
                <li className="flex items-start">
                  <span className="text-warm-400 mr-2">✓</span>
                  <span>新大久保・新宿エリアでピラティススタジオを探している</span>
                </li>
                <li className="flex items-start">
                  <span className="text-warm-400 mr-2">✓</span>
                  <span>マシンピラティスを体験してみたい</span>
                </li>
                <li className="flex items-start">
                  <span className="text-warm-400 mr-2">✓</span>
                  <span>体験レッスンが安い・無料のスタジオを知りたい</span>
                </li>
                <li className="flex items-start">
                  <span className="text-warm-400 mr-2">✓</span>
                  <span>JR山手線新大久保駅から1駅で通えるスタジオがいい</span>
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

        <PriceComparisonTable studios={studios} areaName="新大久保・新宿" />
        <AreaMarketComparison studios={studios} areaName="新大久保・新宿" />

        {/* Studios List */}
        <section className="py-16 bg-warm-50" id="studios">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">
              新大久保・新宿のおすすめピラティススタジオ8選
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
              新大久保・新宿のピラティス料金相場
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
                    <td className="px-4 py-3">10,450円〜22,280円</td>
                  </tr>
                  <tr className="border-b border-warm-200 bg-warm-50">
                    <td className="px-4 py-3 font-medium">パーソナルレッスン</td>
                    <td className="px-4 py-3">1回 10,450円〜22,280円</td>
                  </tr>
                  <tr className="border-b border-warm-200">
                    <td className="px-4 py-3 font-medium">体験レッスン</td>
                    <td className="px-4 py-3">無料〜1,000円</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="text-warm-600 mt-4 text-sm leading-relaxed">
              新大久保・新宿は商業施設やオフィスが集まる繁華街エリアのため、駅近の好立地スタジオが多く、やや高めの料金設定が目立ちます。一方で大手チェーンの進出も多いため、キャンペーンや月額通い放題プランを上手に活用すれば、実質的なコストを抑えることも可能です。近隣の新宿エリアと比較検討する方も多いので、両エリアの体験レッスンを受けてみるのも賢い選び方です。
            </p>
          </div>
        </section>

        {/* Cautions Section */}
        <section className="py-16 bg-warm-50" id="cautions">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-8 text-center">
              新大久保・新宿でスタジオを選ぶ際の注意点
            </h2>
            <div className="space-y-6">
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">都営大江戸線「新宿西口駅」からのアクセスを事前確認</h3>
                <p className="text-warm-600 leading-relaxed">
                  新大久保・新宿エリアのスタジオは新宿西口駅周辺に集中していますが、出口や改札によって徒歩時間が変わります。初回訪問時は余裕を持って10分前に到着できるよう、事前にルートをご確認ください。新宿西口駅は複数路線が乗り入れるため、利用路線によって最適な出口が異なります。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">繁華街ならではの予約混雑に注意</h3>
                <p className="text-warm-600 leading-relaxed">
                  新大久保・新宿は人が集まる繁華街のため、平日夜（18時〜21時）と土日午前中はレッスン予約が特に集中します。人気クラスは1週間以上前に満席になることもあります。アプリやWebで空き状況をこまめに確認し、キャンセル待ち機能があるスタジオでは積極的にご活用ください。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">入会キャンペーンの条件と最低契約期間を確認</h3>
                <p className="text-warm-600 leading-relaxed">
                  新大久保・新宿エリアの多くのスタジオでは、初月無料や入会金無料などの魅力的なキャンペーンを実施しています。ただし、3〜6ヶ月の最低契約期間が条件になっていることが大半です。途中解約すると違約金が発生するケースもあるため、契約前に期間と条件を必ずご確認ください。月の途中入会は日割り計算になるかもご確認ください。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <h3 className="text-lg font-bold text-warm-900 mb-3">近隣エリアのスタジオもあわせて比較する</h3>
                <p className="text-warm-600 leading-relaxed">
                  新大久保・新宿エリアだけでなく、近隣の<Link href="/area/shinjuku/" className="text-warm-700 underline hover:text-warm-900">新宿</Link>、<Link href="/area/takadanobaba/" className="text-warm-700 underline hover:text-warm-900">高田馬場</Link>、<Link href="/area/yotsuya/" className="text-warm-700 underline hover:text-warm-900">四ツ谷</Link>エリアにもピラティススタジオがあります。通勤経路や生活圏に合わせて複数エリアのスタジオを比較すると、より自分に合ったスタジオが見つかる可能性が高まります。エリアをまたいで通い放題が使えるチェーン店もご検討ください。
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
                  <strong>新大久保・新宿エリアの豆知識：</strong>新大久保・新宿は仕事帰りに立ち寄る方が多いエリアです。荷物が多くなりがちなので、ロッカーの広さやシャワー設備の有無を事前に確認しておくと安心です。ウェアレンタルがあるスタジオなら手ぶらで通えて便利です。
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
                <h3 className="text-xl font-bold text-warm-900 mb-4">女性専用</h3>
                <p className="text-warm-600 text-sm mb-4">
                  女性だけの空間で安心してレッスンに集中できます。音楽×マシンの楽しいプログラムが充実しています。
                </p>
                <ul className="space-y-2 text-sm">
                  <li className="text-warm-700">• the SILK 新宿店（月4回 15,280円）</li>
                  <li className="text-warm-700">• ピラティスK 新宿西口店（月4回 13,420円〜）</li>
                  <li className="text-warm-700">• Rintosull 高田馬場店・新宿西口駅前店</li>
                </ul>
              </div>
              <div className="border border-warm-200 rounded-lg p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-warm-900 mb-4">男女共用・少人数制</h3>
                <p className="text-warm-600 text-sm mb-4">
                  男性も可能です。夫婦やカップルでも通えます。全国150店舗で相互利用ができるため、出張先でも継続できます。
                </p>
                <ul className="space-y-2 text-sm">
                  <li className="text-warm-700">• zen place pilates 高田馬場店（月4回 10,450円〜）</li>
                  <li className="text-warm-700">• zen place pilates 新宿（西口）（月4回 10,450円〜）</li>
                  <li className="text-warm-700">• zen place pilates 新宿南口（月4回 10,450円〜）</li>
                </ul>
              </div>
              <div className="border border-warm-200 rounded-lg p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-warm-900 mb-4">駅近・好アクセス</h3>
                <p className="text-warm-600 text-sm mb-4">
                  新大久保駅からJR山手線1駅です。各スタジオ駅から徒歩1〜5分の好立地です。仕事帰りにも通いやすい立地です。
                </p>
                <ul className="space-y-2 text-sm">
                  <li className="text-warm-700">• the SILK 新宿店（新宿西口駅1分）</li>
                  <li className="text-warm-700">• ピラティスK 新宿西口店（新宿駅3分）</li>
                  <li className="text-warm-700">• zen place pilates 高田馬場店（駅徒歩1分）</li>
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
                <h3 className="text-lg font-bold text-warm-900 mb-2">予算 〜12,000円</h3>
                <p className="text-3xl font-bold text-warm-800 mb-4">月4回</p>
                <p className="text-sm text-warm-600 mb-4">
                  全国展開の大手スタジオです。マット中心のグループレッスンで手軽に始めたい方向けです。
                </p>
                <ul className="text-sm text-warm-700 space-y-1">
                  <li>• zen place pilates 高田馬場（10,450円〜）</li>
                  <li>• zen place pilates 新宿西口（10,450円〜）</li>
                  <li>• zen place pilates 新宿南口（10,450円〜）</li>
                </ul>
              </div>
              <div className="border-2 border-warm-500 rounded-lg p-6 text-center bg-warm-50">
                <div className="inline-block bg-warm-800 text-white text-xs px-3 py-1 rounded-full mb-2">人気</div>
                <h3 className="text-lg font-bold text-warm-900 mb-2">予算 13,000〜16,000円</h3>
                <p className="text-3xl font-bold text-warm-800 mb-4">月4回</p>
                <p className="text-sm text-warm-600 mb-4">
                  女性専用の音楽×マシンスタジオです。ボディメイクに特化したプログラムです。
                </p>
                <ul className="text-sm text-warm-700 space-y-1">
                  <li>• ピラティスK 新宿西口店（13,420円〜）</li>
                  <li>• the SILK 新宿店（15,280円）</li>
                  <li>• zen place RG4（15,400円）</li>
                </ul>
              </div>
              <div className="border-2 border-warm-300 rounded-lg p-6 text-center">
                <h3 className="text-lg font-bold text-warm-900 mb-2">予算 17,000円〜</h3>
                <p className="text-3xl font-bold text-warm-800 mb-4">通い放題</p>
                <p className="text-sm text-warm-600 mb-4">
                  毎日通いたい方向けです。回数制限なしで好きなだけ通える充実プランです。
                </p>
                <ul className="text-sm text-warm-700 space-y-1">
                  <li>• zen place フリープラン（16,940円）</li>
                  <li>• ピラティスK プレミアム（18,920円）</li>
                  <li>• the SILK Full（22,280円）</li>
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
                  新大久保・新宿エリアの料金相場はグループで月4回10,000円〜15,000円程度です。無理なく継続できる予算を決めることをおすすめします。料金だけでなく、入会金やマット・ウェアのレンタル料などもご確認ください。長く続けるためには、金銭的な負担が少ないことも大切です。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <div className="flex items-center mb-4">
                  <span className="bg-warm-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">3</span>
                  <h3 className="text-xl font-bold text-warm-900">体験レッスンに行く</h3>
                </div>
                <p className="text-warm-600 leading-relaxed">
                  気になるスタジオを2-3つピックアップしたら、必ず体験レッスンに行くことをおすすめします。スタジオの雰囲気、インストラクターとの相性、設備の充実度などは実際に行ってみないとわかりません。新大久保・新宿エリアでは無料〜1,000円程度で体験レッスンを提供しているスタジオが多いので、体験レッスンをご利用ください。
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-warm-200">
                <div className="flex items-center mb-4">
                  <span className="bg-warm-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">4</span>
                  <h3 className="text-xl font-bold text-warm-900">通いやすさを確認する</h3>
                </div>
                <p className="text-warm-600 leading-relaxed">
                  通いにくい場所にあるスタジオは、継続が難しくなります。JR山手線新大久保駅からは新宿駅まで1駅（2分）、高田馬場駅まで1駅（3分）と好アクセスです。新宿区の中心エリアなので、コリアタウンや大久保通りでの買い物ついでにも通えて便利です。駅近のスタジオを選ぶと、仕事帰りや休日のお出かけにも予定を合わせやすくなります。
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
              本ページでは、新大久保・新宿エリアのおすすめピラティススタジオについてご紹介しました。
            </p>
            <p className="text-warm-600 leading-relaxed mb-6">
              新大久保駅周辺（新宿区・コリアタウン・大久保通り）には専門スタジオは少ないものの、JR山手線で1駅の新宿駅・高田馬場駅に人気スタジオが多数集中しています。新大久保駅からは各駅わずか2〜3分、乗り換えなしでアクセスできるので、とても通いやすい環境です。
            </p>
            <p className="text-warm-600 leading-relaxed mb-6">
              本ページでは、新大久保・新宿エリアに数多くあるピラティススタジオから選んだスタジオを掲載しています。スタジオ選びの際の候補としてご活用ください。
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
              初回限定の体験レッスン無料〜1,000円です。<br />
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
              <AreaModifierSections studios={studios} areaName="新大久保・新宿" />
      </main>

      {/* AIスタジオ相談（遅延ロード・エリア自動セット） */}
      <ConsultantSection areaKey="shin-okubo" areaName="新大久保・新宿" />

      {/* g1-link-202609 */}

      <div className="my-8 bg-white border border-warm-200 p-5">

        <p className="text-xs text-warm-400 uppercase tracking-[0.15em] mb-2">店舗別ガイド</p>

        <p className="text-sm text-warm-700 font-light leading-relaxed mb-3">このエリアの店舗別に料金・体験レッスン・アクセスを整理した詳細ページがあります。</p>

        <div className="flex flex-wrap gap-2">

          <Link href="/brands/the-silk-shinjuku/" className="text-xs text-warm-800 border border-warm-300 bg-white px-3 py-1.5 hover:border-warm-500 transition-colors">the SILK 新宿店の料金・体験を見る</Link>

        </div>

      </div>


      <RelatedAreas currentSlug="shin-okubo" />
      <SiteFooter />
      <Script src="https://unpkg.com/lucide@latest" strategy="lazyOnload" />
    </>
  )
}

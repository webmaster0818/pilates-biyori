import Link from 'next/link'
import { Navigation } from '@/components/Navigation'
import { SiteFooter } from '@/components/SiteFooter'
import { BreadcrumbSchema } from '@/components/BreadcrumbSchema'
import { BRANDS } from '@/data/brands'
import brandStores from '@/data/brands-aggregate.json'

const STORES = brandStores as Record<string, { name: string }[]>

export const metadata = {
  title: 'ピラティスブランド別 料金・評判・店舗一覧｜主要15ブランドを比較',
  description:
    'pilates K・the SILK・zen place・Rintosull・CLUB PILATESなど主要ピラティスブランド15社の料金・体験レッスン・店舗一覧を、掲載データにもとづいて比較できる一覧ページです。',
  alternates: { canonical: 'https://biyori-pilates.com/brands/' },
}

// 月4回の公式料金（税込）。2026-12-26 に各公式ページで確認した店舗の値だけを載せる（確認していないブランドは入れない）
const PRICE_ROWS: [string, string, string, string, string][] = [
  ['rintosull', 'Rintosull', 'マシンのグループ・女性専用', '8,800円〜（新宿西口は 10,800円）', '無料'],
  ['urban-classic', 'URBAN CLASSIC PILATES', '30分サーキット', '8,580円（祐天寺）', '無料'],
  ['mapila', 'Mapila', 'マシンのグループ', '7,700円〜8,800円（店舗により異なる）', '0円'],
  ['zen-place', 'zen place pilates', 'マット・マシンのグループ', 'マット 9,625円〜10,450円／マシン 15,400円', 'マット 500円／マシン 1,000円（2027年1月の体験予約が対象）'],
  ['club-pilates', 'CLUB PILATES', 'マシンのグループ', '13,090円（府中店・店舗ごとに異なる）', '無料（30分）'],
  ['pilates-k', 'ピラティスK', 'マシンのグループ・女性専用', '13,420円（新宿店・札幌駅前店）', '0円'],
  ['lala-pilates', 'LaLa Pilates', 'マシンのグループ・女性向け', '13,640円（学芸大学）', '0円'],
  ['the-silk', 'the SILK', 'マシンのグループ・女性専用', '15,280円（新宿店）', '無料'],
  ['pilates-mee', 'Pilates Mee', '最大3名のセミパーソナル・女性専用', '19,800円', '無料'],
  ['element', 'ELEMENT', 'マンツーマン30分', '22,000円（代々木店）', '3,300円'],
  ['24-7pilates', '24/7ピラティス', 'マンツーマン・女性専用', '27,000円〜（札幌店）', '無料'],
  ['studio-ivy', 'STUDIO IVY', 'マンツーマン50分', '28,000円（学芸大学店）', '4,500円'],
  ['dep', 'ピラティススタジオDEP', 'マンツーマン50分', '28,800円／32,000円／37,200円（料金エリアで異なる）', '2,980円（LINE予約限定）'],
  ['dr-pilates', 'Dr.ピラティス', 'マンツーマン', '29,700円（45分・学芸大学）', '0円'],
  ['la-pilates', 'La pilates', '整体×マシンのマンツーマン・女性専用', '40,000円（札幌店・高松店）', '3,000円'],
]

export default function BrandsHub() {
  const sorted = BRANDS.slice().sort((a, b) => (STORES[b.slug]?.length ?? 0) - (STORES[a.slug]?.length ?? 0))
  return (
    <>
      <Navigation />
      <BreadcrumbSchema
        items={[
          { name: 'ホーム', url: 'https://biyori-pilates.com/' },
          { name: 'ブランド一覧', url: 'https://biyori-pilates.com/brands/' },
        ]}
      />
      <main className="bg-warm-50 min-h-screen pt-24 pb-16">
        <div className="max-w-4xl mx-auto px-5">
          <p className="section-en text-warm-400 mb-2 font-medium">Brands</p>
          <h1 className="text-2xl md:text-3xl font-light text-warm-900 tracking-tight mb-3">
            ピラティスブランド別ガイド
            <span className="block text-base text-warm-500 mt-2 font-light">主要{BRANDS.length}ブランドの料金・体験・店舗一覧を比較</span>
          </h1>
          <p className="text-sm text-warm-600 font-light leading-relaxed mb-10">
            当サイトに掲載している全国のピラティススタジオをブランド別に掲載しています。各ブランドページでは、掲載店舗の実データから料金プラン・体験レッスン・店舗一覧を確認できます。
          </p>

          <section className="mb-10 bg-white border border-warm-200 p-5 md:p-6" id="brand-price">
            <h2 className="text-lg font-medium text-warm-900 mb-3">大手ピラティスの月4回の料金と体験を比較（税込）</h2>
            <p className="text-sm text-warm-700 leading-relaxed mb-4">
              月4回の料金は、グループなら Rintosull・URBAN CLASSIC・Mapila が8,000円前後から、ピラティスK・CLUB PILATES・the SILK が13,000円〜15,000円台です。マンツーマンは ELEMENT（30分）の22,000円から、STUDIO IVY・DEP・Dr.ピラティスの28,000円〜37,200円、整体つきの La pilates が40,000円です。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full text-sm border-collapse">
                <thead>
                  <tr className="bg-warm-800 text-white">
                    <th className="px-3 py-2 text-left">ブランド</th>
                    <th className="px-3 py-2 text-left">形式</th>
                    <th className="px-3 py-2 text-left">月4回</th>
                    <th className="px-3 py-2 text-left">体験</th>
                  </tr>
                </thead>
                <tbody>
                  {PRICE_ROWS.map(([slug, name, style, price, trial]) => (
                    <tr key={slug} className="border-b border-warm-200">
                      <td className="px-3 py-2 font-medium"><Link href={`/brands/${slug}/`} className="underline decoration-warm-300 hover:text-warm-900">{name}</Link></td>
                      <td className="px-3 py-2">{style}</td>
                      <td className="px-3 py-2">{price}</td>
                      <td className="px-3 py-2">{trial}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-xs text-warm-500 leading-relaxed mt-3">
              各ブランドの公式サイトで2026年12月26日に確認した月額です（カッコ内は確認した店舗。CLUB PILATES は公式に税表記なし）。入会金・施設維持費などは別にかかる場合があり、料金は店舗によって異なります。
            </p>
          </section>

          <div className="grid md:grid-cols-2 gap-4">
            {sorted.map((b) => {
              const n = STORES[b.slug]?.length ?? 0
              return (
                <Link
                  key={b.slug}
                  href={`/brands/${b.slug}/`}
                  className="block bg-white border border-warm-200 p-6 hover:border-warm-400 transition-colors"
                >
                  <div className="flex items-baseline justify-between gap-3 mb-2">
                    <h2 className="text-base font-medium text-warm-900">{b.name}</h2>
                    <span className="text-xs text-warm-400 whitespace-nowrap">掲載{n}店舗</span>
                  </div>
                  <p className="text-xs text-warm-500 font-light leading-relaxed">{b.tagline}</p>
                </Link>
              )
            })}
          </div>

          <div className="mt-10 flex flex-wrap gap-3">
            <Link href="/area/" className="text-xs text-warm-800 underline decoration-warm-300 hover:text-warm-900">エリアから探す</Link>
            <Link href="/ai-soudan/" className="text-xs text-warm-800 underline decoration-warm-300 hover:text-warm-900">AIスタジオ相談で診断する</Link>
            <Link href="/articles/pilates-ryokin-hakusho/" className="text-xs text-warm-800 underline decoration-warm-300 hover:text-warm-900">全国ピラティス料金白書2026</Link>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  )
}

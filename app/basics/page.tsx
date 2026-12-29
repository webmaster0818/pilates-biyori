import Link from 'next/link'
import { getAllArticles } from '@/lib/mdx'
import { Navigation } from '@/components/Navigation'
import { SiteFooter } from '@/components/SiteFooter'
import ConsultantSection from '@/components/ConsultantSection'
import Script from 'next/script'

export const metadata = {
  alternates: { canonical: 'https://biyori-pilates.com/basics/' },
  title: 'ピラティス基礎知識',
  description: 'ピラティスの基礎知識を初心者向けに解説しています。ヨガとの違い、マットとマシンの違い、最適な頻度など、ピラティスを始める前に確認しておきたい情報をまとめています。',
  keywords: 'ピラティス,基礎知識,初心者,ヨガとの違い,マシンピラティス,マットピラティス',
}

export default function BasicsPage() {
  const allArticles = getAllArticles()
  const basicsArticles = allArticles.filter(article => article.frontmatter.category === 'basics')

  return (
    <>
      <Navigation />

      <main className="pt-20">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-warm-50 to-warm-100 py-16 md:py-20">
          <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
            <p className="text-warm-400 text-xs uppercase tracking-[0.2em] font-medium mb-4">Basics</p>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-light text-warm-900 tracking-tight mb-6">
              ピラティス基礎知識
            </h1>
            <p className="text-warm-600 leading-relaxed font-light max-w-2xl mx-auto">
              ピラティスを始める前に確認しておきたい基礎知識をまとめています。ヨガとの違い、マットとマシンの違い、最適な頻度など、初心者の方にもわかりやすく解説します。
            </p>
          </div>
        </section>

        {/* Breadcrumbs */}
        <section className="bg-white py-4 border-b border-warm-100">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <nav className="text-sm text-warm-400">
              <Link href="/" className="hover:text-warm-800 transition">ホーム</Link>
              {' > '}
              <span className="text-warm-600">基礎知識</span>
            </nav>
          </div>
        </section>

        <section className="py-8 bg-white" id="quick-table"><div className="max-w-4xl mx-auto px-6 lg:px-8"><h2 className="text-2xl md:text-3xl font-bold text-warm-900 mb-4 text-center">はじめる前によくある疑問と答え</h2>
          <div className="overflow-x-auto"><table className="w-full min-w-[560px] text-sm border-collapse"><thead><tr className="bg-warm-800 text-white"><th className="px-4 py-3 text-left">疑問</th><th className="px-4 py-3 text-left">答え</th><th className="px-4 py-3 text-left">くわしい記事</th></tr></thead><tbody>
            <tr className="border-b border-warm-200"><td className="px-4 py-3 font-medium">週に何回通う？</td><td className="px-4 py-3">目安は週2回です。慢性の腰痛がある296人の研究では、6週間後の痛みと動作のしづらさは週2回が週1回より良い結果でした。</td><td className="px-4 py-3"><Link href="/articles/pilates-frequency/" className="underline">頻度の目安</Link></td></tr>
            <tr className="border-b border-warm-200 bg-warm-50"><td className="px-4 py-3 font-medium">マットとマシンの違いは？</td><td className="px-4 py-3">マットは自分の体重を使い、自宅でもできます。マシンはリフォーマーなどの器具を使い、バネで負荷を調整します。</td><td className="px-4 py-3"><Link href="/articles/mat-machine-difference/" className="underline">マットとマシンの違い</Link></td></tr>
            <tr className="border-b border-warm-200"><td className="px-4 py-3 font-medium">ヨガとの違いは？</td><td className="px-4 py-3">ピラティスは20世紀に生まれた体幹を使う運動、ヨガはインドが起源で呼吸や瞑想も含む実践です。</td><td className="px-4 py-3"><Link href="/articles/pilates-yoga-difference/" className="underline">ヨガとの違い</Link></td></tr>
            <tr className="border-b border-warm-200 bg-warm-50"><td className="px-4 py-3 font-medium">自宅でもできる？</td><td className="px-4 py-3">マット1枚と手足を伸ばせる広さがあれば始められます。</td><td className="px-4 py-3"><Link href="/articles/pilates-beginner-home/" className="underline">自宅での始め方</Link></td></tr>
          </tbody></table></div>
          <p className="text-xs text-warm-500 mt-3 leading-relaxed">頻度の出典：<a href="https://pubmed.ncbi.nlm.nih.gov/29525763/" target="_blank" rel="noopener noreferrer" className="underline">Miyamoto GC ほか（Br J Sports Med. 2018）</a>（2026年12月29日確認）</p>
        </div></section>

        {/* Articles Grid */}
        <section className="py-16 md:py-20 bg-white">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <div className="mb-8">
              <h2 className="text-2xl font-light text-warm-900 mb-2">全{basicsArticles.length}記事</h2>
              <p className="text-warm-500 text-sm font-light">ピラティスの基本を学ぶ記事一覧</p>
            </div>

            {basicsArticles.length === 0 ? (
              <p className="text-warm-400 text-center py-12">現在、記事を準備中です。</p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {basicsArticles.map((article) => {
                  const slug = article.frontmatter.slug
                  
                  return (
                    <Link key={slug} href={`/articles/${slug}/`} className="group">
                      <div className="card-hover bg-white border border-warm-100 overflow-hidden h-full flex flex-col">
                        <div className="aspect-[4/3] overflow-hidden">
                          <img 
                            src="/images/pilates2.webp" 
                            alt={article.frontmatter.title}
                            className="w-full h-full img-cover group-hover:scale-105 transition-transform duration-700" 
                            width="400" 
                            height="300" 
                            loading="lazy" 
                          />
                        </div>
                        <div className="p-6 flex-1 flex flex-col">
                          <div className="flex items-center gap-3 mb-4">
                            <span className="text-warm-400 text-[10px] uppercase tracking-[0.2em] font-medium border border-warm-200 px-3 py-1">
                              基礎知識
                            </span>
                            <time dateTime={article.frontmatter.publishedAt} className="text-warm-300 text-xs">
                              {new Date(article.frontmatter.publishedAt).toLocaleDateString('ja-JP', {
                                year: 'numeric',
                                month: '2-digit',
                                day: '2-digit',
                              }).replace(/\//g, '.')}
                            </time>
                          </div>
                          <h3 className="text-base font-medium text-warm-800 leading-relaxed group-hover:text-warm-600 transition-colors mb-3 flex-1">
                            {article.frontmatter.title}
                          </h3>
                          <p className="text-warm-400 text-sm leading-relaxed font-light line-clamp-2">
                            {article.frontmatter.description}
                          </p>
                        </div>
                      </div>
                    </Link>
                  )
                })}
              </div>
            )}
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 md:py-20 bg-warm-50">
          <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
            <h2 className="text-2xl md:text-3xl font-light text-warm-900 mb-4 tracking-tight">
              体験レッスンのご案内
            </h2>
            <p className="text-warm-600 mb-8 font-light leading-relaxed">
              初回限定の体験レッスンで、ご自身に合ったスタジオをお探しください。
            </p>
            <Link 
              href="/#studios" 
              className="inline-block bg-warm-800 text-white px-10 py-4 text-xs font-medium uppercase tracking-[0.15em] hover:bg-warm-900 transition-all"
            >
              おすすめスタジオを見る
            </Link>
          </div>
        </section>

        {/* AIスタジオ相談（遅延ロード埋め込み） */}
        <ConsultantSection />
      </main>

      <SiteFooter />
      <Script src="https://unpkg.com/lucide@latest" strategy="lazyOnload" />
    </>
  )
}

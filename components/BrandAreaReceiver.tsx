import Link from "next/link";
import { siblingStorePages } from "@/lib/storePages"
import { Navigation } from "@/components/Navigation";
import { SiteFooter } from "@/components/SiteFooter";
import { FAQSchema } from "@/components/FAQSchema";
import { BreadcrumbSchema } from "@/components/BreadcrumbSchema";
import { getBrand } from "@/data/brands";
import type { BdcStore } from "@/data/bdc-stores";
import { STUDIO_REVIEWS } from "@/data/studio-reviews";
import { STORE_REVIEW_SPLIT } from "@/data/store-review-split";
import { brandSlugOf } from "@/lib/brandLink";
import { OfficialCaptureFigure } from "@/components/OfficialCaptureFigure";
import { StoreFactsSection } from "@/components/StoreFactsSection";
import { StoreAccessSection } from "@/components/StoreAccessSection";
import { STORE_PILOT } from "@/data/store-pilot-202612";
import { storePageOf } from "@/lib/storePages";

// ブランド×エリア受け皿。指名クエリ「{ブランド} ピラティス {エリア}」の受け皿。
// 実店舗データ（brands-aggregate.json一致）＋ブランド編集データ＋ブランド/エリアへの三角リンク。
// brandSlug でBDC以外のブランド（club-pilates等）にも汎用対応。
// 月表記は、中身を公式と照合して直した店舗だけ手で進める（2027-01-01 変更: ビルド日の自動表記だと、確認していない頁まで新しい月に見えるため）
const MONTH_DEFAULT = "2026年12月";
const MONTH_CHECKED: Record<string, string> = {
  "rintosull-oji": "2027年1月",
  "rintosull-honatsugi": "2027年1月",
  "rintosull-katsura": "2027年1月",
  "club-pilates-toyosu": "2027年1月",
  "club-pilates-kagurazaka": "2027年1月",
};
const LABEL_GEO = "2026年12月15日・17日"

export function BrandAreaReceiver({ store, brandSlug = "bdc" }: { store: BdcStore; brandSlug?: string }) {
  /* 店舗名で口コミ要約を引く。無い店舗では何も出さない（別の店の要約を出さないため）。
     ⚠️ 要約は編集部が書いたもので、口コミ本文の転載ではない。出典リンクを必ず添える。 */
  /* ⚠️ 掲載名と要約データのキーは表記ゆれがある（「Pilates Mee大井町店」と「Pilates Mee 大井町店」等）。
     完全一致で引けないときだけ、空白を無視した一致で拾う。それでも無ければ何も出さない。 */
  const norm = (s: string) => s.replace(/[\s　]/g, "").replace(/（[^）]*）/g, "");
  const rev =
    STUDIO_REVIEWS[store.storeName] ??
    Object.values(STUDIO_REVIEWS).find((r) => norm(r.name) === norm(store.storeName));
  const reviewSplit = store.reviewSplit ?? STORE_REVIEW_SPLIT[store.urlSlug];
  const brand = getBrand(brandSlug);
  const brandName = brand?.name ?? brandSlug.toUpperCase();
  const brandHref = `/brands/${brandSlug}/`;
  /* 別業態（例: Pilates Mee Life）の説明は、その業態でない店舗のページでは出さない（2026-10-09 Pilates Mee大井町店・クライアント指示） */
  const sub = brand?.subBrandWord;
  const dropSub = !!sub && !store.storeName.includes(sub.replace(/^.*\s/, ""));
  const intro = (brand?.intro ?? [])
    .map((p) => (dropSub ? p.split(/(?<=。)/).filter((x) => !x.includes(sub!)).join("") : p))
    .filter((p) => p.trim());
  const brandFaq = (brand?.faq ?? []).filter((f) => !(dropSub && (f.q.includes(sub!) || f.a.includes(sub!))));
  const noCampaign = brand?.noCampaignWording === true;
  /* ブランド全体の口コミ集約（親ページ #reviews）への導線用の実数（2026-10-14: 「BDC 口コミ」の着地が店舗ページ止まりだったため、
     店舗の口コミ要約の直後から親ページの全店舗集約へ誘導する。数え方は BrandReviewDigest と同じ＝cid で1店舗） */
  const brandRevSeen = new Set<string>();
  const brandRevRows = Object.values(STUDIO_REVIEWS).filter((r) => {
    const place = r.mapsUri.match(/cid=(\d+)/)?.[1] ?? r.mapsUri;
    if (brandSlugOf(r.name) !== brandSlug || brandRevSeen.has(place)) return false;
    brandRevSeen.add(place);
    return true;
  });
  const brandRevTotal = brandRevRows.reduce((n, r) => n + r.userRatings, 0);

  /* 2026-12-15 店舗ページ改善パイロット（data/store-pilot-202612.ts に有る5店だけ）。
     実際の確認日・Googleの評価（当日取得）・公式の最寄駅・周辺スタジオ比較を出し、ブランド共通の文は要約＋リンクにする。
     STORE_PILOT に無い店舗の表示は従来どおり。 */
  const pilot = STORE_PILOT[store.urlSlug];
  const pageUrl = `https://biyori-pilates.com/brands/${store.urlSlug}/`;
  /* 評価が取れない店（Google の照合先が無い）は rating 無し。地図リンクは住所の検索にする */
  const pilotMapsUri = pilot ? (pilot.rating?.mapsUri ?? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(store.address)}`) : "";

  const faqs = pilot
    ? [
        {
          q: `${store.storeName}の体験レッスンはありますか？`,
          a: `公式の店舗ページ（${pilot.officialCheckedAt}確認）では、${store.trial}と案内されています。体験の空き状況は公式サイトでご確認ください。`,
        },
        {
          q: `${store.storeName}へのアクセスは？`,
          a: `公式の最寄駅欄では、${pilot.stations.map((x) => `${x.station} ${x.walk}`).join("、")}です。所在地は${store.address}です。`,
        },
        {
          q: `${store.storeName}の営業時間と定休日は？`,
          a: `公式の店舗ページ（${pilot.officialCheckedAt}確認）では、営業時間は${pilot.hours}、定休日は${pilot.closed}です。`,
        },
      ]
    : [
        {
          q: `${brandName} ${store.areaQuery}の体験レッスンはありますか？`,
          a: `${store.storeName}では${store.trial}の掲載例があります。体験の空き状況・最新の料金は公式サイトでご確認ください。`,
        },
        {
          q: `${brandName} ${store.areaQuery}へのアクセスは？`,
          a: `${store.access}です。${store.addressIsVague ? "詳細な所在地は公式サイトでご確認ください。" : `所在地は${store.address}です。`}`,
        },
        ...brandFaq,
      ];

  const localLd = {
    "@context": "https://schema.org",
    "@type": ["HealthClub", "LocalBusiness"],
    ...(pilot ? { "@id": `${pageUrl}#store` } : {}),
    name: store.storeName,
    url: pageUrl,
    ...(store.addressIsVague
      ? { areaServed: store.prefecture ? `${store.areaQuery}（${store.prefecture}）` : store.areaQuery }
      : { address: { "@type": "PostalAddress", streetAddress: store.address, addressCountry: "JP" } }),
    parentOrganization: { "@type": "Organization", name: brandName },
    /* ⚠️ AggregateRating / Review は入れない（第三者サイトの評価を自サイトの構造化データにしない） */
    ...(pilot
      ? {
          ...(pilot.geo ? { geo: { "@type": "GeoCoordinates", latitude: pilot.geo.latitude, longitude: pilot.geo.longitude } } : {}),
          telephone: pilot.telephone,
          openingHours: pilot.openingHoursLd,
          ...(store.officialStoreUrl ? { sameAs: [store.officialStoreUrl] } : {}),
          image: `https://biyori-pilates.com/images/official/${store.urlSlug}.webp`,
        }
      : {}),
  };
  const pageLd = pilot
    ? {
        "@context": "https://schema.org",
        "@type": "WebPage",
        url: pageUrl,
        name: `${pilot.titleName}の口コミ・評判と料金`,
        dateModified: pilot.updatedAt,
        about: { "@id": `${pageUrl}#store` },
      }
    : null;

  return (
    <>
      <Navigation />
      <FAQSchema faqs={faqs.map((f) => ({ question: f.q, answer: f.a }))} />
      <BreadcrumbSchema
        items={[
          { name: "ホーム", url: "https://biyori-pilates.com/" },
          { name: "ブランド一覧", url: "https://biyori-pilates.com/brands/" },
          { name: brandName, url: `https://biyori-pilates.com${brandHref}` },
          { name: `${store.areaQuery}`, url: `https://biyori-pilates.com/brands/${store.urlSlug}/` },
        ]}
      />
      <main className="bg-warm-50 min-h-screen pt-24 pb-16">
        <div className="max-w-4xl mx-auto px-5">
          <nav className="text-xs text-warm-500 mb-6">
            <Link href="/" className="hover:text-warm-800">ホーム</Link>
            <span className="mx-2">›</span>
            <Link href="/brands/" className="hover:text-warm-800">ブランド一覧</Link>
            <span className="mx-2">›</span>
            <Link href={brandHref} className="hover:text-warm-800">{brandName}</Link>
            <span className="mx-2">›</span>
            <span className="text-warm-800">{store.areaQuery}</span>
          </nav>

          <p className="section-en text-warm-400 mb-2 font-medium">Brand × Area</p>
          {pilot ? (
            <>
              <h1 className="text-2xl md:text-3xl font-light text-warm-900 tracking-tight mb-3">
                {pilot.titleName}の口コミ・評判と料金
              </h1>
              <p className="text-sm text-warm-600 mb-2">
                更新日：<time dateTime={pilot.updatedAt}>{pilot.updatedAtLabel}</time>
                <span className="text-xs text-warm-500">{pilot.rating ? "（公式の店舗ページとGoogleマップの評価を確認した日）" : "（公式の店舗ページを確認した日）"}</span>
              </p>
              {pilot.rating ? (
              <p className="text-sm text-warm-800 mb-6">
                Googleマップの評価：★{pilot.rating.value.toFixed(1)}（{pilot.rating.count.toLocaleString()}件・{pilot.rating.fetchedAt}取得）{" "}
                <a href={pilot.rating.mapsUri} target="_blank" rel="noopener noreferrer" className="text-xs underline decoration-warm-300 hover:text-warm-900">
                  Googleマップで見る
                </a>
              </p>
              ) : <div className="mb-6" />}
            </>
          ) : (
          <h1 className="text-2xl md:text-3xl font-light text-warm-900 tracking-tight mb-3">
            {store.h1Text ?? <>{store.areaQuery}の{brandName}{store.nameAlias ? `（${store.nameAlias}）` : ""}｜{store.h1Words ?? ""}料金・体験・{store.hours ? "営業時間・" : ""}アクセス</>}
            <span className="block text-base text-warm-500 mt-2 font-light">
              マシンピラティス専門「{store.storeName}」の情報を当サイトの掲載データにもとづいて掲載しています{`【${MONTH_CHECKED[store.urlSlug] ?? MONTH_DEFAULT}】`}
            </span>
          </h1>
          )}

          {store.areaNote && (
            <p className="border border-warm-300 bg-warm-50 px-4 py-3 text-sm text-warm-800 leading-relaxed mb-6">
              🔀 {store.areaNote}<Link href={`/area/${store.areaSlug}/`} className="underline decoration-warm-400 hover:text-warm-900 font-medium">{store.areaLabel}のピラティス比較</Link>をご覧ください。
            </p>
          )}

          {store.quickAnswer && store.quickAnswer.length > 0 && (
            <section className="bg-white border-l-4 border-warm-700 border-y border-r border-warm-200 p-5 mb-6" aria-label={`${store.storeName}の要点`}>
              <h2 className="text-base font-medium text-warm-900 mb-3">{store.storeName}の要点（結論）</h2>
              <dl className="space-y-2">
                {store.quickAnswer.map((x) => (
                  <div key={x.label} className="grid grid-cols-[4.5rem_1fr] gap-3 text-sm leading-relaxed">
                    <dt className="font-medium text-warm-800">{x.label}</dt>
                    <dd className="text-warm-700 font-light">{x.text}</dd>
                  </div>
                ))}
              </dl>
              {store.officialStoreUrl && (
                <p className="text-[11px] text-warm-400 mt-3 leading-relaxed">
                  出典：<a href={store.officialStoreUrl} target="_blank" rel="noopener noreferrer" className="underline decoration-warm-300 hover:text-warm-800">公式の店舗ページ</a>
                  {store.checkedAt ? `（${store.checkedAt}確認）` : ""}
                </p>
              )}
            </section>
          )}

          <OfficialCaptureFigure slug={store.urlSlug} />

          {pilot ? (
          <div className="border border-warm-300 bg-warm-50 px-4 py-3 mb-8 text-sm text-warm-800">
            🔀 このページは{store.storeName}の情報です。{brandName}全体の料金表・全店舗の口コミのまとめは{" "}
            <Link href={brandHref} className="underline decoration-warm-400 hover:text-warm-900 font-medium">{brandName}のブランドガイド</Link>
            に掲載しています。
          </div>
          ) : (
          <div className="border border-warm-300 bg-warm-50 px-4 py-3 mb-8 text-sm text-warm-800">
            🔀 {brandName}全体の<strong>料金プラン・口コミ・全店舗一覧</strong>をお探しの方は{" "}
            <Link href={brandHref} className="underline decoration-warm-400 hover:text-warm-900 font-medium">{brandName}のブランドガイド</Link>
            {" "}をご覧ください（このページは{store.areaQuery}店の情報です）。
            {/* 2026-10-27 自社カニバリ「bdc ピラティス 口コミ／料金」: ブランド語の主ページは /brands/bdc/。店舗ページからは口コミ・料金の全体像を主ページへ送る */}
            {brandSlug === "bdc" && (
              <>
                {" "}全店舗の口コミの傾向は
                <Link href={`${brandHref}#reviews`} className="underline decoration-warm-400 hover:text-warm-900">BDC PILATESの口コミ・評判（全店舗のまとめ）</Link>
                、月額の料金表は
                <Link href={brandHref} className="underline decoration-warm-400 hover:text-warm-900">BDC PILATESの料金プラン</Link>
                にまとめています。
              </>
            )}
            {/* 2026-10-28 自社カニバリ「シルク ピラティス 料金」: 料金語の主ページは /brands/the-silk/（エリアA/Bの料金表）。店舗ページからは料金・口コミの全体像を主ページへ送る */}
            {brandSlug === "the-silk" && (
              <>
                {" "}the SILKの月額は店舗の<strong>エリア区分（A／B）</strong>で異なります。全プランの料金表（エリアA・B・パーソナル・施設利用料）は
                <Link href={brandHref} className="underline decoration-warm-400 hover:text-warm-900">the SILKの料金プラン（全店舗共通の料金表）</Link>
                、全店舗の口コミの傾向は
                <Link href={`${brandHref}#reviews`} className="underline decoration-warm-400 hover:text-warm-900">the SILKの口コミ・評判（全店舗のまとめ）</Link>
                にまとめています。
              </>
            )}
          </div>
          )}

          {/* 結論ボックス */}
          <section className="bg-white border border-warm-200 p-6 mb-10">
            <p className="text-xs font-medium text-warm-400 uppercase tracking-[0.15em] mb-3">店舗情報の概要</p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
              <div>
                <p className="text-lg font-light text-warm-900">{store.price.split("〜")[0]}〜</p>
                <p className="text-xs text-warm-500 mt-1">掲載プラン</p>
              </div>
              <div>
                <p className="text-lg font-light text-warm-900">{store.trial.replace("体験レッスン", "").trim()}</p>
                <p className="text-xs text-warm-500 mt-1">体験レッスン</p>
              </div>
              <div>
                <p className="text-lg font-light text-warm-900">
                  {pilot?.rating ? `★${pilot.rating.value.toFixed(1)}` : pilot ? "—" : rev ? `★${rev.rating}` : store.rating ? `★${store.rating.toFixed(1)}` : "—"}
                </p>
                <p className="text-xs text-warm-500 mt-1">
                  {pilot?.rating ? `Googleマップの評価（${pilot.rating.count.toLocaleString()}件・${pilot.rating.fetchedAt}取得）` : pilot ? "評価情報なし" : rev ? `Googleの評価（${rev.userRatings}件）` : store.rating ? "掲載時点の評価" : "評価情報なし"}
                </p>
              </div>
              <div>
                <p className="text-lg font-light text-warm-900">{store.areaLabel}</p>
                <p className="text-xs text-warm-500 mt-1">エリア</p>
              </div>
            </div>
          </section>

          {/* 口コミ要約（Googleの口コミをもとにした編集部の要約＋出典リンク。本文は転載しない） */}
          {rev && (
            <section className="mb-10">
              <h2 className="text-xl font-light text-warm-900 border-b border-warm-200 pb-2 mb-4">
                {store.storeName}の口コミ・評判
              </h2>
              <div className="bg-warm-50 border border-warm-200 rounded-lg p-5">
                {pilot?.rating ? (
                  <>
                    <p className="text-sm text-warm-800">
                      Googleマップの評価：<span className="font-bold text-warm-900">★{pilot.rating.value.toFixed(1)}</span>（{pilot.rating.count.toLocaleString()}件・{pilot.rating.fetchedAt}取得）{" "}
                      <a href={pilot.rating.mapsUri} target="_blank" rel="noopener noreferrer" className="text-xs underline decoration-warm-300 hover:text-warm-900">Googleマップで見る</a>
                    </p>
                    <h3 className="text-sm font-medium text-warm-900 mt-4">
                      Googleマップに表示された口コミ5件の要約（取得日 {rev.fetchedAt.replace(/^(\d{4})-(\d{2})-(\d{2})$/, (_, y, m, d) => `${y}年${Number(m)}月${Number(d)}日`)}）
                    </h3>
                  </>
                ) : (
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-sm font-bold text-warm-800">Googleの評価</span>
                  <span className="text-sm font-bold text-warm-900">★{rev.rating}</span>
                  <span className="text-xs text-warm-600">（{rev.userRatings}件）</span>
                </div>
                )}
                {reviewSplit ? (
                  <div className="mt-4 grid gap-4 md:grid-cols-2">
                    <div className="bg-white border border-warm-200 p-4">
                      <h3 className="text-sm font-medium text-warm-900 mb-2">評価されている点</h3>
                      <ul className="space-y-2 text-sm text-warm-700 leading-relaxed list-disc pl-5">
                        {reviewSplit.good.map((t) => <li key={t}>{t}</li>)}
                      </ul>
                    </div>
                    <div className="bg-white border border-warm-200 p-4">
                      <h3 className="text-sm font-medium text-warm-900 mb-2">気になる点</h3>
                      <ul className="space-y-2 text-sm text-warm-700 leading-relaxed list-disc pl-5">
                        {reviewSplit.concerns.map((t) => <li key={t}>{t}</li>)}
                      </ul>
                    </div>
                  </div>
                ) : (
                  <p className="text-sm text-warm-700 mt-3 leading-relaxed">{rev.summary}</p>
                )}
                <p className="text-[11px] text-warm-500 mt-3">
                  {reviewSplit && <>{reviewSplit.basis}{" "}</>}
                  {pilot?.rating ? (
                    <>評価と件数は{pilot.rating.fetchedAt}の取得値です。要約は編集部が作成したもので、口コミ本文は転載していません。</>
                  ) : (
                    <>Googleマップに投稿された口コミをもとに、編集部が要約したものです（{rev.fetchedAt}時点）。</>
                  )}{" "}
                  {!pilot?.rating && <>口コミ本文は転載していません。{" "}</>}
                  <a href={rev.mapsUri} target="_blank" rel="noopener noreferrer" className="underline hover:text-warm-700">
                    出典：Googleマップの口コミを見る
                  </a>
                </p>
              </div>
              {brandRevRows.length >= 3 && (
                <p className="mt-4 border border-warm-300 bg-white px-4 py-3 text-sm text-warm-800 leading-relaxed">
                  {brandName}全体の口コミの傾向は、こちらをご覧ください →{" "}
                  <Link href={`${brandHref}#reviews`} className="underline decoration-warm-400 hover:text-warm-900 font-medium">
                    {brandName}の口コミ・評判まとめ（Googleマップ{brandRevRows.length}店舗・{brandRevTotal.toLocaleString()}件の要約{brand?.reviewThemes ? "と、口コミに多いテーマ・注意点" : ""}）
                  </Link>
                </p>
              )}
            </section>
          )}

          {/* 公式の店舗ページに掲載されている会員の声（原文の一部を引用・出典リンク付き）と口コミの傾向（2026-10-21） */}
          {store.officialVoices && store.officialVoices.length > 0 && (
            <section className="mb-10" id="official-voices">
              <h2 className="text-xl font-light text-warm-900 border-b border-warm-200 pb-2 mb-4">
                {store.storeName}の会員の声（公式の店舗ページから引用）
              </h2>
              <div className="space-y-3">
                {store.officialVoices.map((v) => (
                  <figure key={v.text} className="bg-white border border-warm-200 p-4">
                    <blockquote className="text-sm text-warm-700 font-light leading-relaxed">「{v.text}」</blockquote>
                    <figcaption className="mt-2 text-[11px] text-warm-500">掲載日 {v.date}</figcaption>
                  </figure>
                ))}
              </div>
              <p className="text-[11px] text-warm-500 mt-3 leading-relaxed">
                出典:{" "}
                {store.officialStoreUrl ? (
                  <a href={`${store.officialStoreUrl}#member-voices`} target="_blank" rel="noopener noreferrer" className="underline decoration-warm-300 hover:text-warm-700">
                    {store.officialVoicesLabel ?? "公式の店舗ページ"}
                  </a>
                ) : (store.officialVoicesLabel ?? "公式の店舗ページ")}
                {store.checkedAt ? `（${store.checkedAt}確認）` : ""}。原文の一部をそのまま引用しています。公式サイトに掲載された声のため、良い内容に偏る可能性があります。感じ方には個人差があります。
              </p>
              {store.reviewTrend && store.reviewTrend.length > 0 && (
                <div className="mt-5 bg-warm-50 border border-warm-200 p-5">
                  <p className="text-sm font-medium text-warm-900 mb-2">{store.storeName}の口コミの傾向</p>
                  <ul className="space-y-2 text-sm text-warm-700 leading-relaxed font-light list-disc pl-5">
                    {store.reviewTrend.map((t) => <li key={t}>{t}</li>)}
                  </ul>
                </div>
              )}
            </section>
          )}

          {/* 店舗情報 */}
          <section className="mb-10">
            <h2 className="text-xl font-light text-warm-900 border-b border-warm-200 pb-2 mb-4">{store.storeName}の基本情報</h2>
            <div className="bg-white border border-warm-200 overflow-x-auto">
              <table className="w-full text-sm">
                <tbody>
                  <tr className="border-b border-warm-100"><th className="px-4 py-3 text-left text-warm-500 font-medium whitespace-nowrap w-28">店舗</th><td className="px-4 py-3 text-warm-800">{store.storeName}</td></tr>
                  <tr className="border-b border-warm-100"><th className="px-4 py-3 text-left text-warm-500 font-medium">所在地</th><td className="px-4 py-3 text-warm-800">{store.address}</td></tr>
                  <tr className="border-b border-warm-100"><th className="px-4 py-3 text-left text-warm-500 font-medium">アクセス</th><td className="px-4 py-3 text-warm-800">{store.access}</td></tr>
                  <tr className="border-b border-warm-100"><th className="px-4 py-3 text-left text-warm-500 font-medium">料金</th><td className="px-4 py-3 text-warm-800">{store.priceList && store.priceList.length > 0 ? (<ul className="space-y-1">{store.priceList.map((line) => <li key={line}>{line}</li>)}</ul>) : store.price}</td></tr>
                  <tr className="border-b border-warm-100"><th className="px-4 py-3 text-left text-warm-500 font-medium">体験</th><td className="px-4 py-3 text-warm-800">{store.trial}</td></tr>
                  {store.hours && <tr className="border-b border-warm-100"><th className="px-4 py-3 text-left text-warm-500 font-medium">営業時間</th><td className="px-4 py-3 text-warm-800">{store.hours}</td></tr>}
                  {store.closed && <tr className="border-b border-warm-100"><th className="px-4 py-3 text-left text-warm-500 font-medium">定休日</th><td className="px-4 py-3 text-warm-800">{store.closed}</td></tr>}
                  {pilot && <tr className="border-b border-warm-100"><th className="px-4 py-3 text-left text-warm-500 font-medium">電話番号</th><td className="px-4 py-3 text-warm-800">{pilot.telephone}（公式の店舗ページの表記）</td></tr>}
                  {store.studioType && <tr className="border-b border-warm-100"><th className="px-4 py-3 text-left text-warm-500 font-medium">種別</th><td className="px-4 py-3 text-warm-800">{store.studioType}</td></tr>}
                </tbody>
              </table>
            </div>
            {store.storeNotes && store.storeNotes.length > 0 && (
              <ul className="mt-4 space-y-2 text-sm text-warm-700 leading-relaxed font-light list-disc pl-5">
                {store.storeNotes.map((n) => <li key={n}>{n}</li>)}
              </ul>
            )}
            {store.officialStoreUrl && (
              <p className="text-xs text-warm-600 mt-3 leading-relaxed">
                所在地・アクセス・営業時間・料金・体験は{" "}
                <a href={store.officialStoreUrl} target="_blank" rel="noopener noreferrer" className="underline decoration-warm-300 hover:text-warm-800">公式の店舗ページ</a>
                {store.checkedAt ? `の表記です（${store.checkedAt}確認）。` : "の表記です。"}
              </p>
            )}
            <p className="text-[11px] text-warm-400 mt-3 leading-relaxed">
              ※料金・体験条件は当サイト掲載時点の情報であり、金額を保証するものではありません。{noCampaign ? "最新の料金・空き状況は公式サイトでご確認ください。" : "最新の料金・空き状況・キャンペーンは公式サイトでご確認ください。"}
              {store.addressIsVague && "所在地の詳細は公式サイトでご確認ください。"}
              {brand?.officialRef && (
                <>
                  {" "}情報引用元:{" "}
                  <a href={brand.officialRef.url} target="_blank" rel="noopener noreferrer" className="underline decoration-warm-300 hover:text-warm-700">
                    {brand.officialRef.label}
                  </a>
                </>
              )}
            </p>
          </section>

          {/* store-cta-202609
              ⚠️ 店舗ページには公式サイトへの導線が1本も無かった（2026-09-15実測）。
                 情報引用元のテキストリンクしか無く、送客もアフィリエイト計測もできていなかった。
                 ブランド共通のCTA（提携ブランドはアフィリエイトURL）をここに置く。
              ⚠️ 情報引用元（officialRef）は公式URLのまま別に残す。引用元をアフィリにしない。 */}
          {brand?.ctaUrl && (
            <section className="mb-10 bg-white border border-warm-200 p-6 text-center">
              <p className="text-sm text-warm-700 font-light mb-4 leading-relaxed">
                {store.storeName}の体験レッスンの空き状況{noCampaign ? "" : "・最新のキャンペーン"}は、公式サイトでご確認ください。
              </p>
              <a
                href={brand.ctaUrl}
                target="_blank"
                rel={brand.isPartner ? "noopener noreferrer sponsored" : "noopener noreferrer"}
                className="inline-block border border-warm-800 bg-warm-800 text-white px-8 py-3 text-xs font-medium uppercase tracking-[0.15em] hover:bg-warm-900 transition-all"
              >
                {brand.ctaLabel ?? "公式サイトを見る"}
              </a>
              {brand.isPartner && (
                <p className="text-[10px] text-warm-400 mt-3">［PR］当サイトはアフィリエイトプログラムを利用しています</p>
              )}
              {/* eslint-disable @next/next/no-img-element */}
              {brand.ctaUrl.includes("T98993.1.K142573W") && (
                <img src="https://t.felmat.net/fmimp/T98993.K142573W.U1357808" width={1} height={1} alt="" style={{ border: "none" }} />
              )}
              {brand.ctaUrl.includes("X10489B.1.E162842X") && (
                <img src="https://t.felmat.net/fmimp/X10489B.E162842X.U1357808" width={1} height={1} alt="" style={{ border: "none" }} />
              )}
              {brand.ctaUrl.includes("F10273P.1.9146255O") && (
                <img src="https://t.felmat.net/fmimp/F10273P.9146255O.U1357808" width={1} height={1} alt="" style={{ border: "none" }} />
              )}
              {brand.ctaUrl.includes("J11817X.1.B1620582") && (
                <img src="https://t.felmat.net/fmimp/J11817X.B1620582.U1357808" width={1} height={1} alt="" style={{ border: "none" }} />
              )}
              {brand.ctaUrl.includes("Z11979O.1.Z164554L") && (
                <img src="https://t.felmat.net/fmimp/Z11979O.Z164554L.U1357808" width={1} height={1} alt="" style={{ border: "none" }} />
              )}
              {brand.ctaUrl.includes("p_id=4728&pc_id=12432&pl_id=62359") && (
                <img src="https://i.moshimo.com/af/i/impression?a_id=5805739&p_id=4728&pc_id=12432&pl_id=62359" width={1} height={1} alt="" style={{ border: "none" }} loading="lazy" />
              )}
              {brand.ctaUrl.includes("pl_id=75683") && (
                <img src="https://i.moshimo.com/af/i/impression?a_id=5718892&p_id=5919&pc_id=16494&pl_id=75683" width={1} height={1} alt="" style={{ border: "none" }} loading="lazy" />
              )}
              {brand.ctaUrl.includes("pl_id=40590") && (
                <img src="https://i.moshimo.com/af/i/impression?a_id=5719218&p_id=3095&pc_id=7153&pl_id=40590" width={1} height={1} alt="" style={{ border: "none" }} loading="lazy" />
              )}
              {brand.ctaUrl.includes("a=O11543l-G384824n") && (
                <img src="https://t.afi-b.com/lead/O11543l/E9887623/G384824n" width={1} height={1} alt="" style={{ border: "none" }} />
              )}
              {brand.ctaUrl.includes("a=T15562j-7505717Y") && (
                <img src="https://t.afi-b.com/lead/T15562j/E9887623/7505717Y" width={1} height={1} alt="" style={{ border: "none" }} />
              )}
              {brand.ctaUrl.includes("a=H16011O-W518522Z") && (
                <img src="https://t.afi-b.com/lead/H16011O/E9887623/W518522Z" width={1} height={1} alt="" style={{ border: "none" }} />
              )}
              {/* eslint-enable @next/next/no-img-element */}
            </section>
          )}

          {pilot ? (
            <>
              {/* パイロット: ブランド共通の料金表・規定・体験の流れ・ブランド紹介は要約＋リンク（同じ文が全店舗に並ぶのを避ける） */}
              <section className="mb-10" id="brand-common">
                <h2 className="text-xl font-light text-warm-900 border-b border-warm-200 pb-2 mb-4">{brandName}の全店舗に共通する内容</h2>
                <p className="text-sm text-warm-700 leading-relaxed font-light">
                  {pilot.personalOnly ? (
                    <>
                      {store.storeName}はパーソナルレッスン（マンツーマン）の店舗で、料金と体験は上の基本情報のとおりです。入会や予約・キャンセル・退会・休会の規定は、当サイトでは{" "}
                      <Link href={brandHref} className="underline decoration-warm-300 hover:text-warm-900">{brandName}のブランドガイド</Link>
                      にまとめています。規定の原文は{" "}
                      <a href="https://the-silk.co.jp/rule/" target="_blank" rel="noopener noreferrer" className="underline decoration-warm-300 hover:text-warm-900">公式の会員規約</a>
                      でご確認ください。
                    </>
                  ) : (
                    <>
                  {store.storeName}の月会費は上の基本情報のとおりです。入会時の費用、予約・キャンセル・退会・休会の規定、体験レッスンの流れは全店舗で共通のため、当サイトでは{" "}
                  <Link href={brandHref} className="underline decoration-warm-300 hover:text-warm-900">{brandName}のブランドガイド</Link>
                  にまとめています。規定の原文は{" "}
                  <a href="https://the-silk.co.jp/rule/" target="_blank" rel="noopener noreferrer" className="underline decoration-warm-300 hover:text-warm-900">公式の会員規約</a>
                  、体験の内容は{" "}
                  <a href="https://the-silk.co.jp/trial/" target="_blank" rel="noopener noreferrer" className="underline decoration-warm-300 hover:text-warm-900">公式の体験レッスンページ</a>
                  でご確認ください。
                    </>
                  )}
                </p>
              </section>

              {/* パイロット: 駅からのアクセス（公式の最寄駅欄の表記のみ。道順は公式に記載が無いため書かない） */}
              <section className="mb-10" id="store-access">
                <h2 className="text-xl font-light text-warm-900 border-b border-warm-200 pb-2 mb-4">{store.storeName}への駅からのアクセス</h2>
                <div className="bg-white border border-warm-200 overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-warm-200 bg-warm-50">
                        <th className="px-4 py-2 text-left text-warm-600 font-medium">最寄駅（公式の表記）</th>
                        <th className="px-4 py-2 text-left text-warm-600 font-medium whitespace-nowrap">駅から</th>
                      </tr>
                    </thead>
                    <tbody>
                      {pilot.stations.map((x) => (
                        <tr key={x.station} className="border-b border-warm-100 last:border-0">
                          <td className="px-4 py-2 text-warm-800">{x.station}</td>
                          <td className="px-4 py-2 text-warm-800 whitespace-nowrap">{x.walk}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <ul className="mt-4 space-y-2 text-sm text-warm-700 leading-relaxed font-light list-disc pl-5">
                  {pilot.accessNotes.map((n) => <li key={n}>{n}</li>)}
                </ul>
                <p className="text-xs text-warm-600 mt-3 leading-relaxed">
                  駅からの道順は公式の店舗ページに記載が無いため、当サイトでは掲載していません。地図は{" "}
                  <a href={pilotMapsUri} target="_blank" rel="noopener noreferrer" className="underline decoration-warm-300 hover:text-warm-900">Googleマップ</a>
                  でご確認ください。駐車場の記載も公式の店舗ページにありません。
                </p>
                <p className="text-[11px] text-warm-500 mt-2">
                  出典：{store.officialStoreUrl ? <a href={store.officialStoreUrl} target="_blank" rel="noopener noreferrer" className="underline decoration-warm-300 hover:text-warm-800">公式の店舗ページ</a> : "公式の店舗ページ"}（{pilot.officialCheckedAt}確認）
                </p>
              </section>

              <section className="mb-10" id="store-intro">
                <h2 className="text-xl font-light text-warm-900 border-b border-warm-200 pb-2 mb-4">{store.storeName}の特徴（公式の店舗紹介から）</h2>
                <ul className="space-y-2 text-sm text-warm-700 leading-relaxed font-light list-disc pl-5">
                  {pilot.storeIntro.map((n) => <li key={n}>{n}</li>)}
                </ul>
                <p className="text-[11px] text-warm-500 mt-2">公式の店舗ページの紹介文を当サイトで要約しています（{pilot.officialCheckedAt}確認）。</p>
              </section>

              {/* パイロット: 周辺スタジオとの比較（当サイトのエリアページの掲載データ。計測リンクは置かない） */}
              <section className="mb-10" id="nearby-compare">
                <h2 className="text-xl font-light text-warm-900 border-b border-warm-200 pb-2 mb-4">{store.storeName}と周辺スタジオの比較</h2>
                <p className="text-sm text-warm-700 leading-relaxed mb-4 font-light">
                  {`${pilot.compareAreaLabel}エリアで当サイトが掲載しているスタジオのうち${pilot.compare.length}件と、料金・体験・アクセスを並べています。`}レッスン形式（グループ／マンツーマン）が異なるため、料金は単純に比べられません。
                </p>
                <div className="bg-white border border-warm-200 overflow-x-auto">
                  <table className="w-full text-sm min-w-[640px]">
                    <thead>
                      <tr className="border-b border-warm-200 bg-warm-50">
                        <th className="px-3 py-2 text-left text-warm-600 font-medium">スタジオ</th>
                        <th className="px-3 py-2 text-left text-warm-600 font-medium">形式</th>
                        <th className="px-3 py-2 text-left text-warm-600 font-medium">料金</th>
                        <th className="px-3 py-2 text-left text-warm-600 font-medium">体験</th>
                        <th className="px-3 py-2 text-left text-warm-600 font-medium">アクセス</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="border-b border-warm-100 bg-warm-50/50">
                        <td className="px-3 py-2 text-warm-900 font-medium">{store.storeName}（このページ）</td>
                        <td className="px-3 py-2 text-warm-800">{pilot.ownKind ?? "女性限定・マシンのグループレッスン"}</td>
                        <td className="px-3 py-2 text-warm-800">{store.price}</td>
                        <td className="px-3 py-2 text-warm-800">{store.trial}</td>
                        <td className="px-3 py-2 text-warm-800">{store.access}<span className="block text-[11px] text-warm-500">公式 {pilot.officialCheckedAt}確認</span></td>
                      </tr>
                      {pilot.compare.map((c) => {
                        const sp = storePageOf(c.name);
                        return (
                          <tr key={c.name} className="border-b border-warm-100 last:border-0">
                            <td className="px-3 py-2 text-warm-800">
                              {sp ? <Link href={`/brands/${sp.urlSlug}/`} className="underline decoration-warm-300 hover:text-warm-900">{c.name}</Link> : c.name}
                            </td>
                            <td className="px-3 py-2 text-warm-800">{c.kind}</td>
                            <td className="px-3 py-2 text-warm-800">{c.price}</td>
                            <td className="px-3 py-2 text-warm-800">{c.trial}</td>
                            <td className="px-3 py-2 text-warm-800">
                              {c.access}
                              {c.checked && <span className="block text-[11px] text-warm-500">確認日 {c.checked}</span>}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
                <p className="text-[11px] text-warm-500 mt-3 leading-relaxed">
                  出典：{store.storeName}は公式の店舗ページ（{pilot.officialCheckedAt}確認）。ほかの{pilot.compare.length}件は当サイトの
                  <Link href={`/area/${pilot.compareAreaSlug}/`} className="underline decoration-warm-300 hover:text-warm-800">{pilot.compareAreaLabel}のピラティス比較</Link>
                  ページの掲載値です（最新の条件は各スタジオの公式サイトでご確認ください）。
                </p>
                <div className="flex flex-wrap gap-2 mt-4">
                  <Link href={`/area/${store.areaSlug}/`} className="text-xs text-warm-800 border border-warm-300 bg-white px-3 py-1.5 hover:border-warm-500 transition-colors">
                    {store.areaLabel}のピラティスを比較
                  </Link>
                  {store.nearby.map((n) => (
                    <Link key={n.slug} href={`/area/${n.slug}/`} className="text-xs text-warm-600 border border-warm-200 bg-white px-3 py-1.5 hover:border-warm-400 transition-colors">
                      {n.label}
                    </Link>
                  ))}
                </div>
              </section>
            </>
          ) : (
            <>
          {/* 2026-11-28 料金と初月にかかる費用／予約・キャンセル・退会・休会／体験の流れと持ち物（公式で確認した値のみ・data/brand-store-facts.ts） */}
          <StoreFactsSection brandSlug={brandSlug} urlSlug={store.urlSlug} storeName={store.storeName} />

          {/* 2026-11-28 アクセス・駐車場／設備とレッスン／講師の研修（公式で確認した値のみ・data/store-access-facilities.ts） */}
          <StoreAccessSection urlSlug={store.urlSlug} storeName={store.storeName} />

          {/* ブランドの特徴 → ブランドページへ */}
          <section className="mb-10">
            <h2 className="text-xl font-light text-warm-900 border-b border-warm-200 pb-2 mb-4">{brandName}とは（{store.areaQuery}で通う前に）</h2>
            {intro.map((p, i) => (
              <p key={i} className="text-sm text-warm-700 leading-relaxed mb-3 font-light">{p}</p>
            ))}
            <div className="flex flex-wrap gap-2 mb-4">
              {(brand?.features ?? []).map((f) => (
                <span key={f} className="text-xs text-warm-700 border border-warm-300 bg-white px-3 py-1.5">{f}</span>
              ))}
            </div>
            <p className="text-sm">
              <Link href={brandHref} className="text-warm-800 underline decoration-warm-300 hover:text-warm-900">
                → {brandName}の料金・評判・全店舗一覧を見る
              </Link>
            </p>
          </section>

          {/* 周辺エリアで比較 */}
          <section className="mb-10">
            <h2 className="text-xl font-light text-warm-900 border-b border-warm-200 pb-2 mb-4">{store.areaQuery}周辺のピラティスと比較する</h2>
            <p className="text-sm text-warm-700 leading-relaxed mb-4 font-light">
              {store.areaQuery}周辺には、ほかのマシンピラティス・マットピラティスのスタジオもあります。料金・体験・無料体験の有無は、エリアページでまとめて比較できます。
            </p>
            <div className="flex flex-wrap gap-2">
              <Link href={`/area/${store.areaSlug}/`} className="text-xs text-warm-800 border border-warm-300 bg-white px-3 py-1.5 hover:border-warm-500 transition-colors">
                {store.areaLabel}のピラティスを比較
              </Link>
              {store.nearby.map((n) => (
                <Link key={n.slug} href={`/area/${n.slug}/`} className="text-xs text-warm-600 border border-warm-200 bg-white px-3 py-1.5 hover:border-warm-400 transition-colors">
                  {n.label}
                </Link>
              ))}
            </div>
          </section>

            </>
          )}

          {/* 同ブランドの他店舗ページ。
              ⚠️ 店舗ページ同士が繋がっておらず、それぞれ被リンク1本で孤立していた（2026-09-15） */}
          {(() => {
            /* パイロット店で座標がある場合は、座標のある同ブランド店を直線距離の近い順に（Google Places の座標・2026-12-17） */
            const here = pilot?.geo
            const km = (g: { latitude: number; longitude: number }) => {
              if (!here) return 0
              const r = Math.PI / 180, dLat = (g.latitude - here.latitude) * r, dLon = (g.longitude - here.longitude) * r
              const x = Math.sin(dLat / 2) ** 2 + Math.cos(here.latitude * r) * Math.cos(g.latitude * r) * Math.sin(dLon / 2) ** 2
              return 6371 * 2 * Math.asin(Math.sqrt(x))
            }
            const near = here
              ? siblingStorePages(store.urlSlug, `${brandSlug}-`, 200)
                  .filter((sp) => STORE_PILOT[sp.urlSlug]?.geo)
                  .map((sp) => ({ sp, d: km(STORE_PILOT[sp.urlSlug].geo!) }))
                  .sort((x, y) => x.d - y.d)
                  .slice(0, 6)
              : null
            const siblings = near ? near.map((x) => x.sp) : siblingStorePages(store.urlSlug, `${brandSlug}-`)
            if (!siblings.length) return null
            if (near) {
              return (
                <section className="mb-10">
                  <h2 className="text-xl font-light text-warm-900 border-b border-warm-200 pb-2 mb-4">
                    {store.storeName}から近い{brandName}の店舗
                  </h2>
                  <p className="text-sm text-warm-700 leading-relaxed mb-4 font-light">
                    Googleマップの位置情報（{LABEL_GEO}取得）から計算した直線距離の近い順です（実際の移動距離とは異なります）。
                  </p>
                  <ul className="flex flex-wrap gap-2">
                    {near.map(({ sp, d }) => (
                      <li key={sp.urlSlug}>
                        <Link
                          href={`/brands/${sp.urlSlug}/`}
                          className="inline-block text-xs text-warm-700 border border-warm-200 bg-white px-3 py-1.5 hover:border-warm-400 transition-colors"
                        >
                          {sp.storeName}（約{d < 10 ? d.toFixed(1) : Math.round(d)}km）
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <p className="text-[11px] text-warm-400 mt-3">
                    <Link href={`/brands/${brandSlug}/`} className="underline decoration-warm-300">
                      このブランドの全店舗一覧を見る
                    </Link>
                  </p>
                </section>
              )
            }
            return (
              <section className="mb-10">
                <h2 className="text-xl font-light text-warm-900 border-b border-warm-200 pb-2 mb-4">
                  同じブランドの他店舗
                </h2>
                <p className="text-sm text-warm-700 leading-relaxed mb-4 font-light">
                  料金プランや体験レッスンの条件は、店舗によって異なる場合があります。ほかの店舗の詳細も掲載しています。
                </p>
                <div className="flex flex-wrap gap-2">
                  {siblings.map((sp) => (
                    <Link
                      key={sp.urlSlug}
                      href={`/brands/${sp.urlSlug}/`}
                      className="text-xs text-warm-700 border border-warm-200 bg-white px-3 py-1.5 hover:border-warm-400 transition-colors"
                    >
                      {sp.storeName}
                    </Link>
                  ))}
                </div>
                <p className="text-[11px] text-warm-400 mt-3">
                  <Link href={`/brands/${brandSlug}/`} className="underline decoration-warm-300">
                    このブランドの全店舗一覧を見る
                  </Link>
                </p>
              </section>
            )
          })()}

          {/* FAQ */}
          <section className="mb-10">
            <h2 className="text-xl font-light text-warm-900 border-b border-warm-200 pb-2 mb-4">よくある質問</h2>
            <div className="space-y-4">
              {faqs.map((f) => (
                <div key={f.q} className="bg-white border border-warm-200 p-5">
                  <p className="text-sm font-medium text-warm-900 mb-2">Q. {f.q}</p>
                  <p className="text-sm text-warm-700 font-light leading-relaxed">A. {f.a}</p>
                </div>
              ))}
            </div>
          </section>

          {/* 関連リンク */}
          <section className="border-t border-warm-200 pt-8">
            <div className="flex flex-wrap gap-3">
              <Link href={brandHref} className="text-xs text-warm-800 underline decoration-warm-300 hover:text-warm-900">{brandName}ブランドガイド</Link>
              <Link href="/brands/" className="text-xs text-warm-800 underline decoration-warm-300 hover:text-warm-900">ブランド一覧</Link>
              <Link href={`/area/${store.areaSlug}/`} className="text-xs text-warm-800 underline decoration-warm-300 hover:text-warm-900">{store.areaLabel}のエリア比較</Link>
              <Link href="/articles/pilates-ryokin-hakusho/" className="text-xs text-warm-800 underline decoration-warm-300 hover:text-warm-900">全国ピラティス料金白書2026</Link>
            </div>
          </section>

          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(localLd) }} />
          {pageLd && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(pageLd) }} />}
        </div>
      </main>
      <SiteFooter />
    </>
  );
}

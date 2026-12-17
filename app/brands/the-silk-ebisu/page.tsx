import type { Metadata } from "next";
import { BrandAreaReceiver } from "@/components/BrandAreaReceiver";
import { getTheSilkStore } from "@/data/the-silk-stores";
import { STORE_PILOT } from "@/data/store-pilot-202612";

const SLUG = "the-silk-ebisu";
const store = getTheSilkStore(SLUG)!;
const pilot = STORE_PILOT[SLUG];

export const metadata: Metadata = {
  // 2026-12-17 パイロット横展開: 正式店名＋口コミ・評判を先頭に。評価・件数は当日 Google Places API で取得した実値（data/store-pilot-202612.ts）
  title: `${pilot.titleName}の口コミ・評判｜料金・体験・アクセス【Googleの評価★${pilot.rating!.value.toFixed(1)}・${pilot.rating!.count}件】`,
  description: `the SILK 恵比寿店（パーソナル専門）の口コミ・評判と料金・体験・アクセスを掲載しています。Googleの評価★4.9（132件・2026年12月17日取得）、Private 2 月22,000円（税込）、体験50分2,000円（期間限定）、JR恵比寿駅徒歩5分、営業10:00〜19:00（公式で確認）。`,
  alternates: { canonical: `https://biyori-pilates.com/brands/${SLUG}/` },
};

export default function Page() {
  return <BrandAreaReceiver store={store} brandSlug="the-silk" />;
}

import type { Metadata } from "next";
import { BrandAreaReceiver } from "@/components/BrandAreaReceiver";
import { getTheSilkStore } from "@/data/the-silk-stores";
import { STORE_PILOT } from "@/data/store-pilot-202612";

const SLUG = "the-silk-umeda";
const store = getTheSilkStore(SLUG)!;
const pilot = STORE_PILOT[SLUG];

export const metadata: Metadata = {
  // 2026-12-15 パイロット: 正式店名＋口コミ・評判を先頭に。評価・件数は当日 Google Places API で取得した実値（data/store-pilot-202612.ts）
  title: `${pilot.titleName}の口コミ・評判｜料金・体験・アクセス【Googleの評価★${pilot.rating!.value.toFixed(1)}・${pilot.rating!.count}件】`,
  description: `the SILK 大阪梅田店（北区芝田）の口コミ・評判と料金・体験・アクセスを掲載しています。Googleマップの評価★4.7（252件・2026年12月15日取得）、Standard4 月14,370円（税込）、体験50分0円（期間限定）、阪急大阪梅田駅徒歩3分、営業7:30〜22:00（公式で確認）。`,
  alternates: { canonical: `https://biyori-pilates.com/brands/${SLUG}/` },
};

export default function Page() {
  return <BrandAreaReceiver store={store} brandSlug="the-silk" />;
}

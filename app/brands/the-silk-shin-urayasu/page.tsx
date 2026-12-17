import type { Metadata } from "next";
import { BrandAreaReceiver } from "@/components/BrandAreaReceiver";
import { getTheSilkStore } from "@/data/the-silk-stores";
import { STORE_PILOT } from "@/data/store-pilot-202612";

const SLUG = "the-silk-shin-urayasu";
const store = getTheSilkStore(SLUG)!;
const pilot = STORE_PILOT[SLUG];

export const metadata: Metadata = {
  // 2026-12-17 パイロット横展開: 正式店名＋口コミ・評判を先頭に。照合済みの Google の店舗が無いため評価は出さない（data/store-pilot-202612.ts）
  title: `${pilot.titleName}の口コミ・評判｜料金・体験・アクセス`,
  description: `the SILK 新浦安店の口コミ・評判と料金・体験・アクセスを掲載しています。Standard4 月14,370円（税込）、体験50分0円（期間限定）、JR京葉線新浦安駅徒歩2分、営業7:30〜21:00（公式で確認）。`,
  alternates: { canonical: `https://biyori-pilates.com/brands/${SLUG}/` },
};

export default function Page() {
  return <BrandAreaReceiver store={store} brandSlug="the-silk" />;
}

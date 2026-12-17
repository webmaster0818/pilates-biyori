import type { Metadata } from "next";
import { BrandAreaReceiver } from "@/components/BrandAreaReceiver";
import { getTheSilkStore } from "@/data/the-silk-stores";
import { STORE_PILOT } from "@/data/store-pilot-202612";

const SLUG = "the-silk-akasaka-mitsuke";
const store = getTheSilkStore(SLUG)!;
const pilot = STORE_PILOT[SLUG];

export const metadata: Metadata = {
  // 2026-12-17 パイロット横展開: 正式店名＋口コミ・評判を先頭に。評価・件数は当日 Google Places API で取得した実値（data/store-pilot-202612.ts）
  title: `${pilot.titleName}の口コミ・評判｜料金・体験・アクセス【Googleの評価★${pilot.rating!.value.toFixed(1)}・${pilot.rating!.count}件】`,
  description: `the SILK 赤坂見附店の口コミ・評判と料金・体験・アクセスを掲載しています。Googleマップの評価★4.9（205件・2026年12月17日取得）、Standard4 月15,280円（税込）、体験50分0円（期間限定）、東京メトロ赤坂見附駅徒歩30秒、営業7:30〜21:00（公式で確認）。`,
  alternates: { canonical: `https://biyori-pilates.com/brands/${SLUG}/` },
};

export default function Page() {
  return <BrandAreaReceiver store={store} brandSlug="the-silk" />;
}

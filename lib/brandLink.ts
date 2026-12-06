// スタジオ名→ブランドページslugの対応（scripts/aggregate-brands-202607.py と同一判定ロジック）
// StudioCardの「ブランド解説を見る」逆リンク用。マッチしなければnull＝リンク非表示。

const RULES: Array<{ slug: string; test: (n: string) => boolean }> = [
  { slug: 'kasane', test: (n) => /kasane/i.test(n) }, // pilates Kより先に判定（誤爆防止）
  { slug: 'days-pilates', test: (n) => /DAYS ?PILATES|デイズピラティス/i.test(n) },
  { slug: 'element', test: (n) => /^ELEMENT\b/.test(n) },
  { slug: 'urban-classic', test: (n) => /URBAN CLASSIC/i.test(n) },
  { slug: 'brest', test: (n) => /BREST/.test(n) },
  { slug: 'lucina', test: (n) => /ルキナ|Lucina/i.test(n) },
  { slug: 'celestia', test: (n) => /セレスティア|Celestia/i.test(n) },
  { slug: 'the-silk', test: (n) => /the SILK/i.test(n) },
  { slug: '24-7pilates', test: (n) => /24\/7/.test(n) },
  { slug: 'pilates-mee', test: (n) => /Pilates Mee|ピラティスミー|ピラティスMee/i.test(n) },
  { slug: 'zen-place', test: (n) => /zen ?place/i.test(n) },
  { slug: 'pilates-k', test: (n) => /(pilates K |ピラティスK )|pilates K$|ピラティスK$/.test(n) },
  { slug: 'bdc', test: (n) => /BDC/.test(n) },
  { slug: 'rintosull', test: (n) => /Rintosull|リントスル/i.test(n) },
  { slug: 'club-pilates', test: (n) => /CLUB PILATES/i.test(n) },
  { slug: 'dr-pilates', test: (n) => /Dr\.?ピラティス|ドクターピラティス/.test(n) },
  { slug: 'luluto', test: (n) => /ルルト|luluto/i.test(n) }, // 2026-10-09 追加。aggregate-brands-202607.py と同じ判定
  // 2026-10-14 追加（A8 提携）。aggregate-brands-202607.py と同じ判定
  { slug: 'dep', test: (n) => /ピラティススタジオ ?DEP/i.test(n) },
  { slug: '1to1', test: (n) => /1to1/i.test(n) },
  { slug: 'repilates', test: (n) => /Repilates|(?<!ジュ)リピラティス/i.test(n) }, // 「ジュリピラティス」を拾わない
  // 2026-10-24 追加（afi-b 816076W／A8 1O96）。aggregate-brands-202607.py と同じ判定。
  // ⚠️ 大文字小文字を区別する（「Stella Pilates」が La pilates に当たるため）。LAVA は Rintosull（LAVA店内）を上の rintosull で先に拾う
  // 2026-12-02: (?<!La)/(?<!ラ) は「LaLa Pilates／ララピラティス」を La pilates に数えないため
  { slug: 'la-pilates', test: (n) => /(?<!La)La ?[Pp]ilates|(?<!ラ)ラ ?ピラティス/.test(n) && !/Stella/.test(n) },
  { slug: 'lava', test: (n) => /LAVA/.test(n) },
  // 2026-11-19 追加（afi-b u15511L）。aggregate-brands-202607.py と同じ判定
  { slug: 'studio-ivy', test: (n) => /STUDIO IVY|スタジオアイビー/.test(n) },
  // 2026-11-27 追加（afi-b S16521f）。aggregate-brands-202607.py と同じ判定
  { slug: 'dee-pilates', test: (n) => /Dee Pilates|ディーピラティス/.test(n) },
  { slug: 'mapila', test: (n) => /Mapila|マピラ/i.test(n) },
  { slug: 'wecle', test: (n) => /WECLE|ウィークル/.test(n) },
  { slug: 'rinne', test: (n) => /^RINNE\b/.test(n) },
  // 2026-12-02 追加（もしも 5708・申請中）。aggregate-brands-202607.py と同じ判定
  { slug: 'lala-pilates', test: (n) => /LaLa Pilates|ララピラティス/.test(n) },
  // 2026-12-05 追加（もしも 6411）。aggregate-brands-202607.py と同じ判定
  { slug: 'beat-pilates', test: (n) => /Beat Pilates|BEAT PILATES|ビートピラティス/.test(n) },
  // 2026-12-06 追加（もしも 6412）。「Forzaピラティススタジオ」（運営会社を公式で確認できない別サイト）は含めない
  { slug: 'forza-fitness', test: (n) => /Forzaフィットネススタジオ/.test(n) },
]

export function brandSlugOf(studioName: string): string | null {
  for (const r of RULES) {
    if (r.test(studioName)) return r.slug
  }
  return null
}

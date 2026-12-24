/**
 * 「**語（補足）**は」のように、閉じ記号の直前が全角かっこ・句点で直後が文字のとき（開始側も同様）、
 * CommonMark の規則で太字にならず ** がそのまま本文に出たり、太字の範囲が逆転したりする（2026-12-24 に確認）。
 * 該当する ** の対だけを、MDX に渡す前に <strong> に置き換える。通常どおり太字になる箇所は触らない。
 */
const PUNCT = /[\p{P}\p{S}]/u
const SPACE = /\s/

export function fixStrong(src: string): string {
  return src
    .split('\n')
    .map((line) => {
      const p = line.split('**')
      if (p.length < 3 || p.length % 2 === 0 || line.includes('`')) return line
      const bad = p.some((s, i) => {
        if (i % 2 === 0 || !s) return false
        const before = [...p[i - 1]].pop()
        const after = [...p[i + 1]][0]
        const plain = (c: string | undefined) => !!c && !SPACE.test(c) && !PUNCT.test(c)
        return (PUNCT.test([...s].pop()!) && plain(after)) || (PUNCT.test([...s][0]) && plain(before))
      })
      // 1か所でも崩れる行は、後ろの対も巻き込まれるため行内の対をすべて置き換える
      return bad ? p.map((s, i) => (i % 2 ? `<strong>${s}</strong>` : s)).join('') : line
    })
    .join('\n')
}

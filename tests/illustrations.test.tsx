import { renderToStaticMarkup } from 'react-dom/server';
import { expect, it } from 'vitest';
import { ENGRAVINGS } from '../src/components/engravings';
import { NODE_BY_ID, TECH_TREE } from '../src/data/techTree';

it('every invention has its own, distinct engraving', () => {
  expect(TECH_TREE.filter((n) => !ENGRAVINGS[n.id]).map((n) => n.id)).toEqual([]);
  expect(Object.keys(ENGRAVINGS).filter((id) => !NODE_BY_ID.has(id))).toEqual([]);

  const byMarkup = new Map<string, string>();
  const copies: string[] = [];
  for (const n of TECH_TREE) {
    const markup = renderToStaticMarkup(<>{ENGRAVINGS[n.id]}</>);
    const twin = byMarkup.get(markup);
    if (twin) copies.push(`${n.id} = ${twin}`);
    byMarkup.set(markup, n.id);
  }
  expect(copies).toEqual([]);
});

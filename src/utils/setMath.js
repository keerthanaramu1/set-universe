// Mathematically accurate Set Theory helper utilities for SET UNIVERSE

export function uniqueElements(items) {
  const seen = new Set();
  const result = [];
  for (const item of items) {
    const key = String(item).trim();
    if (!seen.has(key) && key !== '') {
      seen.add(key);
      result.push(key);
    }
  }
  return result;
}

export function normalizeSet(items) {
  return uniqueElements(items).sort((a, b) => {
    const na = Number(a);
    const nb = Number(b);
    if (!Number.isNaN(na) && !Number.isNaN(nb)) return na - nb;
    return a.localeCompare(b);
  });
}

export function setUnion(a, b) {
  return normalizeSet([...a, ...b]);
}

export function setIntersection(a, b) {
  const setB = new Set(uniqueElements(b));
  return normalizeSet(uniqueElements(a).filter((x) => setB.has(x)));
}

export function setDifference(a, b) {
  const setB = new Set(uniqueElements(b));
  return normalizeSet(uniqueElements(a).filter((x) => !setB.has(x)));
}

export function setComplement(a, universal) {
  return setDifference(universal, a);
}

export function setsEqual(a, b) {
  const na = normalizeSet(a);
  const nb = normalizeSet(b);
  if (na.length !== nb.length) return false;
  return na.every((val, idx) => val === nb[idx]);
}

export function isSubset(sub, sup) {
  const setSup = new Set(uniqueElements(sup));
  return uniqueElements(sub).every((x) => setSup.has(x));
}

export function isProperSubset(sub, sup) {
  const uSub = uniqueElements(sub);
  const uSup = uniqueElements(sup);
  return isSubset(uSub, uSup) && uSub.length < uSup.length;
}

export function formatSet(items) {
  const unique = uniqueElements(items);
  if (unique.length === 0) return '∅ (empty set)';
  return `{ ${unique.join(', ')} }`;
}

export function classifyVennRegion(item, a, b) {
  const inA = uniqueElements(a).includes(String(item).trim());
  const inB = uniqueElements(b).includes(String(item).trim());
  if (inA && inB) return 'both';
  if (inA) return 'onlyA';
  if (inB) return 'onlyB';
  return 'outside';
}

export function classifyThreeSetRegion(item, a, b, c) {
  const x = String(item).trim();
  const inA = uniqueElements(a).includes(x);
  const inB = uniqueElements(b).includes(x);
  const inC = uniqueElements(c).includes(x);
  if (inA && inB && inC) return 'abc';
  if (inA && inB) return 'ab';
  if (inB && inC) return 'bc';
  if (inA && inC) return 'ac';
  if (inA) return 'a';
  if (inB) return 'b';
  if (inC) return 'c';
  return 'outside';
}


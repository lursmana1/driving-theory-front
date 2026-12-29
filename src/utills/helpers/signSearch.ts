/**
 * The words of a search, ready to compare. Georgian endings change with the case („გაჩერება“ / „გაჩერების“), so longer
 * words lose their final vowel.
 */
export function signSearchWords(query: string): string[] {
  return query
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean)
    .map((word) => (word.length > 4 ? word.replace(/[აეიოუ]$/, "") : word));
}

/** Every word has to be in the name; no words fit every name. */
export function fitsSignSearch(
  name: string,
  words: readonly string[],
): boolean {
  const text = name.toLowerCase();
  return words.every((word) => text.includes(word));
}

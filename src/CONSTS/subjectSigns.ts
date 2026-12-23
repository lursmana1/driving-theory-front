const SIGNS = "/images/signs";

/**
 * The real road sign that stands for a ticket subject (`data/subjects.json` ids): the shape or a well-known sign of the family for the
 * sign subjects, the sign about the same thing for the others. A subject with no honest match is left out (2, 11, 12,
 * 13, 25, 32): a wrong sign would teach something wrong.
 */
const SUBJECT_SIGNS: Partial<Record<number, string>> = {
  1: `${SIGNS}/1/1.23.svg`,
  3: `${SIGNS}/groups/1.svg`,
  4: `${SIGNS}/groups/2.svg`,
  5: `${SIGNS}/groups/3.svg`,
  6: `${SIGNS}/4/4.3.svg`,
  7: `${SIGNS}/5/5.19.1.svg`,
  8: `${SIGNS}/6/6.2.svg`,
  9: `${SIGNS}/8/8.13.svg`,
  10: `${SIGNS}/1/1.9.svg`,
  14: `${SIGNS}/3/3.26.svg`,
  15: `${SIGNS}/4/4.1.1.svg`,
  16: `${SIGNS}/3/3.20.svg`,
  17: `${SIGNS}/3/3.24.svg`,
  18: `${SIGNS}/3/3.16.svg`,
  19: `${SIGNS}/3/3.27.svg`,
  20: `${SIGNS}/1/1.6.svg`,
  21: `${SIGNS}/1/1.1.svg`,
  22: `${SIGNS}/5/5.1.svg`,
  23: `${SIGNS}/5/5.21.svg`,
  24: `${SIGNS}/3/3.7.svg`,
  26: `${SIGNS}/3/3.4.svg`,
  27: `${SIGNS}/4/4.4.svg`,
  28: `${SIGNS}/groups/101.svg`,
  29: `${SIGNS}/6/6.1.svg`,
  30: `${SIGNS}/1/1.34.svg`,
  31: `${SIGNS}/6/6.12.svg`,
};

/** Public path of the subject's sign; null when no sign fits. */
export function subjectSign(subjectId: number): string | null {
  return SUBJECT_SIGNS[subjectId] ?? null;
}

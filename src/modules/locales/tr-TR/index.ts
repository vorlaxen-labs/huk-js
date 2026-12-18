import { isTCKN, isVKN } from "./identity.part";
import { isIBAN, formatIBAN } from "./finance.part";
import { normalizePhoneTR, formatPhoneTR } from "./phone.part";
import { toUpperTR, toLowerTR, toTitleCaseTR, sortTR } from "./text.part";
import { numberToWordsTR } from "./words.part";

export {
  isTCKN,
  isVKN,
  isIBAN,
  formatIBAN,
  normalizePhoneTR,
  formatPhoneTR,
  toUpperTR,
  toLowerTR,
  toTitleCaseTR,
  sortTR,
  numberToWordsTR,
};

export const tr = {
  isTCKN,
  isVKN,
  isIBAN,
  formatIBAN,
  normalizePhoneTR,
  formatPhoneTR,
  toUpperTR,
  toLowerTR,
  toTitleCaseTR,
  sortTR,
  numberToWordsTR,
};

export type TrModule = typeof tr;

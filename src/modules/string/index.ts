import { createModule } from '../../core/create-module';
import { StringTransform } from './transform.part';
import { StringSecurity } from './security.part';
import { StringValidation } from './validation.part';

const Transform  = createModule(StringTransform);
const Security   = createModule(StringSecurity);
const Validation = createModule(StringValidation);

export const string = { ...Transform, ...Security, ...Validation };

export type StringModule = typeof string;

export const {
  slugify,
  truncate,
  toPascalCase,
  toCamelCase,
  toKebabCase,
  toSnakeCase,
  initials,
  levenshtein,
  mask,
  secureRandom,
  escapeHtml,
  unescapeHtml,
  stripHtml,
  isEmail,
  isStrongPassword,
  isEmpty,
  interpolate
} = string;
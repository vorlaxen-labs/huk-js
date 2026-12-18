import { createModule } from '../../core/create-module';
import { arrayTransform } from './transform.part';
import { arrayUtils } from './utils.part';

const Transform = createModule(arrayTransform);
const Utils     = createModule(arrayUtils);

export const array = { ...Transform, ...Utils };

export type ArrayModule = typeof array;
export type { PaginateResult } from './utils.part';

export const {
  // transform
  compact,
  unique,
  uniqueBy,
  flatten,
  chunk,
  shuffle,
  sortBy,
  // utils
  first,
  last,
  sample,
  groupBy,
  keyBy,
  partition,
  difference,
  intersection,
  paginate,
} = array;

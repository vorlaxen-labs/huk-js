import { createModule } from '../../core/create-module';
import { dateValidation } from './validation.part';
import { dateTransform } from './transform.part';
import { dateFormat } from './format.part';

const Validation = createModule(dateValidation);
const Transform = createModule(dateTransform);
const Format = createModule(dateFormat);

export const date = { ...Validation, ...Transform, ...Format };

export const {
    // validation
    isValid, isLeapYear, isBefore, isAfter, isSameDay, isWeekend, isToday, isBetween,
    // transform
    add, subtract, startOf, endOf, addBusinessDays,
    // format
    format, toISODate, relative, diff, formatDuration
} = date;

export type DateModule = typeof date;
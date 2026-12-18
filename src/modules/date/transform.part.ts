import { createDate } from '../../utils/date.util';

const manipulate = (date: Date, amount: number, unit: 'date' | 'month' | 'fullYear', op: 'add' | 'sub' = 'add') => {
  const d = createDate(date);
  const val = d[`get${unit === 'date' ? 'Date' : unit === 'month' ? 'Month' : 'FullYear'}`]();
  d[`set${unit === 'date' ? 'Date' : unit === 'month' ? 'Month' : 'FullYear'}`](op === 'add' ? val + amount : val - amount);
  return d;
};

export const dateTransform = {
  add: (date: Date, amount: number, unit: 'day' | 'month' | 'year') => 
    manipulate(date, amount, unit === 'day' ? 'date' : unit === 'month' ? 'month' : 'fullYear'),
  subtract: (date: Date, amount: number, unit: 'day' | 'month' | 'year') => 
    manipulate(date, amount, unit === 'day' ? 'date' : unit === 'month' ? 'month' : 'fullYear', 'sub'),
  startOf: (date: Date, unit: 'day' | 'month' | 'year') => {
    const d = createDate(date);
    if (unit === 'day') d.setHours(0, 0, 0, 0);
    if (unit === 'month') d.setDate(1);
    if (unit === 'year') d.setMonth(0, 1);
    return d;
  },

  endOf: (date: Date | string | number, unit: 'day' | 'month' | 'year'): Date => {
    const d = new Date(date);
    if (Number.isNaN(d.getTime())) throw new Error('HuK date.endOf: invalid date');
    if (unit === 'day')   d.setHours(23, 59, 59, 999);
    if (unit === 'month') { d.setMonth(d.getMonth() + 1, 0); d.setHours(23, 59, 59, 999); }
    if (unit === 'year')  { d.setMonth(11, 31); d.setHours(23, 59, 59, 999); }
    return d;
  },

  addBusinessDays: (date: Date | string | number, days: number): Date => {
    const d = new Date(date);
    if (Number.isNaN(d.getTime())) throw new Error('HuK date.addBusinessDays: invalid date');
    let remaining = Math.abs(Math.trunc(days));
    const step = days >= 0 ? 1 : -1;
    while (remaining > 0) {
      d.setDate(d.getDate() + step);
      const day = d.getDay();
      if (day !== 0 && day !== 6) remaining--;
    }
    return d;
  }
};
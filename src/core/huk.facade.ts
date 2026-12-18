import { string } from '../modules/string';
import { number } from '../modules/number';
import { date } from '../modules/date';
import { array } from '../modules/array';
import { object } from '../modules/object';
import { storage } from '../modules/storage';
import { is } from '../modules/is';
import { fn } from '../modules/function';
import { crypto } from '../modules/crypto';
import { tr } from '../modules/locales/tr-TR';
import { url } from '../modules/url';
import { result } from '../modules/result';
import { asyncUtils } from '../modules/async';
import { cache } from '../modules/cache';
import { events } from '../modules/events';
import { color } from '../modules/color';

class HuKs {
  public readonly string = string;
  public readonly number = number;
  public readonly date = date;
  public readonly array = array;
  public readonly object = object;
  public readonly is = is;
  public readonly storage = storage;
  public readonly fn = fn;
  public readonly crypto = crypto;
  public readonly tr = tr;
  public readonly url = url;
  public readonly result = result;
  public readonly async = asyncUtils;
  public readonly cache = cache;
  public readonly events = events;
  public readonly color = color;
}

export const HuK = new HuKs();

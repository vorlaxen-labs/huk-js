import { events } from '../../../../src/modules/events';
import { color } from '../../../../src/modules/color';

describe('events module', () => {
  test('on, once, off, emit, clear', () => {
    const bus = events.create<{ ping: number; done: void }>();
    const received: number[] = [];
    const unsub = bus.on('ping', (n) => received.push(n));
    bus.once('ping', (n) => received.push(n * 10));

    bus.emit('ping', 2);
    bus.emit('ping', 3);
    expect(received).toEqual([2, 20, 3]);

    unsub();
    bus.emit('ping', 4);
    expect(received).toEqual([2, 20, 3]);
    bus.clear();
  });
});

describe('color module', () => {
  test('hexToRgb, rgbToHex, hexToHsl, lighten, darken, contrast', () => {
    expect(color.hexToRgb('#fff')).toEqual({ r: 255, g: 255, b: 255 });
    expect(color.rgbToHex(255, 0, 128)).toBe('#ff0080');
    expect(color.hexToHsl('#ff0000')).toEqual({ h: 0, s: 100, l: 50 });
    expect(color.lighten('#000000', 1)).toBe('#ffffff');
    expect(color.darken('#ffffff', 1)).toBe('#000000');
    expect(color.contrastRatio('#000000', '#ffffff')).toBe(21);
    expect(color.isAccessible('#000000', '#ffffff', 'AAA')).toBe(true);
    expect(color.isAccessible('#777777', '#888888', 'AA')).toBe(false);
  });
});

import { divide } from './app.service';

describe('APP SERVICE', () => {
  it('should throw error when b is zero', () => {
    let a = 10,
      b = 0;

    expect(() => divide(a, b)).toThrow('Cannot divide by zero');
  });

  test('should successfully divide when b is not zero', () => {
    let a = 10,
      b = 2;
    const res = divide(a, b);
    expect(res).toBe(5);
  });
});

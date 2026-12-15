import * as jest from './jest.js';

test('capitalize first letter', ()=>{
  expect(jest.capitalize("test")).toBe("Test");
  expect(jest.capitalize("hello")).toBe("Hello");
})
test('reverse string',()=>{
  expect(jest.reverseString("lame")).toBe("emal");
  expect(jest.reverseString("shit")).toBe("tihs")
})

describe('calculator', () => {
    test('adds numbers', () => {
    expect(jest.calculator.add(2,3)).toBe(5);
  });

  test('subtracts numbers', () => {
    expect(jest.calculator.subtract(10,4)).toBe(6);
  });
  test('multiplies numbers', () => {
    expect(jest.calculator.multiply(4,3)).toBe(12);
  });
  test('divides numbers', () => {
    expect(jest.calculator.divide(10,2)).toBe(5);
  });
  test('divide 0', ()=>{
    expect(() => jest.calculator.divide(5,0)).toThrow(Error);
  });
});

test('caesar Cipher', ()=>{
  expect(jest.caesarCipher('xyz', 3)).toBe('abc');
  expect(jest.caesarCipher('HeLLo', 3)).toBe("KhOOr");
  expect(jest.caesarCipher('Hello, World!', 3)).toBe('Khoor, Zruog!');
});

test('array analysis',()=>{
  expect(jest.analyzeArray([1,8,3,4,2,6])).toEqual({
    average: 4,
    min: 1,
    max: 8,
    length: 6
  });
});
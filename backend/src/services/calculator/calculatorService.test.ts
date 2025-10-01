import { calculate, add, subtract, multiply, divide } from './calculatorService';

describe('Calculator Service', () => {
  describe('Basic Operations', () => {
    test('add should correctly add two numbers', () => {
      expect(add(2, 3)).toBe(5);
      expect(add(-2, 3)).toBe(1);
      expect(add(0, 0)).toBe(0);
    });

    test('subtract should correctly subtract second number from first', () => {
      expect(subtract(5, 3)).toBe(2);
      expect(subtract(3, 5)).toBe(-2);
      expect(subtract(0, 0)).toBe(0);
    });

    test('multiply should correctly multiply two numbers', () => {
      expect(multiply(2, 3)).toBe(6);
      expect(multiply(-2, 3)).toBe(-6);
      expect(multiply(0, 5)).toBe(0);
    });

    test('divide should correctly divide first number by second', () => {
      expect(divide(6, 3)).toBe(2);
      expect(divide(5, 2)).toBe(2.5);
      expect(divide(0, 5)).toBe(0);
    });

    test('divide should throw error when dividing by zero', () => {
      expect(() => divide(5, 0)).toThrow('divisionByZero');
    });
  });

  describe('calculate function', () => {
    test('should perform addition correctly', () => {
      const result = calculate({
        firstNumber: 5,
        secondNumber: 3,
        operation: 'add',
      });
      expect(result.result).toBe(8);
      expect(result.operation).toBe('add');
    });

    test('should perform subtraction correctly', () => {
      const result = calculate({
        firstNumber: 5,
        secondNumber: 3,
        operation: 'subtract',
      });
      expect(result.result).toBe(2);
      expect(result.operation).toBe('subtract');
    });

    test('should perform multiplication correctly', () => {
      const result = calculate({
        firstNumber: 5,
        secondNumber: 3,
        operation: 'multiply',
      });
      expect(result.result).toBe(15);
      expect(result.operation).toBe('multiply');
    });

    test('should perform division correctly', () => {
      const result = calculate({
        firstNumber: 6,
        secondNumber: 3,
        operation: 'divide',
      });
      expect(result.result).toBe(2);
      expect(result.operation).toBe('divide');
    });

    test('should throw error for division by zero', () => {
      expect(() =>
        calculate({
          firstNumber: 5,
          secondNumber: 0,
          operation: 'divide',
        })
      ).toThrow('divisionByZero');
    });

    test('should include timestamp in result', () => {
      const result = calculate({
        firstNumber: 5,
        secondNumber: 3,
        operation: 'add',
      });
      expect(result.timestamp).toBeDefined();
      expect(new Date(result.timestamp).getTime()).not.toBeNaN();
    });
  });
});

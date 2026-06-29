const { checkPasswordStrength } = require('../src/checker');

describe('checkPasswordStrength', () => {
  // Test Case 1: Empty password
  test('should handle empty password', () => {
    const result = checkPasswordStrength('');
    expect(result.score).toBe(0);
    expect(result.rating).toBe('Weak');
    expect(result.criteria.length8).toBe(false);
    expect(result.criteria.isNotCommon).toBe(false);
    expect(result.feedback).toContain('Enter a password to check its strength.');
  });

  // Test Case 2: Undefined / Null / Object inputs
  test('should handle invalid inputs gracefully', () => {
    expect(checkPasswordStrength(null).score).toBe(0);
    expect(checkPasswordStrength(undefined).score).toBe(0);
    expect(checkPasswordStrength(123456).score).toBe(0);
  });

  // Test Case 3: Very short password
  test('should score a very short lowercase password correctly', () => {
    const result = checkPasswordStrength('abc');
    // length < 8 (0), lowercase (1), not common (1) -> score: 2 (Weak)
    expect(result.score).toBe(2);
    expect(result.rating).toBe('Weak');
    expect(result.criteria.length8).toBe(false);
    expect(result.criteria.hasLowercase).toBe(true);
    expect(result.criteria.isNotCommon).toBe(true);
  });

  // Test Case 4: Common password (under 8 chars)
  test('should detect common password "123456"', () => {
    const result = checkPasswordStrength('123456');
    // length < 8 (0), number (1), not common (0) -> score: 1 (Weak)
    expect(result.score).toBe(1);
    expect(result.rating).toBe('Weak');
    expect(result.criteria.isNotCommon).toBe(false);
    expect(result.feedback).toContain('Avoid using common passwords or easily guessable phrases.');
  });

  // Test Case 5: Common password (over 8 chars)
  test('should detect common password "password"', () => {
    const result = checkPasswordStrength('password');
    // length >= 8 (1), lowercase (1), not common (0) -> score: 2 (Weak)
    expect(result.score).toBe(2);
    expect(result.rating).toBe('Weak');
    expect(result.criteria.isNotCommon).toBe(false);
  });

  // Test Case 6: Common password case insensitivity
  test('should detect common password case-insensitively', () => {
    const result = checkPasswordStrength('PaSsWoRd');
    expect(result.criteria.isNotCommon).toBe(false);
  });

  // Test Case 7: Boundary check length = 7 (high variety)
  test('should score length 7 password with high variety correctly', () => {
    const result = checkPasswordStrength('Abc1!23');
    // length < 8 (0), uppercase (1), lowercase (1), number (1), special (1), not common (1) -> score: 5 (Good)
    expect(result.score).toBe(5);
    expect(result.rating).toBe('Good');
    expect(result.criteria.length8).toBe(false);
  });

  // Test Case 8: Boundary check length = 8 (only lowercase)
  test('should score length 8 password with only lowercase correctly', () => {
    const result = checkPasswordStrength('abcdefgh');
    // length >= 8 (1), lowercase (1), not common (1) -> score: 3 (Fair)
    // Wait, let's calculate: 1 (length >= 8) + 1 (lowercase) + 1 (not common) = 3 (Fair)
    expect(result.score).toBe(3);
    expect(result.rating).toBe('Fair');
  });

  // Test Case 9: Length 8 with lowercase & number
  test('should score length 8 password with lowercase and number correctly', () => {
    const result = checkPasswordStrength('abcdef12');
    // length >= 8 (1), lowercase (1), number (1), not common (1) -> score: 4 (Fair)
    expect(result.score).toBe(4);
    expect(result.rating).toBe('Fair');
  });

  // Test Case 10: Length 8 with lowercase, uppercase, number
  test('should score length 8 password with lower, upper, number correctly', () => {
    const result = checkPasswordStrength('Abcdef12');
    // length >= 8 (1), lowercase (1), uppercase (1), number (1), not common (1) -> score: 5 (Good)
    expect(result.score).toBe(5);
    expect(result.rating).toBe('Good');
  });

  // Test Case 11: Length 8 with all variety (ideal case for length 8)
  test('should score length 8 password with all variety correctly', () => {
    const result = checkPasswordStrength('Abcde12!');
    // length >= 8 (1), lower (1), upper (1), number (1), special (1), not common (1) -> score: 6 (Good)
    expect(result.score).toBe(6);
    expect(result.rating).toBe('Good');
  });

  // Test Case 12: Boundary check length = 11 with all variety
  test('should score length 11 password with all variety correctly', () => {
    const result = checkPasswordStrength('Abcdefg123!');
    // length >= 8 (1), lower (1), upper (1), number (1), special (1), not common (1) -> score: 6 (Good)
    expect(result.score).toBe(6);
    expect(result.rating).toBe('Good');
  });

  // Test Case 13: Boundary check length = 12 (only lowercase)
  test('should score length 12 password with only lowercase correctly', () => {
    const result = checkPasswordStrength('abcdefghijkl');
    // length >= 12 (2), lowercase (1), not common (1) -> score: 4 (Fair)
    expect(result.score).toBe(4);
    expect(result.rating).toBe('Fair');
  });

  // Test Case 14: Length 12 with lowercase, uppercase, number
  test('should score length 12 password with lower, upper, number correctly', () => {
    const result = checkPasswordStrength('Abcdefgh1234');
    // length >= 12 (2), lower (1), upper (1), number (1), not common (1) -> score: 6 (Good)
    expect(result.score).toBe(6);
    expect(result.rating).toBe('Good');
  });

  // Test Case 15: Length 12 with all variety (Perfect Strong password)
  test('should score length 12 password with all variety correctly (Strong)', () => {
    const result = checkPasswordStrength('Abcdefg123!#');
    // length >= 12 (2), lower (1), upper (1), number (1), special (1), not common (1) -> score: 7 (Strong)
    expect(result.score).toBe(7);
    expect(result.rating).toBe('Strong');
    expect(result.feedback).toContain('Great job! Your password is highly secure.');
  });

  // Test Case 16: Special character variety check (different types of symbols)
  test('should recognize different types of special characters', () => {
    const symbols = ['@', '#', '$', '%', '^', '&', '*', '(', ')', '_', '+', '=', '-', '{', '}', '[', ']', '|', ':', ';', '"', "'", '<', '>', ',', '.', '?', '/', '~', '`', '\\'];
    symbols.forEach(symbol => {
      const result = checkPasswordStrength(`Abcdef12${symbol}`);
      expect(result.criteria.hasSpecialChar).toBe(true);
    });
  });
});

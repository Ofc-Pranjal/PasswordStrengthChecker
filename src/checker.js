let commonPasswordsList = [];
if (typeof require !== 'undefined') {
  try {
    commonPasswordsList = require('./common_passwords');
  } catch (e) {
    // Fallback for tests running from different directories
    commonPasswordsList = require('./src/common_passwords');
  }
} else if (typeof commonPasswords !== 'undefined') {
  commonPasswordsList = commonPasswords;
}

/**
 * Evaluates the strength of a password.
 * @param {string} password - The password to evaluate.
 * @returns {object} The evaluation result.
 */
function checkPasswordStrength(password) {
  if (!password || typeof password !== 'string') {
    return {
      score: 0,
      rating: "Weak",
      criteria: {
        length8: false,
        length12: false,
        hasUppercase: false,
        hasLowercase: false,
        hasNumber: false,
        hasSpecialChar: false,
        isNotCommon: false
      },
      feedback: ["Enter a password to check its strength."]
    };
  }

  const length = password.length;
  const isCommon = commonPasswordsList.includes(password.toLowerCase());

  const criteria = {
    length8: length >= 8,
    length12: length >= 12,
    hasUppercase: /[A-Z]/.test(password),
    hasLowercase: /[a-z]/.test(password),
    hasNumber: /[0-9]/.test(password),
    hasSpecialChar: /[^A-Za-z0-9]/.test(password),
    isNotCommon: !isCommon
  };

  let score = 0;

  // Length scoring
  if (criteria.length12) {
    score += 2;
  } else if (criteria.length8) {
    score += 1;
  }

  // Variety scoring
  if (criteria.hasUppercase) score += 1;
  if (criteria.hasLowercase) score += 1;
  if (criteria.hasNumber) score += 1;
  if (criteria.hasSpecialChar) score += 1;
  if (criteria.isNotCommon) score += 1;

  // Determine rating
  let rating = "Weak";
  if (score >= 7) {
    rating = "Strong";
  } else if (score >= 5) {
    rating = "Good";
  } else if (score >= 3) {
    rating = "Fair";
  }

  // Generate feedback
  const feedback = [];
  if (!criteria.length8) {
    feedback.push("Make the password at least 8 characters long (ideally 12+).");
  } else if (!criteria.length12) {
    feedback.push("Increase length to 12 or more characters for stronger security.");
  }

  if (!criteria.hasUppercase) {
    feedback.push("Add at least one uppercase letter (A-Z).");
  }
  if (!criteria.hasLowercase) {
    feedback.push("Add at least one lowercase letter (a-z).");
  }
  if (!criteria.hasNumber) {
    feedback.push("Add at least one number (0-9).");
  }
  if (!criteria.hasSpecialChar) {
    feedback.push("Add at least one special character (e.g. !, @, #, $, etc.).");
  }
  if (isCommon) {
    feedback.push("Avoid using common passwords or easily guessable phrases.");
  }

  // If password matches everything, give positive feedback
  if (feedback.length === 0) {
    feedback.push("Great job! Your password is highly secure.");
  }

  return {
    score,
    rating,
    criteria,
    feedback
  };
}

if (typeof module !== 'undefined' && typeof module.exports !== 'undefined') {
  module.exports = { checkPasswordStrength };
}

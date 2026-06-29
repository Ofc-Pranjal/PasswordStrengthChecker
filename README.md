# ShieldGuard: Password Strength Checker & Generator

ShieldGuard is a lightweight, zero-dependency password security evaluation library and showcase web dashboard. It rates passwords from **Weak** to **Strong** based on length, character variety, and checking against the top 100 most common passwords.

## Features

- **Dynamic Scoring (0-7)**: Ratings are calculated exactly matching criteria definitions:
  - `0-2`: **Weak**
  - `3-4`: **Fair**
  - `5-6`: **Good**
  - `7`: **Strong**
- **Dictionary Check**: Compares entered passwords case-insensitively against the top 100 most common passwords.
- **Specific Feedback Suggestions**: Returns concrete guidance if any criteria is missing.
- **Secure Generator**: Includes a built-in cryptographically secure random password generator matching checked varieties.
- **Zero-Dependency Core**: The core checker module works out of the box in both Node.js and browser environments.

---

## Scoring Breakdown

| Criteria | Points |
| :--- | :---: |
| Length $\ge$ 8 | +1 |
| Length $\ge$ 12 | +2 |
| Has uppercase (A-Z) | +1 |
| Has lowercase (a-z) | +1 |
| Has number (0-9) | +1 |
| Has special char (e.g. !, @, #, $, etc.) | +1 |
| Not in common passwords list | +1 |

*Note: Length scoring is non-cumulative. A password of length 12+ receives exactly 2 points for the length criteria, and a password of length 8-11 receives exactly 1 point.*

---

## Installation & Setup

1. Clone or download this project.
2. Initialize dependencies for the unit test suite:
   ```bash
   npm install
   ```

---

## Usage Guide

### 1. Node.js Usage

```javascript
const { checkPasswordStrength } = require('./src/checker');

const result = checkPasswordStrength('SecureP@ss123!');
console.log(result);
/*
Outputs:
{
  score: 7,
  rating: 'Strong',
  criteria: {
    length8: true,
    length12: true,
    hasUppercase: true,
    hasLowercase: true,
    hasNumber: true,
    hasSpecialChar: true,
    isNotCommon: true
  },
  feedback: [ 'Great job! Your password is highly secure.' ]
}
*/
```

### 2. Browser Usage

Simply load `common_passwords.js` followed by `checker.js` using regular script tags:

```html
<script src="src/common_passwords.js"></script>
<script src="src/checker.js"></script>
<script>
  const result = checkPasswordStrength('abc');
  console.log(result.rating); // Outputs: "Weak"
</script>
```

---

## Web Dashboard

To run the interactive web interface:
1. Open the [index.html](index.html) file directly in any modern browser.
2. Type any password to see the real-time strength meter, checklist status, and recommendations.
3. Use the **Password Generator** section to generate cryptographically random secure passwords.

---

## Running Tests

We have set up Jest unit tests to verify the correctness of the scoring algorithm.
To execute them, run:
```bash
npm test
```

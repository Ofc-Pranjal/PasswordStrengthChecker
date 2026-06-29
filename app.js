document.addEventListener('DOMContentLoaded', () => {
  // DOM Elements
  const passwordInput = document.getElementById('password-input');
  const togglePasswordBtn = document.getElementById('toggle-password');
  const copyPasswordBtn = document.getElementById('copy-password');
  const ratingText = document.getElementById('rating-text');
  const scoreText = document.getElementById('score-text');
  const progressBar = document.getElementById('progress-bar');
  const feedbackList = document.getElementById('feedback-list');
  const lengthSlider = document.getElementById('length-slider');
  const lengthVal = document.getElementById('length-val');
  const generateBtn = document.getElementById('generate-btn');

  // Checklist Items mapping
  const criteriaMap = {
    length8: document.getElementById('crit-length8'),
    length12: document.getElementById('crit-length12'),
    hasUppercase: document.getElementById('crit-uppercase'),
    hasLowercase: document.getElementById('crit-lowercase'),
    hasNumber: document.getElementById('crit-number'),
    hasSpecialChar: document.getElementById('crit-special'),
    isNotCommon: document.getElementById('crit-notcommon')
  };

  // Toggle password visibility
  togglePasswordBtn.addEventListener('click', () => {
    const isPassword = passwordInput.getAttribute('type') === 'password';
    passwordInput.setAttribute('type', isPassword ? 'text' : 'password');
    
    // Toggle SVG icon
    if (isPassword) {
      togglePasswordBtn.innerHTML = `
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="eye-icon eye-on">
          <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/>
          <line x1="1" y1="1" x2="23" y2="23"/>
        </svg>
      `;
    } else {
      togglePasswordBtn.innerHTML = `
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="eye-icon eye-off">
          <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
          <circle cx="12" cy="12" r="3"/>
        </svg>
      `;
    }
  });

  // Copy password to clipboard
  copyPasswordBtn.addEventListener('click', () => {
    const password = passwordInput.value;
    if (!password) return;

    navigator.clipboard.writeText(password).then(() => {
      const tooltip = copyPasswordBtn.querySelector('.tooltip');
      tooltip.style.visibility = 'visible';
      tooltip.style.opacity = '1';
      
      setTimeout(() => {
        tooltip.style.opacity = '0';
        tooltip.style.visibility = 'hidden';
      }, 1500);
    }).catch(err => {
      console.error('Failed to copy text: ', err);
    });
  });

  // Update Strength Checker in real-time
  passwordInput.addEventListener('input', () => {
    updateChecker(passwordInput.value);
  });

  // Slider update label
  lengthSlider.addEventListener('input', () => {
    lengthVal.textContent = lengthSlider.value;
  });

  // Generate password action
  generateBtn.addEventListener('click', () => {
    const newPassword = generatePassword();
    passwordInput.value = newPassword;
    updateChecker(newPassword);
    
    // Automatically trigger visual copy tooltip helper
    navigator.clipboard.writeText(newPassword).then(() => {
      const tooltip = copyPasswordBtn.querySelector('.tooltip');
      tooltip.textContent = 'Generated & Copied!';
      tooltip.style.visibility = 'visible';
      tooltip.style.opacity = '1';
      
      setTimeout(() => {
        tooltip.style.opacity = '0';
        tooltip.style.visibility = 'hidden';
        tooltip.textContent = 'Copied!';
      }, 2000);
    }).catch(() => {});
  });

  // Core update view handler
  function updateChecker(password) {
    // checkPasswordStrength function is globally available from src/checker.js
    const result = typeof checkPasswordStrength !== 'undefined' 
      ? checkPasswordStrength(password)
      : { score: 0, rating: 'Weak', criteria: {}, feedback: [] };

    // Update Rating & Score text
    ratingText.textContent = result.rating;
    scoreText.textContent = result.score;

    // Reset and apply rating color classes
    ratingText.className = '';
    ratingText.classList.add(`rating-${result.rating.toLowerCase()}`);

    // Update Progress Bar
    progressBar.className = 'progress-bar'; // Reset width class
    progressBar.classList.add(`width-${result.score}`);

    // Update Checklist States
    Object.keys(criteriaMap).forEach(key => {
      const element = criteriaMap[key];
      const isSatisfied = result.criteria[key];
      if (isSatisfied) {
        element.classList.add('satisfied');
      } else {
        element.classList.remove('satisfied');
      }
    });

    // Update Feedback logs
    feedbackList.innerHTML = '';
    
    if (password.length === 0) {
      feedbackList.innerHTML = '<li class="info-msg">Enter a password to check its strength.</li>';
      return;
    }

    if (result.feedback.length === 1 && result.feedback[0].includes('Great job')) {
      feedbackList.innerHTML = `<li class="success-msg">${result.feedback[0]}</li>`;
    } else {
      result.feedback.forEach(suggestion => {
        const li = document.createElement('li');
        li.textContent = suggestion;
        feedbackList.appendChild(li);
      });
    }
  }

  // Cryptographically Secure Password Generator Helper
  function generatePassword() {
    const length = parseInt(lengthSlider.value);
    const includeUpper = document.getElementById('gen-upper').checked;
    const includeLower = document.getElementById('gen-lower').checked;
    const includeNumbers = document.getElementById('gen-numbers').checked;
    const includeSymbols = document.getElementById('gen-symbols').checked;

    const upperChars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const lowerChars = 'abcdefghijklmnopqrstuvwxyz';
    const numberChars = '0123456789';
    const symbolChars = '!@#$%^&*()_+-=[]{}|;:,.<>?~`';

    let charPool = '';
    let mandatoryChars = [];

    // Ensure at least one character of each checked option is included
    if (includeUpper) {
      charPool += upperChars;
      mandatoryChars.push(upperChars[getRandomInt(upperChars.length)]);
    }
    if (includeLower) {
      charPool += lowerChars;
      mandatoryChars.push(lowerChars[getRandomInt(lowerChars.length)]);
    }
    if (includeNumbers) {
      charPool += numberChars;
      mandatoryChars.push(numberChars[getRandomInt(numberChars.length)]);
    }
    if (includeSymbols) {
      charPool += symbolChars;
      mandatoryChars.push(symbolChars[getRandomInt(symbolChars.length)]);
    }

    // Default fallback (lowercase + numbers) if no option was selected
    if (charPool === '') {
      charPool = lowerChars + numberChars;
      mandatoryChars.push(lowerChars[getRandomInt(lowerChars.length)]);
      document.getElementById('gen-lower').checked = true;
    }

    let generatedPassword = '';
    // Fill the rest of the password length
    for (let i = mandatoryChars.length; i < length; i++) {
      generatedPassword += charPool[getRandomInt(charPool.length)];
    }

    // Combine and shuffle the characters to randomize mandatory positions
    const finalPasswordArray = (generatedPassword + mandatoryChars.join('')).split('');
    
    // Fisher-Yates Shuffle
    for (let i = finalPasswordArray.length - 1; i > 0; i--) {
      const j = getRandomInt(i + 1);
      const temp = finalPasswordArray[i];
      finalPasswordArray[i] = finalPasswordArray[j];
      finalPasswordArray[j] = temp;
    }

    return finalPasswordArray.join('');
  }

  // Cryptographically secure integer retrieval
  function getRandomInt(max) {
    const array = new Uint32Array(1);
    if (window.crypto && window.crypto.getRandomValues) {
      window.crypto.getRandomValues(array);
      return array[0] % max;
    } else {
      // Fallback if not supported (rare in modern browsers)
      return Math.floor(Math.random() * max);
    }
  }

  // Initial call to reset states
  updateChecker('');
});

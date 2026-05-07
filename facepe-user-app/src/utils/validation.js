/**
 * Form Validation Utility
 * Helper functions for validating card details
 */

/**
 * Format card number with spaces every 4 digits
 * @param {string} value - Raw card number
 * @returns {string} Formatted card number
 */
export const formatCardNumber = (value) => {
  const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
  const matches = v.match(/\d{4,16}/g);
  const match = matches && matches[0] || '';
  const parts = [];

  for (let i = 0, len = match.length; i < len; i += 4) {
    parts.push(match.substring(i, i + 4));
  }

  if (parts.length) {
    return parts.join(' ');
  } else {
    return v;
  }
};

/**
 * Format expiry date as MM/YY
 * @param {string} value - Raw expiry date
 * @returns {string} Formatted expiry date
 */
export const formatExpiryDate = (value) => {
  const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
  
  if (v.length >= 2) {
    return v.substring(0, 2) + '/' + v.substring(2, 4);
  }
  
  return v;
};

/**
 * Detect card type based on card number
 * @param {string} cardNumber - Card number
 * @returns {string} Card type (Visa, Mastercard, or Unknown)
 */
export const detectCardType = (cardNumber) => {
  const cleanedNumber = cardNumber.replace(/\s/g, '');
  
  // Visa: starts with 4
  if (/^4/.test(cleanedNumber)) {
    return 'Visa';
  }
  
  // Mastercard: starts with 5 or 2
  if (/^5[1-5]/.test(cleanedNumber) || /^2[2-7]/.test(cleanedNumber)) {
    return 'Mastercard';
  }
  
  return 'Unknown';
};

/**
 * Validate card number using Luhn algorithm
 * @param {string} cardNumber - Card number
 * @returns {boolean} Is valid
 */
export const validateCardNumber = (cardNumber) => {
  const cleanedNumber = cardNumber.replace(/\s/g, '');
  
  if (cleanedNumber.length < 13 || cleanedNumber.length > 19) {
    return false;
  }
  
  let sum = 0;
  let isEven = false;
  
  for (let i = cleanedNumber.length - 1; i >= 0; i--) {
    let digit = parseInt(cleanedNumber[i], 10);
    
    if (isEven) {
      digit *= 2;
      if (digit > 9) {
        digit -= 9;
      }
    }
    
    sum += digit;
    isEven = !isEven;
  }
  
  return sum % 10 === 0;
};

/**
 * Validate expiry date
 * @param {string} expiry - Expiry date in MM/YY format
 * @returns {boolean} Is valid and not expired
 */
export const validateExpiryDate = (expiry) => {
  const parts = expiry.split('/');
  
  if (parts.length !== 2) {
    return false;
  }
  
  const month = parseInt(parts[0], 10);
  const year = parseInt(parts[1], 10);
  
  if (month < 1 || month > 12) {
    return false;
  }
  
  const now = new Date();
  const currentYear = now.getFullYear() % 100;
  const currentMonth = now.getMonth() + 1;
  
  // Add 20 to year if it's 2 digits
  const fullYear = year < 100 ? 2000 + year : year;
  
  // Check if card is expired
  if (fullYear < now.getFullYear() || 
      (fullYear === now.getFullYear() && month < currentMonth)) {
    return false;
  }
  
  return true;
};

/**
 * Validate CVV
 * @param {string} cvv - CVV code
 * @returns {boolean} Is valid
 */
export const validateCVV = (cvv) => {
  const cleanedCVV = cvv.replace(/\s/g, '');
  return cleanedCVV.length >= 3 && cleanedCVV.length <= 4 && /^\d+$/.test(cleanedCVV);
};

/**
 * Validate entire card form
 * @param {Object} formData - Form data object
 * @returns {Object} Validation result with isValid flag and errors
 */
export const validateCardForm = (formData) => {
  const errors = {};
  
  // Validate card number
  const cleanedCardNumber = formData.cardNumber.replace(/\s/g, '');
  if (!cleanedCardNumber || cleanedCardNumber.length < 13) {
    errors.cardNumber = 'Please enter a valid card number';
  } else if (!validateCardNumber(formData.cardNumber)) {
    errors.cardNumber = 'Invalid card number';
  }
  
  // Validate expiry date
  if (!formData.expiry || formData.expiry.length < 5) {
    errors.expiry = 'Please enter a valid expiry date';
  } else if (!validateExpiryDate(formData.expiry)) {
    errors.expiry = 'Card has expired or invalid date';
  }
  
  // Validate CVV
  if (!formData.cvv || formData.cvv.length < 3) {
    errors.cvv = 'Please enter a valid CVV';
  } else if (!validateCVV(formData.cvv)) {
    errors.cvv = 'Invalid CVV';
  }
  
  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
};

export default {
  formatCardNumber,
  formatExpiryDate,
  detectCardType,
  validateCardNumber,
  validateExpiryDate,
  validateCVV,
  validateCardForm,
};

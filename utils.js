/**
 * Utility functions with lowercase names
 * All function names follow lowercase convention
 */

/**
 * Calculate the sum of two numbers
 * @param {number} a - First number
 * @param {number} b - Second number
 * @returns {number} Sum of a and b
 */
function calculatesum(a, b) {
    return a + b;
}

/**
 * Process and transform text data
 * @param {string} text - Input text to process
 * @returns {string} Processed text in uppercase
 */
function processtext(text) {
    return text.toUpperCase().trim();
}

/**
 * Validate if a value is not null or undefined
 * @param {*} value - Value to validate
 * @returns {boolean} True if valid, false otherwise
 */
function validateinput(value) {
    return value !== null && value !== undefined && value !== '';
}

/**
 * Format a user's full name from first and last name
 * @param {string} firstname - User's first name
 * @param {string} lastname - User's last name
 * @returns {string} Formatted full name
 */
function formatname(firstname, lastname) {
    return `${firstname} ${lastname}`.trim();
}

// Export functions for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        calculatesum,
        processtext,
        validateinput,
        formatname
    };
}

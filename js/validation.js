import { VALIDATION_RULES, ERROR_MESSAGES } from './constants.js';

/**
 * Validates title length
 * @param {string} title - The title to validate
 * @returns {Object} - { isValid: boolean, error: string }
 */
export function validateTitleLength(title) {
    if (!title || title.trim().length === 0) {
        return {
            isValid: false,
            error: ERROR_MESSAGES.TITLE_REQUIRED
        };
    }

    const trimmedTitle = title.trim();
    if (trimmedTitle.length < VALIDATION_RULES.MIN_TITLE_LENGTH) {
        return {
            isValid: false,
            error: ERROR_MESSAGES.TITLE_TOO_SHORT
        };
    }

    return { isValid: true, error: '' };
}

/**
 * Checks if title already exists in tasks array
 * @param {string} title - The title to check
 * @param {Array} existingTasks - Array of existing task objects
 * @returns {boolean} - True if title is duplicate, false otherwise
 */
export function isTitleDuplicate(title, existingTasks) {
    const normalizedTitle = title.trim().toLowerCase();
    return existingTasks.some(task => 
        task.title.toLowerCase() === normalizedTitle
    );
}

/**
 * Validates title uniqueness
 * @param {string} title - The title to validate
 * @param {Array} existingTasks - Array of existing task objects
 * @returns {Object} - { isValid: boolean, error: string }
 */
export function validateTitleUniqueness(title, existingTasks) {
    if (isTitleDuplicate(title, existingTasks)) {
        return {
            isValid: false,
            error: ERROR_MESSAGES.TITLE_DUPLICATE
        };
    }

    return { isValid: true, error: '' };
}

/**
 * Validates the entire form data
 * Used when form is submitted
 * @param {Object} formData - Form data object
 * @param {Array} existingTasks - Array of existing tasks
 * @returns {Object} - { isValid: boolean, errors: {} }
 */
export function validateForm(formData, existingTasks) {
    const errors = {};

    // Validate title length
    const lengthValidation = validateTitleLength(formData.title);
    if (!lengthValidation.isValid) {
        errors.title = lengthValidation.error;
    }

    // Validate title uniqueness (only if length is valid)
    if (lengthValidation.isValid) {
        const uniqueValidation = validateTitleUniqueness(formData.title, existingTasks);
        if (!uniqueValidation.isValid) {
            errors.title = uniqueValidation.error;
        }
    }

    // Validate priority
    if (!formData.priority) {
        errors.priority = 'Priority is required';
    }

    return {
        isValid: Object.keys(errors).length === 0,
        errors
    };
}

/**
 * Combined validation for real-time feedback
 * Returns both length and uniqueness validation results
 * @param {string} title - The title to validate
 * @param {Array} existingTasks - Array of existing tasks
 * @returns {Object} - Combined validation result
 */
export function validateTitleRealTime(title, existingTasks) {
    const lengthValidation = validateTitleLength(title);
    
    // Fail fast: if length is invalid, return immediately
    if (!lengthValidation.isValid) {
        return lengthValidation;
    }

    // Check uniqueness only if length is valid
    return validateTitleUniqueness(title, existingTasks);
}

import { STORAGE_KEY } from './constants.js';

/**
 * Saves tasks array to localStorage
 * @param {Array} tasks - Array of task objects to persist
 */
export function saveTasks(tasks) {
    try {
        const tasksJSON = JSON.stringify(tasks);
        localStorage.setItem(STORAGE_KEY, tasksJSON);
    } catch (error) {
        console.error('Failed to save tasks to localStorage:', error);
    }
}

/**
 * Loads tasks from localStorage
 * @returns {Array} - Array of task objects, empty array if none exist
 */
export function loadTasks() {
    try {
        const tasksJSON = localStorage.getItem(STORAGE_KEY);
        
        if (!tasksJSON) {
            return [];
        }

        const tasks = JSON.parse(tasksJSON);
        
        // Validate that we got an array
        if (!Array.isArray(tasks)) {
            return [];
        }

        return tasks;
    } catch (error) {
        console.error('Failed to load tasks from localStorage:', error);
        return [];
    }
}

/**
 * Clears all tasks from localStorage
 * Use with caution - primarily for testing or reset functionality
 */
export function clearTasks() {
    try {
        localStorage.removeItem(STORAGE_KEY);
    } catch (error) {
        console.error('Failed to clear tasks from localStorage:', error);
    }
}

/**
 * Checks if localStorage is available
 * @returns {boolean} - True if localStorage is available and accessible
 */
export function isStorageAvailable() {
    try {
        const test = '__localStorage_test__';
        localStorage.setItem(test, test);
        localStorage.removeItem(test);
        return true;
    } catch (error) {
        return false;
    }
}

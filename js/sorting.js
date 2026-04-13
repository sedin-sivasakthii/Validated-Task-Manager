import { PRIORITY_ORDER } from './constants.js';

/**
 * Sorts tasks by priority (High > Medium > Low) and then by creation date (newest first)
 * Multi-level sort: Primary by priority, secondary by creation date
 * 
 * @param {Array} tasks - Array of task objects to sort
 * @returns {Array} - New sorted array (does not mutate original)
 */
export function sortTasks(tasks) {
    return [...tasks].sort((taskA, taskB) => {
        // Primary sort: by priority
        const priorityDiff = PRIORITY_ORDER[taskA.priority] - PRIORITY_ORDER[taskB.priority];
        
        if (priorityDiff !== 0) {
            return priorityDiff;
        }

        // Secondary sort: by creation date (newest first)
        return new Date(taskB.createdAt) - new Date(taskA.createdAt);
    });
}

/**
 * Sorts tasks by priority only (ignoring date)
 * Useful for intermediate processing if needed
 * 
 * @param {Array} tasks - Array of task objects
 * @returns {Array} - Sorted by priority
 */
export function sortTasksByPriority(tasks) {
    return [...tasks].sort((taskA, taskB) => 
        PRIORITY_ORDER[taskA.priority] - PRIORITY_ORDER[taskB.priority]
    );
}

/**
 * Groups tasks by priority
 * Returns object with priority levels as keys
 * 
 * @param {Array} tasks - Array of task objects
 * @returns {Object} - Tasks grouped by priority
 */
export function groupTasksByPriority(tasks) {
    const grouped = {
        High: [],
        Medium: [],
        Low: []
    };

    tasks.forEach(task => {
        if (grouped[task.priority]) {
            grouped[task.priority].push(task);
        }
    });

    return grouped;
}

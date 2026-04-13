

// Creates a new task object with all required properties
// @param {Object} data - Task data from form
// @param {string} data.title - Task title
// @param {string} data.priority - Priority level (High, Medium, Low)
// @param {string} data.description - Optional task description
// @returns {Object} - Complete task object with id and timestamp

export function createTask(data) {
    return {
        id: generateTaskId(),
        title: data.title.trim(),
        priority: data.priority,
        description: data.description?.trim() || '',
        createdAt: new Date().toISOString(),
        completed: false
    };
}

/**
 * Add new task to the tasks array
 * @param {Array} tasks - Current tasks array
 * @param {Object} newTask - Task object to add
 * @returns {Array} - New tasks array with added task
 */
export function addTask(tasks, newTask) {
    return [...tasks, newTask];
}

/**
 * Removes task from the tasks array by id
 * @param {Array} tasks - Current tasks array
 * @param {string} taskId - ID of task to remove
 * @returns {Array} - New tasks array without the deleted task
 */

export function deleteTask(tasks, taskId) {
    return tasks.filter(task => task.id !== taskId);
}

/**
 * Toggles  completed status of a task
 * @param {Array} tasks - Current tasks array
 * @param {string} taskId - ID of task to toggle
 * @returns {Array} - New tasks array with updated task
 */
export function toggleTaskComplete(tasks, taskId) {
    return tasks.map(task => 
        task.id === taskId 
            ? { ...task, completed: !task.completed }
            : task
    );
}

/**
 * Finds  task by its ID
 * @param {Array} tasks - Tasks array to search
 * @param {string} taskId - ID to find
 * @returns {Object|null} - Task object or null if not found
 */

export function findTaskById(tasks, taskId) {
    return tasks.find(task => task.id === taskId) || null;
}

/**
 * Gets count of tasks
 * @param {Array} tasks - Tasks array
 * @returns {number} - Total number of tasks
 */

export function getTaskCount(tasks) {
    return tasks.length;
}

/**
 * Gets count of completed tasks
 * @param {Array} tasks - Tasks array
 * @returns {number} - Number of completed tasks
 */
export function getCompletedTaskCount(tasks) {
    return tasks.filter(task => task.completed).length;
}

/**
 * Gets count of incomplete tasks
 * @param {Array} tasks - Tasks array
 * @returns {number} - Number of incomplete tasks
 */
export function getIncompleteTaskCount(tasks) {
    return tasks.filter(task => !task.completed).length;
}

/**
 * Generates a unique task ID using timestamp and random number
 * @returns {string} - Unique ID
 */
function generateTaskId() {
    return `task_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}

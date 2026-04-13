//  Follows the DRY principle by defining values in one place

export const PRIORITIES = {
    HIGH: 'High',
    MEDIUM: 'Medium',
    LOW: 'Low'
};

export const PRIORITY_ORDER = {
    [PRIORITIES.HIGH]: 0,
    [PRIORITIES.MEDIUM]: 1,
    [PRIORITIES.LOW]: 2
};

export const STORAGE_KEY = 'taskManager_tasks';

export const VALIDATION_RULES = {
    MIN_TITLE_LENGTH: 3,
    MAX_TITLE_LENGTH: 100
};

export const DOM_SELECTORS = {
    FORM: '#taskForm',
    TASK_TITLE_INPUT: '#taskTitle',
    TASK_PRIORITY_SELECT: '#taskPriority',
    TASK_DESCRIPTION_TEXTAREA: '#taskDescription',
    TITLE_ERROR_DISPLAY: '#titleError',
    SUBMIT_BUTTON: '#submitBtn',
    TASK_LIST: '#taskList',
    EMPTY_STATE: '#emptyState',
    TASK_COUNT: '#taskCount'
};

export const ERROR_MESSAGES = {
    TITLE_REQUIRED: 'Title is required',
    TITLE_TOO_SHORT: `Title must be at least ${VALIDATION_RULES.MIN_TITLE_LENGTH} characters`,
    TITLE_DUPLICATE: 'A task with this title already exists'
};

export const CSS_CLASSES = {
    INVALID: 'invalid',
    VALID: 'valid',
    TASK_ITEM: 'task-item',
    TASK_TITLE: 'task-title',
    TASK_CONTENT: 'task-content',
    TASK_META: 'task-meta',
    PRIORITY_BADGE: 'priority-badge',
    TASK_ACTIONS: 'task-actions',
    COMPLETED: 'completed',
    BTN: 'btn',
    BTN_SUCCESS: 'btn-success',
    BTN_DANGER: 'btn-danger'
};

export const DATA_ATTRIBUTES = {
    TASK_ID: 'data-task-id',
    ACTION: 'data-action'
};

export const ACTIONS = {
    COMPLETE: 'complete',
    DELETE: 'delete'
};

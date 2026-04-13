import { sortTasks } from './sorting.js';
import { saveTasks, loadTasks, isStorageAvailable } from './storage.js';
import {validateTitleRealTime,validateForm } from './validation.js';
import {
    createTask,
    addTask,
    deleteTask,
    toggleTaskComplete
} from './taskService.js';
import {
    renderTasks,
    resetForm,
    setSubmitButtonState,
    setTitleInputState,
    displayTitleError,
    clearTitleError,
    getFormData,
    getTaskIdFromElement,
    getActionFromElement
} from './domRenderer.js';
import { DOM_SELECTORS, ACTIONS } from './constants.js';


let appState = {
    tasks: []
};


function init() {
    console.log('App initializing...');
    loadInitialTasks();
    console.log('Tasks loaded:', appState.tasks.length);
    attachEventListeners();
    console.log('Event listeners attached');
    renderUI();
    console.log('UI rendered');
    
    if (!isStorageAvailable()) {
        console.warn('localStorage is not available. Tasks will not be persisted.');
    }
}


//  Load tasks from localStorage on page load
 
function loadInitialTasks() {
    appState.tasks = loadTasks();
}


// Attach all event listeners
// Runs once during initialization
function attachEventListeners() {
    const form = document.querySelector(DOM_SELECTORS.FORM);
    const titleInput = document.querySelector(DOM_SELECTORS.TASK_TITLE_INPUT);
    const taskList = document.querySelector(DOM_SELECTORS.TASK_LIST);

    // Form submission
    form.addEventListener('submit', handleFormSubmit);

    // Real-time title validation as user types
    titleInput.addEventListener('input', handleTitleInput);

    // validate on priority change
    const prioritySelect = document.querySelector(DOM_SELECTORS.TASK_PRIORITY_SELECT);
    prioritySelect.addEventListener('change', updateSubmitButtonState);

    // Event delegation for task actions (Complete, Delete)
    taskList.addEventListener('click', handleTaskListClick);
}

// form handle
function handleTitleInput(event) {
    const title = event.target.value;
    console.log(' Title input:', title);

    // Validate title against current tasks
    const validation = validateTitleRealTime(title, appState.tasks);
    console.log('Validation result:', validation);

    if (!validation.isValid) {
        setTitleInputState('invalid');
        displayTitleError(validation.error);
        setSubmitButtonState(false);
        console.log('Button disabled - title invalid');
        return;
    }

    setTitleInputState('valid');
    clearTitleError();
    updateSubmitButtonState();
    console.log('Title valid - checking full form...');
}


//  Updates submit button state based on form validity

function updateSubmitButtonState() {
    const formData = getFormData();
    console.log(' Form data:', formData);
    const validation = validateForm(formData, appState.tasks);
    console.log(' Form validation:', validation);
    setSubmitButtonState(validation.isValid);
    console.log('Button enabled:', validation.isValid);
}


 //Handles form submission (Create new task)
 
function handleFormSubmit(event) {
    event.preventDefault();
    console.log('Form submitted!');

    const formData = getFormData();
    const validation = validateForm(formData, appState.tasks);
    console.log('Submission validation:', validation);

    if (!validation.isValid) {
        console.error('Form invalid - cannot submit');
        setSubmitButtonState(false);
        return;
    }

    console.log('Form valid - creating task');
    // Create and add new task
    const newTask = createTask(formData);
    console.log('Task created:', newTask);
    appState.tasks = addTask(appState.tasks, newTask);
    console.log('Tasks now:', appState.tasks.length);

    // Update storage and UI
    persistAndRender();
    console.log('Persisted and rendered');

    // Reset form for next task
    resetForm();
    console.log('Form reset');
}

function handleTaskListClick(event) {
    const button = event.target.closest('button');

    if (!button) {
        return;
    }

    const taskId = getTaskIdFromElement(button);
    const action = getActionFromElement(button);

    if (!taskId || !action) {
        return;
    }

    if (action === ACTIONS.COMPLETE) {
        handleCompleteTask(taskId);
    } else if (action === ACTIONS.DELETE) {
        handleDeleteTask(taskId);
    }
}

/**
 * Marks a task as complete
 * @param {string} taskId - ID of task to complete
 */

function handleCompleteTask(taskId) {
    appState.tasks = toggleTaskComplete(appState.tasks, taskId);
    persistAndRender();
}

/**
 * Deletes a task
 * @param {string} taskId - ID of task to delete
 */
function handleDeleteTask(taskId) {
    appState.tasks = deleteTask(appState.tasks, taskId);
    persistAndRender();
}

// UI Rendering

function renderUI() {
    const sortedTasks = sortTasks(appState.tasks);
    renderTasks(sortedTasks);
}


// Persists state to storage and updates UI, called when tasks are modified
 
function persistAndRender() {
    saveTasks(appState.tasks);
    renderUI();
}

// Start the application when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}

//  DOM rendering and manipulation
//  Principle: Single Responsibility - all UI updates here
//  Principle: Negative Space Programming - minimal nesting, clear flow
 

import {
    DOM_SELECTORS,
    CSS_CLASSES,
    DATA_ATTRIBUTES,
    ACTIONS
} from './constants.js';


 // Clears the task list DOM
 
export function clearTaskList() {
    const taskList = document.querySelector(DOM_SELECTORS.TASK_LIST);
    taskList.innerHTML = '';
}


// Renders a single task as a DOM element
// @param {Object} task - Task object to render
//  @returns {HTMLElement} - Task DOM element

export function createTaskElement(task) {
    const taskItem = document.createElement('li');
    taskItem.className = CSS_CLASSES.TASK_ITEM;
    taskItem.classList.add(`priority-${task.priority.toLowerCase()}`);
    
    if (task.completed) {
        taskItem.classList.add(CSS_CLASSES.COMPLETED);
    }

    const content = document.createElement('div');
    content.className = CSS_CLASSES.TASK_CONTENT;
    
    const title = document.createElement('div');
    title.className = CSS_CLASSES.TASK_TITLE;
    title.textContent = task.title;
    
    const meta = createTaskMeta(task);

    // 👉 NEW: description element (hidden by default)
    const description = document.createElement('div');
    description.className = 'task-description';
    description.textContent = task.description;
    description.style.display = 'none';
    
    // Append elements
    content.appendChild(title);
    content.appendChild(meta);
    content.appendChild(description);
    
    const actions = createTaskActions(task.id);
    
    taskItem.appendChild(content);
    taskItem.appendChild(actions);
    taskItem.setAttribute(DATA_ATTRIBUTES.TASK_ID, task.id);

    taskItem.addEventListener('click', (e) => {
            if (e.target.closest('button')) return;

            description.style.display =
                description.style.display === 'none' ? 'block' : 'none';
        });

    return taskItem;
}


 //Creates the metadata display for a task (priority badge)
 //@param {Object} task - Task object
 //@returns {HTMLElement} - Meta container
 
function createTaskMeta(task) {
    const meta = document.createElement('div');
    meta.className = CSS_CLASSES.TASK_META;
    
    const badge = document.createElement('span');
    badge.className = `${CSS_CLASSES.PRIORITY_BADGE} ${task.priority.toLowerCase()}`;
    badge.textContent = task.priority;
    
    meta.appendChild(badge);
    return meta;
}


 // Creates the action buttons for a task (Complete, Delete)
//@param {string} taskId - Task ID
 // @returns {HTMLElement} - Actions container
 
function createTaskActions(taskId) {
    const actions = document.createElement('div');
    actions.className = CSS_CLASSES.TASK_ACTIONS;
    
    const completeBtn = document.createElement('button');
    completeBtn.className = `${CSS_CLASSES.BTN} ${CSS_CLASSES.BTN_SUCCESS}`;
    completeBtn.textContent = 'Mark Complete';
    completeBtn.setAttribute(DATA_ATTRIBUTES.TASK_ID, taskId);
    completeBtn.setAttribute(DATA_ATTRIBUTES.ACTION, ACTIONS.COMPLETE);
    
    const deleteBtn = document.createElement('button');
    deleteBtn.className = `${CSS_CLASSES.BTN} ${CSS_CLASSES.BTN_DANGER}`;
    deleteBtn.textContent = 'Delete';
    deleteBtn.setAttribute(DATA_ATTRIBUTES.TASK_ID, taskId);
    deleteBtn.setAttribute(DATA_ATTRIBUTES.ACTION, ACTIONS.DELETE);
    
    actions.appendChild(completeBtn);
    actions.appendChild(deleteBtn);
    
    return actions;
}


 // Renders all tasks to the DOM
 //@param {Array} tasks - Array of task objects to render
 
export function renderTasks(tasks) {
    clearTaskList();
    
    if (tasks.length === 0) {
        showEmptyState();
        updateTaskCount(0);
        return;
    }

    hideEmptyState();
    
    const taskList = document.querySelector(DOM_SELECTORS.TASK_LIST);
    
    tasks.forEach(task => {
        const taskElement = createTaskElement(task);
        taskList.appendChild(taskElement);
    });

    updateTaskCount(tasks.length);
}


 //Shows the empty state message
 
export function showEmptyState() {
    const emptyState = document.querySelector(DOM_SELECTORS.EMPTY_STATE);
    emptyState.style.display = 'block';
}


 //Hides the empty state message
 
export function hideEmptyState() {
    const emptyState = document.querySelector(DOM_SELECTORS.EMPTY_STATE);
    emptyState.style.display = 'none';
}


 //Updates the task count display
 //@param {number} count - Number of tasks
 
export function updateTaskCount(count) {
    const countDisplay = document.querySelector(DOM_SELECTORS.TASK_COUNT);
    const label = count === 1 ? 'task' : 'tasks';
    countDisplay.textContent = `${count} ${label}`;
}


  //Sets validation state on title input field
  //@param {string} state - 'valid', 'invalid', or 'neutral'
 
export function setTitleInputState(state) {
    const input = document.querySelector(DOM_SELECTORS.TASK_TITLE_INPUT);
    
    input.classList.remove(CSS_CLASSES.VALID, CSS_CLASSES.INVALID);
    
    if (state === 'valid') {
        input.classList.add(CSS_CLASSES.VALID);
    } else if (state === 'invalid') {
        input.classList.add(CSS_CLASSES.INVALID);
    }
}

 // Displays error message for title field
 //@param {string} message - Error message to display
 
export function displayTitleError(message) {
    const errorDisplay = document.querySelector(DOM_SELECTORS.TITLE_ERROR_DISPLAY);
    errorDisplay.textContent = message;
}


 //Clears title error message

export function clearTitleError() {
    displayTitleError('');
}


//  Updates submit button enabled/disabled state
//   @param {boolean} isEnabled - Whether button should be enabled
 
export function setSubmitButtonState(isEnabled) {
    const button = document.querySelector(DOM_SELECTORS.SUBMIT_BUTTON);
    button.disabled = !isEnabled;
}

//  Resets the form to empty state
//   @returns {void}
export function resetForm() {
    const form = document.querySelector(DOM_SELECTORS.FORM);
    form.reset();
    clearTitleError();
    setTitleInputState('neutral');
    setSubmitButtonState(false);
}

//  get form data from the form fields
//  @returns {Object} - Form data object

export function getFormData() {
    const titleInput = document.querySelector(DOM_SELECTORS.TASK_TITLE_INPUT);
    const prioritySelect = document.querySelector(DOM_SELECTORS.TASK_PRIORITY_SELECT);
    const descriptionTextarea = document.querySelector(DOM_SELECTORS.TASK_DESCRIPTION_TEXTAREA);

    return {
        title: titleInput.value,
        priority: prioritySelect.value,
        description: descriptionTextarea.value
    };
}


//  Gets the task ID from a button element
//  @param {HTMLElement} element - Button element
//  @returns {string|null} - Task ID or null if not found

export function getTaskIdFromElement(element) {
    return element.getAttribute(DATA_ATTRIBUTES.TASK_ID);
}


//  Gets the action type from a button element
//  @param {HTMLElement} element - Button element
//  @returns {string|null} - Action type (complete, delete) or null

export function getActionFromElement(element) {
    return element.getAttribute(DATA_ATTRIBUTES.ACTION);
}

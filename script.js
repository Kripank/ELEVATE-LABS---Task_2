document.addEventListener('DOMContentLoaded', () => {
    const taskInput = document.getElementById('taskInput');
    const addButton = document.getElementById('addButton');
    const taskList = document.getElementById('taskList');

    // Create a new task element
    function createTaskElement(taskText) {
        const listItem = document.createElement('li');

        const span = document.createElement('span');
        span.textContent = taskText;

        const removeBtn = document.createElement('button');
        removeBtn.textContent = '✖';
        removeBtn.className = 'remove-btn';

        listItem.appendChild(span);
        listItem.appendChild(removeBtn);

        return listItem;
    }

    // Add task function
    function addTask() {
        const taskText = taskInput.value.trim();
        if (taskText === '') {
            alert('Please enter a task!');
            return;
        }

        const taskItem = createTaskElement(taskText);
        taskList.appendChild(taskItem);

        taskInput.value = '';
        taskInput.focus();
    }

    // Handle clicks inside the task list
    function handleTaskListClick(event) {
        const target = event.target;

        // Delete task
        if (target.classList.contains('remove-btn')) {
            const listItem = target.closest('li');
            listItem.remove();
        }

        // Mark task as completed
        else if (target.tagName === 'SPAN') {
            const listItem = target.closest('li');
            listItem.classList.toggle('completed');
        }
    }

    // Event Listeners
    addButton.addEventListener('click', addTask);
    taskInput.addEventListener('keypress', (event) => {
        if (event.key === 'Enter') {
            addTask();
        }
    });
    taskList.addEventListener('click', handleTaskListClick);
});

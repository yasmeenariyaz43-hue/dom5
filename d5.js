// Select elements from the HTML
const taskInput = document.getElementById('taskInput');
const addTaskButton = document.getElementById('addTaskButton');
const taskList = document.getElementById('taskList');

// Function to create and add a new task item
function addTask() {
    const taskText = taskInput.value.trim();

    // Handle edge case: empty input field should not add a task
    if (taskText === '') {
        alert("Please enter a task!");
        return;
    }

    // Create the new list item
    const li = document.createElement('li');
    li.textContent = taskText;

    // Create the "Complete" button
    const completeButton = document.createElement('button');
    completeButton.textContent = 'Complete';
    completeButton.addEventListener('click', function() {
        // Mark the task as completed (toggle the class)
        li.classList.toggle('completed');
    });

    // Create the "Delete" button
    const deleteButton = document.createElement('button');
    deleteButton.textContent = 'Delete';
    deleteButton.addEventListener('click', function() {
        // Remove the parent list item when clicked
        li.remove();
    });

    // Append buttons to the list item, and the list item to the UL
    li.appendChild(completeButton);
    li.appendChild(deleteButton);
    taskList.appendChild(li);

    // Clear the input field after adding the task
    taskInput.value = '';
    taskInput.focus(); // Keep input focused for quick entry
}

// Add event listener to the "Add Task" button
addTaskButton.addEventListener('click', addTask);

// Optional: Allow pressing 'Enter' key to add a task from the input field
taskInput.addEventListener('keypress', function(event) {
    if (event.key === 'Enter') {
        addTask();
    }
});

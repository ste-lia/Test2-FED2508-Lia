let taskFromStorage = localStorage.getItem('task');

let task = {
}

if (taskFromStorage) {
	task = JSON.parse(taskFromStorage)
updateDOM()
}

function updateDOM() {
	let todos = JSON.parse(localStorage.getItem(todos));


	function renderTasks() {
		
	


   let taskList = document.querySelector('.taskContent');
	
	taskList.innerHTML = "";


   let listItem = document.createElement('li');
      listItem.classList.add('taskCartElement')

   listItem.textContent = 
}


	let removeButton = document.createElement('button');

      removeButton.textContent = 'Sterge';

      removeButton.addEventListener('click', () => {
            deleteProduct(task)
      })

      listItem.insertAdjacentElement('beforeend', removeButton);

      taskList.insertAdjacentElement('beforeend', listItem)
}
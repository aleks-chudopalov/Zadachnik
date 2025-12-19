document.addEventListener('DOMContentLoaded', () =>
{

const taskInput = document.getElementById("task-input");

const addTaskBtn = document.getElementById("add-task-btn");

const taskList = document.getElementById("task-list");

const emptyImg = document.getElementsByClassName("empty")[0];

const tasksSection = document.querySelector('.section__tasks');

const toggleEmptyState = () => {   	// проверка - есть ли tasks, если нет будет - картинка
if(taskList.children.length === 0)
{emptyImg.style.display = "block";
tasksSection.style.width = ""; 
// если список пуст - картинка на месте, div не мешает
}
else{
emptyImg.style.display = "none";
tasksSection.style.width = "100%";
// если картинки нет, div - 100%
}
}

const updateProgress = () => {
 const compliteTasks = document.getElementById("complite-tasks");
 compliteTasks.innerHTML = document.querySelectorAll(".li-checkbox:checked").length;
 
 const allTasks = document.getElementById("all-tasks");
allTasks.innerHTML = taskList.children.length;

document.getElementById("progress").style.width =
 `${(compliteTasks.innerHTML / allTasks.innerHTML)*100}%`;


if(document.getElementById("progress").style.width == "100%"){

 confetti({
  particleCount: 200,
  spread: 70,
  origin: { y: 0.6 },
});
}

};

const saveToLocalStorage = () =>{

const tasks = Array.from(taskList.querySelectorAll('li')).
map( li=> ({   
  text: li.querySelector('span').textContent,
  completed: li.querySelector('.li-checkbox').checked
}));

localStorage.setItem('tasks', JSON.stringify(tasks));
};

const loadFromLS = () =>{

const saveTasks = JSON.parse(localStorage.getItem('tasks'))||[];
saveTasks.forEach(({text, completed}) => addTask(text, completed)); 
// console.dir(saveTasks); показать в консоль полученные данные
toggleEmptyState();
updateProgress(); 

};


const addTask = (text, completed ) => {  /*функция обработки события */
	event.preventDefault();     // text, completed  для локал. сохр
/*  метод объекта Event в JS, 	который отменяет действие по умолч, 
	которое обычно выполняется в ответ на 
	определённое событие. Например, при клике на 
	ссылку браузер обычно перенаправляет пользователя на другую 
	страницу, но вызов preventDefault() отменяет это действие, 
	оставляя пользователя на текущей странице.  */ 

    var taskText = taskInput.value.trim()||text;  // text для локал. сохр
    // примет  text только если будет вызван из const loadFromLS
// trim() — метод в JS, который удаляет пробелы с обоих концов строки. 
if(!taskText){return;}

const addLi = document.createElement('li');
// addLi.textContent = taskText;

addLi.innerHTML = `
<input type="checkbox" class="li-checkbox" >
<span>${taskText}</span>
<div class="task-buttons">
<button class="edit-btn"><i class="fa-solid fa-pen"></i></button>
<button class="delete-btn"><i class="fa-solid fa-trash"></i></button>
</div>
`;



const editBtn = addLi.querySelector('.edit-btn');

editBtn.addEventListener('click', 	function start() {
	 
	 if(!addLi.querySelector('.li-checkbox').checked){
	const textEd = addLi.querySelector('span').innerHTML;
	 addLi.querySelector('span').innerHTML =`
	 <input type="text" class="input-edit" value="${textEd}">
	 <button class="chandge-btn">ОК</button>
	 `;
 	editBtn.style.display = 'none';
    }
 addLi.querySelector('.chandge-btn').addEventListener('click', 	function() {
 		const textEdit = addLi.querySelector('.input-edit').value;
 		addLi.querySelector('span').innerHTML =
 		`${textEdit}`;
 		editBtn.style.display = 'inline-block';

		saveToLocalStorage(); 		
 		});
});


addLi.querySelector('.delete-btn').addEventListener('click', 	function() {
		addLi.remove(); 
		toggleEmptyState();
		updateProgress();
		saveToLocalStorage(); 	
	});


if(completed==true){
addLi.querySelector('.li-checkbox').checked=true;
addLi.querySelector('span').style.textDecoration = 
"2px line-through #000";
	}

addLi.querySelector('.li-checkbox').addEventListener('change', function() {

 if (this.checked ) {
addLi.querySelector('span').style.textDecoration = "2px line-through #000";
  } else {
addLi.querySelector('span').style.textDecoration = "";
  }
updateProgress();
saveToLocalStorage(); 	
});

taskList.appendChild(addLi); 
taskInput.value = '';

toggleEmptyState(); 
// убирает img

}

addTaskBtn.addEventListener('click', () => addTask()); 
// когда было ('click', addTask); добавлялись задачи с пустыми значениями
// когда  ('click',  addTask()) тоже норм
addTaskBtn.addEventListener('click', updateProgress); 
addTaskBtn.addEventListener('click', saveToLocalStorage); 
taskInput.addEventListener('keypress', (e) =>{
	// e.preventDefault(); 
if (event.key === "Enter") {

addTask();   //	addTask(e);  - добавлялись задачи с пустыми значениями
updateProgress();
saveToLocalStorage(); 	
}
});
// при нажатии на кнопку + или Enter, срабатывает addTask
loadFromLS();


});

 // alert(document.getElementById('task-input').style.flex );
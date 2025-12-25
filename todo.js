let todoList=[
  {
    item:'Buy Milk', 
    dueDate:'25/12/2025'
  },
  {
    item: 'Go to College', 
    dueDate:'25/12/2025'
  }
];
let savedTodos = localStorage.getItem('todoList');
if (savedTodos) {
  todoList = JSON.parse(savedTodos);
}

function saveTodos(){
  localStorage.setItem('todoList', JSON.stringify(todoList));
}

displayItems();

function addTodo(){
  let inputElement=document.querySelector('#todo-input');
  let dateElement=document.querySelector('#todo-date');

  let todoItem=inputElement.value;
  let todoDate=dateElement.value;
  todoList.push({item: todoItem, dueDate: todoDate});
  inputElement.value='';
  dateElement.value='';

  saveTodos();
  displayItems();
}

function displayItems(){
  let containerElement=document.querySelector('.todo-container');
  let newHtml='';

  for(let i=0; i<todoList.length;i++){

    let {item, dueDate}=todoList[i];

    newHtml+=`
    <div class="todo-row">
    <span class="todo-text">${item}</span>
    <span>${dueDate}</span>
    <button class="btn-delete" onclick="todoList.splice(${i}, 1);saveTodos(); displayItems();">
    Delete</button>
    </div>
    `;
  }
  containerElement.innerHTML=newHtml;
}
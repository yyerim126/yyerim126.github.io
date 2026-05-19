// =====================
// 랜덤 배경 이미지
// =====================

const bg = document.querySelector("#bg");

const images = [
  "images/1.jpg",
  "images/2.webp",
  "images/3.webp",
  "images/4.webp",
  "images/5.webp"
];

const chosenImage = images[Math.floor(Math.random() * images.length)];

bg.style.backgroundImage = `url(${chosenImage})`;


// =====================
// 시계
// =====================

const clock = document.querySelector("#clock");

function getClock(){

  const date = new Date();

  const hours = String(date.getHours()).padStart(2,"0");
  const minutes = String(date.getMinutes()).padStart(2,"0");
  const seconds = String(date.getSeconds()).padStart(2,"0");

  clock.innerText = `${hours}:${minutes}:${seconds}`;
}

getClock();

setInterval(getClock,1000);


// =====================
// 로그인
// =====================

const loginForm = document.querySelector("#login-form");
const loginInput = loginForm.querySelector("input");

const greeting = document.querySelector("#greeting");

const HIDDEN_CLASSNAME = "hidden";
const USERNAME_KEY = "username";

function paintGreeting(username){

  greeting.innerText = `안녕하세요, ${username}님!`;

  greeting.classList.remove(HIDDEN_CLASSNAME);
}

function onLoginSubmit(event){

  event.preventDefault();

  loginForm.classList.add(HIDDEN_CLASSNAME);

  const username = loginInput.value;

  localStorage.setItem(USERNAME_KEY, username);

  paintGreeting(username);
}

const savedUsername = localStorage.getItem(USERNAME_KEY);

if(savedUsername === null){

  loginForm.addEventListener("submit", onLoginSubmit);

}else{

  loginForm.classList.add(HIDDEN_CLASSNAME);

  paintGreeting(savedUsername);
}


// =====================
// 투두리스트
// =====================

const toDoForm = document.querySelector("#todo-form");
const toDoInput = toDoForm.querySelector("input");

const toDoList = document.querySelector("#todo-list");

const TODOS_KEY = "todos";

let toDos = [];

function saveToDos(){

  localStorage.setItem(TODOS_KEY, JSON.stringify(toDos));
}

function deleteToDo(event){

  const li = event.target.parentElement;

  li.remove();

  toDos = toDos.filter((toDo) => toDo.id !== parseInt(li.id));

  saveToDos();
}

function paintToDo(newTodo){

  const li = document.createElement("li");

  li.id = newTodo.id;

  const span = document.createElement("span");

  span.innerText = newTodo.text;

  const button = document.createElement("button");

  button.innerText = "❌";

  button.addEventListener("click", deleteToDo);

  li.appendChild(span);
  li.appendChild(button);

  toDoList.appendChild(li);
}

function handleToDoSubmit(event){

  event.preventDefault();

  const newTodo = toDoInput.value;

  toDoInput.value = "";

  const newTodoObj = {
    text:newTodo,
    id:Date.now(),
  };

  toDos.push(newTodoObj);

  paintToDo(newTodoObj);

  saveToDos();
}

toDoForm.addEventListener("submit", handleToDoSubmit);

const savedToDos = localStorage.getItem(TODOS_KEY);

if(savedToDos !== null){

  const parsedToDos = JSON.parse(savedToDos);

  toDos = parsedToDos;

  parsedToDos.forEach(paintToDo);
}


const todoForm = document.getElementById('todoForm');
const todoItemControl = document.getElementById('todoItem');
const addTodoBtn = document.getElementById('submitbtn');
const updateBtn = document.getElementById('updatebtn');

let todoArr 
if(localStorage.getItem('todoArr')){
    todoArr=JSON.parse(localStorage.getItem('todoArr'))
}else{
    todoArr=[]
}
	
function snackbar(msg,iconValue){
    Swal.fire({
		title: msg,
		timer: 3000,
        icon:iconValue
	})

}


const uuid = () => {
	return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, character => {
		const random = Math.random() * 16 | 0;
		const value = character === 'x' ? random : (random & 0x3 | 0x8);
		return value.toString(16);
	});
};


function createLists(arr) {
	let result = `<ul class="list-group">`
	arr.forEach(ele => {
		result += `<li 
		id="${ele.todoId}"
		 class="list-group-item d-flex justify-content-between align-items-center">
		<strong>${ele.todoItem}</strong>
		<div>
		   <i onclick="onEdit(this)" class="fa-solid fa-pen-to-square fa-2x text-primary" role="button"></i>
		   <i onclick="onRemove(this)" class="fa-solid fa-trash fa-2x text-danger" role="button"></i>
		</div>
		</li>`

	})
	result += `</ul>`
	const todoContainer = document.getElementById('todoContainer');
	todoContainer.innerHTML = result
}
createLists(todoArr)


function onTodosubmit(eve){
	eve.preventDefault()
	let todoObj = {
		todoItem: todoItemControl.value,
		todoId: uuid()
	}
	todoForm.reset()
	todoArr.push(todoObj)
    localStorage.setItem('todoArr',JSON.stringify(todoArr))

	let li = document.createElement('li');
    li.id=todoObj.todoId;
	li.className = 'list-group-item d-flex justify-content-between align-items-center'
	li.innerHTML = `
            <strong>${todoObj.todoItem}</strong>
                      <div>
                         <i onclick="onEdit(this)" class="fa-solid fa-pen-to-square fa-2x text-primary" role="button"></i>
		                  <i onclick="onRemove(this)" class="fa-solid fa-trash fa-2x text-danger" role="button"></i>
		               </div>


`
	let ul = document.querySelector('#todoContainer ul')
	ul.append(li)

	Swal.fire({
		title: `New todo item ${todoObj.todoItem} is added successfully`,
		timer: 3000,
	})

}


function onRemove(ele){
let REMOVE_ID = ele.closest('li').id
let getConfirm=confirm(
	`Are you sure you want to remove this todo item with id ${REMOVE_ID}`
)
if(getConfirm) {
let getIndex=todoArr.findIndex(t => t.todoId === REMOVE_ID)
todoArr.splice(getIndex, 1)
localStorage.setItem('todoArr',JSON.stringify(todoArr))
ele.closest('li').remove()
}
}
let EDIT_ID

function onEdit(ele){
	let EDIT_ID = ele.closest('li').id;
    localStorage.setItem("EDIT_ID",EDIT_ID)
	let EDIT_OBJ = todoArr.find(t => t.todoId === EDIT_ID)
	todoItemControl.value = EDIT_OBJ.todoItem
	addTodoBtn.classList.add('d-none')
	updateBtn.classList.remove('d-none')
}

function onTodoUpdate(){
	let UPDATED_ID =localStorage.getItem('EDIT_ID');
    localStorage.removeItem('EDIT_ID')
let UPDATED_OBJ = {
	todoItem:todoItemControl.value,
	todoId:UPDATED_ID
}
console.log(UPDATED_OBJ)
todoForm.reset()

let getIndex = todoArr.findIndex(t => {
	return t.todoId === UPDATED_ID
})
todoArr[getIndex] = UPDATED_OBJ


let li=document.getElementById(UPDATED_ID)
li.firstElementChild.textContent=UPDATED_OBJ.todoItem


updateBtn.classList.add('d-none')
addTodoBtn.classList.remove('d-none')

}


todoForm.addEventListener('submit', onTodosubmit)
updateBtn.addEventListener('click',onTodoUpdate)

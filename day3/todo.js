let input = document.querySelector('#task');
let addtaskbtn = document.querySelector('#addtask');
let ul = document.querySelector('ul');

addtaskbtn.addEventListener('click', function(){
    let li = document.createElement('li');
    li.textContent = input.value;
    ul.appendChild(li);

    //add my task in localstorge
    localStorage.setItem('taskdata',ul.innerHTML)
})

function addonscreen(){
    ul.innerHTML = localStorage.getItem('taskdata');
}

addonscreen();
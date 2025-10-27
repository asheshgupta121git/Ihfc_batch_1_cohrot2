let heading1 = document.getElementById('head1');

let heading2 = document.querySelector('#head2');

let heading3 = document.querySelector('h3');

let heading4 = document.querySelector('.head4');


heading1.textContent = "head one of js with get element by id";

heading4.textContent = "head four of js by query selector";

// style property change 
let key = document.querySelector('#key');
let keybtn = document.querySelector('#keybtn');

keybtn.addEventListener('click', function(){
    key.style.fontSize = "40px";
    key.style.color = "purple";
    key.style.backgroundColor = "lightgreen";
    key.textContent = "this is car key";
})

let horn = document.querySelector('#horn');
let hornbtn = document.querySelector('#hornbtn');

hornbtn.addEventListener('click', function(){
    horn.style.fontSize = "80px";
    horn.style.color = "red";
    horn.textContent = "horn !!!";
})



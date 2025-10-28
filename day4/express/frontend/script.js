let api = 'http://localhost:3000/api/message';

fetch(api)
.then(response => response.json())
.then(data => {
    console.log(data.reply);
    document.querySelector('h1').textContent = data.reply;
})
.catch(err=>{
    console.error(err);
})
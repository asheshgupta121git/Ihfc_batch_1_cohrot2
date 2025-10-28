let btn = document.querySelector('button');
let input = document.querySelector('input');
let para = document.querySelector('p');


btn.addEventListener('click', showOnPage)

function showOnPage(){

    let inputValue = input.value;

    async function getData(){

        let response =
    await fetch('https://openrouter.ai/api/v1/chat/completions', {
        method: 'POST',
        headers: {
          Authorization: 'Bearer <paste your api key here>',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: 'tngtech/deepseek-r1t2-chimera:free',
          messages: [
            {
              role: 'user',
              content: inputValue,
            },
          ],
        }),
      });
    
      let data = await response.json();
      console.log(data);
    //   console.log(data.choices[0].message.content);
      para.textContent = data.choices[0].message.content;
    
    }
    
    getData();
    

}




  
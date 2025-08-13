let array = [];
let inputValue = document.getElementById('inp');
let ol = document.getElementById('list');

function add(){
    let newTask = inputValue.value;
    if(newTask !== ""){
array.push(newTask);
    inputValue.value =''
    render();}
    
}


render();
function render(){
    ol.innerHTML = ``;
    for(let i=0; i<array.length; i++){
        ol.innerHTML += `<li><span> ${array[i]}</span> <button style=" padding: 5px;
            background-color: yellow;
            outline: none;
            border: none;
            font-size: 18px;" onclick="edit(${i})">✏</button>
        <button style=" padding: 5px;
            background-color: red;
            outline: none;
            border: none;
            font-size: 18px;" onclick="del(${i})">❌</button>
        `
    }
}

function edit(indx) {
      let updateValue = prompt('Enter your updated to-do work:');
    //   console.log(indx);
      
      
       if(updateValue!== ""){
         array.splice(indx, 1, updateValue);
        render();
       }
    }

    function del(indx) {
      array.splice(indx, 1);
      render();
    }

    render();
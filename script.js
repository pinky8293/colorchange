const randonbtn = document.querySelector('.randomBtn')
const colorInput = document.querySelector('#colorInput')
const applyBtn = document.querySelector('.applyBtn')

let  currentColorValue = document.querySelector('.currentColorValue')

const container = document.querySelector('.container')

const colorArray = ['red', 'blue', 'green', 'yellow','lightseagreen', 'cyan','tomato','lightcoral','acqua','white', 'black'];

const generateRandomColor = () =>{
   const randomNumber = Math.floor(Math.random()* colorArray.length)
return colorArray[randomNumber]
  
}


const changeColor = (color) =>{
  container.style.backgroundColor = color;
  currentColorValue.innerText = color;
}

const handleRandomBtnClick = () => {
   let color = generateRandomColor();
   changeColor(color);
   console.log(color);
}

const handleApplybtnClick = () =>{
    const color = colorInput.value;
    changeColor(color);
}

randonbtn.addEventListener('click', handleRandomBtnClick);
applyBtn.addEventListener('click', handleApplybtnClick);


let btn1 =document.getElementById("myButton");
let btn2 =document.getElementById("myButton2");

const hexValues = () => {
    let myHexValues="0123456789abcdef";
    let colors="#";
    for(let i = 0; i<6; i++) {
        colors = colors + myHexValues[Math.floor(Math.random() * 16)];
    }
    return colors;
}


const handlebutton1 = () => {
    let rgb1=hexValues();
    console.log(rgb1);

}

const handlebutton2 = () => {
    let rgb2=hexValues();
    console.log(rgb2)
}

btn1.addEventListener("click", handlebutton1);
btn2.addEventListener("click", handlebutton2);

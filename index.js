const secondhand = document.querySelector('.second-hand');
const minutehand = document.querySelector('.min-hand');
const hourhand = document.querySelector('.hour-hand');
function settime(){
    const time =new Date();

    const seconds = time.getSeconds();
    const minutes = time.getMinutes();
    const hours = time.getHours();
    console.log(hours);

    const seconddegree = ((seconds/60)*360)+90;
    const minutedegree = ((minutes/60)*360)+90;
    const hourdegree =  ((hours/60)*360)+90;

    secondhand.style.transform=`rotate(${seconddegree}deg)`;
    minutehand.style.transform=`rotate(${minutedegree}deg)`;
    hourhand.style.transform=`rotate(${hourdegree}deg)`;

}
setInterval(settime,1000);

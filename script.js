const loading = document.getElementById("loading");
const hero = document.getElementById("hero");
const typing = document.getElementById("typing");
const button = document.getElementById("startBtn");
const music = document.getElementById("bgMusic");
const timeline = document.getElementById("timeline");

const message =
"Hi Sayang ❤️\n\nDi antara miliaran manusia,\naku bersyukur semesta mempertemukanku denganmu.";

setTimeout(() => {

    loading.style.opacity = "0";

    setTimeout(() => {

        loading.style.display = "none";

        hero.style.display = "block";

        typeWriter();

    },1000);

},4000);

let i = 0;

function typeWriter(){

    if(i < message.length){

        typing.innerHTML += message.charAt(i);

        i++;

        setTimeout(typeWriter,50);

    }

}

button.addEventListener("click",()=>{

    music.play();

    timeline.scrollIntoView({

        behavior:"smooth"

    });

});
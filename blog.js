const cookie = document.querySelector(".clickity");
const image = document.querySelector(".hidden");
const box=document.querySelector(".cookiebox");
const cog = document.getElementById("cog");
let angle = 0;



cookie.addEventListener("click",function(){
    const clone = image.cloneNode(true);

    clone.style.display ="block";
    clone.style.position ="absolute";

    let size = Math.random()*60+70;

    
    clone.style.width=size+"px";
    clone.style.height="auto";

    clone.style.left=Math.random()*100+"%";
    clone.style.top=Math.random()*100+"%";
    
   
    
    
    box.appendChild(clone);
});
cog.addEventListener("click",function(){
    cookie.classList.toggle("rotated");
});

cog.addEventListener("click",() => {
    angle+=360;
    cog.style.transform = `rotate(${angle}deg)`;
});

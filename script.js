const totalLevels = 3;
let completed = [];

const levelButtons = document.getElementById('levelButtons');
const levelContainer = document.getElementById('levelContainer');
const menu = document.getElementById('menu');
const levelPopup = document.getElementById('levelPopup');
const winPopup = document.getElementById('winPopup');
const giantHeart = document.getElementById('giantHeart');
const finalPhotoArea = document.getElementById('finalPhotoArea');

function hideAll(){
  document.querySelectorAll('.screen,.popup,.level-screen')
    .forEach(el=>el.style.display='none');
}

function createLevels(){
  levelButtons.innerHTML='';

  for(let i=1;i<=totalLevels;i++){

    const wrapper=document.createElement('div');
    wrapper.className="btn-wrapper";
    wrapper.onclick=()=>openLevel(i);
    wrapper.innerHTML=`
      <img src="heartbutton.png" class="img-btn">
      <span class="btn-text">LEVEL ${i}</span>
    `;
    levelButtons.appendChild(wrapper);

    const level=document.createElement("div");
    level.className="level-screen arcade-frame";
    level.id="level"+i;

    let content="";
    if(i===1){
      content=`<img src="photo1.jpg">
               <p>First date natin together 🥰</p>`;
    }
    if(i===2){
      content=`<p>You are the best thing that ever happened to me 💖,   Unexpected talaga, it feels like tadhana ang gumawa ng paraan para tayo ay magkausap sa Litmatch, magkita, at magmahalan. Crush talaga kita mahalan since day 1, dinodrawing pa lang kita nun ay nagdedelulu na ako non na gusto kita maging asawa, and here we are, celebrating our 20th Monthsarry together, madami mang away, tampuhan at inisan, pero mas marami ang oras na tayo ay nagkukulitan at nagkasiyahan, at sa oras na tayo ay magkasama na nang matagal ay bawi tayo sa mga dates natin na ating na-missed. Wag ikaw mag alala mahalan ko, 'di ko magagawang saktan ikaw, mamahalin kita nang buong buo, pipiliin kita palagi at sayo lang ako palagi, ikaw lang ang palaging tinitibok ng puso at titi ko. Iloveyouuuuu, mahalan ko! Date tayo kapag nakuha ko na pera ko sa nutri 😚♥️, Stay Strong satin and have more memories to makeee!</p>`;
    }
    if(i===3){
      content=`<img src="photo2.jpg">
               <p>Sobrang swerte ko sa'yo gandaaa! 😚💜</p>`;
    }

    level.innerHTML=`
      <div class="level-content">
        <div class="level-body">${content}</div>
        <div class="btn-wrapper finish-btn">
          <img src="heartbutton.png" class="img-btn">
          <span class="btn-text">FINISH</span>
        </div>
      </div>
    `;

    level.querySelector('.finish-btn')
      .addEventListener('click',()=>finishLevel(i));

    levelContainer.appendChild(level);
  }
}

function startGame(){
  hideAll();
  levelPopup.style.display="flex";
}

function openLevel(i){
  hideAll();
  const level=document.getElementById("level"+i);
  level.style.display="flex";

  const textEl=level.querySelector("p");
  if(textEl && textEl.textContent.trim()!==""){
    typeWriter(textEl);
  }
}

function typeWriter(element,speed=40){
  const text=element.textContent;
  element.textContent="";
  let i=0;

  function typing(){
    if(i<text.length){
      element.textContent+=text.charAt(i);
      i++;
      setTimeout(typing,speed);
    }
  }

  typing();
}

function finishLevel(i){
  if(!completed.includes(i)){
    completed.push(i);
    levelButtons.children[i-1].classList.add("level-completed");
  }

  if(completed.length===totalLevels){
    magicalWin();
  } else {
    startGame();
  }
}

function magicalWin(){
  hideAll();
  winPopup.style.display="flex";

  setTimeout(()=>{
    explodeHeart();
  },1000);
}

function explodeHeart(){
  giantHeart.style.transition="all 0.5s ease-out";
  giantHeart.style.transform="scale(20)";
  giantHeart.style.opacity="0";

  setTimeout(()=>{
    explodeConfettiFall();
    finalPhotoArea.style.display="flex";
  },500);
}

function explodeConfettiFall(){
  const canvas=document.getElementById("confettiCanvas");
  const ctx=canvas.getContext("2d");

  canvas.width=window.innerWidth;
  canvas.height=window.innerHeight;

  const confetti=[];

  for(let i=0;i<200;i++){
    confetti.push({
      x:Math.random()*canvas.width,
      y:Math.random()*-canvas.height,
      size:6,
      speed:2+Math.random()*3,
      color:`hsl(${Math.random()*360},100%,60%)`
    });
  }

  function draw(){
    ctx.clearRect(0,0,canvas.width,canvas.height);

    confetti.forEach(c=>{
      ctx.fillStyle=c.color;
      ctx.fillRect(c.x,c.y,c.size,c.size);
      c.y+=c.speed;

      if(c.y>canvas.height){
        c.y=-10;
      }
    });

    requestAnimationFrame(draw);
  }

  draw();
}

function restartGame(){
  completed=[];
  finalPhotoArea.style.display="none";
  giantHeart.style.opacity="1";
  giantHeart.style.transform="scale(1)";
  hideAll();
  menu.style.display="flex";
}

createLevels();
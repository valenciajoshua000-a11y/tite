// script.js
const baseEmojis=['🍎','🍌','🍇','🍉','🍒','🍍','🥝','🍓','🍑','🥥','🍋','🍊'];
let emojis=[];let cards=[];let firstCard=null;let secondCard=null;let lock=false;let moves=0;let matches=0;let timer=0;let interval;
function shuffle(a){return a.sort(()=>Math.random()-0.5)}
function startTimer(){clearInterval(interval);interval=setInterval(()=>{timer++;document.getElementById('time').textContent=timer},1000)}
function createBoard(){const b=document.getElementById('board');b.innerHTML='';cards=shuffle([...emojis,...emojis]);cards.forEach(e=>{const c=document.createElement('div');c.classList.add('card');c.innerHTML=`<div class="inner"><div class="front">?</div><div class="back">${e}</div></div>`;c.addEventListener('click',()=>flipCard(c,e));b.appendChild(c)})}
function flipCard(c,e){if(lock||c.classList.contains('flip'))return;if(timer===0)startTimer();c.classList.add('flip');if(!firstCard){firstCard={card:c,emoji:e};return}secondCard={card:c,emoji:e};moves++;document.getElementById('moves').textContent=moves;checkMatch()}
function checkMatch(){if(firstCard.emoji===secondCard.emoji){matches++;document.getElementById('matches').textContent=matches;resetTurn();if(matches===emojis.length){clearInterval(interval);showWin()}}else{lock=true;setTimeout(()=>{firstCard.card.classList.remove('flip');secondCard.card.classList.remove('flip');resetTurn()},700)}}
function resetTurn(){[firstCard,secondCard]=[null,null];lock=false}
function restartGame(){moves=0;matches=0;timer=0;document.getElementById('moves').textContent=0;document.getElementById('matches').textContent=0;document.getElementById('time').textContent=0;document.getElementById('win').classList.remove('show');clearInterval(interval);createBoard()}
function setDifficulty(count){emojis=baseEmojis.slice(0,count);restartGame()}
function showWin(){document.getElementById('finalStats').textContent=`Moves: ${moves} | Time: ${timer}s`;document.getElementById('win').classList.add('show')}
setDifficulty(8);
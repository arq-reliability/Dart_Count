const $=id=>document.getElementById(id), key='dart-count-v1';
const fresh=(names=['Player 1','Player 2'],start=301)=>({names,start,scores:[start,start],player:0,darts:[],turnStart:start,winner:null,notice:''});
let state=fresh(),history=[],mult=1;
try{const saved=JSON.parse(localStorage.getItem(key));if(saved){state=saved.state;history=saved.history||[]}}catch{}
function save(){try{localStorage.setItem(key,JSON.stringify({state,history}))}catch{}}
function remember(){history.push(JSON.parse(JSON.stringify(state)))}
function next(){state.player=1-state.player;state.darts=[];state.turnStart=state.scores[state.player]}
function dart(value,label){if(state.winner!==null)return;remember();state.notice='';let p=state.player;state.darts.push(label);state.scores[p]-=value;mult=1;if(state.scores[p]<0){state.scores[p]=state.turnStart;state.notice=state.names[p]+' bust!';next()}else if(state.scores[p]===0){state.winner=p}else if(state.darts.length===3){next()}render()}
function render(){ $('mode').textContent=state.start+' game';$('scores').replaceChildren();state.names.forEach((name,i)=>{const box=document.createElement('div');box.className='score'+(i===state.player?' active':'');const n=document.createElement('div');n.textContent=name;const s=document.createElement('strong');s.textContent=state.scores[i];box.append(n,s);$('scores').append(box)});$('status').textContent=state.winner!==null?state.names[state.winner]+' wins!':(state.notice?state.notice+' — ':'')+state.names[state.player]+"'s turn";$('darts').textContent=[0,1,2].map(i=>'Dart '+(i+1)+': '+(state.darts[i]??'—')).join('   |   ');document.querySelectorAll('[data-mult]').forEach(b=>b.classList.toggle('selected',Number(b.dataset.mult)===mult));document.querySelectorAll('[data-mult],[data-number],[data-dart],#end').forEach(b=>b.disabled=state.winner!==null);$('undo').disabled=!history.length;save()}
['Single','Double','Treble'].forEach((label,i)=>{const b=document.createElement('button');b.textContent=label;b.dataset.mult=i+1;b.onclick=()=>{mult=i+1;render()};$('multipliers').append(b)});
for(let n=1;n<=20;n++){const b=document.createElement('button');b.textContent=n;b.dataset.number=n;b.onclick=()=>dart(n*mult,['','S','D','T'][mult]+n);$('numbers').append(b)}
document.querySelectorAll('[data-dart]').forEach(b=>b.onclick=()=>dart(Number(b.dataset.dart),b.dataset.dart==='0'?'Miss':b.dataset.dart));
$('undo').onclick=()=>{if(history.length){state=history.pop();mult=1;render()}};
$('end').onclick=()=>{if(state.winner===null){remember();state.notice='';next();mult=1;render()}};
$('p0').value=state.names[0];$('p1').value=state.names[1];$('start').value=state.start;
$('new').onclick=()=>{if(history.length&&state.winner===null&&!confirm('Start a new game?'))return;state=fresh([$ ('p0').value.trim()||'Player 1',$('p1').value.trim()||'Player 2'],Number($('start').value));history=[];mult=1;$('setup').open=false;render()};
render();if('serviceWorker'in navigator)navigator.serviceWorker.register('./sw.js').catch(()=>{});
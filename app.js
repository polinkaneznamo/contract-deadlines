const $ = s => document.querySelector(s);
const key = 'contracts-lab-v1';
const iso = n => new Date(Date.UTC(now.getFullYear(),now.getMonth(),now.getDate()+n)).toISOString().slice(0,10);
const now = new Date();
$('#day').value = iso(0);
const rows = JSON.parse(localStorage.getItem(key)) || [
 ['Д-18','Получить акт','Отдел закупок',-2,false],
 ['Д-24','Проверить накладную','Склад',0,false],
 ['Д-18','Провести оплату','Бухгалтерия',7,false],
 ['Д-31','Передать образцы','Лаборатория',8,false],
 ['Д-24','Принять товар','Склад',-3,true]
].map(([number,task,owner,n,done],id)=>({id,number,task,owner,due:iso(n),done}));
let filter = 'Все';
function button(parent,text,fn){
 const b = document.createElement('button');
 b.textContent = text; b.onclick = fn; parent.append(b); return b;
}
function render(){
 const date = $('#day').value || iso(0);
 $('#day').value = date;
 localStorage.setItem(key,JSON.stringify(rows));
 const nav = $('nav'), body = $('tbody');
 nav.replaceChildren(); body.replaceChildren();
 const matches = (r,s) => s==='Все'||state(r,date)===s;
 for(const s of ['Все','Просрочено','Сегодня','На неделе','Позже','Исполнено']){
   const b = button(nav,s,()=>{filter=s;render()});
   if(filter===s) b.className='active';
   b.appendChild(document.createElement('b')).textContent=rows.filter(r=>matches(r,s)).length;
 }
 for(const r of rows.filter(r=>matches(r,filter)).sort((a,b)=>a.done-b.done||a.due.localeCompare(b.due))){
   const tr=body.insertRow();
   for(const v of [r.number,r.task,r.owner,r.due.split('-').reverse().join('.')]) tr.insertCell().textContent=v;
   const badge=tr.insertCell().appendChild(document.createElement('span'));
   badge.textContent=badge.dataset.s=state(r,date);
   button(tr.insertCell(),r.done?'Вернуть':'Исполнить',()=>{r.done=!r.done;render()});
 }
 if(!body.rows.length){const c=body.insertRow().insertCell();c.colSpan=6;c.textContent='Нет обязательств по этому условию';}
}
$('#day').onchange=render;
$('form').onsubmit=e=>{
 e.preventDefault();
 const data=Object.fromEntries(new FormData(e.target));
 if(Object.values(data).some(s=>!s.trim()))return alert('Заполните все поля');
 rows.push({...data,id:rows.length,done:false});filter='Все';e.target.reset();render();
};
render();

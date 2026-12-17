import {listings,filtered,compare,unitPrice} from './compare.mjs';
const $=id=>document.getElementById(id);let selected=['P1','P2'];
const money=value=>'PKR '+new Intl.NumberFormat('en-PK',{maximumFractionDigits:0}).format(value);
function element(tag,text,cls){const e=document.createElement(tag);e.textContent=text;if(cls)e.className=cls;return e}
function render(){
 const type=$('type').value,sort=$('sort').value,month=type==='rent'?' / month':'';
 $('list').replaceChildren(...filtered(listings,type,sort).map(r=>{
  const card=element('article','','listing'),button=element('button',selected.includes(r.id)?'Selected — remove':'Select for comparison');button.type='button';button.setAttribute('aria-pressed',String(selected.includes(r.id)));
  button.addEventListener('click',()=>{if(selected.includes(r.id))selected=selected.filter(id=>id!==r.id);else if(selected.length<3)selected.push(r.id);else {$('status').textContent='Choose no more than three.';return}render()});
  card.append(element('h3',r.name),element('strong',money(r.price)+month),element('p',r.area+' m² · '+r.rooms+' rooms'),element('p',money(unitPrice(r))+' per m²'+month),button);return card
 }));
 const rows=compare(listings,selected,type);$('status').textContent=rows.length+' of 3 selection slots used.';
 const grid=element('div','','compare');for(const r of rows){const col=element('article','','column'),d=document.createElement('dl');col.append(element('h3',r.name));for(const [k,v] of [['Price',money(r.price)+month],['Area',r.area+' m²'],['Unit price',money(r.unit)+' per m²'+month],['Rooms',r.rooms]])d.append(element('dt',k),element('dd',v));col.append(d);grid.append(col)}
 $('comparison').replaceChildren(rows.length?grid:element('p','Choose properties above to compare them.'));
}
$('type').addEventListener('change',()=>{selected=[];render()});$('sort').addEventListener('change',render);render();

/* PACHECO PANIFICADORA · Catálogo e interações sem bibliotecas externas.
   Fotos oficiais vêm do repositório público indicado pelo proprietário.
   Para uso 100% offline, coloque as imagens ao lado dos arquivos e mude IMAGE_BASE para './'. */
'use strict';
const IMAGE_BASE = 'https://raw.githubusercontent.com/adrielllop/Pacheco-cardapio/main/';
const CATEGORIES = [
  {id:'mistos', name:'Mistos da casa', short:'Mistos', subtitle:'Feitos com capricho'},
  {id:'paes', name:'Pães e lanches', short:'Pães e lanches', subtitle:'A qualquer hora do dia'},
  {id:'ovos', name:'Ovos e omeletes', short:'Ovos', subtitle:'Preparados na hora'},
  {id:'quitandas', name:'Quitandas do dia', short:'Quitandas', subtitle:'Para compartilhar'},
  {id:'adicionais', name:'Adicionais', short:'Adicionais', subtitle:'Do seu jeito'},
  {id:'cafes', name:'Cafés da casa', short:'Cafés', subtitle:'Para aquecer o dia'},
  {id:'sucos', name:'Sucos e refrescos', short:'Sucos', subtitle:'Um gole de frescor'},
  {id:'cappuccinos', name:'Cappuccinos especiais', short:'Cappuccinos', subtitle:'Um carinho em cada xícara'}
];
// Catálogo baseado nos nomes, valores e ingredientes publicados no GitHub em 24/10/2026.
// Preços não devem ser interpretados como confirmação de disponibilidade em tempo real.
const ITEMS = [
  ['mistos','Misto EG',29.90,'01_Misto_EG.jpg','Pão francês, mussarela, presunto, alface, tomate, ovos e bacon.'],
  ['mistos','Burger da casa',39.90,'02_Burger_da_Casa.jpg','Pão francês, hambúrguer, mussarela, presunto, bacon, tomate, alface e ovos.','Especial da casa'],
  ['mistos','Misto simples',14.90,'03_Misto_Simples.jpg','Pão francês, ovo, mussarela e presunto.','Clássico'],
  ['mistos','Misto completo',19.90,'04_Misto_Completo.jpg','Pão francês, mussarela, presunto, tomate, alface, ovo e bacon.','Favorito'],
  ['mistos','Misto de ovo e presunto',10.90,'14_Misto_Pao_Ovo_e_Presunto.jpg','Pão francês, ovo e presunto.'],
  ['mistos','Misto com salada',14.90,'15_Misto_Pao_Salada_e_2_Mussarelas.jpg','Pão francês, salada e 2 mussarelas.'],
  ['mistos','Misto com mortadela',13.90,'16_Misto_Pao_Mussarela_e_Mortadela.jpg','Pão francês, mussarela e mortadela.'],
  ['mistos','Misto com presunto',13.90,'17_Misto_Pao_Mussarela_e_Presunto.jpg','Pão francês, mussarela e presunto.'],
  ['mistos','Misto com ovo e mussarela',12.90,'18_Misto_Pao_Ovo_e_Mussarela.jpg','Pão francês, ovo e mussarela.'],
  ['paes','Pão na chapa',5.90,'05_Pao_na_Chapa.jpg','Pão francês preparado na chapa com margarina.'],
  ['paes','Pão com ovo mexido',11.90,'07_Pao_com_Ovo_Mexido.jpg','Pão francês e 3 ovos.'],
  ['paes','Pão com ovo frito',9.90,'08_Pao_com_Ovo_Frito.jpg','Pão francês e ovo.'],
  ['paes','Pão paulista',12.90,'09_Pao_Paulista.jpg','Pão francês e catupiry.'],
  ['paes','Bauru',13.90,'10_Bauru.jpg','Pão fatiado, presunto e queijo.'],
  ['ovos','Ovo mexido',8.90,'11_Ovo_Mexido.jpg','Porção com 3 ovos.'],
  ['ovos','Omelete G',13.90,'12_Omelete_G.jpg','Omelete com 3 ovos.'],
  ['ovos','Omelete GG',19.90,'13_Omelete_GG.jpg','Omelete com 6 ovos.'],
  ['quitandas','Quitandas',69.90,'19_Refeicao_Quintanda.jpg','Sortimento de pães e salgados para aproveitar aqui ou levar.'],
  ['adicionais','Bacon',5.00,'20_Bacon.jpg','Adicional de bacon.'],
  ['adicionais','Salada',1.50,'21_Salada.jpg','Adicional de salada.'],
  ['adicionais','Presunto',4.00,'22_Presunto.jpg','Adicional de presunto.'],
  ['adicionais','Mussarela',4.50,'23_Mussarela.jpg','Adicional de mussarela.'],
  ['adicionais','Mortadela',4.00,'24_Mortadela.jpg','Adicional de mortadela.'],
  ['adicionais','Ovo frito',3.00,'25_Ovo_Frito.jpg','Adicional de ovo frito.'],
  ['adicionais','Carne de hambúrguer',8.99,'26_Carne_de_Hamburguer.jpg','Adicional de carne de hambúrguer.'],
  ['adicionais','Ovo mexido — 3 un.',8.90,'27_Ovo_Mexido_3_Unidades.jpg','Adicional de 3 ovos mexidos.'],
  ['cafes','Café preto P',3.99,'28_Cafe_Preto_P.jpg','Com ou sem açúcar.'],
  ['cafes','Café preto G',6.99,'29_Cafe_Preto_G.jpg','Com ou sem açúcar.'],
  ['cafes','Café com leite P',7.99,'30_Cafe_com_Leite_P.jpg',''],
  ['cafes','Café com leite G',11.99,'31_Cafe_com_Leite_G.jpg',''],
  ['cafes','Café expresso P',8.99,'32_Cafe_Expresso_P.jpg',''],
  ['cafes','Café expresso G',14.50,'33_Cafe_Expresso_G.jpg',''],
  ['cafes','Achocolatado 200ml',9.90,'34_Achocolatado_200_ml.jpg',''],
  ['sucos','Suco natural — copo',12.90,'35_Suco_Natural_Copo.jpg',''],
  ['sucos','Suco natural — jarra 750ml',19.90,'36_Suco_Natural_Jarra_750_ml.jpg',''],
  ['sucos','Copo de gelo/limão',3.50,'37_Copo_de_Gelo_e_Limao.jpg',''],
  ['cappuccinos','Cappuccino tradicional',15.90,'38_Cappuccino_Tradicional.jpg','', 'Sugestão da casa'],
  ['cappuccinos','Cappuccino extra forte s/ açúcar',18.90,'39_Cappuccino_Extra_Forte_sem_Acucar.jpg',''],
  ['cappuccinos','Cappuccino gelado c/ ou s/ açúcar',15.90,'40_Cappuccino_Gelado_com_ou_sem_Acucar.jpg',''],
  ['cappuccinos','Cappuccino com chantilly',18.99,'41_Cappuccino_com_Chantilly.jpg',''],
  ['cappuccinos','Adicional de chantilly',3.00,'42_Adicional_de_Chantilly.jpg',''],
  ['cappuccinos','Canela opcional',null,'43_Canela_Opcional.jpg','Canela inclusa, opcional.']
].map(([category, name, price, file, description, badge], index) => ({id:file,category,name,price,file,description,badge:badge||'',index}));
const formatPrice = p => p == null ? 'Inclusa' : new Intl.NumberFormat('pt-BR',{style:'currency',currency:'BRL'}).format(p);
const imageUrl = file => IMAGE_BASE + encodeURIComponent(file);
const normalize = str => String(str||'').toLocaleLowerCase('pt-BR').normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const $ = selector => document.querySelector(selector);
const getStored = (key, fallback) => {try{return JSON.parse(localStorage.getItem(key)) ?? fallback}catch(_){return fallback}};
const setStored = (key, value) => {try{localStorage.setItem(key,JSON.stringify(value))}catch(_){/* private mode */}};
const app = {category:'all',query:'',sort:'default',favorites:new Set(getStored('pacheco-favorites-redesign',[])),active:null,previousFocus:null};
const originalLegacyFavorites = getStored('pacheco-favorites',[]);
if(!getStored('pacheco-favorites-migrated',false)){
  if(Array.isArray(originalLegacyFavorites)) originalLegacyFavorites.forEach(id => {if(ITEMS.some(item=>item.id===id)) app.favorites.add(id)});
  setStored('pacheco-favorites-migrated',true);saveFavorites();
}
function saveFavorites(){setStored('pacheco-favorites-redesign',[...app.favorites])}
function makeImage(item,loading='lazy'){
  const img=document.createElement('img');img.src=imageUrl(item.file);img.alt=item.name;img.loading=loading;img.decoding='async';
  img.onerror=()=>{img.onerror=null;img.src='imagem-indisponivel.svg'};return img;
}
function elt(tag,className,text){const el=document.createElement(tag);if(className)el.className=className;if(text!==undefined)el.textContent=text;return el}
let toastTimer;
function toast(message){const el=$('#toast');el.textContent=message;el.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove('show'),2300)}
function favoriteButton(item,extraClass=''){
  const button=elt('button','product-heart'+(app.favorites.has(item.id)?' saved':'')+(extraClass?' '+extraClass:''),app.favorites.has(item.id)?'♥':'♡');button.type='button';
  button.setAttribute('aria-label',(app.favorites.has(item.id)?'Remover dos favoritos: ':'Adicionar aos favoritos: ')+item.name);
  button.setAttribute('aria-pressed',String(app.favorites.has(item.id)));
  button.addEventListener('click',e=>{e.stopPropagation();toggleFavorite(item.id)});return button;
}
function toggleFavorite(id){
  const item=ITEMS.find(x=>x.id===id);if(!item)return;
  if(app.favorites.has(id)){app.favorites.delete(id);toast('Removido dos favoritos')}else{app.favorites.add(id);toast('Adicionado aos favoritos ♡')}
  saveFavorites();renderCategories();renderMenu();renderSpotlight();if(app.active&&app.active.id===id)updateModalFavorite();
}
function renderSpotlight(){
  const root=$('#spotlight-grid');root.replaceChildren();
  [['04_Misto_Completo.jpg','Queridinho da casa'],['02_Burger_da_Casa.jpg','Para matar a fome'],['38_Cappuccino_Tradicional.jpg','Para acompanhar']].forEach(([id,tag])=>{
    const item=ITEMS.find(x=>x.id===id);if(!item)return;
    const card=elt('article','spotlight-card');card.tabIndex=0;card.setAttribute('role','button');card.setAttribute('aria-label','Ver detalhes de '+item.name);
    const cover=elt('div','spotlight-image');cover.append(makeImage(item));cover.append(elt('span','spotlight-pill',tag));
    const content=elt('div','spotlight-body');content.append(elt('h3','',item.name));content.append(elt('p','',item.description||'Uma boa escolha para a sua pausa.'));
    const footer=elt('div','spotlight-meta');footer.append(elt('strong','',formatPrice(item.price)),elt('span','arrow-round','↗'));content.append(footer);card.append(cover,content);
    card.addEventListener('click',()=>openModal(item));card.addEventListener('keydown',e=>activateCard(e,item));root.append(card);
  });
}
function renderCategories(){
  const root=$('#category-rail');root.replaceChildren();
  const filters=[{id:'all',name:'Todos',short:'Todos'},{id:'favorites',short:'♡ Meus favoritos',name:'Meus favoritos'},...CATEGORIES];
  for(const group of filters){
    const button=elt('button','category-chip'+(app.category===group.id?' active':''));button.type='button';button.dataset.category=group.id;
    button.setAttribute('aria-pressed',String(app.category===group.id));button.append(document.createTextNode(group.short));
    if(group.id==='favorites'&&app.favorites.size)button.append(elt('span','chip-count',String(app.favorites.size)));
    button.addEventListener('click',()=>{app.category=group.id;renderCategories();renderMenu();if(window.matchMedia('(max-width: 550px)').matches)$('#cardapio').scrollIntoView({behavior:'smooth'});});
    root.append(button);
  }
}
function selectedItems(){
  let list=ITEMS.filter(item=>{
    const categoryOK=app.category==='all'||(app.category==='favorites'?app.favorites.has(item.id):item.category===app.category);
    const searchOK=!app.query||normalize(item.name+' '+item.description+' '+CATEGORIES.find(c=>c.id===item.category)?.name).includes(normalize(app.query));
    return categoryOK&&searchOK;
  });
  if(app.sort==='name')list.sort((a,b)=>a.name.localeCompare(b.name,'pt-BR'));
  else if(app.sort==='price-asc')list.sort((a,b)=>(a.price??Infinity)-(b.price??Infinity));
  else if(app.sort==='price-desc')list.sort((a,b)=>(b.price??-Infinity)-(a.price??-Infinity));
  return list;
}
function productCard(item){
  const card=elt('article','product-card');card.tabIndex=0;card.setAttribute('role','button');card.setAttribute('aria-label','Ver detalhes de '+item.name);
  const photo=elt('div','product-image-wrap');photo.append(makeImage(item),favoriteButton(item));if(item.badge)photo.append(elt('span','product-badge',item.badge));
  const info=elt('div','product-info');info.append(elt('h4','product-name',item.name),elt('p','product-description',item.description||'Conheça mais detalhes do produto.'));
  const footer=elt('div','product-info-footer');footer.append(elt('strong','product-price',formatPrice(item.price)),elt('span','product-details-link','Ver detalhes ↗'));info.append(footer);card.append(photo,info);
  card.addEventListener('click',()=>openModal(item));card.addEventListener('keydown',e=>activateCard(e,item));return card;
}
function activateCard(e,item){if(e.target.closest('button'))return;if(e.key==='Enter'||e.key===' '){e.preventDefault();openModal(item)}}
function renderMenu(){
  const list=selectedItems(),root=$('#menu-content');root.replaceChildren();
  const groups=app.category==='favorites'||app.category==='all'?CATEGORIES:(CATEGORIES.filter(group=>group.id===app.category));
  if(app.sort!=='default'){
    if(list.length){
      const section=elt('section','category-section');section.setAttribute('aria-label','Produtos ordenados');
      const heading=elt('div','category-title-row');heading.append(elt('span','category-number','✳'),elt('h3','','Produtos ordenados'),elt('span','category-rule'));
      const grid=elt('div','product-grid');list.forEach(item=>grid.append(productCard(item)));section.append(heading,grid);root.append(section);
    }
  }else{
    let groupNumber=0;
    for(const group of groups){
      const groupItems=list.filter(item=>item.category===group.id);if(!groupItems.length)continue;
      const section=elt('section','category-section');section.setAttribute('aria-label',group.name);
      const heading=elt('div','category-title-row');heading.append(elt('span','category-number',String(++groupNumber).padStart(2,'0')),elt('h3','',group.name),elt('span','category-rule'));section.append(heading);
      const grid=elt('div','product-grid');groupItems.forEach(item=>grid.append(productCard(item)));section.append(grid);root.append(section);
    }
  }
  // Ordenar por nome/preço usa uma grade única para preservar a ordem global.
  $('#result-count').textContent=list.length===1?'1 produto encontrado':`${list.length} produtos encontrados`;
  $('#empty-state').hidden=list.length!==0;
  $('#clear-filters').hidden=app.category==='all'&&!app.query&&app.sort==='default';
  if(!list.length){
    $('#empty-state h3').textContent=app.category==='favorites'&&!app.query?'Seus favoritos vão aparecer aqui':'Nenhuma delícia encontrada';
    $('#empty-state p').textContent=app.category==='favorites'&&!app.query?'Toque no coração de um produto para guardar suas escolhas.':'Tente pesquisar outro nome ou ingrediente, ou veja todas as opções.';
  }
}
function clearFilters(){app.category='all';app.query='';app.sort='default';$('#search-input').value='';$('#sort-select').value='default';renderCategories();renderMenu()}
function openModal(item){
  app.active=item;app.previousFocus=document.activeElement;
  $('#modal-img').src=imageUrl(item.file);$('#modal-img').alt=item.name;
  $('#modal-img').onerror=()=>{$('#modal-img').onerror=null;$('#modal-img').src='imagem-indisponivel.svg'};
  $('#modal-category').textContent=CATEGORIES.find(x=>x.id===item.category)?.name||'';
  $('#modal-name').textContent=item.name;$('#modal-description').textContent=item.description||'Consulte mais informações sobre este produto diretamente na Pacheco Panificadora.';
  $('#modal-price').textContent=formatPrice(item.price);updateModalFavorite();
  $('#product-modal').hidden=false;document.body.classList.add('modal-open');$('#modal-close').focus();
}
function updateModalFavorite(){const button=$('#modal-fav');const saved=app.active&&app.favorites.has(app.active.id);button.textContent=saved?'♥ Salvo nos favoritos':'♡ Adicionar aos favoritos';button.setAttribute('aria-pressed',String(Boolean(saved)))}
function closeModal(){if($('#product-modal').hidden)return;$('#product-modal').hidden=true;document.body.classList.remove('modal-open');app.active=null;if(app.previousFocus?.isConnected)app.previousFocus.focus()}
function handleModalKey(e){
  if($('#product-modal').hidden)return;
  if(e.key==='Escape'){closeModal();return}
  if(e.key!=='Tab')return;
  const focusables=[...$('#product-modal').querySelectorAll('button:not([disabled])')];const first=focusables[0],last=focusables[focusables.length-1];
  if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}
}
function siteHours(){
  const dateParts=new Intl.DateTimeFormat('en-US',{timeZone:'America/Sao_Paulo',weekday:'short',hour:'2-digit',minute:'2-digit',hour12:false,hourCycle:'h23'}).formatToParts(new Date());
  const obj=Object.fromEntries(dateParts.map(p=>[p.type,p.value]));
  const sunday=obj.weekday==='Sun';const current=Number(obj.hour)%24*60+Number(obj.minute);const opening=sunday?330:360;const closing=sunday?720:1200;
  const open=current>=opening&&current<closing;
  const tomorrowSunday=obj.weekday==='Sat';
  const nextOpening=tomorrowSunday?'5h30':'6h';
  const label=open?`Aberto agora · até ${sunday?'12h':'20h'}`:(current<opening?`Fechado agora · abre às ${sunday?'5h30':'6h'}`:`Fechado agora · abre amanhã às ${nextOpening}`);
  return{open,label};
}
function updateHours(){const status=siteHours();for(const sel of ['#hero-status','#hours-status']){const el=$(sel);el.replaceChildren(elt('span','status-indicator '+(status.open?'is-open':'is-closed')),elt('span','',status.label))}}
function applyTheme(name){document.documentElement.dataset.theme=name;$('#theme-toggle').setAttribute('aria-label',name==='dark'?'Ativar tema claro':'Ativar tema escuro');$('#theme-toggle').title=name==='dark'?'Ativar tema claro':'Ativar tema escuro';setStored('pacheco-theme',name)}
function init(){
  let stored=getStored('pacheco-theme','light');
  // Compatibilidade com o tema do site anterior, salvo sem JSON.
  try{if(localStorage.getItem('pacheco-theme')==='dark')stored='dark'}catch(_){/* modo privado */}
  applyTheme(stored==='dark'?'dark':'light');
  $('#theme-toggle').addEventListener('click',()=>applyTheme(document.documentElement.dataset.theme==='dark'?'light':'dark'));
  $('#search-input').addEventListener('input',e=>{app.query=e.target.value.trim();renderMenu()});
  $('#sort-select').addEventListener('change',e=>{app.sort=e.target.value;renderMenu()});
  $('#clear-filters').addEventListener('click',clearFilters);$('#empty-reset').addEventListener('click',clearFilters);
  $('#mobile-favorites').addEventListener('click',()=>{app.category='favorites';app.query='';$('#search-input').value='';renderCategories();renderMenu();$('#cardapio').scrollIntoView({behavior:'smooth'})});
  $('#modal-close').addEventListener('click',closeModal);$('#product-modal').addEventListener('click',e=>{if(e.target.closest('[data-close]'))closeModal()});document.addEventListener('keydown',handleModalKey);
  $('#modal-fav').addEventListener('click',()=>{if(app.active)toggleFavorite(app.active.id)});
  $('#modal-share').addEventListener('click',async()=>{if(!app.active)return;const text=`${app.active.name} — ${formatPrice(app.active.price)} | Pacheco Panificadora`;const url=window.location.href.split('#')[0]+'#cardapio';
    try{if(navigator.share){await navigator.share({title:text,text,url});return}if(navigator.clipboard){await navigator.clipboard.writeText(text+'\n'+url);toast('Link do cardápio copiado!');return}const ta=elt('textarea');ta.value=text+'\n'+url;document.body.append(ta);ta.select();const ok=document.execCommand('copy');ta.remove();toast(ok?'Link do cardápio copiado!':'Use a opção de compartilhar do navegador.')}catch(err){if(err?.name!=='AbortError')toast('Não foi possível compartilhar. Tente novamente.')}
  });
  $('#year').textContent=new Date().getFullYear();renderCategories();renderSpotlight();renderMenu();updateHours();setInterval(updateHours,60000);
  const topButton=$('#back-to-top');window.addEventListener('scroll',()=>topButton.classList.toggle('show',window.scrollY>700),{passive:true});
}
document.addEventListener('DOMContentLoaded',init);

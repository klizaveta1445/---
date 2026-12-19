var e=(e,t,n)=>()=>{if(n)throw n[0];try{return e&&(t=e(e=0)),t}catch(e){throw n=[e],e}},t=(e,t)=>()=>(t||(e((t={exports:{}}).exports,t,t.exports),e=null),t.exports);(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var n,r=e((()=>{n=`/assets/logo-CwbPLEOi.png`})),i,a=e((()=>{r(),i=class{constructor(e){this.parent=e}addListeners(e){document.getElementById(`home-button`).addEventListener(`click`,e)}getHTML(){return`
                <header class="site-header">
                    <img src="${n}" alt="Смешарики">
                    <button id="home-button" class="btn btn-home" type="button">🏠 Домой</button>
                </header>
            `}render(e){let t=this.getHTML();this.parent.insertAdjacentHTML(`beforeend`,t),this.addListeners(e)}}})),o,s=e((()=>{o=class{constructor(e){this.parent=e}addListeners(e){document.querySelectorAll(`input[name="photo-filter"]`).forEach(t=>{t.addEventListener(`change`,t=>e(t.target.value))})}getHTML(e,t){return`
                <div class="btn-group" role="group" aria-label="Фильтр фотографий">
                    ${e.map(e=>`
                <input type="radio" class="btn-check" name="photo-filter"
                    id="filter-${e.value}" value="${e.value}"
                    autocomplete="off" ${e.value===t?`checked`:``}>
                <label class="btn btn-outline-primary" for="filter-${e.value}">${e.label}</label>
            `).join(``)}
                </div>
            `}render(e,t,n){let r=this.getHTML(e,t);this.parent.insertAdjacentHTML(`beforeend`,r),this.addListeners(n)}}})),c,l=e((()=>{c=class{constructor(e){this.parent=e}addListeners(e){let t=document.getElementById(`search-input`);document.getElementById(`search-button`).addEventListener(`click`,()=>e(t.value.trim())),t.addEventListener(`keydown`,n=>{n.key===`Enter`&&e(t.value.trim())})}getHTML(){return`
                <div class="input-group" style="width: 320px;">
                    <input type="text" id="search-input" class="form-control" placeholder="Поиск по названию">
                    <button id="search-button" class="btn btn-primary" type="button">Найти</button>
                </div>
            `}render(e,t){let n=this.getHTML();this.parent.insertAdjacentHTML(`beforeend`,n),document.getElementById(`search-input`).value=e,this.addListeners(t)}}})),u,d=e((()=>{u=class{constructor(e){this.parent=e}addListeners(e){document.getElementById(`add-button`).addEventListener(`click`,e)}getHTML(){return`
                <button id="add-button" class="btn btn-success" type="button">➕ Добавить фото</button>
            `}render(e){let t=this.getHTML();this.parent.insertAdjacentHTML(`beforeend`,t),this.addListeners(e)}}})),f,p=e((()=>{f=class{constructor(e){this.parent=e}addListeners(e,t,n){document.getElementById(`open-card-${e.id}`).addEventListener(`click`,t),document.getElementById(`edit-card-${e.id}`).addEventListener(`click`,n)}getHTML(e){return`
                <div class="card photo-card" style="width: 300px;">
                    <img class="card-img-top" src="${e.src}" alt="${e.title}">
                    <div class="card-body">
                        <h5 class="card-title">${e.title}</h5>
                        <p class="card-text">${e.text}</p>
                        <div class="btn-group w-100" role="group" aria-label="Действия с фото">
                            <button class="btn btn-primary" id="open-card-${e.id}" data-id="${e.id}">Подробнее</button>
                            <button class="btn btn-outline-primary" id="edit-card-${e.id}" data-id="${e.id}">Редактировать</button>
                        </div>
                    </div>
                </div>
            `}render(e,t,n){let r=this.getHTML(e);this.parent.insertAdjacentHTML(`beforeend`,r),this.addListeners(e,t,n)}}}));function m(e){let t=h.find(t=>t.value===e);return t?t.label:e}var h,g=e((()=>{h=[{value:`all`,label:`Все`},{value:`nature`,label:`Природа`},{value:`animals`,label:`Животные`}]})),_,v=e((()=>{g(),_=class{constructor(e){this.parent=e}addListeners(e,t,n){document.getElementById(`back-button`).addEventListener(`click`,e),document.getElementById(`edit-button`).addEventListener(`click`,t),document.getElementById(`delete-button`).addEventListener(`click`,n)}getHTML(e){return`
                <div class="card photo-card mb-3" style="max-width: 800px;">
                    <div class="row g-0">
                        <div class="col-md-7">
                            <img src="${e.src}" class="img-fluid h-100" style="object-fit: cover;" alt="${e.title}">
                        </div>
                        <div class="col-md-5">
                            <div class="card-body">
                                <h4 class="card-title">${e.title}</h4>
                                <p class="card-text">${e.text}</p>
                                <p class="card-text"><b>Категория:</b> ${m(e.category)}</p>
                                <p class="card-text"><b>Автор:</b> ${e.author}</p>
                                <p class="card-text"><b>Дата:</b> ${e.date}</p>
                                <div class="btn-group" role="group" aria-label="Действия">
                                    <button id="back-button" class="btn btn-primary" type="button">← К списку</button>
                                    <button id="edit-button" class="btn btn-outline-primary" type="button">Редактировать</button>
                                    <button id="delete-button" class="btn btn-outline-danger" type="button">Удалить</button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            `}render(e,t,n,r){let i=this.getHTML(e);this.parent.insertAdjacentHTML(`beforeend`,i),this.addListeners(t,n,r)}}}));function y(e,t=`danger`){return`<div class="alert alert-${t}" role="alert">${e}</div>`}function b(e){let t;return t=e===0?`Не удалось связаться с сервером. Проверьте, что сервер запущен.`:e===404?`Фотография не найдена.`:`Ошибка при получении данных (код ${e}).`,y(t,`danger`)}var x,S,C=e((()=>{g(),x=[`title`,`text`,`src`,`category`,`author`,`date`],S=class{constructor(e){this.parent=e}addListeners(e,t,n){document.getElementById(`photo-form`).addEventListener(`submit`,e=>e.preventDefault()),document.getElementById(`form-back-button`).addEventListener(`click`,e),document.getElementById(`form-save-button`).addEventListener(`click`,n),t&&document.getElementById(`form-card-button`).addEventListener(`click`,t)}getHTML(e,t){return`
                <div class="card photo-card mb-3" style="max-width: 700px;">
                    <div class="card-body">
                        <h4 class="card-title mb-3">${e}</h4>
                        <form id="photo-form">
                            <div class="mb-3">
                                <label class="form-label" for="field-title">Название</label>
                                <input type="text" class="form-control" id="field-title">
                            </div>
                            <div class="mb-3">
                                <label class="form-label" for="field-text">Описание</label>
                                <textarea class="form-control" id="field-text" rows="3"></textarea>
                            </div>
                            <div class="mb-3">
                                <label class="form-label" for="field-src">Ссылка на изображение</label>
                                <input type="text" class="form-control" id="field-src" placeholder="https://...">
                            </div>
                            <div class="mb-3">
                                <label class="form-label" for="field-category">Категория</label>
                                <select class="form-select" id="field-category">${h.filter(e=>e.value!==`all`).map(e=>`<option value="${e.value}">${e.label}</option>`).join(``)}</select>
                            </div>
                            <div class="mb-3">
                                <label class="form-label" for="field-author">Автор</label>
                                <input type="text" class="form-control" id="field-author">
                            </div>
                            <div class="mb-3">
                                <label class="form-label" for="field-date">Дата</label>
                                <input type="text" class="form-control" id="field-date" placeholder="дд.мм.гггг">
                            </div>
                        </form>
                        <div id="form-message"></div>
                        <div class="btn-group" role="group" aria-label="Навигация">
                            <button id="form-back-button" class="btn btn-primary" type="button">← К списку</button>
                            ${t?`<button id="form-card-button" class="btn btn-outline-primary" type="button">К карточке</button>`:``}
                            <button id="form-save-button" class="btn btn-success" type="button">Сохранить</button>
                        </div>
                    </div>
                </div>
            `}fill(e){x.forEach(t=>{document.getElementById(`field-${t}`).value=e[t]??``})}getValues(){let e={};return x.forEach(t=>{e[t]=document.getElementById(`field-${t}`).value.trim()}),e}showMessage(e,t=`danger`){document.getElementById(`form-message`).innerHTML=y(e,t)}render(e,t,n,r){let i=this.getHTML(e,!!n);this.parent.insertAdjacentHTML(`beforeend`,i),this.addListeners(t,n,r)}}})),w,T,E=e((()=>{w=class{get(e){return this._request(e)}post(e,t){return this._request(e,this._jsonOptions(`POST`,t))}patch(e,t){return this._request(e,this._jsonOptions(`PATCH`,t))}delete(e){return this._request(e,{method:`DELETE`})}_jsonOptions(e,t){return{method:e,headers:{"Content-Type":`application/json`},body:JSON.stringify(t)}}async _request(e,t={}){let n=await fetch(e,t),r=await n.text(),i=null;if(r)try{i=JSON.parse(r)}catch(e){console.error(`Ошибка парсинга JSON:`,e)}return{data:i,status:n.status}}},T=new w})),D,O,k=e((()=>{D=class{constructor(){this.baseUrl=``}getPhotos(e={}){let t=new URLSearchParams;e.title&&t.set(`title`,e.title),e.category&&e.category!==`all`&&t.set(`category`,e.category);let n=t.toString();return n?`${this.baseUrl}/photos?${n}`:`${this.baseUrl}/photos`}getPhotoById(e){return`${this.baseUrl}/photos/${e}`}createPhoto(){return`${this.baseUrl}/photos`}removePhotoById(e){return`${this.baseUrl}/photos/${e}`}updatePhotoById(e){return`${this.baseUrl}/photos/${e}`}},O=new D})),A,j=e((()=>{a(),C(),R(),N(),E(),k(),A=class{constructor(e,t=null){this.parent=e,this.id=t,this.form=null}get pageRoot(){return document.getElementById(`edit-page`)}getHTML(){return`
                <div id="edit-page" class="page-content"></div>
            `}clickBack(){new L(this.parent).render()}clickCard(){new M(this.parent,this.id).render()}async clickSave(){let e=this.form.getValues();if(!e.title||!e.text||!e.src){this.form.showMessage(`Заполните название, описание и ссылку на изображение.`,`warning`);return}this.id===null&&(e.author||delete e.author,e.date||delete e.date);let t=document.getElementById(`form-save-button`);t.disabled=!0;try{let t=this.id===null?await T.post(O.createPhoto(),e):await T.patch(O.updatePhotoById(this.id),e);if(t.status===200||t.status===201){this.clickBack();return}let n=t.data?.error||`Ошибка сохранения (код ${t.status}).`;this.form.showMessage(n,`danger`)}catch(e){console.error(`Ошибка запроса:`,e),this.form.showMessage(`Не удалось связаться с сервером.`,`danger`)}finally{t.isConnected&&(t.disabled=!1)}}async getData(){try{let{data:e,status:t}=await T.get(O.getPhotoById(this.id));this.renderData(e,t)}catch(e){console.error(`Ошибка запроса:`,e),this.renderData(null,0)}}renderData(e,t){let n=this.pageRoot;n&&(t!==200||!e?n.insertAdjacentHTML(`beforeend`,b(t)):(this.form=new S(n),this.form.render(`Редактирование фотографии`,this.clickBack.bind(this),this.clickCard.bind(this),this.clickSave.bind(this)),this.form.fill(e)))}render(){this.parent.innerHTML=``,new i(this.parent).render(this.clickBack.bind(this)),this.parent.insertAdjacentHTML(`beforeend`,this.getHTML()),this.id===null?(this.form=new S(this.pageRoot),this.form.render(`Добавление фотографии`,this.clickBack.bind(this),null,this.clickSave.bind(this))):this.getData()}}})),M,N=e((()=>{a(),v(),R(),j(),E(),k(),M=class{constructor(e,t){this.parent=e,this.id=t}get pageRoot(){return document.getElementById(`product-page`)}getHTML(){return`
                <div id="product-page" class="page-content"></div>
            `}clickBack(){new L(this.parent).render()}clickEdit(){new A(this.parent,this.id).render()}async clickDelete(){if(confirm(`Удалить эту фотографию?`))try{let{status:e}=await T.delete(O.removePhotoById(this.id));if(e===204){this.clickBack();return}let t=e===404?`Фотография уже удалена.`:`Не удалось удалить фотографию (код ${e}).`;this.pageRoot.insertAdjacentHTML(`afterbegin`,y(t))}catch(e){console.error(`Ошибка запроса:`,e),this.pageRoot.insertAdjacentHTML(`afterbegin`,b(0))}}async getData(){try{let{data:e,status:t}=await T.get(O.getPhotoById(this.id));this.renderData(e,t)}catch(e){console.error(`Ошибка запроса:`,e),this.renderData(null,0)}}renderData(e,t){let n=this.pageRoot;n&&(t!==200||!e?n.insertAdjacentHTML(`beforeend`,b(t)):new _(n).render(e,this.clickBack.bind(this),this.clickEdit.bind(this),this.clickDelete.bind(this)))}render(){this.parent.innerHTML=``,new i(this.parent).render(this.clickBack.bind(this)),this.parent.insertAdjacentHTML(`beforeend`,this.getHTML()),this.getData()}}})),P,F,I,L,R=e((()=>{a(),s(),l(),d(),p(),N(),j(),g(),E(),k(),P=`all`,F=``,I=0,L=class{constructor(e){this.parent=e}get pageRoot(){return document.getElementById(`main-page`)}get toolbar(){return document.getElementById(`toolbar`)}getHTML(){return`
                <div class="page-content">
                    <div id="toolbar" class="d-flex flex-wrap gap-3 align-items-center mb-4"></div>
                    <div id="main-page" class="d-flex flex-wrap gap-3"></div>
                </div>
            `}clickCard(e){let t=Number(e.currentTarget.dataset.id);new M(this.parent,t).render()}clickEdit(e){let t=Number(e.currentTarget.dataset.id);new A(this.parent,t).render()}clickAdd(){new A(this.parent).render()}changeFilter(e){P=e,this.getData()}searchByTitle(e){F=e,this.getData()}clickHome(){this.render()}async getData(){let e=++I;this.pageRoot.innerHTML=`<div class="spinner-border" role="status"></div>`;let t=O.getPhotos({title:F,category:P});try{let{data:n,status:r}=await T.get(t);if(e!==I)return;this.renderData(n,r)}catch(t){if(console.error(`Ошибка запроса:`,t),e!==I)return;this.renderData(null,0)}}renderData(e,t){let n=this.pageRoot;n&&(n.innerHTML=``,t!==200||!Array.isArray(e)?n.insertAdjacentHTML(`beforeend`,b(t)):e.length===0?n.insertAdjacentHTML(`beforeend`,`<p class="fw-bold fs-5">Ничего не найдено</p>`):e.forEach(e=>{new f(n).render(e,this.clickCard.bind(this),this.clickEdit.bind(this))}))}render(){this.parent.innerHTML=``,new i(this.parent).render(this.clickHome.bind(this)),this.parent.insertAdjacentHTML(`beforeend`,this.getHTML()),new o(this.toolbar).render(h,P,this.changeFilter.bind(this)),new c(this.toolbar).render(F,this.searchByTitle.bind(this)),new u(this.toolbar).render(this.clickAdd.bind(this)),this.getData()}}}));t((()=>{R();var e=document.getElementById(`root`);new L(e).render()}))();
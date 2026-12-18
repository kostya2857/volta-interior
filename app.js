const pages=[...document.querySelectorAll('main section')];
function route(){
 const id=location.hash.slice(1);
 const page=pages.find(item=>item.id===id)||pages[0];
 for(const item of pages) item.hidden=item!==page;
 for(const link of document.querySelectorAll('nav a')) {
 if(link.hash==='#'+page.id) link.setAttribute('aria-current','page');
 else link.removeAttribute('aria-current');
 }
 document.title=page.querySelector('h1').textContent+' — Вольта';
 window.scrollTo(0,0);
}
window.addEventListener('hashchange',route);
route();
const form=document.querySelector('form');
const done=document.querySelector('#done');
function error(field,message){
 document.getElementById(field.name+'-error').textContent=message;
 field.setAttribute('aria-invalid',String(Boolean(message)));
}
form.addEventListener('submit',event=>{
 event.preventDefault();
 const name=form.elements.person;
 const email=form.elements.email;
 error(name,name.value.trim()?'':'Введите имя.');
 error(email,email.validity.valid?'':'Введите адрес в формате name@example.ru.');
 const invalid=form.querySelector('[aria-invalid=true]');
 if(invalid){invalid.focus();return;}
 form.reset();
 form.hidden=true;
 done.hidden=false;
 done.focus();
});
document.querySelector('#retry').onclick=()=>{
 done.hidden=true;
 form.hidden=false;
 form.elements.person.focus();
};

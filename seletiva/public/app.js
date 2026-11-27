import {validate} from './validate.js';
const form=document.querySelector('#registration'), year=document.querySelector('#year'), category=document.querySelector('#category'), status=document.querySelector('#status'), btn=document.querySelector('#submit');
year.addEventListener('change',()=>{category.textContent=year.value?'Categoria: '+(['2016','2017'].includes(year.value)?'Sub-11':'Sub-13'):'A categoria será definida pelo ano de nascimento.';});
const cpf=form.elements.namedItem('cpf');
cpf.addEventListener('input',()=>{const d=cpf.value.replace(/\D/g,'').slice(0,11);cpf.value=d.slice(0,3)+(d.length>3?'.'+d.slice(3,6):'')+(d.length>6?'.'+d.slice(6,9):'')+(d.length>9?'-'+d.slice(9):'');});
let backend;
async function connect(){
 if(backend)return backend;
 const response=await fetch('/__/firebase/init.json',{cache:'no-store'});if(!response.ok)throw Error('Inscrições ainda não disponíveis.');const config=await response.json();if(config.projectId!=='yoka-transporte')throw Error('Projeto incorreto.');
 const [{initializeApp},{getAuth,signInAnonymously,setPersistence,inMemoryPersistence},{getFirestore,collection,addDoc,serverTimestamp}]=await Promise.all([import('https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js'),import('https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js'),import('https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js')]);
 const app=initializeApp(config);const auth=getAuth(app);await setPersistence(auth,inMemoryPersistence);if(!auth.currentUser)await signInAnonymously(auth);const db=getFirestore(app);backend={auth,db,collection,addDoc,serverTimestamp};return backend;
}
form.addEventListener('submit',async e=>{e.preventDefault();status.className='';status.textContent='';let data;try{data=validate(Object.fromEntries(new FormData(form)));}catch(err){status.className='error';status.textContent=err.message;return;}btn.disabled=true;status.textContent='Enviando inscrição…';try{const b=await connect();await b.addDoc(b.collection(b.db,'seletiva2027'),{...data,season:2027,status:'PENDING',consentVersion:'2027-v1',createdAt:b.serverTimestamp(),submittedBy:b.auth.currentUser.uid});form.reset();year.dispatchEvent(new Event('change'));status.textContent='Inscrição recebida! Aguarde o contato da equipe do Yoka.';}catch(err){status.className='error';status.textContent='Não foi possível enviar a inscrição. Tente novamente mais tarde.';}finally{btn.disabled=false;}});
btn.disabled=false;

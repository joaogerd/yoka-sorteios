export function validate(raw){
 const clean=(k,min,max)=>{const s=String(raw[k]??'').trim().replace(/\s+/g,' ');if(s.length<min||s.length>max)throw Error('Confira todos os campos obrigatórios.');return s;};
 const cpf=String(raw.cpf??'').replace(/\D/g,'');if(!/^\d{11}$/.test(cpf)||/^(\d)\1{10}$/.test(cpf))throw Error('CPF do atleta inválido.');for(let n=9;n<=10;n++){let sum=0;for(let i=0;i<n;i++)sum+=Number(cpf[i])*(n+1-i);if(((sum*10)%11)%10!==Number(cpf[n]))throw Error('CPF do atleta inválido.');}
 const birthYear=Number(raw.birthYear),category=[2016,2017].includes(birthYear)?'SUB11':[2014,2015].includes(birthYear)?'SUB13':null;if(!category)throw Error('Ano fora das categorias da seletiva.');
 if(!['GOLEIRO','ALA_DIREITO','ALA_ESQUERDO','FIXO','PIVO'].includes(raw.position))throw Error('Selecione a posição.');if(!['DIREITO','ESQUERDO','AMBOS'].includes(raw.dominantFoot))throw Error('Selecione o pé dominante.');
 const guardianPhone=String(raw.guardianPhone??'').replace(/\D/g,'');if(!/^[1-9]\d{9,10}$/.test(guardianPhone))throw Error('Informe o telefone com DDD.');if(raw.guardianConsent!=='on'&&raw.guardianConsent!==true)throw Error('Confirme a autorização.');
 return {name:clean('name',3,120),cpf,address:clean('address',8,250),birthYear,category,position:raw.position,dominantFoot:raw.dominantFoot,guardianName:clean('guardianName',3,120),guardianPhone,guardianConsent:true};
}
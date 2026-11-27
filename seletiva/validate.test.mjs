import test from 'node:test';import assert from 'node:assert/strict';import {validate} from './public/validate.js';
const base={name:'Atleta Teste',cpf:'52998224725',address:'Rua Exemplo 123',birthYear:2017,position:'FIXO',dominantFoot:'DIREITO',guardianName:'Responsavel Teste',guardianPhone:'12999999999',guardianConsent:true};
for(const [birthYear,category] of [[2017,'SUB11'],[2016,'SUB11'],[2015,'SUB13'],[2014,'SUB13']])test('categoria '+birthYear,()=>assert.equal(validate({...base,birthYear}).category,category));
for(const [k,v] of [['cpf','11111111111'],['birthYear',2013],['guardianConsent',false],['position','OUTRA'],['guardianPhone','123']])test('rejeita '+k,()=>assert.throws(()=>validate({...base,[k]:v})));

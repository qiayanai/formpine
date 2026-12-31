import test from 'node:test'
import assert from 'node:assert/strict'
import {execFileSync} from 'node:child_process'
import {readFileSync} from 'node:fs'
import {validate} from '../skills/formpine/scripts/schema.mjs'
const cli=(...args)=>JSON.parse(execFileSync(process.execPath,['skills/formpine/scripts/formpine.mjs',...args],{encoding:'utf8'}))
test('Offline examples, schema and diagnostics',()=>{
 const names=cli('examples')
 assert.equal(names.length,12)
 for(const file of names){
  const path='skills/formpine/examples/'+file
  assert.equal(cli('validate','--file',path).valid,true)
  const data=JSON.parse(readFileSync(path,'utf8'))
  assert.throws(()=>validate({...data,secret:'reject'}))
  if(data.fields)assert.throws(()=>validate({...data,fields:[{type:'single',label:'X',options:['A','A'],required:true}]}))
  if(data.faq)assert.equal(cli('draft_support','--file',path).state,'Local draft')
 }
 assert(cli('doctor').checks.node22)
 assert.throws(()=>validate({}))
})

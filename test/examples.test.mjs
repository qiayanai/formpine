import test from 'node:test'
import assert from 'node:assert/strict'
import {execFileSync,spawnSync} from 'node:child_process'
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
 assert(cli('doctor').checks.node18)
 assert.throws(()=>validate({}))
})

function rejected(command,input,reason){
 const result=spawnSync(process.execPath,['skills/formpine/scripts/formpine.mjs',command],{
  input:JSON.stringify(input),encoding:'utf8',timeout:3000,env:{}
 })
 assert.equal(result.status,1)
 assert.match(result.stderr+result.stdout,reason)
}
test('Reject unsafe draft edits before login',()=>{
 const id='2d2008ce-2a4d-4dc8-b834-0852a1244755'
 rejected('update_form',{id,revision:0,title:'Example'},/current form ID and revision/)
 rejected('update_form',{id,revision:2,language:'de'},/Use title/)
 rejected('update_form',{id,revision:2},/Use title/)
})
test('Preview revision and authorization inputs fail closed before login',()=>{
 rejected('create_preview',{id:'2d2008ce-2a4d-4dc8-b834-0852a1244755',revision:0},/Current revision/)
 const cmd=spawnSync(process.execPath,['skills/formpine/scripts/formpine.mjs','login','--scopes','forms:delete'],{encoding:'utf8'})
 assert.equal(cmd.status,1)
 assert.match(cmd.stderr,/Unknown or duplicate scopes/)
})

const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const html=fs.readFileSync(__dirname+'/index.html','utf8')
const fields={fault:{value:'w'},minutes:{value:30},delay:{value:30},capacity:{value:40}}
const ctx=vm.createContext({document:{getElementById:id=>fields[id]??={}}})
for(const [,code] of html.matchAll(/<script[^>]*>([^]*?)<\/script>/g))vm.runInContext(code,ctx)
const sim=ctx.simulate
assert.equal(sim('w',30,30,40).recovered,8850)
assert.equal(sim('w',30,30,40).remaining,4650)
assert.equal(sim('e',30,30,100).extra,40)
assert.equal(sim('w',30,30,100).extra,55)
assert.equal(sim('none',1,0,0).served,100)
assert.equal(sim('both',30,30,40).served,0)
assert.equal(sim('last',30,30,40).after,70)
assert.equal(sim('w',1,120,70).recovered,0)
assert.equal(sim('e',1,0,0).recovered,0)
let n=0
for(const f of ['w','e','last','both','none'])for(const m of [1,30,120])for(const d of [0,30,60,180])for(const c of [0,20,40,55,100]){
 const s=sim(f,m,d,c)
 assert(s.remaining>=0 && s.served>=s.base-1e-9 && s.served<=100)
 assert.equal(s.recovered+s.remaining,s.loss)
 assert(s.extra<=c)
 Object.assign(fields.fault,{value:f});fields.minutes.value=m;fields.delay.value=d;fields.capacity.value=c
 ctx.render()
 assert(!/NaN|undefined/.test(fields.net.innerHTML+fields.stats.innerHTML+fields.comparison.innerHTML))
 assert.equal(vm.runInContext('csv',ctx).split('\n').length,3)
 n++
}
fields.reset.onclick()
assert.match(fields.stats.innerHTML,/8,850/)
console.log(n+' scenario combinations passed, including rendering, CSV structure and reset.')

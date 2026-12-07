const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const get=(name,fn)=>vm.runInNewContext(fs.readFileSync(name+'.html','utf8').split('<script>')[1].split('const el=')[0]+'\n'+fn);
const balance=get('Rain-Ledger','waterBalance'),impose=get('Fold-Order','impose');
for(let a of [0,1,40])for(let e of [0,80,100])for(let c of [0,25,300])for(let d of [0,25,60]){let v=balance([0,12,0,0,4,18,0],a,e,c,d),prev=0;for(const [cap,spill,used,unmet,stored] of v.days){assert(Math.abs(prev+cap-spill-used-stored)<1e-7);assert(stored<=c&&stored>=0&&used+unmet===d);prev=stored;}}
let sample=balance([10,0,0],10,100,60,25);assert.equal(sample.supplied,60);assert.equal(sample.overflow,40);assert.equal(sample.shortDays,1);
for(let n=1;n<=256;n++)for(let size of [1,2,4,8]){let l=impose(n,size,false),r=impose(n,size,true);assert.equal(l.length,Math.ceil(n/(4*size)));let list=Array.from(l.flat(3)).filter(x=>x!==null).sort((a,b)=>a-b);assert.deepEqual(list,Array.from({length:n},(_,i)=>i+1));for (let k=0;k<l.length;k++)for(let j=0;j<l[k].length;j++)for(let f=0;f<2;f++)assert.deepEqual(Array.from(l[k][j][f]).reverse(),Array.from(r[k][j][f]));}
assert.equal(JSON.stringify(impose(8,2,false)),'[[[[8,1],[2,7]],[[6,3],[4,5]]]]');
console.log('Rain Ledger: 81 balance scenarios and hand-calculated example passed. Fold Order: 1024 page/signature combinations in both binding directions and eight-page reference passed.');

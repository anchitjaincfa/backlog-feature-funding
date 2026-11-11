import assert from "node:assert/strict";
const next=(status,event,pledged=0,goal=1)=>{
 const allowed={publish:["draft"],close:["live"],build:["funded"],ship:["building"],cancel:["live","funded","building"]};
 assert.ok(allowed[event].includes(status),"invalid transition");
 if(event==="close")assert.ok(pledged>=goal,"goal not reached");
 return {publish:"live",close:"funded",build:"building",ship:"shipped",cancel:"cancelled"}[event];
};
assert.equal(next("draft","publish"),"live");
assert.equal(next("live","close",100,100),"funded");
assert.equal(next("funded","build"),"building");
assert.equal(next("building","ship"),"shipped");
assert.throws(()=>next("live","ship"));
assert.throws(()=>next("live","close",99,100));
console.log("domain tests passed");

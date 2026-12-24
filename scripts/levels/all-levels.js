// Every level definition in one map. Later files override earlier ones (levels6 redefines First step and Staircase).
const L={};for(const f of ['./levels2.js','./levels3.js','./levels4.js','./levels5.js','./levels6.js','./levels7.js','./levels8.js','./levels9.js','./levels10.js','./levels11.js','./levels12.js','./levels13.js','./levels14.js','./levels15.js','./levels16.js','./levels17.js','./levels18.js'])Object.assign(L,require(f));
module.exports=L;

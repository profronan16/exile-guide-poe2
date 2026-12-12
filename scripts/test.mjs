import {spawnSync} from 'node:child_process';
for(const args of [['scripts/build-cloud.mjs'],['--test','tests/core.test.mjs','tests/cloud.test.mjs']]){const result=spawnSync(process.execPath,args,{stdio:'inherit',windowsHide:true});if(result.status!==0)process.exit(result.status||1);}

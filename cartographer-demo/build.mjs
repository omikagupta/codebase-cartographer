import { mkdir, rm, copyFile } from 'node:fs/promises';
await rm('dist',{recursive:true,force:true});
await mkdir('dist');
for(const file of ['index.html','style.css','app.js','engine.js'])await copyFile(file,'dist/'+file);

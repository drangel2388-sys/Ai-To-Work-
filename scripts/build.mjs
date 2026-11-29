import {readFileSync,writeFileSync,mkdirSync,copyFileSync} from 'node:fs';
mkdirSync('dist/server',{recursive:true});mkdirSync('dist/.openai',{recursive:true});
const embed=(name,path)=>'const '+name+'='+JSON.stringify(readFileSync(path,'utf8'))+';\n';
writeFileSync('dist/server/index.js',embed('home','pages/home.html')+embed('modulesPage','pages/modules.html')+embed('booking','pages/book.html')+embed('privacyPage','pages/privacy.html')+embed('questionnaire','pages/questionnaire.html')+readFileSync('worker/request-validation.mjs','utf8').replaceAll('export ','')+readFileSync('worker/handler.js','utf8'));
copyFileSync('.openai/hosting.json','dist/.openai/hosting.json');

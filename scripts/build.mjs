import {readFile,writeFile,mkdir} from 'node:fs/promises';
const escape=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const data=JSON.parse(await readFile('projects.json','utf8'));
const safeLink=url=>{if(!url)return '';const u=new URL(url); if(u.protocol!=='https:')throw Error('Invalid project URL');return escape(u.href)};
const cards=data.map((p,i)=>`<article class="project-card ${i===0?'lead-card':''}" data-category="${escape(p.category)}" data-search="${escape([p.title,p.subtitle,p.description,...p.tech].join(' ').toLowerCase())}">
<div class="card-top"><span class="category-label">${escape(p.category)}</span>${p.featured?'<span class="featured-label">Featured</span>':''}</div>
<div class="card-body"><h3>${escape(p.title)}</h3><p class="project-subtitle">${escape(p.subtitle)}</p><p class="project-description">${escape(p.description)}</p></div>
${i===0?'<div class="gym-highlight" aria-label="GymTrack features"><strong>QR check-ins</strong><span>Trainer + member views</span><span>Membership tracking</span></div>':''}
<div class="tags">${p.tech.map(t=>'<span>'+escape(t)+'</span>').join('')}</div>
<div class="card-links">${p.live?'<a class="card-demo" href="'+safeLink(p.live)+'" target="_blank" rel="noopener" aria-label="Open '+escape(p.title)+' live demo">Live demo <span aria-hidden="true">↗</span></a>':''}${p.github?'<a class="card-source" href="'+safeLink(p.github)+'" target="_blank" rel="noopener" aria-label="Open '+escape(p.title)+' source code">Source code <span aria-hidden="true">↗</span></a>':''}${!p.live&&!p.github?'<span class="muted">Academic project</span>':''}</div></article>`).join('\n');
const template=await readFile('templates/index.html','utf8');await mkdir('public',{recursive:true});
await writeFile('public/index.html',template.replaceAll('{{PROJECT_COUNT}}',data.length).replace('{{PROJECT_CARDS}}',cards));
console.log('Built portfolio with '+data.length+' projects.');

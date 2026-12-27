import {writeFileSync} from "node:fs";

const t=(en,zh)=>`<span class="en">${en}</span><span class="zh">${zh}</span>`;
const avatar='<img class="face" src="/assets/gunpowder-avatar.png" alt="">';
const git="https://github.com/GPDdev", mail="mailto:hejiale.ai@outlook.com";
const works=[
 ["metro.webp","Shanghai Metro Planner","上海地铁换乘指南","C++ / Qt",git+"/Shanghai-Metro-Planner"],
 ["last-bus.jpg","Last Bus on the Jiasong Line","最后一班嘉松线","Interactive fiction","https://dev.hachile.org/games/last-bus/"],
 ["robot.webp","QDepth-VLA","果园采摘机器人","Robotics","https://research.hachile.org/#qdepth-vla"],
 ["dendrite.webp","Lithium dendrites","锂枝晶生长分析与预测","Research","https://research.hachile.org/#lithium-dendrite"],
 ["journal.webp","Jinke","今刻","Android",git+"/jinke"],
 ["bridge.webp","Tracking a bridge","测量桥梁挠度","Computer vision","https://blog.hachile.org/posts/apriltag-bridge-deflection/"]
];
const notes=[
 ["2026.10.25","oxford-lawns-and-rainbows","草坪、彩虹，和一座没有围墙的大学","Lawns, rainbows and a university without walls",0],
 ["2026.10.18","backpropagation-and-transformer-notes","反向传播与 Transformer 学习笔记","Backpropagation and Transformers",1],
 ["2026.07.24","mtr-fare-gate-ergonomics","排到港铁闸机前，乘客知道能用哪种支付方式吗？","At the MTR gates, do passengers know how they can pay?",2],
 ["2026.06.16","plato-reason-order-and-freedom","理性秩序与自由的张力：柏拉图《理想国》的政治理性及其限度","Order and freedom in Plato’s Republic",3],
 ["2026.06.01","openloong-walking-simulation","人形机器人怎样在仿真中稳住身体？","How does a humanoid robot keep its balance in simulation?",4],
 ["2026.05.10","apriltag-bridge-deflection","用 AprilTag 看一座轻量化斜拉桥的挠度","Measuring bridge deflection with an AprilTag",2],
 ["2025.11.24","magnetic-newtons-cradle","磁力牛顿摆实验研究报告","A magnetic Newton’s cradle",4]
];
const topics=[t('Travel','旅行'),t('AI','人工智能'),t('Engineering','工程'),t('Philosophy','哲学'),t('Physics','物理')];
const cities=[
 ['Shanghai','上海','metro.webp',works[0][4],t(works[0][1],works[0][2])],
 ['Hong Kong','香港','', 'https://blog.hachile.org/posts/'+notes[2][1]+'/',t(notes[2][3],notes[2][2])],
 ['Oxford','牛津','cherwell-rainbows.jpg','https://blog.hachile.org/posts/'+notes[0][1]+'/',t(notes[0][3],notes[0][2])]
];
const names=['Home','Work','Writing','About','Contact'], chinese=['首页','作品','文章','关于','联系'];
const paths=['/','/work/','/writing/','/about/','#contact'];
const cityButtons=cities.map(([en,zh],i)=>`<button data-city="${i}">${t(en,zh)}</button>`).join('');
const home=`
<section class="hero">
 <div class="field"><canvas aria-hidden="true"></canvas>
 <h1>${['Proof','Motion','Signal','Build','System'].map(word=>`<span data-word="${word}">${word}</span>`).join(' ')}</h1></div>
 <small class="local">LOCAL <time></time></small>
 <small class="motto">From campus → real world</small><a class="scroll" href="#current">${t('Scroll ↓','向下滚动 ↓')}</a>
</section>
<section id="current">
 <div class="atlas">
  <div class="planet"><canvas tabindex="0" aria-label="Rotate the globe with the arrow keys / 方向键旋转地球"></canvas>${cityButtons}</div>
  <h2>${t('<em>An ongoing</em>Experiment<em>in the real</em>World','一场持续进行的<br>真实世界实验')}</h2>
  <aside>Local time: <time class="seconds"></time><br>Time zone: &nbsp;UTC+08:00</aside>
  <output>LAT —<br>LON —</output>
  <div class="bio">${t('I’m Gunpowder. I study robotics in Shanghai and build tools for everyday life.','我是 Gunpowder，在上海学机器人，也写日常用得上的小工具。')}
  <p>${t('Now at','就读于')} <a href="https://cv.hachile.org/">${t('Tongji University','同济大学')}</a></p><div>${cityButtons}</div></div>
 </div>
</section>
<dialog id="city"><button class="close" aria-label="Close">×</button>
${cities.map(([en,zh,image,url,title])=>`<article hidden><h3>${t(en,zh)}</h3>
${image?`<img loading="lazy" src="/assets/${image}" alt="">`:'<div class="ticket">MTR<br>紅磡 → 金鐘</div>'}
<a href="${url}">${title} ↗</a></article>`).join('')}
<div><button aria-label="Previous">←</button><button aria-label="Next">→</button></div></dialog>
<section class="directory">
 <small>${t('Index / Explore further','索引 / 继续探索')}<span>Build. Write. Become.</span></small>
 ${[t('Projects & experiments','项目与实验'),t('Writing & field notes','文章与手记'),t('Background & approach','经历与方法')].map((sub,i)=>`
 <a href="${paths[i+1]}"><small>0${i+1}</small><div><b>${t(names[i+1],chinese[i+1])}</b><p>${sub}</p></div>
 <figure><img loading="lazy" src="/assets/${['metro.webp','wolfson-lawn.jpg','gunpowder-hero.webp'][i]}" alt=""><figcaption>${[t('Shanghai Metro Planner','上海地铁换乘指南'),t('From the notebook','牛津游记'),'Gunpowder'][i]}</figcaption></figure>↗</a>`).join('')}
 <small>${t('An ongoing experiment','实验仍在继续')}<a href="#contact">↓ ${t('Keep in touch','保持联系')}</a></small>
</section>`;
const work=`<section class="work">
<div class="intro"><h1>${t('Making things.<br>Figuring things out.','动手做，<br>再弄明白。')}</h1>
<p>${t('A metro map, a late-night bus and a robot in an orchard. Here are a few things I’ve worked on, alone and with others.','一张地铁图、一趟夜班车，还有一台进果园的机械臂。这里有我的个人作品，也有和同学一起做的实验。')}</p></div>
<small>Selected work / ${t('Projects & experiments','项目与实验')}<span>2025 ~ now</span></small>
<div class="grid">${works.map(([img,en,zh,kind,url])=>`<a href="${url}"><small>${t(en,zh)}<span>${kind}</span></small><img src="/assets/${img}" alt=""><p>${t(en,zh)} ↗</p></a>`).join('')}</div>
</section>`;
const writing=`<section class="writing">
<small>Writing & field notes</small><h1>${t('Notes from<br>the real world.','写在路上，<br>也写在实验室。')}</h1>
<div class="split"><p>${t('Field observations and questions from class.<br>On robotics, cities and the things I read.','记下课堂上的问题和旅途中的见闻。<br>关于机器人、城市，还有读过的书。')}</p><small>${t('An open notebook.<br>Still figuring things out.','一本公开的笔记。<br>有些问题还在想。')}</small></div>
<div class="filters"><button aria-pressed="true">${t('All','全部')} <sup>7</sup></button><button aria-pressed="false">${t('Notes','随笔')}</button><button aria-pressed="false">${t('Studies','研究')}</button>
<select aria-label="Topics"></select></div>
<div class="posts"><small>Index <span id="count" aria-live="polite"></span></small>
${notes.map(([date,slug,zh,en,k],i)=>`<a data-topic="${k}" data-kind="${[0,3].includes(k)?1:2}" href="https://blog.hachile.org/posts/${slug}/">
<small>0${i+1}</small><div><small>${topics[k]}<span>${date}</span></small><h2>${t(en,zh)}</h2><small>${t('Read on Hachile Blog','到博客阅读全文')}</small></div>↗</a>`).join('')}
</div></section>`;
const about=`<section class="about"><h1>${t('Finding my way<br>in the real world.','在真实世界里<br>寻找方向。')}</h1>
<div class="line"><a class="ball" href="/#current" aria-label="Globe"><svg viewBox="0 0 64 64" fill="none" stroke="white" stroke-width="1.6"><circle cx="32" cy="32" r="29"/><ellipse cx="32" cy="32" rx="16" ry="29"/><path d="M3 32H61M32 3V61M7 18H57M7 46H57"/></svg></a></div>
<div class="portrait"><div><p>${t('I’m Gunpowder. I study robotics at Tongji University in Shanghai. I’m interested in embodied AI and world models.','我是 Gunpowder，在上海的同济大学学机器人，关注具身智能和世界模型。')}</p><p>${t('Outside class I write software, make games and run online communities.','课余我写代码、做游戏，也运营着一百多个社群。')}</p></div><img src="/assets/wolfson-lawn.jpg" alt="Wolfson College, Oxford"></div>
<div class="more"><small>${t('Elsewhere','更多经历')}</small>
${[['Research','研究项目','research'],['Software','开发作品','dev'],['Communities','社群','groups'],['Résumé','个人简历','cv']].map(([en,zh,id])=>`<a href="https://${id}.hachile.org/">${t(en,zh)} ↗</a>`).join('')}</div></section>`;
for(const [i,body] of [home,work,writing,about].entries()){
 const links=paths.map((path,j)=>`<a href="${path}" ${i===j?'aria-current="page"':''}>${t(names[j],chinese[j])}</a>`);
 const lang='<button class="language">'+t('中文','EN')+'</button>';
 const html=`<!doctype html>
<html lang="en"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${names[i]} | Gunpowder Atlas</title><meta name="description" content="Gunpowder’s projects, research and field notes from Shanghai, Hong Kong and Oxford.">
<link rel="canonical" href="https://3.hachile.org${paths[i]}"><link rel="icon" href="/assets/gunpowder-avatar.png">
<link rel="preload" href="/assets/poppins.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/assets/style.css">
<script>try{document.documentElement.lang=localStorage.getItem('atlas-lang')||'en'}catch{}</script>
<script type="module" src="/assets/main.js"></script>
</head><body class="${i?'inner':'front'}">
<header><a href="/" class="logo" aria-label="Gunpowder">${avatar}<b>Gunpowder<i>.</i></b></a>
<nav>${links.slice(1).join('')}${lang}</nav>
<button id="menu" aria-label="Menu" aria-controls="drawer" aria-expanded="false"></button></header>
<dialog id="drawer"><button class="close" aria-label="Close">×</button><small>Navigation ${lang}</small>
<nav>${links.join('')}</nav><small>Elsewhere</small><a href="https://blog.hachile.org/">Blog ↗</a><a href="https://cv.hachile.org/">CV ↗</a><a href="${git}">GitHub ↗</a></dialog>
<main>${body}</main>
<footer id="contact"><div class="contact">
<h2>${avatar} ${t('Let’s make<br>something real.','一起动手，<br>做点东西。')}<span class="arrow">→</span></h2>
<div class="line"><a class="ball" href="${mail}">${t('Get in touch','联系我')}</a></div>
<a class="pill" href="${mail}">Email</a><a class="pill" href="https://home.hachile.org/#discussion">${t('Discussion','留言区')}</a></div>
<div class="credits"><div><small>Version</small>2026 © Gunpowder</div><div><small>Local time</small><time></time> UTC+08:00</div><a href="${git}">GitHub</a></div></footer>
</body></html>`;
 writeFileSync('.'+paths[i]+'index.html',html.replace(/[ \t]+$/gm,''));
}

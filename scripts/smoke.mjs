import assert from "node:assert/strict";
const base=process.env.BASE_URL||"http://localhost:3000";
const routes=["/","/latest","/saved","/live","/videos","/editions","/about","/contact","/advertise","/privacy","/terms"];
const videos={"football-new-generation":"iGJlT9yL_aU","sahara-exploration":"7R_fy3UQOWw","new-digital-media":"jNyIupj7OGA","makers-innovation":"g5wqvNawzVQ","studio-story":"zoavUvDfAj4","pottery-algeria":"74EUimbAavg","couscous-heritage":"8q3DFyrljSo","water-management":"RZVE_DOQF3U"};
async function check(path,status=200){const r=await fetch(base+path);assert.equal(r.status,status,path);return r.text()}
for(const prefix of ["","/fr"]){
 const home=await check(prefix||"/");assert.match(home,prefix?/<html lang="fr" dir="ltr"/:/<html lang="ar" dir="rtl"/);
 const listing=await check(prefix+"/latest");
 const edition=await check(prefix+"/editions");
 const extract=(html,kind)=>[...html.matchAll(/href="([^"?#]+)"/g)].map(m=>m[1]).filter(h=>h.startsWith(prefix+"/"+kind+"/"));
 const news=await check(prefix+"/videos");
 assert.equal([...new Set(extract(news,"article").filter(x=>Object.keys(videos).some(v=>x.endsWith("/"+v))))].length,8);
 const all=[...new Set([...routes.map(r=>r==="/"?(prefix||"/"):prefix+r),...extract(home,"category"),...extract(home,"article"),...extract(listing,"article"),...extract(edition,"editions"),...Object.keys(videos).map(v=>prefix+"/article/"+v),prefix+"/authors/editorial",prefix+"/tag/"+encodeURIComponent("الجزائر"),prefix+"/search?q="+encodeURIComponent(prefix?"Algérie":"الجزائر")])];
 for(const route of all){const html=await check(route);assert.match(html,prefix?/<html lang="fr" dir="ltr"/:/<html lang="ar" dir="rtl"/);console.log("PASS",route)}
 for(const [slug,id] of Object.entries(videos)){const html=await check(prefix+"/article/"+slug);const expected=prefix&&slug==="football-new-generation"?"TMxTLxlyZVw":id;assert.ok(html.includes('data-video-id="'+expected+'"'),slug);assert.ok(html.includes("youtube.com/watch?v="+expected));assert.ok(html.indexOf('class="youtube-block"')<html.indexOf('class="social-share"'));assert.ok(!html.includes("الفيديو غير متاح"))}
 const live=await check(prefix+"/live");assert.ok(live.includes('data-video-id="'+(prefix?"a47ckXKZjxI":"93g513Uth98")+'"'));const plain=await check(prefix+"/article/smart-campus");assert.ok(plain.indexOf('class="article-figure"')<plain.indexOf('class="social-share"'));
 await check(prefix+"/page-does-not-exist",404);await check(prefix+"/apps",404);
}
for(let i=0;i<9;i++)await check("/images/editorial-"+i+".webp");
console.log("PASS bilingual routes, 16 video detail players, two live players, social share below media and removed app pages");

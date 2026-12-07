'use strict';
const ORG='VOXX-DIGITAL';
let cache={at:0,value:null};
module.exports=async function handler(req,res){
  res.setHeader('Cache-Control','s-maxage=900, stale-while-revalidate=3600');
  res.setHeader('X-Content-Type-Options','nosniff');
  res.setHeader('Content-Type','application/json; charset=utf-8');
  if(req.method!=='GET'){res.setHeader('Allow','GET');res.statusCode=405;return res.end(JSON.stringify({error:'Method not allowed'}));}
  if(cache.value&&Date.now()-cache.at<15*60*1000){res.statusCode=200;return res.end(JSON.stringify(cache.value));}
  try{
    const response=await fetch(`https://api.github.com/orgs/${ORG}/repos?type=public&per_page=100&sort=updated`,{headers:{'Accept':'application/vnd.github+json','User-Agent':'VOXX-DIGITAL-site'},signal:AbortSignal.timeout(7000)});
    if(!response.ok)throw Error('GitHub API unavailable');
    const repos=await response.json();
    if(!Array.isArray(repos))throw Error('Invalid GitHub response');
    const languages=new Map();let stars=0,forks=0;
    for(const repo of repos){stars+=Number(repo.stargazers_count)||0;forks+=Number(repo.forks_count)||0;if(repo.language)languages.set(repo.language,(languages.get(repo.language)||0)+1);}
    const total=[...languages.values()].reduce((a,b)=>a+b,0)||1;
    const value={repositories:repos.length,stars,forks,languages:[...languages].map(([name,count])=>({name,share:Math.round(count/total*100)})).sort((a,b)=>b.share-a.share),updatedAt:new Date().toISOString()};
    cache={at:Date.now(),value};res.statusCode=200;return res.end(JSON.stringify(value));
  }catch(_){
    if(cache.value){res.statusCode=200;return res.end(JSON.stringify(cache.value));}
    res.statusCode=503;return res.end(JSON.stringify({error:'GitHub data is temporarily unavailable'}));
  }
};

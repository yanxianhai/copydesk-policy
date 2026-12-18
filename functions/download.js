export async function onRequest({request}) {
  const repo = 'yanxianhai/yan';
  const releases = 'https://github.com/' + repo + '/releases';
  const headers = {'Cache-Control':'no-store'};
  const redirect = location => new Response(null, {status:302,headers:{...headers,Location:location}});
  if (!['GET','HEAD'].includes(request.method)) return new Response(null,{status:405});
  try {
    const res = await fetch('https://api.github.com/repos/'+repo+'/releases/latest',{
      headers:{'User-Agent':'Copydesk-Website','Accept':'application/vnd.github+json'},
      cf:{cacheEverything:true,cacheTtl:300},signal:AbortSignal.timeout(6000)
    });
    if (!res.ok) throw new Error('Release unavailable');
    const release = await res.json();
    const version = release.tag_name.replace(/^v/,'');
    if (!release.draft && !release.prerelease && /^\d+\.\d+\.\d+$/.test(version)) {
      const name = 'Copydesk-Setup-'+version+'-x64.exe';
      const url = releases+'/download/'+release.tag_name+'/'+name;
      if (release.assets.some(a=>a.name===name && a.state==='uploaded' && a.size>0 && a.browser_download_url===url)) return redirect(url);
    }
  } catch {}
  return redirect(releases+'/latest');
}

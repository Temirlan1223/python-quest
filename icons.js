const shapes={
sun:'M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0',
moon:'M20 15A9 9 0 0 1 9 3a9 9 0 1 0 11 12',
mute:'M3 9h4l5-5v16l-5-5H3zM16 10l5 5m0-5-5 5',
sound:'M3 9h4l5-5v16l-5-5H3zM16 8q4 4 0 8m3-11q7 7 0 14',
star:'M12 3l3 6 7 1-5 5 1 7-6-4-6 4 1-7-5-5 7-1z',
shuffle:'M3 6h3c6 0 6 12 12 12h3M3 18h3c2 0 3-1 4-3m4-6q2-3 4-3h3m-3-3 3 3-3 3m0 6 3 3-3 3',
play:'M6 4v16l13-8z',check:'M4 12l5 5L20 6',grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
list:'M4 5h1m4 0h11M4 12h1m4 0h11M4 19h1m4 0h11',
reset:'M3 10a9 9 0 1 1 2 8M3 4v6h6',
hint:'M9 18h6m-5 4h4M9 15c0-3-4-3-4-7a7 7 0 0 1 14 0c0 4-4 4-4 7z',
flag:'M5 22V3h13l-3 5 3 5H5',
close:'M5 5l14 14M5 19L19 5'
}
export function ico(k){return '<svg aria-hidden="true" viewBox="0 0 24 24" fill="'+(k==='play'?'currentColor':'none')+'" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.9"><path d="'+shapes[k]+'"/></svg>'}
const art=[
'....aa..aa./....aabbba./.aa.aabbaa./.baaaaaaa../..bbaaaa.../....aa...../...aa....../...aa....../..aa.......',
'.....cc..../....cc..c../...cc..c.../...cc....../..aaaaaa.../.aawwwwaa../.awwwaaaaa./.awaaaaaaa./..aabbbba../...aaaaa...',
'...aaaa..../..awwwaa.../.awwaaaba../awwaaabbbb./.awaabbbb../..aabbbb.../...aabb..../....ab.....',
'....ww...../...waww..../..waaww..../.waaaaww.../waaaaaaww../bbbbbbbbbb./.waaaaawb../.wabbbaab../.waabaabb../.bbbbbbbb..',
'.....aa..../....aaa..../...aaa...../..aaaa...../.aaaaaaa.../....aaa..../...aaa...../...aa....../..aa.......',
'...aaaa..../..awwwaa.../.awaaaaba../.awaaaaba../..aaaaaa.../...bbba..../..awwwaa.../.awwwwaab../.aaaaaaab../..bbbbbb...',
'...aaaa..../..awwaaab../.awwaaaabb./.aaaabbabb./..bbbbaab../...bbbab.../...aabb..../..aabb...../.aabb....../.bb........',
'..aaaaaaa../.awwaaaaba./.aaaaaaaba./aaaaaaaaaaa/wwwwwwwwwww/baaawwwaaab/baaawabwaab/baaaaaaaaab/bbbbbbbbbbb',
'....a....../a...aa...a./aa.aaaa.aa./aaawwaaaaa./.aaaaaaaa../.babbbbab../.aaaaaaab../.bbbbbbbb..',
'.....aa..../....awba.../...awaba.../..awaba..../.aaaba...../..aaa....../.abaaa...../ba..aaa..../.....aaa.../......aa...',
'....aa...../...awwa..../..awwwba.../.aawwwbaa../aaawwwbaaa./.aawwwbaa../..awwwba.../...abba..../....bb.....',
'.aaaaaaaaa./a.awaaaab.a/a.awaaaab.a/.aaaaaabaa./..baaaaab../...baabb.../....aa...../....aa...../..aaaaaa.../.bbbbbbbb..']
export function pixel(i){
 const palette=['#54efae','#ff7895','#67c7ff','#b399fc','#ffe173','#ff916d','#86cfff','#ffa563','#fdda53','#48ecc3','#ed8aff','#ffcd4f']
 const a=palette[i],rows=art[i].split('/')
 let out='<svg class="pixel" aria-hidden="true" viewBox="0 0 11 11" shape-rendering="crispEdges">'
 rows.forEach((row,y)=>[...row].forEach((ch,x)=>{if(ch!=='.')out+='<rect x="'+x+'" y="'+y+'" width="1" height="1" fill="'+({w:'#fff8d2',a,b:a,c:'#82d949'})[ch]+'" opacity="'+(ch==='b'?.52:1)+'"/>'}))
 return out+'</svg>'
}

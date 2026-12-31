(function(){
var V=document.getElementById('view'),P=document.getElementById('page'),S=document.getElementById('over'),z=1,B={},on={},here=null;
var all=[].slice.call(P.querySelectorAll('.c'));all.forEach(function(b){B[b.dataset.i]=b});
function seen(b){while(b&&(b.classList.contains('off')||!b.offsetParent&&b!==P.lastElementChild)){b=b.parentElement&&b.parentElement.closest('.c')}return b}
// Safari before 26.4 gives the size of a box inside zoom as if there were none; Firefox before 126 knows no zoom at all. So it is measured once, not guessed from a name
var knows='zoom' in P.style,plain=knows&&(function(){var d=document.createElement('div'),w;d.style.cssText='position:absolute;width:100px;zoom:.5';document.body.appendChild(d);w=d.getBoundingClientRect().width;d.remove();return w>75})();
function rect(e){var r=e.getBoundingClientRect(),f,k;if(!plain)return r;f=e.closest('.fine');k=(small()?z:1)*(f&&parseFloat(getComputedStyle(f).zoom)||1);return{left:r.left*k,right:r.right*k,top:r.top*k,bottom:r.bottom*k,width:r.width*k}}
function at(b){var r=rect(P),q=rect(b);return{l:(q.left-r.left)/z,r:(q.right-r.left)/z,t:(q.top-r.top)/z,b:(q.bottom-r.top)/z}}
var W=[];function ways(i){if(W.indexOf(i)<0)W.push(i);return W.indexOf(i)}
// Scaled as a picture, not laid out anew: a big folder answers a tap at once. The margin gives back the room that scaling leaves or needs.
// On a phone the text has to wrap again, so there it is laid out
function fit(){var s=small()&&knows,p=P.style;p.zoom=s?z:'';p.transform=s||z==1?'':'scale('+z+')';p.margin=s?'':'0 '+P.offsetWidth*(z-1)+'px '+P.offsetHeight*(z-1)+'px 0'}
function lines(){fit();var h='',done={};DATA.edges.forEach(function(e){var way=e.length>4,mine=here!==null&&(e[3]==here||!way&&(e[0]==here||e[1]==here));if(!on[e[2]]&&!mine)return;
var a=seen(B[e[0]]),b=seen(B[e[1]]);if(!a||!b||a===b||a.contains(b)||b.contains(a))return;var k=a.dataset.i+'>'+b.dataset.i+e[2]+(way?e[3]:'');if(done[k])return;done[k]=1;
var d=DATA.links[e[2]]||{},c=way?e[4]:d.colour||'#16161a',p=at(a),q=at(b),x1,x2,o=way?ways(e[3])*7:0,y1=p.t+13+o,y2=q.t+13+o,s;
var pw=p.r-p.l,qw=q.r-q.l,mid=pw<qw?(p.l+p.r)/2:(q.l+q.r)/2,down=p.b<=q.t?1:q.b<=p.t?-1:0;
if(!way&&down&&Math.min(p.r,q.r)>Math.max(p.l,q.l)&&Math.max(pw,qw)>2*Math.min(pw,qw)){var y3=down>0?p.b:p.t,y4=down>0?q.t:q.b,c0=d.colour||'#16161a',P0='M'+mid+' '+y3+'V'+y4,w0=mine?5:3;
h+='<g opacity="'+(mine?1:.5)+'"><path d="'+P0+'" stroke="#fff" stroke-width="'+(w0+4)+'" opacity=".75"/><path d="'+P0+'" stroke="'+c0+'" stroke-width="'+w0+'"'+(d.line=='dashed'?' stroke-dasharray="10 7"':'')+'/>'+(d.line!='line'?'<path d="M'+mid+' '+y4+'l-7 '+(-13*down)+'h14z" fill="'+c0+'"/>':'')+'</g>';return}
if(p.r<=q.l){x1=p.r;x2=q.l;s=1}else if(q.r<=p.l){x1=p.l;x2=q.r;s=-1}else{x1=p.r;x2=q.r;s=0}
if(way){y1+=4;y2-=4}var m=s?(x1+x2)/2:Math.max(x1,x2)+34,path=s?'M'+x1+' '+y1+'C'+m+' '+y1+' '+m+' '+y2+' '+x2+' '+y2:'M'+x1+' '+y1+'C'+m+' '+y1+' '+m+' '+y2+' '+x2+' '+y2;
var w=mine?5:3,g=s||-1;h+='<g opacity="'+(mine?1:.5)+'"><path d="'+path+'" fill="none" stroke="#fff" stroke-width="'+(w+4)+'" opacity=".75"/><path d="'+path+'" fill="none" stroke="'+c+'" stroke-width="'+w+'"'+(d.line=='dashed'?' stroke-dasharray="10 7"':'')+'/>';
if(way&&mine)h+='<circle cx="'+(x2-24*g)+'" cy="'+y2+'" r="10" fill="'+c+'"/><text x="'+(x2-24*g)+'" y="'+(y2+4)+'" text-anchor="middle" font-size="12" font-weight="700" fill="#fff">'+e[5]+'</text>';
if(d.line!='line')h+='<path d="M'+x2+' '+y2+'l'+(-13*g)+' -7v14z" fill="'+c+'"/>';h+='</g>'});S.innerHTML=h}
function size(n){z=Math.max(.12,Math.min(12,n));lines()}
function go(b,fine){if(small()){if(fine){fine.closest('.fine').classList.toggle('open');lines()}else b=seen(b);(fine||b||P).scrollIntoView();return}b=fine||seen(b);if(!b)return;var w=rect(b).width,n=Math.min(12,z*(V.clientWidth-30)/w);if(!fine)n=Math.min(n,2.2);size(n);var q=rect(b),v=rect(V);V.scrollLeft+=q.left-v.left-12;V.scrollTop+=q.top-v.top-12}
function small(){return matchMedia('(max-width:700px)').matches}      // on a phone the whole page scrolls, not the frame. Not innerWidth: on an iPhone it shrinks while two fingers enlarge the page
function stand(b){all.forEach(function(x){x.classList.remove('here')});here=b?b.dataset.i:null;if(b)b.classList.add('here');lines()}
function ask(i){var v=DATA.views[i];[].slice.call(document.querySelectorAll('[data-v]')).forEach(function(b){b.classList.toggle('on',b.dataset.v==i)});
[].slice.call(P.querySelectorAll('.ans')).forEach(function(a){a.remove()});
all.slice().reverse().forEach(function(b){var show=v.only&&b.dataset.i in v.says||(v.shows?v.shows.indexOf(b.dataset.k)>=0:!v.only),kid=b.querySelector('.c:not(.off)');b.classList.toggle('off',!show&&!kid);b.classList.toggle('thin',!show&&!!kid)});
P.classList.toggle('brief',v.brief);
Object.keys(v.says).forEach(function(n){var a=document.createElement('div'),s=v.says[n];a.className='ans'+(s[0]?'':' no');a.textContent=s[1];B[n].insertBefore(a,B[n].children[1])});
v.lines.forEach(function(l){on[l]=true});mark();lines()}
function mark(){[].slice.call(document.querySelectorAll('[data-l]')).forEach(function(b){b.classList.toggle('on',!!on[b.dataset.l])})}
document.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;var d=b.dataset;
if(d.v){ask(+d.v);if(small())V.scrollIntoView()}else if(d.l){on[d.l]=!on[d.l];mark();lines()}else if(d.z=='0')size(V.clientWidth/1700);else if(d.z=='-1')size(1);else if(d.z)size(z*+d.z)});
var x=0,y=0,moved=false,drag=null;V.addEventListener('pointerdown',function(e){x=e.clientX;y=e.clientY;moved=false;if(e.pointerType=='mouse')drag=[x,y,V.scrollLeft,V.scrollTop]});
addEventListener('pointermove',function(e){if(drag){if(Math.abs(e.clientX-x)+Math.abs(e.clientY-y)>8)moved=true;V.scrollLeft=drag[2]-e.clientX+drag[0];V.scrollTop=drag[3]-e.clientY+drag[1]}});['pointerup','pointercancel'].forEach(function(n){addEventListener(n,function(){drag=null})});
V.addEventListener('click',function(e){if(e.target.closest('.go')||moved){moved=false;return}var g=e.target.closest('[data-go]');if(g){var t=B[g.dataset.go];stand(t);go(t);return}
var f=e.target.closest('.fine');if(f){if(small()&&f.classList.contains('open')&&f.querySelector('h4')&&!e.target.closest('h4'))return;    // on a phone only its heading closes it: a finger in the text is reading
go(null,e.target.closest('.fine>*')||f);return}var b=e.target.closest('.c');if(b){stand(b);go(b)}});
size(matchMedia('(max-width:899px)').matches?1:V.clientWidth/1700);if(DATA.views.length)ask(0);addEventListener('load',lines);
if(window.ResizeObserver){var t;new ResizeObserver(function(){clearTimeout(t);t=setTimeout(lines,120)}).observe(P)}else addEventListener('resize',lines)
})();

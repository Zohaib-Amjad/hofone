/**
 * Inline script that measures the intro before first paint (it runs while the
 * HTML is parsed, like the original static site's script did), so the photo,
 * card frame and hero copy are laid out at their final size from the very first
 * frame. HomeEffects runs the same measurement again on resize and once the
 * web fonts have loaded. Keep the math here in sync with `measure` there.
 */
export const INTRO_MEASURE_SCRIPT = `(function(){try{
var st=document.querySelector('#top .istage'),sl=document.getElementById('slot');if(!st||!sl)return;
var IMG=1333/2000;
function cover(w,h,px,py){var iw=w,ih=w/IMG;if(ih<h){ih=h;iw=h*IMG}return{x:(w-iw)*px,y:(h-ih)*py,w:iw,h:ih}}
var a=st.getBoundingClientRect(),r=sl.getBoundingClientRect(),W=a.width,H=a.height,S=st.style;
var sx=r.left-a.left,sy=r.top-a.top,sw=r.width,sh=r.height;
[['--sx',sx],['--sy',sy],['--sw',sw],['--sh',sh],['--ct',sy],['--cl',sx],['--cr',W-sx-sw],['--cb',H-sy-sh]].forEach(function(p){S.setProperty(p[0],p[1]+'px')});
var A=cover(W,H,.5,.3),c=cover(sw,sh,.5,.4);
S.setProperty('--ax',A.x+'px');S.setProperty('--ay',A.y+'px');S.setProperty('--aw',A.w+'px');S.setProperty('--ah',A.h+'px');
S.setProperty('--ts',c.w/A.w);S.setProperty('--tx',(sx+c.x-A.x)+'px');S.setProperty('--ty',(sy+c.y-A.y)+'px');
st.setAttribute('data-measured','1');
}catch(e){}})();`;

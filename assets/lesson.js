const el=id=>document.getElementById(id);
const rad=d=>d*Math.PI/180;
const pct=v=>String(Math.round(v*1000)/10)+'%';
function spin(){
 const t=+el('theta').value,p=+el('phi').value;
 const c=Math.cos(rad(t)/2),s=Math.sin(rad(t)/2);
 el('thetaOut').textContent=t+'°';el('phiOut').textContent=p+'°';
 const x=Math.sin(rad(t))*Math.cos(rad(p)),y=Math.sin(rad(t))*Math.sin(rad(p)),z=Math.cos(rad(t));
 el('vec').setAttribute('x2',165+98*(-.7071*x+.7071*y));el('vec').setAttribute('y2',139+98*(.2887*x+.2887*y-.9129*z));
 el('up').textContent=pct(c*c);el('down').textContent=pct(s*s);
 el('upbar').value=c*c;el('downbar').value=s*s;
 el('spinstate').textContent='|χ⟩ = '+c.toFixed(3)+'|↑⟩ + '+s.toFixed(3)+' exp(i·'+p+'°)|↓⟩';
}
function coupled(l){
 document.querySelectorAll('[data-l]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.l===l)));
 const total=2*(2*l+1), up=2*l+2,down=2*l;
 el('groups').innerHTML='<div><strong>非耦合表象</strong><p>'+ (2*l+1)+' 个轨道态 × 2 个自旋态 = '+total+' 个态</p></div><div><strong>耦合表象</strong><p>j = '+(2*l+1)+'/2：'+up+' 个态</p>'+(l?'<p>j = '+(2*l-1)+'/2：'+down+' 个态</p>':'')+'</div>';
}
if(el('theta')) {
['theta','phi'].forEach(id=>el(id).addEventListener('input',spin));spin();coupled(1);
document.querySelectorAll('[data-l]').forEach(b=>b.addEventListener('click',()=>coupled(+b.dataset.l)));
}
const check=el('quiz-check');
if(check) check.addEventListener('click',()=>{
 const a=document.querySelector('input[name="spin-answer"]:checked');
 el('quiz-result').textContent=!a?'请先选一个选项。':a.value==='B'?'正确。两组简并度分别是 4 和 6。':'再试试。D 态的 l = 2，分别算两个 j 以及各自的 2j + 1。';
});

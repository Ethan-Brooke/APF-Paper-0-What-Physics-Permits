import {capacityExample, shrinkingExample, capacitySvg, shrinkingSvg, capacityMobileSvg, shrinkingMobileSvg, fmt} from './lesson.mjs?v=2f3cf52d8771';
const $=id=>document.getElementById(id);
const controls=[...document.querySelectorAll('[data-interactive]')];
const mobile=window.matchMedia('(max-width:760px)');
controls.forEach(el=>el.hidden=false);
const svgFor=(id,svg)=>{ const image=$(id).querySelector('img'); const url='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg); const source=$(id).querySelector('source'); if(source)source.srcset=url; image.src=url; };
function updateCapacity(){
  const m=capacityExample(+$('capacity').value,+$('floor').value);
  $('capacity-value').value=fmt(m.capacity); $('floor-value').value=fmt(m.floor);
  svgFor('uniform-figure',mobile.matches?capacityMobileSvg(m):capacitySvg(m));
  $('uniform-figure').querySelector('img').alt=`Capacity ${m.capacity}; uniform increment ${m.floor}. ${m.bound} equal increments fit the supplied numerical budget; the next exceeds it.`;
  $('capacity-result').textContent=`The numerical upper bound is ${m.bound} ${m.bound===1?'addition':'additions'}. In this equal-increment example, ${m.bound} ${m.bound===1?'step costs':'steps cost'} ${fmt(m.bound*m.floor)} units; the next costs ${fmt((m.bound+1)*m.floor)}, above the capacity of ${m.capacity}.`;
}
function updateShrinking(){
  const m=shrinkingExample(+$('terms').value);
  $('terms-value').value=m.n;
  svgFor('shrinking-figure',mobile.matches?shrinkingMobileSvg(m):shrinkingSvg(m));
  $('shrinking-figure').querySelector('img').alt=`${m.n} positive terms; partial sum ${m.sum}; remainder to 1 is ${m.remainder}. The infinite sequence has no uniform positive floor.`;
  $('shrinking-result').textContent=`After ${m.n} ${m.n===1?'term':'terms'}: sum = ${m.sum.toFixed(8)}; remainder = ${m.remainder.toFixed(8)}. These decimals are rounded. The exact remainder is 2 to the power −${m.n}, which is positive.`;
}
['capacity','floor'].forEach(id=>$(id).addEventListener('input',updateCapacity));
$('terms').addEventListener('input',updateShrinking);
$('reset-capacity').addEventListener('click',()=>{$('capacity').value=10;$('floor').value=1.5;updateCapacity();});
$('reset-shrinking').addEventListener('click',()=>{$('terms').value=5;updateShrinking();});
updateCapacity();updateShrinking();
mobile.addEventListener('change',()=>{updateCapacity();updateShrinking();});

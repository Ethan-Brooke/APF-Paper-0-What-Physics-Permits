import {figureSvg,resultText,defaults} from './visuals.mjs?v=96deda6331ba';
const media=window.matchMedia('(max-width:760px)');
for(const control of document.querySelectorAll('[data-figure-control]')){
 const id=control.dataset.figureControl, input=control.querySelector('input,select'),target=document.getElementById('visual-'+id),status=document.getElementById('result-'+id);
 if(!input||!target||!status)continue;
 const render=()=>{target.innerHTML=figureSvg(id,input.value,media.matches);status.textContent=resultText(id,input.value);let output=control.querySelector('output');if(output)output.textContent=Number(input.value).toFixed(id==='relations'?1:0);};
 input.addEventListener('input',render);input.addEventListener('change',render);media.addEventListener('change',render);control.hidden=false;
}

/* Supplied arithmetic examples, not a model of physical admission or novelty. */
export function capacityExample(capacity, floor) {
  if (!Number.isFinite(capacity) || !Number.isFinite(floor) || capacity <= 0 || floor <= 0) throw new RangeError('Capacity and floor must be positive finite numbers.');
  const bound = Math.floor(capacity / floor);
  return { capacity, floor, bound, steps: Array.from({length: bound + 2}, (_, n) => ({n, cost: n * floor, fitsNumericalBudget: n * floor <= capacity})) };
}
export function shrinkingExample(n) {
  if (!Number.isInteger(n) || n < 1 || n > 30) throw new RangeError('Choose 1 to 30 terms.');
  return { n, sum: 1 - 2 ** -n, remainder: 2 ** -n, terms: Array.from({length: n}, (_, i) => ({n: i + 1, cost: 2 ** -(i + 1)})) };
}
export const fmt = x => Number(x.toFixed(6)).toString();
const frame = (title, desc, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 450" role="img" aria-labelledby="title desc"><title id="title">${title}</title><desc id="desc">${desc}</desc><rect width="960" height="450" rx="16" fill="#f6efdd"/><style>text{font-family:'Segoe UI',Arial,sans-serif;fill:#012a35}.label{font-size:17px}.small{font-size:15px;fill:#44535a}.tag{font-size:13px;letter-spacing:1.8px;font-weight:600}.value{font-size:30px;font-weight:600}.rule{stroke:#d3c9b5;stroke-width:1}</style>${body}</svg>`;
export function capacitySvg(m) {
  const left=76, right=902, top=112, bottom=352;
  const max=m.bound+1, ymax=Math.max(m.capacity,m.floor*max)*1.14;
  const x=n=>left+n/max*(right-left), y=c=>bottom-c/ymax*(bottom-top);
  const w=(right-left)/max;
  let bars='';
  for (let n=1;n<=max;n++) {
    const cost=n*m.floor, fits=cost<=m.capacity;
    bars+=`<rect x="${x(n-1)+2}" y="${y(cost)}" width="${Math.max(1,w-4)}" height="${bottom-y(cost)}" rx="2" fill="${fits?'#087f82':'#b23e0b'}" opacity="${fits?'.88':'.85'}"/>`;
    if (n===1 || n===m.bound || n===max || (max>10 && n%5===0 && Math.abs(n-m.bound)>1)) bars+=`<text x="${x(n-1)+w/2}" y="378" text-anchor="middle" class="small">${n}</text>`;
  }
  return frame('A uniform floor gives a conditional chain bound',`Supplied capacity ${m.capacity} and floor ${m.floor}. Equal increments fit the numerical budget through ${m.bound} additions; addition ${m.bound+1} costs ${fmt((m.bound+1)*m.floor)}, above capacity. Physical admission and support novelty are assumed, not tested.`, `
    <text x="36" y="40" class="tag">UNIFORM INCREMENTS · SUPPLIED EXAMPLE</text>
    <text x="36" y="83" class="value">Every step adds ${fmt(m.floor)} units</text>
    <text x="923" y="42" text-anchor="end" class="small">Initial cost = 0</text>
    <text x="923" y="80" text-anchor="end" class="value">Bound: ${m.bound} ${m.bound===1?'addition':'additions'}</text>
    <line x1="${left}" x2="${right}" y1="${bottom}" y2="${bottom}" class="rule"/>
    <text x="58" y="357" text-anchor="end" class="small">0</text>
    ${bars}
    <line x1="${left-8}" x2="${right+8}" y1="${y(m.capacity)}" y2="${y(m.capacity)}" stroke="#012a35" stroke-width="2" stroke-dasharray="6 5"/>
    <rect x="${left+8}" y="${y(m.capacity)-31}" width="174" height="26" rx="5" fill="#f6efdd"/>
    <text x="${left+17}" y="${y(m.capacity)-12}" class="label">Capacity C = ${m.capacity}</text>
    <text transform="translate(26 250) rotate(-90)" text-anchor="middle" class="small">Cumulative example cost</text>
    <text x="${(left+right)/2}" y="414" text-anchor="middle" class="label">Number of support-novel additions (assumed)</text>
    <rect x="36" y="430" width="9" height="9" fill="#b23e0b"/><text x="53" y="439" class="small">Orange: the next equal increment exceeds the numerical budget.</text>`);
}
export function shrinkingSvg(m) {
  const x0=76, full=826, y0=143, h=51, displayed=Math.min(m.n,10);
  let parts='',offset=0;
  const colors=['#005f73','#087f82','#239294','#4ca6a3','#6ab9b2','#8bc9bd'];
  for (let i=1;i<=m.n;i++) {
    const width=full*2**-i;
    parts+=`<rect x="${x0+offset}" y="${y0}" width="${width}" height="${h}" fill="${colors[Math.min(i-1,5)]}" stroke="#f6efdd" stroke-width="${width>2?2:0}"/>`;
    if(i<=3) parts+=`<text x="${x0+offset+width/2}" y="175" text-anchor="middle" style="fill:#fff;font-size:19px">1/${2**i}</text>`;
    offset+=width;
  }
  const remaining=full*m.remainder;
  parts+=`<rect x="${x0+offset}" y="${y0}" width="${remaining}" height="${h}" fill="#b23e0b" opacity=".18"/>`;
  let bars='';
  for(let i=1;i<=displayed;i++) {
    const x=x0+(i-1)*78, bh=95*2**(1-i);
    bars+=`<rect x="${x}" y="${358-bh}" width="45" height="${Math.max(bh,0.35)}" fill="#087f82"/><text x="${x+22.5}" y="382" text-anchor="middle" class="small">${i}</text>`;
  }
  return frame('Positive increments can sum to a finite total without a uniform positive floor',`${m.n} terms of the stipulated additive sequence 2 to the power minus n have sum ${m.sum}. The remainder to 1 is ${m.remainder}. Every term is positive, and the infimum of the full sequence is zero.`, `
    <text x="36" y="40" class="tag">SHRINKING INCREMENTS · ADDITIVE NUMERICAL EXAMPLE</text>
    <text x="36" y="83" class="value">More additions. Ever smaller increments.</text>
    <text x="76" y="124" class="small">Partial sum after ${m.n} ${m.n===1?'term':'terms'}</text>
    <text x="902" y="124" text-anchor="end" class="label">Ceiling: 1</text>
    ${parts}<line x1="902" x2="902" y1="137" y2="204" stroke="#012a35" stroke-width="2"/>
    <text x="76" y="224" class="label">Sum = 1 − 2⁻ⁿ</text>
    <text x="902" y="224" text-anchor="end" class="label">Remainder = 2⁻ⁿ &gt; 0</text>
    <text x="76" y="253" class="small">Individual increments ${m.n>10?'(first 10 shown)':''}</text>
    <line x1="76" x2="902" y1="358" y2="358" class="rule"/>${bars}
    <text x="902" y="284" text-anchor="end" class="label">εₙ = 2⁻ⁿ</text>
    <text x="902" y="310" text-anchor="end" class="small">No term is zero.</text>
    <text x="76" y="423" class="small">The infinite series sums to 1. There is no uniform positive lower bound on its terms.</text>`);
}

const mobileFrame=(title,desc,body)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 450 480" role="img" aria-labelledby="title desc"><title id="title">${title}</title><desc id="desc">${desc}</desc><rect width="450" height="480" rx="16" fill="#f6efdd"/><style>text{font-family:'Segoe UI',Arial,sans-serif;fill:#012a35}.small{font-size:15px;fill:#44535a}.label{font-size:17px}.tag{font-size:11px;letter-spacing:1.2px;font-weight:600}.value{font-size:25px;font-weight:600}</style>${body}</svg>`;
export function capacityMobileSvg(m){
  const left=47,right=422,bottom=363,top=150,max=m.bound+1,ymax=Math.max(m.capacity,max*m.floor)*1.2;
  const y=c=>bottom-c/ymax*(bottom-top),w=(right-left)/max;
  let bars='';
  for(let n=1;n<=max;n++){
    const x=left+(n-1)*w,cost=n*m.floor;
    bars+=`<rect x="${x+1}" y="${y(cost)}" width="${Math.max(1,w-2)}" height="${bottom-y(cost)}" rx="1" fill="${cost<=m.capacity?'#087f82':'#b23e0b'}"/>`;
    if(n===1||(n===m.bound&&max<=20)||n===max)bars+=`<text x="${x+w/2}" y="385" text-anchor="middle" class="small">${n}</text>`;
  }
  return mobileFrame('A uniform floor gives a conditional chain bound',`Capacity ${m.capacity}, floor ${m.floor}. ${m.bound} equal increments fit; the next exceeds capacity. Admission and support novelty assumed.`,`<text x="24" y="33" class="tag">UNIFORM INCREMENTS · EXAMPLE</text><text x="24" y="74" class="value">Every step adds ${fmt(m.floor)} units</text><text x="24" y="109" class="label">Bound: ${m.bound} ${m.bound===1?'addition':'additions'}</text><text x="24" y="134" class="small">Initial cost = 0</text>${bars}<line x1="43" x2="426" y1="${y(m.capacity)}" y2="${y(m.capacity)}" stroke="#012a35" stroke-width="2" stroke-dasharray="5 4"/><text x="54" y="${y(m.capacity)-12}" class="label">Capacity C = ${m.capacity}</text><text x="31" y="369" text-anchor="end" class="small">0</text><text transform="translate(19 270) rotate(-90)" text-anchor="middle" class="small">Cumulative cost</text><text x="225" y="417" text-anchor="middle" class="label">Support-novel additions (assumed)</text><rect x="24" y="443" width="9" height="9" fill="#b23e0b"/><text x="42" y="453" class="small">Orange: next step exceeds the budget.</text>`);
}
export function shrinkingMobileSvg(m){
  const left=28,full=394,displayed=Math.min(m.n,8);let pieces='',offset=0;
  for(let i=1;i<=m.n;i++){
    const width=full*2**-i;pieces+=`<rect x="${left+offset}" y="158" width="${width}" height="52" fill="${i===1?'#005f73':i===2?'#087f82':'#4ca6a3'}" stroke="#f6efdd" stroke-width="${width>2?2:0}"/>`;
    if(i<=3)pieces+=`<text x="${left+offset+width/2}" y="191" text-anchor="middle" style="fill:white;font-size:17px">1/${2**i}</text>`;offset+=width;
  }
  pieces+=`<rect x="${left+offset}" y="158" width="${full*m.remainder}" height="52" fill="#b23e0b" opacity=".18"/>`;
  let bars='';for(let i=1;i<=displayed;i++){const x=left+(i-1)*49,h=80*2**(1-i);bars+=`<rect x="${x}" y="${379-h}" width="30" height="${h}" fill="#087f82"/><text x="${x+15}" y="402" text-anchor="middle" class="small">${i}</text>`;}
  return mobileFrame('Positive costs without a uniform positive floor',`${m.n} stipulated additive terms sum to ${m.sum}; remainder ${m.remainder}. Every term is positive; the infinite sequence has infimum zero.`,`<text x="24" y="33" class="tag">SHRINKING INCREMENTS · EXAMPLE</text><text x="24" y="73" class="value">More additions.</text><text x="24" y="105" class="value">Ever smaller increments.</text><text x="28" y="144" class="small">After ${m.n} ${m.n===1?'term':'terms'}</text><text x="422" y="144" text-anchor="end" class="small">Ceiling: 1</text>${pieces}<line x1="422" x2="422" y1="153" y2="216" stroke="#012a35" stroke-width="2"/><text x="28" y="240" class="label">Sum = 1 − 2⁻ⁿ</text><text x="28" y="267" class="small">Remainder = 2⁻ⁿ &gt; 0</text><text x="422" y="298" text-anchor="end" class="label">εₙ = 2⁻ⁿ</text><text x="422" y="324" text-anchor="end" class="small">${m.n>8?'First 8 terms shown':'Every term is positive'}</text><line x1="28" x2="422" y1="379" y2="379" stroke="#d3c9b5"/>${bars}<text x="24" y="438" class="small">Infinite sum: 1. Infimum: 0.</text><text x="24" y="462" class="small">Stipulated additive numerical sequence.</text>`);
}

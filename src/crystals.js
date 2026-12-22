import { REDUCED } from "./config.js";

export function createCrystals(){
  const layer=document.createElement('div');
  layer.className='crystals';
  layer.setAttribute('aria-hidden','true');
  document.body.append(layer);
  const patterns=[
    '<path d="M0 0V-46M-14 -26L0 -14L14 -26M-10 -35L0 -26L10 -35M-6 -41L0 -35L6 -41M-12 -19L-5 -12M12 -19L5 -12"/>',
    '<path d="M0 0V-43M-10 -31L0 -21L10 -31M0 -46L-5 -39L0 -32L5 -39ZM0 -20L-6 -10L0 0L6 -10Z"/><circle cy="-46" r="2"/>',
    '<path d="M0 0V-44M0 -12Q-20 -29 -10 -29Q-5 -29 0 -12Q5 -29 10 -29Q20 -29 0 -12M-7 -38L0 -30L7 -38"/><circle cy="-44" r="3"/>'
  ];
  [9,24,79,92,16,84,34,67].forEach((x,i)=>{
    const flake=document.createElement('div');
    flake.style.cssText='left:'+x+'%;--delay:-'+[5,14,8,17,11,3,19,12][i]+'s;--period:'+(21+i%4*2)+'s;--width:'+ [32,22,29,34,24,25,18,19][i]+'px;--y:'+ [22,61,33,66,46,19,28,50][i]+'%';
    flake.innerHTML='<svg viewBox="-51 -51 102 102" fill="none" stroke="currentColor" stroke-width="3.3" stroke-linecap="round" stroke-linejoin="round">'+
      Array.from({length:6},(_,j)=>'<g transform="rotate('+j*60+')">'+patterns[i%3]+'</g>').join('')+'</svg>';
    layer.append(flake);
  });
  if(REDUCED)layer.classList.add('still');
  return layer;
}

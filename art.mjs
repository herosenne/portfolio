const paths = {
  terminal:'M4 5l7 7-7 7m9-1h7',
  arrow:'M4 12h16m-6-6 6 6-6 6',
  up:'M12 20V4m-6 6 6-6 6 6',
  out:'M5 19 19 5M6 5h13v13',
  menu:'M3 6h18M3 12h18M3 18h18',
  sun:'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 1v2m0 18v2M1 12h2m18 0h2M4 4l1.5 1.5m13 13L20 20M4 20l1.5-1.5m13-13L20 4',
  moon:'M21 13A9 9 0 0 1 11 3a9 9 0 1 0 10 10Z',
  pin:'M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
  server:'M3 3h18v7H3zM3 14h18v7H3zM7 6.5h.2M7 17.5h.2M16 6.5h2M16 17.5h2',
  network:'M9 2h6v6H9zM2 16h6v6H2zM16 16h6v6h-6zM12 8v4M5 16v-4h14v4',
  code:'M7 7l-5 5 5 5m10-10 5 5-5 5M14 4l-4 16',
  chip:'M5 5h14v14H5zM9 9h6v6H9zM9 2v3m6-3v3M9 19v3m6-3v3M2 9h3m-3 6h3m14-6h3m-3 6h3',
  chart:'M3 3v18h18M7 16v-4m6 4V8m6 8V4',
  github:'M9 22v-4c-4 1-4-2-6-2m12 6v-4c0-1-.3-1.8-1-2.2 4-.5 7-2 7-6.8 0-1.6-.6-3-1.6-4 .2-.8.3-2-.2-3-1.6 0-3 .8-4 1.4a14 14 0 0 0-6.4 0C7.6 2.7 6 2 4.8 2c-.5 1-.4 2.2-.2 3A5.7 5.7 0 0 0 3 9c0 4.8 3 6.3 7 6.8-.7.4-1 1.2-1 2.2'
}
export function icon(name){
  return `<svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[name]}"/></svg>`
}

// Traces around the portrait and project illustrations.
export function traces(){
  return `<svg class="traces" aria-hidden="true" viewBox="0 0 780 460" fill="none" stroke="currentColor">${[0,1].map(side=>`<g transform="${side?'rotate(180 390 230)':''}">${[0,1,2,3,4,5,6,7,8].map((i)=>{
    const x=[138,75,31,116,8,90,20,119,76][i], y=45+i*46
    return `<path opacity=".5" d="M${x} ${y} H${190-Math.abs(4-i)*12} l55 ${(4-i)*16} H390"/><circle cx="${x}" cy="${y}" r="3" fill="currentColor"/>`
  }).join('')}</g>`).join('')}</svg>`
}
export function artwork(id){
  const rack = [0,1,2].map(i=>`<g transform="translate(0 ${i*32})"><path d="M144 56l64-30 70 30v28l-64 31-70-31Z" fill="#152829"/><path d="M144 56l70 31 64-31m-64 31v28M156 73l20 9m11 5 1 .5m8 3.5 1 .5M229 87v12m9-16v12m9-16v12m9-16v12"/></g>`).reverse().join('')
  const drawings={
    debian:rack,
    'data-analyse':'<rect x="134" y="46" width="152" height="103" rx="9" fill="#122426"/><path d="M134 66h152m-138-10h1m8 0h1m8 0h1m-15 58 26-18 25 9 28-24 13 7 23-11M154 132v-9m18 9v-17m18 17v-13m18 13v-16m18 16v-28m18 28v-22m18 22V95" />',
    'ai-assistent':`<g fill="#132326">${[0,90,180,270].map(a=>`<path transform="rotate(${a} 210 100)" d="M180 55V33m15 22V21m15 34V36m15 19V21m15 34V33"/>`).join('')}<rect x="163" y="53" width="94" height="94" rx="10"/><rect x="173" y="63" width="74" height="74" rx="6"/><path d="M186 115l12-30 12 30m-20-10h16m12-20h14m-7 0v30m-7 0h14"/></g>`,
    homelab:'<path fill="#142627" d="M145 91l65-55 65 55m-116-10v71h102V81M197 73h26v22h-26zM210 95v22m-26 10v-10h52v10m-63 0h22v14h-22zm52 0h22v14h-22z"/>'
  }
  return `<div class="art ${id}" aria-hidden="true">${traces()}<svg viewBox="0 0 420 200" stroke="currentColor" stroke-width="2.2" fill="none" stroke-linejoin="round" stroke-linecap="round">${drawings[id]}</svg></div>`
}

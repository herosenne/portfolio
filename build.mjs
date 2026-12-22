import {readFileSync as read, writeFileSync as write, mkdirSync, copyFileSync} from 'node:fs'
import sharp from 'sharp'
import {icon, traces, artwork} from './art.mjs'

const projects = JSON.parse(read('json/projecten.json')).projecten
const base='https://senne-van-ginckel.netlify.app/'
const github='https://github.com/herosenne'
const linkedin='https://linkedin.com/in/senne-van-ginckel-29a315447'
const name='Senne Van Ginckel'
const urls=[]
mkdirSync('en',{recursive:true})
for(const font of ['manrope','space-grotesk']){
  const path='node_modules/@fontsource-variable/'+font+'/'
  copyFileSync(path+'files/'+font+'-latin-wght-normal.woff2','css/'+font+'.woff2')
  copyFileSync(path+'LICENSE','css/'+font+'-LICENSE.txt')
}
await sharp('images/foto.jpg').resize(880).webp({quality:89}).toFile('images/senne.webp')
const projectLink=p=>'project-'+p.id+'.html'
const tags=items=>`<ul class="tags">${items.map(item=>`<li>${item}</li>`).join('')}</ul>`

for(const lang of [0,1]){
  const t=(nl,en)=>lang?en:nl
  const prefix=t('','en/'), root=t('','../')
  const role=t('Student systeem- en netwerkbeheer','Systems and network administration student')
  const intro=t('Ik bouw en beheer servers, experimenteer met mijn thuisnetwerk en automatiseer dagelijkse taken. Ik studeer aan AP Hogeschool in Antwerpen.','I build and manage servers, experiment with my home network and automate everyday tasks. I study at AP University of Applied Sciences in Antwerp.')
  const contact=t('Contacteer mij','Get in touch')
  const all=t('Alle projecten','All projects')
  const history=[
    [t('Nu · AP Hogeschool','Present · AP University'),t('Systeem- en netwerkbeheer','Systems and network administration'),t('Ik leer IT-infrastructuur ontwerpen, opbouwen en beveiligen. Ik werk met Linux, Windows Server en scripts en verdiep me in switches, routers en VLAN’s.','I study the design, deployment and security of IT infrastructure. I work with Linux, Windows Server and scripts and explore switches, routers and VLANs.')],
    ['PC-Yellow',t('Stage in IT-support','IT support internship'),t('Ik herstelde smartphones, laptops en desktops. Als eindopdracht koppelde ik een databank op een NAS aan een website die bezoekersaantallen analyseert.','I repaired phones, laptops and desktop computers. For my final project I connected a database on a NAS to a website that analyses visitor counts.')],
    [t('Secundair onderwijs','Secondary education'),t('Applicatie- en databeheer','Application and data management'),t('In twee jaar leerde ik websites bouwen met HTML, CSS, JavaScript en PHP. Ik programmeerde in C# en maakte kennis met hardware en netwerken.','Over two years I built websites with HTML, CSS, JavaScript and PHP. I programmed in C# and studied hardware and networking.')],
    [t('Werkervaring','Work experience'),t('Vrijwilligerswerk en studentenjob','Volunteering and student work'),t('Ik begon als vrijwilliger en bleef daarna als jobstudent. Op verschillende afdelingen leerde ik overleggen, bijspringen en prioriteiten stellen.','I started as a volunteer and stayed on as a student employee. Working across departments taught me to communicate, step in and set priorities.')]
  ]
  const timeline=history.map(([label,title,body])=>`<article><small>${label}</small><h3>${title}</h3><p>${body}</p></article>`).join('\n')
  const nav=[['index.html','Home'],['portfolio.html',t('Projecten','Projects')],['index.html#traject',t('Traject','Experience')],['contact.html','Contact']]
  const socials=`<a href="${github}" target="_blank" rel="noopener noreferrer">GitHub ${icon('out')}</a><a href="${linkedin}" target="_blank" rel="noopener noreferrer">LinkedIn ${icon('out')}</a>`
  function page(file,title,description,content,active,extra=''){
    const error=file==='404.html'
    const dir=error?'/':root
    const here=error?'/':''
    const path=file==='index.html'?'':file
    const url=base+prefix+path
    if(!error && active!==-1) urls.push(url)
    const head=`<!DOCTYPE html>
<html lang="${t('nl-BE','en')}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${title} | ${name}</title>
  <meta name="description" content="${description}">
  ${error||active===-1?'<meta name="robots" content="noindex">':`<link rel="canonical" href="${url}">
  <link rel="alternate" hreflang="nl-BE" href="${base+path}">
  <link rel="alternate" hreflang="en" href="${base+'en/'+path}">`}
  <meta property="og:type" content="website">
  <meta property="og:locale" content="${t('nl_BE','en_GB')}">
  <meta property="og:site_name" content="${name}">
  <meta property="og:title" content="${title} | ${name}">
  <meta property="og:description" content="${description}">
  <meta property="og:url" content="${url}">
  <meta property="og:image" content="${base}images/share${t('','-en')}.jpg">
  <meta property="og:image:alt" content="${name} · ${role}">
  <link rel="icon" type="image/svg+xml" href="${dir}images/logo-svg.svg">
  <noscript><style>@media(max-width:820px){.bar{flex-wrap:wrap}#nav{display:flex;position:static;order:3;flex-wrap:wrap;width:100%;gap:16px;padding:0;background:none;box-shadow:none}#menu,#theme{display:none}}</style></noscript>
  <script>
    try {
      const saved = JSON.parse(localStorage.getItem('themePreference') || 'null')
      localStorage.removeItem('theme')
      const valid = saved && ['light', 'dark'].includes(saved.theme) && saved.expires > Date.now()
      if (!valid) localStorage.removeItem('themePreference')
      document.documentElement.dataset.theme = valid ? saved.theme : sessionStorage.getItem('theme') || 'dark'
    } catch {}
  </script>
  <link rel="stylesheet" href="${dir}css/tailwind.css">
  <link rel="stylesheet" href="${dir}css/style.css">
  <script defer src="${dir}js/script.js"></script>
${extra}
</head>`
    write(prefix+file,head+`
<body id="top">
<a class="skip" href="#inhoud">${t('Ga naar de inhoud','Skip to content')}</a>
<header><div class="wrap bar">
  <a class="brand" href="${here}index.html"><span>${icon('terminal')}</span>${name}</a>
  <nav id="nav" aria-label="${t('Hoofdnavigatie','Main navigation')}">
    ${nav.map(([href,label],i)=>`<a href="${here+href}" ${active===i?'aria-current="'+(file===href?'page':'location')+'"':''}>${label}</a>`).join('\n    ')}
  </nav>
  <div class="tools">
    <a href="${error?'/en/':t('en/','../')+file}" hreflang="${t('en','nl')}" aria-label="${t('English','Nederlands')}">${t('EN','NL')}</a>
    <button id="theme" aria-label="${t('Licht thema','Light theme')}" aria-pressed="false">${icon('sun')}${icon('moon')}</button>
    <a class="gh" href="${github}" aria-label="GitHub" target="_blank" rel="noopener noreferrer">${icon('github')}</a>
    <button id="menu" aria-label="Menu" aria-expanded="false" aria-controls="nav">${icon('menu')}</button>
  </div>
</div></header>
<main id="inhoud">${content}</main>
<footer><div class="wrap row"><span>© <span data-jaar>2026</span> ${name}</span><a href="${here}privacy.html"${file==='privacy.html'?' aria-current="page"':''}>${t('Privacy','Privacy')}</a>${socials}<a href="#top" aria-label="${t('Naar boven','Back to top')}">${icon('up')}</a></div></footer>
</body></html>\n`)
  }
  const cards=projects.map((p,i)=>`<article class="card" data-id="${p.id}">
    <a href="${projectLink(p)}">${artwork(p.id)}
    <div class="cardbody"><h3>${p.title[lang]} ${icon('out')}</h3>
    <p>${p.summary[lang]}</p>${tags(p.tags)}</div></a></article>`)
  const cta=`<section class="wrap cta"><h2>${t('Kan ik je met iets helpen?', 'Can I help you with anything?')}</h2><a class="btn" href="contact.html">${contact} ${icon('arrow')}</a></section>`
  const person={'@context':'https://schema.org','@type':'Person',name,url:base,jobTitle:role,affiliation:{'@type':'CollegeOrUniversity',name:'AP Hogeschool'},sameAs:[github,linkedin]}
  page('index.html',role,intro,`
  <section class="hero"><div class="wrap intro">
    <div class="copy">
      <h1>Senne<br>Van Ginckel<span>.</span></h1>
      <h2>${role}</h2><p>${intro}</p>
      <div class="actions"><a class="btn" href="portfolio.html">${t('Bekijk projecten','View projects')} ${icon('arrow')}</a></div>
    </div>
    <div class="visual">${traces()}<div class="portrait">
      <img src="${root}images/senne.webp" alt="${name}" width="880" height="880" fetchpriority="high">
      <span class="location">${icon('pin')} Sint-Lenaarts, BE</span>
    </div></div>
  </div></section>
  <section class="skills" aria-label="${t('Vaardigheden','Skills')}"><ul class="wrap">
    ${[['terminal','Linux'],['server','Windows Server'],['network',t('Netwerken','Networking')],['code','Python'],['chip','Hardware']].map(([ic,label])=>`<li>${icon(ic)}${label}</li>`).join('')}
  </ul></section>
  <section class="wrap blockspace">
    <div class="row heading"><h2>${t('Uitgelichte projecten','Featured projects')}</h2><a href="portfolio.html">${all} ${icon('arrow')}</a></div>
    <div class="cards">${cards.slice(0,3).join('\n')}</div>
  </section>
  <section id="traject" class="wrap split blockspace"><div><div class="eyebrow">${t('Opleiding en ervaring','Education and experience')}</div><h2>${t('Mijn traject','My background')}</h2></div><div class="timeline">${timeline}</div></section>
  ${cta}`,0,`<script type="application/ld+json">${JSON.stringify(person)}</script>`)

  const filters=[[all,''],[t('Servers en netwerken','Servers and networking'),'debian homelab'],['Web','data-analyse'],['AI','ai-assistent']]
  const desc=t('Van een eigen server tot een dashboard voor mijn stageplaats. Ontdek hoe ik elk project heb aangepakt.','From a home server to a dashboard for my internship. Explore how I approached each project.')
  page('portfolio.html',all,desc,`<section class="wrap blockspace">
    <h1>${t('Mijn projecten','My projects')}<span>.</span></h1><p>${desc}</p>
    <div class="filters" hidden>${filters.map(([label,ids])=>`<button aria-pressed="${!ids}" data-ids="${ids}">${label}</button>`).join('')}</div>
    <div class="cards" aria-live="polite">${cards.join('\n').replaceAll('h3>','h2>')}</div>
  </section>${cta}`,1,`<script defer src="${root}js/portfolio.js"></script>`)
  const guide=`<details open><summary>${t('Installatie in drie stappen','Installation in three steps')}</summary>
    <ol><li>${t('Download de','Download the')} <a href="https://www.debian.org/distrib/">Debian netinst ISO</a>. ${t('Schrijf het bestand met','Write the image using')} <a href="https://etcher.balena.io/">balenaEtcher</a> ${t('naar een lege USB-stick. Start de pc vanaf de stick en installeer Debian zonder desktop. Maak eerst een back-up van de doelschijf.','to an empty USB drive. Back up the target disk, boot from USB and install Debian without a desktop environment.')}</li>
    <li>${t('Werk de pakketlijst bij en installeer curl. Volg daarna de installatie-instructies van','Update the package list and install curl. Then follow the installation instructions from')} <a href="https://casaos.io/">CasaOS</a>.<pre>sudo apt update &amp;&amp; sudo apt install -y curl</pre></li>
    <li>${t('Open het opgegeven lokale adres, maak een account aan en installeer Crafty via de appwinkel. Open Crafty, wijzig het initiële wachtwoord en maak een Minecraftserver aan.','Open the local address shown, create an account and install Crafty from the app store. Open Crafty, change the initial password and create a Minecraft server.')}</li></ol></details>`
  for(const [i,p] of projects.entries()){
    const next=projects[(i+1)%projects.length]
    page(projectLink(p),p.title[lang],p.summary[lang],`<article class="wrap blockspace">
      <a class="back" href="portfolio.html">← ${all}</a>
      <div class="split project"><div><h1>${p.title[lang]}<span>.</span></h1><p>${p.summary[lang]}</p>${tags(p.tags)}</div>${artwork(p.id)}</div>
      <div class="flow">${p.flow.map(label=>`<span>${label.split('|')[lang]||label}</span>`).join(icon('arrow'))}</div>
      <div class="prose">${p.sections.map(a=>`<h2>${a[lang]}</h2><p>${a[lang+2]}</p>`).join('\n')}
${i===0?guide:''}
      <a class="btn secondary" href="${projectLink(next)}">${t('Volgend project','Next project')} · ${next.title[lang]} ${icon('arrow')}</a></div>
    </article>${cta}`,1)
  }
  const fields=[['voornaam',t('Voornaam','First name'),'given-name'],['achternaam',t('Achternaam','Last name'),'family-name'],['email',t('E-mailadres','Email address'),'email'],['onderwerp',t('Onderwerp','Subject')],['text',t('Bericht','Message')]]
  const lead=t('Kan ik je met iets helpen? Stuur me een bericht.','Can I help you with anything? Send me a message.')
  page('contact.html',contact,lead,`<section class="wrap blockspace">
    <h1>${contact}<span>.</span></h1><p>${lead}</p>
    <div class="split contact"><form method="post" name="contact" action="/${prefix}bedankt.html" data-netlify="true" netlify-honeypot="bot-field">
    <input type="hidden" name="form-name" value="contact"><input type="hidden" name="bot-field">
    ${fields.map(([id,label,auto],i)=>`<label class="${i>1?'full':''}">${label}${i===4?'<textarea name="text" required rows="5"></textarea>':`<input type="${id==='email'?'email':'text'}" name="${id}" ${auto?'autocomplete="'+auto+'"':''} required>`}</label>`).join('\n')}
    <button class="btn full">${t('Verstuur bericht','Send message')} ${icon('arrow')}</button>
    <p class="full form-privacy">${t('Je gegevens worden uitsluitend gebruikt om je bericht te behandelen en te beantwoorden.','Your details are used only to handle and reply to your message.')} <a href="privacy.html">${t('Lees de privacyverklaring','Read the privacy notice')}</a>.</p></form>
    <aside><h2>${icon('pin')} Sint-Lenaarts, ${t('België','Belgium')}</h2><div id="kaart" aria-label="Sint-Lenaarts"><a href="https://www.openstreetmap.org/#map=13/51.3478/4.6822">OpenStreetMap</a></div><div class="actions">${socials}</div></aside></div>
  </section>`,3,`<link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" integrity="sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY=" crossorigin="">
  <script defer src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js" integrity="sha256-20nQCchB9co0qIjJZRGuk2/Z9VM+kNiyxNV1lvTlZBo=" crossorigin=""></script>
  <script defer src="${root}js/contact-kaart.js"></script>`)
  page('privacy.html',t('Privacyverklaring','Privacy notice'),t('Lees hoe ik op dit studentenportfolio omga met persoonsgegevens en browseropslag.','Learn how I handle personal data and browser storage on this student portfolio.'),`<article class="wrap blockspace privacy">
    <h1>${t('Privacyverklaring','Privacy notice')}<span>.</span></h1>
    <p class="privacy-date">${t('Laatst bijgewerkt op 22 december 2026','Last updated on 22 December 2026')}</p>
    <div class="prose">
      <h2>${t('Wie is verantwoordelijk?','Who is responsible?')}</h2>
      <p>${t('Ik ben Senne Van Ginckel, de beheerder van dit persoonlijke studentenportfolio en de verwerkingsverantwoordelijke voor de persoonsgegevens die ik via de website ontvang. Voor vragen over privacy kun je mij bereiken via het','I am Senne Van Ginckel, the owner of this personal student portfolio and the controller of the personal data I receive through this website. For privacy enquiries, you can reach me through the')} <a href="contact.html">${t('contactformulier','contact form')}</a>.</p>

      <h2>${t('Contactformulier','Contact form')}</h2>
      <p>${t('Wanneer je mij een bericht stuurt, verwerk ik je voornaam, achternaam, e-mailadres, onderwerp en bericht om te weten wie mij contacteert en je vraag te kunnen behandelen en beantwoorden. Deze velden zijn verplichte onderdelen van het formulier. Zonder deze gegevens kun je via dit formulier geen bericht versturen. Deel bij voorkeur geen gevoelige persoonlijke informatie die voor je vraag niet nodig is.','When you send me a message, I process your first name, last name, email address, subject and message so I can identify who is contacting me, handle your enquiry and reply. These fields are required by the form. Without them you cannot send a message through this form. Please avoid including sensitive personal information that is unnecessary for your enquiry.')}</p>
      <p>${t('De rechtsgrond voor deze verwerking is mijn gerechtvaardigd belang om vragen over mijn portfolio te kunnen beantwoorden (artikel 6, lid 1, onder f van de AVG). Ik gebruik de inhoud van je bericht uitsluitend voor het behandelen en beantwoorden van je vraag. Ik gebruik de gegevens ook niet voor reclame, nieuwsbrieven of profilering.','The legal basis is my legitimate interest in responding to enquiries about my portfolio (Article 6(1)(f) GDPR). I use your message only to handle and reply to your enquiry. I do not use the data for advertising, newsletters or profiling.')}</p>

      <h2>${t('Bewaring en beveiliging','Retention and security')}</h2>
      <p>${t('Netlify Forms ontvangt en bewaart de inzendingen en stuurt deze door naar mijn Outlook-mailbox. Ik streef ernaar de kopie in Netlify binnen 24 uur na inzending te verwijderen, nadat ik de ontvangst in Outlook heb gecontroleerd. De correspondentie in Outlook bewaar ik totdat je vraag is afgehandeld. Daarna verwijder ik ook de bijbehorende verzonden berichten en de verwijderde items wanneer deze niet meer nodig zijn.','Netlify Forms receives and stores submissions and forwards them to my Outlook mailbox. I aim to delete the Netlify copy within 24 hours of submission, once I have confirmed receipt in Outlook. I keep correspondence in Outlook until your enquiry has been handled. I then also remove the related sent messages and deleted items when they are no longer needed.')}</p>
      <p>${t('Gebruik van mijn mailbox en Netlify-account is beperkt tot mij. Mijn Netlify-account is beveiligd met tweestapsverificatie. Ik verkoop je gegevens niet. De hieronder genoemde dienstverleners verwerken gegevens voor de werking van de website en de communicatie.','Access to my mailbox and Netlify account is restricted to me. My Netlify account is protected by two-factor authentication. I do not sell your data. The service providers listed below process data for website operation and communication.')}</p>

      <h2>${t('Hosting en externe diensten','Hosting and external services')}</h2>
      <p>${t('Netlify host deze website. Bij een websitebezoek worden technische gegevens, zoals IP-adres, browserinformatie en opgevraagde pagina, verwerkt om de website beschikbaar en veilig te houden. Dit gebeurt op basis van het gerechtvaardigd belang om de website betrouwbaar te laten werken (artikel 6, lid 1, onder f van de AVG). Netlify bepaalt de bewaartermijn van zijn eigen technische logs.','Netlify hosts this website. When you visit, technical data such as your IP address, browser information and requested page are processed to deliver and secure the website. The legal basis is the legitimate interest in keeping the website operating reliably (Article 6(1)(f) GDPR). Netlify determines how long its own technical logs are retained.')}</p>
      <ul class="privacy-list">
        <li><a href="https://www.netlify.com/privacy/" target="_blank" rel="noopener noreferrer">Netlify</a> — ${t('hosting, beveiliging en afhandeling van het contactformulier. De afspraken rond verwerking en internationale doorgifte staan in de','hosting, security and contact form processing. Processing and international transfer safeguards are described in the')} <a href="https://www.netlify.com/gdpr-ccpa/" target="_blank" rel="noopener noreferrer">Netlify DPA</a>.</li>
        <li><a href="https://www.microsoft.com/privacy/privacystatement" target="_blank" rel="noopener noreferrer">Microsoft Outlook</a> — ${t('ontvangen, bewaren en beantwoorden van e-mails.','receiving, storing and replying to emails.')}</li>
        <li><a href="https://osmfoundation.org/wiki/Privacy_Policy" target="_blank" rel="noopener noreferrer">OpenStreetMap</a> ${t('en','and')} <a href="https://unpkg.com/about" target="_blank" rel="noopener noreferrer">UNPKG</a> — ${t('de kaart op de contactpagina wordt automatisch geladen. Leaflet wordt opgehaald via UNPKG en de kaartbeelden via OpenStreetMap. Deze diensten ontvangen technische verbindingsgegevens, waaronder je IP-adres. Ik gebruik de kaart om de regio waar ik woon zichtbaar te maken, op basis van mijn gerechtvaardigd belang om het portfolio informatief te houden. De kaart vraagt je eigen locatie niet op.','the map on the contact page loads automatically. Leaflet is fetched from UNPKG and map tiles from OpenStreetMap. These services receive technical connection data, including your IP address. I use the map to show my region, based on my legitimate interest in keeping the portfolio informative. The map does not request your own location.')}</li>
        <li><a href="https://github.com/site/privacy" target="_blank" rel="noopener noreferrer">GitHub</a> ${t('en','and')} <a href="https://www.linkedin.com/legal/privacy-policy" target="_blank" rel="noopener noreferrer">LinkedIn</a> — ${t('gewone externe links naar mijn profielen. Deze diensten ontvangen gegevens als je de link volgt.','ordinary external links to my profiles. These services receive data when you follow the link.')}</li>
      </ul>
      <p>${t('Sommige diensten verwerken mogelijk persoonsgegevens buiten de Europese Economische Ruimte, onder meer in de Verenigde Staten. Voor zulke doorgiften gelden de waarborgen die de betreffende dienst voor de verwerking toepast, zoals een adequaatheidsbesluit of de standaardcontractbepalingen van de Europese Commissie. Meer informatie en de toepasselijke waarborgen staan in de gelinkte privacyverklaringen en de verwerkersovereenkomst van Netlify.','Some providers may process personal data outside the European Economic Area, including in the United States. The safeguards applicable to such transfers depend on the provider and processing, such as an adequacy decision or the European Commission’s standard contractual clauses. Details and applicable safeguards are available in the linked privacy notices and Netlify’s data processing agreement.')}</p>

      <h2 id="thema-instellingen">${t('Cookies en browseropslag','Cookies and browser storage')}</h2>
      <p>${t('Ik gebruik geen advertentiecookies of bezoekerstracking op dit portfolio. Voor het lichte of donkere thema wordt je keuze tijdens je bezoek tijdelijk in de browser bewaard. Als je hieronder toestemming geeft, onthoudt de website je voorkeur op dit apparaat gedurende 180 dagen. Je kunt deze toestemming op elk moment intrekken door het vakje uit te schakelen. De themavoorkeur wordt enkel op je apparaat bewaard en niet naar mij verstuurd.','I do not use advertising cookies or visitor tracking on this portfolio. Your light or dark theme is temporarily stored in your browser during your visit. If you give permission below, the website remembers your preference on this device for 180 days. You can withdraw your permission at any time by unchecking the box. Your theme preference is stored only on your device and is not sent to me.')}</p>
      <label class="theme-consent" id="theme-consent-control" hidden><input id="remember-theme" type="checkbox"> ${t('Onthoud mijn themavoorkeur op dit apparaat (180 dagen).','Remember my theme preference on this device (180 days).')}</label>
      <p class="privacy-status" id="theme-consent-status" role="status"></p>

      <h2>${t('Jouw rechten','Your rights')}</h2>
      <p>${t('Je kunt mij via het contactformulier vragen om inzage, verbetering, verwijdering, beperking van de verwerking of, indien van toepassing, overdracht van je gegevens. Je kunt ook bezwaar maken tegen verwerkingen op basis van mijn gerechtvaardigd belang. Ik behandel deze verzoeken in overeenstemming met de AVG, in beginsel binnen één maand. Er vindt geen geautomatiseerde besluitvorming of profilering plaats.','You can use the contact form to request access, correction, erasure, restriction of processing or, where applicable, portability of your data. You can also object to processing based on my legitimate interest. I handle these requests under the GDPR, normally within one month. There is no automated decision-making or profiling.')}</p>
      <p>${t('Als je vindt dat ik je gegevens onjuist verwerk, kun je ook een klacht indienen bij de Belgische','If you believe I process your data improperly, you may also lodge a complaint with the Belgian')} <a href="https://www.gegevensbeschermingsautoriteit.be/" target="_blank" rel="noopener noreferrer">${t('Gegevensbeschermingsautoriteit','Data Protection Authority')}</a>.</p>
    </div>
  </article>`,-2)
  page('bedankt.html',t('Bedankt','Thank you'),contact,`<div class="wrap blockspace"><h1>${t('Bedankt voor je bericht!','Thanks for your message!')}</h1><a class="btn" href="index.html">Home</a></div>`,-1)
  if(!lang) page('404.html','404','Pagina niet gevonden',`<section class="wrap blockspace"><div class="eyebrow">404</div><h1>Pagina niet gevonden<span>.</span></h1><p>Deze pagina bestaat niet of is verplaatst.</p><div class="actions"><a href="/" class="btn">Naar home</a><a href="/portfolio.html" class="btn secondary">Bekijk projecten</a></div>
  <div class="meme">${artwork('debian')}<p id="joke">De server draait. Nu de pagina nog.</p></div></section>`,-1,'<script defer src="/js/404.js"></script>')
}
write('sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+urls.map(u=>'  <url><loc>'+u+'</loc></url>').join('\n')+'\n</urlset>\n')

for(const id of [5,6]){
  write('project'+id+'.html','<!doctype html><html lang="nl"><meta charset="utf-8"><title>Projecten</title><meta name="robots" content="noindex"><meta http-equiv="refresh" content="0;url=portfolio.html"><a href="portfolio.html">Bekijk alle projecten</a></html>\n')
}

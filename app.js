"use strict";
let feedVersion=-1,feedDown=false;
const $=id=>document.getElementById(id);
const special={
 home:"Главная|Home", all:"Все статьи|All articles", codes:"Коды|Codes", donate:"Донат|Support", ghoulcloud:"NullCloud|NullCloud", saved:"Избранное|Bookmarks"
};
const groups={guides:"Как играть|How to play",world:"Мир игры|Game world",gear:"Снаряжение|Equipment",arms:"Арсенал|Arsenal",community:"Сообщество|Community"};
const featured=[
 ["winter","WinterBus"],["modes","Storm","Рейсы|Trips"],["classes","DepotWave12"],["weapons","shotgun"],
 ["enemies","BusCling"],["busparts","BusCarbon"],["repair","Workshop","Ремонт|Repair"],["currency","Hearse","Валюты|Currencies"],
 ["route","Depth"],["finds","SafeOpen","Находки|Finds"],["driver","DriverClose"],["skins","Leopard"]
];
const paths={
 play:"M6 4l13 8-13 8z",search:"M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0m-2 6 6 6",
 down:"M12 3v13m-6-6 6 6 6-6M4 21h16",up:"M5 19 19 5M6 5h13v13",next:"M4 12h16m-7-7 7 7-7 7",x:"M5 5l14 14M5 19 19 5",
 tag:"M6 3h12v18l-6-4-6 4z",ticket:"M2 5h20v5a2 2 0 0 0 0 4v5H2v-5a2 2 0 0 0 0-4zM15 5v2m0 4v2m0 4v2",
 copy:"M9 9h12v12H9zM15 5V3H3v12h2",check:"M4 12l5 5L20 6",book:"M12 6C9 4 6 4 2 4v15c4 0 7 0 10 2 3-2 6-2 10-2V4c-4 0-7 0-10 2v15",
 plus:"M3 12h18m-9 9V3",menu:"M3 5h18M3 12h18M3 19h18",box:"m12 2 10 5v10l-10 5-10-5V7zM2 7l10 5 10-5m-10 5v10",
 heart:"M12 21 3 12A5.8 5.8 0 0 1 12 5a5.8 5.8 0 0 1 9 7z",
 zoom:"M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0m-2 6 6 6M6 10h8m-4-4v8"
};
function icon(id,fill=false){return `<svg aria-hidden="true" class="icon" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" fill="${fill?"currentColor":"none"}"><path d="${paths[id]}"/></svg>`}
function get(k){try{return localStorage.getItem("gb:"+k)}catch{return null}}
function set(k,v){try{localStorage.setItem("gb:"+k,v)}catch{}}
let lang=get("lang")==="en"?"en":"ru", page="home",timer,filter="all";
const bookmarks=new Set((get("saved")||"").split(",").filter(x=>Object.hasOwn(articles,x)));
const t=s=>{const a=String(s).split("|");return lang==="en"?(a[1]??a[0]):a[0]};
const title=id=>t(articles[id]?.title||special[id]);
const href=id=>"#"+lang+"/"+id;
const link=(id,label,cls="")=>`<a class="${cls}" href="${href(id)}">${label||title(id)}</a>`;
const action=(name,attr,label,cls="")=>`<button class="iconbtn ${cls}" ${attr} aria-label="${t(label)}" title="${t(label)}">${icon(name,cls==="marked")}</button>`;
const brand=()=>link("home",'<img src="bus.svg" width="36" height="36" alt="">GHOUL BUS <b>WIKI</b>',"brand");
const play=()=>`<a href="${gameLink}" target="_blank" rel="noopener" class="btn play" aria-label="${t("Играть в Roblox|Play on Roblox")}">${icon("play",true)}<span>${t("Играть|Play")}</span></a>`;
function header(){
 $("bar").innerHTML=`<div class="wrap top">${brand()}
 <nav id="nav" aria-label="${t("Основное меню|Main menu")}">${["home","all","codes","donate","ghoulcloud","saved"].map(id=>link(id,title(id)+(id==="codes"?'<i>'+codes.length+'</i>':""),(page===id||articles[page]&&id==="all")?"here":"")).join("")}</nav>
 <div class="tools">${page!=="home"?action("search","data-search","Поиск|Search"):""}${link("saved",icon("tag",page==="saved")+'<span class="sr">'+title("saved")+'</span>',"iconbtn saved")}
 <div class="langs" role="group" aria-label="${t("Язык|Language")}">${["ru","en"].map(l=>`<a lang="${l}" aria-label="${l==="ru"?"Русский":"English"}" aria-current="${lang===l}" href="#${l}/${page}">${l.toUpperCase()}</a>`).join("")}</div>${play()}
 <button id="toggle" class="iconbtn" aria-controls="nav" aria-expanded="false" aria-label="${t("Меню|Menu")}">${icon("menu")}</button></div></div>`;
 $("foot").innerHTML=`<div class="wrap end">${brand()}<small>${t("Игра в альфе. Кадры из разных сборок. Справочник сверен с обновлением |Game in alpha. Images from different builds. Guide checked against update ")+wikiVersion}</small><div>${link("controls")}${link("saved")}${link("codes")}${link("donate")}</div></div>`;
}
const heading=(s,other="")=>`<div class="heading"><h2>${t(s)}</h2>${other}</div>`;
const arrowLink=(id,label)=>link(id,(label?t(label):title(id))+icon("next"),"more");
const photo=(pic,alt,lazy=true)=>`<img src="assets/${pic}.jpg" alt="${alt}" ${lazy?'loading="lazy"':""} decoding="async">`;
function home(){
 return `<section class="hero">${photo("Depot","",false)}<div class="wrap"><div class="intro">
 <div class="kicker"><span></span>${t("Вики по игре|Game wiki")} <i>/</i> Roblox <b>Alpha</b></div>
 <h1>GHOUL <em>BUS</em></h1>
 <p>${t("Накорми водителя, защити автобус и доживи до рассвета. Справочник по выживанию в Ghoul Bus.|Feed the driver, protect the bus and survive until dawn. Your field guide to Ghoul Bus.")}</p>
 <button class="find" data-search>${icon("search")}${t("Поиск по вики…|Search the wiki…")}<kbd>/</kbd></button>
 </div></div></section>
 <div class="wrap home">
 ${heading("Разделы вики|Explore the wiki",arrowLink("all"))}
 <div class="cards">${featured.map(([id,pic,name],i)=>link(id,photo(pic,"",false)+`<span>${name?t(name):title(id)}</span>${icon("up")}`,"card "+id)).join("")}</div>
 <div class="quick">${["start","controls","modes","crew"].map(id=>link(id,icon(id==="start"?"book":"next")+title(id))).join("")}</div>
 ${heading("Бонусные коды|Bonus codes",arrowLink("codes","Как получить|How to claim"))}${vouchers()}
 ${heading("Остановки|Stops",arrowLink("route"))}${rows(["station","gas","checkpoint","tunnel","depot","motel"])}
 ${heading("Владельцы|Owners")}${owners()}
 </div>`;
}
function owners(){
 return `<div class="owners"><a href="https://www.roblox.com/users/796341905/profile" target="_blank" rel="noopener"><img src="assets/owner.png" width="112" height="112" alt="" loading="lazy" decoding="async"><span><strong>333PhantomLancer</strong><small>${t("Владелец. Профиль в Roblox|Owner. Roblox profile")}</small></span>${icon("up")}</a>
 <a href="https://www.roblox.com/users/1038852212/profile" target="_blank" rel="noopener"><img src="assets/co-owner.png" width="112" height="112" alt="${t("Фото совладельца|Co-owner photo")}" loading="lazy" decoding="async"><span><strong>333ShadowFiend</strong><small>${t("Совладелец. Профиль в Roblox|Co-owner. Roblox profile")}</small></span>${icon("up")}</a></div>`;
}
function vouchers(){
 return `<p class="state">${feedDown?t("Нет связи. Список может быть неполным.|Offline. This list may be incomplete."):!codes.length?t("Сейчас активных кодов нет.|No codes are currently active."):codesLive?t("Доступны на автовокзале|Available at the terminal"):t("В следующем обновлении игры. Ввод пока закрыт.|Coming in the next game update. Redemption is not open yet.")}</p><div class="vouchers">${codes.map(([code,bonus,,end])=>`<div class="voucher">${icon("ticket")}<div><strong>${code}</strong><small>${t(bonus)}</small>${end?`<small>${t("До |Until ")}${new Date(end*1000).toLocaleString(lang==="ru"?"ru-RU":"en-US",{dateStyle:"short",timeStyle:"short"})}</small>`:""}</div>${action("copy",'data-copy="'+code+'"',t("Скопировать|Copy")+" "+code)}</div>`).join("")}</div>`
}
function rows(ids){
 return `<div class="rows">${ids.map(id=>link(id,(articles[id]?photo(articles[id].pic,""):icon("ticket"))+`<span>${title(id)}</span>${icon("next")}`)).join("")}</div>`;
}
const crumbs=()=>`<div class="crumb">${link("home")} <span> / </span> ${articles[page]?link("all")+" <span>/</span> ":""}${title(page)}</div>`;
function chips(opts){return `<div class="chips">${opts.map(([v,s])=>`<button data-filter="${v}" aria-pressed="${filter===v}">${t(s)}</button>`).join("")}</div>`}
function directory(){
 if(page==="saved")return bookmarks.size?rows([...bookmarks]):`<div class="empty">${icon("tag")}<p>${t("Нажмите на закладку рядом с названием статьи, чтобы сохранить её в этом браузере.|Use the bookmark next to an article title to save it in this browser.")}</p>${arrowLink("all")}</div>`;
 return chips([["all","Все|All"],...Object.entries(groups)])+Object.entries(groups).filter(([g])=>filter==="all"||g===filter).map(([g,s])=>heading(s)+rows(Object.keys(articles).filter(id=>articles[id].group===g))).join("")+(filter==="all"?heading("Бонусы|Extras")+rows(["codes","donate"]):"")
}
function codesPage(){
 const steps=["Скопируйте код и запустите Ghoul Bus в Roblox.|Copy a code and launch Ghoul Bus on Roblox.","До отправления откройте магазин на автовокзале, вкладка «Коды». На клавиатуре можно нажать H.|Before departure, open the Codes tab in the terminal shop or press H on your keyboard.","Вставьте код и нажмите «Получить». Дождитесь подтверждения.|Paste the code, press Redeem and wait for confirmation.","При входе в рейс бонус поступит из игровой почты. Если рюкзак полон, осмотрите землю рядом с собой.|When you join a trip, the gift arrives through in-game mail. If your bag is full, check the ground near you."];
 return vouchers()+`<div class="split"><article>${heading("Как получить награду|How to redeem")}<ol>${steps.map(s=>"<li>"+t(s)+"</li>").join("")}</ol>${play()}</article><aside class="pane"><h3>${t("Если код не сработал|Troubleshooting")}</h3><p>${t("Один код можно ввести один раз на аккаунт. Регистр букв не имеет значения. Проверьте написание и срок действия.|Each account can redeem a code once. Letter case does not matter. Check spelling and expiration.")}</p><p>${t("Если почта переполнена, сначала зайдите в рейс и получите старые подарки. Затем вернитесь на вокзал.|If the inbox is full, join a trip to collect your previous gifts, then return to the terminal.")}</p></aside></div>`
}
function support(){
 return `<p class="lead">${t("Всё, что помогает в рейсе, можно получить бесплатно за победы. Покупки за Robux только ускоряют это и проходят только в Roblox.|Everything that helps on a trip can be earned for free by winning. Robux purchases are only a shortcut and take place on Roblox.")}</p>`+heading("Без Robux|Free rewards")+rows(["currency","classes","codes","skins"])+heading("Пассы|Passes")+'<div class="rows">'+passes.map(o=>`<a href="${o.url}" rel="noopener" target="_blank">${icon("heart")}<span>${t(o.name)}<small>${t(o.description)}</small></span>${o.price} Robux ${icon("up")}</a>`).join("")+`</div><p>${t("Пассы складываются, но бесплатных попыток не больше трёх на экипаж за рейс. Разовое возрождение команды стоит 8 жетонов или 25 Robux. Пасс можно купить в подарок другу на вокзале, только за Robux.|Passes stack, but a crew gets no more than three free revives per trip. A single team revive costs 8 tokens or 25 Robux. You can buy a pass as a gift for a friend at the terminal, for Robux only.")}</p>`
}

function ghoulcloud(){
 const repo="https://github.com/BlessedUglyGod/ghoulcloud";
 const can=["Лайки, плейлисты и поиск SoundCloud, а ещё музыка с компьютера.|SoundCloud likes, playlists and search, plus music from your PC.","Слушать вместе: общая очередь до восьми человек, приглашение из приложения, по коду или через Discord.|Listen together: a common queue for up to eight people, invitations from the app, by code or from Discord.","Подборки SoundCloud для тебя и станции похожих треков.|SoundCloud selections made for you and stations of similar tracks.","Лента подписок, звуковая волна с комментариями, настоящие лайки, репосты и подписки.|The feed, a sound wave with comments, real likes, reposts and follows.","Поиск треков, людей и плейлистов. Ссылка SoundCloud открывается прямо в приложении.|Search for tracks, people and playlists. A SoundCloud link opens right in the app.","Профили SoundCloud: свой и чужие, с треками, подписчиками и подписками.|SoundCloud profiles, yours and others, with tracks, followers and followings.","Музыка без конца: когда список кончился, играют похожие треки.|Endless music: when a list runs out, similar tracks follow.","Ритм-игра под музыку: кружочки в такт, четыре сложности, свои ритмы, скины из OSU.|A rhythm game: circles on the beat, four levels, rhythms of your own, skins from OSU.","Перенос лайков и плейлистов с других площадок: файлом CSV, TXT, M3U или архивом данных Spotify.|Likes and playlists from other services: a CSV, TXT or M3U file, or the data archive of Spotify.","Рейтинг и топ игроков, игра против призрака своего рекорда или друга, карты OSU со своего компьютера.|Points and a list of places, playing against the ghost of your best round or a friend, OSU maps from your own PC.","Личные сообщения, стикеры из своих картинок, оценки и комментарии к ритмам.|Private messages, stickers from your own pictures, marks and comments on rhythms.","Тема по обложке: окно берёт цвета у трека, который играет.|A theme that takes its colors from the cover of the track that plays.","Очередь, перемешивание, повтор и клавиши музыки на клавиатуре.|Queue, shuffle, repeat and media keys.","Настоящее жидкое стекло: преломляет и размывает то, что под ним. Чёрное или в своих цветах.|Real liquid glass that bends and blurs what lies behind it. Black, or in your own colors.","Своё название, своя иконка окна и ярлыка, вместо лапок облако, буквы или своя картинка.|Your own name, your own icon for the window and the shortcut, and a cloud, letters or a picture instead of the paws.","Статус в Discord, по желанию, с вашим названием приложения.|Optional Discord status, under the name you gave the app."];
 const steps=["Скачайте архив и распакуйте его в любую папку.|Download the archive and unpack it into any folder.","Запустите NullCloud.exe. Windows может предупредить о неизвестном издателе: у программы нет платной подписи.|Run NullCloud.exe. Windows may warn about an unknown publisher: the app has no paid signature.","Файлы с компьютера играют сразу. Для SoundCloud нужен код приглашения. Из некоторых стран, например из России, SoundCloud не пускает приложения, хотя сам сайт там может работать.|Files from your PC play right away. SoundCloud needs an invitation code. From some countries, Russia for one, SoundCloud does not let apps in, even where its website works."];
 return `<p class="lead">${t("Бесплатный музыкальный плеер для Windows от владельца Ghoul Bus. Закрытый тест: вход в SoundCloud только по приглашению.|A free music player for Windows from the owner of Ghoul Bus. Closed test: SoundCloud sign-in is by invitation only.")}</p>
 <p>${t("У приложения изначально нет имени: Null значит, что ничего не выбрано. Первое слово вы пишете сами, Cloud добавится. Иконку, следы, цвета и меню тоже выбираете вы.|The app comes without a name: Null means nothing is chosen yet. You write the first word, Cloud is added. The icon, the prints, the colors and the menu are yours to choose as well.")}</p>
 <div class="split"><article><a class="btn" href="${repo}/releases/latest/download/NullCloud_Windows_x64.zip">${icon("down")}<span>${t("Скачать для Windows|Download for Windows")}</span></a>
 <p><a class="inline" href="${repo}" target="_blank" rel="noopener">${t("Исходный код на GitHub|Source code on GitHub")}</a></p>
 ${figure("GhoulCloud",t("Окно NullCloud, названия треков вымышлены|The NullCloud window, track names are made up"))}
 <h2>${t("Что умеет|Features")}</h2><ul>${can.map(s=>"<li>"+t(s)+"</li>").join("")}</ul>
 <h2>${t("Как начать|Getting started")}</h2><ol>${steps.map(s=>"<li>"+t(s)+"</li>").join("")}</ol></article>
 <aside class="pane"><h3>${t("Нужно приглашение|Invitation needed")}</h3><p>${t("Это не публичный сервис. Код приглашения можно попросить у автора, чтобы протестировать приложение. Доступ временный, автор может его отозвать.|This is not a public service. You can ask the author for an invitation code to test the app. Access is temporary and can be withdrawn.")}</p>
 <p>Telegram: <a class="inline" href="https://t.me/bluntcell" target="_blank" rel="noopener">@bluntcell</a><br>Discord: <b>bluntcell</b></p>
 <p><a class="inline" href="${repo}/releases" target="_blank" rel="noopener">${t("Что нового|What's new")}</a></p>
 <p>${t("Неофициальное приложение. Не связано с SoundCloud и не одобрено этой компанией.|Unofficial app. Not affiliated with or endorsed by SoundCloud.")}</p></aside></div>`
}

function table(names,lines){
 return `<div class="scroll"><table><thead><tr>${names.map(s=>"<th>"+t(s)+"</th>").join("")}</tr></thead><tbody>${lines.map(cells=>"<tr>"+cells.map(c=>"<td>"+c+"</td>").join("")+"</tr>").join("")}</tbody></table></div>`
}
function chart(){
 if(page==="weapons")return chips([["all","Все|All"],...ammo.map((s,i)=>[String(i),s])])+table(["Название|Name","Урон|Damage","Ёмкость|Capacity","Дальность|Range"],guns.filter(g=>filter==="all"||String(g[2])===filter).map(([id,n,a,d,p,m,s,r])=>[link(id),damage(d,p),m||"—",r+" studs"]));
 if(page==="items")return chips([["all","Все|All"],["heavy","Две руки|Two hands"],["food","Для водителя|For the driver"],["price","Ценности|Valuables"]])+table(["Предмет|Item","Клыки|Fangs","Сытость|Hunger","Переноска|Carry"],loot.filter(([n,v,f,h,c])=>filter==="all"||filter==="heavy"&&h||filter==="price"&&c==="valuable"||filter==="food"&&f).map(([n,v,f,h])=>[t(n),v||"—",f?"+"+f:"—",h?t("Две руки|Two hands"):t("Рюкзак|Bag")]));
 if(page==="controls")return table(["Клавиши|Keys","Геймпад|Gamepad","Действие|Action"],bindings.map(([k,p,s])=>["<kbd>"+t(k)+"</kbd>",t(p),t(s)]));
 const list=page==="enemies"?rows(["hitchhiker","inspector"]):page==="route"?rows(["station","gas","checkpoint","tunnel","depot","motel"]):"";
 return list+(Object.hasOwn(tables,page)?tables[page].map(([name,cols,lines])=>`<h3 class="caption">${t(name)}</h3>`+table(cols,lines.map(cells=>cells.map(t)))).join(""):"");
}
function figure(pic,label){return `<button class="figure" data-zoom="${pic}" aria-label="${t("Увеличить|Enlarge")} · ${label}">${photo(pic,label)}${icon("zoom")}</button>`}
function paragraph(str){
 const dictionary=lang==="en"?{
 "driver":"driver","backpack":"bag","Inspector":"inspector","Hitchhiker":"hitchhiker","gas station":"gas","terminal":"station","depot":"depot","revolver":"revolver","lever rifle":"lever","elephant gun":"elephant","shotgun":"shotgun","tunnel":"tunnel","roof coffin":"cargo","crew":"crew","shop":"shop","wardrobe":"skins","settings":"controls","Intro":"modes","Night Shift":"modes","Last Trip":"modes","Checkpoint":"checkpoint","Black Market":"market","gold fangs":"currency","tokens":"currency","snowflakes":"winter","Brute":"enemies","supercharger":"busparts","windshield":"repair","Endless":"endless","Infinity":"infinity"
 }:{
 "водитель":"driver","водителю":"driver","водителя":"driver","рюкзак":"bag","рюкзаку":"bag","рюкзаке":"bag","Контролёр":"inspector","Контролёра":"inspector","Попутчик":"hitchhiker","Попутчика":"hitchhiker","заправка":"gas","заправке":"gas","автовокзал":"station","автовокзале":"station","депо":"depot","револьвер":"revolver","револьвера":"revolver","рычажная винтовка":"lever","слонобой":"elephant","слонобоя":"elephant","дробовик":"shotgun","тоннель":"tunnel","тоннеле":"tunnel","гроб":"cargo","экипаж":"crew","лавке":"shop","гардероб":"skins","гардеробе":"skins","настройках":"controls","Интро":"modes","Ночная смена":"modes","Последний рейс":"modes","контрольном пункте":"checkpoint","контрольный пункт":"checkpoint","чёрном рынке":"market","чёрного рынка":"market","золотые клыки":"currency","золотых клыка":"currency","золотой клык":"currency","жетонов":"currency","жетоны":"currency","снежинки":"winter","Туша":"enemies","Тушу":"enemies","суперчарджер":"busparts","лобовое стекло":"repair","Endless":"endless","Infinity":"infinity"
 };
 const terms=new Map(Object.entries(dictionary).map(([k,v])=>[k.toLowerCase(),v]));
 const used=new Set([page]);
 const re=new RegExp("(^|[^\\p{L}])("+Object.keys(dictionary).join("|")+")(?![\\p{L}])","giu");
 return t(str).replace(re,(whole,before,word)=>{
  const id=terms.get(word.toLowerCase());
  if(!id||used.has(id)||used.size>=3)return whole;
  used.add(id);return before+link(id,word,"inline");
 });
}
function article(a){
 const marked=bookmarks.has(page);
 return `<div class="split story"><article>
 <div class="kicker"><span></span>${t(groups[a.group])}</div>
 <div class="title"><h1>${title(page)}</h1>${action("tag","data-bookmark",marked?"Удалить из избранного|Remove bookmark":"В избранное|Bookmark",marked?"marked":"")}</div>
 <p class="lead">${t(a.lead)}</p><div id="chart">${chart()}</div>
 ${a.sections.map(([s,p,pic])=>`<h2>${t(s)}</h2><p>${paragraph(p)}</p>${pic?figure(pic,t(s)):""}`).join("")}</article>
 <aside><div class="pane info">${figure(a.pic,title(page))}<h3>${title(page)}</h3>
 <dl>${a.stats.map(([k,v])=>`<div><dt>${t(k)}</dt><dd>${t(v)}</dd></div>`).join("")}</dl></div></aside>
 </div>${heading("Читайте также|Related articles")}${rows(a.related)}`;
}
function draw(){
 const a=articles[page];
 const specialContent={codes:codesPage,donate:support,ghoulcloud,saved:directory,all:directory};
 $("main").innerHTML=page==="home"?home():`<div class="wrap inner">${crumbs()}${a?article(a):"<h1>"+title(page)+"</h1><div id='chart'>"+specialContent[page]()+"</div>"}</div>`;
}
function render(){
 let [l,id]=location.hash.slice(1).split("/");
 if(!id&&l!=="ru"&&l!=="en")id=l;
 if(l==="en"||l==="ru")lang=l;
 const previous=page;
 page=(Object.hasOwn(articles,id)||Object.hasOwn(special,id))?id:"home";
 if(previous!==page)filter="all";
 set("lang",lang);
 document.documentElement.lang=lang;
 document.title=(page==="home"?"":title(page)+" · ")+"Ghoul Bus Wiki";
 document.querySelector('meta[name=description]').content=articles[page]?t(articles[page].lead):t("Вики Ghoul Bus в Roblox. Выживание, оружие, маршрут, противники и бонусные коды.|Ghoul Bus Wiki for Roblox. Survival, weapons, routes, enemies and bonus codes.");
 $("finder").close();$("lightbox").close();$("notice").textContent="";
 header();draw();
 if(previous!==page){window.scrollTo(0,0);$("main").focus({preventScroll:true})}
}
function toast(msg){clearTimeout(timer);$("notice").textContent=t(msg);timer=setTimeout(()=>$("notice").textContent="",2400)}
const norm=s=>String(s).toLowerCase().replaceAll("ё","е").replace(/[^\p{L}\p{N}]+/gu," ").trim();
function matches(q){
 const keys=norm(q).split(" ");
 if(!keys[0])return ["start","controls","codes","weapons","route","driver"];
 const extra={mastery:"прокачка ствол опыт stattrak levels stats",bag:"рюкзак сумка инвентарь обмен вещи backpack inventory trade",sprint:"выносливость stamina скорость speed",codes:codes.flat()+" промокод промокоды бонусы купоны бонус bonus redeem promo gifts",items:loot.flat()+" лут loot",weapons:ammo+" оружие guns",enemies:"зомби zombies монстры monsters",donate:"робуксы robux donate donation gamepass",controls:bindings.flat()+" настройки settings",bus:"автобус",skins:"меимеи барс",ghoulcloud:"музыка плеер скачать приложение гульклауд music player download app soundcloud",station:"лобби lobby",currency:"монеты деньги валюта валюты coins money gold",winter:"новый год рождество ивент christmas new year event",modes:"режим режимы сложность modes difficulty",classes:"класс class build",busparts:"тюнинг прокачка апгрейд двигатель tuning upgrade",repair:"починка чинить прокачка fix",market:"торговец trader блэк маркет",finds:"зелье зелья крест бомба гранаты potions gadgets loot"};
 return [...Object.keys(articles),"all","codes","donate","ghoulcloud","saved"].map(id=>{
  const a=articles[id], name=norm(a?.title||special[id]);
  const words=norm([name,id,extra[id],a?.lead,a?.stats,a?.sections,Object.hasOwn(tables,id)?tables[id]:""].flat(6).join(" "));
  return [id,keys.reduce((sum,k)=>sum+(name.includes(k)?10:words.includes(k)?1:-999),0)]
 }).filter(x=>x[1]>0).sort((a,b)=>b[1]-a[1]).map(x=>x[0])
}
function results(){
 const ids=matches($("q").value);
 $("results").innerHTML=ids.length?rows(ids):`<p>${t("Ничего не найдено. Попробуйте другое слово.|No matches. Try another keyword.")}</p>`
}
function find(){
 const d=$("finder");
 d.setAttribute("aria-label",t("Поиск по вики|Search the wiki"));
 d.innerHTML=`<div class="query">${icon("search")}<input id="q" type="search" autocomplete="off" aria-label="${t("Поиск|Search")}" placeholder="${t("Поиск по вики…|Search the wiki…")}">${action("x","data-close","Закрыть|Close")}</div><div id="results"></div>`;
 $("q").oninput=results;results();d.showModal();$("q").focus()
}
async function copy(code,b){
 let done=false;
 try{await navigator.clipboard.writeText(code);done=true}catch{
  const el=document.createElement("textarea");el.value=code;el.style.position="fixed";el.style.top="0";el.style.opacity="0";document.body.append(el);el.select();
  try{done=document.execCommand("copy")}catch{}el.remove();
 }
 if(done){b.innerHTML=icon("check");setTimeout(()=>b.innerHTML=icon("copy"),1600);toast("Код скопирован|Code copied")}
 else{const r=document.createRange();r.selectNodeContents(b.parentElement.querySelector("strong"));const sel=window.getSelection();sel.removeAllRanges();sel.addRange(r);toast("Код выделен. Скопируйте его вручную.|Code selected. Copy it manually.")}
}
function menu(show){$("nav").classList.toggle("open",show);$("toggle").setAttribute("aria-expanded",String(show))}
document.addEventListener("click",e=>{
 const b=e.target.closest("a,button,dialog");
 if(b?.id==="toggle")return menu(!$("nav").classList.contains("open"));
 menu(false);
 if(!b)return;
 if(b.tagName==="A"){
  if(b.closest("dialog"))b.closest("dialog").close();
  if(b.hash===location.hash)window.scrollTo(0,0);
  return
 }
 const d=b.dataset;
 if(b.tagName==="DIALOG"){if(e.target===b)b.close();return}
 if("close" in d)b.closest("dialog").close();
 if("search" in d)find();
 if(d.copy){pruneExpired();if(codes.some(c=>c[0]===d.copy))copy(d.copy,b)}
 if(d.zoom){const lb=$("lightbox");lb.setAttribute("aria-label",title(page));lb.innerHTML=action("x","data-close","Закрыть|Close")+photo(d.zoom,b.querySelector("img").alt,false);lb.showModal()}
 if("bookmark" in d){
  const remove=bookmarks.delete(page);if(!remove)bookmarks.add(page);set("saved",[...bookmarks].join(","));draw();document.querySelector("[data-bookmark]").focus({preventScroll:true});toast(remove?"Закладка удалена|Bookmark removed":"Добавлено в избранное|Bookmarked")
 }
 if(d.filter){filter=d.filter;$("chart").innerHTML=page==="all"?directory():chart();document.querySelector(".chips [aria-pressed=true]").focus({preventScroll:true})}
});
document.addEventListener("keydown",e=>{
 if(e.ctrlKey||e.metaKey||e.altKey)return;
 if(e.key==="Escape")menu(false);
 if($("finder").open){
  const list=[...$("results").querySelectorAll("a")],i=list.indexOf(document.activeElement);
  if(e.key==="Enter"&&document.activeElement===$("q")){e.preventDefault();list[0]?.click()}
  if(e.key==="ArrowDown"||e.key==="ArrowUp"){e.preventDefault();(list[i+(e.key==="ArrowDown"?1:-1)]||$("q")).focus()}
 }else if(!document.querySelector("dialog[open]")&&(e.key==="/"||e.code==="Slash")){e.preventDefault();find()}
});
window.addEventListener("hashchange",render);
render();

const prizeNames={"revive":"Возрождение экипажа|Team revive","stew":"Тушёнка|Stew","bandage":"Бинт|Bandage","ammo_revolver":"Пистолетные патроны|Pistol rounds","ammo_shotgun":"Картечь|Buckshot","ammo_rifle":"Винтовочные патроны|Rifle rounds","pistol":"Пистолет|Pistol","smg":"Пистолет-пулемёт|SMG","shotgun":"Дробовик|Pump shotgun","sawedoff":"Обрез|Sawed-off","lever":"Рычажная винтовка|Lever rifle","elephant":"Слонобой|Elephant gun","axe":"Топор|Axe","crowbar":"Монтировка|Crowbar","revolver":"Револьвер|Revolver"};

function refreshCodes(){
 header();
 if(page==="home"||page==="codes")draw();
 if($("finder").open)results();
}
function pruneExpired(){
 const active=codes.filter(c=>!c[3]||c[3]*1000>Date.now());
 if(active.length!==codes.length){codes.splice(0,codes.length,...active);refreshCodes()}
}
function applyFeed(feed){
 if(!Number.isSafeInteger(feed.version)||feed.version<feedVersion||typeof feed.live!=="boolean"||!Array.isArray(feed.codes)||feed.codes.length>50)throw Error();
 const next=feed.codes.map(([name,id,n,end])=>{
  if(typeof name!=="string"||!/^[A-Z0-9_-]{3,24}$/.test(name)||!Object.hasOwn(prizeNames,id)||!Number.isSafeInteger(n)||n<1||n>480||!Number.isSafeInteger(end)||end<0||end>4102444800)throw Error();
  return [name,prizeNames[id].split("|").map(s=>s+" × "+n).join("|"),id,end]
 }).filter(c=>!c[3]||c[3]*1000>Date.now());
 if(feed.version===feedVersion&&!feedDown)return;
 feedVersion=feed.version;feedDown=false;codesLive=feed.live;codes.splice(0,codes.length,...next);refreshCodes()
}
async function syncCodes(){
 if(document.hidden||location.protocol==="file:")return;
 try{
  const res=await fetch("codes.json?m="+Math.floor(Date.now()/60000),{cache:"no-store",signal:AbortSignal.timeout(12000)});
  if(!res.ok)throw Error();
  applyFeed(await res.json())
 }catch{
  if(!feedDown){feedDown=true;if(feedVersion<0)codes.splice(0);refreshCodes()}
 }
}
syncCodes();
setInterval(syncCodes,60000);
setInterval(pruneExpired,1000);
document.addEventListener("visibilitychange",()=>{pruneExpired();syncCodes()});

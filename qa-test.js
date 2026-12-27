const fs=require('fs');const {JSDOM}=require('../sundown/node_modules/jsdom');
const html=fs.readFileSync(__dirname+'/index.html','utf8');let pass=0,fail=0;
const ok=(c,m)=>{c?pass++:(fail++,console.log('FAIL',m))};
const errors=[];
const dom=new JSDOM(html,{runScripts:'dangerously',url:'https://abhiramunni.github.io/stridekit/',pretendToBeVisual:true,beforeParse(w){w.addEventListener('error',e=>errors.push(e.message));w.HTMLElement.prototype.scrollIntoView=function(){};w.HTMLDialogElement.prototype.showModal=function(){this.open=true};w.HTMLDialogElement.prototype.close=function(){this.open=false}}});
const d=dom.window.document,$=id=>d.getElementById(id);
const fire=el=>el.dispatchEvent(new dom.window.Event('input',{bubbles:true}));
// pace default 10k 50:00 bias2
ok($('paceOut').textContent==='5:00','pace '+$('paceOut').textContent);
ok($('speedOut').textContent==='12.0','speed');
ok($('finishOut').textContent==='50:00','finish');
ok(d.querySelectorAll('#splitRows tr').length===10,'split rows');
ok($('splitRows').textContent.includes('50:00'),'last split clock');
ok($('paceNote').textContent.includes('8:03'),'mile pace '+$('paceNote').textContent); //300*1.60934=482.8=8:03? check
// preset half
d.querySelector('[data-preset="21.0975,1,55,0"]').click();
ok($('pDist').value==='21.0975','preset dist');
ok(d.querySelectorAll('#splitRows tr').length===22,'half split rows '+d.querySelectorAll('#splitRows tr').length);
ok($('finishOut').textContent==='1:55:00','half finish');
// back
d.querySelector('[data-preset="10,0,50,0"]').click();
// predictor
ok($('predRows').textContent.includes('23:59'),'pred 5k '+$('predRows').textContent);
ok($('predRows').textContent.includes('1:50:19'),'pred half');
ok($('predRows').textContent.includes('3:50:01'),'pred marathon');
// zones threshold 5:00 easy 5:45-6:15 tempo 4:54-5:06
ok($('zoneRows').textContent.includes('5:45 – 6:15'),'easy zone '+$('zoneRows').textContent);
ok($('zoneRows').textContent.includes('4:54 – 5:06'),'tempo zone');
// plan 4 days 32km: 8,6.5,6.5,11 =32
ok($('planTotal').textContent.includes('32.0 km'),'plan total '+$('planTotal').textContent);
ok($('planRows').textContent.includes('11.0 km'),'long run');
ok($('planNote').textContent.includes('35.2'),'growth');
// log seeds
ok($('stRuns').textContent==='3','runs');
ok($('stBest').textContent==='5:30','best '+$('stBest').textContent);
ok(d.querySelectorAll('#runRows .item').length===3,'run rows');
ok($('heroTip').textContent.includes('26.0 km'),'all time');
// add run
$('runKm').value='5';$('runMin').value='25';$('addRun').click();
ok($('stRuns').textContent==='4','add run');
ok($('stBest').textContent==='5:00','best after');
// shoes seed daily 420/700=60% 280 left; hero min left 280 vs race 415
ok($('shoeRows').textContent.includes('280 km left'),'shoe left');
ok($('stShoe').textContent==='280 km','hero shoe');
d.querySelector('[data-addkm="1"]').click();
ok($('shoeRows').textContent.includes('275 km left'),'shoe +5');
// add shoe
$('shoeName').value='Trail pair';$('shoeKm').value='10';$('shoeLife').value='600';$('addShoe').click();
ok($('shoeRows').textContent.includes('Trail pair'),'add shoe');
// heat 32/80 base5:30 add30 =>6:00 water .68
ok($('heatPace').textContent==='6:00','heat pace '+$('heatPace').textContent);
ok($('heatAdd').textContent==='+30s','heat add');
ok($('heatWater').textContent==='0.68 L','water '+$('heatWater').textContent);
// cadence 84*2=168
ok($('cadOut').textContent==='168','cadence');
// quiz answer all correctly: indices 1,1,1,1,1,1
for(let i=0;i<6;i++){d.querySelectorAll('[data-q]')[1].click();$('quizNext').click();}
ok($('quizQ').textContent.includes('6 of 6'),'quiz score '+$('quizQ').textContent);
// checklist 8, guides 6
ok(d.querySelectorAll('[data-check]').length===8,'checks');
ok(d.querySelectorAll('#guideGrid .guide').length===6,'guides');

// extra coverage
$('planDays').value='3';fire($('planDays'));
ok($('planRows').textContent.includes('14.4 km')||$('planRows').textContent.includes('14.5 km'),'3-day long '+$('planRows').textContent);
$('planDays').value='4';fire($('planDays'));
$('zMin').value='6';fire($('zMin'));
ok($('zoneRows').textContent.includes('6:54 – 7:30'),'zones 6min');
$('zMin').value='5';fire($('zMin'));
$('hTemp').value='20';$('hHum').value='50';fire($('hTemp'));
ok($('heatAdd').textContent==='+0s','no heat tax');
$('hTemp').value='32';$('hHum').value='80';fire($('hTemp'));
$('cadSteps').value='75';fire($('cadSteps'));
ok($('cadOut').textContent==='150','cadence low');
ok($('cadNote').textContent.includes('low side'),'cadence note');
$('rDist').value='5';$('rM').value='25';fire($('rDist'));
ok($('predRows').textContent.includes('25:00'),'pred identity 5k');
$('rDist').value='10';$('rM').value='50';fire($('rDist'));
ok($('intro')!==null,'intro exists');
ok(d.querySelectorAll('nav a').length===9,'nav links');
ok(html.includes('prefers-reduced-motion'),'reduced motion');
ok(html.includes('localStorage'),'localstorage');
ok(html.includes('@media print'),'print css');

// remove samples: runs left 1 (added), shoes left 1
$('removeSamples').click();
ok($('stRuns').textContent==='1','remove samples runs '+$('stRuns').textContent);
ok(!$('shoeRows').textContent.includes('Daily trainer'),'samples shoes gone');
// erase two tap
$('eraseAll').click();ok($('stRuns').textContent==='1','erase armed only');
$('eraseAll').click();ok($('stRuns').textContent==='0','erased');
// no emoji pictographic
ok(!/[\u{1F300}-\u{1FAFF}]/u.test(html),'no emoji');
ok(html.includes('stridekit-hero.webp')&&html.includes('stridekit-flatlay.webp'),'images referenced');
ok(errors.length===0,'errors '+errors.join(';'));
console.log(pass+'/'+(pass+fail)+' passed');
process.exit(fail?1:0);

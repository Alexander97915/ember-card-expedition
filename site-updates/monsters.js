'use strict';
// Encounter members keep separate HP, shields, conditions and logical deadlines.
Object.assign(CAMPAIGN_ENEMIES,{
 gobWarrior:{name:'地精戰士',kind:'gobWarrior',family:'goblin',art:'goblin',weak:['slash','fire','light'],max:54,base:9,shield:3,trait:'近戰：普通近戰攻擊'},
 gobArcher:{name:'地精弓箭手',kind:'gobArcher',family:'goblin',art:'goblin',variant:'archer',weak:['pierce','ice','wind'],max:36,base:5,shield:3,interval:2800,trait:'速射：每 2.8 秒遠程射擊'},
 gobShaman:{name:'地精薩滿',kind:'gobShaman',family:'goblin',art:'goblin',variant:'shaman',weak:['slash','thunder','dark'],max:42,base:5,shield:3,interval:5200,mechanic:'heal',trait:'治療：每第 2 次行動治療受傷的地精同伴 18% 最大生命'},
 gobBomber:{name:'地精炸彈客',kind:'gobBomber',family:'goblin',art:'goblin',variant:'bomber',weak:['pierce','fire','light'],max:38,base:6,shield:2,mechanic:'explode',explosion:8,trait:'死亡爆炸：倒下時對全隊造成 8 傷害，可用護甲抵消'},
 gobKing:{name:'地精王',kind:'gobKing',family:'goblin',art:'boss',variant:'goblin-king',weak:['slash','fire','thunder','dark'],max:170,base:20,shield:6,enrageAt:.5,mechanic:'summon',trait:'號令：每第 3 次行動召喚小地精（最多 2 隻）；半血狂暴'},
 gobMinion:{name:'小地精',kind:'gobMinion',family:'goblin',art:'goblin',weak:['slash','fire','light'],max:18,base:3,shield:2,interval:5500,trait:'援軍：由地精王召喚'},
 slime:{name:'霜晶史萊姆',kind:'slime',family:'slime',art:'slime',weak:['blunt','fire','thunder'],max:86,base:13,shield:4,interval:5200,mechanic:'split',trait:'分裂：死亡後分裂為兩隻小史萊姆'},
 slimeChild:{name:'小史萊姆',kind:'slimeChild',family:'slime',art:'slime',weak:['blunt','fire'],max:20,base:3,shield:2,interval:5500,trait:'分裂體：不再分裂'},
 skeleton:{name:'骷髏衛兵',kind:'skeleton',family:'skeleton',art:'skeleton',weak:['blunt','fire','light'],max:36,base:6,shield:3,interval:5000,trait:'亡骨：法師存活時可能被復活一次'},
 skeletonMage:{name:'骷髏法師',kind:'skeletonMage',family:'skeleton',art:'skeletonMage',weak:['slash','light','thunder'],max:85,base:12,shield:4,interval:5300,mechanic:'revive',trait:'復生：每第 3 次行動復活一名骷髏衛兵；每名衛兵最多一次'},
 vampire:{name:'吸血鬼',kind:'vampire',family:'undead',art:'vampire',weak:['pierce','fire','light'],max:185,base:25,shield:5,interval:4600,mechanic:'lifesteal',trait:'血飲：恢復本次實際扣血傷害的 50%；完全格擋可阻止吸血'}
});
CHAPTERS[0].boss='地精王';CHAPTERS[0].subtitle='十五關遠征：破解地精混編、堡壘守衛與地精王的戰爭號令。';
Object.assign(CAMPAIGN_ENEMIES,{
 gobGuard:{...CAMPAIGN_ENEMIES.knight,name:'重甲地精守衛',family:'goblin',mechanic:'ward',trait:'護衛：每第 3 次行動為存活同伴恢復 1 層弱點護盾'},
 iceAcolyte:{...CAMPAIGN_ENEMIES.frostScout,name:'冰霧祭司',art:'skeletonMage',variant:'',family:'skeleton',mechanic:'ward',trait:'霜壁：每第 3 次行動為同伴恢復 1 層護盾'},
 emberArcher:{...CAMPAIGN_ENEMIES.emberHunter,name:'熔焰弩手',max:95,base:16,interval:3200,enrageAt:0,trait:'烈弩：每 3.2 秒射擊一次'},
 forestCaptain:{...CAMPAIGN_ENEMIES.watcher,name:'灰燼堡壘統領',max:130,base:16,bossPattern:'fortress',trait:'半血重整全體護盾；破陣重擊瞄準最前方的存活隊員，自身護盾剩一半以下時威力降低'},
 boneLord:{...CAMPAIGN_ENEMIES.skeletonMage,name:'亡骨大祭司',max:150,base:15,mechanic:'revive',bossPattern:'bone',trait:'半血召喚衛兵；存活的骷髏衛兵強化亡骨暗潮，減速可降低威力'},
 flameWarden:{...CAMPAIGN_ENEMIES.emberKnight,name:'赤焰典獄長',max:200,base:22,bossPattern:'flame',trait:'半血召喚熔焰弩手；赤焰灼刑命中造成灼燒，減速可降低威力'}
});
for(const [key,pattern,trait] of [
 ['gobKing','war','存活的小地精強化戰爭號令，減速可降低威力'],
 ['frostBoss','frost','半血重整全體護盾；灼燒可降低極寒風暴威力'],
 ['dragon','dragon','半血召喚熔火援軍；25% 生命時進入終焉階段，燼龍吐息加快並強化，減速可降低威力']
]){CAMPAIGN_ENEMIES[key].bossPattern=pattern;CAMPAIGN_ENEMIES[key].trait+='；'+trait}
Object.assign(CAMPAIGN_ENEMIES,{
 forestWolf:{name:'苔影森林狼',kind:'forestWolf',family:'beast',art:'hunter',weak:['pierce','fire','ice'],max:48,base:7,shield:3,interval:3500,mechanic:'pack',attackAttr:'pierce',trait:'群獵：每名其他存活森林狼使傷害 +10%，最多 +20%'},
 venomSpider:{name:'翠毒蜘蛛',kind:'venomSpider',family:'beast',art:'hunter',weak:['slash','fire','light'],max:42,base:5,shield:2,interval:4300,mechanic:'venom',attackAttr:'pierce',trait:'毒牙：造成實際生命傷害後，中毒每秒 1 傷害、持續 4 秒；重複命中刷新，不疊層'},
 frostBat:{name:'霜翼蝙蝠',kind:'frostBat',family:'beast',art:'hunter',weak:['pierce','fire','thunder'],max:55,base:8,shield:3,interval:3000,mechanic:'chill',attackAttr:'ice',trait:'霜爪：造成實際生命傷害後，目標普攻間隔增加 20%，持續 4 秒；重複刷新'},
 iceElemental:{name:'冰晶精靈',kind:'iceElemental',family:'elemental',art:'golem',weak:['blunt','fire','dark'],max:125,base:17,shield:5,interval:5000,mechanic:'crystal',attackAttr:'ice',trait:'結晶：每第 3 次行動恢復自身 2 層弱點護盾（不超過上限），取代攻擊；失衡阻止行動'},
 fireImp:{name:'燭焰小惡魔',kind:'fireImp',family:'fiend',art:'goblin',weak:['pierce','ice','light'],max:70,base:11,shield:3,interval:4000,mechanic:'scorch',attackAttr:'fire',trait:'餘燼：造成實際生命傷害後，灼燒每秒 2 傷害、持續 3 秒；重複刷新，不疊層'},
 lavaHound:{name:'熔岩獵犬',kind:'lavaHound',family:'beast',art:'golem',weak:['pierce','ice','wind'],max:160,base:21,shield:5,interval:4300,enrageAt:.4,attackAttr:'fire',trait:'熔血狂暴：生命 40% 以下，傷害 +20%、攻速 +25%'}
});
// Keep each monster's weakness count; spread counters across chapters and damage types.
const MONSTER_WEAKNESS_BALANCE={
 forestWolf:['pierce','thunder','earth'],venomSpider:['slash','fire','wind'],
 gobBomber:['pierce','dark','light'],gobGuard:['blunt','earth','ice'],
 skeleton:['blunt','ice','light'],frostBat:['pierce','wind','thunder'],
 frostKnight:['blunt','fire','dark'],frostHunter:['pierce','dark','thunder'],
 iceAcolyte:['slash','thunder','wind'],vampire:['pierce','fire','light'],
 gobMinion:['slash','earth','light'],flameWarden:['blunt','ice','dark'],
 gobShaman:['slash','earth','dark'],boneLord:['slash','ice','earth'],
 frostGolem:['blunt','earth','dark'],iceElemental:['blunt','fire','earth'],
 emberGolem:['blunt','earth','wind'],lavaHound:['pierce','earth','wind'],
 emberScout:['slash','ice','earth'],emberArcher:['pierce','earth','wind'],
 emberHunter:['pierce','light','wind'],frostBoss:['blunt','dark','thunder','light']
};
for(const [key,weak] of Object.entries(MONSTER_WEAKNESS_BALANCE))CAMPAIGN_ENEMIES[key].weak=[...weak];
// Stage IDs and saved floors remain unchanged; revise only future encounter composition.
Object.assign(STAGES.find(d=>d.id==='chapter-0-4'),{name:'苔影獸徑',enemy:'forestWolf',adds:['forestWolf','venomSpider'],addScale:.5});
Object.assign(STAGES.find(d=>d.id==='chapter-0-12'),{adds:['gobBomber','hunter'],addScale:.4});
Object.assign(STAGES.find(d=>d.id==='chapter-0-11'),{name:'翠毒混編營',adds:['gobArcher','venomSpider'],addScale:.5});
Object.assign(STAGES.find(d=>d.id==='chapter-1-4'),{name:'霜翼前哨',adds:['skeleton','frostBat'],addScale:.5});
Object.assign(STAGES.find(d=>d.id==='chapter-1-10'),{name:'冰晶護衛隊',enemy:'iceElemental',adds:['frostBat','frostGolem'],addScale:.3});
Object.assign(STAGES.find(d=>d.id==='chapter-1-14'),{name:'冰霧封印室',adds:['skeleton','frostBat'],addScale:.6});
Object.assign(STAGES.find(d=>d.id==='chapter-2-9'),{name:'餘燼混編隊',enemy:'fireImp',adds:['emberGolem','fireImp'],addScale:.4});
Object.assign(STAGES.find(d=>d.id==='chapter-2-12'),{name:'熔火守衛隊',adds:['emberKnight','fireImp'],addScale:.45});
Object.assign(STAGES.find(d=>d.id==='chapter-2-13'),{name:'獄火獸巢',enemy:'lavaHound',adds:['fireImp','emberHunter'],addScale:.35});
for(const [key,control,every,duration] of [['gobShaman','stun',3,1000],['frostBat','freeze',3,1000],['iceAcolyte','freeze',2,1500],['frostBoss','freeze',2,1500]]){
 const e=CAMPAIGN_ENEMIES[key];e.control=control;e.controlEvery=every;e.controlDuration=duration;e.trait+='；每第 '+every+' 次行動若攻擊造成生命傷害，'+(control==='freeze'?'凍結':'暈眩')+' '+duration/1000+' 秒並打斷詠唱';
}
function applyHeroControl(p,key,duration){if(p.hp<=0)return;const now=s.auto.clock,st=p.monsterStatus??={};st[key+'Until']=Math.max(st[key+'Until']||0,now+duration);s.auto.heroAt[p.id]=Math.max(s.auto.heroAt[p.id]||0,st[key+'Until']);
 if(!!heroCasting(p.id))interruptSpellCasting(key==='freeze'?'凍結':'暈眩',p.id);monsterMessage(HEROES[p.id].name+'受到'+(key==='freeze'?'凍結':'暈眩')+' '+duration/1000+' 秒！');
}
function enemyRoster(){return s.enemies?.length?s.enemies:s.enemy?[s.enemy]:[]}
function livingEnemies(){return enemyRoster().filter(e=>e.hp>0)}
function groupedEncounter(){return enemyRoster().length>1}
function withEnemy(e,fn){const old=s.enemy,oldTarget=s.targetEnemyId;s.enemy=e;try{return fn()}finally{s.enemy=s.targetEnemyId!==oldTarget?enemyRoster().find(x=>x.id===s.targetEnemyId)||old:old}}
function enemyAttackDue(e=s.enemy){return groupedEncounter()?e.nextAttack:s.auto.enemyAt}
function setEnemyAttackDue(n,e=s.enemy){e.nextAttack=n;if(!groupedEncounter())s.auto.enemyAt=n}
function delayEnemyAttack(n){setEnemyAttackDue(Math.max(enemyAttackDue()||0,n))}
function monsterMessage(text){s.monsterNotice={text,until:s.auto.clock+4000};log(text)}
function makeEncounterEnemy(key,type,scale=1){const def=CAMPAIGN_ENEMIES[key],id=s.enemyNextId++;recordBestiary(key,'seen');return {...def,id,catalogKey:key,hp:Math.round(def.max*scale),max:Math.round(def.max*scale),base:Math.max(2,Math.round(def.base*scale)),weak:[...def.weak],type,shieldMax:def.shield,broken:false,known:[...(s.discoveries[def.name]||[])],intent:0,target:0,aoe:false,status:{},attackCount:0,noSweep:!['gobKing','dragon','frostBoss','watcher'].includes(key)}}
function beginEncounter(type){s.enemyNextId=1;s.encounterType=type;s.monsterNotice=null;const stage=currentStage(),key=stage.type===type?stage.enemy:type==='首領'?'watcher':type==='精英'?'knight':'gobWarrior';s.enemies=[makeEncounterEnemy(key,type,stage.scale||1),...(stage.type===type?stage.adds||[]:[]).map((k,i)=>makeEncounterEnemy(k,type,stage.addScales?.[i]||stage.addScale||1))];s.enemy=s.enemies[0];s.targetEnemyId=s.enemy.id}
function restoreEncounter(t){if(!t.enemy)return;if(!Array.isArray(t.enemies)||!t.enemies.length)t.enemies=[t.enemy];let selected=t.enemies.find(e=>e.id===t.targetEnemyId)||t.enemies.find(e=>e.id===t.enemy.id)||t.enemies[0];if(selected.id===t.enemy.id)Object.assign(selected,t.enemy);t.enemy=selected;t.enemies.forEach((e,i)=>{const def=Object.values(CAMPAIGN_ENEMIES).find(d=>d.name===e.name);if(def){e.weak=[...def.weak];e.known=(e.known||[]).filter(a=>e.weak.includes(a));if(t.discoveries?.[e.name])t.discoveries[e.name]=t.discoveries[e.name].filter(a=>e.weak.includes(a));}if(def?.bossPattern){e.bossPattern??=def.bossPattern;if(!e.areaBossId)e.trait=def.trait;}if(def?.control){e.control=def.control;e.controlEvery=def.controlEvery;e.controlDuration=def.controlDuration;e.trait=def.trait;}e.id??=i+1;e.status??={};e.attackCount??=0;e.nextAttack??=t.auto?.enemyAt||4800});t.enemyNextId=Math.max(t.enemyNextId||1,...t.enemies.map(e=>e.id+1));t.targetEnemyId=selected.id;t.encounterType??=t.enemy.type}
function selectEnemy(id){if(s.phase!=='battle'||busy||sceneMotion)return;const enemy=livingEnemies().find(e=>e.id===id);if(!enemy)return;s.enemy=enemy;s.targetEnemyId=id;render()}
function ensureEnemyTarget(){if(s.enemy.hp>0)return;const next=livingEnemies()[0];if(next){s.enemy=next;s.targetEnemyId=next.id}}
function spawnEnemy(key){if(livingEnemies().length>=4||enemyRoster().length>=9)return null;const unit=makeEncounterEnemy(key,s.encounterType),factor=s.encounterType==='首領'?2.3:s.encounterType==='精英'?2.2:2;unit.hp=unit.max=Math.round(unit.max*factor);unit.nextAttack=s.auto.clock+(unit.interval||4800);s.enemies.push(unit);withEnemy(unit,()=>planEnemy());return unit}
function hurtByMonsterCore(p,amount,stance=true,label='攻擊'){if(amount>0&&knightEvade(p)){knightStoreDive(p);knightAfterEvade(p);log('獅鷲聖翔：閃避！');recordBattleJournal({kind:'taken',title:'獅鷲聖翔 · 閃避',amount:0,steps:[{label:'飛行閃避',value:'本次傷害 0'}]});return {slot:slotOf(p.id),id:p.id,damage:0,blocked:0,actual:0,heroActual:0,mountActual:0,evaded:true}}amount*=knightEnemyAttackFactor()*priestMitigation(p);const hpBefore=p.hp,armor=gearBonus(p.id,'armor'),stone=mageStoneMitigation(p),guard=knightTauntMitigation(p)*(stance&&buffActive(p,'stance')?.6:1)*(p.id===0&&buffActive(p,'desperationGuard')?.75:1)*(p.id===3&&abilityState(3).knightPath==='guardian'?.8:1);if(buffActive(p,'invulnerable')){recordBattleJournal({kind:'taken',title:(s.enemy?.name||'敵方')+' · '+label+' → '+HEROES[p.id].name,amount:0,steps:[{label:'無敵',value:journalNumber(amount)+' → 0',note:'無敵期間不扣血、不消耗格擋'}]});return {slot:slotOf(p.id),id:p.id,damage:0,blocked:0,actual:0}}const judgment=(p.monsterStatus?.weakUntil>s.auto.clock?1+Math.min(3,p.monsterStatus.weakStacks||1)*.1:1);const gearGuard=(typeof gearBalanceMitigation==='function'?gearBalanceMitigation(p):1)*(typeof frontlineGuard==='function'?frontlineGuard(p):1);const mitigated=Math.ceil(amount*stone*guard*judgment*gearGuard),raw=Math.max(0,mitigated-armor),blocked=Math.min(p.block,raw);let damage=priestDeferredDamage(p,raw-blocked,label);const mountBefore=p.id===3?livingKnightMount():null,mountActual=knightMountAbsorb(p,damage),rescue=priestProtectLethal(p,damage-mountActual) || warriorProtectLethal(p,damage-mountActual) || knightProtectLethal(p,damage-mountActual),heroDamage=rescue.damage,heroActual=Math.min(p.hp,heroDamage),actual=mountActual+heroActual;p.block-=blocked;const gearShieldBroken=blocked>0&&p.block===0;if(typeof mageShieldBroken==='function')mageShieldBroken(p,blocked);p.hp=Math.max(0,p.hp-heroDamage);countBattleStat('taken',actual,p.id);recordBattleJournal({kind:'taken',title:(s.enemy?.name||'敵方')+' · '+label+' → '+HEROES[p.id].name,amount:actual,total:damage,steps:[{label:'來襲傷害',value:label==='普攻'&&s.enemy?.intentFormula?s.enemy.intentFormula:journalNumber(amount),note:label==='普攻'?'基礎 × 群獵 × 0.7 × 範圍係數 × 狂暴；先向上取整':'本次敵方行動的傷害'},{label:'減傷',value:journalNumber(amount)+' × '+stone+' × '+guard+(judgment!==1?' × 審判'+judgment:'')+(gearGuard!==1?' × 裝備減傷'+gearGuard:'')+' → 向上取整 = '+mitigated,note:'岩石型態 ×'+stone+'；防禦／守護路線 ×'+guard},{label:'裝備護甲',value:'max(0, '+mitigated+' − '+armor+') = '+raw},{label:'格擋吸收',value:raw+' − '+blocked+' = '+(raw-blocked)},{label:'坐騎承受',value:journalNumber(mountActual),note:'格擋後先扣坐騎生命，溢出轉由騎士承受'},...(rescue.heal?[{label:'救贖保命',value:(damage-mountActual)+' → '+heroDamage,note:'本體保留 1 HP，扣血後治療；每人每場限一次'}]:[]),{label:'實際扣血',value:'坐騎 '+mountActual+' + 本體 '+heroActual+' = '+actual,note:'剩餘 HP '+p.hp}]});if(rescue.priest)priestRescue(p);else if(rescue.warrior)warriorResolveRescue(p,rescue);else knightResolveRescue(p,rescue);knightMountAfterHurt(p,mountBefore,mountActual);gearAfterHurt(p,gearShieldBroken);if(typeof frontlineHurt==='function')frontlineHurt(p,blocked,mountBefore,mountActual);bloodRageHurt(p,actual,blocked);knightOathAfterEnemyHit(p,actual,blocked,label);knightAfterHurt(p,actual,blocked);if(p.id===0&&p.hp<=0){finishBloodRage(true);clearWarriorExpansion(false);}return {slot:slotOf(p.id),id:p.id,damage,blocked,actual,heroActual,mountActual}}
function resolveEnemyDeaths(){let e;while((e=enemyRoster().find(unit=>unit.hp<=0&&!unit.deathHandled))){if(typeof handleAreaBossDeath==='function'&&handleAreaBossDeath(e))continue;e.deathHandled=true;if(typeof mageBurnDeath==='function')mageBurnDeath(e);warriorEnemyDeath(e);recordBestiary(bestiaryKey(e),'kills');if(typeof regionEnemyDeath==='function')regionEnemyDeath(e);
 if(e.mechanic==='split'){for(let i=0;i<2;i++){const child=spawnEnemy('slimeChild');if(child)child.warriorNoSoul=true;}monsterMessage(e.name+'分裂成兩隻小史萊姆！')}
 if(e.mechanic==='explode'&&!consumeMageRockWall(e.name+' · 死亡爆炸')){if(livingTitan())hurtTitan(e.explosion||8);for(const i of alive())hurtByMonster(s.party[i],e.explosion||8);monsterMessage(e.name+'死亡爆炸！全隊承受 '+(e.explosion||8)+' 傷害（護甲可抵消）。')}
 }if(!alive().length){s.phase='dead';return}if(typeof finishAreaBossDeaths==='function')finishAreaBossDeaths();ensureEnemyTarget()}
const STRATEGIC_BOSS = {
 war: {period:[5,4], name:'戰爭號令', power:65, counter:'減速削弱'},
 fortress: {period:[4,3], name:'破陣重擊', power:135, counter:'護盾剩一半時削弱'},
 bone: {period:[5,4], name:'亡骨暗潮', power:55, counter:'減速削弱'},
 frost: {period:[4,3], name:'極寒風暴', power:65, counter:'灼燒削弱'},
 flame: {period:[5,3], name:'赤焰灼刑', power:85, counter:'減速削弱'},
 dragon: {period:[4,3,2], name:'燼龍吐息', power:90, counter:'減速削弱'}
};
function strategicBossPhase(e){
 if(e.bossPattern==='dragon'&&e.strategicFinalPhase)return 2;
 return e.phaseTwo?1:0;
}
function updateStrategicBossPhase(e){
 if(e.areaBossId||e.bossPattern!=='dragon'||e.strategicFinalPhase||!(e.hp>0&&e.max>0&&e.hp<=e.max*.25))return false;
 e.strategicFinalPhase=true;
 monsterMessage(e.name+'進入終焉階段！');
 return true;
}
function strategicBossIntent(e){
 const config=STRATEGIC_BOSS[e.bossPattern];
 if(!config||e.areaBossId||e.rosterPending||e.regionTelegraph||e.trainingDummy||!e.charging||e.hp<=0)return '';
 const seconds=Math.max(0,Math.ceil(((enemyAttackDue(e)??s.auto.clock)-s.auto.clock)/1000));
 const phase=strategicBossPhase(e)===2?'終焉 · ':'';
 const target=e.bossPattern==='fortress'?'前排':'全隊';
 return '⚠ '+phase+config.name+' · '+seconds+' 秒 · '+target;
}
function strategicBossCounter(e){
 const now=s.auto.clock;
 switch(e.bossPattern){
  case 'frost': return e.status.burnUntil>now?75:100;
  case 'fortress': return e.shieldMax>0&&e.shield*2<=e.shieldMax?75:100;
  case 'war':
  case 'bone': return e.status.slowUntil>now?85:100;
  case 'flame':
  case 'dragon': return e.status.slowUntil>now?80:100;
  default: return 100;
 }
}
function strategicBossAction(e,count){
 const pattern=e.bossPattern,config=STRATEGIC_BOSS[pattern];
 if(!config||e.areaBossId)return false;
 updateStrategicBossPhase(e);
 const phase=strategicBossPhase(e);
 if(!e.charging){
  if(count%config.period[phase]!==0)return false;
  e.charging=true;
  monsterMessage(e.name+'蓄力：'+config.name+'。破盾、暈眩或凍結可打斷，'+config.counter+'。');
  return true;
 }
 e.charging=false;
 const frontOnly=pattern==='fortress';
 if(!frontOnly&&consumeMageRockWall(e.name+' · '+config.name))return true;
 let power=config.power;
 if(pattern==='war'||pattern==='bone'){
  const kind=pattern==='war'?'gobMinion':'skeleton';
  const allies=livingEnemies().filter(ally=>ally.id!==e.id&&ally.kind===kind);
  power+=15*Math.min(2,allies.length);
 }
 if(pattern==='dragon')power+=10*phase;
 const amount=Math.ceil(e.base*power*strategicBossCounter(e)/10000);
 const live=alive(),targets=frontOnly?live.slice(0,1):live;
 if(!frontOnly&&livingTitan())hurtTitan(amount);
 const hits=targets.map(slot=>hurtByMonster(s.party[slot],amount,true,config.name));
 s.auto.specialReactionHits=hits;
 for(const hit of hits){
  const hero=s.party[hit.slot];
  skillAfterHurt(hero,hit.blocked);
  applyMonsterOnHit(e,hero,hit.actual,pattern==='flame');
 }
 monsterMessage(e.name+'施放'+config.name+'！');
 const survivors=alive();
 if(!survivors.length)s.phase='dead';
 else if(s.party[s.selected]?.hp<=0)s.selected=survivors[0];
 return true;
}
function enemySpecialAction(e){if(typeof areaBossSpecialAction==='function'&&areaBossSpecialAction(e))return true;if(typeof regionRosterAction==='function'&&regionRosterAction(e))return true;if(typeof regionSpecialAction==='function'&&regionSpecialAction(e))return true;const count=(e.attackCount||0)+1;
 if(strategicBossAction(e,count))return true;
 if(e.mechanic==='crystal'&&count%3===0){e.shield=Math.min(e.shieldMax,e.shield+2);monsterMessage(e.name+'重新結晶，恢復 2 層護盾。');return true}
 if(e.mechanic==='ward'&&count%3===0){for(const ally of livingEnemies())if(!ally.broken)ally.shield=Math.min(ally.shieldMax,ally.shield+1);monsterMessage(e.name+'展開護盾陣，全體恢復 1 層護盾。');return true}
 if(e.mechanic==='heal'&&count%2===0){const ally=livingEnemies().filter(x=>x.id!==e.id&&x.family==='goblin'&&x.hp<x.max).sort((a,b)=>a.hp/a.max-b.hp/b.max)[0];if(ally){const n=Math.min(ally.max-ally.hp,Math.ceil(ally.max*.18));ally.hp+=n;monsterMessage(e.name+'治療'+ally.name+'，恢復 '+n+' 生命。');return true}}
 if(e.mechanic==='revive'&&count%3===0){const dead=enemyRoster().find(x=>x.kind==='skeleton'&&x.hp<=0&&!(x.revivedOnce));if(dead){dead.hp=Math.ceil(dead.max*.45);dead.shield=dead.shieldMax;dead.broken=false;dead.status={};dead.deathHandled=false;dead.revivedOnce=true;dead.nextAttack=s.auto.clock+5000;monsterMessage(e.name+'復活'+dead.name+'！恢復 45% 生命（僅一次）。');return true}}
 if(e.mechanic==='summon'&&count%3===0&&(e.summons||0)<2){const add=spawnEnemy('gobMinion');if(add){add.warriorNoSoul=true;e.summons=(e.summons||0)+1;monsterMessage('地精王號令！召喚小地精 '+e.summons+' / 2。');return true}}
 return false}
function monsterTurnFinished(e){e.attackCount=(e.attackCount||0)+1;s.auto.enemyCount++;setEnemyAttackDue((e.areaBossState?.pending?.due||e.rosterPending?.due||e.regionTelegraph?.due||s.auto.clock+withEnemy(e,()=>enemyInterval())),e)}
function tickMonsterStatuses(){let changed=tickPartyAilments();for(const e of [...livingEnemies()])withEnemy(e,()=>{const now=s.auto.clock,st=e.status;if(typeof tickRegionEnemy==='function'&&tickRegionEnemy(e))changed=true;if(tickBossPhase(e))changed=true;
 if(e.broken&&st.breakUntil<=now){e.broken=false;e.shield=e.shieldMax;changed=true}
 if(st.slowUntil&&st.slowUntil<=now){st.slow=0;st.slowUntil=0;st.slowStacks=0;changed=true}
 if(e.hp>0&&tickBleed(e))changed=true;if(tickFireStatus(e))changed=true;if(e.hp>0&&tickWindErosion(e))changed=true;
 if(st.burnUntil>=now&&st.burnAt<=now){st.burnAt+=1000;const hpBefore=e.hp,total=Math.floor(st.burnDamage*(e.broken?1.5:1)*knightDuelMultiplier(e,st.burnOwner??2)),n=applyEnemyLifeDamage(e,total);countBattleStat('damage',n,st.burnOwner??2);recordPeriodicDamage(e,st.burnOwner??2,'灼燒',st.burnDamage,total,n,hpBefore,e.broken,(st.burnStacks||1)+' 層的本次合計跳傷');log(e.name+'灼燒 '+n+' 傷害。');changed=true}
 if(e.hp>0&&skillTick().changed)changed=true;
 if(updateStrategicBossPhase(e))changed=true;
 });if(enemyRoster().some(e=>e.hp<=0&&!e.deathHandled)){victory();changed=true}return changed}
function nextReadyEnemy(){return livingEnemies().filter(e=>!e.trainingDummy&&(typeof areaBossCanAct!=='function'||areaBossCanAct(e))&&enemyAttackDue(e)<=s.auto.clock&&!e.broken&&!(Math.max(e.status.stunUntil||0,e.status.freezeUntil||0)>s.auto.clock)).sort((a,b)=>enemyAttackDue(a)-enemyAttackDue(b))[0]}
function interruptBoss(e){if(e.rosterPending){delete e.rosterPending;monsterMessage(e.name+'的蓄力被打斷！');return true;}if(typeof areaBossInterrupt==='function'&&areaBossInterrupt(e))return true;if(e.regionTelegraph){monsterMessage(e.name+'蓄能被打斷！');delete e.regionTelegraph;return true}if(!e.charging)return false;e.charging=false;monsterMessage(e.name+'蓄力被打斷！');return true}
function tickBossPhase(e){if(e.areaBossId&&typeof tickAreaBoss==='function')return tickAreaBoss(e);let changed=false;if(e.charging&&(e.broken||e.status.stunUntil>s.auto.clock||e.status.freezeUntil>s.auto.clock))changed=interruptBoss(e);
 if(!e.bossPattern||e.phaseTwo||e.hp>e.max*.5)return changed;e.phaseTwo=true;
 const pattern=e.bossPattern;
 if(['fortress','frost'].includes(pattern)){for(const ally of livingEnemies())if(!ally.broken)ally.shield=ally.shieldMax;monsterMessage(e.name+'進入第二階段：護盾重整！先削盾，再阻止蓄力。')}
 else if(pattern==='bone'){spawnEnemy('skeleton');monsterMessage(e.name+'第二階段：召喚亡骨衛兵！')}
 else if(pattern==='flame'){spawnEnemy('emberArcher');monsterMessage(e.name+'第二階段：熔焰弩手加入戰鬥！')}
 else if(pattern==='dragon'){spawnEnemy('emberScout');monsterMessage(e.name+'第二階段：召喚熔火援軍；40% 生命以下狂暴！')}
 else{monsterMessage(e.name+'第二階段：戰爭號令！半血後狂暴，注意蓄力大招。')}
 return true}
function monsterRosterHTML(){return `<div class="monster-roster"><div class="monster-roster-heading"><b>敵方 ${livingEnemies().length} 名</b><span>點選戰場上的敵人指定目標 · 全數擊敗才結算</span></div>${s.monsterNotice?.until>s.auto.clock?`<div class="monster-notice" role="status">✦ ${s.monsterNotice.text}</div>`:''}</div>`}
function enemyActionText(e,bossIntent=strategicBossIntent(e)){
 if(e.trainingDummy)return '訓練假人 · 不主動攻擊';
 if(e.hp<=0)return '已擊敗';
 const regionalIntent=typeof regionSkillIntent==='function'?regionSkillIntent(e):'';
 if(regionalIntent)return regionalIntent;
 if(bossIntent)return bossIntent;
 if(e.charging)return '⚠ 蓄力：下次全隊大招';
 if(e.broken)return '失衡';
 return e.aoe?'全隊 '+e.intent+' 傷害':enemyTargetName(e)+' ← '+e.intent;
}
function enemyFormationHTML(){const enemies=enemyRoster().filter(e=>!e.areaPart).filter(e=>e.hp>0||(e.areaBossId&&enemyRoster().some(p=>p.areaOwnerId===e.id&&(p.id===sceneMotion?.enemyId||sceneMotion?.targetHits?.some(h=>h.id===p.id))))||(typeof warriorVFXTargetsEnemy==='function'&&warriorVFXTargetsEnemy(e.id))||(typeof rangerVFXTargetsEnemy==='function'&&rangerVFXTargetsEnemy(e.id))||(typeof mageReplayTargetsEnemy==='function'&&mageReplayTargetsEnemy(e.id))||(typeof enemyDamageNumberActive==='function'&&enemyDamageNumberActive(e.id))||(typeof mageFireEventTargetsEnemy==='function'&&mageFireEventTargetsEnemy(e.id))||(typeof mageSchoolEventTargetsEnemy==='function'&&mageSchoolEventTargetsEnemy(e.id))||e.id===sceneMotion?.enemyId||sceneMotion?.targetHits?.some(h=>h.id===e.id));return `<div class="enemy-formation ${enemies.length===1?'single-enemy':'enemy-pack'}" style="--enemy-count:${enemies.length};--enemy-columns:${enemyFieldColumns(enemies)};--boss-battle-columns:${bossBattleColumns(enemies)}" aria-label="敵方隊伍">${enemies.map(unit=>{const e=typeof warriorExecutionEnemyView==='function'?warriorExecutionEnemyView(unit):unit;const m=sceneMotion,targetHit=m?.targetHits?.find(h=>h.id===e.id),active=m?.enemyId===e.id||!!targetHit,hit=active&&m?.kind==='attack'&&(targetHit?targetHit.damage:m.damage),attack=active&&m?.kind==='hurt',crit=active?(targetHit?.criticalHits??m?.criticalHits??0):0,bossIntent=strategicBossIntent(e);return `<div class="opponent field-enemy ${s.targetEnemyId===e.id?'targeted':''} ${e.hp<=0?'corpse':''} ${hit?'enemy-hit':''} ${attack?'enemy-attack':''}" data-enemy-id="${e.id}" data-execution-target="${typeof warriorExecutionTargets==='function'&&warriorExecutionTargets(e)}" data-rank="${enemyFieldRank(e)}" data-boss-zoom="${bossBattleZoom(e)}" style="--boss-battle-zoom:${bossBattleZoom(e)};--boss-frame-span:${bossBattleFrameSpan(e)};--field-scale:${enemyFieldScale(e)};--field-occupied:${enemyFieldOccupied(e)};--enemy-head-room:${enemyFieldHeadRoom(e)}px"><div class="enemy-overhead"><div class="shield ${e.broken?'broken':''}" aria-label="${e.broken?'BREAK 破韌，受到傷害 ×1.5':'弱點護甲 '+e.shield+'/'+e.shieldMax+'，命中弱點可削減'}"><span class="${e.broken?'break-shield-label':'armor-shield-label'}">${e.broken?ailmentIconHTML('break','break-shield-icon')+'BREAK':enemyArmorIconHTML()+'<b class="enemy-armor-value">'+e.shield+'</b>'}</span><small>${e.broken?'傷害 ×1.5':'護甲'}</small></div><div class="weaknesses">${weaknessHTML(e)}</div></div><button class="enemy-sprite-target" onclick="selectEnemy(${e.id})" ${e.hp<=0||busy||sceneMotion?'disabled':''} aria-label="選取${e.name}${ailmentSummary(e,'enemy')?'，'+ailmentSummary(e,'enemy'):''}">${enemySpriteHTML(e,'field')}${typeof areaBossSpriteFXHTML==='function'?areaBossSpriteFXHTML(e):''}${typeof enemyDamageNumbersHTML==='function'?enemyDamageNumbersHTML(e):''}${typeof warriorEnemyHTML==='function'?warriorEnemyHTML(e):''}${typeof bloodRageEnemyHTML==='function'?bloodRageEnemyHTML(e):''}${typeof mageEnemyVFXHTML==='function'?mageEnemyVFXHTML(e):''}${typeof mageFireEventsHTML==='function'?mageFireEventsHTML(e):''}${typeof mageSchoolEnemyHTML==='function'?mageSchoolEnemyHTML(e):''}${typeof mageReplayEnemyHTML==='function'?mageReplayEnemyHTML(e):''}</button>${active?cardTargetFeedbackHTML(targetHit):''}${active&&!(typeof warriorExecutionPending==='function'&&warriorExecutionPending(e))&&(targetHit?targetHit.newBreak:m?.isBreak)?breakFeedbackHTML():''}<button class="enemy-label" onclick="selectEnemy(${e.id})" ${e.hp<=0||busy||sceneMotion?'disabled':''} aria-pressed="${s.targetEnemyId===e.id}"${bossIntent?` aria-describedby="enemy-intent-${e.id}"`: ''} aria-label="${e.name}，生命 ${e.trainingDummy?'無限':e.hp+'/'+e.max}，${e.trait||'普通攻擊'}"><b>${enemyFieldRank(e)!=='普通'?'<span class="enemy-rank-marker">'+enemyFieldRank(e)+'</span>':''}${e.name}</b>${typeof regionEnemyInfo==='function'?regionEnemyInfo(e):''}<span class="enemy-action" id="enemy-intent-${e.id}"${bossIntent?' data-boss-charge':''}>${enemyActionText(e,bossIntent)}</span><span class="auto-gauge enemy-gauge">${actionGaugeFillHTML('enemy-auto-ready-'+e.id,enemyActionGaugeProgress(e))}</span>${lightningMarkHTML(e)}${e.trainingDummy?'<span class="training-infinite-hp" aria-label="無限生命">∞ 無限生命</span>':healthGaugeHTML('enemy:'+s.floor+':'+e.id,e.hp,e.max)}<small>${e.trainingDummy?'∞':e.hp+' / '+e.max} HP · ${s.targetEnemyId===e.id?'目標':'點選'}</small></button>${typeof areaBossPanelHTML==='function'?areaBossPanelHTML(e):''}</div>`}).join('')}</div>`}
function monsterBattleGuide(){return '<h3>怪物機制與目標</h3><p>各章十五關，包含章中小首領與章末首領。所有敵人在戰場共同顯示；首領半血觸發一次階段轉換，各首領有專屬技能與蓄力週期，預警會顯示剩餘秒數與攻擊範圍。燼龍王在 25% 生命時進入終焉階段。破盾、暈眩或凍結會取消蓄力；冰霜與堡壘首領重整護盾，亡骨／赤焰／燼龍首領召喚援軍。</p><p>點選敵方隊伍中的存活怪物，指定全隊普攻與單體卡牌目標。每隻怪物獨立累積異常狀態、護盾與攻擊時間；全數倒下才發放一次戰利品。地精弓箭手快速射擊，薩滿治療其他地精，炸彈客倒下時全隊爆炸；地精王最多召喚兩隻援軍，半血後狂暴。史萊姆分裂成兩隻不再分裂的小史萊姆。骷髏法師每第 3 次行動可復活一名衛兵，每名衛兵只復活一次。吸血鬼回復實際扣血傷害的一半，護甲與防禦可壓制吸血。治療、召喚與復活會取代該次攻擊，暈眩／失衡可阻止行動。</p>'}

function applyMonsterOnHit(e,p,actual,bossBurn=false){if(actual<=0||p.hp<=0)return;const now=s.auto.clock,st=p.monsterStatus??={};
 if(typeof regionMonsterOnHit==='function')regionMonsterOnHit(e,p,actual);
 if(e.control&&((e.attackCount||0)+1)%(e.controlEvery||1)===0)applyHeroControl(p,e.control,e.controlDuration||1000);
 if(e.mechanic==='venom'||e.mechanic==='scorch'||bossBurn){const key=e.mechanic==='venom'?'poison':'burn',duration=key==='poison'?4000:3000;if(!(st[key+'Until']>now))st[key+'At']=now+1000;st[key+'Until']=now+duration;st[key+'Damage']=key==='poison'?1:2;monsterMessage(HEROES[p.id].name+'受到'+(key==='poison'?'中毒':'灼燒')+'！護甲能抵消後續傷害。')}
 if(e.mechanic==='chill'){const before=heroInterval(p.id);st.chillUntil=now+4000;const after=heroInterval(p.id);s.auto.heroAt[p.id]=now+Math.max(0,s.auto.heroAt[p.id]-now)*after/before;monsterMessage(HEROES[p.id].name+'霜寒：普攻間隔 +20%，持續 4 秒。')}
}
function tickPartyAilments(){let changed=false;const now=s.auto.clock;for(const p of s.party){const st=p.monsterStatus;if(!st)continue;for(const key of ['poison','burn']){if(p.hp>0&&st[key+'Until']>=now&&st[key+'At']<=now){st[key+'At']+=1000;const hit=hurtByMonster(p,st[key+'Damage'],false,key==='poison'?'中毒':'灼燒');log(HEROES[p.id].name+(key==='poison'?'中毒':'灼燒')+'，承受 '+hit.actual+' 傷害。');changed=true}if(st[key+'Until']<now){delete st[key+'Until'];delete st[key+'At'];delete st[key+'Damage'];changed=true}}
 for(const key of ['stun','freeze','weak','thunderMark'])if(st[key+'Until']&&st[key+'Until']<=now){delete st[key+'Until'];changed=true}
 if(st.chillUntil&&st.chillUntil<=now){s.auto.heroAt[p.id]=now+Math.max(0,s.auto.heroAt[p.id]-now)/1.2;delete st.chillUntil;changed=true}}
 if(!alive().length)s.phase='dead';else if(s.party[s.selected]?.hp<=0)s.selected=alive()[0];return changed}
function monsterAilmentTags(p){const st=p.monsterStatus||{},now=s.auto.clock;return [['stun','暈眩'],['freeze','凍結'],['poison','中毒'],['burn','灼燒'],['chill','霜寒 · 普攻間隔 +20%']].filter(([key])=>st[key+'Until']>now).map(([key,name])=>`<small class="buff-tag monster-ailment">${name} · ${Math.ceil((st[key+'Until']-now)/1000)}s</small>`).join('')}

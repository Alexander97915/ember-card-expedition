'use strict';
const assert=require('node:assert/strict');
const {world}=require('../p0-save-recovery/world.cjs');

function battle(key){
 const w=world();
 w.run(`newRun([0,1,2]);startBattle('戰鬥',false);clearFX();
  s.enemy=makeEncounterEnemy('${key}','首領');
  s.enemies=[s.enemy];s.targetEnemyId=s.enemy.id;s.auto.paused=true;
  s.auto.clock=1000;setEnemyAttackDue(4500)`);
 return w;
}

for(const [key,first,second] of [
 ['gobKing',5,4],['forestCaptain',4,3],['boneLord',5,4],
 ['frostBoss',4,3],['flameWarden',5,3],['dragon',4,3]
]){
 const w=battle(key);
 for(const [phaseTwo,period] of [[false,first],[true,second]]){
  w.run(`s.enemy.phaseTwo=${phaseTwo};s.enemy.charging=false;s.enemy.attackCount=0`);
  assert.equal(w.run(`strategicBossAction(s.enemy,${period-1})`),false,key);
  w.run(`s.enemy.attackCount=${period-1};enemyBasic();clearFX()`);
  assert.equal(w.run('s.enemy.charging'),true,key);
  assert.equal(w.run('s.enemy.attackCount'),period,key);
  w.run('s.auto.clock=enemyAttackDue(s.enemy);enemyBasic();clearFX()');
  assert.equal(w.run('s.enemy.charging'),false,key);
 }
}

let w=battle('forestCaptain');
w.run(`s.enemy.charging=true;s.enemy.shieldMax=6;s.enemy.shield=3;
 s.party[0].hp=0;globalThis.hits=[];
 hurtByMonster=(p,n)=>{hits.push([slotOf(p.id),n]);return {slot:slotOf(p.id),actual:n,blocked:0}}`);
assert.match(w.run('enemyFormationHTML()'),/破陣重擊 · 4 秒 · 前排/);
w.run('s.auto.clock=2600;updateAutoHUD()');
assert.equal(w.run("$('enemy-intent-'+s.enemy.id).textContent"),'⚠ 破陣重擊 · 2 秒 · 前排');
w.run('earthState().rockWall=true;enemySpecialAction(s.enemy)');
assert.equal(w.run('JSON.stringify(hits)'), '[[1,17]]', 'only the first living hero takes reduced damage');
assert(w.run('s.auto.earth.rockWall'),'single-target damage does not consume area protection');

w=battle('frostBoss');
w.run('s.enemy.charging=true;s.enemy.status.burnUntil=1500');
assert.equal(w.run('strategicBossCounter(s.enemy)'),75);
w.run('s.auto.clock=1500');
assert.equal(w.run('strategicBossCounter(s.enemy)'),100,'expired burn no longer reduces damage');
w.run('s.enemy.status.freezeUntil=3000;tickMonsterStatuses()');
assert.equal(w.run('s.enemy.charging'),false,'existing freeze logic interrupts the charge');
w.run("s.enemy.charging=true;earthState().rockWall=true;globalThis.before=totalHP();enemySpecialAction(s.enemy)");
assert(w.run('before===totalHP()&&!s.auto.earth.rockWall&&s.auto.specialReactionHits.length===0'));

w=battle('gobKing');
w.run(`s.enemy.base=100;s.enemy.charging=true;s.enemies.push(
 ...[1,2,3].map(()=>makeEncounterEnemy('gobMinion','首領')));
 globalThis.hits=[];hurtByMonster=(p,n)=>{hits.push(n);return {slot:slotOf(p.id),actual:n,blocked:0}};
 enemySpecialAction(s.enemy)`);
assert.equal(w.run('JSON.stringify(hits)'), '[95,95,95]', 'reinforcements add power up to the cap');
w.run('hits.length=0;s.enemy.charging=true;s.enemy.status.slowUntil=1500;enemySpecialAction(s.enemy)');
assert.equal(w.run('JSON.stringify(hits)'), '[81,81,81]');

w=battle('flameWarden');
w.run(`s.enemy.charging=true;
 hurtByMonster=p=>({slot:slotOf(p.id),actual:p.id===0?0:1,blocked:0});
 enemySpecialAction(s.enemy)`);
assert.equal(w.run('s.party[0].monsterStatus?.burnUntil'),undefined,'a fully blocked hit does not burn');
assert(w.run('s.party.slice(1).every(p=>p.monsterStatus.burnAt===2000&&p.monsterStatus.burnUntil===4000&&p.monsterStatus.burnDamage===2)'));

w=battle('dragon');
w.run('s.enemy.max=100;s.enemy.hp=26;s.enemy.phaseTwo=true;save()');
const oldSave=w.stored['ember-v3'];
w=world({'ember-v3':oldSave});
assert.equal(w.run('s.enemy.strategicFinalPhase'),undefined);
w.run('s.enemy.hp=25;tickMonsterStatuses();s.enemy.hp=80;save()');
assert(w.run('s.enemy.strategicFinalPhase'));
w=world({'ember-v3':w.stored['ember-v3']});
assert.equal(w.run('strategicBossPhase(s.enemy)'),2,'healing and save restoration preserve the final phase');
w.run('s.enemy.base=100;s.enemy.attackCount=1;enemyBasic();clearFX()');
assert.match(w.run('enemyActionText(s.enemy)'),/終焉 · 燼龍吐息/);
w.run(`globalThis.hits=[];hurtByMonster=(p,n)=>{hits.push(n);return {slot:slotOf(p.id),actual:n,blocked:0}};
 s.enemy.status.slowUntil=s.auto.clock+1000;enemySpecialAction(s.enemy)`);
assert.equal(w.run('JSON.stringify(hits)'), '[88,88,88]','slow also works in the final phase');

w=battle('dragon');
w.run(`s.enemy.areaBossId=Object.keys(AREA_BOSSES)[0];s.enemy.hp=Math.floor(s.enemy.max/4);
 s.enemy.charging=true`);
assert.equal(w.run('updateStrategicBossPhase(s.enemy)'),false);
assert.equal(w.run('strategicBossIntent(s.enemy)'),'');
assert(w.run('enemySpecialAction(s.enemy)&&!!s.enemy.areaBossState.pending'),'regional routing still wins');

console.log('PASS Boss strategy: six charge cycles, HUD countdown, targeting, counters, interruptions, v3 saves and regional isolation');

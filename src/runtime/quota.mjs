export function createQuota({dailyLimit=100,clientLimit=40,concurrency=4,clock=()=>new Date()}={}) {
 let day='',total=0,active=0;const counts=new Map();
 return {acquire(client){const today=clock().toISOString().slice(0,10);if(today!==day){day=today;total=0;counts.clear()}
 if(total>=dailyLimit||(counts.get(client)||0)>=clientLimit||active>=concurrency)return null;
 total++;active++;counts.set(client,(counts.get(client)||0)+1);let released=false;
 return ()=>{if(!released){released=true;active--}}},snapshot(){return {total,active}}};
}

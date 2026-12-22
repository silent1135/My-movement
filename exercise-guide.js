/* 动一点 V2.4 — Unified 2D FK/IK exercise animation engine & teaching-card metadata (40 exercises). */
(function(){
'use strict';

// ============================================================
// 1. Metadata & teaching-card definitions (all 40 exercises)
// ============================================================
const info={
dbrow:['Dumbbell Row','哑铃＋稳固凳','背部','肩带稳定、肘朝髋部','轻重量找背阔肌|顶端停1秒|缓慢下放2–3秒|小幅加重量','坐姿划船','cabrow','拉起呼气，下放吸气'],
dbreverse:['Bent-over Reverse Fly','轻哑铃','肩后侧／上背','手臂像打开翅膀','轻重量小幅|控制顶端|全舒适幅度|小幅加重量','俯卧 W 举','pronew','展开呼气，回落吸气'],
pronew:['Prone W Raise','瑜伽垫','上背及肩胛','肩胛轻向后、颈放松','徒手小幅|顶端停1秒|顶端停2秒|轻阻力（动作稳定后）','俯身反向飞鸟','dbreverse','轻抬呼气，放下吸气'],
lat:['Lat Pulldown','高位下拉机','背部','肩不耸，肘沿身体向下','最轻档熟悉|底端停1秒|缓回2–3秒|小幅加重量','单臂哑铃划船','dbrow','拉下呼气，回升吸气'],
cabrow:['Seated Cable Row','坐姿划船机','背部','不靠后仰借力','最轻档熟悉|收肘停1秒|慢放回|小幅加重量','单臂哑铃划船','dbrow','拉回呼气，前伸吸气'],
facepull:['Cable Face Pull','滑轮＋绳索','肩后侧／上背','拉向脸两侧、前臂自然转动','最轻档|末端轻停|控制回程|小幅加重量','俯卧 W 举','pronew','拉绳呼气，回程吸气'],
deadbug:['Dead Bug','瑜伽垫','腹部／核心','保持肋骨、骨盆稳定','仅交替脚跟点地|对侧手脚伸展|手脚慢速伸展|延长停留（保持腰稳定）','鸟狗式','bird','伸展时呼气，收回吸气'],
plank:['Forearm Plank','瑜伽垫','腹部／核心','头、肩、髋保持一线','屈膝支撑10–20秒|常规支撑20秒|逐步增加5秒|延长到舒适时长，质量优先','死虫式','deadbug','持续自然呼吸，不憋气'],
bird:['Bird Dog','瑜伽垫','核心／臀部','伸长身体而不是抬高腰','单独伸手或腿|对侧手脚伸展|末端停2秒|缓慢回程，保持骨盆稳定','死虫式','deadbug','伸出呼气，收回吸气'],
pallof:['Pallof Press','滑轮／弹力带','腹部抗旋转','绳索从身体侧面拉，双手向胸口正前方推','低阻力短幅|正常幅度|伸直停2秒|小幅加阻力','死虫式','deadbug','推远呼气，收回吸气'],
crunch:['Machine Crunch','卷腹机','腹部','肋骨向骨盆靠近','最轻档小幅|正常幅度|缓缓还原|小幅加重量','死虫式','deadbug','卷腹呼气，回程吸气'],
floorpress:['Dumbbell Floor Press','哑铃＋瑜伽垫','胸部／上臂后侧','上臂受控接触地面','轻哑铃|下端短停|慢下放2–3秒|小幅加重量','上斜俯卧撑','inclinepush','推起呼气，下放吸气'],
inclinepush:['Incline Push-up','墙／稳固高凳','胸部／上臂后侧','身体保持直线','墙面俯卧撑|高凳俯卧撑|逐渐降低支撑高度|慢速低支撑俯卧撑','哑铃地板卧推','floorpress','推离呼气，下降吸气'],
squeeze:['Dumbbell Squeeze Press','轻哑铃＋瑜伽垫','胸部','哑铃轻夹、手腕保持直','轻重量保持轻夹|顶端停1秒|慢下放|小幅加重量','哑铃地板卧推','floorpress','推起呼气，下放吸气'],
chestpress:['Machine Chest Press','推胸机','胸部／上臂后侧','肩保持稳，推向胸前','最轻档熟悉|受控正常幅度|慢回程|小幅加重量','哑铃地板卧推','floorpress','推起呼气，回程吸气'],
inclinedb:['Incline Dumbbell Press','可调凳＋哑铃','上胸／上臂后侧','肘在手腕下、坐稳','轻哑铃|稳定全幅|慢下放|小幅加重量（需要时请人协助）','哑铃地板卧推','floorpress','推起呼气，下放吸气'],
pecdeck:['Pec Deck Fly','蝴蝶机','胸部','像抱树，肩前不挤压','最轻档小幅|受控正常幅度|合拢停1秒|小幅加重量','哑铃夹胸推举','squeeze','合拢呼气，展开吸气'],
glute:['Glute Bridge','瑜伽垫','臀大肌／大腿后侧','先稳住肋骨骨盆，再抬髋','普通臀桥|顶峰停2秒臀桥|弹力带臀桥（膝部轻外撑）|轻负重臀桥','椅子坐站','chair','抬髋呼气，下放吸气'],
goblet:['Goblet Squat','哑铃','臀部／大腿前侧','脚掌踩稳、膝盖随脚尖','徒手椅子坐站|轻重量杯式深蹲|受控舒适幅度|小幅加重量','椅子坐站','chair','站起呼气，下蹲吸气'],
dbhinge:['Romanian Deadlift','哑铃','臀部／大腿后侧','髋向后折、哑铃贴腿','徒手髋铰链|轻重量短幅|慢速下放|小幅加重量','臀桥','glute','站直呼气，下放吸气'],
clamshell:['Clamshell','瑜伽垫／弹力带','臀部外侧','双脚贴合、骨盆不翻','徒手小幅|顶端停2秒|轻弹力带|逐步加阻力','坐姿髋外展','abduct','打开呼气，合拢吸气'],
calf:['Standing Calf Raise','墙／稳固支撑','小腿后侧','脚跟竖直向上','扶墙双脚提踵|顶端暂停|双脚慢降|轻负重双脚提踵','踝泵','ankle','抬脚跟呼气，落下吸气'],
hipthrust:['Machine Hip Thrust','臀推机','臀部','肩部支撑、髋向上','臀桥熟悉|最轻档臀推|顶端停1秒|小幅加重量','臀桥','glute','伸髋呼气，下放吸气'],
legpress:['Leg Press','腿举机','大腿前侧／臀部','骨盆贴稳、膝跟脚尖','最轻档小幅|舒适全幅|慢速回程|小幅加重量','椅子坐站','chair','推开呼气，屈膝吸气'],
abduct:['Seated Hip Abduction','髋外展机','臀部外侧','骨盆保持稳定','最轻档|外展顶端停1秒|慢回程|小幅加重量','蚌式开合','clamshell','打开呼气，合拢吸气'],
legcurl:['Seated Leg Curl','坐姿腿弯举机','大腿后侧','踏垫对准、髋不抬','最轻档|末端短停|缓慢伸膝|小幅加重量','哑铃罗马尼亚硬拉','dbhinge','屈膝呼气，伸膝吸气'],
dbshoulder:['Seated Dumbbell Shoulder Press','哑铃＋椅子','肩部／上臂后侧','手腕在肘上、腰不顶','徒手推举|轻哑铃|慢下放|小幅加重量','器械肩推','machinepress','推起呼气，下放吸气'],
lateral:['Dumbbell Lateral Raise','轻哑铃','肩外侧','手肘先带动','徒手小幅|轻哑铃|慢速回落|小幅加重量','轻重量肩推','dbshoulder','抬起呼气，下放吸气'],
curl:['Dumbbell Curl','哑铃','上臂前侧','固定上臂，只屈肘','轻哑铃|顶峰停1秒|慢下放|小幅加重量','轻重量交替弯举','curl','弯举呼气，下放吸气'],
triceps:['Lying Dumbbell Triceps Extension','轻哑铃＋瑜伽垫','上臂后侧','保持上臂位置，控制肘关节','徒手熟悉屈伸|轻哑铃|慢速下降|小幅加重量','绳索三头下压','pushdown','伸肘呼气，屈肘吸气'],
machinepress:['Machine Shoulder Press','肩推机','肩部／上臂后侧','背部稳定、不过伸','最轻档|舒适幅度|慢放2–3秒|小幅加重量','坐姿哑铃肩推','dbshoulder','上推呼气，下放吸气'],
reversepec:['Reverse Pec Deck','反向飞鸟机','肩后侧／上背','肩部舒展、缓慢打开','最轻档小幅|舒适幅度|末端短停|小幅加重量','俯身哑铃反向飞鸟','dbreverse','打开呼气，合拢吸气'],
pushdown:['Cable Triceps Pushdown','滑轮＋绳索','上臂后侧','肘贴近身侧','最轻档|伸肘停1秒|慢回程|小幅加重量','仰卧哑铃臂屈伸','triceps','下压呼气，回升吸气'],
walk3:['Movement Break','无需器械','全身活动','轻松走动，按需暂停','','轻松散步','rest','自然呼吸'],
ankle:['Ankle Pumps','椅子／瑜伽垫','小腿／踝关节','脚尖上下交替，腿部放松','','站姿提踵（能安全站立时）','calf','自然呼吸'],
posture:['Comfortable Sitting','稳固椅子','坐姿与活动习惯','常换姿势，不强迫僵直','','起身活动','walk3','自然呼吸'],
chair:['Sit to Stand','稳固无轮椅子','臀部／大腿前侧','脚踩实，臀部和腿一起发力','扶手协助坐站|徒手坐站|轻触椅面再起|轻负重（稳定无痛后）','杯式深蹲','goblet','站起呼气，坐下吸气'],
walk20:['Enjoyable Aerobic Activity','按活动选择','全身活动','选择舒服的方式、循序渐进','','轻松散步','rest','自然呼吸，以能说话的强度为参考'],
badminton:['Badminton','球拍／场地','全身活动','先热身、从轻松对打开始','','快走','walk20','自然呼吸'],
rest:['Easy Walk','无需器械','全身活动','放松走动，不追求速度','','起身活动','walk3','自然呼吸']
};

const extras={
chair:{muscle:'臀大肌、股四头肌',cue:'双脚踩实，膝盖朝脚尖方向',setup:'选择靠墙的稳定椅子，双脚自然分开坐在椅面前部。',finish:'躯干稍前倾，双脚推地站起，再控制髋膝弯曲坐下。',error:'向后跌坐、膝明显内扣、屏气。',reps:8},
walk20:{muscle:'下肢及心肺',cue:'选择喜欢的活动，保持舒适强度',setup:'选择平整安全的路线或场地，先轻松活动。',finish:'按自己的节奏快走、骑车或跳舞，感到吃力就适当减速。',error:'突然提高强度、忍痛继续、强求时长。'},
badminton:{muscle:'全身协调、心肺',cue:'轻松步伐，保持落地稳定',setup:'先轻松走动、活动关节，检查鞋和场地。',finish:'从轻松对打开始，按需休息，结束后放松。',error:'冷身直接冲刺、强行急停或跳跃、带痛硬撑。'},
rest:{muscle:'下肢及全身活动',cue:'以舒服为主，速度不重要',setup:'选平整路面，穿舒适鞋。',finish:'自然步行，按需要停下来休息。',error:'把恢复活动变成高强度训练。'}
};

const groups={
walk3:'whole',walk20:'whole',badminton:'whole',rest:'whole',posture:'whole'
};

const cycles={
lat:['坐稳压腿，双臂上伸','屈肘下拉，横杆走胸前','拉至上胸附近，肩放松','缓慢伸肘回放'],
pronew:['额头垫稳，双臂摆成 W','轻抬双手和肘','肩胛轻收，颈部放松','慢慢落回垫面'],
dbreverse:['双脚站稳，屈髋俯身','双臂向两侧打开成 T 形','肩胛轻收，停稳一瞬','缓慢控回胸前下方'],
glute:['脚掌踩稳，肩背贴垫','呼气抬髋','肩、髋、膝接近一线','吸气，控制落髋'],
goblet:['哑铃贴胸','屈髋屈膝下蹲','脚跟踩稳，膝随脚尖','推地起身'],
dbhinge:['双膝微屈','髋后移，哑铃贴腿','大腿后侧有牵拉感即可','伸髋站直'],
inclinepush:['双手撑稳','屈肘靠近支撑面','保持躯干成线','推回起点'],
plank:['肘在肩下，前臂向前','脚趾撑地，轻轻吸气','缓慢呼气，腰不下沉','继续保持，自然呼吸'],
posture:['双脚落地','肩颈放松','自然换姿势','双脚重新踩稳'],
ankle:['勾起脚尖','脚踝缓慢转动','向下绷脚','再勾起脚尖'],
triceps:['上臂保持稳定','伸肘推起','手腕保持自然','屈肘，控制回落'],
legpress:['脚掌贴紧踏板','双脚推开','留一点屈膝余量','控制回程，骨盆贴稳'],
pallof:['侧对拉力，握把靠胸','向胸口正前方推','保持躯干朝前','慢慢收回，再换方向'],
crunch:['坐稳，调整肩垫','肋骨向骨盆靠近','腹部收紧','慢回中立'],
clamshell:['双膝弯曲，髋部上下叠放','保持脚跟相贴，抬上侧膝','骨盆不向后翻','缓慢合膝'],
chair:['坐稳，双脚踩实','稍向前倾，推地','双脚站稳','屈髋屈膝坐回椅面'],
hipthrust:['上背靠稳，髋垫固定','脚掌推地，伸髋','肋骨收住，避免挺腰','髋部缓慢下落']
};

const alternating=['deadbug','bird','dbrow','pallof','clamshell'];

function stageLabels(id){
 if(id==='deadbug'||id==='bird')return ['预备','右臂＋左腿伸展','保持骨盆稳定','回中','预备换侧','左臂＋右腿伸展','保持骨盆稳定','回中'];
 if(['walk3','walk20','rest'].includes(id))return ['左脚迈出','重心前移','右脚迈出','自然交替'];
 if(id==='dbrow')return ['右手持铃','肘拉向髋','肩不过度上提','慢放回起点','换左手持铃','肘拉向髋','躯干保持稳定','慢放回起点'];
 const list=cycles[id]||['准备',info[id][3],'短暂停稳','控制还原'];
 return alternating.includes(id)?[...list,...list.map(s=>'换侧 · '+s)]:list;
}

// ============================================================
// 2. Unified 2D FK/IK Skeleton & Studio Renderer (viewBox 320x200)
// ============================================================
const FLOOR_Y=172, TORSO=52, UPPER_ARM=30, FOREARM=28, THIGH=40, SHIN=38, ANKLE_H=7;

const C={
 skin:'#f4c09c', skinFar:'#d89878', ink:'#7a4c3f',
 hair:'#322c43', hairSheen:'#5d4f6e',
 top:'#197c83', topDark:'#125f66', topSeam:'#5eb3b5', topStroke:'#144e55',
 pant:'#2b4368', pantFar:'#1f314e', pantSeam:'#6584ae', pantStroke:'#16263f',
 shoe:'#f7f9fc', shoeSole:'#cfdbe6', shoeTrim:'#197c83', shoeHeel:'#2b4368',
 steel:'#53677d', steelLt:'#98aec3', rubber:'#26374b',
 pad:'#384e68', padTop:'#5d7693',
 mat:'#9cb2c7', matTop:'#d9e4ee',
 towel:'#ffffff', towelShade:'#dce5ef',
 arrow:'#128a7e', orange:'#f97316', tealPin:'#0d9488'
};

const n=x=>Number(x.toFixed(1));
const xy=p=>n(p[0])+' '+n(p[1]);
const add=(a,b,k=1)=>[a[0]+b[0]*k,a[1]+b[1]*k];
const sub=(a,b)=>[a[0]-b[0],a[1]-b[1]];
const norm=v=>{const l=Math.hypot(v[0],v[1])||1;return [v[0]/l,v[1]/l];};
const perp=(a,b)=>{const d=sub(b,a),l=Math.hypot(d[0],d[1])||1;return [-d[1]/l,d[0]/l];};
const mix=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];
const lerp=(a,b,t)=>a+(b-a)*t;
const rad=d=>d*Math.PI/180;
const fk=(o,deg,len)=>[o[0]+len*Math.cos(rad(deg)),o[1]+len*Math.sin(rad(deg))];

function solveIK(root,target,L1,L2,bendSign=1){
 const dx=target[0]-root[0],dy=target[1]-root[1];
 const rawD=Math.hypot(dx,dy)||1e-4;
 const d=Math.max(Math.abs(L1-L2)+0.5,Math.min(L1+L2-0.15,rawD));
 const base=Math.atan2(dy,dx);
 const cosA=Math.max(-1,Math.min(1,(L1*L1+d*d-L2*L2)/(2*L1*d)));
 const ang=base+bendSign*Math.acos(cosA);
 return [root[0]+L1*Math.cos(ang),root[1]+L1*Math.sin(ang)];
}

const line=(a,b,c,w=2,ex='')=>`<path d="M${xy(a)} L${xy(b)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" fill="none" ${ex}/>`;
const ell=(c,rx,ry,f,s='none',sw=0,rot=0,op='')=>`<ellipse cx="${n(c[0])}" cy="${n(c[1])}" rx="${n(rx)}" ry="${n(ry)}" fill="${f}" stroke="${s}" stroke-width="${sw}"${rot?` transform="rotate(${n(rot)} ${n(c[0])} ${n(c[1])})"`:''}${op?` opacity="${n(op)}"`:''}/>`;
const rr=(x,y,w,h,f,rx=3,s='none',sw=0)=>`<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" rx="${n(rx)}" fill="${f}" stroke="${s}" stroke-width="${sw}"/>`;

function drawLimb(a,b,r1,r2,fill,stroke,seam=''){
 const v=perp(a,b),m=mix(a,b,0.48),rm=(r1+r2)*0.52;
 const p0=add(a,v,r1),p1=add(m,v,rm*1.06),p2=add(b,v,r2),p3=add(b,v,-r2),p4=add(m,v,-rm*0.98),p5=add(a,v,-r1);
 const d=`M${xy(p0)} Q${xy(p1)} ${xy(p2)} Q${xy(add(b,norm(sub(b,a)),r2*0.95))} ${xy(p3)} Q${xy(p4)} ${xy(p5)} Q${xy(add(a,norm(sub(a,b)),r1*0.85))} ${xy(p0)} Z`;
 let out=`<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="0.9" stroke-linejoin="round"/>`;
 if(seam)out+=line(add(mix(a,b,0.14),v,r1*0.4),add(mix(a,b,0.84),v,r2*0.32),seam,1.15,'opacity="0.7"');
 return out;
}

function drawArm(sh,el,wr,far=false,fist=true,sleeveFrac=0.34,cuffColor=''){
 const skin=far?C.skinFar:C.skin,seam=far?'#b97e61':'#dc9b78';
 let out=drawLimb(sh,el,5.8,4.4,skin,C.ink,seam);
 out+=ell(sh,6.1,6.1,skin,C.ink,0.8);
 out+=drawLimb(el,wr,4.2,3.1,skin,C.ink,seam);
 out+=ell(el,3.7,3.7,skin);
 if(sleeveFrac>0){
  out+=drawLimb(sh,mix(sh,el,sleeveFrac),6.9,6.2,far?C.topDark:C.top,C.topStroke,far?'':C.topSeam);
 }
 if(cuffColor){
  const wv=mix(el,wr,0.88);
  out+=drawLimb(wv,wr,3.8,3.6,cuffColor,'#134e4a');
 }
 if(fist){
  out+=ell(wr,4.2,3.9,skin,C.ink,0.85);
  out+=line(add(wr,[-1.4,-1]),add(wr,[1.4,-1]),C.ink,0.65,'opacity="0.52"');
 }
 return out;
}

function drawShoe(ankle,facing,grounded=true,footAngleDeg=0,cuffColor=''){
 const base=grounded?0:footAngleDeg;
 let out=`<g transform="translate(${xy(ankle)}) rotate(${n(base)}) scale(${facing} 1)">
  <path d="M-8 1.5 Q-9 -4.5 -3 -5.5 L2 -5 Q6 -1 12.5 0.2 Q16 1 15.8 4.8 Q15.5 6.8 13.5 7 L-7.5 7 Q-9.8 6.8 -9.5 4.2 Z" fill="${C.shoe}" stroke="${C.pantStroke}" stroke-width="0.9"/>
  <path d="M-9.3 4.6 L15.7 4.6 Q15.6 6.8 13.5 7 L-7.5 7 Q-9.6 6.8 -9.3 4.6 Z" fill="${C.shoeSole}" stroke="${C.pantStroke}" stroke-width="0.65"/>
  <path d="M-8 1.5 Q-8.5 -4.2 -3 -5.2 L-1.5 1.8 Z" fill="${C.shoeHeel}" opacity="0.92"/>
  <path d="M-1 -1.2 Q4 0.5 9.2 2.2" stroke="${C.shoeTrim}" stroke-width="1.6" fill="none" stroke-linecap="round"/>
  <path d="M1 -3.8 L4.2 -2.6 M2.6 -2.2 L5.8 -1" stroke="${C.pantStroke}" stroke-width="0.85" stroke-linecap="round"/>
 </g>`;
 if(cuffColor)out+=ell(ankle,4.9,4.2,cuffColor,'#134e4a',0.7);
 return out;
}

function drawFrontShoe(ankle,spread=0,cuffColor=''){
 let out=`<g transform="translate(${n(ankle[0]+spread)} ${n(ankle[1])})">
  <path d="M-6.5 1 Q-7.2 -4.8 0 -5.6 Q7.2 -4.8 6.5 1 Q8.4 3.2 7.5 6.2 Q6.5 7.4 0 7.4 Q-6.5 7.4 -7.5 6.2 Q-8.4 3.2 -6.5 1 Z" fill="${C.shoe}" stroke="${C.pantStroke}" stroke-width="0.9"/>
  <path d="M-7.5 4.4 L7.5 4.4 Q7.4 7 0 7.4 Q-7.4 7 -7.5 4.4 Z" fill="${C.shoeSole}" stroke="${C.pantStroke}" stroke-width="0.65"/>
  <path d="M-3.5 -2.2 L3.5 -2.2 M-4 -0.3 L4 -0.3" stroke="${C.shoeTrim}" stroke-width="1.3" stroke-linecap="round"/>
 </g>`;
 if(cuffColor)out+=ell(ankle,5,3.5,cuffColor,'#134e4a',0.7);
 return out;
}

function drawLeg(hip,knee,ankle,facing,far=false,grounded=true,footAngleDeg=0,quadG=0,hamG=0,calfG=0,mgId='',cuffColor=''){
 const pant=far?C.pantFar:C.pant,seam=far?'#456085':C.pantSeam;
 let out=drawLimb(hip,knee,9.4,6.1,pant,C.pantStroke,seam);
 out+=ell(knee,5.7,5.7,pant);
 out+=drawLimb(knee,ankle,5.7,3.6,pant,C.pantStroke,seam);
 if(mgId&&quadG>0){
  const v=perp(hip,knee),s=facing;
  out+=line(add(mix(hip,knee,0.22),v,-5*s),add(mix(hip,knee,0.78),v,-3.6*s),`url(#${mgId})`,5.6,`opacity="${n(quadG)}"`);
 }
 if(mgId&&hamG>0){
  const v=perp(hip,knee),s=facing;
  out+=line(add(mix(hip,knee,0.22),v,5*s),add(mix(hip,knee,0.8),v,3.4*s),`url(#${mgId})`,5.6,`opacity="${n(hamG)}"`);
 }
 if(mgId&&calfG>0){
  const v=perp(knee,ankle),s=facing;
  out+=line(add(mix(knee,ankle,0.16),v,4*s),add(mix(knee,ankle,0.72),v,2.8*s),`url(#${mgId})`,4.8,`opacity="${n(calfG)}"`);
 }
 out+=drawShoe(ankle,facing,grounded,footAngleDeg,cuffColor);
 return out;
}

function drawTorso(hip,sh,facing,spot=null,mgId=''){
 const u=norm(sub(sh,hip));
 const f=[u[1]*-facing,u[0]*facing],b=[-f[0],-f[1]];
 const waist=mix(hip,sh,0.34),chest=mix(hip,sh,0.76),hipTop=mix(hip,sh,0.16);
 const sBack=add(sh,b,9),sFront=add(sh,f,8.5),cBack=add(chest,b,8.6),cFront=add(chest,f,12);
 const wBack=add(waist,b,7.5),wFront=add(waist,f,8.1),hTopBack=add(hipTop,b,9.6),hTopFront=add(hipTop,f,8.1);
 let out=ell(hip,10.2,9.3,C.pant,C.pantStroke,0.9);
 const d=`M${xy(sFront)} Q${xy(add(sFront,u,3))} ${xy(sBack)} Q${xy(cBack)} ${xy(wBack)} L${xy(hTopBack)} Q${xy(add(hipTop,b,1))} ${xy(hTopFront)} Q${xy(wFront)} ${xy(cFront)} Z`;
 out+=`<path d="${d}" fill="${C.top}" stroke="${C.topStroke}" stroke-width="0.95" stroke-linejoin="round"/>`;
 out+=line(add(mix(hipTop,waist,0.28),b,8.8),add(mix(hipTop,waist,0.28),f,7.9),C.topDark,2.2,'opacity="0.7"');
 out+=line(add(mix(sh,hipTop,0.22),f,2.4),add(mix(sh,hipTop,0.78),f,1.4),C.topSeam,1.3,'opacity="0.7"');
 if(spot&&mgId&&spot.alpha>0){
  const rot=Math.atan2(u[0],-u[1])*180/Math.PI;
  if(spot.zone==='upper-back')out+=ell(add(chest,b,6),9.5,5.2,`url(#${mgId})`,'none',0,rot,spot.alpha);
  else if(spot.zone==='lats')out+=ell(add(mix(waist,chest,0.52),b,4.6),7,11.2,`url(#${mgId})`,'none',0,rot,spot.alpha);
  else if(spot.zone==='chest')out+=ell(add(chest,f,7.8),6.6,9.2,`url(#${mgId})`,'none',0,rot,spot.alpha);
  else if(spot.zone==='abs')out+=ell(add(mix(hipTop,chest,0.5),f,6.8),5.8,11,`url(#${mgId})`,'none',0,rot,spot.alpha);
  else if(spot.zone==='glute')out+=ell(add(hip,b,6.6),8.4,7.4,`url(#${mgId})`,'none',0,rot,spot.alpha);
 }
 return out;
}

function drawHead(sh,hip,facing,tiltDeg=0,offset=16.2){
 const u=norm(sub(sh,hip));
 const h=add(sh,u,offset);
 const theta=Math.atan2(u[0],-u[1])*180/Math.PI;
 const neck=drawLimb(add(sh,u,-1),add(sh,u,8),4.3,3.7,C.skin,C.ink);
 const head=`<g transform="translate(${xy(h)}) rotate(${n(theta)}) scale(${facing} 1) rotate(${n(tiltDeg)})">
  <ellipse cx="-10.6" cy="-4.4" rx="6" ry="5.5" fill="${C.hair}"/>
  <path d="M-13.2 -6.8 Q-10.4 -10.2 -6.4 -7.2" stroke="${C.hairSheen}" stroke-width="1.2" fill="none" stroke-linecap="round"/>
  <ellipse cx="-7" cy="-3.4" rx="1.6" ry="3.1" fill="${C.top}" transform="rotate(-18 -7 -3.4)"/>
  <path d="M-8.6 -2 C-8.8 -10.6 5.1 -12.2 8.6 -4.4 C9.6 -2.2 10.4 -0.8 11.9 0.5 Q12.3 1.2 10.6 2.1 L9.5 2.7 Q9.6 6.6 6.7 9 C3.4 11.2 -4.4 10.4 -7.6 5.4 Z" fill="${C.skin}" stroke="${C.ink}" stroke-width="0.9" stroke-linejoin="round"/>
  <path d="M-9.3 1.8 C-11.2 -7.8 -5.4 -12.6 3.1 -11.6 C8.3 -11 10 -6.6 9 -3.7 C6.6 -7 2.2 -7.2 -1.3 -5.6 C-3.1 -3.1 -3.1 -0.5 -4.1 3.1 C-6.2 3.3 -8 3 -9.3 1.8 Z" fill="${C.hair}"/>
  <path d="M-6 -7.4 Q0 -11 6.2 -7.8" stroke="${C.hairSheen}" stroke-width="1.15" fill="none" stroke-linecap="round"/>
  <ellipse cx="-2.7" cy="1.7" rx="1.8" ry="2.6" fill="${C.skin}" stroke="${C.ink}" stroke-width="0.7"/>
  <path d="M4.1 -2.3 Q6 -3.5 8.1 -2.5" stroke="${C.hair}" stroke-width="1.05" fill="none" stroke-linecap="round"/>
  <ellipse cx="6.1" cy="-0.4" rx="0.95" ry="1.1" fill="${C.hair}"/>
  <path d="M6.2 5.4 Q8 6 9.2 5" stroke="#a66256" stroke-width="1" fill="none" stroke-linecap="round"/>
  <ellipse cx="4.5" cy="3.1" rx="1.9" ry="1" fill="#e9937e" opacity="0.36"/>
 </g>`;
 return neck+head;
}

function drawFrontHead(cx,cy,back=false,lookDown=false){
 if(back){
  return `<g transform="translate(${n(cx)} ${n(cy)})">
   ${rr(-4.2,9,8.4,10,C.skin,3,C.ink,0.8)}
   <ellipse cx="0" cy="-1" rx="11.2" ry="12.2" fill="${C.hair}"/>
   <circle cx="0" cy="-8.5" r="5.6" fill="${C.hair}"/>
   <path d="M-5.5 -10 Q0 -13.5 5.5 -10" stroke="${C.hairSheen}" stroke-width="1.3" fill="none" stroke-linecap="round"/>
   <ellipse cx="0" cy="-5.2" rx="4.2" ry="1.7" fill="${C.top}"/>
   <path d="M-8 0 Q-7 -8 0 -8 Q7 -8 8 0" stroke="${C.hairSheen}" stroke-width="1.1" fill="none" opacity="0.6" stroke-linecap="round"/>
  </g>`;
 }
 const ey=lookDown?2.2:0.4;
 return `<g transform="translate(${n(cx)} ${n(cy)})">
  ${rr(-4.2,8,8.4,10,C.skin,3,C.ink,0.8)}
  <ellipse cx="0" cy="-9.5" rx="5.5" ry="4.8" fill="${C.hair}"/>
  <ellipse cx="-10.8" cy="0.6" rx="2.1" ry="3.1" fill="${C.skin}" stroke="${C.ink}" stroke-width="0.75"/>
  <ellipse cx="10.8" cy="0.6" rx="2.1" ry="3.1" fill="${C.skin}" stroke="${C.ink}" stroke-width="0.75"/>
  <path d="M-10.4 -1.5 C-10.8 -11.5 10.8 -11.5 10.4 -1.5 C10.4 6.5 5.5 11.4 0 11.4 C-5.5 11.4 -10.4 6.5 -10.4 -1.5 Z" fill="${C.skin}" stroke="${C.ink}" stroke-width="0.9"/>
  <path d="M-10.8 -0.8 C-11.8 -11.6 -5.5 -13.4 0 -13.2 C5.5 -13.4 11.8 -11.6 10.8 -0.8 C9.2 -5.8 5.2 -6.8 1.5 -5.8 C-1.8 -4.8 -4.8 -5.4 -7.5 -3.6 C-9.2 -2.5 -10 -1.5 -10.8 -0.8 Z" fill="${C.hair}"/>
  <path d="M-6.2 -9 Q0 -12.6 6.2 -9" stroke="${C.hairSheen}" stroke-width="1.2" fill="none" stroke-linecap="round"/>
  <path d="M-6.4 ${n(ey-2.5)} Q-4 ${n(ey-3.8)} -1.8 ${n(ey-2.5)} M1.8 ${n(ey-2.5)} Q4 ${n(ey-3.8)} 6.4 ${n(ey-2.5)}" stroke="${C.hair}" stroke-width="1" fill="none" stroke-linecap="round"/>
  <ellipse cx="-4.1" cy="${n(ey)}" rx="1.1" ry="${lookDown?0.7:1.2}" fill="${C.hair}"/>
  <ellipse cx="4.1" cy="${n(ey)}" rx="1.1" ry="${lookDown?0.7:1.2}" fill="${C.hair}"/>
  <path d="M-2.2 ${n(ey+5.5)} Q0 ${n(ey+6.8)} 2.2 ${n(ey+5.5)}" stroke="#a66256" stroke-width="1" fill="none" stroke-linecap="round"/>
  <ellipse cx="-6.2" cy="${n(ey+3)}" rx="1.9" ry="1" fill="#e9937e" opacity="0.34"/>
  <ellipse cx="6.2" cy="${n(ey+3)}" rx="1.9" ry="1" fill="#e9937e" opacity="0.34"/>
 </g>`;
}

function drawDumbbell(p,deg=0,scale=1){
 return `<g transform="translate(${xy(p)}) rotate(${n(deg)}) scale(${scale})">
  ${rr(-8,-1.6,16,3.2,'#7d92a6',1,C.rubber,0.6)}
  ${rr(-11.5,-5.8,5.2,11.6,C.rubber,1.8,'#192433',0.7)}
  ${rr(6.3,-5.8,5.2,11.6,C.rubber,1.8,'#192433',0.7)}
  ${line([-9.5,-3.5],[-9.5,3.5],C.steelLt,1.15,'opacity="0.65"')}
  ${line([8.3,-3.5],[8.3,3.5],C.steelLt,1.15,'opacity="0.65"')}
 </g>`;
}

function drawMat(x=30,w=260){
 return rr(x,FLOOR_Y-4,w,6,C.mat,2.5,C.steel,0.8)+line([x+3,FLOOR_Y-2.5],[x+w-3,FLOOR_Y-2.5],C.matTop,2);
}

function drawWeightStack(x,baseY,liftPx=0,bottomPlates=3,movingPlates=4){
 let out='';
 out+=line([x+9,26],[x+9,baseY],C.steelLt,2.1);
 out+=line([x+27,26],[x+27,baseY],C.steelLt,2.1);
 for(let i=0;i<bottomPlates;i++)out+=rr(x,baseY-7-i*7,36,5.5,C.pad,1,C.rubber,0.7);
 const liftY=baseY-bottomPlates*7-10-liftPx;
 for(let i=0;i<movingPlates;i++)out+=rr(x,liftY-i*7,36,5.5,i===0?C.top:C.rubber,1,'#192433',0.7);
 return {html:out,pinTop:liftY-movingPlates*7+3,centerX:x+18};
}

function drawCableTower(x,pulleyY,liftPx=0,topY=24){
 let out=rr(x-20,FLOOR_Y-7,74,7,C.rubber,2.5);
 out+=line([x,topY],[x,FLOOR_Y-4],C.steel,6);
 out+=line([x,topY],[x+46,topY],C.steel,5);
 const st=drawWeightStack(x+11,FLOOR_Y-7,liftPx,3,4);
 out+=st.html;
 out+=line([st.centerX,topY+2],[st.centerX,st.pinTop],C.rubber,1.3);
 out+=ell([st.centerX,topY+2],4.5,4.5,C.steel,C.rubber,1);
 out+=ell([x,topY+2],4.5,4.5,C.steel,C.rubber,1);
 out+=ell([x,pulleyY],5.5,5.5,C.steel,C.rubber,1)+ell([x,pulleyY],2,2,C.steelLt);
 return out;
}

function drawArrow(arId,d,both=false){
 return `<path d="${d}" fill="none" stroke="${C.arrow}" stroke-width="2.1" stroke-linecap="round"${both?` marker-start="url(#${arId}s)"`:''} marker-end="url(#${arId})"/>`;
}

function drawFrontTorso(cx,shY,hipY,shHalf=24,hipHalf=18,waistHalf=15.5,back=false,spot=null,mgId=''){
 const waistY=lerp(shY,hipY,0.62);
 const d=`M${n(cx-shHalf)} ${n(shY)} Q${n(cx)} ${n(shY-5)} ${n(cx+shHalf)} ${n(shY)} Q${n(cx+shHalf-4)} ${n(lerp(shY,waistY,0.55))} ${n(cx+waistHalf)} ${n(waistY)} L${n(cx+hipHalf-1)} ${n(hipY-6)} Q${n(cx)} ${n(hipY-1)} ${n(cx-hipHalf+1)} ${n(hipY-6)} L${n(cx-waistHalf)} ${n(waistY)} Q${n(cx-shHalf+4)} ${n(lerp(shY,waistY,0.55))} ${n(cx-shHalf)} ${n(shY)} Z`;
 let out=`<path d="M${n(cx-hipHalf)} ${n(hipY-8)} Q${n(cx-hipHalf-4)} ${n(hipY+12)} ${n(cx-hipHalf+2)} ${n(hipY+18)} L${n(cx+hipHalf-2)} ${n(hipY+18)} Q${n(cx+hipHalf+4)} ${n(hipY+12)} ${n(cx+hipHalf)} ${n(hipY-8)} Z" fill="${C.pant}" stroke="${C.pantStroke}" stroke-width="0.9"/>`;
 out+=`<path d="${d}" fill="${back?C.topDark:C.top}" stroke="${C.topStroke}" stroke-width="0.95" stroke-linejoin="round"/>`;
 if(!back){
  out+=line([cx-10,shY+16],[cx-2,shY+17],C.topDark,1.2,'opacity="0.5"');
  out+=line([cx+10,shY+16],[cx+2,shY+17],C.topDark,1.2,'opacity="0.5"');
 }else{
  out+=line([cx,shY+6],[cx,hipY-10],C.topStroke,1,'opacity="0.45"');
 }
 if(spot&&mgId&&spot.alpha>0){
  if(spot.zone==='lats-bilat'){
   out+=ell([cx-13,shY+22],6.8,13,`url(#${mgId})`,'none',0,12,spot.alpha);
   out+=ell([cx+13,shY+22],6.8,13,`url(#${mgId})`,'none',0,-12,spot.alpha);
  }else if(spot.zone==='rear-bilat'){
   out+=ell([cx-14,shY+12],9.5,5.8,`url(#${mgId})`,'none',0,-12,spot.alpha);
   out+=ell([cx+14,shY+12],9.5,5.8,`url(#${mgId})`,'none',0,12,spot.alpha);
  }else if(spot.zone==='chest-bilat'){
   out+=ell([cx-11,shY+14],8.8,6.5,`url(#${mgId})`,'none',0,0,spot.alpha);
   out+=ell([cx+11,shY+14],8.8,6.5,`url(#${mgId})`,'none',0,0,spot.alpha);
  }else if(spot.zone==='delt-bilat'){
   out+=ell([cx-shHalf,shY+3],7.8,7.2,`url(#${mgId})`,'none',0,0,spot.alpha);
   out+=ell([cx+shHalf,shY+3],7.8,7.2,`url(#${mgId})`,'none',0,0,spot.alpha);
  }else if(spot.zone==='obliques'){
   out+=ell([cx-12,waistY-2],5.5,10,`url(#${mgId})`,'none',0,0,spot.alpha);
   out+=ell([cx+12,waistY-2],5.5,10,`url(#${mgId})`,'none',0,0,spot.alpha);
  }else if(spot.zone==='glute-med-bilat'){
   out+=ell([cx-hipHalf+1,hipY+4],7.5,8.5,`url(#${mgId})`,'none',0,0,spot.alpha);
   out+=ell([cx+hipHalf-1,hipY+4],7.5,8.5,`url(#${mgId})`,'none',0,0,spot.alpha);
  }
 }
 return out;
}

function shell(id,art,label,shadowX=160,shadowRx=72,showFloor=true){
 const bgId='bg-'+id,mgId='mg-'+id,arId='ar-'+id;
 return `<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${label}">
  <defs>
   <linearGradient id="${bgId}" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#f8fafc"/><stop offset="100%" stop-color="#eaf0f6"/></linearGradient>
   <linearGradient id="${mgId}" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#ff8a65"/><stop offset="100%" stop-color="#e53935"/></linearGradient>
   <marker id="${arId}" markerWidth="7" markerHeight="7" refX="5.5" refY="3.5" orient="auto"><path d="M0 0.5 L6.2 3.5 L0 6.5 Z" fill="${C.arrow}"/></marker>
   <marker id="${arId}s" markerWidth="7" markerHeight="7" refX="1.2" refY="3.5" orient="auto"><path d="M6.2 0.5 L0 3.5 L6.2 6.5 Z" fill="${C.arrow}"/></marker>
  </defs>
  <rect x="0" y="0" width="320" height="200" rx="12" fill="url(#${bgId})"/>
  ${showFloor?`<line x1="18" y1="${FLOOR_Y}" x2="302" y2="${FLOOR_Y}" stroke="#c6d3e1" stroke-width="1.6" stroke-linecap="round"/><ellipse cx="${shadowX}" cy="${FLOOR_Y+2}" rx="${shadowRx}" ry="4.5" fill="#d3dee9" opacity="0.85"/>`:''}
  ${art}
 </svg>`;
}

// ============================================================
// 3. All 40 Exercise Pose Renderers
// ============================================================
const P={

// --- BACK (6) ---
dbrow(t,other,mgId,arId){
 const facing=-1,hip=[186,93],sh=fk(hip,-148,TORSO),hipF=add(hip,[-6,-3]),shF=add(sh,[-4,-3]);
 const ankleN=[212,FLOOR_Y-ANKLE_H],kneeN=solveIK(hip,ankleN,THIGH,SHIN,+1);
 const kneeF=[148,108],ankleF=[184,110];
 const handF=[114,112],elF=solveIK(shF,handF,UPPER_ARM,FOREARM,+1);
 const wrN=mix([sh[0]+2,sh[1]+55],[hip[0]-14,hip[1]+9],t);
 const elN=solveIK(sh,wrN,UPPER_ARM,FOREARM,-1);
 const g=0.24+0.64*t;
 let art='';
 // Flat bench
 art+=rr(88,113,86,9,C.pad,3,C.rubber,0.8)+rr(90,114,82,2.5,C.padTop,1.2);
 art+=line([100,122],[100,FLOOR_Y-2],C.steel,5)+line([162,122],[162,FLOOR_Y-2],C.steel,5);
 // Far braced leg & arm
 art+=drawLeg(hipF,kneeF,ankleF,facing,true,false,10);
 art+=drawArm(shF,elF,handF,true);
 // Spine-aligned head
 art+=drawHead(sh,hip,facing,5);
 // Torso
 art+=drawTorso(hip,sh,facing,{zone:'lats',alpha:g},mgId);
 // Near grounded leg
 art+=drawLeg(hip,kneeN,ankleN,facing,false,true);
 // Near pulling arm & dumbbell
 art+=drawArm(sh,elN,wrN,false)+drawDumbbell(wrN,0,1);
 art+=drawArrow(arId,`M${n(sh[0]-2)} ${n(sh[1]+46)} Q${n(sh[0]+14)} ${n(sh[1]+40)} ${n(hip[0]-22)} ${n(hip[1]+16)}`);
 if(other)art=`<g transform="translate(320 0) scale(-1 1)">${art}</g>`;
 return {art,shadowX:158,shadowRx:86};
},

// FRONT BENT-OVER VIEW — bilateral arms open symmetrically left/right like a wide T / 十字架!
dbreverse(t,other,mgId,arId){
 const cx=160,hipY=110,shY=82;
 const footL=[138,FLOOR_Y-ANKLE_H],footR=[182,FLOOR_Y-ANKLE_H];
 const kneeL=[135,139],kneeR=[185,139];
 const hipL=[144,hipY+4],hipR=[176,hipY+4];
 const shL=[cx-29,shY+2],shR=[cx+29,shY+2];
 // Arms sweep symmetrically along circular arcs from hanging down to wide T (十字架)
 const lUpper=lerp(82,188,t),lFore=lerp(86,174,t);
 const rUpper=lerp(98,-8,t),rFore=lerp(94,6,t);
 const elL=fk(shL,lUpper,UPPER_ARM),wrL=fk(elL,lFore,FOREARM);
 const elR=fk(shR,rUpper,UPPER_ARM),wrR=fk(elR,rFore,FOREARM);
 const g=0.24+0.64*t;
 let art='';
 // Grounded legs (behind foreshortened torso)
 art+=drawLeg(hipL,kneeL,footL,1,true,true).replace(drawShoe(footL,1,true),'')+drawFrontShoe(footL,-1);
 art+=drawLeg(hipR,kneeR,footR,1,true,true).replace(drawShoe(footR,1,true),'')+drawFrontShoe(footR,1);
 // Subtle back glute/hip rounding peeking above bent-over waist
 art+=ell([cx,hipY+1],22,12,C.pantFar,C.pantStroke,0.8);
 // Foreshortened bent-over torso
 const torsoD=`M${cx-32} ${shY+4} Q${cx} ${shY-10} ${cx+32} ${shY+4} Q${cx+24} ${hipY-4} ${cx+18} ${hipY+8} Q${cx} ${hipY+14} ${cx-18} ${hipY+8} Q${cx-24} ${hipY-4} ${cx-32} ${shY+4} Z`;
 art+=`<path d="${torsoD}" fill="${C.top}" stroke="${C.topStroke}" stroke-width="0.95" stroke-linejoin="round"/>`;
 art+=line([cx,shY-4],[cx,hipY+6],C.topDark,1.2,'opacity="0.45"');
 // Rear-delt / upper-back bilateral highlight
 art+=ell([cx-24,shY+4],10,6.8,`url(#${mgId})`,'none',0,-10,g);
 art+=ell([cx+24,shY+4],10,6.8,`url(#${mgId})`,'none',0,10,g);
 art+=ell([cx,shY+8],16,5.5,`url(#${mgId})`,'none',0,0,g*0.65);
 // Head centered, gazing calmly down toward mat
 art+=drawFrontHead(cx,63,false,true);
 // Symmetric T-opening arms + dumbbells
 art+=drawArm(shL,elL,wrL,false)+drawDumbbell(wrL,lerp(90,18,t),0.95);
 art+=drawArm(shR,elR,wrR,false)+drawDumbbell(wrR,lerp(90,-18,t),0.95);
 // Symmetric outward wing arrows
 art+=drawArrow(arId,`M120 132 Q80 120 72 90`);
 art+=drawArrow(arId,`M200 132 Q240 120 248 90`);
 return {art,shadowX:160,shadowRx:60};
},

pronew(t,other,mgId,arId){
 const cx=160,lift=6*t;
 const g=0.25+0.64*t;
 let art='';
 // Top-down full yoga mat
 art+=rr(52,22,216,158,C.mat,10,C.steel,1)+rr(58,28,204,146,C.matTop,7);
 // Folded towel
 art+=rr(134,32,52,26,C.towel,5,C.steelLt,0.8)+line([138,45],[182,45],C.towelShade,1.5);
 // Legs extending downward
 art+=drawLimb([cx-12,130],[cx-14,170],10,7,C.pant,C.pantStroke,C.pantSeam);
 art+=drawLimb([cx+12,130],[cx+14,170],10,7,C.pant,C.pantStroke,C.pantSeam);
 art+=ell([cx-14,173],6.5,5,C.shoe,C.pantStroke,0.8);
 art+=ell([cx+14,173],6.5,5,C.shoe,C.pantStroke,0.8);
 // Hips & shorts
 art+=ell([cx,128],22,12,C.pant,C.pantStroke,0.9);
 // Arm cast shadow (shows lifting height off mat!)
 const shL=[cx-26,76],shR=[cx+26,76];
 const elL=[lerp(108,113,t),lerp(104,97,t)],wrL=[lerp(90,94,t),lerp(72,62,t)];
 const elR=[lerp(212,207,t),lerp(104,97,t)],wrR=[lerp(230,226,t),lerp(72,62,t)];
 const shadowOp=0.14+0.26*t;
 art+=line(add(elL,[2,lift+3]),add(wrL,[2,lift+3]),'#6e839a',9,`opacity="${n(shadowOp)}"`);
 art+=line(add(elR,[-2,lift+3]),add(wrR,[-2,lift+3]),'#6e839a',9,`opacity="${n(shadowOp)}"`);
 // Back torso facing viewer
 art+=drawFrontTorso(cx,74,126,27,18,17,true,{zone:'rear-bilat',alpha:g},mgId);
 // Head resting face-down on towel
 art+=drawFrontHead(cx,49,true);
 // W-shaped arms
 art+=drawArm(shL,elL,wrL,false)+drawArm(shR,elR,wrR,false);
 // Scapular squeeze arrows
 art+=drawArrow(arId,`M106 88 L122 86`);
 art+=drawArrow(arId,`M214 88 L198 86`);
 return {art,showFloor:false};
},

lat(t,other,mgId,arId){
 const cx=150,hipY=118,shY=74;
 const stackLift=26*t;
 const barY=lerp(28,67,t);
 const barL=[cx-48,barY],barR=[cx+48,barY];
 const shL=[cx-25,shY+2],shR=[cx+25,shY+2];
 const elL=solveIK(shL,barL,UPPER_ARM,FOREARM,-1);
 const elR=solveIK(shR,barR,UPPER_ARM,FOREARM,+1);
 const g=0.25+0.64*t;
 let art='';
 // Tower + synced weight stack on right
 art+=line([cx,16],[cx,FLOOR_Y-4],C.steel,6)+line([cx,16],[250,16],C.steel,5);
 art+=line([246,16],[246,FLOOR_Y-4],C.steel,5);
 const st=drawWeightStack(228,FLOOR_Y-7,stackLift,3,4);
 art+=st.html+line([st.centerX,18],[st.centerX,st.pinTop],C.rubber,1.3);
 art+=ell([st.centerX,18],4,4,C.steel,C.rubber,1)+ell([cx,18],4.5,4.5,C.steel,C.rubber,1);
 // Overhead cable straight to wide bar center
 art+=line([cx,18],[cx,barY],C.rubber,1.6);
 // Seat & thigh pad
 art+=rr(cx-26,125,52,8,C.pad,3,C.rubber,0.8)+line([cx,133],[cx,FLOOR_Y-2],C.steel,6);
 art+=rr(cx-30,113,18,7,C.rubber,3)+rr(cx+12,113,18,7,C.rubber,3);
 // Seated legs (back view)
 art+=drawFrontShoe([cx-22,FLOOR_Y-ANKLE_H])+drawFrontShoe([cx+22,FLOOR_Y-ANKLE_H]);
 art+=drawLimb([cx-18,125],[cx-22,163],7.5,5,C.pantFar,C.pantStroke);
 art+=drawLimb([cx+18,125],[cx+22,163],7.5,5,C.pantFar,C.pantStroke);
 // Wide lat bar
 art+=`<path d="M${cx-58} ${n(barY+6)} L${cx-44} ${n(barY)} L${cx+44} ${n(barY)} L${cx+58} ${n(barY+6)}" stroke="${C.rubber}" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
 // Back torso with bilateral lat glow
 art+=drawFrontTorso(cx,shY,hipY,25,18,16,true,{zone:'lats-bilat',alpha:g},mgId);
 // Head (back view)
 art+=drawFrontHead(cx,53,true);
 // Pulling arms (2-Bone IK)
 art+=drawArm(shL,elL,barL,false)+drawArm(shR,elR,barR,false);
 // Downward elbow arrows
 art+=drawArrow(arId,`M${cx-58} 48 L${cx-54} 84`);
 art+=drawArrow(arId,`M${cx+58} 48 L${cx+54} 84`);
 return {art,shadowX:176,shadowRx:90};
},

cabrow(t,other,mgId,arId){
 const facing=1,pulleyX=244,pulleyY=98,stackLift=26*t;
 const hip=[94,120],hipF=add(hip,[5,-3]);
 const sh=fk(hip,lerp(-76,-94,t),TORSO),shF=add(sh,[4,-3]);
 const ankleN=[171,134],ankleF=[165,131];
 const kneeN=solveIK(hip,ankleN,THIGH,SHIN,-1),kneeF=solveIK(hipF,ankleF,THIGH,SHIN,-1);
 const wrN=[lerp(sh[0]+46,hip[0]+19,t),lerp(96,102,t)];
 const elN=solveIK(sh,wrN,UPPER_ARM,FOREARM,+1);
 const wrF=add(wrN,[4,-2]),elF=solveIK(shF,wrF,UPPER_ARM,FOREARM,+1);
 const g=0.25+0.64*t;
 let art=drawCableTower(pulleyX,pulleyY,stackLift,24);
 art+=rr(64,130,88,9,C.pad,3,C.rubber,0.8)+rr(66,131,84,2.5,C.padTop,1.2);
 art+=line([76,139],[76,FLOOR_Y-2],C.steel,5)+line([140,139],[140,FLOOR_Y-2],C.steel,5);
 art+=line([150,150],[228,150],C.steel,4.5)+line([181,118],[190,150],C.rubber,7)+line([179,118],[188,150],C.steelLt,1.8);
 art+=line([pulleyX,pulleyY],wrN,C.rubber,1.6)+line([pulleyX,pulleyY],wrN,C.steelLt,0.7,'opacity="0.7"');
 art+=line([wrN[0],wrN[1]-7],[wrN[0],wrN[1]+7],C.rubber,3.2);
 art+=drawLeg(hipF,kneeF,ankleF,facing,true,false,-72)+drawArm(shF,elF,wrF,true);
 art+=drawHead(sh,hip,facing,3);
 art+=drawTorso(hip,sh,facing,{zone:'lats',alpha:g},mgId);
 art+=drawLeg(hip,kneeN,ankleN,facing,false,false,-72)+drawArm(sh,elN,wrN,false);
 art+=drawArrow(arId,`M${n(wrN[0]+18)} 82 L${n(wrN[0]-22)} 82`);
 return {art,shadowX:152,shadowRx:108};
},

facepull(t,other,mgId,arId){
 const facing=1,pulleyX=244,pulleyY=56,stackLift=24*t;
 const hip=[112,92],hipF=add(hip,[4,-2]);
 const sh=fk(hip,lerp(-84,-95,t),TORSO),shF=add(sh,[4,-3]);
 const ankleN=[126,FLOOR_Y-ANKLE_H],ankleF=[94,FLOOR_Y-ANKLE_H];
 const kneeN=solveIK(hip,ankleN,THIGH,SHIN,-1),kneeF=solveIK(hipF,ankleF,THIGH,SHIN,-1);
 const wrN=[lerp(sh[0]+48,sh[0]+14,t),lerp(56,36,t)];
 const elN=solveIK(sh,wrN,UPPER_ARM,FOREARM,+1);
 const wrF=add(wrN,[5,-3]),elF=solveIK(shF,wrF,UPPER_ARM,FOREARM,+1);
 const g=0.25+0.64*t;
 let art=drawCableTower(pulleyX,pulleyY,stackLift,20);
 art+=line([pulleyX,pulleyY],wrN,C.rubber,1.6);
 art+=line(wrN,add(wrN,[0,10]),C.rubber,3.5)+ell(add(wrN,[0,11]),3.2,3.2,C.top);
 art+=drawLeg(hipF,kneeF,ankleF,facing,true,true)+drawArm(shF,elF,wrF,true);
 art+=drawHead(sh,hip,facing,2);
 art+=drawTorso(hip,sh,facing,{zone:'upper-back',alpha:g},mgId);
 art+=ell(add(sh,[-2,-1]),6,5.5,`url(#${mgId})`,'none',0,0,g);
 art+=drawLeg(hip,kneeN,ankleN,facing,false,true)+drawArm(sh,elN,wrN,false);
 art+=drawArrow(arId,`M${n(wrN[0]+20)} 36 L${n(wrN[0]-18)} 28`);
 return {art,shadowX:154,shadowRx:96};
},

// --- CORE (5) ---
deadbug(t,other,mgId,arId){
 const facing=1,hip=[176,149],sh=[124,149],hipF=add(hip,[6,-6]),shF=add(sh,[5,-5]);
 // Pair A moves when !other; Pair B moves when other (opposite arm + leg)
 const extA=other?0:t,extB=other?t:0;
 const nearArmDeg=lerp(-90,-170,extA),nearElDeg=lerp(-90,-170,extA);
 const elN=fk(sh,nearArmDeg,UPPER_ARM),wrN=fk(elN,nearElDeg,FOREARM);
 const farArmDeg=lerp(-90,-170,extB),farElDeg=lerp(-90,-170,extB);
 const elF=fk(shF,farArmDeg,UPPER_ARM),wrF=fk(elF,farElDeg,FOREARM);
 const nearThighDeg=lerp(-90,-26,extB),nearShinDeg=lerp(0,-10,extB);
 const kneeN=fk(hip,nearThighDeg,THIGH),ankleN=fk(kneeN,nearShinDeg,SHIN);
 const farThighDeg=lerp(-90,-26,extA),farShinDeg=lerp(0,-10,extA);
 const kneeF=fk(hipF,farThighDeg,THIGH),ankleF=fk(kneeF,farShinDeg,SHIN);
 const cuffNearArm=!other?C.tealPin:'',cuffNearLeg=other?C.tealPin:'';
 const cuffFarArm=other?C.tealPin:'',cuffFarLeg=!other?C.tealPin:'';
 const g=0.25+0.64*t;
 let art=drawMat(36,254);
 art+=drawLeg(hipF,kneeF,ankleF,facing,true,false,-70,0,0,0,'',cuffFarLeg);
 art+=drawArm(shF,elF,wrF,true,true,0.34,cuffFarArm);
 art+=drawHead(sh,hip,facing,6);
 art+=drawTorso(hip,sh,facing,{zone:'abs',alpha:g},mgId);
 art+=drawLeg(hip,kneeN,ankleN,facing,false,false,-70,0,0,0,'',cuffNearLeg);
 art+=drawArm(sh,elN,wrN,false,true,0.34,cuffNearArm);
 art+=drawArrow(arId,`M108 92 Q78 96 66 126`);
 art+=drawArrow(arId,`M228 106 Q256 112 268 134`);
 return {art,shadowX:154,shadowRx:96};
},

plank(t,other,mgId,arId){
 const facing=-1,sh=[104,107-Math.sin(t*Math.PI)*2],ankle=[244,160];
 const hip=mix(sh,ankle,0.46),knee=mix(hip,ankle,0.52);
 const el=[104,158],wr=[68,158];
 const elF=[114,155],wrF=[78,155];
 const g=0.35+0.45*(0.5+0.5*Math.sin(t*Math.PI*2));
 let art=drawMat(42,236);
 // Far arm & leg
 art+=drawArm(add(sh,[6,-4]),elF,wrF,true,true,0.34);
 art+=drawLeg(add(hip,[5,-3]),add(knee,[4,-2]),add(ankle,[-6,-3]),facing,true,false,-62);
 // Straight-line alignment dashed guide
 art+=line(add(sh,[-22,-18]),add(ankle,[0,-10]),C.arrow,1.3,'stroke-dasharray="4 3" opacity="0.65"');
 // Right-angle elbow guide
 art+=`<path d="M104 128 V158 H90" fill="none" stroke="#fff" stroke-width="1.6" opacity="0.85"/>`;
 // Spine-aligned head gazing softly down
 art+=drawHead(sh,hip,facing,5);
 // Torso with steady core glow
 art+=drawTorso(hip,sh,facing,{zone:'abs',alpha:g},mgId);
 // Near leg & forearm
 art+=drawLeg(hip,knee,ankle,facing,false,false,-62);
 art+=drawArm(sh,el,wr,false,true,0.34);
 return {art,shadowX:158,shadowRx:104};
},

bird(t,other,mgId,arId){
 const facing=1,hip=[122,102],sh=[174,102],hipF=add(hip,[-5,-4]),shF=add(sh,[-5,-4]);
 const extA=other?0:t,extB=other?t:0;
 // Active arm extends forward; opposite leg extends straight back
 const nearEl=fk(sh,lerp(90,0,extA),UPPER_ARM),nearWr=fk(nearEl,lerp(90,0,extA),FOREARM);
 const farEl=fk(shF,lerp(90,0,extB),UPPER_ARM),farWr=fk(farEl,lerp(90,0,extB),FOREARM);
 const nearKnee=fk(hip,lerp(90,180,extB),THIGH),nearAnkle=fk(nearKnee,lerp(180,180,extB),SHIN);
 const farKnee=fk(hipF,lerp(90,180,extA),THIGH),farAnkle=fk(farKnee,lerp(180,180,extA),SHIN);
 const g=0.25+0.64*t;
 let art=drawMat(42,236);
 art+=drawLeg(hipF,farKnee,farAnkle,facing,true,false,80);
 art+=drawArm(shF,farEl,farWr,true);
 art+=drawHead(sh,hip,facing,6);
 art+=drawTorso(hip,sh,facing,{zone:'abs',alpha:g*0.8},mgId);
 art+=ell([hip[0]-3,hip[1]-4],7.5,6.5,`url(#${mgId})`,'none',0,0,g*0.55);
 art+=drawLeg(hip,nearKnee,nearAnkle,facing,false,false,80);
 art+=drawArm(sh,nearEl,nearWr,false);
 // Orange indicator dots on active opposite hand & foot
 const hDot=other?farWr:nearWr,fDot=other?nearAnkle:farAnkle;
 art+=ell(hDot,4.2,4.2,C.orange,'#fff',1.2)+ell(fDot,4.2,4.2,C.orange,'#fff',1.2);
 art+=drawArrow(arId,`M202 88 L236 88`)+drawArrow(arId,`M88 88 L54 88`);
 return {art,shadowX:154,shadowRx:92};
},

pallof(t,other,mgId,arId){
 const cx=140,hipY=104,shY=68,stackLift=14*t;
 const shL=[cx-23,shY+2],shR=[cx+23,shY+2];
 // Hands hold cable handle straight in front of sternum, pressing outward (foreshortened depth!)
 const hand=[cx,lerp(92,84,t)];
 const elL=[lerp(cx-26,cx-14,t),lerp(94,88,t)];
 const elR=[lerp(cx+26,cx+14,t),lerp(94,88,t)];
 const handScale=lerp(1,1.35,t);
 const g=0.25+0.64*t;
 let art=drawCableTower(244,90,stackLift,20);
 art+=line([244,90],hand,C.rubber,1.7);
 // Athletic slight-squat front legs
 art+=drawFrontShoe([cx-20,FLOOR_Y-ANKLE_H])+drawFrontShoe([cx+20,FLOOR_Y-ANKLE_H]);
 art+=drawLimb([cx-14,hipY+6],[cx-22,136],8.6,6,C.pant,C.pantStroke,C.pantSeam);
 art+=drawLimb([cx-22,136],[cx-20,163],5.8,3.8,C.pant,C.pantStroke,C.pantSeam);
 art+=drawLimb([cx+14,hipY+6],[cx+22,136],8.6,6,C.pant,C.pantStroke,C.pantSeam);
 art+=drawLimb([cx+22,136],[cx+20,163],5.8,3.8,C.pant,C.pantStroke,C.pantSeam);
 art+=drawFrontTorso(cx,shY,hipY,24,17,15,false,{zone:'obliques',alpha:g},mgId);
 art+=drawFrontHead(cx,48,false,false);
 art+=drawArm(shL,elL,hand,false,false)+drawArm(shR,elR,hand,false,false);
 art+=ell(hand,5*handScale,4.5*handScale,C.skin,C.ink,0.9)+line([hand[0],hand[1]-6*handScale],[hand[0],hand[1]+6*handScale],C.rubber,3);
 art+=drawArrow(arId,`M${cx-28} 84 L${cx-28} 64`);
 if(other)art=`<g transform="translate(320 0) scale(-1 1)">${art}</g>`;
 return {art,shadowX:154,shadowRx:96};
},

crunch(t,other,mgId,arId){
 const facing=1,hip=[128,120],hipF=add(hip,[5,-3]);
 const torsoDeg=lerp(-88,-54,t);
 const sh=fk(hip,torsoDeg,TORSO),shF=add(sh,[4,-3]);
 const ankleN=[182,FLOOR_Y-ANKLE_H],kneeN=solveIK(hip,ankleN,THIGH,SHIN,-1);
 const wrN=add(sh,[20,-2]),elN=solveIK(sh,wrN,UPPER_ARM,FOREARM,+1);
 const stackLift=22*t;
 const g=0.25+0.64*t;
 let art='';
 // Crunch machine frame + rear weight stack
 art+=rr(36,FLOOR_Y-7,168,7,C.rubber,2.5);
 const st=drawWeightStack(46,FLOOR_Y-7,stackLift,3,4);
 art+=st.html+line([52,32],[52,FLOOR_Y-7],C.steel,5);
 // Seat & backrest
 art+=rr(102,126,56,9,C.pad,3,C.rubber,0.8)+line([120,135],[120,FLOOR_Y-4],C.steel,5);
 art+=line([108,74],[108,128],C.pad,10)+line([106,74],[106,128],C.padTop,2);
 // Pivoted crunch arm
 const pivot=[96,118];
 art+=line(pivot,wrN,C.steel,4.5)+line([st.centerX,42],pivot,C.rubber,1.4)+rr(wrN[0]-6,wrN[1]-6,12,12,C.rubber,3);
 art+=drawLeg(add(hipF,[0,0]),add(kneeN,[5,-2]),add(ankleN,[-6,-1]),facing,true,true);
 art+=drawHead(sh,hip,facing,lerp(4,16,t));
 art+=drawTorso(hip,sh,facing,{zone:'abs',alpha:g},mgId);
 art+=drawLeg(hip,kneeN,ankleN,facing,false,true)+drawArm(sh,elN,wrN,false);
 art+=drawArrow(arId,`M${n(sh[0]+8)} 48 Q${n(sh[0]+34)} 54 ${n(sh[0]+42)} 84`);
 return {art,shadowX:126,shadowRx:96};
},

// --- CHEST (6) ---
floorpress(t,other,mgId,arId){
 const facing=1,hip=[170,151],sh=[118,151];
 const ankleN=[236,FLOOR_Y-ANKLE_H],kneeN=solveIK(hip,ankleN,THIGH,SHIN,-1);
 const ankleF=add(ankleN,[-10,-1]),kneeF=solveIK(add(hip,[5,-3]),ankleF,THIGH,SHIN,-1);
 const wrN=[124,lerp(119,95,t)];
 const elN=solveIK(sh,wrN,UPPER_ARM,FOREARM,+1);
 const wrF=add(wrN,[8,-3]),elF=solveIK(add(sh,[5,-3]),wrF,UPPER_ARM,FOREARM,+1);
 const g=0.25+0.64*t;
 let art=drawMat(36,246);
 art+=drawLeg(add(hip,[5,-3]),kneeF,ankleF,facing,true,true);
 art+=drawArm(add(sh,[5,-3]),elF,wrF,true)+drawDumbbell(wrF,0,0.9);
 art+=drawHead(sh,hip,facing,4);
 art+=drawTorso(hip,sh,facing,{zone:'chest',alpha:g},mgId);
 art+=drawLeg(hip,kneeN,ankleN,facing,false,true);
 art+=drawArm(sh,elN,wrN,false)+drawDumbbell(wrN,0,1);
 art+=drawArrow(arId,`M152 126 L152 88`);
 return {art,shadowX:154,shadowRx:104};
},

inclinepush(t,other,mgId,arId){
 const facing=-1,boxTopY=114,handN=[104,boxTopY-2],handF=[114,boxTopY-4];
 const ankleN=[246,FLOOR_Y-ANKLE_H],ankleF=[236,FLOOR_Y-ANKLE_H-2];
 const elevDeg=lerp(40,29,t),bodyLen=128;
 const sh=[ankleN[0]-bodyLen*Math.cos(rad(elevDeg)),ankleN[1]-bodyLen*Math.sin(rad(elevDeg))];
 const hip=mix(ankleN,sh,76/128),kneeN=mix(ankleN,hip,0.5);
 const shF=add(sh,[5,-4]),hipF=add(hip,[5,-4]),kneeF=mix(ankleF,hipF,0.5);
 const elN=solveIK(sh,handN,UPPER_ARM,FOREARM,-1),elF=solveIK(shF,handF,UPPER_ARM,FOREARM,-1);
 const g=0.25+0.64*t;
 let art='';
 art+=rr(46,boxTopY+5,78,FLOOR_Y-(boxTopY+5),C.steel,4,C.rubber,1);
 art+=rr(42,boxTopY,86,10,C.pad,3,C.rubber,0.9)+rr(44,boxTopY+1,82,3,C.padTop,1.5);
 art+=line([58,boxTopY+18],[58,FLOOR_Y-6],C.steelLt,2,'opacity="0.45"');
 art+=drawLeg(hipF,kneeF,ankleF,facing,true,false,-58)+drawArm(shF,elF,handF,true);
 art+=drawHead(sh,hip,facing,3);
 art+=drawTorso(hip,sh,facing,{zone:'chest',alpha:g},mgId);
 art+=drawLeg(hip,kneeN,ankleN,facing,false,false,-58)+drawArm(sh,elN,handN,false);
 art+=drawArrow(arId,`M${n(sh[0]-2)} ${n(sh[1]-18)} L${n(sh[0]-12)} ${n(sh[1]+10)}`);
 return {art,shadowX:148,shadowRx:96};
},

squeeze(t,other,mgId,arId){
 const facing=1,hip=[170,151],sh=[118,151];
 const ankleN=[236,FLOOR_Y-ANKLE_H],kneeN=solveIK(hip,ankleN,THIGH,SHIN,-1);
 const ankleF=add(ankleN,[-10,-1]),kneeF=solveIK(add(hip,[5,-3]),ankleF,THIGH,SHIN,-1);
 const wrN=[124,lerp(122,95,t)];
 const elN=solveIK(sh,wrN,UPPER_ARM,FOREARM,+1);
 const wrF=add(wrN,[3,-2]),elF=solveIK(add(sh,[5,-3]),wrF,UPPER_ARM,FOREARM,+1);
 const g=0.25+0.64*t;
 let art=drawMat(36,246);
 art+=drawLeg(add(hip,[5,-3]),kneeF,ankleF,facing,true,true);
 art+=drawArm(add(sh,[5,-3]),elF,wrF,true);
 art+=drawHead(sh,hip,facing,4);
 art+=drawTorso(hip,sh,facing,{zone:'chest',alpha:g},mgId);
 art+=drawLeg(hip,kneeN,ankleN,facing,false,true);
 art+=drawArm(sh,elN,wrN,false);
 // Two dumbbells visibly pressed tightly side-by-side
 art+=drawDumbbell(add(wrN,[-1,-4]),0,0.88)+drawDumbbell(add(wrN,[1,4]),0,0.88);
 art+=line([wrN[0]-16,wrN[1]],[wrN[0]-12,wrN[1]],C.arrow,1.6)+line([wrN[0]+16,wrN[1]],[wrN[0]+12,wrN[1]],C.arrow,1.6);
 art+=drawArrow(arId,`M152 126 L152 88`);
 return {art,shadowX:154,shadowRx:104};
},

chestpress(t,other,mgId,arId){
 const facing=1,hip=[118,120],sh=fk(hip,-90,TORSO),hipF=add(hip,[5,-3]),shF=add(sh,[4,-3]);
 const ankleN=[176,FLOOR_Y-ANKLE_H],kneeN=solveIK(hip,ankleN,THIGH,SHIN,-1);
 const wrN=[lerp(sh[0]+22,sh[0]+54,t),86];
 const elN=solveIK(sh,wrN,UPPER_ARM,FOREARM,+1);
 const wrF=add(wrN,[5,-2]),elF=solveIK(shF,wrF,UPPER_ARM,FOREARM,+1);
 const stackLift=24*t;
 const g=0.25+0.64*t;
 let art='';
 // Machine frame + rear weight stack
 art+=rr(36,FLOOR_Y-7,168,7,C.rubber,2.5);
 const st=drawWeightStack(46,FLOOR_Y-7,stackLift,3,4);
 art+=st.html+line([94,30],[94,FLOOR_Y-4],C.steel,5);
 art+=rr(92,126,56,9,C.pad,3,C.rubber,0.8)+line([100,62],[100,126],C.pad,11)+line([98,62],[98,126],C.padTop,2.2);
 // Pivoted press arm connected to handle
 art+=line([96,42],add(wrN,[0,-6]),C.steel,4.5)+line([wrN[0],wrN[1]-10],[wrN[0],wrN[1]+8],C.rubber,3.5);
 art+=line([st.centerX,38],[96,42],C.rubber,1.4);
 art+=drawLeg(hipF,add(kneeN,[5,-2]),add(ankleN,[-6,-1]),facing,true,true)+drawArm(shF,elF,wrF,true);
 art+=drawHead(sh,hip,facing,2);
 art+=drawTorso(hip,sh,facing,{zone:'chest',alpha:g},mgId);
 art+=drawLeg(hip,kneeN,ankleN,facing,false,true)+drawArm(sh,elN,wrN,false);
 art+=drawArrow(arId,`M${n(sh[0]+24)} 68 L${n(sh[0]+58)} 68`);
 return {art,shadowX:124,shadowRx:96};
},

inclinedb(t,other,mgId,arId){
 const facing=1,hingeX=128,hingeY=126,backAng=-132;
 const backTop=fk([hingeX,hingeY],backAng,78),seatEnd=fk([hingeX,hingeY],-8,36);
 const hip=[126,114],sh=fk(hip,backAng+2,TORSO),shF=add(sh,[5,-4]),hipF=add(hip,[5,-3]);
 const ankleN=[208,FLOOR_Y-ANKLE_H],ankleF=[194,FLOOR_Y-ANKLE_H-1];
 const kneeN=solveIK(hip,ankleN,THIGH,SHIN,-1),kneeF=solveIK(hipF,ankleF,THIGH,SHIN,-1);
 const wrN=mix([126,74],[116,28],t),elN=solveIK(sh,wrN,UPPER_ARM,FOREARM,+1);
 const wrF=add(wrN,[9,-3]),elF=solveIK(shF,wrF,UPPER_ARM,FOREARM,+1);
 const g=0.25+0.64*t;
 let art='';
 art+=line([66,FLOOR_Y-1],[202,FLOOR_Y-1],C.rubber,4);
 art+=line([96,89],[96,FLOOR_Y-2],C.steel,5.5)+line([150,124],[150,FLOOR_Y-2],C.steel,5.5);
 art+=line([96,134],[150,134],C.steelLt,2.5,'opacity="0.7"');
 art+=line([hingeX,hingeY],backTop,C.rubber,12)+line([hingeX,hingeY],backTop,C.pad,9)+line([hingeX,hingeY-2],add(backTop,[0,-2]),C.padTop,2.2);
 art+=line([hingeX-2,hingeY],seatEnd,C.rubber,11)+line([hingeX-2,hingeY],seatEnd,C.pad,8)+line([hingeX-2,hingeY-2],add(seatEnd,[0,-2]),C.padTop,2);
 art+=drawLeg(hipF,kneeF,ankleF,facing,true,true)+drawArm(shF,elF,wrF,true)+drawDumbbell(wrF,0,0.9);
 art+=drawHead(sh,hip,facing,10);
 art+=drawTorso(hip,sh,facing,{zone:'chest',alpha:g},mgId);
 art+=drawLeg(hip,kneeN,ankleN,facing,false,true)+drawArm(sh,elN,wrN,false)+drawDumbbell(wrN,0,1);
 art+=drawArrow(arId,`M${n(wrN[0]+24)} 78 L${n(wrN[0]+18)} 26`);
 return {art,shadowX:142,shadowRx:86};
},

pecdeck(t,other,mgId,arId){
 const cx=160,hipY=118,shY=74;
 const shL=[cx-25,shY+2],shR=[cx+25,shY+2];
 const lA=lerp(174,106,t),rA=lerp(6,74,t);
 const elL=fk(shL,lA,UPPER_ARM),wrL=fk(elL,lerp(136,80,t),FOREARM);
 const elR=fk(shR,rA,UPPER_ARM),wrR=fk(elR,lerp(44,100,t),FOREARM);
 const g=0.25+0.64*t;
 let art='';
 // Machine frame & arm pads behind person
 art+=line([cx,28],[cx,FLOOR_Y-4],C.steel,8)+rr(cx-26,125,52,8,C.pad,3,C.rubber,0.8);
 art+=rr(cx-20,62,40,62,C.pad,5,C.rubber,0.8);
 art+=line([cx,32],elL,C.steel,4)+line([cx,32],elR,C.steel,4);
 art+=drawFrontShoe([cx-22,FLOOR_Y-ANKLE_H])+drawFrontShoe([cx+22,FLOOR_Y-ANKLE_H]);
 art+=drawLimb([cx-18,125],[cx-22,163],7.5,5,C.pant,C.pantStroke,C.pantSeam);
 art+=drawLimb([cx+18,125],[cx+22,163],7.5,5,C.pant,C.pantStroke,C.pantSeam);
 art+=drawFrontTorso(cx,shY,hipY,25,18,16,false,{zone:'chest-bilat',alpha:g},mgId);
 art+=drawFrontHead(cx,53,false,false);
 art+=rr(elL[0]-5,elL[1]-12,10,24,C.rubber,3)+rr(elR[0]-5,elR[1]-12,10,24,C.rubber,3);
 art+=drawArm(shL,elL,wrL,false)+drawArm(shR,elR,wrR,false);
 art+=drawArrow(arId,`M108 58 Q130 50 148 56`)+drawArrow(arId,`M212 58 Q190 50 172 56`);
 return {art,shadowX:160,shadowRx:72};
},

// --- GLUTES & LEGS (10) ---
glute(t,other,mgId,arId){
 const facing=1,sh=[108,150],ankleN=[226,FLOOR_Y-ANKLE_H],ankleF=[214,FLOOR_Y-ANKLE_H-1];
 const hip=[160,lerp(151,119,t)];
 const kneeN=solveIK(hip,ankleN,THIGH,SHIN,-1),kneeF=solveIK(add(hip,[5,-3]),ankleF,THIGH,SHIN,-1);
 const g=0.25+0.64*t;
 let art=drawMat(36,246);
 art+=drawLeg(add(hip,[5,-3]),kneeF,ankleF,facing,true,true);
 // Support arm flat on mat
 art+=drawArm(add(sh,[2,4]),[138,162],[166,162],false,true,0.34);
 art+=drawHead(sh,hip,facing,lerp(4,-6,t));
 art+=drawTorso(hip,sh,facing,{zone:'glute',alpha:g},mgId);
 art+=drawLeg(hip,kneeN,ankleN,facing,false,true,0,0,g*0.65,0,mgId);
 art+=drawArrow(arId,`M160 112 L160 80`);
 return {art,shadowX:158,shadowRx:104};
},

goblet(t,other,mgId,arId){
 const facing=-1,ankleN=[164,FLOOR_Y-ANKLE_H],ankleF=[150,FLOOR_Y-ANKLE_H-1];
 const shinDeg=lerp(-90,-116,t),thighDeg=lerp(-90,-28,t),torsoDeg=lerp(-90,-116,t);
 const kneeN=fk(ankleN,shinDeg,SHIN),hip=fk(kneeN,thighDeg,THIGH),sh=fk(hip,torsoDeg,TORSO);
 const kneeF=fk(ankleF,shinDeg,SHIN),hipF=fk(kneeF,thighDeg,THIGH),shF=add(sh,[-4,-3]);
 const wrN=add(sh,[-16,12]),elN=solveIK(sh,wrN,UPPER_ARM,FOREARM,-1);
 const wrF=add(wrN,[-4,-2]),elF=solveIK(shF,wrF,UPPER_ARM,FOREARM,-1);
 const g=0.25+0.64*t;
 let art='';
 art+=drawLeg(hipF,kneeF,ankleF,facing,true,true,0,g*0.45,0,0,mgId)+drawArm(shF,elF,wrF,true);
 art+=drawHead(sh,hip,facing,4);
 art+=drawTorso(hip,sh,facing,{zone:'glute',alpha:g*0.6},mgId);
 art+=drawLeg(hip,kneeN,ankleN,facing,false,true,0,g,0,0,mgId);
 art+=drawDumbbell(wrN,90,0.95)+drawArm(sh,elN,wrN,false);
 art+=drawArrow(arId,`M208 82 L208 118`);
 return {art,shadowX:160,shadowRx:52};
},

dbhinge(t,other,mgId,arId){
 const facing=-1,ankleN=[166,FLOOR_Y-ANKLE_H],ankleF=[154,FLOOR_Y-ANKLE_H-1];
 const shinDeg=lerp(-88,-82,t),thighDeg=lerp(-92,-46,t),torsoDeg=lerp(-95,-156,t);
 const kneeN=fk(ankleN,shinDeg,SHIN),kneeF=fk(ankleF,shinDeg,SHIN);
 const hip=fk(kneeN,thighDeg,THIGH),hipF=fk(kneeF,thighDeg,THIGH);
 const sh=fk(hip,torsoDeg,TORSO),shF=add(sh,[-4,-3]);
 const handDist=Math.min(UPPER_ARM+FOREARM-1,FLOOR_Y-14-sh[1]);
 const wrN=[sh[0]-4,sh[1]+handDist],elN=solveIK(sh,wrN,UPPER_ARM,FOREARM,-1);
 const wrF=add(wrN,[-8,-2]),elF=solveIK(shF,wrF,UPPER_ARM,FOREARM,-1);
 const g=0.22+0.65*t;
 let art='';
 art+=drawLeg(hipF,kneeF,ankleF,facing,true,true,0,0,g*0.6,0,mgId)+drawArm(shF,elF,wrF,true)+drawDumbbell(wrF,0,0.92);
 art+=drawHead(sh,hip,facing,5);
 art+=drawTorso(hip,sh,facing,{zone:'glute',alpha:g},mgId);
 art+=drawLeg(hip,kneeN,ankleN,facing,false,true,0,0,g,0,mgId);
 art+=drawArm(sh,elN,wrN,false)+drawDumbbell(wrN,0,1);
 art+=line([sh[0]-4,sh[1]+22],[sh[0]-4,FLOOR_Y-18],C.arrow,1.2,'stroke-dasharray="3 3" opacity="0.55"');
 art+=drawArrow(arId,`M${n(hip[0]-24*(1-t)+18)} ${n(hip[1]-4)} Q${n(hip[0]+28)} ${n(hip[1]-8)} ${n(hip[0]+42)} ${n(hip[1]+2)}`);
 return {art,shadowX:164,shadowRx:52};
},

clamshell(t,other,mgId,arId){
 // Side-lying clamshell with heels glued together & upper knee opening smoothly
 const g=0.28+0.62*t;
 let art=drawMat(24,272);
 // White folded head pillow
 art+=rr(34,142,48,22,C.towel,8,C.steelLt,0.9)+line([38,154],[78,154],C.towelShade,1.5);
 // Bottom bent arm supporting head
 art+=drawLimb([94,144],[58,152],5.5,4.2,C.skinFar,C.ink);
 // Bottom leg resting flat on mat
 const hip=[152,144],kneeB=[202,148],ankle=[250,158];
 art+=drawLeg(hip,kneeB,ankle,1,true,false,-52);
 // Torso lying on side
 art+=drawLimb([96,138],[152,140],14,16,C.topDark,C.topStroke);
 art+=drawLimb([96,136],[152,138],13.5,15.5,C.top,C.topStroke,C.topSeam);
 // Head resting gently on pillow
 art+=drawFrontHead(62,133,false,false);
 // Top hand resting on pelvis to show stability
 art+=drawArm([98,128],[128,118],[156,130],false,true,0.36);
 // Top knee swings open cleanly around hip/heels-glued pivot!
 const kTop=[lerp(202,190,t),lerp(144,100,t)];
 art+=drawLeg(add(hip,[0,-4]),kTop,add(ankle,[0,-4]),1,false,false,-52);
 // Gluteus medius outer-hip highlight
 art+=ell([156,138],10,8,`url(#${mgId})`,'none',0,0,g);
 // Curved opening arrow
 art+=drawArrow(arId,`M214 132 Q220 108 202 88`);
 if(other)art=`<g transform="translate(320 0) scale(-1 1)">${art}</g>`;
 return {art,shadowX:158,shadowRx:112};
},

calf(t,other,mgId,arId){
 const facing=1,lift=13*t;
 const toeX=146;
 const ankle=[toeX-4,FLOOR_Y-ANKLE_H-lift];
 const knee=[toeX-6,127-lift],hip=[toeX-8,87-lift],sh=[toeX-8,35-lift];
 const wr=[toeX+40,68],el=solveIK(sh,wr,UPPER_ARM,FOREARM,+1);
 const g=0.25+0.64*t;
 let art='';
 // Support wall / rail on right
 art+=line([toeX+46,44],[toeX+46,FLOOR_Y],C.steel,6)+rr(toeX+42,FLOOR_Y-6,26,6,C.rubber,2);
 art+=drawLeg(add(hip,[4,-2]),add(knee,[4,-2]),add(ankle,[4,-2]),facing,true,false,lerp(0,30,t),0,0,g*0.6,mgId);
 art+=drawHead(sh,hip,facing,0);
 art+=drawTorso(hip,sh,facing,null,mgId);
 art+=drawLeg(hip,knee,ankle,facing,false,false,lerp(0,30,t),0,0,g,mgId);
 art+=drawArm(sh,el,wr,false);
 art+=drawArrow(arId,`M108 156 L108 128`);
 return {art,shadowX:144,shadowRx:34};
},

hipthrust(t,other,mgId,arId){
 const facing=1,sh=[86,112],ankleN=[220,FLOOR_Y-ANKLE_H],ankleF=[208,FLOOR_Y-ANKLE_H-1];
 const hip=[146,lerp(144,114,t)];
 const kneeN=solveIK(hip,ankleN,THIGH,SHIN,-1),kneeF=solveIK(add(hip,[5,-3]),ankleF,THIGH,SHIN,-1);
 const stackLift=22*t;
 const g=0.25+0.64*t;
 let art='';
 // Back bench + rear weight stack
 art+=rr(46,116,58,12,C.pad,4,C.rubber,0.8)+line([62,128],[62,FLOOR_Y-2],C.steel,6)+line([92,128],[92,FLOOR_Y-2],C.steel,6);
 const st=drawWeightStack(248,FLOOR_Y-7,stackLift,3,4);
 art+=st.html+line([266,24],[266,FLOOR_Y-4],C.steel,5);
 // Far leg
 art+=drawLeg(add(hip,[5,-3]),kneeF,ankleF,facing,true,true);
 // Head tucked looking forward
 art+=drawHead(sh,hip,facing,lerp(14,8,t));
 // Torso & glute glow
 art+=drawTorso(hip,sh,facing,{zone:'glute',alpha:g},mgId);
 // Near leg
 art+=drawLeg(hip,kneeN,ankleN,facing,false,true,0,0,g*0.5,0,mgId);
 // Padded hip belt lever linked to weight stack
 art+=line([st.centerX,88],[hip[0],hip[1]-4],C.steel,4.5)+rr(hip[0]-10,hip[1]-10,20,12,C.rubber,4);
 art+=drawArrow(arId,`M146 98 L146 66`);
 return {art,shadowX:154,shadowRx:108};
},

legpress(t,other,mgId,arId){
 const facing=1,hip=[114,124],sh=fk(hip,-132,TORSO);
 // Sled slides along 40° angled rail from close (t=0) to pushed (t=1)
 const sled=[lerp(166,188,t),lerp(90,72,t)];
 const ankleN=[sled[0]-6,sled[1]+4],ankleF=add(ankleN,[-6,-4]);
 const kneeN=solveIK(hip,ankleN,THIGH,SHIN,-1),kneeF=solveIK(add(hip,[4,-3]),ankleF,THIGH,SHIN,-1);
 const g=0.25+0.64*t;
 let art='';
 // Base frame, backrest, angled rails & sliding sled
 art+=line([42,FLOOR_Y-2],[268,FLOOR_Y-2],C.rubber,4);
 art+=line([72,84],[122,134],C.pad,12)+line([70,82],[120,132],C.padTop,2.5);
 art+=line([118,136],[162,128],C.pad,10);
 art+=line([134,160],[256,54],C.steel,6)+line([134,160],[256,54],C.steelLt,1.8);
 // Sled carriage & footplate
 const sledTop=add(sled,[18,-22]),sledBot=add(sled,[-14,18]);
 art+=line(sledBot,sledTop,C.rubber,9)+line(sledBot,sledTop,C.steelLt,2.5);
 art+=ell(add(sled,[22,-18]),13,13,C.rubber,'#192433',1.5)+ell(add(sled,[22,-18]),4,4,C.steelLt);
 art+=drawLeg(add(hip,[4,-3]),kneeF,ankleF,facing,true,false,-48,g*0.45,0,0,mgId);
 art+=drawHead(sh,hip,facing,8);
 art+=drawTorso(hip,sh,facing,{zone:'glute',alpha:g*0.4},mgId);
 art+=drawLeg(hip,kneeN,ankleN,facing,false,false,-48,g,0,0,mgId);
 // Hands gripping side handles
 art+=drawArm(sh,add(sh,[12,18]),[128,128],false);
 art+=drawArrow(arId,`M192 108 L224 80`);
 return {art,shadowX:154,shadowRx:108};
},

abduct(t,other,mgId,arId){
 const cx=160,hipY=118,shY=74;
 const kOff=lerp(18,52,t),fOff=lerp(18,50,t);
 const g=0.25+0.64*t;
 let art='';
 // Machine frame & seat
 art+=rr(cx-34,122,68,9,C.pad,3,C.rubber,0.8)+rr(cx-24,62,48,60,C.pad,5,C.rubber,0.8);
 art+=line([cx,131],[cx,FLOOR_Y-2],C.steel,8);
 // Side grip handles
 art+=line([cx-36,118],[cx-48,108],C.steel,4)+line([cx+36,118],[cx+48,108],C.steel,4);
 // Legs & outer knee pads opening symmetrically
 art+=drawFrontShoe([cx-fOff,FLOOR_Y-ANKLE_H])+drawFrontShoe([cx+fOff,FLOOR_Y-ANKLE_H]);
 art+=drawLimb([cx-14,120],[cx-kOff,132],8.6,6.2,C.pant,C.pantStroke,C.pantSeam);
 art+=drawLimb([cx-kOff,132],[cx-fOff,164],5.8,3.8,C.pant,C.pantStroke,C.pantSeam);
 art+=drawLimb([cx+14,120],[cx+kOff,132],8.6,6.2,C.pant,C.pantStroke,C.pantSeam);
 art+=drawLimb([cx+kOff,132],[cx+fOff,164],5.8,3.8,C.pant,C.pantStroke,C.pantSeam);
 art+=rr(cx-kOff-9,124,8,18,C.rubber,3)+rr(cx+kOff+1,124,8,18,C.rubber,3);
 art+=drawFrontTorso(cx,shY,hipY,24,18,16,false,{zone:'glute-med-bilat',alpha:g},mgId);
 art+=drawFrontHead(cx,53,false,false);
 art+=drawArm([cx-24,shY+2],[cx-34,98],[cx-44,110],false)+drawArm([cx+24,shY+2],[cx+34,98],[cx+44,110],false);
 art+=drawArrow(arId,`M${cx-kOff-14} 132 L${cx-kOff-30} 132`)+drawArrow(arId,`M${cx+kOff+14} 132 L${cx+kOff+30} 132`);
 return {art,shadowX:160,shadowRx:68};
},

legcurl(t,other,mgId,arId){
 const facing=1,hip=[118,116],sh=fk(hip,-90,TORSO),knee=[158,118];
 const shinAng=lerp(0,82,t);
 const ankleN=fk(knee,shinAng,SHIN),ankleF=add(ankleN,[-4,-3]);
 const stackLift=22*t;
 const g=0.25+0.64*t;
 let art='';
 // Machine frame + rear weight stack
 art+=rr(36,FLOOR_Y-7,178,7,C.rubber,2.5);
 const st=drawWeightStack(46,FLOOR_Y-7,stackLift,3,4);
 art+=st.html+line([94,28],[94,FLOOR_Y-4],C.steel,5);
 art+=rr(98,122,62,9,C.pad,3,C.rubber,0.8)+line([104,64],[104,122],C.pad,10);
 // Pivoted leg-curl roller arm
 art+=line(knee,ankleN,C.steel,4)+ell(add(ankleN,[0,5]),6.5,5.5,C.rubber)+line([st.centerX,42],knee,C.rubber,1.4);
 // Thigh pad
 art+=rr(140,104,16,8,C.rubber,3);
 art+=drawLeg(add(hip,[4,-2]),add(knee,[4,-2]),ankleF,facing,true,false,lerp(-90,-10,t),0,g*0.6,0,mgId);
 art+=drawHead(sh,hip,facing,2);
 art+=drawTorso(hip,sh,facing,null,mgId);
 art+=drawLeg(hip,knee,ankleN,facing,false,false,lerp(-90,-10,t),0,g,0,mgId);
 art+=drawArm(sh,add(sh,[8,28]),[142,108],false);
 art+=drawArrow(arId,`M198 134 Q194 156 172 162`);
 return {art,shadowX:128,shadowRx:96};
},

chair(t,other,mgId,arId){
 const facing=1,ankleN=[162,FLOOR_Y-ANKLE_H],ankleF=[150,FLOOR_Y-ANKLE_H-1];
 const shinDeg=lerp(-82,-90,t),thighDeg=lerp(-172,-90,t),torsoDeg=lerp(-74,-90,t);
 const kneeN=fk(ankleN,shinDeg,SHIN),hip=fk(kneeN,thighDeg,THIGH),sh=fk(hip,torsoDeg,TORSO);
 const kneeF=fk(ankleF,shinDeg,SHIN),hipF=fk(kneeF,thighDeg,THIGH),shF=add(sh,[4,-3]);
 const wrN=add(sh,[lerp(36,12,t),lerp(18,52,t)]),elN=solveIK(sh,wrN,UPPER_ARM,FOREARM,+1);
 const g=0.24+0.62*t;
 let art='';
 // Sturdy chair on left
 art+=rr(88,125,52,7,C.pad,2,C.rubber,0.8)+line([92,66],[92,125],C.steel,5);
 art+=line([94,132],[94,FLOOR_Y-2],C.steel,4.5)+line([134,132],[134,FLOOR_Y-2],C.steel,4.5);
 art+=drawLeg(hipF,kneeF,ankleF,facing,true,true,0,g*0.5,0,0,mgId);
 art+=drawHead(sh,hip,facing,2);
 art+=drawTorso(hip,sh,facing,{zone:'glute',alpha:g*0.5},mgId);
 art+=drawLeg(hip,kneeN,ankleN,facing,false,true,0,g,0,0,mgId);
 art+=drawArm(sh,elN,wrN,false);
 art+=drawArrow(arId,`M194 114 L194 64`);
 return {art,shadowX:140,shadowRx:68};
},

// --- SHOULDERS & ARMS (7) ---
dbshoulder(t,other,mgId,arId){
 const cx=160,hipY=118,shY=74;
 const shL=[cx-24,shY+2],shR=[cx+24,shY+2];
 const wrL=[lerp(cx-46,cx-30,t),lerp(56,22,t)];
 const wrR=[lerp(cx+46,cx+30,t),lerp(56,22,t)];
 const elL=solveIK(shL,wrL,UPPER_ARM,FOREARM,-1),elR=solveIK(shR,wrR,UPPER_ARM,FOREARM,+1);
 const g=0.25+0.64*t;
 let art='';
 art+=rr(cx-26,125,52,8,C.pad,3,C.rubber,0.8)+rr(cx-20,64,40,61,C.pad,5,C.rubber,0.8)+line([cx,133],[cx,FLOOR_Y-2],C.steel,6);
 art+=drawFrontShoe([cx-22,FLOOR_Y-ANKLE_H])+drawFrontShoe([cx+22,FLOOR_Y-ANKLE_H]);
 art+=drawLimb([cx-18,125],[cx-22,163],7.5,5,C.pant,C.pantStroke,C.pantSeam);
 art+=drawLimb([cx+18,125],[cx+22,163],7.5,5,C.pant,C.pantStroke,C.pantSeam);
 art+=drawFrontTorso(cx,shY,hipY,24,18,16,false,{zone:'delt-bilat',alpha:g},mgId);
 art+=drawFrontHead(cx,53,false,false);
 art+=drawArm(shL,elL,wrL,false)+drawDumbbell(wrL,0,0.92);
 art+=drawArm(shR,elR,wrR,false)+drawDumbbell(wrR,0,0.92);
 art+=drawArrow(arId,`M${cx-62} 66 L${cx-62} 28`)+drawArrow(arId,`M${cx+62} 66 L${cx+62} 28`);
 return {art,shadowX:160,shadowRx:60};
},

machinepress(t,other,mgId,arId){
 const cx=160,hipY=118,shY=74,stackLift=24*t;
 const shL=[cx-24,shY+2],shR=[cx+24,shY+2];
 const wrL=[lerp(cx-46,cx-34,t),lerp(56,22,t)];
 const wrR=[lerp(cx+46,cx+34,t),lerp(56,22,t)];
 const elL=solveIK(shL,wrL,UPPER_ARM,FOREARM,-1),elR=solveIK(shR,wrR,UPPER_ARM,FOREARM,+1);
 const g=0.25+0.64*t;
 let art='';
 // Twin vertical rails + rear synced stack
 art+=line([88,18],[88,FLOOR_Y-2],C.steel,5)+line([232,18],[232,FLOOR_Y-2],C.steel,5)+line([88,18],[232,18],C.steel,5);
 const st=drawWeightStack(242,FLOOR_Y-7,stackLift,3,4);
 art+=st.html;
 art+=line([88,wrL[1]],wrL,C.steel,3.5)+line([232,wrR[1]],wrR,C.steel,3.5);
 art+=rr(cx-26,125,52,8,C.pad,3,C.rubber,0.8)+rr(cx-20,64,40,61,C.pad,5,C.rubber,0.8)+line([cx,133],[cx,FLOOR_Y-2],C.steel,6);
 art+=drawFrontShoe([cx-22,FLOOR_Y-ANKLE_H])+drawFrontShoe([cx+22,FLOOR_Y-ANKLE_H]);
 art+=drawLimb([cx-18,125],[cx-22,163],7.5,5,C.pant,C.pantStroke,C.pantSeam);
 art+=drawLimb([cx+18,125],[cx+22,163],7.5,5,C.pant,C.pantStroke,C.pantSeam);
 art+=drawFrontTorso(cx,shY,hipY,24,18,16,false,{zone:'delt-bilat',alpha:g},mgId);
 art+=drawFrontHead(cx,53,false,false);
 art+=line([wrL[0]-8,wrL[1]],[wrL[0]+8,wrL[1]],C.rubber,4)+line([wrR[0]-8,wrR[1]],[wrR[0]+8,wrR[1]],C.rubber,4);
 art+=drawArm(shL,elL,wrL,false)+drawArm(shR,elR,wrR,false);
 art+=drawArrow(arId,`M${cx-62} 66 L${cx-62} 28`)+drawArrow(arId,`M${cx+62} 66 L${cx+62} 28`);
 return {art,shadowX:160,shadowRx:96};
},

lateral(t,other,mgId,arId){
 const cx=160,hipY=102,shY=58;
 const shL=[cx-24,shY+2],shR=[cx+24,shY+2];
 const lUp=lerp(96,178,t),lFo=lerp(92,166,t);
 const rUp=lerp(84,2,t),rFo=lerp(88,14,t);
 const elL=fk(shL,lUp,UPPER_ARM),wrL=fk(elL,lFo,FOREARM);
 const elR=fk(shR,rUp,UPPER_ARM),wrR=fk(elR,rFo,FOREARM);
 const g=0.25+0.64*t;
 let art='';
 art+=drawFrontShoe([cx-18,FLOOR_Y-ANKLE_H])+drawFrontShoe([cx+18,FLOOR_Y-ANKLE_H]);
 art+=drawLimb([cx-13,hipY+4],[cx-17,136],8.6,6,C.pant,C.pantStroke,C.pantSeam);
 art+=drawLimb([cx-17,136],[cx-18,163],5.8,3.8,C.pant,C.pantStroke,C.pantSeam);
 art+=drawLimb([cx+13,hipY+4],[cx+17,136],8.6,6,C.pant,C.pantStroke,C.pantSeam);
 art+=drawLimb([cx+17,136],[cx+18,163],5.8,3.8,C.pant,C.pantStroke,C.pantSeam);
 art+=drawFrontTorso(cx,shY,hipY,24,17,15,false,{zone:'delt-bilat',alpha:g},mgId);
 art+=drawFrontHead(cx,38,false,false);
 art+=drawArm(shL,elL,wrL,false)+drawDumbbell(wrL,lerp(90,10,t),0.9);
 art+=drawArm(shR,elR,wrR,false)+drawDumbbell(wrR,lerp(90,-10,t),0.9);
 art+=drawArrow(arId,`M114 114 Q86 100 84 68`)+drawArrow(arId,`M206 114 Q234 100 236 68`);
 return {art,shadowX:160,shadowRx:52};
},

curl(t,other,mgId,arId){
 const facing=1,ankleN=[162,FLOOR_Y-ANKLE_H],ankleF=[152,FLOOR_Y-ANKLE_H-1];
 const kneeN=[162,127],hip=[160,87],sh=[160,35];
 const el=[162,65],wr=fk(el,lerp(82,-48,t),FOREARM);
 const g=0.25+0.64*t;
 let art='';
 art+=drawLeg(add(hip,[-4,-2]),add(kneeN,[-4,-2]),ankleF,facing,true,true);
 art+=drawHead(sh,hip,facing,2);
 art+=drawTorso(hip,sh,facing,null,mgId);
 art+=drawLeg(hip,kneeN,ankleN,facing,false,true);
 art+=drawArm(sh,el,wr,false);
 // Biceps pulse glow on front of upper arm
 art+=ell(add(mix(sh,el,0.52),[5,0]),4.2,9.2,`url(#${mgId})`,'none',0,0,g);
 art+=drawDumbbell(wr,lerp(0,-20,t),0.95);
 art+=drawArrow(arId,`M196 92 Q212 72 198 46`);
 return {art,shadowX:160,shadowRx:42};
},

triceps(t,other,mgId,arId){
 const facing=1,hip=[170,151],sh=[118,151];
 const ankleN=[236,FLOOR_Y-ANKLE_H],kneeN=solveIK(hip,ankleN,THIGH,SHIN,-1);
 const el=[118,121],wr=fk(el,lerp(178,92,t),FOREARM);
 const g=0.25+0.64*t;
 let art=drawMat(36,246);
 art+=drawLeg(add(hip,[5,-3]),add(kneeN,[-4,-2]),add(ankleN,[-10,-1]),facing,true,true);
 art+=drawHead(sh,hip,facing,4);
 art+=drawTorso(hip,sh,facing,null,mgId);
 art+=drawLeg(hip,kneeN,ankleN,facing,false,true);
 art+=drawArm(sh,el,wr,false)+drawDumbbell(wr,0,0.92);
 // Triceps glow on posterior upper arm
 art+=ell(add(mix(sh,el,0.5),[-5,0]),3.8,9.2,`url(#${mgId})`,'none',0,0,g);
 art+=drawArrow(arId,`M88 112 Q96 86 116 84`);
 return {art,shadowX:154,shadowRx:104};
},

reversepec(t,other,mgId,arId){
 const cx=160,hipY=118,shY=74;
 const shL=[cx-25,shY+2],shR=[cx+25,shY+2];
 const lA=lerp(116,184,t),rA=lerp(64,-4,t);
 const elL=fk(shL,lA,UPPER_ARM),wrL=fk(elL,lerp(100,174,t),FOREARM);
 const elR=fk(shR,rA,UPPER_ARM),wrR=fk(elR,lerp(80,6,t),FOREARM);
 const g=0.25+0.64*t;
 let art='';
 art+=line([cx,26],[cx,FLOOR_Y-4],C.steel,8)+rr(cx-26,125,52,8,C.pad,3,C.rubber,0.8);
 art+=line([cx,30],wrL,C.steel,3.5)+line([cx,30],wrR,C.steel,3.5);
 art+=drawFrontShoe([cx-22,FLOOR_Y-ANKLE_H])+drawFrontShoe([cx+22,FLOOR_Y-ANKLE_H]);
 art+=drawLimb([cx-18,125],[cx-22,163],7.5,5,C.pant,C.pantStroke,C.pantSeam);
 art+=drawLimb([cx+18,125],[cx+22,163],7.5,5,C.pant,C.pantStroke,C.pantSeam);
 art+=drawFrontTorso(cx,shY,hipY,25,18,16,true,{zone:'rear-bilat',alpha:g},mgId);
 art+=drawFrontHead(cx,53,true);
 art+=line([wrL[0],wrL[1]-9],[wrL[0],wrL[1]+9],C.rubber,4)+line([wrR[0],wrR[1]-9],[wrR[0],wrR[1]+9],C.rubber,4);
 art+=drawArm(shL,elL,wrL,false)+drawArm(shR,elR,wrR,false);
 art+=drawArrow(arId,`M120 68 Q94 64 78 72`)+drawArrow(arId,`M200 68 Q226 64 242 72`);
 return {art,shadowX:160,shadowRx:72};
},

pushdown(t,other,mgId,arId){
 const facing=1,pulleyX=224,pulleyY=28,stackLift=24*t;
 const ankleN=[132,FLOOR_Y-ANKLE_H],kneeN=[132,127],hip=[130,87],sh=[132,37];
 const el=[140,66],wr=fk(el,lerp(-18,74,t),FOREARM);
 const g=0.25+0.64*t;
 let art=drawCableTower(pulleyX,pulleyY,stackLift,20);
 art+=line([pulleyX,pulleyY],wr,C.rubber,1.6);
 art+=line(add(wr,[-6,0]),add(wr,[6,0]),C.rubber,3.5);
 art+=drawLeg(add(hip,[-4,-2]),add(kneeN,[-4,-2]),add(ankleN,[-8,-1]),facing,true,true);
 art+=drawHead(sh,hip,facing,4);
 art+=drawTorso(hip,sh,facing,null,mgId);
 art+=drawLeg(hip,kneeN,ankleN,facing,false,true);
 art+=drawArm(sh,el,wr,false);
 // Triceps glow on back of upper arm
 art+=ell(add(mix(sh,el,0.52),[-5,1]),3.8,9,`url(#${mgId})`,'none',0,0,g);
 art+=drawArrow(arId,`M184 54 Q192 78 176 98`);
 return {art,shadowX:156,shadowRx:88};
},

// --- DAILY HABITS & FREE ACTIVITIES (6) ---
walk3(t,other,mgId,arId){return renderWalk(t,other,1.0,arId,false);},
walk20(t,other,mgId,arId){return renderWalk(t,other,1.28,arId,true);},
rest(t,other,mgId,arId){return renderWalk(t,other,0.75,arId,false);},

ankle(t,other,mgId,arId){
 const facing=1,hip=[110,120],sh=fk(hip,-90,TORSO);
 const kneeN=[158,118],ankleN=[206,120];
 const kneeF=[150,124],ankleF=[150,FLOOR_Y-ANKLE_H];
 const footDeg=lerp(-42,32,t);
 const g=0.25+0.64*t;
 let art='';
 art+=rr(82,126,56,8,C.pad,3,C.rubber,0.8)+line([86,66],[86,126],C.steel,5);
 art+=line([90,134],[90,FLOOR_Y-2],C.steel,4.5)+line([132,134],[132,FLOOR_Y-2],C.steel,4.5);
 art+=drawLeg(add(hip,[4,-2]),kneeF,ankleF,facing,true,true);
 art+=drawHead(sh,hip,facing,2);
 art+=drawTorso(hip,sh,facing,null,mgId);
 art+=drawLeg(hip,kneeN,ankleN,facing,false,false,footDeg,0,0,g,mgId);
 art+=drawArm(sh,add(sh,[12,26]),[134,116],false);
 art+=drawArrow(arId,`M230 100 Q242 120 228 140`,true);
 return {art,shadowX:124,shadowRx:68};
},

posture(t,other,mgId,arId){
 const facing=1,hip=[134,120];
 const torsoDeg=lerp(-80,-90,t); // gentle reminder from slouch to relaxed upright
 const sh=fk(hip,torsoDeg,TORSO);
 const ankleN=[182,FLOOR_Y-ANKLE_H],kneeN=[176,124];
 let art='';
 art+=rr(102,126,56,8,C.pad,3,C.rubber,0.8)+line([106,66],[106,126],C.steel,5);
 art+=line([110,134],[110,FLOOR_Y-2],C.steel,4.5)+line([152,134],[152,FLOOR_Y-2],C.steel,4.5);
 // Subtle vertical neutral-spine guide
 art+=line([134,42],[134,124],C.arrow,1.3,'stroke-dasharray="4 3" opacity="0.55"');
 art+=drawLeg(add(hip,[5,-2]),add(kneeN,[-6,-1]),add(ankleN,[-8,-1]),facing,true,true);
 art+=drawHead(sh,hip,facing,lerp(12,2,t));
 art+=drawTorso(hip,sh,facing,null,mgId);
 art+=drawLeg(hip,kneeN,ankleN,facing,false,true);
 art+=drawArm(sh,add(sh,[10,26]),[166,118],false);
 art+=drawArrow(arId,`M120 62 Q122 50 132 48`);
 return {art,shadowX:140,shadowRx:64};
},

badminton(t,other,mgId,arId){
 const facing=1,hip=[136,96],sh=fk(hip,lerp(-82,-92,t),TORSO);
 const ankleN=[168,FLOOR_Y-ANKLE_H],ankleF=[104,FLOOR_Y-ANKLE_H];
 const kneeN=solveIK(hip,ankleN,THIGH,SHIN,-1),kneeF=solveIK(hip,ankleF,THIGH,SHIN,-1);
 const elN=fk(sh,lerp(28,-12,t),UPPER_ARM),wrN=fk(elN,lerp(-4,-20,t),FOREARM);
 const elF=fk(sh,lerp(140,126,t),UPPER_ARM),wrF=fk(elF,lerp(100,118,t),FOREARM);
 const rAngle=lerp(-18,-38,t);
 const rEnd=fk(wrN,rAngle,20),rHead=fk(wrN,rAngle,29);
 const bird=[lerp(252,232,t),lerp(46,34,t)];
 let art='';
 art+=drawLeg(hip,kneeF,ankleF,facing,true,true)+drawArm(sh,elF,wrF,true);
 art+=drawHead(sh,hip,facing,lerp(0,-6,t));
 art+=drawTorso(hip,sh,facing,null,mgId);
 art+=drawLeg(hip,kneeN,ankleN,facing,false,true)+drawArm(sh,elN,wrN,false);
 // Badminton racket
 art+=line(wrN,rEnd,C.rubber,2.6);
 art+=ell(rHead,8,11,'none',C.top,2.2,rAngle+90);
 art+=line(add(rHead,[-5,-3]),add(rHead,[5,-3]),C.steelLt,0.7)+line(add(rHead,[-5,3]),add(rHead,[5,3]),C.steelLt,0.7);
 // Shuttlecock
 art+=ell(bird,3.5,3.5,'#fff',C.rubber,0.8)+`<path d="M${n(bird[0]+2)} ${n(bird[1]-2)} L${n(bird[0]+12)} ${n(bird[1]-8)} L${n(bird[0]+13)} ${n(bird[1]+2)} Z" fill="#fff" stroke="${C.steelLt}" stroke-width="0.9"/>`;
 art+=drawArrow(arId,`M196 86 Q204 54 184 36`);
 return {art,shadowX:138,shadowRx:62};
}

};

function renderWalk(t,other,strideScale,arId,brisk){
 const facing=1,s=other?-1:1,u=(t-0.5)*2*s; // -1..+1 swing
 const bob=Math.abs(Math.cos(Math.PI*t))*3*strideScale;
 const hip=[156,89-bob],sh=fk(hip,brisk?-82:-88,TORSO);
 const stride=26*strideScale;
 const ankleN=[156+stride*u,FLOOR_Y-ANKLE_H-Math.max(0,u)*6*strideScale];
 const ankleF=[156-stride*u,FLOOR_Y-ANKLE_H-Math.max(0,-u)*6*strideScale];
 const kneeN=solveIK(hip,ankleN,THIGH,SHIN,-1),kneeF=solveIK(hip,ankleF,THIGH,SHIN,-1);
 const elN=fk(sh,90+u*28*strideScale,UPPER_ARM),wrN=fk(elN,brisk?20+u*15:72+u*20,FOREARM);
 const elF=fk(sh,90-u*28*strideScale,UPPER_ARM),wrF=fk(elF,brisk?20-u*15:72-u*20,FOREARM);
 let art='';
 art+=drawLeg(hip,kneeF,ankleF,facing,true,ankleF[1]>=FLOOR_Y-ANKLE_H-1,ankleF[1]<FLOOR_Y-ANKLE_H-1?18:0);
 art+=drawArm(sh,elF,wrF,true);
 art+=drawHead(sh,hip,facing,0);
 art+=drawTorso(hip,sh,facing,null,'');
 art+=drawLeg(hip,kneeN,ankleN,facing,false,ankleN[1]>=FLOOR_Y-ANKLE_H-1,ankleN[1]<FLOOR_Y-ANKLE_H-1?18:0);
 art+=drawArm(sh,elN,wrN,false);
 if(brisk){
  art+=line([72,62],[98,62],C.steelLt,1.6,'opacity="0.65"')+line([62,78],[92,78],C.steelLt,1.6,'opacity="0.45"');
 }
 art+=drawArrow(arId,`M192 92 L222 92`);
 return {art,shadowX:156,shadowRx:44};
}

function frame(id,t,other=false){
 if(!Object.hasOwn(P,id))return '';
 const safeT=Math.max(0,Math.min(1,Number(t)||0));
 const res=P[id](safeT,!!other,'mg-'+id,'ar-'+id);
 return shell(id,res.art,info[id][0],res.shadowX,res.shadowRx,res.showFloor!==false);
}

function scene(id,stage=0){return Object.hasOwn(P,id)?frame(id,stage):'';}

// ============================================================
// 4. Muscle plates (reads window.MusclePlates from anatomy.js)
// ============================================================
function plate(id,back){
 const parts=window.MusclePlates?.[+back];if(!parts)return '';
 const regions={
 lat:['','lat'],dbrow:['','lat middle'],cabrow:['','lat middle'],
 pronew:['','middle scap rear'],facepull:['','middle rear'],dbreverse:['','rear middle'],reversepec:['','rear middle'],
 deadbug:['abs obliques',''],plank:['abs obliques',''],bird:['abs obliques','gluteal'],pallof:['obliques abs',''],crunch:['abs',''],
 floorpress:['chest','triceps'],inclinepush:['chest','triceps'],squeeze:['chest',''],chestpress:['chest','triceps'],inclinedb:['chest','triceps'],pecdeck:['chest',''],
 glute:['','max'],hipthrust:['','max'],legpress:['quadriceps','max'],chair:['quadriceps','max'],goblet:['quadriceps','max'],dbhinge:['','max hamstring'],abduct:['','med'],clamshell:['','med'],calf:['','calves'],legcurl:['','hamstring'],ankle:['tibialis','calves'],
 dbshoulder:['deltoids','triceps'],machinepress:['deltoids','triceps'],lateral:['deltoids','deltoids'],curl:['biceps',''],triceps:['','triceps'],pushdown:['','triceps']
 };
 const target=(regions[id]?.[+back]||'').split(' ');
 const grad='mp'+id+(back?'b':'f');
 const name=back?'背面':'正面';
 const svg=Object.entries(parts).map(([k,paths])=>paths.map((d,i)=>{
  const part=k==='upper-back'?(i%2?'lat':'scap'):k==='trapezius'?'middle':k==='gluteal'?(i===0||i===3?'med':'max'):k==='deltoids'&&back?'rear':k;
  const hit=target.includes(part)||target.includes(k);
  const fill=hit?'url(#'+grad+')':k==='hair'?'#59687c':k==='head'||k==='neck'?'#c4ced6':i%2?'#a6b5c4':'#afbfcb';
  return '<path '+(hit?'data-region="'+part+'" ':'')+'fill="'+fill+'" stroke="'+(hit?'#b33132':'#8093a6')+'" stroke-width="1.6" d="'+d+'"/>';
 }).join('')).join('');
 return '<svg viewBox="'+(back?'798 -10 690 1470':'-26 -10 690 1470')+'" role="img" aria-label="'+name+'肌群"><defs><linearGradient id="'+grad+'" x2=".6" y2="1"><stop stop-color="#ff8366"/><stop offset=".62" stop-color="#e4473e"/><stop offset="1" stop-color="#ad2a38"/></linearGradient></defs>'+svg+'</svg>';
}

// ============================================================
// 5. Player, loop binding & teaching-card HTML
// ============================================================
function player(id){
 const labels=stageLabels(id);
 const view={
  dbreverse:'正面俯身视图 · 双臂向两侧展开成 T 形',
  pronew:'俯卧俯视图 · 手肘轻抬成 W 形',
  lat:'背面坐姿视图 · 肘沿体侧下拉',
  reversepec:'背面坐姿视图 · 双臂向两侧展开',
  pecdeck:'正面坐姿视图 · 双臂环抱合拢',
  abduct:'正面坐姿视图 · 双膝向外平稳打开',
  pallof:'正面站姿视图 · 绳索侧拉、双手前推',
  dbshoulder:'正面坐姿视图 · 竖直上推',
  machinepress:'正面坐姿视图 · 器械竖直上推',
  lateral:'正面站姿视图 · 手肘微屈向两侧抬起',
  deadbug:'仰卧侧视 · 青色腕带与脚带标出本侧动作',
  bird:'四点跪姿 · 橙色标记标出对侧伸出的手脚',
  plank:'前臂平板支撑 · 肘在肩下、头肩髋踝成一线',
  clamshell:'侧卧蚌式 · 骨盆稳定、双脚贴合开合',
  squeeze:'仰卧侧视 · 双铃始终轻贴',
  walk20:'快走有氧示范',
  badminton:'持拍挥拍准备示意'
 }[id]||(labels.length===8?'左右各一次':'统一骨骼循环示范');
 return '<div class="trainer" data-movement="'+id+'"><div class="movie"><div class="camera">'+view+'</div><div class="pose-window">'+frame(id,0)+'</div></div><div class="cue-strip"><b>1 / '+labels.length+'</b><strong>'+labels[0]+'</strong></div><div class="phase-track">'+labels.map((l,i)=>'<button type="button" title="'+l+'" aria-label="第'+(i+1)+'步 '+l+'" data-frame="'+i+'"></button>').join('')+'</div><div class="transport"><button type="button" data-ctrl="prev">‹ 上一步</button><button type="button" data-ctrl="toggle">播放</button><button type="button" data-ctrl="next">下一步 ›</button></div></div>';
}

let stopLast;
function bind(modal,id){
 stopLast?.();const box=modal.querySelector('.trainer');if(!box||!Object.hasOwn(P,id)||!box.querySelectorAll)return;
 const labels=stageLabels(id),nodes=Array.from(box.querySelectorAll('[data-frame]')),play=box.querySelector('[data-ctrl="toggle"]'),screen=box.querySelector('.pose-window');
 let timer=0,last=-1,elapsed=0,rate=1300,running=!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches,start=performance.now(),painted=-100;
 function show(n,ratio){
  const part=n%4,other=n>3,walk=['walk3','walk20','rest'].includes(id);
  const u=(1-Math.cos(Math.PI*ratio))/2;
  const level=part===0?0:part===1?u:part===2?1:1-u;
  const mirror=walk?part===3:other;
  if(n!==last){
   last=n;box.querySelector('.cue-strip strong').textContent=labels[n];box.querySelector('.cue-strip b').textContent=(n+1)+' / '+labels.length;
   nodes.forEach((el,i)=>el.setAttribute('aria-current',String(i===n)));
  }
  const code=Math.round(level*40)+(mirror?100:0);
  if(code!==painted){screen.innerHTML=frame(id,level,mirror);painted=code;}
 }
 function loop(now){
  if(!modal.open||!box.isConnected||!running)return;
  elapsed=(now-start)/rate;const n=Math.floor(elapsed);show(n%labels.length,elapsed-n);
  timer=requestAnimationFrame(loop);
 }
 const sync=()=>{cancelAnimationFrame(timer);play.textContent=running?'Ⅱ 暂停':'▶ 播放';if(running){start=performance.now()-elapsed*rate;timer=requestAnimationFrame(loop);}};
 box.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;
  if(b.dataset.ctrl==='toggle')running=!running;
  else{running=false;let i=b.dataset.frame===undefined?last+(b.dataset.ctrl==='prev'?-1:1):Number(b.dataset.frame);
   i=(i+labels.length)%labels.length;elapsed=i+([0,.56,0,.73][i%4]);show(i,elapsed-i);}
  sync();
 });
 const stop=()=>{running=false;cancelAnimationFrame(timer);modal.removeEventListener('close',stop);};
 modal.addEventListener('close',stop);stopLast=stop;show(0,0);sync();
}

const safe=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

function details(id,c,e,d,rest,notes){
 const m=info[id];let x=c||extras[id];if(!Object.hasOwn(P,id)||!m||!x)return '';
 const [en,eq,region,cue,levels,alt,altID,breath]=m,group=groups[id]||'target',free=!levels,staticMove=id==='plank'||id==='posture';
 const doseLabels=free?(id==='ankle'?[['建议次数','20 次'],['节奏','慢速'],['器械',eq]]:[['建议时长',id==='walk3'?'3 分钟':(e.mins||5)+' 分钟'],['节奏','舒适'],['器械',eq]]):[['组数',d.sets],['每组',d.reps+' '+d.unit],['组间休息',rest+'s']];
 if(id==='plank')x={...x,setup:'俯卧，双肘放在肩膀正下方，前臂平行向前，手掌贴垫。',finish:'脚趾踩实，前臂推地，抬起躯干。目光落在垫面，保持自然呼吸。想结束时先落膝。',cue:'腹部轻收、臀部稳定，身体从头到脚跟接近一条直线'};
 if(id==='clamshell')x={...x,setup:'侧卧，头下垫好支撑，双膝弯曲，双脚叠放。上侧手搭在髋部。',finish:'两脚保持接触，缓缓抬起上侧膝盖。骨盆要后滚时就停下，慢慢合拢。完成一侧再翻身换边。',cue:'上侧臀部外侧发力，手下的骨盆保持稳定'};
 if(id==='bird')x={...x,finish:'右手向前、左腿向后伸，收回到四点跪姿。再换左手和右腿。橙色标记表示伸出的手和脚。'};
 if(id==='lat')x={...x,setup:'调整座椅和压腿垫，让双脚踩稳。正握横杆，双手略宽于肩。',finish:'肘向下、向身体两侧靠拢，杆拉至上胸前方。保持颈部自然，控制横杆回升。',cue:'腋下到背部两侧收紧，别把横杆拉到颈后'};
 if(id==='pronew')x={...x,muscle:'中下斜方肌、肩胛周围肌群',cue:'肩胛骨向脊柱轻收，肩膀远离耳朵',finish:'手和肘一同轻抬离垫，保持 W 形。额头留在毛巾上，别抬胸借力。'};
 if(id==='deadbug')x={...x,setup:'仰卧，髋膝弯曲约 90°，双臂向上。伸展幅度以腰部保持稳定为限。',finish:'右臂向头顶方向伸、左腿向前伸。回中后换左臂和右腿。每侧伸出再收回算该侧一次。'};
 const step1=x.setup,step2=(id==='glute'?'双脚踩稳，轻收腹，不让肋骨抬起。':id==='plank'?'保持头、肩、髋在同一条斜线上。':cue+'。'),step3=x.finish,step4=staticMove?'保持自然呼吸；疲劳时结束并放松。':free?'舒适为先，可以随时暂停。':'缓慢回程，重新稳定姿势后再重复。';
 const refs={lat:['https://www.acefitness.org/resources/everyone/exercise-library/158/seated-lat-pulldown/','ACE 高位下拉图解'],pronew:['https://www.acefitness.org/resources/everyone/exercise-library/249/prone-scapular-shoulder-stabilization-series-i-y-t-w-o-formation/','ACE 俯卧 W 举图解'],deadbug:['https://health.clevelandclinic.org/best-core-exercises','克利夫兰诊所 · 死虫式']};
 const linkNHS=refs[id]?'<a target="_blank" rel="noopener noreferrer" href="'+refs[id][0]+'">'+refs[id][1]+' ↗</a>':['glute','goblet','calf','chair'].includes(id)?'<a target="_blank" rel="noopener noreferrer" href="https://www.nth.nhs.uk/resources/lower-limb-exercise-and-education/">NHS 下肢动作参考 ↗</a>':'';
 const alternate=altID===id?safe(alt):'<button type="button" class="ghost small guide-alt" data-action="v2-detail" data-id="'+safe(altID)+'">'+safe(alt)+' →</button>';
 return '<article class="guide"><div class="guide-sub"><div>'+safe(en)+'</div><span>'+safe(eq)+'</span></div>'+
 player(id)+
 '<div class="guide-dose">'+doseLabels.map(([k,val])=>'<div><span>'+safe(k)+'</span><strong>'+safe(val)+'</strong></div>').join('')+'</div>'+
 (group==='whole'?'':'<section class="guide-section"><h3>目标肌群</h3><div class="guide-muscle"><div class="guide-bodies"><div>'+plate(id,false)+'<b>正面</b></div><div>'+plate(id,true)+'<b>背面</b></div></div><div><strong>'+safe(x.muscle)+'</strong><p>'+safe(region)+'</p><p class="guide-cue">'+safe(cue)+'</p></div></div><div class="plate-key">红色标出主要训练区域</div></section>')+
 '<section class="guide-section"><h3>动作步骤</h3><ol class="guide-steps">'+[['准备',step1],['稳定',step2],['发力',step3],['还原 / 结束',step4]].map(([title,txt])=>'<li><div><strong>'+title+'</strong><p>'+safe(txt)+'</p></div></li>').join('')+'</ol></section>'+
 '<section class="guide-section guide-good"><h3>✓ 正确发力感</h3><p>'+safe(x.cue)+'。动作应当可控，目标区域有发力感；不必追求酸痛。</p><h3>呼吸方式</h3><p>'+safe(breath)+'。</p></section>'+
 '<section class="guide-section guide-warn"><h3>✕ 常见错误</h3><p>'+safe(x.error)+'</p><p>出现明显疼痛、麻木或异常不适时停止，不要硬撑。</p></section>'+
 (levels?'<section class="guide-section"><h3>难度进阶</h3><div class="guide-levels">'+levels.split('|').map((title,i)=>'<div><b>Lv.'+(i+1)+'</b><span>'+safe(title)+'</span><strong>'+(id==='plank'?'按稳定时长':i===0?'2 组 × '+safe(x.reps||d.reps)+safe(d.unit):i===3?'按能力调整':'2–3 组 × '+safe(x.reps||d.reps)+safe(d.unit))+'</strong></div>').join('')+'</div><p class="guide-note">动作稳定、能呼吸、没有疼痛或次日加重，再尝试下一档。等级不绑定 XP。</p></section>':'')+
 '<section class="guide-section"><h3>替代动作</h3>'+alternate+'</section>'+
 '<section class="guide-section guide-sources"><h3>动作参考</h3><a target="_blank" rel="noopener noreferrer" href="https://www.acefitness.org/resources/everyone/exercise-library/">ACE 动作库 ↗</a>'+linkNHS+'<p class="guide-note">分解动画供学习动作顺序，肌群图仅标示大致区域。器械结构以现场为准。<a href="https://github.com/HichamELBSI/react-native-body-highlighter" target="_blank" rel="noopener noreferrer">肌群底图来源 · MIT</a></p></section></article>';
}

window.MovementGuide={has:id=>Object.hasOwn(P,id)&&Object.hasOwn(info,id),details,scene,info,bind,frame,stageLabels};
})();

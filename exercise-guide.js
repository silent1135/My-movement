/* 动一点 V2.6 — static exercise illustrations and teaching-card metadata. */
(function(){
'use strict';
const P=(s,view='side',face='right')=>{const a=s.split(' ').map(x=>x.split(',').map(Number));if(a.length!==7&&a.length!==11)throw Error('Bad pose '+s);return {a,view,face}};
const F=s=>P(s,'front','front'), B=s=>P(s,'front','back'), L=s=>P(s,'side','left'), U=s=>P(s,'side','up'), D=s=>P(s,'side','down');
const stand=L('77,17 77,35 80,67 69,54 58,69 81,88 82,110');
const sit=P('66,19 67,36 67,73 84,52 97,61 104,75 104,109');
const walk1=P('80,15 80,33 82,67 66,51 51,61 110,83 131,110 87,51 106,58 62,86 41,110');
const walk2=P('86,15 86,33 88,67 101,51 120,60 65,85 47,110 70,53 52,62 112,84 132,110');
const bridge0=U('26,98 45,102 87,104 64,109 84,109 117,72 143,109');
const bridge1=U('26,98 45,102 87,79 64,109 84,109 118,62 143,109');
const row0=L('48,27 59,44 103,65 62,67 64,89 103,87 102,110 44,66 39,90 126,88 141,110');
const row1=L('48,27 59,44 103,65 83,42 70,64 103,87 102,110 44,66 39,90 126,88 141,110');
const press0=U('28,99 47,102 91,103 45,106 45,82 119,72 143,109 53,107 53,82 124,75 148,109');
const press1=U('28,99 47,102 91,103 47,77 47,50 119,72 143,109 53,77 53,50 124,75 148,109');
const shoulder0=F('89,19 89,37 89,73 61,56 61,31 70,87 69,110 117,56 117,31 108,87 109,110');
const shoulder1=F('89,19 89,37 89,73 69,20 64,7 70,87 69,110 109,20 114,7 108,87 109,110');
const squash0=L('88,16 88,34 90,67 74,48 85,44 92,90 92,110');
const squash1=L('73,35 81,50 112,76 67,63 77,58 79,83 94,110');
const A={
dbrow:[row0,row1,'dbbench','back','w'],
dbreverse:[D('53,33 66,47 108,67 65,70 60,90 111,88 109,110 77,70 74,90 126,89 134,110'),D('53,33 66,47 108,67 43,49 20,53 111,88 109,110 96,42 121,35 126,89 134,110'),'db','rearshoulder','w'],
pronew:[D('31,97 50,98 95,105 63,108 40,108 125,105 148,106 65,87 45,86 128,101 153,105'),D('31,91 50,94 95,105 63,83 43,74 125,105 148,106 70,77 50,68 128,101 153,105'),'mat','back','w'],
lat:[F('89,30 89,47 89,78 63,23 52,8 68,90 68,110 115,23 126,8 110,90 110,110'),F('89,30 89,47 89,78 56,60 57,43 68,90 68,110 122,60 121,43 110,90 110,110'),'lat','back','w'],
cabrow:[P('56,32 56,49 56,79 86,58 119,58 95,80 134,91'),P('56,32 56,49 56,79 38,60 64,59 95,80 134,91'),'cabrow','back','w'],
facepull:[P('56,16 56,34 58,67 88,35 127,36 58,88 58,110 82,39 123,40 62,89 68,110'),P('56,16 56,34 58,67 34,48 58,30 58,88 58,110 43,46 62,34 62,89 68,110'),'face','rearshoulder','w'],
deadbug:[U('23,98 44,103 86,104 44,74 44,46 85,74 115,74 49,75 49,46 89,72 119,72'),U('23,98 44,103 86,104 24,82 7,70 110,96 145,96 49,75 49,46 89,72 119,72'),'mat','core','w'],
plank:[D('36,64 52,76 97,89 52,108 78,108 127,101 151,109'),D('36,64 52,76 97,89 52,108 78,108 127,101 151,109'),'mat','core','hip'],
bird:[D('134,48 115,61 70,64 115,85 115,109 70,89 42,109 109,85 109,109 75,89 47,109'),D('134,48 115,61 70,64 143,60 167,58 42,64 13,64 109,85 109,109 75,89 47,109'),'mat','core','w'],
pallof:[F('76,17 76,35 77,67 56,53 75,47 65,88 64,110 96,53 77,47 89,88 90,110'),F('76,17 76,35 77,67 66,53 75,60 65,88 64,110 87,53 77,60 89,88 90,110'),'pallof','core','w'],
crunch:[P('55,21 55,39 61,77 76,44 83,32 94,78 95,110'),P('82,41 71,53 61,77 91,60 96,48 94,78 95,110'),'crunch','core','shoulder'],
floorpress:[press0,press1,'matdb','chest','w'],
inclinepush:[L('35,30 48,45 93,74 35,68 23,76 119,93 143,110'),L('24,49 38,63 91,84 57,77 23,76 119,96 143,110'),'box','chest','shoulder'],
squeeze:[press0,press1,'squeeze','chest','w'],
chestpress:[P('48,22 49,40 49,77 44,59 67,56 83,79 83,110'),P('48,22 49,40 49,77 78,54 118,54 83,79 83,110'),'chestmachine','chest','w'],
inclinedb:[P('32,44 48,57 84,87 42,76 57,58 119,83 124,110'),P('32,44 48,57 84,87 51,40 53,15 119,83 124,110'),'inclinebench','chest','w'],
pecdeck:[F('89,19 89,37 89,76 51,49 47,31 69,94 68,110 127,49 131,31 109,94 110,110'),F('89,19 89,37 89,76 69,49 87,45 69,94 68,110 109,49 91,45 109,94 110,110'),'pec','chest','w'],
glute:[bridge0,bridge1,'mat','glute','hip'],
goblet:[squash0,squash1,'goblet','quadglute','hip'],
dbhinge:[L('88,17 88,35 90,67 74,53 74,74 92,88 92,110'),D('42,41 59,52 101,68 63,75 64,93 91,88 93,110'),'db','hamglute','hip'],
clamshell:[L('29,92 48,96 94,99 68,106 90,108 119,79 148,105 56,109 72,110 122,83 148,105'),L('29,92 48,96 94,99 68,106 90,108 113,56 148,105 56,109 72,110 122,83 148,105'),'mat','glutemed','knee'],
calf:[P('77,17 77,35 80,67 98,50 119,50 81,88 82,110'),P('79,9 79,27 82,59 98,42 119,50 85,80 90,103'),'support','calf','hip'],
hipthrust:[U('25,84 47,88 86,100 70,88 85,88 119,72 142,109'),U('25,84 47,88 89,66 70,70 89,66 119,65 142,109'),'hipbench','glute','hip'],
legpress:[P('32,52 50,66 83,93 64,85 77,89 104,62 139,67'),P('32,52 50,66 83,93 64,85 77,89 114,76 150,52'),'legpress','quadglute','ankle'],
abduct:[F('89,19 89,37 89,76 68,57 70,77 78,88 77,110 110,57 108,77 100,88 101,110'),F('89,19 89,37 89,76 68,57 70,77 50,89 49,110 110,57 108,77 128,89 129,110'),'abduct','glutemed','knee'],
legcurl:[P('45,20 45,38 45,76 66,56 75,70 89,76 131,80'),P('45,20 45,38 45,76 66,56 75,70 89,76 76,110'),'legcurl','ham','ankle'],
dbshoulder:[shoulder0,shoulder1,'seatdb','shoulder','w'],
lateral:[F('89,17 89,35 89,67 67,62 65,88 78,88 77,110 111,62 113,88 100,88 101,110'),F('89,17 89,35 89,67 50,39 22,44 78,88 77,110 128,39 156,44 100,88 101,110'),'db','shoulder','w'],
curl:[P('78,17 78,35 80,67 83,59 86,86 81,88 82,110'),P('78,17 78,35 80,67 83,59 94,34 81,88 82,110'),'db','biceps','w'],
triceps:[U('29,99 48,102 92,103 47,65 20,64 120,72 143,110'),U('29,99 48,102 92,103 47,65 47,39 120,72 143,110'),'matdb','triceps','w'],
machinepress:[shoulder0,shoulder1,'shouldermachine','shoulder','w'],
reversepec:[B('89,19 89,37 89,76 69,49 85,47 69,94 68,110 109,49 93,47 109,94 110,110'),B('89,19 89,37 89,76 53,41 26,43 69,94 68,110 125,41 152,43 109,94 110,110'),'reversepec','rearshoulder','w'],
pushdown:[P('66,17 66,35 68,67 80,58 105,44 70,88 71,110'),P('66,17 66,35 68,67 80,58 81,86 70,88 71,110'),'pushdown','triceps','w'],
walk3:[walk1,walk2,'none','whole','ankle'],
ankle:[P('47,21 47,39 47,74 64,56 77,73 91,77 91,106'),P('47,21 47,39 47,74 64,56 77,73 91,77 91,106'),'ankle','calf','ankle'],
posture:[P('46,21 46,39 47,74 67,56 78,70 89,77 90,110'),P('49,21 49,39 49,74 69,56 80,70 91,77 92,110'),'seat','whole','hip'],
chair:[P('64,34 76,49 54,76 97,57 111,57 92,78 89,110'),P('87,17 87,35 89,67 103,49 112,40 89,89 89,110'),'chairsit','quadglute','hip'],
walk20:[walk1,walk2,'none','whole','ankle'],
badminton:[P('86,17 86,35 87,67 74,54 61,67 105,86 125,110 107,53 120,44 66,89 51,110'),P('86,17 86,35 87,67 74,54 61,67 105,86 125,110 109,20 127,10 66,89 51,110'),'racket','whole','w'],
rest:[walk1,walk2,'none','whole','ankle']
};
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
const colors={skin:'#d7a184',skinDark:'#bd8068',stroke:'#514a58',top:'#536d86',topDark:'#3e526d',short:'#3a4057',shortDark:'#30364c',shoe:'#e7edf0',red:'#eb745c',eq:'#8595a5',eqDark:'#62788c',bg:'#f7f4ee',line:'#d4d9db',mat:'#b8c2d5'};
const n=x=>Number(x.toFixed(1)), add=(a,b,k=1)=>[a[0]+b[0]*k,a[1]+b[1]*k], sub=(a,b)=>[a[0]-b[0],a[1]-b[1]], vnorm=(a,b)=>{const d=sub(b,a),l=Math.hypot(...d)||1;return [-d[1]/l,d[0]/l]}, mix=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t], xy=a=>a.map(n).join(' '), pts=a=>a.map(x=>x.map(n).join(',')).join(' ');
const line=(a,b,c,w=2,extra='')=>'<path d="M'+xy(a)+' L'+xy(b)+'" stroke="'+c+'" stroke-width="'+w+'" stroke-linecap="round" fill="none" '+extra+'/>';
const ellipse=(a,rx,ry,fill,stroke='none',sw=0)=>'<ellipse cx="'+n(a[0])+'" cy="'+n(a[1])+'" rx="'+rx+'" ry="'+ry+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+sw+'"/>';
const rect=(x,y,w,h,fill=colors.eq,rx=3)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+rx+'" fill="'+fill+'"/>';
const poly=(p,fill,stroke=colors.stroke,sw=.65)=>'<polygon points="'+pts(p)+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+sw+'" stroke-linejoin="round"/>';
function limb(a,b,wa,wb,fill,stroke=colors.stroke){const z=vnorm(a,b),m=mix(a,b,.5),q=[add(a,z,wa),add(m,z,(wa+wb)*.53),add(b,z,wb),add(b,z,-wb),add(m,z,-(wa+wb)*.53),add(a,z,-wa)];return '<path d="M'+xy(q[0])+' Q'+xy(q[1])+' '+xy(q[2])+' L'+xy(q[3])+' Q'+xy(q[4])+' '+xy(q[5])+' Z" fill="'+fill+'" stroke="'+stroke+'" stroke-width=".65" stroke-linejoin="round"/>';}
function joint(a,r,fill){return ellipse(a,r,r,fill)}
function shoe(a,k,face,front,tip=0){const sign=face==='left'?-1:1;const off=front?0:sign*5;return '<g transform="translate('+n(a[0]+off)+' '+n(a[1])+') rotate('+tip+')">'+rect(front?-5:sign<0?-12:-4,-4,front?10:15,6,colors.shoe,2)+line([front?-5:sign<0?-12:-4,2],[front?5:sign<0?3:11,2],colors.stroke,1)+'</g>';}
function weight(a,angle=0){return '<g transform="translate('+xy(a)+') rotate('+angle+')">'+rect(-7,-1.4,14,3,'#667489',1)+rect(-9,-5,4.5,10,'#39495f',1.5)+rect(4.5,-5,4.5,10,'#39495f',1.5)+line([-7,-3],[-7,3],'#91a2b1',1)+line([7,-3],[7,3],'#91a2b1',1)+'</g>';}
function getPose(p){const [h,s,b,e1,w1,k1,a1,e2,w2,k2,a2]=p.a,front=p.view==='front';
const s1=front?add(s,[-13,0]):s, s2=front?add(s,[13,0]):add(s,[4,-3]), b1=front?add(b,[-7,0]):b,b2=front?add(b,[4,0]):add(b,[5,-3]);
return {h,s,b,s1,s2,b1,b2,e1,w1,k1,a1,e2:e2||add(e1,[5,-3]),w2:w2||add(w1,[5,-3]),k2:k2||add(k1,[5,-3]),a2:a2||add(a1,[5,-2]),front,face:p.face};}
function equipment(type,z,stage){const {s,b,k1,w1,w2,a1}=z;let under='',over='';
const rail=(a,b)=>line(a,b,colors.eqDark,4);
const chair=(x,y,width=44)=>rect(x,y,width,5,colors.eqDark)+rail([x+5,y+4],[x+5,112])+rail([x+width-5,y+4],[x+width-5,112]);
const cable=(x,y,a)=>ellipse([x,y],3.5,3.5,colors.eqDark)+line([x,y],a,colors.eqDark,1.4,'stroke-dasharray="3 2"');
const tower=(x)=>rail([x,8],[x,112])+rail([x-11,8],[x+9,8])+rect(x-6,78,12,34,'#98a6ae',2)+rail([x-13,113],[x+13,113]);
const bar=(a,b)=>line(a,b,colors.eqDark,3);
if(['mat','matdb','squeeze','hipbench'].includes(type))under+=rect(7,111,163,5,colors.mat,2);
if(type==='dbbench')under+=chair(16,90,33);
if(['seat','seatdb','ankle','crunch','chestmachine','shouldermachine','pec','reversepec','abduct','legcurl','lat','cabrow'].includes(type)){const x=type==='cabrow'?35:type==='legcurl'?24:type==='crunch'?38:type==='chestmachine'?30:type==='ankle'||type==='seat'?32:49;under+=chair(x,b[1]+4,type==='cabrow'?44:60);if(!['cabrow','lat','ankle','reversepec'].includes(type))under+=rect(x-3,39,6,39,colors.eq,2);}
if(type==='chairsit')under+=chair(25,81,48)+rect(24,41,5,42,colors.eq);
if(type==='box')under+=rect(7,77,24,35,colors.eqDark,3)+rect(5,74,28,5,colors.eq,2);
if(type==='inclinebench')under+=rail([29,48],[95,99])+rail([95,99],[95,112])+rail([37,56],[37,112])+bar([81,91],[116,91]);
if(type==='hipbench'){under+=rect(10,90,48,22,colors.eqDark)+rect(8,87,52,6,colors.eq);over+=line([b[0]-11,b[1]+2],[b[0]+11,b[1]+2],colors.eqDark,7)+line([b[0]+7,b[1]+2],[153,113],colors.eqDark,3);}
if(type==='support')under+=rail([119,47],[119,112])+bar([118,47],[136,47]);
if(type==='lat'){under+=tower(155)+bar([89,8],[155,8]);over+=cable(89,8,[(w1[0]+w2[0])/2,w1[1]])+bar(w1,w2);}
if(type==='cabrow'){under+=tower(155)+bar([122,92],[146,92]);over+=cable(155,59,w1)+bar(w1,add(w1,[0,7]));}
if(['face','pushdown','pallof'].includes(type)){under+=tower(155);const y=type==='face'?36:type==='pallof'?48:12;over+=cable(155,y,w1)+line(w1,add(w1,[4,7]),colors.eqDark,2.5);}
if(type==='crunch'){under+=rail([24,20],[24,101]);over+=bar([24,40],w1);}
if(type==='chestmachine'){under+=rail([26,36],[26,94]);over+=line([27,45],w1,colors.eq,3)+bar(w1,add(w1,[0,-5]));}
if(type==='shouldermachine'){under+=rail([38,12],[38,111])+rail([140,12],[140,111]);over+=line([38,16],w1,colors.eq,3)+line([140,16],w2,colors.eq,3)+bar(w1,add(w1,[8,0]))+bar(w2,add(w2,[-8,0]));}
if(type==='pec'||type==='reversepec'){under+=rail([20,22],[20,112])+rail([158,22],[158,112]);over+=line([20,29],w1,colors.eq,2.5)+line([158,29],w2,colors.eq,2.5)+bar(w1,add(w1,[0,5]))+bar(w2,add(w2,[0,5]));}
if(type==='legpress'){under+=rail([16,47],[83,98])+rail([83,98],[83,112])+rail([112,96],[169,45]);over+=line([a1[0]-2,a1[1]-13],[a1[0]+11,a1[1]+4],colors.eqDark,6);}
if(type==='abduct')over+=line([k1[0]-5,k1[1]-5],[k1[0]-5,k1[1]+5],colors.eqDark,5)+line([z.k2[0]+5,z.k2[1]-5],[z.k2[0]+5,z.k2[1]+5],colors.eqDark,5);
if(type==='legcurl'){under+=rail([89,77],[89,111]);over+=ellipse([a1[0],a1[1]-5],6,5,colors.eqDark);}
if(type==='racket'){const r=add(w2,[11,18*stage-13]);over+=line(w2,r,colors.eqDark,2)+ellipse(add(r,[5,10*stage-8]),7,10,'none',colors.eqDark,1.7)+line(add(r,[-1,-12]),add(r,[11,-4]),colors.eq,.7);}
if(['db','matdb','seatdb','inclinebench','dbbench','squeeze','goblet'].includes(type)){over+=weight(w1,type==='goblet'?90:0);if(z.front&&type!=='goblet'||['matdb','inclinebench','squeeze'].includes(type))over+=weight(w2);if(type==='db'&&z.face==='down'){if(z.w1[0]<70)over+=weight(w2);else under+=weight(w2);}}
return {under,over};
}
function person(z,group,type,stage){const {h,s,b,s1,s2,b1,b2,e1,w1,k1,a1,e2,w2,k2,a2,front,face}=z;
const c=colors, backFace=face==='back', far=!front, sideSign=face==='left'?-1:1;
const leg=(hip,k,a,dark,i)=>{const shorts=dark?c.shortDark:c.short,skin=dark?c.skinDark:c.skin, mid=mix(hip,k,.4);let q=limb(hip,mid,7.3,6.8,shorts)+limb(mid,k,6.7,4.2,skin)+joint(k,4.1,skin)+limb(k,a,4.7,2.6,skin);if(['quadglute'].includes(group))q+=limb(mix(hip,k,.30),mix(hip,k,.79),3.4,2.7,c.red,'none');if(['ham','hamglute'].includes(group))q+=limb(mix(hip,k,.22),mix(hip,k,.83),3.4,2.5,c.red,'none');if(group==='calf')q+=limb(mix(k,a,.15),mix(k,a,.68),3,2,c.red,'none');if(type==='ankle'){return q+line(a,add(a,[13*Math.cos(-.68+stage*1.19),13*Math.sin(-.68+stage*1.19)]),metal,5)}let tilt=type==='ankle'?(-24+53*stage):type==='support'?48*stage:0;return q+shoe(a,k,face,front,tilt);};
const arm=(sh,e,w,dark)=>{const col=dark?c.skinDark:c.skin;return roundedArm(sh,e,w,col);};
let out=leg(b2,k2,a2,far,2)+arm(s2,e2,w2,far);const norm=vnorm(s,b),neck=mix(h,s,.32);
out+=limb(neck,s,3.2,4.2,c.skin);
const waist=mix(s,b,.72), shoulderWidth=front?14:8.4, hipWidth=front?10:9;
const sl=add(s,norm,shoulderWidth),sr=add(s,norm,-shoulderWidth),wl=add(waist,norm,6.8),wr=add(waist,norm,-6.8),bl=add(b,norm,hipWidth),br=add(b,norm,-hipWidth),cl=add(mix(s,b,.32),norm,shoulderWidth*.96),cr=add(mix(s,b,.32),norm,-shoulderWidth*.96);
out+='<path d="M'+xy(sl)+' Q'+xy(cl)+' '+xy(wl)+' Q'+xy(add(mix(waist,b,.5),norm,8))+' '+xy(bl)+' L'+xy(br)+' Q'+xy(add(mix(waist,b,.5),norm,-8))+' '+xy(wr)+' Q'+xy(cr)+' '+xy(sr)+' Q'+xy(add(s,sub(s,b),.07))+' '+xy(sl)+' Z" fill="'+c.top+'" stroke="'+c.stroke+'" stroke-width=".65"/>';
out+=line(mix(sl,bl,.3),mix(sl,bl,.75),'#8198ab',.7);
out+=limb(mix(s,b,.9),b,8,9,c.short);
out+=leg(b1,k1,a1,false,1);
out+=arm(s1,e1,w1,false);
const angle=face==='up'?-90:face==='down'?(type==='mat'&&h[0]>100?42:70):0;
out+='<g transform="translate('+xy(h)+')'+(!front?(face==='left'?' scale(-1 1)':' rotate('+angle+')'):'')+'">'+ellipse([0,0],7.5,9,c.skin,c.stroke,.7);
if(backFace){out+=ellipse([0,-1],7.5,8,'#483b42')+ellipse([-5,-8],4,4,'#483b42');}else if(front){out+='<path d="M-7 0 Q-10 -8 0 -10 Q8 -10 8 -1 L4 -4 Q0 -6 -5 -3 Z" fill="#483b42"/>'+ellipse([-7,-7],3.8,4.3,'#483b42')+ellipse([-2,1],.6,.65,c.stroke)+ellipse([2,1],.6,.65,c.stroke)+line([-1,5],[1,5],'#a66c65',.7);}else{out+='<path d="M-7 2 Q-10 -8 0 -10 Q6 -10 7 -4 Q2 -6 -2 -2 L-4 4 Z" fill="#483b42"/>'+ellipse([-7,-5],3.6,4.2,'#483b42')+poly([[6,-1],[9,1],[6,2]],c.skin,'none')+ellipse([4,0],.75,.65,c.stroke)+line([4,4],[6,4],'#a66c65',.7);}
out+='</g>';return out;
}
// Anterior and posterior regions are selected independently. Within upper-back,
// the two fan-shaped lateral paths (1,3) depict the lats; 0,2 flank the scapulae.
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
const metal='#4d6076',lightMetal='#94a7b9',rubber='#28394c',peach='#ebba96',ink='#603e38',warm='#aa6b53';
const path2=(d,fill,stroke='none',sw=.7)=>'<path d="'+d+'" fill="'+fill+'" stroke="'+stroke+'" stroke-linejoin="round" stroke-linecap="round" stroke-width="'+sw+'"/>';
const reflect=(art,c=120)=>art+'<g transform="translate('+2*c+' 0) scale(-1 1)">'+art+'</g>';
const board=(box,label,art)=>'<svg viewBox="'+box+'" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="'+label+'">'+art+'</svg>';
function roundedArm(a,b,c,col=peach){
 const v=vnorm(a,b),u=vnorm(b,c);
 const seg=(a,b,v,r,t,bulge)=>path2('M'+xy(add(a,v,r))+' Q'+xy(add(mix(a,b,.47),v,bulge))+' '+xy(add(b,v,t))+' Q'+xy(add(b,sub(b,a),.19))+' '+xy(add(b,v,-t))+' Q'+xy(add(mix(a,b,.5),v,-bulge))+' '+xy(add(a,v,-r))+' Z',col,ink,.55);
 return seg(a,b,v,5.3,3.7,5.7)+ellipse(a,5.6,5.6,col,ink,.5)+seg(b,c,u,3.65,2.65,5.2)+joint(b,3.48,col)+line(add(mix(a,b,.25),v,2.4),add(mix(a,b,.75),v,2.5),warm,.56)+line(add(mix(b,c,.13),u,2.7),add(mix(b,c,.8),u,1.7),warm,.52)+ellipse(c,3.6,4,col,ink,.48);
}
function dorsal(w,t){
 const base=path2('M114 58 L114 65 Q111 69 101 71 Q92 72 94 81 L100 88 Q105 104 104 117 L103 122 Q120 130 137 122 L136 117 Q135 104 140 88 L146 81 Q148 72 139 71 Q129 69 126 65 L126 58Z','#c0c6ce','#536176');
 const wing=path2('M99 77 Q102 86 111 85 L119 97 Q118 104 106 115 Q106 97 99 88Z',w?'#909eaf':'#e54b43',w?'#64758b':'#ad3631')+
 path2('M102 76 Q108 77 112 82 L103 83 Z',w?'#ed8560':'#9eaabb','#738293',.4)+
 path2('M115 64 Q112 70 102 72 Q109 76 112 84 L119.6 95 L119.6 67Z',w?'#e54b43':'#8d9bb2','#657185',.4)+
 path2('M104 116 Q113 110 119 100 L119 120 Q113 120 104 116Z','#91a1b4','#667588',.42)+
 path2('M96 74 Q99 69 105 72 Q100 77 100 83 C94 83 91 79 96 74Z',w?'#f57753':'#aab8c7','#697889',.45)+
 Array.from({length:5},(_,i)=>path2('M'+(101+i*1.65)+' '+(85+i*.2)+' Q'+(106+i)+' '+(95+i)+' '+(106+2.5*i)+' '+(110-2.6*i),'none',w?'#76889e':'#ffa281',.5)).join('')+
 path2('M114 69 L118 78 M111 74 L118 83 M112 80 L118 88 M109 114 L117 107','none',w?'#ffa483':'#c9d2db',.6);
 const head=ellipse([120,55],10,11.7,peach,ink)+ellipse([120,53],10.1,11.6,'#343445')+ellipse([116,44],6,5,'#343445')+path2('M112 53 Q112 45 120 45 M115 60 Q114 50 123 46','none','#676579',.9);
 return base+reflect(wing)+head;
}
function pulldown(t){
 // Seated posterior view. The bar passes in front of the head and upper chest.
 const y=25+51*t,hand=[70,y],shoulder=[97,77];
 const dist=Math.hypot(27,77-y),height=Math.sqrt(Math.max(0,30*30-dist*dist/4));
 const elbow=add(mix(shoulder,hand,.5),vnorm(hand,shoulder),height);
 const rail=(a,b,w=5)=>line(a,b,metal,w)+line(add(a,[.7,0]),add(b,[.7,0]),lightMetal,w*.36);
 let art=ellipse([120,171],99,4,'#dce4eb')+rail([53,168],[190,168],6)+rail([183,167],[183,7])+rail([119,7],[183,7])+rail([165,42],[165,166],2.5)+rail([179,42],[179,166],2.5)+line([120,y],[120,5],rubber,1.1)+line([120,5],[172,5],rubber,1.1)+line([172,5],[172,136-18*t],rubber,1.1);
 for(const x of [120,172])art+=ellipse([x,8],4.3,4.3,rubber)+joint([x,8],1.6,lightMetal);
 for(let j=0;j<10;j++){let Y=111+5.3*j-(j<4?18*t:0);art+=rect(160,Y,24,4.8,j<4?metal:rubber,1)+joint([172,Y+2.4],1.1,j===3?'#ef9940':'#bac5d0')}
 art+=rail([120,130],[120,168],7)+rect(95,131,50,6,rubber)+reflect(path2('M106 116 Q94 114 87 127 L86 160 L96 160 L98 138 L118 132Z','#374562',rubber)+path2('M86 157 L95 157 L95 166 L81 166 Q79 163 86 157Z','#fefefe',metal)+line([84,167],[95,167],metal,1.7)+line([87,126],[109,126],rubber,8)+line([89,124],[105,124],lightMetal,1.1));
 art+=rect(101,113,38,20,'#344765',7)+line([102,117],[138,117],'#65849c',2);
 art+=line([65,y],[175,y],metal,3)+reflect(line([53,y+5],[68,y],rubber,3.8)+line([54,y+4],[65,y],lightMetal,.65))+joint([120,y],2.6,metal);
 art+=reflect(roundedArm(shoulder,elbow,hand)+line([68,y-2],[73,y-2],ink,.65))+dorsal(false,t);
 return board('26 0 177 178','高位下拉，背面，横杆向胸前移动',art);
}
function proneW(t){
 const sh=[97,77],e=[76-5*t,99-6*t],w=[55-4*t,78-10*t];
 const leg=path2('M104 116 L104 126 L136 126 L136 116Z','#344765',rubber);
 let art=rect(33,26,174,170,'#dfe8ef',9)+rect(37,30,166,162,'#eef4f6',7)+reflect(leg);
 art+=reflect(line([98,79],add(e,[1,2+6*t]),'#d2dde6',11)+line(add(e,[1,2+6*t]),add(w,[1,2+6*t]),'#d2dde6',8)+roundedArm(sh,e,w)+line([w[0]-1,w[1]+1],[w[0]-4,w[1]-5],peach,4));
 art+=dorsal(true,t)+rect(102,117,36,11,'#354664',3);
 art+='<g transform="translate(45 125)">'+rect(0,0,150,52,'#f9fbfe',6)+rect(6,42,138,4,'#b6c7d7',2)+rect(14,36,19,6,'#7e98b0',2)+line([22,29],[42,32],peach,7)+ellipse([22,29],10,7,peach,ink)+path2('M12 28 Q15 19 28 22 L32 28 L20 27Z','#343445')+ellipse([17,21],4,4,'#343445')+path2('M37 27 Q65 23 94 29 L140 31 L140 42 L38 42Z','#8297ac',metal)+line([91,35],[139,36],'#344765',11)+roundedArm([43,32],[59,38-t*10],[34,38-t*10])+path2('M60 25V13 M57 16 L60 13 63 16','none','#b74632',1.7)+'</g>';
 return board('22 24 196 160','俯卧 W 举，俯视，屈肘向两侧轻抬',art);
}
function deadBug(t,reverse){
 // Project opposite pairs on different planes. The straightening leg follows a hip arc.
 const A=[91,115],H=[151,116];
 function pair(far){
  let a=far?add(A,[7,-9]):A,b=far?add(H,[8,-9]):H;
  const reach=(far===reverse)?t:0,extend=(far===reverse)?0:t;
  const armAngle=reach*1.24,thigh=extend*1.33,shin=extend*.19;
  const elbow=add(a,[-31*Math.sin(armAngle),-31*Math.cos(armAngle)]);
  const hand=add(a,[-61*Math.sin(armAngle),-61*Math.cos(armAngle)]);
  const knee=add(b,[42*Math.sin(thigh),-42*Math.cos(thigh)]);
  const foot=add(knee,[44*Math.cos(shin),-44*Math.sin(shin)]);
  const col=far?'#567895':'#33465b',tone=far?'#bf8066':peach;
  const leg=limb(b,knee,10,6,col)+joint(knee,6,col)+limb(knee,foot,6,3.3,col)+line(mix(b,knee,.12),mix(b,knee,.86),far?'#789ab2':'#506d89',1.4)+path2('M'+xy(add(foot,[-2,3]))+' l0 -15 q1 -5 4 -3 l3 17 q-2 4 -7 1Z','#fbfcfd',metal,1);
  const arm=roundedArm(a,elbow,hand,tone)+line(hand,add(hand,[-7*Math.sin(armAngle),-7*Math.cos(armAngle)]),tone,5)+(far===reverse?line(mix(elbow,hand,.81),mix(elbow,hand,.9),'#008277',6):'');
  return {leg:leg+(far!==reverse?line(mix(knee,foot,.8),mix(knee,foot,.92),'#008277',8):''),arm};
 }
 const far=pair(true),near=pair(false);
 let art=rect(34,123,217,6,'#9eafc1')+line([38,129],[247,129],metal,1.1)+far.leg+far.arm+
 line([72,114],A,peach,10)+ellipse([62,111],13,11,peach,ink)+path2('M49 110 Q46 123 64 123 L74 120 Q72 113 56 110 L54 102 Q49 104 49 110Z','#323446')+ellipse([46,117],6,6,'#323446')+path2('M60 103 L64 98 L66 103Z',peach)+joint([58,105],.8,ink)+
 path2('M82 120 Q79 107 95 102 Q106 97 115 104 L137 108 L153 106 Q168 112 157 124 L92 124Z','#8eabc3',metal)+
 path2('M114 104 L137 108 L138 118 Q125 113 113 114Z','#e45746','#b83531')+line([122,106],[121,113],'#ffab8a',.8)+line([130,108],[129,114],'#ffab8a',.8)+
 ellipse([149,116],13,9,'#33465b')+near.leg+near.arm;
 return board('15 27 245 111','死虫式，'+(reverse?'右臂与左腿':'左臂与右腿')+'对侧伸展',art);
}
const cycles={
 lat:['坐稳压腿，双臂上伸','屈肘下拉，横杆走胸前','拉至上胸附近，肩放松','缓慢伸肘回放'],
 pronew:['额头垫稳，双臂摆成 W','轻抬双手和肘','肩胛轻收，颈部放松','慢慢落回垫面'],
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
function machine(type,z,t,eq){
 let {under,over}=eq;
 const {w1,w2,s,b,k1,k2,a1,a2}=z;
 const bar=(a,b,w=3)=>line(a,b,metal,w)+line(a,b,lightMetal,w*.3);
 const stack=(x,y)=>{
  let q=rect(x-3,y-4,18,118-y,'#c1cdd7',2)+rect(x,y,12,113-y,'#f5f7f9',1)+bar([x+6,y],[x+6,111],1.6);
  for(let j=0;j<10;j++)q+=rect(x,71+j*4-(j<3?11*t:0),12,3.5,j<3?metal:rubber,.6)+joint([x+6,72.8+j*4-(j<3?11*t:0)],.7,j===2?'#f7b85d':'#adc1d2');
  return q;
 };
 if(['face','cabrow','pallof','pushdown'].includes(type)){
  under+=stack(149,13);over+=ellipse([155,type==='face'?36:type==='cabrow'?59:type==='pushdown'?12:48],3,3,metal,rubber)+line([155,11],[155,72-t*11],rubber,.6);
 }
 if(['crunch','chestmachine','legcurl','abduct','pec','reversepec','shouldermachine','hipbench'].includes(type)){
  const x=type==='hipbench'?151:type==='legcurl'?12:type==='shouldermachine'||type==='pec'||type==='reversepec'?5:9;
  under=stack(x,26)+bar([x+6,110],[type==='hipbench'?100:72,110],4)+under;
  if(type==='crunch')over+=line([63,55],w1,metal,3.5)+ellipse(w1,5,5,rubber)+joint([63,55],3,lightMetal);
  if(type==='legcurl')over+=bar(k1,add(a1,[0,-5]),2.4)+joint(k1,3,metal)+rect(70,65,18,6,rubber);
  if(type==='abduct')over+=bar([89,109],[k1[0]-5,k1[1]+2],2)+bar([89,109],[k2[0]+5,k2[1]+2],2)+joint([89,109],3,metal);
  if(type==='hipbench')over+=ellipse([154,109],7,7,rubber)+joint([154,109],2,lightMetal);
 }
 if(type==='legpress'){
  under+=bar([73,110],[165,28],4)+bar([67,112],[165,112],4)+bar([165,112],[165,28],4);
  over+=ellipse(add(a1,[6,-3]),8,8,metal,rubber)+joint(add(a1,[6,-3]),2,lightMetal);
 }
 if(type==='seatdb'||type==='seat'||type==='ankle')under+=bar([43,112],[114,112]);
 if(type==='db'&&z.face==='left')under+=weight(z.w2);
 if(type==='pallof'){
  over+=rect(108,60,64,41,'#fff',5)+line([114,87],[163,87],metal,2)+ellipse([138,89],5,5,rubber)+line([128,88],[134,82-t*13],peach,4)+line([148,88],[142,82-t*13],peach,4)+line([134,82-t*13],[142,82-t*13],rubber,2)+line([138,82-t*13],[166,76],metal,1)+path2('M122 82V67 M119 70 L122 67 125 70','none','#c95139',1.6);
 }
 if(type==='face'||type==='pushdown'){const start=add(w1,[8,-4]);over+=line(start,w1,rubber,2)+line(start,z.w2,rubber,2)+joint(w1,2.3,metal)+joint(z.w2,2.3,metal);}
 if(type==='squeeze')over+=path2('M22 64H34 M31 61L34 64L31 67 M76 64H64 M67 61L64 64L67 67','none','#bf4a36',1.6);
 return {under,over};
}
// Two floor poses use independent anatomical drawings. The forearm and foot
// contact points are anchored. In the clam, only the upper leg rotates.
function floorPanel(label,art){
 return board('0 0 360 153',label,
  ellipse([180,137],161,5,'#dbe4ef')+
  path2('M15 130L29 117H331L345 130Q346 135 340 135H20Q14 135 15 130Z','#a5b5d3')+
  path2('M15 130L29 117H331L345 130Z','#c6d4eb')+line([25,132],[334,132],'#899fc5',.8)+art);
}
const hair24='#322c43',face24='#f5bf9a',shade24='#cf866b',navy24='#253553',seam24='#607ea7',top24='#197c83';
function forearmHold(t){
 const P=path2,outline='#875447',tights='#2e466c';
 let art=ellipse([97,128],68,2.1,'#839cbd')+ellipse([305,128],18,2,'#839cbd');
 // Far foot, far leg and far arm.
 art+=P('M295 93 Q321 94 332 97 Q337 100 331 104 L318 117 Q317 120 311 120 H301 Q297 119 302 115 L311 109 L304 100 L294 100Z',shade24,outline)+
 P('M186 71 C210 69 241 84 260 86 Q277 86 299 93 L308 94 L305 104 C276 102 255 103 233 98 L196 92Z',navy24,navy24)+
 P('M99 66 Q110 55 116 68 L114 112 C103 119 81 116 64 118 L51 120 L32 120 Q31 116 43 114 L57 110 L94 106Z','#d99374',outline);
 // Head, hairline, neck and ear.
 art+=P('M99 59 L79 52 Q76 40 63 38 Q50 37 44 46 Q36 54 44 65 L43 71 Q43 73 48 72 L54 76 Q60 82 66 77 L75 68 L91 78Z',face24,outline)+
 P('M71 71 L77 63 L94 67 L90 76 L78 69Z',shade24)+
 P('M42 60 C31 52 39 35 51 31 C65 25 81 35 82 48 Q83 55 77 62 Q68 65 64 58 L62 53 Q55 55 49 50 L42 48Z',hair24)+
 P('M65 34 Q58 22 67 17 Q79 11 85 23 Q92 36 76 40Z',hair24)+
 P('M45 41 Q55 31 68 37 M52 45 Q65 39 74 46 M67 27 Q74 18 80 25','none','#665974',1.55)+
 P('M64 34 Q71 34 77 40','none','#6dcac8',2.1)+
 ellipse([65,59],4.4,4.2,face24,outline,.65)+P('M63 59 Q68 56 67 61 M53 62 Q50 62 49 59 M53 73 L56 72','none','#895342',1.2)+
 P('M46 62 L49 65 L52 65','none',hair24,1.3);
 // Continuous shirt, waistband and long leggings. Breathing varies rib depth only.
 art+=P('M85 54 Q101 46 126 55 C143 58 158 63 179 64 L174 94 Q163 94 144 '+(93+t*1.7)+' Q132 '+(94+t*1.7)+' 119 94 C105 93 90 83 83 80 Q94 65 85 54Z',top24,'#105960')+
 P('M106 77 Q134 88 173 86 L174 94 Q141 '+(94+t*1.7)+' 118 94 Q109 92 99 86Z','#146972')+
 P('M112 56 Q144 66 171 68 M124 90 L166 91','none','#55a9ac',1.05);
 art+=P('M169 64 C185 61 196 64 208 69 C226 76 241 83 251 86 Q262 87 272 91 Q284 97 301 100 L298 113 Q276 111 252 107 L238 105 C219 103 200 100 186 98 L164 94Z',tights,navy24)+
 P('M167 82 C188 93 217 92 245 100 L270 103 L299 107 L298 113 L251 107 L189 99 L164 94Z',navy24)+
 P('M171 64 Q174 76 166 95 M193 70 Q207 81 229 87 Q250 94 259 94 L294 105','none',seam24,1.2)+
 P('M183 66 Q184 78 177 95','none','#172940',1.5);
 // Ball of foot bears weight; the heel stays lifted.
 art+=P('M298 101 L312 101 Q325 98 324 105 Q324 109 318 114 L310 126 Q307 130 295 129 Q290 127 295 124 L302 121 L307 111 L297 112Z',face24,outline)+
 P('M312 101 Q323 99 324 104 L316 111 Q314 105 312 101 M310 124 Q307 130 295 129 L295 127 L305 126Z',shade24)+
 P('M300 125 L297 128 M304 125 L302 128 M311 109 Q314 107 317 107','none',outline,.75);
 art+=P('M89 76 C84 63 91 56 100 56 C109 56 116 62 113 77 Q112 95 107 112 L107 121 Q107 129 98 129 H49 L37 130 L20 130 Q16 129 20 126 L29 122 Q34 119 42 119 L51 119 Q72 112 90 113 Q91 102 89 91Z',face24,outline)+
 P('M106 80 Q107 98 101 116 Q92 115 74 118 L48 125 L33 126 L23 130 H98 Q108 130 107 119 L107 112 Q111 98 113 77Z','#e29b79')+
 P('M94 73 Q94 61 104 62 M93 87 Q95 94 94 103 M78 118 Q84 116 92 117','none','#ffdac0',1.5)+
 P('M89 113 Q94 116 100 114 M46 119 L44 126 M22 127 L34 125 M27 129 L37 127 M34 129 L40 128','none','#ab6c56',.95)+
 P('M48 119 L52 118 L53 129 L48 129Z','#176e78');
 // Shoulder-to-heel alignment, elbow directly below shoulder.
 art+=line([101,40],[320,87],'#248c95',1.25,'stroke-dasharray="4 5"')+
 line([100,70],[100,121],'#fefbf1',1.1,'stroke-dasharray="3 3"')+
 P('M91 121V112H100','none','#faf5e8',1.5)+joint([100,70],2.5,'#fff')+joint([100,121],2.5,'#fff');
 return floorPanel('前臂平板支撑侧视，肘在肩下、手朝前、脚趾支撑',art);
}
function sideClam(t,other){
 const P=path2,edge='#865340';
 let art=ellipse([184,128],121,2.4,'#98abc6')+
 P('M23 112 Q20 107 30 103 Q58 99 83 103 Q91 106 86 113 L83 126 H24Z','#fff','#a0b3c8',1)+
 P('M23 117 Q45 122 85 114 L84 127 H24Z','#d8e3f0')+
 P('M26 115 Q57 118 84 111','none','#b5c8da',1);
 // Bottom arm rests under the head, upper hand rests on the pelvis.
 art+=P('M103 99 Q105 118 89 120 L48 121 Q33 121 34 113 L42 88 L55 93 L52 106 L80 104 L91 92Z','#dc9775',edge);
 art+=P('M104 81 L78 81 L74 94 L99 104Z',face24,edge);
 art+='<g transform="translate(58 86) rotate(-82)">'+
 ellipse([-5,-17],11,10,hair24)+ellipse([0,1],22,20,hair24)+
 P('M-15 -3 C-14 -20 13 -18 15 -2 L14 10 C12 18 4 23 0 23 Q-13 20 -15 9Z',face24,edge)+
 P('M-18 5 Q-26 -18 -4 -20 Q21 -23 18 5 Q15 0 12 -8 Q1 -3 -10 -7 Q-12 0 -18 5Z',hair24)+
 P('M-13 -11 Q0 -20 12 -12 M-11 -19 Q-6 -26 0 -20','none','#715873',1.3)+
 P('M-10 1 Q-6 -1 -3 1 M3 1 Q7 -1 10 1 M-10 5 Q-7 7 -4 5 M4 5 Q7 7 10 5','none',hair24,1.2)+
 P('M0 6 L-1 10 L1 10 M-4 14 Q0 16 4 14','none','#a96051',1.1)+'</g>';
 art+=P('M89 72 Q100 66 113 72 Q140 78 165 75 L173 118 Q156 111 137 114 Q107 127 91 122 Q83 117 85 100 Q87 88 89 72Z',top24,'#165862')+
 P('M86 108 Q116 118 138 106 Q148 102 168 104 L173 118 Q151 110 132 116 Q108 127 91 122 Q84 119 86 108Z','#116069')+
 P('M87 76 Q109 83 87 111 M119 81 Q138 85 152 82','none','#58acae',1.5);
 art+=P('M160 77 Q181 65 198 81 Q215 93 246 105 Q271 102 299 109 L299 123 L254 128 Q238 131 222 127 L178 121 L161 116Z',navy24,'#162845')+
 P('M179 110 Q213 123 241 122 Q265 121 295 117','none','#536687',1.15)+
 P('M294 109 L307 112 L326 119 Q334 124 330 128 L306 128 Q293 128 291 122Z','#c77e62',edge);
 // The projected upper knee traces an arc while the heels stay together.
 const kx=241-8*t*t,ky=106-48*t;
 const K=(x,y)=>n(kx+x)+' '+n(ky+y);
 art+=P('M177 79 C194 72 '+K(-19,-12)+' '+K(0,-11)+' C'+K(10,-11)+' 275 '+(95-20*t)+' 300 104 L296 117 Q276 '+(117-12*t)+' '+K(10,12)+' Q'+K(0,15)+' '+K(-10,12)+' Q205 '+(116-19*t)+' 183 111 Q167 105 177 79Z','#385984','#1a314e',.95)+
 P('M189 96 Q213 '+(111-17*t)+' '+K(-4,7)+' Q'+K(6,8)+' '+K(10,6)+' Q275 '+(111-12*t)+' 298 112 L296 117 Q276 '+(117-12*t)+' '+K(10,12)+' Q'+K(0,15)+' '+K(-10,12)+' Q205 '+(116-19*t)+' 183 111Z','#283f62')+
 P('M188 84 Q215 '+(89-29*t)+' '+K(-3,-5)+' Q'+K(6,-5)+' '+K(10,-3)+' Q273 '+(102-20*t)+' 294 108','none','#7595b6',1.3)+
 P('M161 75 Q173 70 192 77 Q207 84 202 99 Q195 112 178 113 L160 114Z','#375783')+
 P('M161 76 L166 114 M168 75 L173 112','none','#233d60',2)+
 P('M292 103 L306 105 L323 111 Q335 114 332 120 Q328 123 321 121 L304 120 Q295 121 291 116Z',face24,edge)+
 P('M307 113 L324 118 M324 112 L324 116 M328 114 L328 117','none','#b27359',.8)+
 P('M292 105 L298 105 L297 118 L291 116Z','#049789');
 // Top shoulder stays vertically above bottom shoulder. The resting hand
 // makes the stable pelvis visible throughout the open and close.
 art+=P('M86 81 Q85 69 97 67 Q118 54 134 55 Q142 54 148 59 L175 75 Q186 74 191 82 L193 93 Q191 96 188 91 L184 87 L181 86 Q185 94 181 94 L175 88 L169 84 L139 72 Q137 71 132 73 L108 84 Q91 92 86 81Z',face24,edge)+
 P('M89 80 Q97 84 111 76 L133 67 Q139 64 146 69 L173 81 L169 84 L139 72 Q137 71 132 73 L108 84 Q94 91 89 80Z','#de9778')+
 P('M174 80 L177 76 M182 80 L187 88 M186 80 L190 86 M133 70 L139 70','none','#ac6b54',1)+
 P('M162 70 L167 73 L161 82 L156 79Z','#165d67');
 art+='<g transform="translate(15 -20)">'+P('M260 81 Q262 61 252 46 M249 54 L252 46 L260 50','none','#128276',2.2)+
 P('M268 47 Q278 65 271 85 M267 78 L271 85 L277 80','none','#7b93ab',1.7)+'</g>';
 if(other)art='<g transform="translate(360 0) scale(-1 1)">'+art+'</g>';
 return floorPanel('侧卧蚌式开合，头部有支撑，双脚相贴，上侧膝盖打开再落下',art);
}

function frame(id,t,other=false){
 if(id==='plank')return forearmHold(t);
 if(id==='clamshell')return sideClam(t,other);
 if(id==='lat')return pulldown(t);
 if(id==='pronew')return proneW(t);
 if(id==='deadbug')return deadBug(t,!other);
 const [p0,p1,type,group,key]=A[id];
 const walk=['walk3','walk20','rest'].includes(id);
 const z0=getPose(p0),z1=getPose(p1),z={...z0};
 for(const k in z)if(Array.isArray(z[k]))z[k]=mix(z0[k],z1[k],t);
 if(id==='bird'){
  const r=t*Math.PI/2;
  z.e1=add(z.s1,[25*Math.sin(r),24*Math.cos(r)]);z.w1=add(z.s1,[49*Math.sin(r),48*Math.cos(r)]);
  z.k1=add(z.b1,[-30*Math.sin(r),42*Math.cos(r)]);z.a1=add(z.k1,[-26,4*(1-t)]);
  z.k2=[74,105];z.a2=[49,108];z.w2=[109,109];
  for(const p of (other?['e','w']:['k','a'])){
   const q=z[p+'1'];z[p+'1']=z[p+'2'];z[p+'2']=add(q,[0,-3]);
  }
 }
 if(id==='cabrow'||id==='chestpress'){
   z.e1=id==='cabrow'?[88-61*t,57+13*t]:[36+46*t,62-13*t];
   z.e2=add(z.e1,[4,-3]);
 }
 if(id==='facepull'){
  z.w1=[122-55*t,36-17*t];z.w2=[122-55*t,36-11*t];
  z.e1=[89-56*t,36+1*t];z.e2=[89-50*t,34-3*t];
 }
 if(id==='hipthrust'){
  z.s=z.s1=[47,83];z.s2=[51,80];z.h=[26,80];
  z.b=z.b1=[87,100-17*t];z.b2=add(z.b,[4,-3]);z.k1=[124,83];z.k2=[128,81];z.a1=[127,109];z.a2=[132,107];
  z.w1=add(z.b,[0,-6]);z.e1=mix(z.s,z.w1,.5);z.w2=add(z.w1,[5,-2]);z.e2=add(z.e1,[4,-3]);
 }
 if(id==='goblet'){z.w1=add(z.s1,[-10,5]);z.w2=add(z.w1,[2,-1]);z.e1=add(z.s1,[-5,19]);z.e2=add(z.e1,[2,-2]);}
 if(id==='dbhinge'){
  z.w1=[74+3*t,74+20*t];z.e1=mix(z.s1,z.w1,.48);z.e2=add(z.e1,[4,-3]);z.w2=add(z.w1,[4,-3]);
 }
 if(id==='inclinepush'){z.w1=[24,73];z.w2=[28,73];}
 if(id==='squeeze'){z.w1[0]+=2;z.w2[0]-=2}
 if(id==='pallof'){
  z.w1=[76,44-4*t];z.w2=[78,44-4*t];
  z.e1=[56+t*12,53-t*9];z.e2=[96-t*12,53-t*9];
 }
 if(walk){z.a1[1]-=8*Math.sin(Math.PI*t)*Number(!other);z.a2[1]-=8*Math.sin(Math.PI*t)*Number(other)}
 
 
 if(id==='curl'||id==='triceps'||id==='pushdown'||id==='legcurl'){
  const pivot=id==='legcurl'?'k1':'e1',end=id==='legcurl'?'a1':'w1';
  const p=sub(z0[end],z0[pivot]),q=sub(z1[end],z1[pivot]);
  let a=Math.atan2(p[1],p[0]),b=Math.atan2(q[1],q[0]);const ang=a+t*Math.atan2(Math.sin(b-a),Math.cos(b-a)),len=Math.hypot(...p)*(1-t)+Math.hypot(...q)*t;
  z[end]=add(z[pivot],[len*Math.cos(ang),len*Math.sin(ang)]);
  if(id!=='legcurl')z.w2=add(z.w1,[4,-3]);
 }
 if(id==='lateral'){const r=t*1.42+.15;for(let j of [1,2]){const d=j===1?-1:1;z['e'+j]=add(z['s'+j],[d*26*Math.sin(r),26*Math.cos(r)]);z['w'+j]=add(z['e'+j],[d*27*Math.sin(r-.1),27*Math.cos(r-.1)]);}}
 const eq=machine(type,z,t,equipment(type,z,t));
 const crop={hipthrust:45,glute:44,bird:24,floorpress:34,squeeze:34,triceps:19,inclinepush:10}[id]||0;
 const flip=other&&['dbrow','pallof'].includes(id);
 let art=eq.under+person(z,'none',type,t)+eq.over;
 if(id==='bird'){
  const hand=other?z.w2:z.w1,foot=other?z.a1:z.a2;
  art+=joint(hand,3,'#f88a40')+joint(foot,3,'#f88a40');
 }
 if(id==='legpress')art+=line([z.a1[0]-5,z.a1[1]-14],[z.a1[0]+9,z.a1[1]+4],rubber,3);

 if(flip)art='<g transform="translate(180 0) scale(-1 1)">'+art+'</g>';
 return board('0 '+(crop-4)+' 180 '+(124-crop),info[id][0],line([5,114],[175,114],'#cad5de',1.1)+art);
}

const photographs={"dbrow":{"src":"rep","start":"media/single-arm-db-row-start.webp","peak":"media/single-arm-db-row-peak.webp"},"dbreverse":{"src":"rep","start":"media/dumbbell-reverse-fly-start.webp","peak":"media/dumbbell-reverse-fly-peak.webp"},"cabrow":{"src":"rep","start":"media/seated-cable-row-start.webp","peak":"media/seated-cable-row-peak.webp"},"facepull":{"src":"rep","start":"media/face-pull-start.webp","peak":"media/face-pull-peak.webp"},"plank":{"src":"rep","start":"media/plank-main.webp","note":"保持头肩髋自然成线，疲劳时先落膝。"},"crunch":{"src":"rep","start":"media/machine-seated-crunch-start.webp","peak":"media/machine-seated-crunch-peak.webp"},"floorpress":{"src":"rep","start":"media/dumbbell-floor-press-start.webp","peak":"media/dumbbell-floor-press-peak.webp"},"inclinepush":{"src":"rep","start":"media/incline-push-ups-start.webp","peak":"media/incline-push-ups-peak.webp"},"chestpress":{"src":"rep","start":"media/chest-press-machine-start.webp","peak":"media/chest-press-machine-peak.webp"},"inclinedb":{"src":"rep","start":"media/incline-db-press-peak.webp","peak":"media/incline-db-press-start.webp"},"pecdeck":{"src":"rep","start":"media/machine-chest-fly-start.webp","peak":"media/machine-chest-fly-peak.webp"},"glute":{"src":"rep","start":"media/glute-bridge-start.webp","peak":"media/glute-bridge-peak.webp"},"goblet":{"src":"rep","start":"media/db-goblet-squat-start.webp","peak":"media/db-goblet-squat-peak.webp"},"dbhinge":{"src":"rep","start":"media/dumbbell-romanian-deadlift-start.webp","peak":"media/dumbbell-romanian-deadlift-peak.webp"},"clamshell":{"src":"rep","start":"media/clamshells-start.webp","peak":"media/clamshells-peak.webp","note":"头颈垫稳，双脚始终相贴，骨盆不要向后翻。"},"calf":{"src":"rep","start":"media/bodyweight-calf-raise-start.webp","peak":"media/bodyweight-calf-raise-peak.webp","note":"可用一只手扶墙或稳固支撑，保持平衡。"},"legpress":{"src":"rep","start":"media/leg-press-start.webp","peak":"media/leg-press-peak.webp","note":"推起时膝盖保留轻微弯曲，不锁死；下放不让骨盆卷起。"},"abduct":{"src":"rep","start":"media/hip-abduction-start.webp","peak":"media/hip-abduction-peak.webp"},"legcurl":{"src":"rep","start":"media/seated-leg-curl-start.webp","peak":"media/seated-leg-curl-peak.webp"},"dbshoulder":{"src":"rep","start":"media/seated-db-press-start.webp","peak":"media/seated-db-press-peak.webp"},"lateral":{"src":"rep","start":"media/lateral-raise-start.webp","peak":"media/lateral-raise-peak.webp"},"curl":{"src":"rep","start":"media/bicep-curl-start.webp","peak":"media/bicep-curl-peak.webp"},"machinepress":{"src":"rep","start":"media/machine-shoulder-press-start.webp","peak":"media/machine-shoulder-press-peak.webp"},"reversepec":{"src":"rep","start":"media/machine-reverse-fly-start.webp","peak":"media/machine-reverse-fly-peak.webp"},"walk3":{"src":"rep","start":"media/walking-main.webp"},"walk20":{"src":"rep","start":"media/walking-main.webp"},"rest":{"src":"rep","start":"media/walking-main.webp"},"deadbug":{"src":"3d","start":"media/3d-dead-bug-start.webp","peak":"media/3d-dead-bug-end.webp"},"bird":{"src":"3d","start":"media/3d-bird-dog-start.webp","peak":"media/3d-bird-dog-end.webp"},"lat":{"src":"3d","start":"media/3d-lat-pulldown-start.webp","peak":"media/3d-lat-pulldown-end.webp","note":"正面视角：横杆拉向上胸前方，不拉到颈后。"},"pallof":{"src":"3d","start":"media/3d-pallof-press-start.webp","peak":"media/3d-pallof-press-end.webp"},"hipthrust":{"src":"3d","start":"media/3d-hip-thrust-machine-start.webp","peak":"media/3d-hip-thrust-machine-end.webp"},"squeeze":{"src":"3d","start":"media/3d-dumbbell-squeeze-press-start.webp","peak":"media/3d-dumbbell-squeeze-press-end.webp","note":"图示为训练凳版本；瑜伽垫版在地板仰卧，双铃轻贴，肘触地即停。"},"triceps":{"src":"3d","start":"media/3d-dumbbell-skull-crusher-start.webp","peak":"media/3d-dumbbell-skull-crusher-end.webp","note":"图示为训练凳版本；在地板练习时保持上臂稳定，避免哑铃碰头。"},"pronew":{"src":"3d","start":"media/3d-prone-w-raise-start.webp","note":"图示只用于认识 W 形手臂位置；额头垫毛巾、胸部贴垫，小幅抬手肘。抬起阶段暂缺合适图。"},"pushdown":{"src":"3d","start":"media/3d-tricep-pushdowns-start.webp","peak":"media/3d-tricep-pushdowns-end.webp","note":"图示为直杆下压版本；换成绳索把手时保持肘靠体侧，慢慢回程。"}};
const musclePhotos={"lat":[["media/muscle-latissimus-dorsi.webp","背阔肌"]],"dbrow":[["media/muscle-latissimus-dorsi.webp","背阔肌"],["media/muscle-rhomboids.webp","菱形肌"]],"cabrow":[["media/muscle-latissimus-dorsi.webp","背阔肌"],["media/muscle-rhomboids.webp","菱形肌"]],"pronew":[["media/muscle-trapezius.webp","斜方肌（中下部）"],["media/muscle-posterior-deltoid.webp","三角肌后束"]],"dbreverse":[["media/muscle-posterior-deltoid.webp","三角肌后束"],["media/muscle-rhomboids.webp","菱形肌"]],"facepull":[["media/muscle-posterior-deltoid.webp","三角肌后束"],["media/muscle-trapezius.webp","斜方肌"]],"reversepec":[["media/muscle-posterior-deltoid.webp","三角肌后束"]],"deadbug":[["media/muscle-transverse-abdominis.webp","腹横肌"],["media/muscle-rectus-abdominis.webp","腹直肌"]],"plank":[["media/muscle-rectus-abdominis.webp","腹直肌"],["media/muscle-transverse-abdominis.webp","腹横肌"]],"bird":[["media/muscle-erector-spinae.webp","竖脊肌"],["media/muscle-gluteus-maximus.webp","臀大肌"]],"pallof":[["media/muscle-obliques.webp","腹斜肌"],["media/muscle-transverse-abdominis.webp","腹横肌"]],"crunch":[["media/muscle-rectus-abdominis.webp","腹直肌"]],"floorpress":[["media/muscle-pectoralis-major.webp","胸大肌"],["media/muscle-triceps-brachii.webp","肱三头肌"]],"inclinepush":[["media/muscle-pectoralis-major.webp","胸大肌"],["media/muscle-triceps-brachii.webp","肱三头肌"]],"squeeze":[["media/muscle-pectoralis-major.webp","胸大肌"]],"chestpress":[["media/muscle-pectoralis-major.webp","胸大肌"],["media/muscle-triceps-brachii.webp","肱三头肌"]],"inclinedb":[["media/muscle-pectoralis-major.webp","胸大肌（锁骨部）"],["media/muscle-anterior-deltoid.webp","三角肌前束"]],"pecdeck":[["media/muscle-pectoralis-major.webp","胸大肌"]],"glute":[["media/muscle-gluteus-maximus.webp","臀大肌"],["media/muscle-hamstrings.webp","腘绳肌"]],"goblet":[["media/muscle-quadriceps.webp","股四头肌"],["media/muscle-gluteus-maximus.webp","臀大肌"]],"dbhinge":[["media/muscle-hamstrings.webp","腘绳肌"],["media/muscle-gluteus-maximus.webp","臀大肌"]],"clamshell":[["media/muscle-gluteus-medius.webp","臀中肌"]],"abduct":[["media/muscle-gluteus-medius.webp","臀中肌"]],"hipthrust":[["media/muscle-gluteus-maximus.webp","臀大肌"]],"legpress":[["media/muscle-quadriceps.webp","股四头肌"],["media/muscle-gluteus-maximus.webp","臀大肌"]],"legcurl":[["media/muscle-hamstrings.webp","腘绳肌"]],"calf":[["media/muscle-gastrocnemius.webp","腓肠肌"],["media/muscle-soleus.webp","比目鱼肌"]],"chair":[["media/muscle-quadriceps.webp","股四头肌"],["media/muscle-gluteus-maximus.webp","臀大肌"]],"ankle":[["media/muscle-tibialis-anterior.webp","胫骨前肌"],["media/muscle-gastrocnemius.webp","腓肠肌"]],"dbshoulder":[["media/muscle-anterior-deltoid.webp","三角肌前束"],["media/muscle-triceps-brachii.webp","肱三头肌"]],"machinepress":[["media/muscle-anterior-deltoid.webp","三角肌前束"],["media/muscle-triceps-brachii.webp","肱三头肌"]],"lateral":[["media/muscle-lateral-deltoid.webp","三角肌中束"]],"curl":[["media/muscle-biceps-brachii.webp","肱二头肌"]],"triceps":[["media/muscle-triceps-brachii.webp","肱三头肌"]],"pushdown":[["media/muscle-triceps-brachii.webp","肱三头肌"]]};
const twoSides=new Set(['deadbug','bird','dbrow','clamshell','pallof']);
const cueLabels={walk3:['自然步行'],walk20:['自然步行'],rest:['轻松步行'],glute:['仰卧屈膝','臀部抬高','缓慢落下'],lat:['手臂上举','横杆拉向上胸','控制回升'],deadbug:['仰卧，髋膝约 90°','右臂 + 左腿伸展','回到中间','左臂 + 右腿伸展','回到起始'],bird:['四点跪姿','左手 + 右腿伸展','回到四点跪姿','右手 + 左腿伸展','回到起始'],clamshell:['侧卧，双脚相贴','上侧膝盖打开','慢慢合拢','翻身，另一侧打开','慢慢合拢'],dbrow:['单手支撑','一侧划船','缓慢放下','换另一侧划船','缓慢放下'],pallof:['双手在胸前','抵抗侧向拉力，向前推','收回胸前','换方向，向前推','收回胸前'],plank:['前臂支撑，保持自然呼吸'],pronew:['俯卧，手臂摆成 W'],floorpress:['肘在地面附近','推起哑铃','缓慢回落'],goblet:['持铃站立','屈髋屈膝下蹲','站起'],hipthrust:['坐稳臀推机','伸髋抬起','控制下放'],legpress:['屈膝准备','向前推起','控制回程'],inclinedb:['哑铃在胸侧','向上推起','缓慢下放'],curl:['手臂自然下垂','弯举','慢慢放下'],calf:['脚跟着地','缓慢提踵','落下脚跟']};
function frames(id){
 const g=photographs[id];if(!g)return [];
 const labels=cueLabels[id]||['起始姿势','发力位置','控制还原'];
 if(!g.peak)return [{url:g.start,label:labels[0]||'姿势参考',mirror:false}];
 if(twoSides.has(id))return [g.start,g.peak,g.start,g.peak,g.start].map((url,i)=>({url,label:labels[i],mirror:i>=3}));
 return [g.start,g.peak,g.start].map((url,i)=>({url,label:labels[i],mirror:false}));
}
function scene(id,stage=0){
 const g=photographs[id];return g?'<img class="exercise-photo" loading="lazy" decoding="async" src="'+(stage>0&&g.peak?g.peak:g.start)+'" alt="'+safe(info[id][0])+' 动作示意">':'<span class="photo-empty">动作指南</span>';
}
function player(id){
 const g=photographs[id],f=frames(id);
 if(!g)return '<div class="photo-placeholder"><strong>动作教学</strong><span>此动作暂缺合适图片，先查看下方步骤。</span></div>';
 const mirrorTip=twoSides.has(id)?' · 换边图为镜像示意':'';
 const label=f.length>1?'动作分解 · '+f.length+' 步':'姿势参考';
 return '<section class="photo-teaching"><div class="photo-heading"><strong>'+label+'</strong><span>点击放大'+(f.length>1?' · 左右滑动':'')+'</span></div>'+
 '<div class="photo-rail" tabindex="0" aria-label="动作分解图">'+f.map((x,i)=>'<button type="button" class="photo-step '+(f.length===1?'single-photo':'')+'" data-photo-open="'+i+'" aria-label="放大第'+(i+1)+'步 '+safe(x.label)+'"><img src="'+x.url+'" alt="'+safe(x.label)+'" '+(x.mirror?'class="photo-mirror"':'')+' loading="lazy" decoding="async"><span><b>'+String(i+1).padStart(2,'0')+'</b> '+safe(x.label)+'</span></button>').join('')+'</div>'+
 (f.length>1?'<div class="photo-dots" aria-label="分解图导航">'+f.map((_,i)=>'<button type="button" data-photo-dot="'+i+'" aria-label="第'+(i+1)+'步" '+(!i?'aria-current="true"':'')+'></button>').join('')+'</div>':'')+
 (g.note?'<p class="photo-note">'+safe(g.note)+'</p>':'')+
 (mirrorTip?'<p class="photo-note">换边图为镜像示意，请按文字交替左右侧。</p>':'')+
 '<dialog class="photo-lightbox" aria-label="动作图放大"><div class="photo-zoom-head"><strong data-zoom-label></strong><button type="button" data-photo-close aria-label="关闭图片">×</button></div><div class="photo-zoom-scroll"><img data-zoom-image alt=""></div><div class="photo-zoom-controls"><button type="button" data-photo-prev>‹ 上一步</button><span data-zoom-count></span><button type="button" data-photo-next>下一步 ›</button></div></dialog></section>';
}
function bind(modal,id){
 const box=modal.querySelector('.photo-teaching');if(!box||!box.querySelectorAll)return;
 const rail=box.querySelector('.photo-rail'),steps=Array.from(box.querySelectorAll('[data-photo-open]')),dots=Array.from(box.querySelectorAll('[data-photo-dot]')),zoom=box.querySelector('.photo-lightbox'),data=frames(id);if(!rail||!zoom||!steps.length)return;
 let active=0,zoomIndex=0,startX=0,startY=0;
 function select(i){active=i;dots.forEach((d,k)=>d.setAttribute('aria-current',String(i===k)))}
 function show(i){zoomIndex=Math.max(0,Math.min(data.length-1,i));const x=data[zoomIndex],im=zoom.querySelector('[data-zoom-image]');im.src=x.url;im.alt=x.label;im.classList.toggle('photo-mirror',x.mirror);zoom.querySelector('[data-zoom-label]').textContent=x.label;zoom.querySelector('[data-zoom-count]').textContent=(zoomIndex+1)+' / '+data.length;zoom.querySelector('[data-photo-prev]').disabled=zoomIndex===0;zoom.querySelector('[data-photo-next]').disabled=zoomIndex===data.length-1}
 box.addEventListener('click',e=>{const el=e.target.closest('button');if(!el)return;if(el.dataset.photoOpen!==undefined){show(Number(el.dataset.photoOpen));if(!zoom.open)zoom.showModal()}else if(el.dataset.photoDot!==undefined){const i=Number(el.dataset.photoDot);rail.scrollTo({left:steps[i].offsetLeft-steps[0].offsetLeft,behavior:'smooth'});select(i)}else if(el.hasAttribute('data-photo-close'))zoom.close();else if(el.hasAttribute('data-photo-prev'))show(zoomIndex-1);else if(el.hasAttribute('data-photo-next'))show(zoomIndex+1)});
 rail.addEventListener('scroll',()=>{let i=0;while(i+1<steps.length&&steps[i+1].offsetLeft-steps[0].offsetLeft<=rail.scrollLeft+15)i++;select(i)},{passive:true});
 zoom.addEventListener('touchstart',e=>{startX=e.changedTouches[0].clientX;startY=e.changedTouches[0].clientY},{passive:true});zoom.addEventListener('touchend',e=>{const dx=e.changedTouches[0].clientX-startX,dy=e.changedTouches[0].clientY-startY;if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*1.4)show(zoomIndex+(dx<0?1:-1))},{passive:true});
 zoom.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')show(zoomIndex-1);if(e.key==='ArrowRight')show(zoomIndex+1)});
 modal.addEventListener('close',()=>{if(zoom.open)zoom.close()},{once:true});
}
function muscleCards(id){const rows=musclePhotos[id];if(!rows)return '<div class="guide-bodies"><div>'+plate(id,false)+'<b>正面</b></div><div>'+plate(id,true)+'<b>背面</b></div></div>';
 return '<div class="muscle-photos">'+rows.map(([url,name])=>'<figure><img loading="lazy" decoding="async" src="'+url+'" alt="'+safe(name)+' 位置"><figcaption>'+safe(name)+'</figcaption></figure>').join('')+'</div>';
}
function credits(id){const source=photographs[id]?.src;return '<p class="guide-note">'+(source==='3d'?'动作图：<a href="https://github.com/hitmanrepo/open-exercise-illustrations" target="_blank" rel="noopener noreferrer">Open Exercise Illustrations（CC0）</a>。':'')+'<a href="https://repdb.co/" target="_blank" rel="noopener noreferrer">Exercise data by RepDB (repdb.co)</a>。图像用于教学参考，非医学诊断；器械以现场结构为准。</p>';}
const safe=(x)=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function details(id,c,e,d,rest,notes){const m=info[id],a=A[id];let x=c||extras[id];if(!Object.hasOwn(A,id)||!m||!a||!x)return '';
const [en,eq,region,cue,levels,alt,altID,breath]=m,group=a[3],free=!levels,staticMove=id==='plank'||id==='posture';
const doseLabels=free&&!d.grouped?(id==='ankle'?[['建议次数','20 次'],['节奏','慢速'],['器械',eq]]:[['建议时长',id==='walk3'?'3 分钟':(e.mins||5)+' 分钟'],['节奏','舒适'],['器械',eq]]):[['组数',d.sets],['每组',d.reps+' '+d.unit],['组间休息',rest+'s']];
if(id==='plank')x={...x,setup:'俯卧，双肘放在肩膀正下方，前臂平行向前，手掌贴垫。',finish:'脚趾踩实，前臂推地，抬起躯干。目光落在垫面，保持自然呼吸。想结束时先落膝。',cue:'腹部轻收、臀部稳定，身体从头到脚跟接近一条直线'};
if(id==='clamshell')x={...x,setup:'侧卧，头下垫好支撑，双膝弯曲，双脚叠放。上侧手搭在髋部。',finish:'两脚保持接触，缓缓抬起上侧膝盖。骨盆要后滚时就停下，慢慢合拢。完成一侧再翻身换边。',cue:'上侧臀部外侧发力，手下的骨盆保持稳定'};
if(id==='bird')x={...x,finish:'右手向前、左腿向后伸，收回到四点跪姿。再换左手和右腿。伸出的手和腿必须是对侧。'};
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
(group==='whole'?'':'<section class="guide-section"><h3>目标肌群</h3><div class="guide-muscle">'+muscleCards(id)+'<div><strong>'+safe(x.muscle)+'</strong><p>'+safe(region)+'</p><p class="guide-cue">'+safe(cue)+'</p></div></div><div class="plate-key">橙红色标出肌肉所在区域</div></section>')+
'<section class="guide-section"><h3>动作步骤</h3><ol class="guide-steps">'+[['准备',step1],['稳定',step2],['发力',step3],['还原 / 结束',step4]].map(([title,txt])=>'<li><div><strong>'+title+'</strong><p>'+safe(txt)+'</p></div></li>').join('')+'</ol></section>'+
'<section class="guide-section guide-good"><h3>✓ 正确发力感</h3><p>'+safe(x.cue)+'。动作应当可控，目标区域有发力感；不必追求酸痛。</p><h3>呼吸方式</h3><p>'+safe(breath)+'。</p></section>'+
'<section class="guide-section guide-warn"><h3>✕ 常见错误</h3><p>'+safe(x.error)+'</p><p>出现明显疼痛、麻木或异常不适时停止，不要硬撑。</p></section>'+
(levels?'<section class="guide-section"><h3>难度进阶</h3><div class="guide-levels">'+levels.split('|').map((title,i)=>'<div><b>Lv.'+(i+1)+'</b><span>'+safe(title)+'</span><strong>'+(id==='plank'?'按稳定时长':i===0?'2 组 × '+safe(x.reps||d.reps)+safe(d.unit):i===3?'按能力调整':'2–3 组 × '+safe(x.reps||d.reps)+safe(d.unit))+'</strong></div>').join('')+'</div><p class="guide-note">动作稳定、能呼吸、没有疼痛或次日加重，再尝试下一档。等级不绑定 XP。</p></section>':'')+
'<section class="guide-section"><h3>替代动作</h3>'+alternate+'</section>'+
'<section class="guide-section guide-sources"><h3>动作参考</h3><a target="_blank" rel="noopener noreferrer" href="https://www.acefitness.org/resources/everyone/exercise-library/">ACE 动作库 ↗</a>'+linkNHS+''+credits(id)+'</section></article>';
}
window.MovementGuide={has:id=>Object.hasOwn(A,id)&&Object.hasOwn(info,id),details,scene,info,bind,frame,stageLabels};
})();

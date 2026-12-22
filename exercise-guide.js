/* 动一点 V2.2 — original exercise illustrations and teaching-card metadata. */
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
if(type==='dbbench')under+=chair(20,90,42);
if(['seat','seatdb','ankle','crunch','chestmachine','shouldermachine','pec','reversepec','abduct','legcurl','lat','cabrow'].includes(type)){const x=type==='cabrow'?35:type==='legcurl'?24:type==='crunch'?38:type==='chestmachine'?30:49;under+=chair(x,b[1]+4,type==='cabrow'?44:60);if(!['cabrow','lat','ankle','reversepec'].includes(type))under+=rect(x-3,39,6,39,colors.eq,2);}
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
if(type==='legcurl'){under+=rail([89,77],[111,103]);over+=ellipse([a1[0],a1[1]-5],6,5,colors.eqDark);}
if(type==='racket'){const r=add(w2,[11,stage===1?5:-13]);over+=line(w2,r,colors.eqDark,2)+ellipse(add(r,[5,stage===1?2:-8]),7,10,'none',colors.eqDark,1.7)+line(add(r,[-1,-12]),add(r,[11,-4]),colors.eq,.7);}
if(['db','matdb','seatdb','inclinebench','dbbench','squeeze','goblet'].includes(type)){over+=weight(w1,type==='goblet'?90:0);if(z.front&&type!=='goblet'||['matdb','inclinebench','squeeze'].includes(type))over+=weight(w2);if(type==='db'&&z.face==='down')over+=weight(w2);}
return {under,over};
}
function person(z,group,type,stage){const {h,s,b,s1,s2,b1,b2,e1,w1,k1,a1,e2,w2,k2,a2,front,face}=z;
const c=colors, backFace=face==='back', far=!front, sideSign=face==='left'?-1:1;
const leg=(hip,k,a,dark,i)=>{const shorts=dark?c.shortDark:c.short,skin=dark?c.skinDark:c.skin, mid=mix(hip,k,.4);let q=limb(hip,mid,7.3,6.8,shorts)+limb(mid,k,6.7,4.2,skin)+joint(k,4.1,skin)+limb(k,a,4.7,2.6,skin);if(['quadglute'].includes(group))q+=limb(mix(hip,k,.30),mix(hip,k,.79),3.4,2.7,c.red,'none');if(['ham','hamglute'].includes(group))q+=limb(mix(hip,k,.22),mix(hip,k,.83),3.4,2.5,c.red,'none');if(group==='calf')q+=limb(mix(k,a,.15),mix(k,a,.68),3,2,c.red,'none');let tilt=type==='ankle'?(stage===0?-24:29):type==='support'&&stage===1?48:0;return q+shoe(a,k,face,front,tilt);};
const arm=(sh,e,w,dark)=>{const col=dark?c.skinDark:c.skin;let q=limb(sh,e,5.1,3.2,col)+joint(e,3.15,col)+limb(e,w,3.7,2.5,col)+ellipse(w,3.2,3.5,col,c.stroke,.45);
if(group==='biceps'||group==='triceps')q+=limb(mix(sh,e,.22),mix(sh,e,.75),2.7,2.1,c.red,'none');
return q;};
let out=leg(b2,k2,a2,far,2)+arm(s2,e2,w2,far);const norm=vnorm(s,b),neck=mix(h,s,.32);
out+=limb(neck,s,3.2,4.2,c.skin);
const waist=mix(s,b,.72), shoulderWidth=front?14:8.4, hipWidth=front?10:9;
const sl=add(s,norm,shoulderWidth),sr=add(s,norm,-shoulderWidth),wl=add(waist,norm,6.8),wr=add(waist,norm,-6.8),bl=add(b,norm,hipWidth),br=add(b,norm,-hipWidth),cl=add(mix(s,b,.32),norm,shoulderWidth*.96),cr=add(mix(s,b,.32),norm,-shoulderWidth*.96);
out+='<path d="M'+xy(sl)+' Q'+xy(cl)+' '+xy(wl)+' Q'+xy(add(mix(waist,b,.5),norm,8))+' '+xy(bl)+' L'+xy(br)+' Q'+xy(add(mix(waist,b,.5),norm,-8))+' '+xy(wr)+' Q'+xy(cr)+' '+xy(sr)+' Q'+xy(add(s,sub(s,b),.07))+' '+xy(sl)+' Z" fill="'+c.top+'" stroke="'+c.stroke+'" stroke-width=".65"/>';
out+=line(mix(sl,bl,.3),mix(sl,bl,.75),'#8198ab',.7);
out+=limb(mix(s,b,.9),b,8,9,c.short);
if(group==='chest')out+=limb(mix(s,b,.16),mix(s,b,.42),front?10:5.5,front?8:4,c.red,'none');
if(group==='core')out+=limb(mix(s,b,.42),mix(s,b,.83),front?7:4.5,front?6:3.8,c.red,'none');
if(group==='back'){if(front&&!backFace){out+=limb(add(mix(s,b,.28),norm,8),add(mix(s,b,.68),norm,5),2.5,1.7,c.red,'none')+limb(add(mix(s,b,.28),norm,-8),add(mix(s,b,.68),norm,-5),2.5,1.7,c.red,'none');}else out+=limb(mix(s,b,.14),mix(s,b,.65),front?10:4.4,front?6:3,c.red,'none');}
out+=leg(b1,k1,a1,false,1);
if(['glute','glutemed','quadglute','hamglute'].includes(group)){const gl=mix(b,mix(b,k1,.35),.35);out+=ellipse(gl,group==='glutemed'?5:7,5,c.red);}
out+=arm(s1,e1,w1,false);
if(['shoulder','rearshoulder'].includes(group)){out+=ellipse(s1,5.7,5,c.red);if(front)out+=ellipse(s2,5.7,5,c.red);}
const angle=face==='up'?-90:face==='down'?70:0;
out+='<g transform="translate('+xy(h)+')'+(!front?(face==='left'?' scale(-1 1)':' rotate('+angle+')'):'')+'">'+ellipse([0,0],7.5,9,c.skin,c.stroke,.7);
if(backFace){out+=ellipse([0,-1],7.5,8,'#483b42')+ellipse([-5,-8],4,4,'#483b42');}else if(front){out+='<path d="M-7 0 Q-10 -8 0 -10 Q8 -10 8 -1 L4 -4 Q0 -6 -5 -3 Z" fill="#483b42"/>'+ellipse([-7,-7],3.8,4.3,'#483b42')+ellipse([-2,1],.6,.65,c.stroke)+ellipse([2,1],.6,.65,c.stroke)+line([-1,5],[1,5],'#a66c65',.7);}else{out+='<path d="M-7 2 Q-10 -8 0 -10 Q6 -10 7 -4 Q2 -6 -2 -2 L-4 4 Z" fill="#483b42"/>'+ellipse([-7,-5],3.6,4.2,'#483b42')+poly([[6,-1],[9,1],[6,2]],c.skin,'none')+ellipse([4,0],.75,.65,c.stroke)+line([4,4],[6,4],'#a66c65',.7);}
out+='</g>';return out;
}
function motion(from,to,key){const mapping={w:'w1',hip:'b',knee:'k1',ankle:'a1',shoulder:'s'},a=from[mapping[key]],b=to[mapping[key]];if(!a||!b)return '';const d=sub(b,a),l=Math.hypot(...d);if(l<5)return '';const u=[d[0]/l,d[1]/l],nrm=[-u[1],u[0]],sign=a[0]<55?-1:1;let start=add(a,nrm,sign*12),end=add(b,nrm,sign*12);start=start.map((x,i)=>Math.max(7,Math.min(i?106:172,x)));end=end.map((x,i)=>Math.max(7,Math.min(i?106:172,x)));const tip=[add(add(end,u,-6),nrm,3.4),end,add(add(end,u,-6),nrm,-3.4)];return line(start,end,'#ca6a33',1.8,'stroke-dasharray="4 2"')+poly(tip,'#ca6a33','none');}
function scene(id,stage=0,arrow=false){const spec=A[id];if(!spec)return '';const [p0,p1,type,group,key]=spec,z0=getPose(p0),z1=getPose(p1),z=stage===1?z1:z0,eq=equipment(type,z,stage);let art='<rect x="0" y="0" width="180" height="120" rx="10" fill="'+colors.bg+'"/><path d="M6 113H174" stroke="'+colors.line+'" stroke-width="1.1"/>'+eq.under+person(z,group,type,stage)+eq.over;
if(arrow==='brace'){const center=mix(z.s,z.b,.68);art+=ellipse(center,9,8,'none','#ca6a33',1.4)+ellipse(center,13,11,'none','#ca6a33',.7);}else if(arrow){if(id==='ankle')art+='<path d="M104 92 Q116 103 104 111" stroke="#ca6a33" stroke-width="1.8" stroke-dasharray="3 2" fill="none"/><path d="m104 92 7 2 -5 5m-2 12 7-2 -5-5" fill="#ca6a33"/>';else if(id==='plank')art+=line([52,62],[148,96],'#ca6a33',1.6,'stroke-dasharray="4 3"');else art+=motion(stage===1?z0:z1,stage===1?z1:z0,key);}
const crop={glute:46,clamshell:36,hipthrust:46,pronew:54,plank:42,bird:28,floorpress:38,squeeze:38,triceps:27,deadbug:31}[id]||0;return '<svg viewBox="0 '+crop+' 180 '+(120-crop)+'" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="'+(stage===1?'发力姿势':'起始姿势')+'">'+art+'</svg>';
}
function muscleFigure(group,back){const skin='#d8b5a5',base='#e4d7d0',outline='#9b8079',hi='#e56f55',lo='#f1bc9b';const active=(k)=>({back:['back'],rearshoulder:['shoulder','back'],core:['core'],chest:['chest'],glute:['glute'],quadglute:['quad','glute'],hamglute:['ham','glute'],glutemed:['glutemed'],calf:['calf'],ham:['ham'],shoulder:['shoulder'],biceps:['biceps'],triceps:['triceps'],whole:['whole']}[group]||[]).includes(k);
const color=k=>active(k)?hi:active('whole')?lo:base;
let s='<svg viewBox="0 0 92 138" role="img" aria-label="'+(back?'背面':'正面')+'">'+ellipse([46,12],8,9,skin,outline,.65)+rect(43,20,6,5,skin,1);
s+=poly([[33,27],[23,32],[20,57],[17,82],[25,83],[31,59],[35,45],[36,64],[29,78],[32,96],[33,131],[42,132],[46,95],[50,132],[59,131],[60,96],[63,78],[56,64],[57,45],[61,59],[67,83],[75,82],[72,57],[69,32],[59,27]],base,outline,.8);
s+=ellipse([31,33],6.6,9,color('shoulder'),outline,.45)+ellipse([61,33],6.6,9,color('shoulder'),outline,.45);
if(back){s+=poly([[34,31],[44,27],[43,56],[36,62],[32,45]],color('back'),outline,.45)+poly([[58,31],[48,27],[49,56],[56,62],[60,45]],color('back'),outline,.45)+ellipse([39,74],9,9,color('glute'),outline,.45)+ellipse([53,74],9,9,color('glute'),outline,.45)+ellipse([32,69],4.7,6,color('glutemed'),outline,.4)+ellipse([60,69],4.7,6,color('glutemed'),outline,.4);}
else{s+=ellipse([39,37],10,7,color('chest'),outline,.45)+ellipse([53,37],10,7,color('chest'),outline,.45)+rect(38,45,16,21,color('core'),5)+line([46,46],[46,65],outline,.6)+line([39,53],[53,53],outline,.6)+line([39,60],[53,60],outline,.6);}
for(const x of [27,65])s+=ellipse([x,48],4.1,9,color(back?'triceps':'biceps'),outline,.4);
for(const x of [38,54]){s+=ellipse([x,92],6,13,color(back?'ham':'quad'),outline,.45)+ellipse([x,116],5,10,color(back?'calf':'other'),outline,.45);}
return s+'</svg>';}
const safe=(x)=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function details(id,c,e,d,rest,notes){const m=info[id],a=A[id],x=c||extras[id];if(!m||!a||!x)return '';
const [en,eq,region,cue,levels,alt,altID,breath]=m,group=a[3],free=!levels,staticMove=id==='plank'||id==='posture';
const figures=free||staticMove?[[0,'01 起始',false],[1,staticMove?'02 保持':'02 活动',true]]:[[0,'01 起始',false],[0,'02 稳定','brace'],[1,'03 发力',true],[0,'04 还原',true]];
const doseLabels=free?(id==='ankle'?[['建议次数','20 次'],['节奏','慢速'],['器械',eq]]:[['建议时长',id==='walk3'?'3 分钟':(e.mins||5)+' 分钟'],['节奏','舒适'],['器械',eq]]):[['组数',d.sets],['每组',d.reps+' '+d.unit],['组间休息',rest+'s']];
const step1=x.setup,step2=(id==='glute'?'双脚踩稳，轻收腹，不让肋骨抬起。':id==='plank'?'保持头、肩、髋在同一条斜线上。':cue+'。'),step3=x.finish,step4=staticMove?'保持自然呼吸；疲劳时结束并放松。':free?'舒适为先，可以随时暂停。':'缓慢回程，重新稳定姿势后再重复。';
const linkNHS=['glute','goblet','calf','chair'].includes(id)?'<a target="_blank" rel="noopener noreferrer" href="https://www.nth.nhs.uk/resources/lower-limb-exercise-and-education/">NHS 下肢动作参考 ↗</a>':'';
const alternate=altID===id?safe(alt):'<button type="button" class="ghost small guide-alt" data-action="v2-detail" data-id="'+safe(altID)+'">'+safe(alt)+' →</button>';
return '<article class="guide"><div class="guide-sub"><div>'+safe(en)+'</div><span>'+safe(eq)+'</span></div>'+
'<div class="guide-figures">'+figures.map(([i,l,mark])=>'<figure><figcaption>'+l+'</figcaption>'+scene(id,i,mark)+'</figure>').join('')+'</div>'+
'<div class="guide-legend">'+(group==='whole'?'': '<i></i>珊瑚色：主要受力区域示意 · ')+(staticMove?'保持稳定':'橙色箭头：动作方向')+'</div>'+
'<div class="guide-dose">'+doseLabels.map(([k,val])=>'<div><span>'+safe(k)+'</span><strong>'+safe(val)+'</strong></div>').join('')+'</div>'+
'<section class="guide-section"><h3>目标肌群</h3><div class="guide-muscle"><div class="guide-bodies"><div>'+muscleFigure(group,false)+'<b>正面</b></div><div>'+muscleFigure(group,true)+'<b>背面</b></div></div><div><strong>'+safe(x.muscle)+'</strong><p>'+safe(region)+'</p><p class="guide-cue">'+safe(cue)+'</p></div></div></section>'+
'<section class="guide-section"><h3>动作步骤</h3><ol class="guide-steps">'+[['准备',step1],['稳定',step2],['发力',step3],['还原 / 结束',step4]].map(([title,txt])=>'<li><div><strong>'+title+'</strong><p>'+safe(txt)+'</p></div></li>').join('')+'</ol></section>'+
'<section class="guide-section guide-good"><h3>✓ 正确发力感</h3><p>'+safe(x.cue)+'。动作应当可控，目标区域有发力感；不必追求酸痛。</p><h3>呼吸方式</h3><p>'+safe(breath)+'。</p></section>'+
'<section class="guide-section guide-warn"><h3>✕ 常见错误</h3><p>'+safe(x.error)+'</p><p>出现明显疼痛、麻木或异常不适时停止，不要硬撑。</p></section>'+
(levels?'<section class="guide-section"><h3>难度进阶</h3><div class="guide-levels">'+levels.split('|').map((title,i)=>'<div><b>Lv.'+(i+1)+'</b><span>'+safe(title)+'</span><strong>'+(id==='plank'?'按稳定时长':i===0?'2 组 × '+safe(x.reps||d.reps)+safe(d.unit):i===3?'按能力调整':'2–3 组 × '+safe(x.reps||d.reps)+safe(d.unit))+'</strong></div>').join('')+'</div><p class="guide-note">动作稳定、能呼吸、没有疼痛或次日加重，再尝试下一档。等级不绑定 XP。</p></section>':'')+
'<section class="guide-section"><h3>替代动作</h3>'+alternate+'</section>'+
'<section class="guide-section guide-sources"><h3>动作参考</h3><a target="_blank" rel="noopener noreferrer" href="https://www.acefitness.org/resources/everyone/exercise-library/">ACE 动作库 ↗</a>'+linkNHS+'<p class="guide-note">原创示意用于帮助理解姿势和肌群区域，并非精确解剖图或医学处方。器械请按现场说明调节。</p></section></article>';
}
window.MovementGuide={has:id=>Boolean(A[id]&&info[id]),details,scene,info};
})();

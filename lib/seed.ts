export type Priority='Critical'|'High'|'Medium'|'Flexible';
export type GoalTask={id:string;title:string;due:string;done:boolean};
export type Goal={id:string;title:string;category:string;priority:Priority;deadline:string;description:string;tasks:GoalTask[]};
export type Habit={id:string;title:string;group:string;time:string;weekdays?:number[]};
export type Transaction={id:string;title:string;amount:number;kind:'income'|'expense';category:string;date:string;project?:string};
export type WeekReview={id:string;week:number;start:string;end:string;scores:number[];wins:string;challenges:string;next:string;submitted:boolean};
export type WeightLog={id:string;date:string;weight:number};
export type TrainingLog={id:string;date:string;session:string;notes:string;done:boolean};
export type LearningLog={id:string;date:string;subject:string;minutes:number;notes:string};
export type JournalEntry={id:string;date:string;content:string;wins:string;gratitude:string};
export type CashPlan={id:string;title:string;amount:number;kind:'available'|'expected'|'planned';category:string;done:boolean};
export type AppState={goals:Goal[];habits:Habit[];dailyLogs:Record<string,string[]>;transactions:Transaction[];cashPlan:CashPlan[];weeklyReviews:WeekReview[];weights:WeightLog[];training:TrainingLog[];learning:LearningLog[];journal:JournalEntry[];settings:{name:string;phaseName:string;startDate:string;endDate:string;wakeTime:string;sleepTime:string;weightTarget:number;currency:string}};
const tasks=(id:string,lines:[string,string][]):GoalTask[]=>lines.map(([title,due],i)=>({id:`${id}-${i}`,title,due,done:false}));
const goal=(id:string,title:string,category:string,priority:Priority,deadline:string,description:string,lines:[string,string][]):Goal=>({id,title,category,priority,deadline,description,tasks:tasks(id,lines)});
export const START='2026-12-18', END='2027-01-31';
export const dayCount=45;
export const roadmap=[
 {id:'p0',title:'Day zero — Prepare',from:'2026-12-17',to:'2026-12-17',focus:'Confirm budget, kit, priorities and travel logistics.',milestones:['Check winter mountaineering equipment','Arrange travel and safety plan','Review budget and prepare the workspace']},
 {id:'p1',title:'Adventure & reset',from:'2026-12-18',to:'2026-12-22',focus:'Toubkal expedition and recovery.',milestones:['Depart Tangier December 18','Imlil December 19; refuge December 20','Summit attempt December 21 only if safe','Return and recover December 22']},
 {id:'p2',title:'Establish foundations',from:'2026-12-23',to:'2026-12-27',focus:'Collect payments, registration, product research and routines.',milestones:['Follow up on outstanding payments','Auto-Entrepreneur application','Research KIFKIF supply chain','Restart normal gym and learning routines']},
 {id:'p3',title:'Finish December strong',from:'2026-12-28',to:'2026-12-31',focus:'Prototype first collection and close essential software tasks.',milestones:['KIFKIF samples and costing','InstaAudit priority functionality','January marketing preparation','Review cashflow before purchases']},
 {id:'p4',title:'Build & prepare',from:'2027-01-01',to:'2027-01-07',focus:'Launch preparation, workspace, admin and first sales validation.',milestones:['KIFKIF preorder validation','InstaAudit onboarding and payment flow','Ads Vault improvements','Bedroom painting if funded','German and motorcycle school enrollment if funded']},
 {id:'p5',title:'Imilchil expedition',from:'2027-01-08',to:'2027-01-11',focus:'Hike, recover and keep workload minimal.',milestones:['Confirm winter safety and travel','Complete trip without forcing schedule','Recovery after return']},
 {id:'p6',title:'Launch & monetize',from:'2027-01-12',to:'2027-01-21',focus:'Sales, outreach, product releases and user feedback.',milestones:['Launch KIFKIF first collection','Ads Vault marketing','Catalog Proof customer validation','InstaAudit compliant mobile preparation']},
 {id:'p7',title:'Results & optimization',from:'2027-01-22',to:'2027-01-31',focus:'Maximize completed work, reconcile money and prepare February.',milestones:['Optimize campaigns using actual results','Submit apps if compliant and ready','Review debt repayments and cash','January 31 fitness and business retrospective']}
];
export const weeklySplit=[
 {day:'Monday',main:'Push',extra:'Handstand + wall HSPU',type:'gym'},
 {day:'Tuesday',main:'Pull',extra:'Explosive pull-ups + muscle-up progression',type:'gym'},
 {day:'Wednesday',main:'Legs',extra:'Handstand + L-sit',type:'gym'},
 {day:'Thursday',main:'Upper body',extra:'Handstand + wall HSPU',type:'gym'},
 {day:'Friday',main:'Running + kickboxing',extra:'No gym; easy run and technique',type:'cardio'},
 {day:'Saturday',main:'Legs',extra:'Handstand + tuck planche + L-sit',type:'gym'},
 {day:'Sunday',main:'Complete recovery',extra:'No structured training; optional relaxed walk',type:'rest'}
];
export const schedule=[
 {time:'00:00–08:00',title:'Sleep',detail:'Eight hours of recovery',tag:'recovery'},
 {time:'08:00–09:00',title:'Morning reset',detail:'Wake up, weight, teeth, face, room, light pre-workout snack',tag:'life'},
 {time:'09:00–11:00',title:'Morning training',detail:'Gym or running/kickboxing, skills, commute. Sunday: recovery.',tag:'fitness'},
 {time:'11:00–12:00',title:'Shower + breakfast',detail:'Clean up, cook and eat, skincare, dishes',tag:'life'},
 {time:'12:00–15:00',title:'Deep work / Build',detail:'Priority product development; phone away',tag:'work'},
 {time:'15:00–16:00',title:'Cook lunch',detail:'Lunch, dishes and short walk',tag:'life'},
 {time:'16:00–20:00',title:'Deep work / Grow',detail:'Marketing, outreach, sales, admin and finance',tag:'work'},
 {time:'20:00–21:00',title:'Cook dinner',detail:'Dinner, dishes and decompression',tag:'life'},
 {time:'21:00–21:45',title:'German',detail:'Vocabulary, grammar, listening or class',tag:'learn'},
 {time:'21:45–22:05',title:'Spanish',detail:'Listening and active speaking',tag:'learn'},
 {time:'22:05–22:45',title:'Chess',detail:'Puzzles, games or review',tag:'learn'},
 {time:'22:45–23:15',title:'Personal time',detail:'Family, social, reading or downtime',tag:'recovery'},
 {time:'23:15–00:00',title:'Night reset',detail:'Clean room, teeth, skincare, plan tomorrow, wind down',tag:'life'}
];
export const rules=[
 ['Protect your sleep','Sleep midnight to 08:00; avoid trading recovery for extra work.'],
 ['Three meaningful priorities','Choose three outcomes each morning; finish before adding more.'],
 ['Phone with purpose','No random scrolling during work; social media for sales or scheduled recreation.'],
 ['Keep your space clear','Make the bed, wash dishes and reset desk daily.'],
 ['Record every dirham','Separate personal expenses, each project, debts and expected payments.'],
 ['Sell as well as build','Customer conversations and payment validation count more than unfinished features.'],
 ['Protect cash','Do not spend expected revenue or compromise essential living expenses.'],
 ['Train with patience','Respect technique, safety, mountaineering weather and Sunday recovery.'],
 ['Learn consistently','Small daily German and Spanish practice compounds over months.'],
 ['Recover without guilt','One missed checkbox is not a failed week; resume next session.']
];
export const reviewMetrics=[{name:'Business execution',weight:30},{name:'Financial discipline',weight:15},{name:'Training',weight:15},{name:'Sleep & nutrition',weight:15},{name:'Languages',weight:10},{name:'Hygiene & environment',weight:10},{name:'Chess & learning',weight:5}];
export const weekRanges=[
 ['2026-12-18','2026-12-20'],['2026-12-21','2026-12-27'],['2026-12-28','2027-01-03'],['2027-01-04','2027-01-10'],['2027-01-11','2027-01-17'],['2027-01-18','2027-01-24'],['2027-01-25','2027-01-31']
];
const goals:Goal[]=[
 goal('registration','Register as Auto-Entrepreneur','Finance & admin','High','2026-12-31','Build formal business status and compliant financial records.',[
 ['Confirm appropriate eligible activity categories','2026-12-23'],['Prepare required documents','2026-12-24'],['Submit official registration','2026-12-26'],['Obtain status if processing permits','2026-12-31'],['Understand declaration, tax and CNSS responsibilities','2027-01-05'],['Set up invoice and revenue records','2027-01-07'],['Maintain clean financial documentation for future visa application','2027-01-31']]),
 goal('receivables','Collect outstanding payments','Finance & admin','Critical','2026-12-27','Expected collections are not cash until received.',[
 ['Collect first business payment — 5,000 DH','2026-12-27'],['Collect second expected payment — 4,000 DH','2026-12-27'],['Collect 1,000 DH pass-through receivable','2026-12-27'],['Pay corresponding 1,000 DH pass-through obligation','2026-12-27']]),
 goal('debts','Repay debts responsibly','Finance & admin','High','2027-01-31','Repay 10,000 DH total subject to agreed terms and actual cash.',[
 ['Repay 5,000 DH personal debt A','2027-01-31'],['Repay 5,000 DH personal debt B','2027-01-31'],['Record repayments separately from business expenses','2027-01-31'],['Protect essential expenses and emergency reserve','2027-01-31']]),
 goal('kifkif','Launch KIFKIF clothing','Business','Critical','2027-01-31','Target 5,000 DH realized NET profit; verify economics before inventory.',[
 ['Assess heat press purchase within 10,000 DH capital','2026-12-23'],['Research fabric, sewing and DTF suppliers','2026-12-26'],['Finalize first collection designs','2026-12-27'],['Verify landed cost, print, shipping and return costs','2026-12-27'],['Produce and test samples','2026-12-31'],['Test wash durability and quality','2027-01-03'],['Set up packaging and delivery process','2027-01-05'],['Prepare Instagram, Facebook and WhatsApp Business','2027-01-05'],['Take product photos and create content','2027-01-07'],['Validate interest with preorder test','2027-01-07'],['Launch first collection','2027-01-12'],['Track delivered orders, returns and marketing spend','2027-01-31'],['Reach 5,000 DH actual net profit (stretch)','2027-01-31']]),
 goal('instaaudit','Monetize InstaAudit','Business','Critical','2027-01-31','Target $1,000+ January gross revenue; prioritize customers and compliant features.',[
 ['Complete content history','2026-12-26'],['Complete performance calendar','2026-12-28'],['Complete drafts analyzer','2026-12-30'],['Implement email reminders','2027-01-02'],['Implement trend discovery','2027-01-04'],['Implement hook generation','2027-01-06'],['Improve payment, onboarding and analytics','2027-01-07'],['Prepare mobile app for stores','2027-01-21'],['Submit compliant app to Google Play if ready','2027-01-25'],['Submit compliant app to Apple App Store if ready','2027-01-25'],['Publish 15–20 useful SEO articles','2027-01-31'],['Publish 25–30 social posts','2027-01-31'],['Reach 100 qualified outreach contacts','2027-01-31'],['Test ads in stages up to $200 budget','2027-01-31'],['Generate $1,000+ gross revenue (stretch)','2027-01-31']]),
 goal('adsvault','Grow Ads Vault','Business','High','2027-01-31','Improve Chrome extension and pursue first $300 gross revenue.',[
 ['Audit extension UX and bugs','2026-12-26'],['Repair and improve ad saving','2027-01-05'],['Improve organizing saved ads','2027-01-12'],['Review monetization and checkout','2027-01-15'],['Optimize Chrome Web Store listing','2027-01-17'],['Publish 8–12 relevant articles','2027-01-31'],['Create 15 demos and posts','2027-01-31'],['Contact 100 potential users','2027-01-31'],['Target 200 installs and 10 genuine reviews','2027-01-31'],['Earn $300 in gross revenue (stretch)','2027-01-31']]),
 goal('catalog','Launch Catalog Proof','Business','Medium','2027-01-31','Validate the web product and extension with first paying users.',[
 ['Audit web app and extension','2027-01-12'],['Fix core product issues','2027-01-19'],['Add pricing and payment flow','2027-01-21'],['Improve landing page and listing','2027-01-23'],['Publish 5–8 articles','2027-01-31'],['Create 10 demos or posts','2027-01-31'],['Contact 50 prospects','2027-01-31'],['Have five real customer conversations','2027-01-31'],['Target $200 gross revenue (optional stretch)','2027-01-31']]),
 goal('toubkal','Complete winter Toubkal expedition','Adventure','High','2026-12-22','Safety and weather override summit and return deadlines.',[
 ['Check conditions, guide requirements and equipment','2026-12-18'],['Depart Tangier Friday night','2026-12-18'],['Reach Imlil and stay overnight','2026-12-19'],['Reach refuge and stay overnight','2026-12-20'],['Attempt summit and descend only if safe','2026-12-21'],['Return to Tangier and recover','2026-12-22'],['Track trip spending against 2,000 DH estimate','2026-12-22']]),
 goal('imilchil','Imilchil trip and smaller hike','Adventure','Medium','2027-01-31','Planned January 8–11; optional local hike later.',[
 ['Confirm winter route, transport and accommodation','2027-01-03'],['Confirm budget, conditions and equipment','2027-01-05'],['Complete Imilchil trip if safe','2027-01-11'],['Complete optional shorter hike','2027-01-31']]),
 goal('training','Athletic development','Health & fitness','High','2027-01-31','Five morning gym days, running Friday, complete recovery Sunday.',[
 ['Move toward 75 kg weekly average body weight','2027-01-31'],['Train Mon push / Tue pull / Wed legs / Thu upper / Sat legs','2027-01-31'],['Incline DB press 30 kg each × 10 reps (stretch)','2027-01-31'],['Flat DB press 35 kg each × 8–10 reps (stretch)','2027-01-31'],['Incline barbell 75 kg working sets (stretch)','2027-01-31'],['Flat barbell 90 kg working sets (stretch)','2027-01-31'],['Lat pulldown 140 kg working sets, machine-dependent (stretch)','2027-01-31'],['Controlled handstand kick-ups','2027-01-07'],['Clean freestanding handstand 3+ seconds','2027-01-31'],['Five wall handstand push-ups','2027-01-31'],['L-sit 20 seconds from 12-second baseline','2027-01-31'],['Tuck planche hold','2027-01-31'],['Explore L-sit to tuck transition','2027-01-31'],['3 × 12 strict pull-ups (stretch)','2027-01-31'],['3 × 15 controlled dips (optional)','2027-01-31'],['First muscle-up (stretch)','2027-01-31'],['Skin the cat safely on rated equipment','2027-01-31'],['Four 5 km Friday runs','2027-01-22'],['One 10 km run if well prepared','2027-01-29'],['Learn kickboxing stance, guard and footwork','2027-01-07'],['Practice basics and a jab-cross-rear-low-kick combination','2027-01-31']]),
 goal('recovery','Sleep, nutrition and recovery','Health & fitness','Critical','2027-01-31','Eight hours sleep, sufficient food, sensible recovery.',[
 ['Keep midnight-to-8 AM schedule','2027-01-31'],['Eat enough to support gradual weight gain','2027-01-31'],['Aim 120–160 g protein based on actual diet','2027-01-31'],['Track average morning weight, not daily noise','2027-01-31'],['Maintain hydration and safe supplement use','2027-01-31'],['Protect Sunday recovery and post-hike recovery','2027-01-31'],['Purchase creatine if budget allows','2027-01-07']]),
 goal('appearance','Grooming and skincare','Personal growth','Medium','2027-01-31','Three haircuts, beard care, gentle routine and sensible jaw expectations.',[
 ['First haircut','2026-12-23'],['Second haircut','2027-01-06'],['Third haircut','2027-01-23'],['Maintain beard and neckline weekly','2027-01-31'],['Buy gentle cleanser, moisturizer, SPF50','2026-12-26'],['Introduce retinol gradually after mountain trip','2026-12-27'],['Follow morning and evening skincare','2027-01-31'],['Improve neck posture safely','2027-01-31']]),
 goal('languages','German and Spanish','Personal growth','High','2027-01-31','German primary; Spanish maintenance and conversation.',[
 ['Research German language schools','2026-12-26'],['Compare schedules and prices','2026-12-31'],['Enroll in suitable German course if funded','2027-01-07'],['Start A1 lessons if appropriate','2027-01-12'],['Learn ~200–300 practical German words','2027-01-31'],['Practice German pronunciation and basic dialogues','2027-01-31'],['Study German regularly','2027-01-31'],['Practice Spanish listening and speaking','2027-01-31'],['Schedule three Spanish conversations weekly','2027-01-31']]),
 goal('chess','Improve chess','Personal growth','Medium','2027-01-31','Prioritize quality analysis and Rapid; adjust Classical volume as needed.',[
 ['Record ratings in each time control','2026-12-23'],['Play five Bullet games per week','2027-01-31'],['Play five Blitz games per week','2027-01-31'],['Play five Rapid games per week','2027-01-31'],['Play up to five Classical games per week if time permits','2027-01-31'],['Solve 5–10 puzzles most days','2027-01-31'],['Analyze three losses weekly','2027-01-31'],['Study one opening for each color','2027-01-31']]),
 goal('bedroom','Paint bedroom','Lifestyle','Medium','2027-01-07','Greige accent wall with off-white walls and warm-white ceiling.',[
 ['Measure room and confirm palette','2026-12-26'],['Buy primer, paint and tools if funded','2026-12-29'],['Protect floor and remove movable furniture','2027-01-02'],['Sand and repair wall imperfections','2027-01-03'],['Prime and paint ceiling','2027-01-04'],['Paint walls and greige accent wall','2027-01-05'],['Ventilate, clean and reorganize room','2027-01-07']]),
 goal('chair','Buy ergonomic chair','Lifestyle','Medium','2027-01-25','Prioritize lumbar support and cash flow; budget up to 1,000 DH.',[
 ['Research suitable ergonomic chairs','2027-01-07'],['Compare prices and comfort','2027-01-15'],['Review realized cash and essential expenses','2027-01-20'],['Buy chair only if affordable','2027-01-25']]),
 goal('moto','Motorcycle driving license','Lifestyle','Medium','2027-01-31','Registration target; exams only when eligible and scheduled.',[
 ['Compare three driving schools','2026-12-26'],['Confirm motorcycle category, fees and documents','2026-12-31'],['Register if funded','2027-01-07'],['Study traffic code and road safety','2027-01-21'],['Complete required practical training','2027-01-25'],['Attempt theory exam if scheduled and eligible','2027-01-31'],['Attempt practical exam if scheduled and eligible','2027-01-31']])
];
const habits:Habit[]=[
 ['wake','Wake up at 08:00','Morning','08:00'],['weigh','Record morning weight','Morning','08:05'],['water','Drink water','Morning','08:10'],['bed','Make bed and open curtains','Morning','08:15'],['teeth-am','Brush teeth','Morning','08:20'],['face-am','Cleanse face / daytime skincare','Morning','08:25'],['tidy-am','Tidy room 5–10 minutes','Morning','08:30'],['snack','Pre-workout snack if needed','Morning','08:40'],
 ['gym','Follow 09:00 training plan','Training','09:00',[1,2,3,4,5,6]],['recover','Active rest / no structured exercise','Training','09:00',[0]],['shower','Shower after training','Recovery & meals','11:00',[1,2,3,4,5,6]],['breakfast','Cook and eat breakfast','Recovery & meals','11:20'],['dishes-am','Wash breakfast dishes','Recovery & meals','11:50'],
 ['work1','Focused business deep-work block','Work','12:00',[1,2,3,4,5,6]],['lunch','Cook and eat lunch','Recovery & meals','15:00'],['dishes-lunch','Clean kitchen after lunch','Recovery & meals','15:45'],['work2','Marketing / sales / operations block','Work','16:00',[1,2,3,4,5,6]],['sales','One meaningful outreach or sales action','Work','17:30',[1,2,3,4,5,6]],['money','Record money in/out','Work','19:45'],
 ['dinner','Cook and eat dinner','Evening','20:00'],['dishes-pm','Wash dinner dishes','Evening','20:45'],['german','Study German','Evening','21:00'],['spanish','Practice Spanish','Evening','21:45'],['chess','Chess puzzles or practice','Evening','22:05'],['desk','Reset desk and bedroom','Night','23:15'],['review','Review wins and plan top three for tomorrow','Night','23:25'],['teeth-pm','Brush teeth and floss','Night','23:35'],['face-pm','Evening cleanser and moisturizer','Night','23:45'],['sleep','Lights out by midnight','Night','00:00']
].map(([id,title,group,time,weekdays])=>({id:id as string,title:title as string,group:group as string,time:time as string,...(weekdays?{weekdays:weekdays as number[]}:{} )}));
const plan:CashPlan[]=[
 ['cash','Available starting cash',7500,'available','Cash'],['expected-a','Expected payment A',5000,'expected','Receivables'],['expected-b','Expected payment B',4000,'expected','Receivables'],
 ['press','KIFKIF heat press',2500,'planned','KIFKIF'],['stock','KIFKIF remaining capital',7500,'planned','KIFKIF'],['ads','InstaAudit ads (up to $200)',2000,'planned','InstaAudit'],['mountain','Toubkal',2000,'planned','Adventure'],['food','Food during phase',2575,'planned','Living'],['gym-dec','December gym',200,'planned','Fitness'],['gym-jan','January gym',200,'planned','Fitness'],['creatine','Creatine',350,'planned','Fitness'],['skincare','Haircuts and skincare',600,'planned','Lifestyle'],['books','Learning materials',50,'planned','Learning'],['paint','Bedroom painting',1000,'planned','Lifestyle'],['chair','Office chair',1000,'planned','Lifestyle'],['debt-a','Personal debt repayment A',5000,'planned','Debt'],['debt-b','Personal debt repayment B',5000,'planned','Debt']
].map(([id,title,amount,kind,category])=>({id:id as string,title:title as string,amount:amount as number,kind:kind as CashPlan['kind'],category:category as string,done:false}));
export const seedState:AppState={goals,habits,dailyLogs:{},transactions:[],cashPlan:plan,weeklyReviews:weekRanges.map(([start,end],i)=>({id:`week-${i+1}`,week:i+1,start,end,scores:[0,0,0,0,0,0,0],wins:'',challenges:'',next:'',submitted:false})),weights:[],training:[],learning:[],journal:[],settings:{name:'Your lock-in',phaseName:'PHASE 01 · 2027',startDate:START,endDate:END,wakeTime:'08:00',sleepTime:'00:00',weightTarget:75,currency:'DH'}};
export const deepCopySeed=():AppState=>JSON.parse(JSON.stringify(seedState));
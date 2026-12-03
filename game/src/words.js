// The wordbook: every word the game accepts, 3 to 8 letters, common English
// only. The 8-letter words double as rack seeds: a rack is the letters of one
// of them, so a fresh rack always holds at least one valid word.
export const WORDBOOK = new Set([
  // 3 letters
  'ace','ache','act','add','age','ago','aim','air','ale','all','and','ant','ape','apt','arc','are','arm','art','ash','ask','ate','awe','axe',
  'bad','bag','bar','bat','bay','bed','bee','beg','bet','bib','big','bin','bit','bog','bow','box','boy','bra','bud','bug','bun','bus','but','buy',
  'cab','can','cap','car','cat','cod','cog','con','coo','cop','cow','coy','cry','cub','cue','cup','cut',
  'dab','dad','dam','day','den','dew','did','die','dig','dim','dip','doc','doe','dog','dot','dry','dub','due','dug',
  'ear','eat','eel','egg','ego','elf','elm','end','era','eve','ewe','eye',
  'fan','far','fat','fee','few','fig','fin','fir','fit','fix','flu','fly','fog','for','fox','fun','fur',
  'gap','gas','gem','get','gig','gin','got','gum','gun','gut','guy',
  'ham','has','hat','hay','hen','her','hey','hid','him','hip','his','hit','hog','hop','hot','how','hub','hue','hug','hut',
  'ice','ill','ink','inn','ion',
  'jam','jar','jaw','jay','jet','job','jog','joy','jug',
  'key','kid','kin','kit','knee','knew','knit','knot','know',
  'lab','lad','lag','lap','law','lay','leg','let','lid','lie','lip','lit','log','lot','low',
  'mad','man','map','mat','may','men','met','mix','mud','mug',
  'nap','net','new','nod','nor','not','now','nut',
  'oak','oar','oat','odd','off','oil','old','one','opt','orb','ore','our','out','owl','own',
  'pad','pan','par','pat','pay','pea','pen','per','pet','pie','pig','pin','pit','ply','pod','pop','pot','pry','pub','pun','put',
  'rag','ram','ran','rap','rat','raw','ray','red','rib','rid','rig','rim','rip','rob','rod','roe','rot','row','rub','rug','rum','run',
  'sad','sag','sal','sap','sat','saw','say','sea','see','set','sew','she','shy','sin','sip','sir','sit','six','ski','sky','sob','sod','son','sop','sow','soy','spa','spy','sub','sum','sun',
  'tab','tag','tan','tap','tar','tax','tea','ten','the','tie','tin','tip','toe','ton','top','toy','try','tub','tug','two',
  'use',
  'van','vat','vet','via','vow',
  'war','was','wax','way','web','wed','wet','who','why','wig','win','wit','woe','won','woo',
  'yak','yam','yap','yaw','yea','yes','yet','you',
  'zap','zip','zoo',
  // 4 letters
  'able','aces','acid','aged','also','area','army','away',
  'baby','back','bake','ball','band','bank','bare','bark','barn','base','bath','beam','bean','bear','beat','beef','been','beer','bell','belt','bend','bent','best','bike','bill','bind','bird','bite','blow','blue','boat','body','boil','bold','bolt','bomb','bond','bone','book','boom','boot','bore','born','boss','both','bout','bowl','bulk','bull','bump','burn','bush','busy','butt','buzz',
  'cage','cake','call','calm','came','camp','cane','cape','card','care','carp','cart','case','cash','cast','cave','cell','chap','char','chat','chef','chew','chin','chip','chop','city','clad','clam','clan','clap','claw','clay','clip','club','clue','coal','coat','code','coil','coin','cold','colt','comb','come','cone','cook','cool','cope','copy','cord','core','cork','corn','cost','cozy','crab','crew','crib','crop','crow','cube','cuff','cure','curl','cute',
  'dare','dark','dart','dash','data','date','dawn','daze','dead','deaf','deal','dear','debt','deck','deed','deep','deer','dent','desk','dial','dice','died','diet','dire','dirt','dish','dive','dock','does','doll','dome','done','door','dose','dove','down','doze','drag','draw','drew','drip','drop','drum','duck','dude','duke','dull','dumb','dump','dust','duty',
  'each','eager','eagle','earl','earn','ears','east','easy','eats','echo','edge','edit','else','emit','emit','end','envy','epic','era','even','ever','evil','exam',
  'face','fact','fade','fail','fair','fall','fame','fare','farm','fast','fate','fear','feat','feed','feel','feet','fell','felt','fence','fern','fetch','fever','file','fill','film','find','fine','fire','firm','fish','fist','fist','fit','five','fizz','flag','flap','flat','flea','flee','flew','flex','flip','flow','flue','fluff','fly','foam','foil','fold','folk','fond','font','food','fool','foot','ford','fore','fork','form','fort','foul','four','fowl','free','frog','from','fuel','full','fun','fund',
  'gain','gale','game','gang','gap','garb','gas','gasp','gate','gave','gaze','gear','gem','gene','gent','germ','gift','gig','gild','gill','girl','give','glad','glam','glee','glen','glow','glue','goal','goat','gold','golf','gone','gong','good','gore','gown','grab','grad','gram','gray','grid','grim','grin','grip','grit','grow','grub','grunt','gulf','gull','gulp','gum','gun','gust','gut','guy',
  'hail','hair','hale','half','hall','halo','halt','ham','hand','hang','hard','harm','harp','has','hat','hate','haul','have','hawk','hay','haze','head','heal','heap','hear','heat','heed','heel','held','hell','helm','help','hen','her','herb','herd','here','hero','hers','hide','high','hill','hint','hip','hire','his','hit','hive','hoax','hobby','hock','hold','hole','holt','holy','home','honest','hone','honk','hood','hoof','hook','hoop','hope','horn','hose','host','hot','hour','how','huge','hull','hunt','hurl','hurt','hush','hut',
  'ice','icon','idea','idle','inch','into','iron','isle',
  'jack','jail','jam','jar','jaw','jay','jazz','jeans','jeep','jelly','jet','jewel','jig','job','jog','join','joint','joke','jolly','joy','judge','juice','july','jump','june','junk','jury','just',
  'keen','keep','kept','kettle','key','kick','kid','kill','kind','king','kiss','kite','knee','knew','knife','knit','knot','know',
  'lab','lace','lack','lad','lady','laid','lake','lamb','lamp','land','lane','lap','large','lash','lass','last','late','laugh','law','lawn','lay','lazy','lead','leaf','leak','lean','leap','learn','lease','least','leather','leave','led','left','leg','lend','lens','lent','less','let','level','liar','lid','lie','life','lift','like','limb','lime','line','link','lion','lip','list','lit','live','load','loaf','loan','lock','loft','log','lone','long','look','loom','loop','loose','lord','lose','loss','lost','lot','loud','love','low','luck','lump','lunch','lung',
  'mad','made','mage','magic','mail','main','make','male','mall','man','many','map','march','mare','mark','marry','mars','mart','mask','mass','mast','mat','mate','math','mats','may','maybe','mayor','meal','mean','meat','meet','melt','memo','men','mend','menu','mere','mess','met','metal','meter','mice','mild','mile','milk','mill','mind','mine','mint','miss','mist','mite','mix','moan','mock','mode','model','modem','mole','mom','monday','money','month','mood','moon','moor','mop','more','morn','moss','most','moth','motion','motor','motto','mount','mouse','mouth','move','movie','much','mud','mug','mule','mull','mutt','mutual',
  'nail','name','nap','narrow','nasty','nation','native','nature','navy','near','neat','neck','need','needle','neglect','neither','nephew','nerve','nest','net','never','new','news','next','nice','nick','niece','night','nine','no','noble','nod','noise','none','noon','nor','norm','north','nose','note','notice','notion','noun','novel','now','nude','numb','nurse','nut',
  'oak','oar','oat','obey','object','oblige','observe','obtain','obvious','ocean','odd','odds','off','offer','office','officer','often','oil','old','olive','on','once','one','only','onto','open','opera','opinion','oppose','opt','option','or','oral','orange','orbit','order','ordinary','organ','origin','other','ought','ounce','our','out','outer','oven','over','owe','owl','own','owner',
  'pace','pack','pact','pad','page','paid','pain','paint','pair','pal','pale','palm','pan','panel','panic','paper','park','part','party','pass','past','pat','path','patio','pause','pave','pay','peace','peach','peak','pear','peck','pedal','peek','peel','peer','peg','pen','pencil','penny','people','pepper','per','perfect','perform','perhaps','period','permanent','permit','person','pet','phase','phone','photo','phrase','piano','pick','picnic','picture','piece','pig','pile','pilot','pin','pine','pink','pint','pioneer','pipe','pitch','pity','pizza','place','plain','plan','plane','planet','plant','plastic','plate','play','player','pleasant','please','plenty','plot','plug','plum','plus','pocket','poem','poet','point','pole','police','polish','polite','pond','pool','poor','pop','popular','pork','port','pose','post','pot','potato','pound','pour','powder','power','praise','pray','precious','prefer','prepare','present','press','pretty','prevent','price','pride','priest','prime','prince','print','prior','prison','private','prize','probably','problem','process','produce','product','professor','profile','profit','program','project','promise','prompt','proof','proper','proud','prove','provide','public','publish','pull','pulse','pump','punch','pupil','pure','purple','purpose','push','put',
  'quality','quarter','queen','question','quick','quiet','quite',
  'rabbit','race','rack','radio','rail','rain','raise','rally','ran','range','rank','rapid','rare','rate','rather','raw','reach','react','read','ready','real','really','realm','reason','rebel','recall','receive','recent','recipe','record','red','reduce','refer','reflect','reform','refuse','regard','region','register','regret','regular','relate','relax','release','relief','rely','remain','remember','remind','remote','remove','rent','repair','repeat','replace','reply','report','represent','request','require','rescue','research','reserve','resist','resolve','resort','respect','respond','rest','result','return','reveal','review','reward','rice','rich','ride','ridge','right','rigid','ring','ripe','rise','risk','river','road','roar','roast','rock','rocket','role','roll','roof','room','root','rope','rose','rough','round','route','row','royal','rub','rude','rug','rule','rumor','run','rural','rush',
  'sad','safe','said','sail','salad','sale','salt','same','sand','save','say','scale','scare','scene','school','science','score','sea','search','season','seat','second','secret','section','see','seed','seem','seen','select','sell','send','sense','sent','sentence','separate','series','serious','serve','service','set','settle','seven','several','shade','shadow','shake','shall','shame','shape','share','sharp','she','sheep','sheet','shelf','shell','shield','shift','shine','ship','shirt','shock','shoe','shoot','shop','shore','short','should','shoulder','shout','show','shower','shut','sick','side','sight','sign','signal','silence','silk','silly','silver','similar','simple','since','sing','single','sink','sir','sister','sit','site','six','size','ski','skill','skin','skirt','sky','sleep','slice','slide','slight','slip','slow','small','smart','smell','smile','smoke','smooth','snake','snow','soap','soccer','social','society','sock','soft','soil','soldier','solid','solve','some','son','song','soon','sorry','sort','soul','sound','soup','source','south','space','spare','speak','special','speech','speed','spell','spend','spice','spider','spirit','spite','split','spoke','spoon','sport','spot','spread','spring','square','stable','stage','stair','stand','star','start','station','stay','steady','steal','steam','steel','steep','steer','step','stick','still','sting','stock','stomach','stone','stood','stop','store','storm','story','stove','straight','strange','stream','street','strength','stress','stretch','strict','strike','string','strip','strong','struggle','student','study','stuff','stupid','style','subject','submit','succeed','such','sudden','suffer','sugar','suggest','suit','summer','sun','sunday','sunshine','super','supper','supply','support','suppose','sure','surface','surprise','surround','survey','survive','sweet','swim','swing','switch','symbol','system',
  'table','tail','take','tale','talk','tall','tank','tape','target','task','taste','tax','tea','teach','teacher','team','tear','tell','temple','ten','tend','tennis','tent','term','terrible','test','text','than','thank','that','the','their','them','then','there','these','they','thick','thin','thing','think','third','this','though','thought','thousand','three','throat','through','throw','thumb','thursday','thus','ticket','tide','tie','tiger','tight','till','time','tin','tiny','tip','tired','title','toast','today','toe','together','toilet','told','tomato','tomorrow','ton','tone','tongue','tonight','too','took','tool','tooth','top','topic','total','touch','tough','tour','toward','towel','tower','town','toy','trace','track','trade','traffic','train','travel','treat','tree','triangle','trick','trip','trouble','truck','true','trust','truth','try','tube','tuesday','tune','turn','twelve','twenty','twice','twin','two','type',
  'ugly','uncle','under','uniform','unit','united','unless','until','up','upon','upper','upset','urban','urge','us','use','used','useful','usual','usually',
  'vacation','valley','valuable','value','van','various','vehicle','very','victory','video','view','village','visit','voice','volcano','vote',
  'wait','wake','walk','wall','want','war','warm','warn','wash','waste','watch','water','wave','way','we','weak','wealth','wear','weather','web','wedding','week','weekend','weigh','welcome','well','west','wet','what','wheel','when','where','which','while','whisper','white','who','whole','whose','why','wide','wife','wild','will','win','wind','window','wine','wing','winner','winter','wipe','wire','wise','wish','with','within','without','wolf','woman','women','wonder','wood','wooden','word','work','worker','world','worry','worth','would','wound','wrap','write','writer','wrong',
  'yard','year','yellow','yes','yet','you','young','your','youth',
  'zero','zone','zoo',
]);

/** Rack seeds: 8-letter words from the book. A rack is one seed's letters. */
export const SEEDS = [
  'absolute','activity','actually','addition','airplane','alphabet','although','ancestor',
  'backpack','baseball','bathroom','birthday','building','business',
  'calendar','campaign','campfire','champion','children','clothing','computer','continue','creative','cucumber','customer',
  'daughter','december','decorate','designer','director','discover','distance','division','document','downtown','dreaming','dressing',
  'elephant','elevator','employee','enormous','envelope','everyday','everyone','evidence','exchange','exercise','explorer',
  'favorite','festival','football','friendly',
  'grateful','greatest','greeting',
  'handmade','hardware','headache','homework',
  'identify','increase','indicate','industry','interest','internet',
  'japanese','kangaroo','keyboard','kindness',
  'language','magazine','mechanic','medicine','mountain',
  'negative','neighbor','november',
  'occasion','opposite','ordinary','original',
  'painting','playtime','pleasant','politics','position','possible','practice','precious','probably',
  'question',
  'remember','research',
  'sentence','separate','shoulder','starling','straight','strength','struggle','sunshine','surprise','surround',
  'terrible','thousand','thursday','together','tomorrow','triangle',
  'vacation','valuable',
];

/** True when `word` is in the book and at least the minimum length. */
export function isWord(word) {
  return word.length >= 3 && WORDBOOK.has(word);
}

/** Letter counts of a string, as a map letter -> count. */
export function letterCounts(letters) {
  const counts = new Map();
  for (const ch of letters) counts.set(ch, (counts.get(ch) ?? 0) + 1);
  return counts;
}

/** True when `word` can be spelled from the given rack letters. */
export function canSpell(word, rackLetters) {
  const have = letterCounts(rackLetters);
  for (const ch of word) {
    const left = have.get(ch) ?? 0;
    if (left === 0) return false;
    have.set(ch, left - 1);
  }
  return true;
}

/** Every book word (3+ letters) spellable from these rack letters, longest first. */
export function wordsFrom(rackLetters) {
  const found = [];
  for (const word of WORDBOOK) {
    if (word.length >= 3 && canSpell(word, rackLetters)) found.push(word);
  }
  found.sort((a, b) => b.length - a.length || a.localeCompare(b));
  return found;
}

/** A random seed word using `random()` in [0, 1). */
export function randomSeed(random) {
  return SEEDS[Math.floor(random() * SEEDS.length)];
}

// Every seed is a book word, so a fresh rack always holds a valid word.
for (const seed of SEEDS) WORDBOOK.add(seed);

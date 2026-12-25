// Communication tasks. part = the part of the course (1 to 9) whose goal the task practises.
// Listening: lines are Swedish | English. Questions: question | right | wrong | wrong
window.LISTEN=[
{name:"A message from Sara",part:1,lines:`Hej Alex, det är Sara.|Hi Alex, this is Sara.
Mötet börjar klockan tio idag.|The meeting starts at ten o'clock today.
Vi ses på mitt kontor.|See you at my office.
Ta med din dator.|Bring your computer.
Tack, hej då!|Thanks, goodbye!`,ask:`When does the meeting start?|At ten|At nine|At two
Where is it?|At Sara's office|At the café|At the station
What should you bring?|A computer|A ticket|Coffee`},
{name:"In the shop",part:2,lines:`Hej och välkommen till affären!|Hello and welcome to the shop!
Idag kostar brödet tio kronor.|Today the bread costs ten kronor.
Mjölken är till vänster.|The milk is on the left.
Vi stänger klockan sju idag.|We are closing at seven o'clock today.
På söndag är affären stängd.|On Sunday the shop is closed.`,ask:`What does the bread cost today?|Ten kronor|Twenty kronor|A hundred kronor
When does the shop close today?|At seven|At six|At eight
Which day is it closed?|Sunday|Saturday|Monday`},
{name:"On the train",part:3,lines:`Nästa station är Norrköping.|The next station is Norrköping.
Vi är tio minuter sena.|We are ten minutes late.
Bussen till flygplatsen går klockan fyra.|The bus to the airport leaves at four o'clock.
Den går från torget.|It leaves from the square.
Ta med din väska!|Take your bag with you!`,ask:`How late is the train?|Ten minutes|Four minutes|One hour
Where does the bus go?|To the airport|To the hotel|To the harbour
Where does the bus leave from?|The square|The station|The hotel`},
{name:"A call about a job",part:4,lines:`Hej, jag heter Karin och ringer från biblioteket.|Hello, my name is Karin and I am calling from the library.
Tack för din ansökan.|Thank you for your application.
Vi vill gärna träffa dig på torsdag.|We would like to meet you on Thursday.
Intervjun börjar klockan ett och tar en timme.|The interview starts at one o'clock and takes one hour.
Ring mig om tiden inte passar.|Call me if the time does not suit you.`,ask:`Who is calling?|A library|A school|A bank
When is the interview?|On Thursday|On Tuesday|On Friday
How long does it take?|One hour|Two hours|Half an hour`},
{name:"Good news from a friend",part:5,lines:`Hej! Jag har bra nyheter.|Hi! I have good news.
Min syster har fått en dotter.|My sister has had a daughter.
Alla mår bra och vi är så glada.|Everyone is well and we are so happy.
Vi ska besöka dem i helgen.|We are going to visit them this weekend.
Vill du komma med?|Do you want to come along?`,ask:`Who has had a daughter?|The friend's sister|The friend|The friend's mum
When is the visit?|This weekend|Today|Next month
What does the friend ask?|If you want to come|If you can call|If you have a car`},
{name:"Dinner tonight",part:6,lines:`Hej, jag har bokat ett bord på restaurangen.|Hi, I have booked a table at the restaurant.
Vi är fyra personer.|We are four people.
Bordet är klart klockan halv sju.|The table is ready at half past six.
Restaurangen ligger bredvid museet.|The restaurant is next to the museum.
Det är Eriks födelsedag, men säg inget!|It is Erik's birthday, but do not say anything!`,ask:`How many people are coming?|Four|Two|Six
When is the table ready?|At half past six|At half past seven|At seven
What must you not mention?|Erik's birthday|The restaurant|The price`},
{name:"Before the test",part:7,lines:`Hej alla! Provet är på onsdag, inte på tisdag.|Hello everyone! The test is on Wednesday, not on Tuesday.
Det börjar klockan nio i rum fem.|It starts at nine o'clock in room five.
Ni får använda en ordbok.|You may use a dictionary.
Men ni får inte använda telefonen.|But you must not use your phone.
Kom i tid och glöm inte en penna.|Come on time and do not forget a pen.`,ask:`When is the test?|On Wednesday|On Tuesday|On Thursday
What may you use?|A dictionary|A phone|A computer
What should you bring?|A pen|Water|A book`},
{name:"The weather report",part:8,lines:`Idag blir det kallt med snö i norr.|Today it will be cold with snow in the north.
I söder blir det regn och vind.|In the south there will be rain and wind.
Imorgon kommer solen tillbaka.|Tomorrow the sun is coming back.
Det blir fem grader och lite varmare.|It will be five degrees and a little warmer.
Kör inte för snabbt på vägarna!|Do not drive too fast on the roads!`,ask:`Where will it snow?|In the north|In the south|Everywhere
What happens tomorrow?|The sun comes back|It rains|It gets colder
What advice do you hear?|Do not drive too fast|Stay at home|Take the bus`},
{name:"Radio news",part:9,lines:`Här är nyheterna.|Here is the news.
Regeringen har ett nytt förslag om trafiken.|The government has a new proposal about traffic.
De vill bygga fler järnvägar.|They want to build more railways.
I Skellefteå bygger kommunen hundra nya lägenheter.|In Skellefteå the municipality is building a hundred new apartments.
En skola är stängd idag efter ett problem med vattnet.|A school is closed today after a problem with the water.`,ask:`What is the proposal about?|Traffic|Schools|Taxes
What is being built in Skellefteå?|Apartments|A school|A road
Why is the school closed?|A problem with the water|A holiday|Too much snow`},
{name:"Lost in town",part:10,lines:`Hej, det är Maja. Jag är lite sen.|Hi, this is Maja. I am a little late.
Jag tog fel buss.|I took the wrong bus.
Nu står jag vid ett torg, men jag vet inte var.|Now I am standing at a square, but I do not know where.
Jag ser en gammal kyrka och en bank.|I see an old church and a bank.
Kan du hämta mig?|Can you pick me up?`,ask:`Why is Maja late?|She took the wrong bus|She overslept|She missed the train
What can she see?|A church and a bank|A school and a park|A station and a hotel
What does she ask for?|To be picked up|To meet tomorrow|To be called later`},
{name:"The landlord calls back",part:11,lines:`Hej, det är din hyresvärd.|Hello, this is your landlord.
Jag har hört att ditt element är sönder.|I have heard that your radiator is broken.
En man kommer och lagar det imorgon.|A man is coming to repair it tomorrow.
Han kommer mellan nio och elva.|He is coming between nine and eleven.
Ring mig om du inte är hemma.|Call me if you are not at home.`,ask:`What is broken?|The radiator|The shower|The washing machine
When does the man come?|Tomorrow|Today|On Monday
When should you call?|If you are not at home|If it is cold|If you have paid`},
{name:"At the pharmacy",part:12,lines:`Ta en tablett på morgonen och en på kvällen.|Take one tablet in the morning and one in the evening.
Ta medicinen tillsammans med mat.|Take the medicine together with food.
Kör inte bil om du blir trött.|Do not drive if you get tired.
Du ska ta medicinen i en vecka.|You should take the medicine for a week.
Ring läkaren om du inte mår bättre.|Call the doctor if you do not feel better.`,ask:`When do you take the tablets?|In the morning and in the evening|Only in the morning|Three times a day
What should you take them with?|Food|Coffee|Juice
For how long?|One week|One month|Three days`},
{name:"Before the meeting",part:13,lines:`Hej, jag ringer om mötet på fredag.|Hi, I am calling about the meeting on Friday.
Vi måste byta rum.|We must change rooms.
Vi ses i rum tolv på andra våningen.|See you in room twelve on the second floor.
Det kommer åtta deltagare.|Eight participants are coming.
Kan du ta med kaffe till alla?|Can you bring coffee for everyone?`,ask:`What has changed?|The room|The day|The time
How many people are coming?|Eight|Twelve|Two
What should you bring?|Coffee|A computer|The report`},
{name:"A tour of the castle",part:14,lines:`Hej och välkomna till slottet!|Hello and welcome to the castle!
Det är nästan fyra hundra år gammalt.|It is almost four hundred years old.
Vi börjar i trädgården och går sedan in.|We start in the garden and then go inside.
Ni får inte ta bilder i de små rummen.|You must not take pictures in the small rooms.
Efter turen kan vi fika vid sjön.|After the tour we can have coffee by the lake.`,ask:`How old is the castle?|Almost 400 years|Almost 200 years|Almost 100 years
Where does the tour start?|In the garden|In the small rooms|By the lake
What is not allowed?|Pictures in the small rooms|Walking in the garden|Drinking coffee`},
{name:"An interview with a politician",part:15,lines:`Vad vill ni göra i staden?|What do you want to do in the town?
Vi vill bygga ett nytt bibliotek.|We want to build a new library.
Vad kommer det att kosta?|What will it cost?
Vi vet inte, men det blir dyrt.|We do not know, but it will be expensive.
Många har väntat länge på det här.|Many people have waited a long time for this.`,ask:`What do they want to build?|A library|A school|A hospital
What will it cost?|They do not know|Very little|Ten thousand kronor
What do many people think?|They have waited for it|They are against it|They want to move`}
];
// Quick replies: what you hear | English | a fitting reply | two replies that do not fit
window.REPLIES=[
{name:"Meeting someone",part:1,items:`Vad heter du?|What is your name?|Jag heter Alex.|Jag bor i Gävle.|Jag mår bra.
Hur mår du?|How are you?|Jag mår bra, tack.|Jag heter Alex.|Jag kommer från Norge.
Var bor du?|Where do you live?|Jag bor i Gävle.|Jag arbetar idag.|Klockan tio.
Var arbetar du?|Where do you work?|Jag arbetar på ett kontor.|Jag börjar imorgon.|Jag vill ha kaffe.
När börjar mötet?|When does the meeting start?|Klockan tio.|På kontoret.|Med min chef.
Vill du ha kaffe?|Do you want coffee?|Ja tack.|Klockan tre.|Det är min chef.
Talar du svenska?|Do you speak Swedish?|Ja, lite.|Ja, på måndag.|Nej, i Växjö.
Vi ses imorgon!|See you tomorrow!|Ja, hej då!|Jag kommer från Norge.|Det kostar tio kronor.`},
{name:"Everyday errands",part:2,items:`Kan jag hjälpa dig?|Can I help you?|Ja, var är mjölken?|Ja, jag är gift.|Nej, på fredag.
Vill du ha en påse?|Do you want a bag?|Nej tack.|Till höger.|Klockan sex.
Vad kostar jackan?|What does the jacket cost?|Den kostar hundra kronor.|Den är svart.|Den är för stor.
Hur är vädret?|What is the weather like?|Det regnar.|Det är måndag.|Det är stängt.
Var har du ont?|Where does it hurt?|I magen.|I affären.|På bussen.
Kan du ringa mig?|Can you call me?|Ja, klockan tre.|Ja, den är gammal.|Nej, den är stängd.
När öppnar affären?|When does the shop open?|Klockan tio.|Rakt fram.|Två äpplen.
Var ligger banken?|Where is the bank?|Rakt fram och till vänster.|Klockan sju.|Med kort.`},
{name:"At home and on the way",part:3,items:`Finns det en hiss?|Is there a lift?|Ja, den är till höger.|Ja, den är gammal och trött.|Nej, imorgon.
Vad är hyran?|What is the rent?|Sju tusen kronor.|Två rum och kök.|Den första maj.
När kan jag flytta in?|When can I move in?|Den första juni.|I köket.|Med bussen.
Går den här bussen till stationen?|Does this bus go to the station?|Nej, du måste byta.|Nej, den är röd.|Ja, jag är klar.
Är den här platsen ledig?|Is this seat free?|Ja, varsågod.|Ja, klockan fem.|Nej, den är billig.
Var ska jag gå av?|Where should I get off?|Vid nästa hållplats.|Om en timme.|Med min bror.
Hur lång tid tar det?|How long does it take?|Tio minuter.|Tio kronor.|Tio personer.
Är hissen trasig?|Is the lift broken?|Ja, den fungerar inte.|Ja, den är bred.|Nej, jag bor här.`},
{name:"At work",part:4,items:`Har du tid nu?|Do you have time now?|Ja, kom in!|Ja, det var igår.|Nej, på kontoret.
Kan du skicka rapporten?|Can you send the report?|Ja, jag skickar den idag.|Ja, jag är sjuk.|Nej, mötet är slut.
Varför söker du jobbet?|Why are you applying for the job?|Jag tycker om att hjälpa kunder.|Jag kommer med bussen.|Jag slutar klockan fem.
När kan du börja?|When can you start?|I augusti.|På kontoret.|Med chefen.
Vad tycker du om förslaget?|What do you think of the suggestion?|Jag tycker att det är bra.|Det börjar klockan två.|Han heter Erik.
Kan vi ändra tiden?|Can we change the time?|Ja, passar torsdag?|Ja, den är svart.|Nej, jag heter Anna.
Datorn fungerar inte.|The computer is not working.|Jag kan hjälpa dig.|God jul!|Vi ses igår.
Tack för hjälpen!|Thanks for the help!|Ingen fara!|Det regnar.|Klockan tio.`},
{name:"Talking with friends",part:5,items:`Hur var din helg?|How was your weekend?|Den var bra, tack.|Den är på lördag.|Den är på bordet.
Jag är lite ledsen idag.|I am a little sad today.|Vad har hänt?|Grattis!|Det är till höger.
Jag har fått ett nytt jobb!|I have got a new job!|Grattis!|Är du sjuk?|Nej tack.
Vill du träffas på lördag?|Do you want to meet on Saturday?|Ja, gärna!|Ja, igår.|Nej, den är gul.
Vad gör du när du är ledig?|What do you do when you are off work?|Jag läser gärna.|Jag är tjugo år.|Jag har en bror.
Förlåt, jag är sen.|Sorry, I am late.|Ingen fara!|Det är min syster.|Det är på måndag.
Hur ofta tränar du?|How often do you exercise?|Varje dag.|Två kilometer.|Med min vän.
Vem är hon?|Who is she?|Det är min syster.|Det är i Karlskrona.|Det var igår.`},
{name:"Eating out and making plans",part:6,items:`Har ni ett bord för två?|Do you have a table for two?|Ja, här är det bra.|Ja, två äpplen.|Nej, jag är trött.
Vad vill du dricka?|What do you want to drink?|Ett glas vatten, tack.|En soppa, tack.|Fisk, tack.
Smakar det bra?|Does it taste good?|Ja, mycket bra!|Ja, mycket långt!|Nej, på söndag.
Ska vi se en film på fredag?|Shall we watch a film on Friday?|Ja, vilken tid?|Ja, det var igår.|Nej, den är dyr.
Kan du komma på min fest?|Can you come to my party?|Nej, jag måste arbeta då.|Nej, den är röd.|Ja, den var bra.
Jag fyller år idag!|It is my birthday today!|Grattis!|Ingen fara!|God natt!
Vad ska jag ta med?|What should I bring?|Du kan ta med något att dricka.|Du kan ta bussen.|Du kan gå hem.
Har du åkt skidor förut?|Have you skied before?|Ja, många gånger.|Ja, imorgon.|Nej, jag har en bil.`},
{name:"Giving your opinion",part:7,items:`Vad tycker du om kursen?|What do you think of the course?|Jag tycker att den är intressant.|Den börjar i mars.|Den kostar tusen kronor.
Håller du med?|Do you agree?|Nej, jag tycker inte det.|Nej, inte imorgon.|Ja, i skolan.
Vilken är bäst?|Which is best?|Den röda, tycker jag.|Klockan sju, tack.|Ja, det är det.
Förstår du uppgiften?|Do you understand the task?|Nej, kan du förklara?|Nej, den är ledig.|Ja, vid dörren.
Varför är det viktigt?|Why is it important?|Eftersom det är bra för alla.|Eftersom det är måndag.|På biblioteket.
Var provet svårt?|Was the test difficult?|Nej, ganska lätt.|Nej, ganska långt bort.|Ja, klockan nio.
Vad betyder ordet?|What does the word mean?|Jag vet inte.|Klockan två.|På lördag.
Vilken bok är bättre?|Which book is better?|Den här är bättre.|Den är på tisdag.|Han är bättre idag.`},
{name:"Health and weather",part:8,items:`Hur länge har du haft feber?|How long have you had a fever?|Sedan igår.|På sjukhuset.|Om en vecka.
Tar du någon medicin?|Do you take any medicine?|Ja, en gång om dagen.|Ja, det är långt.|Nej, i armen.
Vad ska jag göra?|What should I do?|Du bör vila.|Du var sjuk.|Du är läkare.
Hur känner du dig idag?|How do you feel today?|Lite bättre, tack.|Lite dyrare, tack.|Det är tisdag.
Är det kallt ute?|Is it cold outside?|Ja, ta en varm jacka.|Ja, ta ett glas vatten.|Nej, i skåpet.
Vad såg du i skogen?|What did you see in the forest?|En stor fågel.|En stor fråga.|Med min hund.
Tycker du om vintern?|Do you like winter?|Nej, det är för mörkt.|Nej, den är på bordet.|Ja, klockan åtta.
Blir det regn imorgon?|Will there be rain tomorrow?|Ja, på kvällen.|Ja, det regnade igår.|Nej, jag är frisk.`},
{name:"Talking about society",part:9,items:`Har du hört nyheten?|Have you heard the news?|Nej, vad har hänt?|Nej, den är ny.|Ja, klockan åtta.
Vad handlar artikeln om?|What is the article about?|Den handlar om en ny skola.|Den är tre sidor.|Den är från igår.
Ska du rösta på söndag?|Are you going to vote on Sunday?|Ja, det är viktigt.|Ja, det var bra.|Nej, det är en söndag.
Vad tycker du om det nya förbudet?|What do you think of the new ban?|Jag tycker att det är fel.|Jag är hemma.|Det är på torget.
Varför flyttar många till staden?|Why do many people move to the city?|Det finns fler jobb där.|Det finns en hund där.|De flyttade i maj.
Känner du dig trygg här?|Do you feel safe here?|Ja, alltid.|Ja, på tisdag.|Nej, jag är polis.
Vad kan vi göra för miljön?|What can we do for the environment?|Vi kan cykla mer.|Vi kan sova mer.|Vi är många.
Vem har ansvar för projektet?|Who has responsibility for the project?|Det har kommunen.|Det är i maj.|Det är dyrt.`},
{name:"Talking about the past",part:10,items:`Vad gjorde du i helgen?|What did you do at the weekend?|Jag besökte min syster.|Jag är tjugo år.|Den var röd.
Hur var filmen?|How was the film?|Den var underbar.|Den är på bordet.|Den heter Olof.
Varför är du sen?|Why are you late?|Jag missade bussen.|Det är tisdag.|Den är billig.
Har du varit i Visby?|Have you been to Visby?|Ja, två gånger.|Ja, två biljetter.|Nej, på måndag.
Var växte du upp?|Where did you grow up?|I en liten stad.|Om tio minuter.|Med min cykel.
Vad hände sedan?|What happened then?|Vi ringde polisen.|Vi är fyra personer.|Vi heter Sara och Erik.
Minns du hennes namn?|Do you remember her name?|Nej, jag har glömt det.|Nej, hon är läkare.|Ja, på fredag.
Vem vann matchen?|Who won the match?|Vi vann!|Den var lång.|På lördag.`},
{name:"Solving problems",part:11,items:`Vad är det för fel på skorna?|What is wrong with the shoes?|De är för små.|De är i kassan.|De kostar hundra kronor.
Har du kvittot?|Do you have the receipt?|Ja, här är det.|Ja, den är stor.|Nej, till höger.
Får jag prova jackan?|May I try on the jacket?|Ja, självklart.|Ja, igår.|Nej, den är hungrig.
Varför är det så kallt här?|Why is it so cold here?|Elementet är sönder.|Soffan är ny.|Duschen är varm.
Förlåt att jag stör.|Sorry to disturb you.|Ingen fara!|En ny maskin.|På lördag.
När kan ni laga hissen?|When can you repair the lift?|Imorgon.|I köket.|Tre kronor.
Är allt bra med rummet?|Is everything fine with the room?|Nej, duschen är kall.|Nej, klockan åtta.|Ja, två nätter.
Kan jag betala imorgon?|Can I pay tomorrow?|Nej, tyvärr inte.|Nej, den är blå.|Ja, med buss.`},
{name:"At a public office",part:12,items:`Vad är ditt personnummer?|What is your personal identity number?|Det står på kortet.|Det är min syster.|Det är för dyrt.
Har du någon allergi?|Do you have any allergy?|Ja, mot ägg.|Ja, på tisdag.|Nej, till vänster.
Hur länge har du hostat?|How long have you been coughing?|I två veckor.|Om två veckor.|Två kilometer.
Kan du fylla i blanketten?|Can you fill in the form?|Ja, har du en penna?|Ja, den är god.|Nej, den är tre år.
När ska jag ta medicinen?|When should I take the medicine?|På morgonen.|På bordet.|På apoteket.
Är passet giltigt?|Is the passport valid?|Ja, i två år till.|Ja, två personer.|Nej, på torsdag.
Behöver du ett intyg?|Do you need a certificate?|Ja, till min chef.|Ja, till höger.|Nej, det regnar.
Vad ska jag skriva här?|What should I write here?|Ditt efternamn.|Din soppa.|Din hund.`},
{name:"Planning at work",part:13,items:`Hinner du hjälpa mig idag?|Do you have time to help me today?|Ja, efter lunch.|Ja, igår.|Nej, det är blått.
Vem ansvarar för schemat?|Who is responsible for the schedule?|Det gör Karin.|Det är på väggen.|Det är långt.
Varför måste vi ställa in mötet?|Why must we cancel the meeting?|Chefen är sjuk.|Klockan nio.|I rum fem.
Vad har du för yrke?|What is your profession?|Jag är lärare.|Jag är trött.|Jag är här.
Arbetar du heltid?|Do you work full time?|Nej, deltid.|Nej, på kontoret.|Ja, två kollegor.
Ska vi ta en paus?|Shall we take a break?|Ja, gärna.|Ja, den är ny.|Nej, klockan är min.
När måste jag svara?|When must I answer?|Senast på fredag.|Direkt på bordet.|På tredje våningen.
Vad är syftet med mötet?|What is the purpose of the meeting?|Vi ska planera projektet.|Vi är åtta deltagare.|Vi ses klockan ett.`},
{name:"Places and traditions",part:14,items:`Var ligger staden?|Where is the town?|I norra Sverige.|Förra veckan.|Om en timme.
Hur firar ni påsk?|How do you celebrate Easter?|Vi äter ägg och träffar familjen.|Vi stänger klockan fem.|Vi kommer från Finland.
Ska vi fika?|Shall we have a coffee break?|Ja, gärna!|Ja, den är smal.|Nej, till vänster.
Bor du i staden?|Do you live in the city?|Nej, på landsbygden.|Nej, på söndag.|Ja, med smör.
Vad är skillnaden?|What is the difference?|Den här är billigare.|Klockan är tre.|Jag är hemma.
Är kakan god?|Is the biscuit good?|Ja, men lite söt.|Ja, men lite sen.|Nej, den är trött.
Kan man bada här?|Can you swim here?|Ja, men vattnet är kallt.|Ja, men den är dyr.|Nej, jag är läkare.
Vad såg ni på turen?|What did you see on the trip?|Ett gammalt slott.|Ett gammalt möte.|Om en vecka.`},
{name:"Arguing your view",part:15,items:`Vad tycker du om förslaget?|What do you think of the proposal?|Jag är emot det.|Jag är på mötet.|Jag är i Mora.
Varför tycker du det?|Why do you think so?|Eftersom det är för dyrt.|Eftersom jag heter Erik.|Klockan sju.
Var har du läst det?|Where have you read that?|I tidningen.|I somras.|I tjugo minuter.
Är det sant?|Is it true?|Nej, det är bara ett rykte.|Nej, det är bara en bil.|Ja, det är tisdag.
Vad är nackdelen?|What is the disadvantage?|Det tar lång tid.|Det är en fördel.|Det är min tur.
Kan vi lita på källan?|Can we trust the source?|Ja, det tror jag.|Ja, vid sjön.|Nej, den är gul.
Vad kan man återvinna?|What can you recycle?|Papper och glas.|Fisk och kött.|Buss och tåg.
Lycka till med provet!|Good luck with the test!|Tack!|Ingen fara!|Tyvärr inte.`}
];
// Writing: a real situation, points to include, useful phrases (Swedish | English), a model answer (Swedish | English)
window.WRITE=[
{name:"Introduce yourself",part:1,task:"Write a short message to a new colleague.",points:["Say your name","Say where you live","Say where you work or study","End in a friendly way"],
phrases:`Jag heter …|My name is …
Jag bor i …|I live in …
Jag arbetar på …|I work at …
Vi ses …|See you …`,model:`Hej! Jag heter Alex och jag bor i Umeå.|Hi! My name is Alex and I live in Umeå.
Jag arbetar på ett kontor.|I work at an office.
Jag talar lite svenska.|I speak a little Swedish.
Vi ses imorgon!|See you tomorrow!`},
{name:"Tell work you are ill",part:2,task:"You are ill today. Write to your manager.",points:["Say that you are ill","Say what is wrong","Say that you cannot come to work","Say when you think you will be back"],
phrases:`Jag är sjuk idag.|I am ill today.
Jag har ont i …|My … hurts
Jag kan inte komma.|I cannot come.
Jag kommer på …|I am coming on …`,model:`Hej Anna!|Hi Anna!
Jag är sjuk idag och kan inte komma till jobbet.|I am ill today and cannot come to work.
Jag har ont i huvudet.|My head hurts.
Jag kommer nog på fredag.|I will probably come on Friday.
Alex|Alex`},
{name:"Write to the landlord",part:3,task:"Something in your apartment does not work. Write to the landlord.",points:["Say who you are and where you live","Say what does not work","Ask for help","Say when you are at home"],
phrases:`… fungerar inte.|… is not working.
Kan du hjälpa mig?|Can you help me?
Jag är hemma på …|I am at home on …
Tack för hjälpen!|Thanks for the help!`,model:`Hej! Jag heter Alex och bor i lägenhet fem.|Hello! My name is Alex and I live in apartment five.
Lampan i badrummet fungerar inte.|The lamp in the bathroom is not working.
Kan du hjälpa mig?|Can you help me?
Jag är hemma på fredag efter klockan fyra.|I am at home on Friday after four o'clock.
Tack för hjälpen!|Thanks for the help!`},
{name:"Answer a job advertisement",part:4,task:"You want a job in a shop. Write a short application.",points:["Say which job you are interested in","Describe your experience","Say which languages you speak","Say when you can start"],
phrases:`Jag är intresserad av …|I am interested in …
Jag har erfarenhet från …|I have experience from …
Jag kan börja …|I can start …
Jag hoppas att …|I hope that …`,model:`Hej! Jag är intresserad av tjänsten i affären.|Hello! I am interested in the position in the shop.
Jag har erfarenhet från en skola och tycker om att hjälpa människor.|I have experience from a school and like helping people.
Jag talar engelska och svenska.|I speak English and Swedish.
Jag kan börja i augusti.|I can start in August.
Jag hoppas att vi kan träffas.|I hope that we can meet.`},
{name:"Move a meeting",part:4,task:"You cannot come to a meeting tomorrow. Write to a colleague.",points:["Say that you cannot come","Ask to change the time","Suggest a new day and time"],
phrases:`Jag kan inte komma …|I cannot come …
Kan vi ändra tiden?|Can we change the time?
Passar … dig?|Does … suit you?`,model:`Hej Erik!|Hi Erik!
Jag kan inte komma på mötet imorgon.|I cannot come to the meeting tomorrow.
Kan vi ändra tiden?|Can we change the time?
Jag har tid på torsdag efter lunch.|I have time on Thursday after lunch.
Passar klockan två dig?|Does two o'clock suit you?`},
{name:"Describe a friend",part:5,task:"Tell someone about a good friend.",points:["Say who the person is","Describe what the person is like","Say what you do together"],
phrases:`Min vän heter …|My friend is called …
Hon är … och …|She is … and …
Vi brukar …|We usually …`,model:`Min vän heter Maja.|My friend is called Maja.
Hon är snäll och rolig, och hon är alltid ärlig.|She is kind and funny, and she is always honest.
Hon bor i Borås med sin familj.|She lives in Borås with her family.
Vi brukar laga mat tillsammans på fredagar.|We usually cook together on Fridays.`},
{name:"Invite someone",part:6,task:"You are having a party. Write an invitation to a friend.",points:["Say what you are celebrating","Say when and where","Say what to bring","Ask for an answer"],
phrases:`Jag ska ha fest …|I am having a party …
Vill du komma?|Do you want to come?
Du kan ta med …|You can bring …
Svara före …|Answer before …`,model:`Hej Sara!|Hi Sara!
Jag fyller år och ska ha fest på lördag.|It is my birthday and I am having a party on Saturday.
Vill du komma?|Do you want to come?
Vi börjar klockan sju hemma hos mig.|We start at seven o'clock at my place.
Du kan ta med något att dricka.|You can bring something to drink.
Svara före fredag, tack!|Please answer before Friday!`},
{name:"Say what you think",part:7,task:"Should more people cycle to work? Write your opinion.",points:["Give your opinion","Give a reason","Mention something on the other side","Finish with a suggestion"],
phrases:`Jag tycker att …|I think that …
Det är bra för …|It is good for …
Men …|But …
Därför …|Therefore …`,model:`Jag tycker att fler ska cykla till jobbet.|I think that more people should cycle to work.
Det är bra för hälsan och det är billigt.|It is good for your health and it is cheap.
Men det är svårt på vintern när det är mörkt.|But it is difficult in winter when it is dark.
Därför behöver vi bättre vägar.|Therefore we need better roads.`},
{name:"Tell about a journey",part:8,task:"Write about a journey you have made.",points:["Say where you were","Describe the weather or the place","Say what you did","Say what you thought of it"],
phrases:`Vi var i …|We were in …
Vädret var …|The weather was …
Vi besökte …|We visited …
Det var …|It was …`,model:`I juli var vi vid havet.|In July we were by the sea.
Vi bodde i ett litet hus nära stranden.|We stayed in a small house near the beach.
Vädret var varmt och vi simmade varje dag.|The weather was warm and we swam every day.
En dag regnade det, och då besökte vi ett museum.|One day it rained, and then we visited a museum.
Det var en fantastisk resa.|It was a fantastic journey.`},
{name:"Comment on the news",part:9,task:"Write a comment about a new cycle path in your town.",points:["Say what you have read","Give your opinion and a reason","Mention a problem","Say what you hope will happen"],
phrases:`Jag har läst om …|I have read about …
Jag tycker att …, eftersom …|I think that …, because …
Ett problem är att …|One problem is that …
Jag hoppas att …|I hope that …`,model:`Jag har läst om den nya cykelvägen.|I have read about the new cycle path.
Jag tycker att det är en bra idé, eftersom vägen är farlig idag.|I think that it is a good idea, because the road is dangerous today.
Ett problem är att det är dyrt för kommunen.|One problem is that it is expensive for the municipality.
Jag hoppas att den blir klar snart.|I hope that it will be finished soon.`},
{name:"Tell what happened",part:10,task:"Something funny or strange happened to you. Tell the story.",points:["Say when and where it was","Say what happened first","Say what happened then","Say how it ended"],
phrases:`I lördags …|Last Saturday …
Plötsligt …|Suddenly …
Sedan …|Then …
Det var …|It was …`,model:`I lördags var jag i parken med en vän.|Last Saturday I was in the park with a friend.
Plötsligt kom en hund och tog min väska.|Suddenly a dog came and took my bag.
Vi sprang efter den.|We ran after it.
Sedan hittade vi väskan vid sjön.|Then we found the bag by the lake.
Det var en rolig dag.|It was a funny day.`},
{name:"Complain about a purchase",part:11,task:"You bought something that is broken. Write to the shop.",points:["Say what you bought and when","Say what is wrong","Say what you want","End politely"],
phrases:`Jag köpte … förra veckan.|I bought … last week.
Tyvärr är den sönder.|Unfortunately it is broken.
Jag skulle vilja …|I would like to …
Tack för hjälpen!|Thanks for the help!`,model:`Hej! Jag köpte en lampa i er affär förra veckan.|Hello! I bought a lamp in your shop last week.
Tyvärr är den sönder.|Unfortunately it is broken.
Jag har kvittot hemma.|I have the receipt at home.
Jag skulle vilja lämna tillbaka lampan och få en ny.|I would like to return the lamp and get a new one.
Tack för hjälpen!|Thanks for the help!`},
{name:"Change an appointment",part:12,task:"You cannot come to the doctor on Monday. Write a message.",points:["Say which appointment you have","Say that you cannot come and why","Ask for a new time"],
phrases:`Jag har en tid …|I have an appointment …
Tyvärr kan jag inte komma.|Unfortunately I cannot come.
Kan jag få en ny tid?|Can I have a new appointment?`,model:`Hej! Jag har en tid hos läkaren på måndag klockan nio.|Hello! I have an appointment with the doctor on Monday at nine o'clock.
Tyvärr kan jag inte komma, eftersom jag måste arbeta.|Unfortunately I cannot come, because I must work.
Kan jag få en ny tid på torsdag eller fredag?|Can I have a new appointment on Thursday or Friday?
Tack för hjälpen!|Thanks for the help!`},
{name:"Ask a colleague to help",part:13,task:"You are off work next week. Ask a colleague to take over.",points:["Say when you are away","Say what the colleague should do","Give a last date for something","Say who can help"],
phrases:`Jag är ledig …|I am off work …
Kan du ansvara för …?|Can you be responsible for …?
Svara senast …|Answer by … at the latest
Om du behöver hjälp …|If you need help …`,model:`Hej Olof! Jag är ledig nästa vecka.|Hi Olof! I am off work next week.
Kan du ansvara för schemat?|Can you be responsible for the schedule?
Alla deltagare måste få ett svar senast på onsdag.|All participants must get an answer by Wednesday at the latest.
Ring Karin om du behöver hjälp.|Call Karin if you need help.
Tack!|Thanks!`},
{name:"Compare two places",part:14,task:"Compare two places where people live, for example a city and a village.",points:["Name the two places","Say what is better in one","Say what is better in the other","Say which you prefer"],
phrases:`Det är … än …|It is … than …
Det finns fler …|There are more …
Men …|But …
Jag föredrar …|I prefer …`,model:`I en stad finns det fler jobb och fler affärer.|In a city there are more jobs and more shops.
Bussen går ofta och man kan gå på konsert.|The bus runs often and you can go to concerts.
Men lägenheterna är mindre och dyrare.|But the apartments are smaller and more expensive.
I en by är det lugnare och närmare naturen.|In a village it is calmer and closer to nature.
Jag föredrar en liten stad.|I prefer a small town.`},
{name:"Write to the newspaper",part:15,task:"The library in your town may close. Write what you think.",points:["Say what you have read","Say if you are for or against","Give two arguments","Suggest something else"],
phrases:`Jag har läst att …|I have read that …
Jag är emot …|I am against …
Dessutom …|Moreover …
Det finns bättre alternativ.|There are better alternatives.`,model:`Jag har läst att biblioteket ska stänga.|I have read that the library is going to close.
Jag är emot förslaget.|I am against the proposal.
Många barn och äldre är där varje dag.|Many children and older people are there every day.
Dessutom är det gratis.|Moreover it is free.
Kommunen måste spara pengar, men det finns bättre alternativ.|The municipality must save money, but there are better alternatives.`}
];

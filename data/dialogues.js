// Short dialogues. after = index of the theme it follows. Lines: speaker | Swedish | English | other accepted wordings, separated by ~.
// B is the learner. Questions: question | right answer | wrong | wrong
window.DIALOGUES=[
{name:"Ordering coffee",after:1,lines:`A|Hej! Vad vill du ha?|Hi! What would you like?
B|Jag vill ha kaffe och en bulle, tack.|I would like coffee and a bun, please.|Jag tar kaffe och en bulle, tack.~Jag vill ha en kaffe och en bulle, tack.~En kaffe och en bulle, tack.~Kaffe och en bulle, tack.
A|Vill du ha mjölk i kaffet?|Do you want milk in your coffee?
B|Nej tack, bara kaffe.|No thanks, just coffee.|Nej, bara kaffe tack.~Nej tack, endast kaffe.
A|Vill du betala med kort?|Do you want to pay by card?
B|Ja, jag betalar med kort.|Yes, I will pay by card.|Ja, med kort.~Ja, jag vill betala med kort.~Ja, jag ska betala med kort.~Ja tack, med kort.
A|Varsågod, här är ditt kaffe.|Here you are, here is your coffee.
B|Tack så mycket!|Thank you very much!|Tack!~Stort tack!`,ask:`What does the customer eat?|A bun|An apple|Bread
How does the customer pay?|By card|With cash|By phone`},
{name:"A new colleague",after:2,lines:`A|Hej! Är du ny här?|Hi! Are you new here?
B|Ja, jag börjar idag.|Yes, I am starting today.|Ja, idag börjar jag.~Ja, jag startar idag.
A|Välkommen! Jag heter Sara.|Welcome! My name is Sara.
B|Jag heter Alex. Var är mitt kontor?|My name is Alex. Where is my office?|Jag heter Alex. Var ligger mitt kontor?~Mitt namn är Alex. Var är mitt kontor?~Mitt namn är Alex. Var ligger mitt kontor?
A|Det är till vänster.|It is on the left.
B|Tack. När börjar mötet?|Thanks. When does the meeting start?|Tack. Vilken tid börjar mötet?~Tack. Hur dags börjar mötet?~Tack. När startar mötet?
A|Mötet börjar klockan tio.|The meeting starts at ten o'clock.
B|Bra, vi ses klockan tio.|Good, see you at ten o'clock.|Bra, vi ses då klockan tio.~Bra, då ses vi klockan tio.~Bra, vi ses tio.`,ask:`Where is the office?|On the left|On the right|Straight ahead
When does the meeting start?|At ten|At nine|At two`},
{name:"Buying a ticket",after:4,lines:`A|Hej, kan jag hjälpa dig?|Hello, can I help you?
B|Ja, jag behöver en biljett till Uppsala.|Yes, I need a ticket to Uppsala.|Ja, jag vill ha en biljett till Uppsala.~Ja tack, jag behöver en biljett till Uppsala.
A|När vill du åka?|When do you want to go?
B|Jag vill åka imorgon.|I want to go tomorrow.|Imorgon vill jag åka.~Jag vill resa imorgon.~Imorgon.
A|Tåget går klockan nio.|The train leaves at nine o'clock.
B|Vad kostar biljetten?|What does the ticket cost?|Hur mycket kostar biljetten?
A|Den kostar hundra kronor.|It costs a hundred kronor.
B|Bra, jag tar den.|Good, I will take it.|Bra, då tar jag den.~Bra, jag ska ta den.`,ask:`When is the journey?|Tomorrow|Today|On Friday
What does the ticket cost?|100 kronor|20 kronor|200 kronor`},
{name:"A first interview",after:5,lines:`A|Välkommen! Berätta om dig själv.|Welcome! Tell me about yourself.
B|Tack. Jag heter Alex och jag bor i Västerås.|Thank you. My name is Alex and I live in Västerås.|Tack. Jag heter Alex och bor i Västerås.~Tack. Mitt namn är Alex och jag bor i Västerås.
A|Vad har du för erfarenhet?|What experience do you have?
B|Jag har erfarenhet från en skola.|I have experience from a school.|Jag har arbetat på en skola.~Jag har jobbat i en skola.
A|Vilka språk talar du?|Which languages do you speak?
B|Jag talar engelska och lite svenska.|I speak English and a little Swedish.|Jag kan engelska och lite svenska.~Engelska och lite svenska.
A|När kan du börja?|When can you start?
B|Jag kan börja på måndag.|I can start on Monday.|På måndag kan jag börja.~Jag kan starta på måndag.~På måndag.`,ask:`Where has Alex worked?|In a school|In a shop|In a hotel
When can Alex start?|On Monday|On Friday|Tomorrow`},
{name:"In the food shop",after:7,lines:`A|Hej! Behöver du hjälp?|Hi! Do you need help?
B|Ja, var är mjölken?|Yes, where is the milk?|Ja, var finns mjölken?~Ja, var står mjölken?~Ja tack, var är mjölken?~Ja, var ligger mjölken?
A|Den är till höger, nära brödet.|It is on the right, near the bread.
B|Tack. Har ni äpplen?|Thanks. Do you have apples?|Tack. Finns det äpplen?~Tack. Har du äpplen?
A|Ja, men de är dyra idag.|Yes, but they are expensive today.
B|Då köper jag bara mjölk.|Then I will only buy milk.|Då ska jag bara köpa mjölk.~Då tar jag bara mjölk.~Då köper jag endast mjölk.
A|Vill du ha en påse?|Do you want a bag?
B|Nej tack, det behövs inte.|No thanks, that is not needed.|Nej, det behövs inte.~Nej tack, det behöver jag inte.`,ask:`What is the milk near?|The bread|The cheese|The apples
What does the customer buy?|Only milk|Milk and apples|Only apples`},
{name:"Feeling ill",after:11,lines:`A|Hej, hur mår du?|Hello, how are you feeling?
B|Jag mår inte bra.|I do not feel well.|Jag känner mig inte bra.~Jag mår inte så bra.~Jag mår dåligt.
A|Var har du ont?|Where does it hurt?
B|Jag har ont i magen.|My stomach hurts.|Min mage gör ont.~Magen gör ont.~I magen.
A|Hur länge har du varit sjuk?|How long have you been ill?
B|Jag har varit sjuk sedan måndag.|I have been ill since Monday.|Sedan måndag.~Jag har varit sjuk sen måndag.~Jag har varit sjuk sedan i måndags.
A|Du behöver träffa en läkare.|You need to see a doctor.
B|Kan jag få en tid idag?|Can I have an appointment today?|Kan jag få tid idag?~Får jag en tid idag?~Kan jag få en tid i dag?`,ask:`What hurts?|The stomach|The head|The back
How long has the person been ill?|Since Monday|Since Friday|Since yesterday`},
{name:"A call from work",after:13,lines:`A|Hej, det är Erik. Har du tid?|Hi, this is Erik. Do you have time?
B|Hej Erik! Ja, jag har tid nu.|Hi Erik! Yes, I have time now.|Hej Erik! Ja, nu har jag tid.~Hej Erik! Ja, det har jag.
A|Har du läst rapporten?|Have you read the report?
B|Nej, jag läser den idag.|No, I will read it today.|Nej, jag ska läsa den idag.~Nej, idag läser jag den.~Nej, jag kommer att läsa den idag.
A|Kan du skicka ett svar före fredag?|Can you send an answer before Friday?
B|Ja, jag skickar ett mejl imorgon.|Yes, I will send an email tomorrow.|Ja, jag ska skicka ett mejl imorgon.~Ja, jag skickar ett mail imorgon.~Ja, imorgon skickar jag ett mejl.~Ja, jag mejlar imorgon.
A|Tack för hjälpen!|Thanks for the help!
B|Ingen fara, hej då!|No problem, goodbye!|Inga problem, hej då!~Det var så lite, hej då!~Ingen orsak, hej då!`,ask:`When will the report be read?|Today|Tomorrow|On Friday
What will be sent tomorrow?|An email|A report|A letter`},
{name:"Asking the way",after:15,lines:`B|Ursäkta, var ligger biblioteket?|Excuse me, where is the library?|Ursäkta, var är biblioteket?~Ursäkta mig, var ligger biblioteket?~Ursäkta mig, var är biblioteket?~Ursäkta, var finns biblioteket?
A|Gå rakt fram och sedan till höger.|Go straight ahead and then to the right.
B|Är det långt härifrån?|Is it far from here?|Ligger det långt härifrån?~Är det långt bort?
A|Nej, det tar fem minuter.|No, it takes five minutes.
B|Är biblioteket öppet nu?|Is the library open now?|Har biblioteket öppet nu?~Är det öppet nu?
A|Ja, det stänger klockan sju.|Yes, it closes at seven o'clock.
B|Tack för hjälpen!|Thanks for the help!|Tack så mycket för hjälpen!~Tack för din hjälp!`,ask:`How long does it take?|Five minutes|Seven minutes|Ten minutes
When does the library close?|At seven|At five|At six`},
{name:"Seeing an apartment",after:19,lines:`A|Välkommen! Här är lägenheten.|Welcome! Here is the apartment.
B|Den är fin. Hur många rum har den?|It is nice. How many rooms does it have?|Den är fin. Hur många rum är det?~Den är fin. Hur många rum finns det?~Den är trevlig. Hur många rum har den?
A|Den har två rum och ett litet kök.|It has two rooms and a small kitchen.
B|Vad är hyran?|What is the rent?|Hur hög är hyran?~Hur mycket är hyran?~Vad kostar hyran?~Vad är det för hyra?
A|Hyran är åtta tusen kronor.|The rent is eight thousand kronor.
B|Finns det en tvättstuga?|Is there a laundry room?|Finns det tvättstuga?~Har ni en tvättstuga?~Finns där en tvättstuga?
A|Ja, den ligger bredvid hissen.|Yes, it is next to the lift.
B|Bra. När kan jag flytta in?|Good. When can I move in?|Bra. När får jag flytta in?`,ask:`What is the kitchen like?|Small|Big|New
Where is the laundry room?|Next to the lift|In the kitchen|Outside`},
{name:"On the ski slope",after:22,lines:`A|Har du åkt skidor förut?|Have you skied before?
B|Nej, det är första gången.|No, it is the first time.|Nej, det är min första gång.~Nej, det här är första gången.
A|Är du rädd?|Are you afraid?
B|Ja, backen är mycket brant.|Yes, the slope is very steep.|Ja, den är mycket brant.~Ja, backen är jättebrant.
A|Vi börjar i den lätta backen.|We will start on the easy slope.
B|Bra idé! Var är min hjälm?|Good idea! Where is my helmet?|Bra idé! Var ligger min hjälm?~God idé! Var är min hjälm?
A|Den ligger i väskan.|It is in the bag.
B|Tack, nu är jag klar.|Thanks, now I am ready.|Tack, nu är jag redo.~Tack, jag är klar nu.~Tack, jag är redo nu.`,ask:`Where do they start?|On the easy slope|On the steep slope|At the hotel
Where is the helmet?|In the bag|In the car|On the chair`},
{name:"Changing buses",after:24,lines:`B|Ursäkta, går den här bussen till stationen?|Excuse me, does this bus go to the station?|Ursäkta mig, går den här bussen till stationen?~Ursäkta, åker den här bussen till stationen?~Ursäkta, går bussen till stationen?
A|Nej, du måste byta buss.|No, you must change buses.
B|Var ska jag byta?|Where should I change?|Var byter jag?~Var måste jag byta?
A|Vid nästa hållplats. Ta linje fyra.|At the next stop. Take line four.
B|När går nästa buss?|When does the next bus leave?|När åker nästa buss?~När kommer nästa buss?~Hur dags går nästa buss?
A|Den går om tio minuter.|It leaves in ten minutes.
B|Tack! Är den här platsen ledig?|Thanks! Is this seat free?|Tack! Är platsen ledig?~Tack! Är det ledigt här?~Tack! Är det här sätet ledigt?
A|Ja, varsågod.|Yes, go ahead.`,ask:`Which line goes to the station?|Line four|Line ten|Line two
When does the next bus leave?|In ten minutes|In four minutes|In one hour`},
{name:"Dinner for two",after:26,lines:`A|Hej och välkomna!|Hello and welcome!
B|Hej! Har ni ett bord för två?|Hi! Do you have a table for two?|Hej! Har du ett bord för två?~Hej! Finns det ett bord för två?~Hej! Ett bord för två, tack.
A|Ja, här är menyn.|Yes, here is the menu.
B|Tack. Vad rekommenderar du?|Thanks. What do you recommend?|Tack. Vad rekommenderar ni?
A|Fisken är mycket god idag.|The fish is very good today.
B|Då tar jag fisken.|Then I will have the fish.|Jag tar fisken.~Då vill jag ha fisken.~Då tar jag fisk.
A|Och att dricka?|And to drink?
B|Ett glas vatten, tack.|A glass of water, please.|Vatten, tack.~Jag vill ha ett glas vatten, tack.~Jag tar ett glas vatten, tack.`,ask:`What does the guest eat?|Fish|Meat|Soup
What does the guest drink?|Water|Coffee|Tea`},
{name:"Weekend plans",after:30,lines:`A|Vad ska du göra i helgen?|What are you going to do this weekend?
B|Jag ska träna på lördag.|I am going to exercise on Saturday.|På lördag ska jag träna.~Jag tränar på lördag.
A|Vill du se en film på söndag?|Do you want to watch a film on Sunday?
B|Ja, gärna! Vilken tid?|Yes, gladly! What time?|Ja, gärna! Hur dags?~Ja, gärna! När?~Ja, gärna! Vilken tid då?
A|Klockan sju, hemma hos mig.|At seven o'clock, at my place.
B|Vad ska jag ta med?|What should I bring?|Vad ska jag ta med mig?~Ska jag ta med något?~Vad kan jag ta med?
A|Du kan ta med något att dricka.|You can bring something to drink.
B|Perfekt, vi ses på söndag!|Perfect, see you on Sunday!|Perfekt, då ses vi på söndag!~Perfekt, ses på söndag!`,ask:`What happens on Saturday?|Exercise|A film|A dinner
What should the guest bring?|Something to drink|Something to eat|A film`},
{name:"Discussing a plan",after:33,lines:`A|Vad tycker du om förslaget?|What do you think of the suggestion?
B|Jag tycker att det är bra.|I think that it is good.|Jag tycker det är bra.~Det är bra, tycker jag.~Jag tycker att förslaget är bra.
A|Men det är för dyrt, eller hur?|But it is too expensive, isn't it?
B|Ja, jag håller med om det.|Yes, I agree about that.|Ja, det håller jag med om.~Ja, jag håller med.
A|Vad ska vi göra?|What should we do?
B|Vi kan göra en ny plan.|We can make a new plan.|Vi kan skriva en ny plan.~Vi gör en ny plan.
A|Bra idé. Kan du förklara den imorgon?|Good idea. Can you explain it tomorrow?
B|Ja, jag kan förklara den på mötet.|Yes, I can explain it at the meeting.|Ja, det kan jag göra på mötet.~Ja, på mötet kan jag förklara den.~Ja, jag förklarar den på mötet.`,ask:`What is wrong with the suggestion?|It is too expensive|It is too long|It is too late
What will they make?|A new plan|A new list|A new report`},
{name:"What happened yesterday?",after:88,lines:`A|Var var du igår?|Where were you yesterday?
B|Jag var hemma. Jag missade bussen.|I was at home. I missed the bus.|Hemma. Jag missade bussen.~Jag var hemma, jag missade bussen.
A|Vad gjorde du då?|What did you do then?
B|Jag ringde min chef och arbetade hemma.|I called my manager and worked at home.|Jag ringde till min chef och arbetade hemma.~Jag ringde chefen och arbetade hemma.
A|Var hon arg?|Was she angry?
B|Nej, hon var snäll.|No, she was kind.|Nej, hon var trevlig.~Nej, inte alls, hon var snäll.
A|Vad bra! Vi hade ett långt möte.|Good! We had a long meeting.
B|Jag läser om det idag.|I will read about it today.|Jag ska läsa om det idag.~Idag läser jag om det.`,ask:`What did B miss?|The bus|The train|Lunch
How did the manager react?|She was kind|She was angry|She was surprised`},
{name:"Returning shoes",after:94,lines:`A|Hej! Vad kan jag hjälpa dig med?|Hi! What can I help you with?
B|Jag vill lämna tillbaka de här skorna.|I want to return these shoes.|Jag skulle vilja lämna tillbaka de här skorna.~Jag vill lämna tillbaka skorna.
A|Vad är det för fel på dem?|What is wrong with them?
B|De är för små. Har ni en större storlek?|They are too small. Do you have a larger size?|De är för små. Finns det en större storlek?~Skorna är för små. Har ni en större storlek?
A|Tyvärr inte. Har du kvittot?|Unfortunately not. Do you have the receipt?
B|Ja, här är det.|Yes, here it is.|Ja, det har jag.~Ja, det har jag här.
A|Bra, då får du pengarna tillbaka.|Good, then you will get your money back.
B|Tack för hjälpen!|Thanks for the help!|Tack så mycket för hjälpen!~Tack för din hjälp!`,ask:`What is wrong with the shoes?|They are too small|They are too big|They are broken
What does the customer get?|The money back|New shoes|A cheaper price`},
{name:"Calling the health centre",after:100,lines:`A|Hej, vad kan jag hjälpa dig med?|Hello, what can I help you with?
B|Jag behöver träffa en läkare.|I need to see a doctor.|Jag vill träffa en läkare.~Jag skulle vilja träffa en läkare.~Jag skulle behöva träffa en läkare.
A|Vad har du för problem?|What is the problem?
B|Jag har haft ont i halsen i en vecka.|I have had a sore throat for a week.|Jag har ont i halsen sedan en vecka.~Halsen har gjort ont i en vecka.
A|Har du feber?|Do you have a fever?
B|Ja, jag hade feber igår.|Yes, I had a fever yesterday.|Ja, igår hade jag feber.~Ja, jag hade det igår.
A|Du kan komma klockan två idag.|You can come at two o'clock today.
B|Tack, det passar bra.|Thanks, that suits me well.|Tack, det blir bra.~Tack, det går bra.~Tack, det passar mig bra.`,ask:`What hurts?|The throat|The back|The stomach
When is the appointment?|Today at two|Tomorrow at two|Today at ten`},
{name:"Asking for a day off",after:107,lines:`B|Hej! Har du tid en minut?|Hi! Do you have a minute?|Hej! Har du en minut?~Hej! Har du tid?
A|Ja, kom in!|Yes, come in!
B|Jag skulle vilja vara ledig på fredag.|I would like to be off work on Friday.|Jag vill vara ledig på fredag.~Kan jag vara ledig på fredag?~Skulle jag kunna vara ledig på fredag?
A|Hinner du bli klar med rapporten?|Will you have time to finish the report?
B|Ja, jag blir klar på torsdag.|Yes, I will be finished on Thursday.|Ja, den blir klar på torsdag.~Ja, på torsdag blir jag klar.~Ja, jag är klar på torsdag.
A|Då går det bra.|Then that is fine.
B|Tack! Jag skickar rapporten direkt.|Thanks! I will send the report right away.|Tack! Jag ska skicka rapporten direkt.~Tack! Jag skickar den direkt.`,ask:`Which day does B want off?|Friday|Thursday|Monday
When will the report be finished?|On Thursday|On Friday|Today`},
{name:"Plans for Midsummer",after:112,lines:`A|Vad ska du göra på midsommar?|What are you going to do at Midsummer?
B|Vi ska åka till min syster i Mora.|We are going to my sister in Mora.|Vi åker till min syster i Mora.~Vi ska till min syster i Mora.~Vi ska resa till min syster i Mora.
A|Hur firar ni?|How do you celebrate?
B|Vi äter, dansar och sjunger.|We eat, dance and sing.|Vi brukar äta, dansa och sjunga.~Vi äter och dansar och sjunger.
A|Är det många som kommer?|Are many people coming?
B|Ja, hela familjen kommer.|Yes, the whole family is coming.|Ja, hela familjen.~Ja, hela min familj kommer.
A|Jag hoppas att det blir fint väder!|I hope that the weather will be nice!
B|Ja, förra året regnade det.|Yes, last year it rained.|Ja, det regnade förra året.`,ask:`Where are they going?|To a sister|To a friend|To a hotel
What was the weather like last year?|It rained|It was warm|It snowed`},
{name:"Two opinions",after:119,lines:`A|Har du läst om den nya fabriken?|Have you read about the new factory?
B|Ja, jag tycker att det är en bra idé.|Yes, I think that it is a good idea.|Ja, jag tycker det är en bra idé.~Ja, det är en bra idé, tycker jag.
A|Varför tycker du det?|Why do you think so?
B|Den ger många nya jobb.|It provides many new jobs.|Det blir många nya jobb.~Den ger många jobb.~Eftersom den ger många nya jobb.
A|Men den är dålig för miljön.|But it is bad for the environment.
B|Jag förstår, men vi behöver fler jobb.|I understand, but we need more jobs.|Jag vet, men vi behöver fler jobb.~Jag förstår det, men vi behöver fler jobb.
A|Kanske finns det ett bättre alternativ.|Maybe there is a better alternative.
B|Där håller jag med dig.|There I agree with you.|Jag håller med dig.~Det håller jag med om.~Ja, där håller jag med dig.`,ask:`Why does B like the factory?|It provides jobs|It is cheap|It is modern
What worries A?|The environment|The price|The traffic`}
];

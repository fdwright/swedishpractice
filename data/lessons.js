// Grammar lessons. Each part has a title, a short explanation, example rows (Swedish | Swedish | English)
// and exercises: sentence with _____ | English | answer | starting form or note
// An exercise whose first field is = asks for the whole sentence.
window.LESSONS=[
{name:"En, ett and the",parts:[
{t:"Every noun is en or ett",p:"Both mean a or an. Most nouns are en words. Learn each noun together with its article.",rows:`en buss||a bus
en fråga||a question
ett jobb||a job
ett möte||a meeting`,ex:`Jag har _____ fråga.|I have a question.|en
Vi har _____ möte.|We have a meeting.|ett
Hon har _____ kollega.|She has a colleague.|en
Han har _____ jobb.|He has a job.|ett`},
{t:"The goes on the end",p:"The article moves to the end of the noun. A noun that already ends in a vowel adds only n or t.",rows:`en buss|bussen|the bus
en kollega|kollegan|the colleague
ett jobb|jobbet|the job
ett möte|mötet|the meeting`,ex:`_____ är sen.|The bus is late.|Bussen|en buss
_____ börjar nu.|The meeting starts now.|Mötet|ett möte
_____ är här.|The manager is here.|Chefen|en chef
_____ är nytt.|The job is new.|Jobbet|ett jobb
_____ heter Anna.|The colleague is called Anna.|Kollegan|en kollega
_____ är stort.|The office is big.|Kontoret|ett kontor`}]},
{name:"Verbs in the present",parts:[
{t:"One form for everyone",p:"The verb does not change with the person. The same form covers I speak and I am speaking.",rows:`jag talar||I speak
du talar||you speak
hon talar||she speaks
vi talar||we speak`,ex:`Hon _____ svenska.|She speaks Swedish.|talar|jag talar
De _____ på ett kontor.|They work at an office.|arbetar|jag arbetar`},
{t:"The ending is ar, er or r",p:"Many verbs in a take ar. Another group takes er. Short verbs with another vowel take r. The form after att is the basic form.",rows:`att tala|talar|speak
att köpa|köper|buy
att bo|bor|live`,ex:`Vi _____ med kort.|We pay by card.|betalar|att betala
Jag _____ i Gävle.|I live in Gävle.|bor|att bo
Hon _____ en biljett.|She is buying a ticket.|köper|att köpa (er)
Han _____ kaffe.|He is drinking coffee.|dricker|att dricka (er)
Jag _____ en kollega.|I am helping a colleague.|hjälper|att hjälpa (er)`},
{t:"Common irregular verbs",p:"These are used every day and are worth learning by heart.",rows:`att vara|är|be
att ha|har|have
att göra|gör|do
att veta|vet|know`,ex:`Jag _____ trött.|I am tired.|är|att vara
Vi _____ ett möte.|We have a meeting.|har|att ha
Vad _____ du?|What are you doing?|gör|att göra
Jag _____ inte.|I do not know.|vet|att veta`}]},
{name:"Word order",parts:[
{t:"The verb comes second",p:"When another word opens the sentence, the verb stays in second place and the person moves after it.",rows:`Jag arbetar idag.||I am working today.
Idag arbetar jag.||Today I am working.`,ex:`=|Tomorrow I start.|Imorgon börjar jag.|Start with imorgon. Use att börja.
=|Now we are drinking coffee.|Nu dricker vi kaffe.|Start with nu.
=|Today she is working.|Idag arbetar hon.|Start with idag. Use att arbeta.`},
{t:"Questions start with the verb",p:"There is no word for do. A question word, such as var or när, comes before the verb.",rows:`Talar du svenska?||Do you speak Swedish?
Var bor du?||Where do you live?`,ex:`=|Do you live in Umeå?|Bor du i Umeå?|Use att bo.
=|Where do you work?|Var arbetar du?|Use att arbeta.
=|Do you have a question?|Har du en fråga?|Use att ha.`},
{t:"Inte means not",p:"In a simple sentence, inte comes after the verb.",rows:`Jag förstår inte.||I do not understand.
Hon arbetar inte idag.||She is not working today.`,ex:`=|I do not live in Kalmar.|Jag bor inte i Kalmar.|Use att bo.
=|He is not late.|Han är inte sen.|Use att vara.
=|We do not speak Swedish.|Vi talar inte svenska.|Use att tala.`}]},
{name:"More than one",parts:[
{t:"Plurals of en words",p:"Nouns in a usually change to or. Many others take ar or er.",rows:`en vecka|veckor|weeks
en buss|bussar|buses
en biljett|biljetter|tickets`,ex:`Jag har två _____.|I have two questions.|frågor|en fråga
Vi har tre _____.|We have three colleagues.|kollegor|en kollega
Vi köper två _____.|We are buying two tickets.|biljetter|en biljett
Jag köper fyra _____.|I am buying four buns.|bullar|en bulle (ar)
Kursen tar sex _____.|The course takes six weeks.|veckor|en vecka`},
{t:"Plurals of ett words",p:"Nouns ending in a vowel add n. Nouns ending in a consonant do not change.",rows:`ett möte|möten|meetings
ett äpple|äpplen|apples
ett jobb|jobb|jobs`,ex:`Vi har två _____ idag.|We have two meetings today.|möten|ett möte
Hon har två _____.|She has two jobs.|jobb|ett jobb
Jag köper fem _____.|I am buying five apples.|äpplen|ett äpple
De har två _____.|They have two children.|barn|ett barn`}]},
{name:"Can, want, will, must",parts:[
{t:"Two verbs together",p:"After kan, vill, ska and måste, use the basic form without att.",rows:`Jag kan hjälpa dig.||I can help you.
Jag vill betala.||I want to pay.
Vi ska arbeta.||We are going to work.
Jag måste åka.||I must go.`,ex:`Jag kan _____ svenska.|I can speak Swedish.|tala|att tala
Vill du _____ kaffe?|Do you want to drink coffee?|dricka|att dricka
Vi ska _____ ett möte.|We are going to have a meeting.|ha|att ha
Hon måste _____ idag.|She must work today.|arbeta|att arbeta`},
{t:"Choose the first verb",p:"Ska is the usual choice for a plan.",rows:`kan||can
vill||want to
ska||going to
måste||must`,ex:`Jag _____ betala med kort.|I want to pay by card.|vill
_____ du hjälpa mig?|Can you help me?|Kan
Vi _____ köpa en ny dator.|We are going to buy a new computer.|ska
Jag _____ ringa min chef.|I must call my manager.|måste`}]},
{name:"Describing things",parts:[
{t:"Adjectives match the noun",p:"Add t with ett words. Add a in the plural.",rows:`en stor bil||a big car
ett stort kontor||a big office
två stora bilar||two big cars`,ex:`Jag har ett _____ rum.|I have a big room.|stort|stor
Hon har en _____ kollega.|She has a nice colleague.|trevlig|trevlig
Vi har två _____ bilar.|We have two expensive cars.|dyra|dyr
Det är ett _____ hotell.|It is a cheap hotel.|billigt|billig`},
{t:"The same after är",p:"Swedish adjectives also match when they come after the verb.",rows:`Bilen är stor.||The car is big.
Kontoret är stort.||The office is big.
Bilarna är stora.||The cars are big.`,ex:`Mötet är _____.|The meeting is important.|viktigt|viktig
Bilen är _____.|The car is expensive.|dyr|dyr
Skorna är _____.|The shoes are expensive.|dyra|dyr
Hotellet är _____.|The hotel is big.|stort|stor`}]},
{name:"Verbs in the past",parts:[
{t:"Regular endings",p:"Verbs with ar take ade. Verbs with er take te or de. Short verbs take dde.",rows:`arbetar|arbetade|worked
köper|köpte|bought
ringer|ringde|called
bor|bodde|lived`,ex:`Jag _____ igår.|I worked yesterday.|arbetade|att arbeta
Vi _____ med kort.|We paid by card.|betalade|att betala
Hon _____ en biljett.|She bought a ticket.|köpte|att köpa
Han _____ mig igår.|He called me yesterday.|ringde|att ringa
Jag _____ i Karlstad.|I lived in Karlstad.|bodde|att bo`},
{t:"Common irregular verbs",p:"These do not follow the endings above.",rows:`är|var|was
har|hade|had
går|gick|went
kommer|kom|came
gör|gjorde|did`,ex:`Jag _____ sjuk igår.|I was ill yesterday.|var|att vara
Vi _____ ett möte.|We had a meeting.|hade|att ha
Bussen _____ sent.|The bus came late.|kom|att komma
Vad _____ du igår?|What did you do yesterday?|gjorde|att göra`}]},
{name:"My, your, her",parts:[
{t:"Min and din match the noun",p:"The form depends on the thing owned, not on the owner.",rows:`min telefon||my phone
mitt jobb||my job
mina kollegor||my colleagues
din, ditt, dina||your`,ex:`Var är _____ telefon?|Where is my phone?|min|en telefon
_____ kontor är litet.|My office is small.|Mitt|ett kontor
_____ skor är nya.|My shoes are new.|Mina|flera skor
Vad är _____ namn?|What is your name?|ditt|ett namn
Är det _____ chef?|Is that your manager?|din|en chef`},
{t:"His, her and their",p:"These never change.",rows:`hans jobb||his job
hennes jobb||her job
deras jobb||their job`,ex:`_____ chef heter Erik.|Her manager is called Erik.|Hennes
_____ bil är ny.|His car is new.|Hans
_____ barn är sjuka.|Their children are ill.|Deras`}]},
{name:"Me, you, him, her",parts:[
{t:"The person after the verb",p:"These words come after a verb or a small word such as med or till.",rows:`mig||me
dig||you
honom||him
henne||her`,ex:`Kan du hjälpa _____?|Can you help me?|mig
Jag ringer _____ imorgon.|I will call you tomorrow.|dig
Hon hjälper _____.|She is helping him.|honom
Jag ser _____.|I see her.|henne`},
{t:"More than one person",p:"Swedish has one word for you when speaking to several people: er.",rows:`oss||us
er||you, several people
dem||them`,ex:`Kan ni hjälpa _____?|Can you help us?|oss
Jag hjälper _____.|I am helping them.|dem
Vi ringer _____, Anna och Erik.|We will call you, Anna and Erik.|er`}]},
{name:"Question words",parts:[
{t:"Who, what, where, when",p:"The question word comes first and the verb comes second.",rows:`vem||who
vad||what
var||where
när||when`,ex:`_____ bor du?|Where do you live?|Var
_____ är din chef?|Who is your manager?|Vem
_____ heter du?|What is your name?|Vad
_____ börjar mötet?|When does the meeting start?|När`},
{t:"Why and how",p:"Hur also combines with other words, as in hur mycket.",rows:`varför||why
hur||how
hur mycket||how much
hur många||how many`,ex:`_____ är du ledsen?|Why are you sad?|Varför
_____ mår du?|How are you?|Hur
Hur _____ kostar det?|How much does it cost?|mycket
Hur _____ barn har du?|How many children do you have?|många`}]},
{name:"Den and det",parts:[
{t:"Two words for it",p:"Use den for an en word and det for an ett word.",rows:`Var är bussen? Den är sen.||Where is the bus? It is late.
Var är huset? Det är här.||Where is the house? It is here.`,ex:`Jag har en cykel. _____ är röd.|I have a bicycle. It is red.|Den|en cykel
Jag har ett jobb. _____ är bra.|I have a job. It is good.|Det|ett jobb
Vi har en katt. _____ sover.|We have a cat. It is sleeping.|Den|en katt
Han köper ett bord. _____ är dyrt.|He is buying a table. It is expensive.|Det|ett bord`},
{t:"Det for weather and time",p:"When it does not point to a noun, use det.",rows:`Det regnar.||It is raining.
Det är sent.||It is late.`,ex:`_____ är kallt idag.|It is cold today.|Det
_____ snöar.|It is snowing.|Det
=|It is raining today.|Det regnar idag.|Start with det. Use att regna.`}]},
{name:"I, på, till, från",parts:[
{t:"Place",p:"I usually means in. På usually means on, and is also used for many workplaces and events.",rows:`i Visby||in Visby
på jobbet||at work
till Luleå||to Luleå
från Norge||from Norway`,ex:`Jag bor _____ Visby.|I live in Visby.|i
Hon är _____ jobbet.|She is at work.|på
Vi åker _____ Luleå.|We are going to Luleå.|till
Han kommer _____ Norge.|He comes from Norway.|från`},
{t:"Time",p:"Use på with days and i with months. No small word is needed before klockan.",rows:`på måndag||on Monday
i maj||in May
klockan tre||at three o'clock`,ex:`Vi ses _____ fredag.|See you on Friday.|på
Vi flyttar _____ maj.|We are moving in May.|i
Kursen börjar _____ måndag.|The course starts on Monday.|på
Mötet börjar _____ nio.|The meeting starts at nine o'clock.|klockan`}]},
{name:"The, for more than one",parts:[
{t:"Plurals of en words add na",p:"Start from the plural and add na.",rows:`veckor|veckorna|the weeks
bussar|bussarna|the buses
biljetter|biljetterna|the tickets`,ex:`_____ är sena.|The buses are late.|Bussarna|bussar
_____ är dyra.|The tickets are expensive.|Biljetterna|biljetter
_____ är svåra.|The questions are difficult.|Frågorna|frågor
_____ är trevliga.|The colleagues are nice.|Kollegorna|kollegor`},
{t:"Plurals of ett words add a or en",p:"A plural in n adds a. A plural that looks like the singular adds en.",rows:`möten|mötena|the meetings
äpplen|äpplena|the apples
barn|barnen|the children`,ex:`_____ är långa.|The meetings are long.|Mötena|möten
_____ är goda.|The apples are good.|Äpplena|äpplen
_____ sover.|The children are sleeping.|Barnen|barn
_____ är stora.|The trees are big.|Träden|träd`}]},
{name:"Have done",parts:[
{t:"Har and a new verb form",p:"Verbs with ar end in at. Verbs with er end in t. Short verbs end in tt.",rows:`arbetar|har arbetat|have worked
köper|har köpt|have bought
bor|har bott|have lived`,ex:`Jag har _____ här länge.|I have worked here for a long time.|arbetat|att arbeta
Hon har _____ en bil.|She has bought a car.|köpt|att köpa
Vi har _____ i Jönköping.|We have lived in Jönköping.|bott|att bo
Har du _____?|Have you paid?|betalat|att betala`},
{t:"Common irregular forms",p:"Learn these as whole words.",rows:`är|har varit|have been
har|har haft|have had
gör|har gjort|have done
äter|har ätit|have eaten
ser|har sett|have seen`,ex:`Jag har _____ sjuk.|I have been ill.|varit|att vara
Har du _____?|Have you eaten?|ätit|att äta
Vi har _____ filmen.|We have seen the film.|sett|att se
Vad har du _____ idag?|What have you done today?|gjort|att göra
Hon har _____ två jobb.|She has had two jobs.|haft|att ha`}]},
{name:"The big car",parts:[
{t:"Den, det or de comes first",p:"The noun keeps its own ending. Swedish marks the twice here.",rows:`bilen|den stora bilen|the big car
huset|det stora huset|the big house
bilarna|de stora bilarna|the big cars`,ex:`_____ nya bilen är dyr.|The new car is expensive.|Den|en bil
_____ stora rummet är ledigt.|The big room is available.|Det|ett rum
_____ nya kollegorna är trevliga.|The new colleagues are nice.|De|kollegorna`},
{t:"The adjective ends in a",p:"After den, det and de, the ending is a for every noun.",rows:`en ny dator|den nya datorn|the new computer
ett nytt jobb|det nya jobbet|the new job`,ex:`Den _____ datorn är snabb.|The new computer is fast.|nya|ny
Det _____ huset är vackert.|The old house is beautiful.|gamla|gammal
De _____ skorna är dyra.|The black shoes are expensive.|svarta|svart
Det _____ köket är bra.|The big kitchen is good.|stora|stor`}]},
{name:"Joining sentences",parts:[
{t:"And, but, or",p:"The word order after these does not change.",rows:`och||and
men||but
eller||or`,ex:`Jag är trött _____ glad.|I am tired but happy.|men
Vill du ha kaffe _____ te?|Do you want coffee or tea?|eller
Jag köper bröd _____ ost.|I am buying bread and cheese.|och`},
{t:"Because, if, that",p:"After these words, inte comes before the verb.",rows:`Jag är hemma eftersom jag är sjuk.||I am at home because I am ill.
Jag vet att han inte kommer.||I know that he is not coming.
Ring om du inte förstår.||Call if you do not understand.`,ex:`Jag äter _____ jag är hungrig.|I am eating because I am hungry.|eftersom
Ring mig _____ du är sen.|Call me if you are late.|om
Jag vet _____ hon bor i Östersund.|I know that she lives in Östersund.|att
=|I know that he does not work.|Jag vet att han inte arbetar.|Use att arbeta.
=|Call if you do not come.|Ring om du inte kommer.|Start with ring.`}]},
{name:"Bigger, better, older",parts:[
{t:"Add are",p:"Most adjectives add are. Än means than.",rows:`billig|billigare|cheaper
snabb|snabbare|faster
varm|varmare|warmer`,ex:`Tåget är _____ än bussen.|The train is faster than the bus.|snabbare|snabb
Den här jackan är _____.|This jacket is cheaper.|billigare|billig
Det är _____ idag.|It is warmer today.|varmare|varm
Bilen är dyrare _____ cykeln.|The car is more expensive than the bicycle.|än`},
{t:"Common irregular forms",p:"Learn these as whole words.",rows:`bra|bättre|better
stor|större|bigger
liten|mindre|smaller
gammal|äldre|older
ung|yngre|younger`,ex:`Min syster är _____ än jag.|My sister is older than me.|äldre|gammal
Köket är _____ än badrummet.|The kitchen is bigger than the bathroom.|större|stor
Filmen är _____ än boken.|The film is better than the book.|bättre|bra
Min bror är _____.|My brother is younger.|yngre|ung`}]},
{name:"Verbs with mig, dig, sig",parts:[
{t:"A matching word after the verb",p:"Some verbs need a word that matches the person. For he, she and they, it is sig.",rows:`jag känner mig||I feel
du känner dig||you feel
hon känner sig||she feels
vi känner oss||we feel`,ex:`Jag lär _____ svenska.|I am learning Swedish.|mig|att lära sig
Hon känner _____ trött.|She feels tired.|sig|att känna sig
Känner du _____ stressad?|Do you feel stressed?|dig|att känna sig
Vi lär _____ många nya ord.|We are learning many new words.|oss|att lära sig`},
{t:"Everyday examples",p:"English often has no extra word here.",rows:`att sätta sig|sätter sig|sit down
att lägga sig|lägger sig|go to bed
att skynda sig|skyndar sig|hurry`,ex:`Jag lägger _____ klockan tio.|I go to bed at ten o'clock.|mig|att lägga sig
Han sätter _____ här.|He sits down here.|sig|att sätta sig
Vi måste skynda _____.|We must hurry.|oss|att skynda sig`}]},
{name:"Sin, sitt, sina",parts:[
{t:"His own, her own, their own",p:"These point back to the person doing the action. They match the noun, like min, mitt and mina.",rows:`Hon ringer sin bror.||She is calling her own brother.
Hon ringer hennes bror.||She is calling another woman's brother.`,ex:`Hon ringer _____ bror.|She is calling her own brother.|sin|en bror
Han säljer _____ hus.|He is selling his own house.|sitt|ett hus
De hämtar _____ barn.|They are picking up their own children.|sina|flera barn
Erik läser _____ bok.|Erik is reading his own book.|sin|en bok`},
{t:"Not with the person doing the action",p:"At the start of a sentence like these, use hans, hennes or deras.",rows:`Hennes bror bor här.||Her brother lives here.
Hans jobb är bra.||His job is good.`,ex:`_____ bror bor i Halmstad.|Her brother lives in Halmstad.|Hennes
_____ hus är stort.|His house is big.|Hans
Hon hjälper _____ syster.|She is helping her own sister.|sin|en syster`}]},
{name:"Asking and telling",parts:[
{t:"Short commands",p:"Verbs with ar keep the a. Most other verbs drop it.",rows:`att vänta|vänta!|wait
att titta|titta!|look
att ringa|ring!|call
att läsa|läs!|read`,ex:`_____ här!|Wait here!|Vänta|att vänta
_____ mig imorgon!|Call me tomorrow!|Ring|att ringa
_____ nästa sida.|Read the next page.|Läs|att läsa
_____ på mig!|Look at me!|Titta|att titta`},
{t:"Polite requests",p:"There is no single word for please. Use tack, or start with one of these.",rows:`Kan du hjälpa mig?||Can you help me?
Skulle du kunna hjälpa mig?||Could you help me?
Jag skulle vilja boka ett bord.||I would like to book a table.`,ex:`_____ du kunna hjälpa mig?|Could you help me?|Skulle
Jag skulle _____ boka ett rum.|I would like to book a room.|vilja
Ett glas vatten, _____.|A glass of water, please.|tack`}]},
{name:"By, over, through, towards",parts:[
{t:"Where something is",p:"Vid means by or at. Runt means around, and utanför means outside.",rows:`vid havet||by the sea
över bordet||over the table
utanför huset||outside the house
runt sjön||around the lake`,ex:`Vi sitter _____ bordet.|We are sitting at the table.|vid
Lampan hänger _____ bordet.|The lamp is hanging over the table.|över
Bilen står _____ huset.|The car is outside the house.|utanför
Det finns träd _____ sjön.|There are trees around the lake.|runt`},
{t:"Moving somewhere",p:"Genom means through, mot means towards and längs means along.",rows:`genom skogen||through the forest
mot stationen||towards the station
längs vägen||along the road`,ex:`Vi går _____ skogen.|We are walking through the forest.|genom
Bussen kör _____ stationen.|The bus is driving towards the station.|mot
Hon cyklar _____ vägen.|She is cycling along the road.|längs`}]},
{name:"Before, during, since, ago",parts:[
{t:"Before, during, after, since",p:"Under means under a thing, but during when it comes before a time or an event.",rows:`före mötet||before the meeting
under mötet||during the meeting
efter mötet||after the meeting
sedan måndag||since Monday`,ex:`Vi äter _____ mötet.|We eat before the meeting.|före
Du får inte prata _____ provet.|You must not talk during the test.|under
Vi ses _____ jobbet.|See you after work.|efter
Hon har varit sjuk _____ måndag.|She has been ill since Monday.|sedan`},
{t:"In, for and ago",p:"Om points forward in time. För and sedan go on each side of a time that has passed.",rows:`om tio minuter||in ten minutes
i tre år||for three years
för två år sedan||two years ago`,ex:`Bussen går _____ tio minuter.|The bus leaves in ten minutes.|om
Vi har bott här _____ tre år.|We have lived here for three years.|i
Jag flyttade hit för två år _____.|I moved here two years ago.|sedan
Hon ringde _____ en timme sedan.|She called an hour ago.|för`}]},
{name:"Some, any, no",parts:[
{t:"Some and any",p:"Någon goes with en words, något with ett words and några with the plural. Någon also means someone, and något means something.",rows:`någon buss||some bus, any bus
något hotell||some hotel, any hotel
några bussar||some buses, any buses`,ex:`Finns det _____ hotell här?|Is there any hotel here?|något|ett hotell
Har du _____ frågor?|Do you have any questions?|några|flera frågor
_____ ringer.|Someone is calling.|Någon
Vill du ha _____ att dricka?|Do you want something to drink?|något`},
{t:"No and nobody",p:"Ingen, inget and inga follow the same pattern. Ingen also means nobody.",rows:`ingen bil||no car
inget jobb||no job
inga pengar||no money`,ex:`Jag har _____ bil.|I have no car.|ingen|en bil
Han har _____ jobb.|He has no job.|inget|ett jobb
Vi har _____ pengar.|We have no money.|inga|pengar
_____ vet.|Nobody knows.|Ingen`}]},
{name:"Every, whole, both, other",parts:[
{t:"Every, whole, all, both",p:"Varje is followed by one thing. Hela and båda are followed by the form that means the.",rows:`varje dag||every day
hela dagen||the whole day
alla barn||all children
båda bilarna||both cars`,ex:`Hon tränar _____ dag.|She exercises every day.|varje
Det regnar _____ dagen.|It is raining the whole day.|hela
_____ barn behöver sova.|All children need to sleep.|Alla
_____ bilarna är röda.|Both cars are red.|Båda`},
{t:"Another and other",p:"Use annan with en words and annat with ett words. Andra is the plural.",rows:`en annan bil||another car
ett annat hotell||another hotel
andra hotell||other hotels`,ex:`Har ni en _____ färg?|Do you have another colour?|annan|en färg
Vi söker ett _____ hotell.|We are looking for another hotel.|annat|ett hotell
_____ människor tycker om vintern.|Other people like winter.|Andra|människor`}]},
{name:"This and that",parts:[
{t:"This and these",p:"Swedish uses two words and keeps the ending on the noun.",rows:`den här bilen||this car
det här huset||this house
de här bilarna||these cars`,ex:`_____ här boken är bra.|This book is good.|Den|en bok
_____ här kontoret är stort.|This office is big.|Det|ett kontor
_____ här skorna är dyra.|These shoes are expensive.|De|skorna
Vad kostar den _____ jackan?|What does this jacket cost?|här`},
{t:"That and those",p:"Change här to där.",rows:`den där bilen||that car
det där huset||that house
de där bilarna||those cars`,ex:`Vem är den _____ mannen?|Who is that man?|där
_____ där huset är gammalt.|That house is old.|Det|ett hus
_____ där böckerna är mina.|Those books are mine.|De|böckerna`}]},
{name:"Much, many, more, few",parts:[
{t:"Count it or not",p:"Use mycket and lite for things you do not count. Use många and få for things you count.",rows:`mycket vatten||a lot of water
lite vatten||a little water
många bilar||many cars
få bilar||few cars`,ex:`Jag dricker _____ vatten.|I drink a lot of water.|mycket
Hon har _____ vänner.|She has many friends.|många
Kan jag få _____ mjölk?|Can I have a little milk?|lite
_____ människor bor här.|Few people live here.|Få`},
{t:"More and most",p:"Mer and mest go with things you do not count. Fler and flest go with things you count.",rows:`mer tid||more time
mest tid||the most time
fler frågor||more questions
flest frågor||the most questions`,ex:`Vi behöver _____ tid.|We need more time.|mer
Har du _____ frågor?|Do you have more questions?|fler
Erik har _____ böcker.|Erik has the most books.|flest`}]},
{name:"Here, there, home",parts:[
{t:"Being there or going there",p:"Many place words have two forms. The first is for being somewhere. The second is for moving there.",rows:`här|hit|here
där|dit|there
hemma|hem|home`,ex:`Jag är _____ idag.|I am at home today.|hemma
Jag går _____ nu.|I am going home now.|hem
Vi bor _____.|We live here.|här
Kan du komma _____?|Can you come here?|hit
Jag åker _____ imorgon.|I am going there tomorrow.|dit`},
{t:"In, out, up, down",p:"The same pattern works for these words.",rows:`inne|in|inside, in
ute|ut|outside, out
uppe|upp|up
nere|ner|down`,ex:`Barnen är _____.|The children are outside.|ute
Vi går _____ ikväll.|We are going out this evening.|ut
Det regnar. Vi går _____.|It is raining. We are going in.|in`}]},
{name:"When, until, although",parts:[
{t:"Joining two actions",p:"These words join two sentences. After them, inte comes before the verb.",rows:`när jag kommer hem||when I get home
innan jag går||before I leave
tills du kommer||until you come
medan du läser||while you read`,ex:`Ring mig _____ du kommer hem.|Call me when you get home.|när
Jag äter _____ jag går.|I eat before I leave.|innan
Vi väntar _____ du kommer.|We will wait until you come.|tills
Jag lagar mat _____ du läser.|I cook while you read.|medan`},
{t:"Although and therefore",p:"After därför, the verb comes before the person.",rows:`Jag går ut trots att det regnar.||I am going out although it is raining.
Det regnar. Därför stannar jag hemma.||It is raining. Therefore I am staying at home.`,ex:`Hon arbetar _____ hon är sjuk.|She is working although she is ill.|trots att
Jag är trött. _____ går jag hem.|I am tired. Therefore I am going home.|Därför
=|It is cold. Therefore we are staying at home.|Det är kallt. Därför stannar vi hemma.|Use att stanna.`}]},
{name:"Both, either, neither",parts:[
{t:"Words that work in pairs",p:"The second word depends on the first.",rows:`både kaffe och te||both coffee and tea
antingen kaffe eller te||either coffee or tea
varken kaffe eller te||neither coffee nor tea`,ex:`Jag dricker _____ kaffe och te.|I drink both coffee and tea.|både
Vi åker _____ idag eller imorgon.|We are leaving either today or tomorrow.|antingen
Han äter _____ kött eller fisk.|He eats neither meat nor fish.|varken
Hon talar både svenska _____ engelska.|She speaks both Swedish and English.|och`},
{t:"Also, only, even",p:"These usually come straight after the verb. Till och med means even.",rows:`Jag talar också engelska.||I also speak English.
Jag har bara en fråga.||I have only one question.
Till och med barnen är trötta.||Even the children are tired.`,ex:`Jag talar _____ svenska.|I also speak Swedish.|också
Vi har _____ tio minuter.|We have only ten minutes.|bara
Till och _____ läraren är trött.|Even the teacher is tired.|med`}]},
{name:"Gärna, nog, ju",parts:[
{t:"What you like to do",p:"Gärna shows that you like doing something. Hellre means rather, and helst means most of all.",rows:`Jag läser gärna.||I like reading.
Jag dricker hellre te.||I would rather drink tea.
Jag åker helst tåg.||I prefer to go by train.`,ex:`Jag simmar _____.|I like swimming.|gärna
Vi stannar _____ hemma.|We would rather stay at home.|hellre
Jag arbetar _____ på morgonen.|I prefer to work in the morning.|helst`},
{t:"How sure you are",p:"Nog means probably. Ju shows that the listener already knows.",rows:`Hon kommer nog.||She is probably coming.
Det är ju söndag.||It is Sunday, as you know.
Det är verkligen bra.||It is really good.`,ex:`Det blir _____ regn.|There will probably be rain.|nog
Det är _____ måndag idag.|It is Monday today, as you know.|ju
Maten är _____ god.|The food is really good.|verkligen`}]},
{name:"Som: who, which, that",parts:[
{t:"One word for all three",p:"Som means who, which and that. It never changes.",rows:`en kollega som heter Anna||a colleague who is called Anna
ett hus som är gammalt||a house that is old`,ex:`Jag har en vän _____ bor i Linköping.|I have a friend who lives in Linköping.|som
=|I have a colleague who is called Anna.|Jag har en kollega som heter Anna.|Use att heta.
=|She has a job that is difficult.|Hon har ett jobb som är svårt.|Use att vara.`},
{t:"When som can be left out",p:"You can leave it out when a new person follows it.",rows:`Boken som jag läser är bra.||The book that I am reading is good.
Boken jag läser är bra.||The book I am reading is good.`,ex:`Filmen som vi _____ var bra.|The film that we saw was good.|såg|att se
Huset _____ de köpte är stort.|The house that they bought is big.|som`}]},
{name:"Dates and clock times",parts:[
{t:"First, second, third",p:"Use these for dates and for order.",rows:`första||first
andra||second
tredje||third
fjärde||fourth
femte||fifth`,ex:`Idag är det den _____ maj.|Today is the first of May.|första
Det är min _____ dag på jobbet.|It is my second day at work.|andra
Mötet är den _____ mars.|The meeting is on the third of March.|tredje
Kursen börjar den _____ juni.|The course starts on the fifth of June.|femte`},
{t:"Half and quarter",p:"Halv tre means half past two. It counts towards the next hour.",rows:`halv tre||half past two
kvart över tre||quarter past three
kvart i tre||quarter to three`,ex:`Klockan är _____ tre.|It is half past two.|halv
Vi ses kvart _____ tre.|See you at quarter past three.|över
Bussen går kvart _____ tre.|The bus leaves at quarter to three.|i`}]},
{name:"With, for, about, of",parts:[
{t:"Common uses",p:"Med means with, and by for transport. Av means of or by.",rows:`med Anna||with Anna
med tåg||by train
för mig||for me, to me
om Sverige||about Sweden
en av dem||one of them`,ex:`Jag åker _____ tåg.|I go by train.|med
Boken handlar _____ Sverige.|The book is about Sweden.|om
Hon är en _____ mina vänner.|She is one of my friends.|av
Det är viktigt _____ mig.|It is important to me.|för`},
{t:"Fixed pairs",p:"Some words always take the same small word.",rows:`vänta på||wait for
lyssna på||listen to
fråga om||ask about
intresserad av||interested in`,ex:`Vi väntar _____ bussen.|We are waiting for the bus.|på
Hon frågar _____ hyran.|She is asking about the rent.|om
Jag är intresserad _____ jobbet.|I am interested in the job.|av`}]},
{name:"Usually, may, should",parts:[
{t:"More verbs before a verb",p:"Like kan and vill, these are followed by the basic form without att.",rows:`Jag brukar cykla.||I usually cycle.
Du får gå nu.||You may go now.
Du bör vila.||You should rest.`,ex:`Jag _____ äta klockan sex.|I usually eat at six o'clock.|brukar
Du _____ låna min cykel.|You may borrow my bicycle.|får
Du _____ träffa en läkare.|You should see a doctor.|bör`},
{t:"Must not and need not",p:"Får inte means must not. Behöver inte means do not need to.",rows:`Du får inte röka här.||You must not smoke here.
Du behöver inte vänta.||You do not need to wait.`,ex:`Du får inte _____ här.|You must not park here.|parkera|att parkera
Vi _____ inte vänta.|We do not need to wait.|behöver
Du _____ inte röka här.|You must not smoke here.|får`}]},
{name:"I, you, he, she, we",parts:[
{t:"One person",p:"Du is for one person. Den and det both mean it: den for en words and det for ett words.",rows:`jag||I
du||you
han||he
hon||she
den, det||it`,ex:`_____ heter Anna.|I am called Anna.|Jag
Vad heter _____?|What is your name?|du
_____ är min bror.|He is my brother.|Han
_____ är min syster.|She is my sister.|Hon`},
{t:"More than one person",p:"Ni is for several people. De is written de but usually said dom.",rows:`vi||we
ni||you, several people
de||they`,ex:`_____ bor här.|We live here.|Vi
Bor _____ här, Anna och Erik?|Do you live here, Anna and Erik?|ni
_____ är mina vänner.|They are my friends.|De
Sara är här. _____ är glad.|Sara is here. She is happy.|Hon`}]},
{name:"Past or have done",parts:[
{t:"When the time is finished",p:"Use the simple past with igår, förra veckan and other finished times.",rows:`Jag arbetade igår.||I worked yesterday.
Vi bodde där förra året.||We lived there last year.`,ex:`Hon _____ mig igår.|She called me yesterday.|ringde|att ringa
Vi _____ en film i fredags.|We saw a film last Friday.|såg|att se
Jag _____ sjuk förra veckan.|I was ill last week.|var|att vara
De _____ huset för två år sedan.|They bought the house two years ago.|köpte|att köpa`},
{t:"When it still matters",p:"Use har when the exact time is not said, or when it is still going on.",rows:`Jag har arbetat här i två år.||I have worked here for two years.
Har du sett filmen?||Have you seen the film?`,ex:`Jag har _____ här i två år.|I have lived here for two years.|bott|att bo
Har du _____ i Visby?|Have you been to Visby?|varit|att vara
Vi har redan _____.|We have already eaten.|ätit|att äta`}]},
{name:"Had done",parts:[
{t:"One step further back",p:"Hade and the har form show what came before something else in the past.",rows:`Tåget hade gått.||The train had left.
Jag hade glömt väskan.||I had forgotten the bag.
Hon hade redan ätit.||She had already eaten.`,ex:`Bussen _____ redan gått.|The bus had already left.|hade
Vi hade _____ biljetterna.|We had bought the tickets.|köpt|att köpa
Jag hade _____ mina nycklar.|I had forgotten my keys.|glömt|att glömma
När jag kom hade de _____.|When I arrived they had eaten.|ätit|att äta`}]},
{name:"Talking about the future",parts:[
{t:"Three ways",p:"Ska is a plan. Tänker is an intention. Kommer att is a prediction.",rows:`Jag ska flytta i maj.||I am going to move in May.
Jag tänker söka jobbet.||I intend to apply for the job.
Det kommer att regna.||It is going to rain.`,ex:`Vi _____ träffas på fredag.|We are going to meet on Friday.|ska
Hon _____ sluta röka.|She intends to stop smoking.|tänker
Det _____ att bli kallt.|It is going to be cold.|kommer
Priserna kommer _____ öka.|The prices are going to increase.|att`},
{t:"The present also works",p:"With a time word, the present is often enough.",rows:`Jag reser imorgon.||I am travelling tomorrow.
Mötet börjar på måndag.||The meeting starts on Monday.`,ex:`Tåget _____ klockan nio imorgon.|The train leaves at nine o'clock tomorrow.|går|att gå
Vi _____ på lördag.|We are moving on Saturday.|flyttar|att flytta`}]},
{name:"She says that, he asks if",parts:[
{t:"Reporting what someone says",p:"Use att for a statement and om for a yes or no question.",rows:`Hon säger att hon är sjuk.||She says that she is ill.
Han frågar om du kommer.||He asks if you are coming.`,ex:`Erik säger _____ han är sen.|Erik says that he is late.|att
Hon frågar _____ vi har tid.|She asks if we have time.|om
Vet du _____ affären är öppen?|Do you know if the shop is open?|om`},
{t:"Reporting a question word",p:"The question word stays, but the person comes before the verb.",rows:`Var bor hon?||Where does she live?
Jag vet inte var hon bor.||I do not know where she lives.`,ex:`Jag vet inte _____ han heter.|I do not know what he is called.|vad
Vet du _____ tåget går?|Do you know when the train leaves?|när
=|I do not know where he lives.|Jag vet inte var han bor.|Use att bo.`}]},
{name:"Turn on, turn off, get up",parts:[
{t:"Verb and small word together",p:"The small word changes the meaning and is spoken with stress.",rows:`att sätta på|sätter på|turn on
att stänga av|stänger av|turn off
att gå upp|går upp|get up
att komma ihåg|kommer ihåg|remember`,ex:`Kan du stänga _____ datorn?|Can you turn off the computer?|av
Jag går _____ klockan sju.|I get up at seven o'clock.|upp
Kan du sätta _____ lampan?|Can you turn on the lamp?|på
Kommer du _____ hennes namn?|Do you remember her name?|ihåg`},
{t:"More useful pairs",p:"Inte and the person come between the verb and the small word.",rows:`att fylla i|fyller i|fill in
att slänga bort|slänger bort|throw away
att tycka om|tycker om|like
Jag tycker inte om fisk.||I do not like fish.`,ex:`Du måste fylla _____ blanketten.|You must fill in the form.|i
Jag tycker inte _____ kaffe.|I do not like coffee.|om
Vi slänger _____ gamla papper.|We throw away old papers.|bort`}]},
{name:"Is sold, is closed",parts:[
{t:"Adding s to the verb",p:"The s form is common on signs and in news. It tells what is done, not who does it.",rows:`Huset säljs.||The house is being sold.
Affären stängs klockan sex.||The shop is closed at six o'clock.
Skolan byggdes förra året.||The school was built last year.`,ex:`Dörren _____ klockan sju.|The door is opened at seven o'clock.|öppnas|öppnar
Boken _____ i alla affärer.|The book is sold in all shops.|säljs|säljer
Huset _____ förra året.|The house was built last year.|byggdes|byggde
Maten _____ av Erik.|The food is cooked by Erik.|lagas|lagar`}]},
{name:"Slow and slowly",parts:[
{t:"Add t to say how",p:"To describe how something is done, use the t form of the adjective.",rows:`snabb|snabbt|quickly
långsam|långsamt|slowly
vacker|vackert|beautifully`,ex:`Tåget går _____.|The train is going slowly.|långsamt|långsam
Hon springer _____.|She runs quickly.|snabbt|snabb
Han sjunger _____.|He sings beautifully.|vackert|vacker
Kan du tala _____?|Can you speak clearly?|tydligt|tydlig`},
{t:"Bra and dåligt",p:"Bra means both good and well. Dåligt means badly.",rows:`Hon sjunger bra.||She sings well.
Jag sover dåligt.||I sleep badly.`,ex:`Han talar svenska _____.|He speaks Swedish well.|bra
Vi spelade _____ idag.|We played badly today.|dåligt|dålig`}]},
{name:"The biggest, the best",parts:[
{t:"Most of all",p:"Add ast to most adjectives. Before a noun with den, det or de, the ending is aste or sta.",rows:`billig|billigast|cheapest
stor|störst|biggest
bra|bäst|best
liten|minst|smallest`,ex:`Den här jackan är _____.|This jacket is cheapest.|billigast|billig
Vilket hus är _____?|Which house is biggest?|störst|stor
Det är den _____ filmen.|It is the best film.|bästa|bäst
Det är det _____ rummet.|It is the smallest room.|minsta|minst`}]},
{name:"Man, en, each other",parts:[
{t:"Man means people in general",p:"English often says you or they here. Man is always followed by the normal verb form.",rows:`Man får inte röka här.||You must not smoke here.
I Sverige dricker man mycket kaffe.||In Sweden people drink a lot of coffee.`,ex:`_____ får inte parkera här.|You must not park here.|Man
Hur säger _____ det på svenska?|How do you say that in Swedish?|man
Här kan man _____.|You can swim here.|bada|att bada`},
{t:"Varandra means each other",p:"It never changes.",rows:`De hjälper varandra.||They help each other.
Vi känner varandra.||We know each other.`,ex:`Vi ringer _____ varje dag.|We call each other every day.|varandra
De älskar _____.|They love each other.|varandra`}]},
{name:"Would, could, if",parts:[
{t:"Advice and wishes",p:"Borde means ought to. Skulle vilja is a polite way to say what you want.",rows:`Du borde vila.||You ought to rest.
Jag skulle vilja resa.||I would like to travel.
Vi skulle kunna träffas.||We could meet.`,ex:`Du _____ träffa en läkare.|You ought to see a doctor.|borde
Jag skulle _____ ha ett glas vatten.|I would like to have a glass of water.|vilja
Vi _____ kunna äta ute.|We could eat out.|skulle`},
{t:"If something happens",p:"When the om part comes first, the next part starts with the verb.",rows:`Om det regnar stannar vi hemma.||If it rains we will stay at home.
Vi stannar hemma om det regnar.||We will stay at home if it rains.`,ex:`_____ jag hinner kommer jag.|If I have time I will come.|Om
=|If it rains we will take the bus.|Om det regnar tar vi bussen.|Start with om. Use att ta.`}]},
{name:"Where inte goes",parts:[
{t:"In a main sentence",p:"Inte, alltid, aldrig and ofta come after the first verb.",rows:`Jag kan inte komma.||I cannot come.
Hon har aldrig rökt.||She has never smoked.`,ex:`=|He cannot swim.|Han kan inte simma.|Use att simma.
=|We always eat at six o'clock.|Vi äter alltid klockan sex.|Use att äta.`},
{t:"After att, om, som and eftersom",p:"Here the same words come before the verb.",rows:`Hon säger att hon inte kan komma.||She says that she cannot come.
Jag är trött eftersom jag alltid arbetar.||I am tired because I always work.`,ex:`=|He says that he cannot swim.|Han säger att han inte kan simma.|Start with han säger.
=|I know that she never drinks coffee.|Jag vet att hon aldrig dricker kaffe.|Start with jag vet.`}]},
{name:"Last Monday, next summer",parts:[
{t:"Last and next",p:"I and an s point back to the last one. På points to the coming day.",rows:`i måndags||last Monday
på måndag||on Monday, this coming Monday
i somras||last summer
i sommar||this summer`,ex:`Vi träffades _____ måndags.|We met last Monday.|i
Vi ses _____ måndag.|See you on Monday.|på
I _____ var vi i Visby.|Last summer we were in Visby.|somras
I _____ ska vi till Kiruna.|This summer we are going to Kiruna.|sommar`},
{t:"Förra and nästa",p:"These work with weeks, months and years.",rows:`förra veckan||last week
nästa vecka||next week
förra året||last year
nästa år||next year`,ex:`_____ veckan var jag ledig.|Last week I was off work.|Förra
Vi flyttar _____ år.|We are moving next year.|nästa`}]}
];

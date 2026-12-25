// Vocabulary, one word per line. Most themes have eight words. Add new themes at the end.
// word | English | sentence, {target form} | English sentence | other accepted words
window.WORDS={
"Meeting people":`hej|hello|{Hej}, hur mår du?|Hello, how are you?|hallå
jag heter|my name is|{Jag heter} Erik.|My name is Erik.
att bo|to live (in a place)|Jag {bor} i Falun.|I live in Falun.
att komma från|to come from|Jag {kommer från} Norge.|I come from Norway.
ett namn|a name|Vad är ditt {namn}?|What is your name?
att tala|to speak|Jag {talar} lite svenska.|I speak a little Swedish.|att prata
en vän|a friend|Hon är min {vän}.|She is my friend.|en kompis
tack|thank you|{Tack}, jag mår bra.|Thank you, I am well.`,
"At the café":`kaffe|coffee|Jag vill ha {kaffe}.|I want coffee.
ett te|a tea|Hon dricker {te}.|She drinks tea.
en bulle|a bun|Jag köper en {bulle}.|I am buying a bun.
vatten|water|Kan jag få lite {vatten}?|Can I have some water?
att kosta|to cost|Vad {kostar} det?|What does it cost?
att betala|to pay|Jag vill {betala} med kort.|I want to pay by card.
en nota|a bill (at a café)|Kan vi få {notan}?|Can we have the bill?
varsågod|here you are|{Varsågod}, här är ditt te.|Here you are, here is your tea.`,
"First day at work":`ett jobb|a job|Jag har ett nytt {jobb}.|I have a new job.|ett arbete
att arbeta|to work|Jag {arbetar} på ett kontor.|I work at an office.|att jobba
en kollega|a colleague|Han är min {kollega}.|He is my colleague.
en chef|a manager|Vem är din {chef}?|Who is your manager?
ett kontor|an office|{Kontoret} är stort.|The office is big.
en dator|a computer|Var är min {dator}?|Where is my computer?
att hjälpa|to help|Kan du {hjälpa} mig?|Can you help me?
en fråga|a question|Jag har en {fråga}.|I have a question.`,
"Time and meetings":`ett möte|a meeting|Vi har ett {möte} på måndag.|We have a meeting on Monday.
en timme|an hour|Mötet tar en {timme}.|The meeting takes one hour.
idag|today|Jag är ledig {idag}.|I am off work today.
imorgon|tomorrow|Vi ses {imorgon}!|See you tomorrow!
när|when|{När} börjar mötet?|When does the meeting start?
klockan|the clock (for telling time)|Vi ses {klockan} tre.|See you at three o'clock.
en vecka|a week|Jag börjar nästa {vecka}.|I start next week.
sen|late|Förlåt, jag är {sen}.|Sorry, I am late.|försenad`,
"Getting around":`en buss|a bus|{Bussen} går klockan åtta.|The bus leaves at eight o'clock.
ett tåg|a train|Jag tar {tåget} till Sundsvall.|I am taking the train to Sundsvall.
en station|a station|Var ligger {stationen}?|Where is the station?
en biljett|a ticket|Jag behöver en {biljett}.|I need a ticket.
vänster|left (direction)|Gå till {vänster}.|Go to the left.
höger|right (direction)|Affären ligger till {höger}.|The shop is on the right.
nära|near|Jag bor {nära} stationen.|I live near the station.
att åka|to go (by vehicle)|Vi {åker} till Visby.|We are going to Visby.`,
"A job interview":`en erfarenhet|an experience|Jag har {erfarenhet} från en skola.|I have experience from a school.
en utbildning|an education|Berätta om din {utbildning}.|Tell me about your education.
att söka|to apply for|Jag {söker} jobbet.|I am applying for the job.
att lära sig|to learn|Jag {lär mig} svenska.|I am learning Swedish.
att börja|to begin|När kan du {börja}?|When can you begin?
ett språk|a language|Jag talar tre {språk}.|I speak three languages.
noggrann|thorough|Jag är {noggrann}.|I am thorough.
en lön|a salary|Vad är {lönen}?|What is the salary?`,
"Family":`en mamma|a mum|Min {mamma} bor i Karlstad.|My mum lives in Karlstad.
en pappa|a dad|Hennes {pappa} är läkare.|Her dad is a doctor.
ett barn|a child|De har två {barn}.|They have two children.
en bror|a brother|Min {bror} heter Johan.|My brother is called Johan.
en syster|a sister|Har du en {syster}?|Do you have a sister?
en familj|a family|Min {familj} är liten.|My family is small.
gift|married|Är du {gift}?|Are you married?
en sambo|a live-in partner|Jag bor med min {sambo}.|I live with my partner.`,
"Food shopping":`en affär|a shop|{Affären} stänger klockan sex.|The shop closes at six o'clock.|en butik
bröd|bread|Vi behöver {bröd}.|We need bread.
mjölk|milk|Vill du ha {mjölk} i kaffet?|Do you want milk in your coffee?
ett äpple|an apple|Jag äter ett {äpple}.|I am eating an apple.
ost|cheese|Jag köper {ost} och bröd.|I am buying cheese and bread.
en påse|a bag (at the checkout)|Vill du ha en {påse}?|Do you want a bag?
dyr|expensive|Den är för {dyr}.|It is too expensive.
billig|cheap|Har ni en {billig} jacka?|Do you have a cheap jacket?`,
"At home":`en lägenhet|an apartment|Vi har en ny {lägenhet}.|We have a new apartment.
ett kök|a kitchen|{Köket} är litet.|The kitchen is small.
ett rum|a room|Lägenheten har två {rum}.|The apartment has two rooms.
en säng|a bed|Jag behöver en ny {säng}.|I need a new bed.
en nyckel|a key|Var är min {nyckel}?|Where is my key?
att sova|to sleep|Barnen {sover} nu.|The children are sleeping now.
att städa|to clean|Vi {städar} på lördag.|We are cleaning on Saturday.
en hyra|a rent (for a home)|{Hyran} är hög.|The rent is high.`,
"A normal day":`att vakna|to wake up|Jag {vaknar} klockan sju.|I wake up at seven o'clock.
att äta|to eat|Vi {äter} klockan sex.|We eat at six o'clock.
en frukost|a breakfast|{Frukosten} är klar.|Breakfast is ready.
en lunch|a lunch|När har du {lunch}?|When do you have lunch?
en middag|a dinner|Han lagar {middag}.|He is cooking dinner.
att dricka|to drink|Vad vill du {dricka}?|What do you want to drink?
att läsa|to read|Jag {läser} en bok.|I am reading a book.
trött|tired|Är du {trött}?|Are you tired?`,
"The weather":`måndag|Monday|Kontoret är stängt på {måndag}.|The office is closed on Monday.
fredag|Friday|Vi slutar tidigt på {fredag}.|We finish early on Friday.
en helg|a weekend|Vad gör du i {helgen}?|What are you doing this weekend?
väder|weather|Det är fint {väder} idag.|The weather is nice today.
att regna|to rain|Det {regnar} mycket.|It is raining a lot.
en sol|a sun|{Solen} skiner.|The sun is shining.
kall|cold|Det är {kallt} ute.|It is cold outside.
varm|warm|Vattnet är {varmt}.|The water is warm.
molnig|cloudy|Det är {molnigt} idag.|It is cloudy today.
en grad|a degree|Det är tio {grader} ute.|It is ten degrees outside.
en storm|a storm|{Stormen} kommer ikväll.|The storm is coming this evening.`,
"At the doctor":`en läkare|a doctor|Jag vill träffa en {läkare}.|I want to see a doctor.|en doktor
sjuk|ill|Hon är {sjuk} idag.|She is ill today.
ett huvud|a head|Jag har ont i {huvudet}.|My head hurts.
en mage|a stomach|Han har ont i {magen}.|His stomach hurts.
ett apotek|a pharmacy|Finns det ett {apotek} här?|Is there a pharmacy here?
en medicin|a medicine|Jag tar min {medicin}.|I take my medicine.
frisk|healthy (not ill)|Nu är jag {frisk}.|Now I am healthy.
att må|to feel (health)|Hur {mår} du idag?|How are you feeling today?`,
"Emails and calls":`att skriva|to write|Jag {skriver} ett mejl.|I am writing an email.
ett mejl|an email|Tack för ditt {mejl}.|Thank you for your email.
att ringa|to call (by phone)|Kan du {ringa} mig?|Can you call me?
en telefon|a phone|Min {telefon} är gammal.|My phone is old.
att svara|to answer|Hon {svarar} inte.|She is not answering.
att skicka|to send|Jag {skickar} filen idag.|I am sending the file today.
ett svar|an answer|Jag väntar på ett {svar}.|I am waiting for an answer.
viktig|important|Mötet är {viktigt}.|The meeting is important.`,
"Working together":`att förstå|to understand|Jag {förstår} inte.|I do not understand.
att veta|to know (a fact)|Jag {vet} inte.|I do not know.
att visa|to show|Kan du {visa} mig?|Can you show me?
att behöva|to need|Vi {behöver} mer tid.|We need more time.
klar|finished, ready|Är du {klar}?|Are you finished?|färdig
en rapport|a report|Jag läser {rapporten}.|I am reading the report.
ett problem|a problem|Vi har ett {problem}.|We have a problem.
en lösning|a solution|Vi söker en {lösning}.|We are looking for a solution.`,
"Small talk":`att tycka om|to like|Jag {tycker om} musik.|I like music.|att gilla
att göra|to do|Vad {gör} du?|What are you doing?
kul|fun|Det var {kul}!|That was fun!|roligt
kanske|maybe|{Kanske} imorgon.|Maybe tomorrow.
en semester|a holiday (from work)|Vi har {semester} i juli.|We are on holiday in July.
att resa|to travel|Vi {reser} till Island.|We are travelling to Iceland.
ofta|often|Jag lagar {ofta} mat.|I often cook.
alltid|always|Hon är {alltid} glad.|She is always happy.`,
"In town":`en gata|a street|Vi bor på samma {gata}.|We live on the same street.
ett torg|a square (in a town)|Vi ses på {torget}.|See you at the square.
ett hotell|a hotel|{Hotellet} ligger vid stationen.|The hotel is by the station.
ett bibliotek|a library|{Biblioteket} är öppet.|The library is open.
en skola|a school|{Skolan} är nära.|The school is near.
öppen|open|Är affären {öppen}?|Is the shop open?
stängd|closed|Banken är {stängd}.|The bank is closed.
rakt fram|straight ahead|Gå {rakt fram}.|Go straight ahead.`,
"Clothes":`en jacka|a jacket|Var är min {jacka}?|Where is my jacket?
en tröja|a sweater|{Tröjan} är varm.|The sweater is warm.
en sko|a shoe|Mina {skor} är blöta.|My shoes are wet.
byxor|trousers|{Byxorna} är för långa.|The trousers are too long.
stor|big|Skorna är för {stora}.|The shoes are too big.
liten|small|Jag har en {liten} väska.|I have a small bag.
svart|black|Hon har en {svart} jacka.|She has a black jacket.
vit|white|Jag vill ha en {vit} tröja.|I want a white sweater.`,
"Money":`ett pris|a price|Vad är {priset}?|What is the price?
pengar|money|Jag har inga {pengar}.|I have no money.
en krona|a krona|Det kostar tjugo {kronor}.|It costs twenty kronor.
ett kvitto|a receipt|Vill du ha {kvittot}?|Do you want the receipt?
ett kort|a card|Tar ni {kort}?|Do you take cards?
en bank|a bank|{Banken} öppnar klockan tio.|The bank opens at ten o'clock.
att spara|to save (money)|Jag {sparar} varje månad.|I save every month.
en månad|a month|Jag börjar om en {månad}.|I start in a month.`,
"Job applications":`en ansökan|an application|Jag skickar min {ansökan} idag.|I am sending my application today.
en intervju|an interview|Jag har en {intervju} på fredag.|I have an interview on Friday.
ett brev|a letter|Jag har fått ett {brev}.|I have received a letter.
en tjänst|a position (at work)|{Tjänsten} är på heltid.|The position is full-time.
en arbetsgivare|an employer|Min {arbetsgivare} är en skola.|My employer is a school.
ett körkort|a driving licence|Har du {körkort}?|Do you have a driving licence?
ett krav|a requirement|Körkort är ett {krav}.|A driving licence is a requirement.
ledig|free, available|Är tjänsten {ledig}?|Is the position available?`,
"Renting a home":`en hyresvärd|a landlord|{Hyresvärden} svarar inte.|The landlord is not answering.
ett kontrakt|a contract|Jag läser {kontraktet}.|I am reading the contract.
ett badrum|a bathroom|{Badrummet} är litet.|The bathroom is small.
en granne|a neighbour|Min {granne} är trevlig.|My neighbour is nice.
att flytta|to move (home)|Vi {flyttar} i maj.|We are moving in May.
en tvättstuga|a laundry room|Var ligger {tvättstugan}?|Where is the laundry room?
en möbel|a piece of furniture|{Möblerna} är gamla.|The furniture is old.
en hiss|a lift (in a building)|{Hissen} fungerar inte.|The lift is not working.`,
"Feelings":`glad|happy|Jag är så {glad}!|I am so happy!
ledsen|sad|Varför är du {ledsen}?|Why are you sad?
arg|angry|Hon är {arg} på mig.|She is angry with me.
orolig|worried|Jag är {orolig} för provet.|I am worried about the test.
rädd|afraid|Han är {rädd} för hundar.|He is afraid of dogs.
nöjd|satisfied|Är du {nöjd} med jobbet?|Are you satisfied with the job?
stressad|stressed|Jag är {stressad} idag.|I am stressed today.
ensam|alone|Jag bor {ensam}.|I live alone.`,
"Opinions":`att tycka|to think (have an opinion)|Vad {tycker} du?|What do you think?
att tro|to believe|Jag {tror} på dig.|I believe in you.
att hålla med|to agree|Jag {håller med} dig.|I agree with you.
rätt|right (correct)|Du har {rätt}.|You are right.
fel|wrong|Det är {fel} adress.|It is the wrong address.
en åsikt|an opinion|Vad är din {åsikt}?|What is your opinion?
svår|difficult|Frågan är {svår}.|The question is difficult.
lätt|easy|Det är inte {lätt}.|It is not easy.|enkel`,
"Skiing":`snö|snow|Det finns mycket {snö}.|There is a lot of snow.
en skida|a ski|Mina {skidor} är nya.|My skis are new.
att åka skidor|to ski|Vi {åker skidor} i Sälen.|We are skiing in Sälen.
en backe|a slope|{Backen} är brant.|The slope is steep.
en lift|a ski lift|{Liften} öppnar klockan nio.|The ski lift opens at nine o'clock.
en hjälm|a helmet|Du måste ha {hjälm}.|You must wear a helmet.
en handske|a glove|Jag har tappat en {handske}.|I have lost a glove.
ett berg|a mountain|{Bergen} är höga.|The mountains are high.`,
"Studying":`en kurs|a course|{Kursen} börjar på måndag.|The course starts on Monday.
ett prov|a test|Vi har {prov} idag.|We have a test today.
en student|a student|Hon är {student} i Uppsala.|She is a student in Uppsala.
en lärare|a teacher|Min {lärare} är bra.|My teacher is good.
en uppgift|a task|{Uppgiften} är svår.|The task is difficult.
att studera|to study|Jag {studerar} på universitetet.|I study at the university.|att plugga
ett ord|a word|Jag förstår inte {ordet}.|I do not understand the word.
att betyda|to mean|Vad {betyder} det här?|What does this mean?`,
"Taking the bus":`en hållplats|a bus stop|Var ligger {hållplatsen}?|Where is the bus stop?|en busshållplats
en förare|a driver|{Föraren} är trevlig.|The driver is nice.|en chaufför
en linje|a line (bus route)|Vilken {linje} ska jag ta?|Which line should I take?
att byta|to change (buses, trains)|Du {byter} buss i Borås.|You change buses in Borås.
att vänta|to wait|Vi {väntar} på bussen.|We are waiting for the bus.
försenad|delayed|Bussen är {försenad}.|The bus is delayed.
en plats|a seat, a place|Är den här {platsen} ledig?|Is this seat free?
nästa|next|Jag går av vid {nästa} hållplats.|I get off at the next stop.`,
"Cycling":`en cykel|a bicycle|Min {cykel} är röd.|My bicycle is red.
att cykla|to cycle|Jag {cyklar} till jobbet.|I cycle to work.
ett lås|a lock|Jag behöver ett nytt {lås}.|I need a new lock.
ett däck|a tyre|Jag måste byta {däck}.|I must change tyres.
en väg|a road, a way|{Vägen} är smal.|The road is narrow.
en lampa|a lamp|{Lampan} fungerar inte.|The lamp is not working.
att stanna|to stop|Du måste {stanna} här.|You must stop here.
snabb|fast|Cykeln är {snabb}.|The bicycle is fast.`,
"At a restaurant":`en meny|a menu|Kan vi få {menyn}?|Can we have the menu?
att beställa|to order|Vi vill {beställa} nu.|We want to order now.
ett bord|a table|Har ni ett {bord} för två?|Do you have a table for two?
en dryck|a drink|Vilken {dryck} vill du ha?|Which drink do you want?
fisk|fish|Jag äter inte {fisk}.|I do not eat fish.
kött|meat|Äter du {kött}?|Do you eat meat?
en soppa|a soup|{Soppan} är god.|The soup is good.
hungrig|hungry|Är du {hungrig}?|Are you hungry?`,
"Cooking":`att laga mat|to cook|Hon {lagar mat} varje dag.|She cooks every day.
en potatis|a potato|Vi behöver tio {potatisar}.|We need ten potatoes.
ett ägg|an egg|Jag kokar två {ägg}.|I am boiling two eggs.
salt|salt|Soppan behöver {salt}.|The soup needs salt.
en kniv|a knife|{Kniven} är vass.|The knife is sharp.
en tallrik|a plate|{Tallriken} är varm.|The plate is warm.
ett glas|a glass|Kan jag få ett {glas} vatten?|Can I have a glass of water?
ett recept|a recipe|Har du ett bra {recept}?|Do you have a good recipe?`,
"Seasons":`en vår|a spring (season)|{Våren} är vacker.|Spring is beautiful.
en sommar|a summer|{Sommaren} är kort.|Summer is short.
en höst|an autumn|{Hösten} är kall.|Autumn is cold.
en vinter|a winter|{Vintern} är lång.|Winter is long.
mörk|dark|Det är {mörkt} ute.|It is dark outside.
ljus|light (not dark)|Rummet är {ljust}.|The room is light.
en vind|a wind|{Vinden} är stark.|The wind is strong.
is|ice|Det är {is} på vägen.|There is ice on the road.`,
"Nature and animals":`en skog|a forest|Vi går i {skogen}.|We are walking in the forest.
en sjö|a lake|{Sjön} är djup.|The lake is deep.
ett hav|a sea|{Havet} är kallt.|The sea is cold.
ett träd|a tree|{Trädet} är gammalt.|The tree is old.
en blomma|a flower|Jag köper {blommor}.|I am buying flowers.
en fågel|a bird|Jag ser en {fågel}.|I see a bird.
en hund|a dog|Har du en {hund}?|Do you have a dog?
en katt|a cat|{Katten} sover.|The cat is sleeping.`,
"Free time":`en bok|a book|{Boken} är intressant.|The book is interesting.
musik|music|Jag lyssnar på {musik}.|I am listening to music.
en film|a film|Vi ser en {film}.|We are watching a film.
att träna|to train, to exercise|Jag {tränar} på gymmet.|I exercise at the gym.
att simma|to swim|Kan du {simma}?|Can you swim?
att springa|to run|Hon {springer} varje morgon.|She runs every morning.
att spela|to play (a game, music)|Han {spelar} fotboll.|He plays football.
en match|a match|{Matchen} börjar snart.|The match starts soon.`,
"Travelling":`ett pass|a passport|Har du ditt {pass}?|Do you have your passport?
ett flyg|a flight|{Flyget} är försenat.|The flight is delayed.
en väska|a bag|Min {väska} är tung.|My bag is heavy.
en karta|a map|Jag tittar på {kartan}.|I am looking at the map.
ett land|a country|Vilket {land} kommer du från?|Which country do you come from?
en resa|a journey|{Resan} tar två timmar.|The journey takes two hours.
att boka|to book|Jag vill {boka} ett rum.|I want to book a room.
att besöka|to visit|Vi {besöker} min bror.|We are visiting my brother.`,
"Computers and phones":`ett lösenord|a password|Jag har glömt mitt {lösenord}.|I have forgotten my password.
en skärm|a screen|{Skärmen} är svart.|The screen is black.
en fil|a file|Kan du öppna {filen}?|Can you open the file?
att ladda ner|to download|Jag {laddar ner} filen.|I am downloading the file.
en sida|a page|Läs nästa {sida}.|Read the next page.
en länk|a link|Klicka på {länken}.|Click on the link.
att fungera|to work (function)|Det {fungerar} inte.|It is not working.
ett meddelande|a message|Jag har fått ett {meddelande}.|I have received a message.`,
"In a meeting":`att sluta|to end|Mötet {slutar} klockan fyra.|The meeting ends at four o'clock.
att diskutera|to discuss|Vi måste {diskutera} planen.|We must discuss the plan.
ett beslut|a decision|Vi behöver ett {beslut}.|We need a decision.
en plan|a plan|Har du en {plan}?|Do you have a plan?
att föreslå|to suggest|Jag {föreslår} fredag.|I suggest Friday.
ett förslag|a suggestion, a proposal|Det är ett bra {förslag}.|It is a good suggestion.
att förklara|to explain|Kan du {förklara} igen?|Can you explain again?
ett projekt|a project|{Projektet} är klart.|The project is finished.`,
"Celebrations":`en födelsedag|a birthday|När är din {födelsedag}?|When is your birthday?
en present|a present|Jag har en {present} till dig.|I have a present for you.
en fest|a party|Vi har {fest} på lördag.|We are having a party on Saturday.
en tårta|a cake|{Tårtan} är god.|The cake is good.
att bjuda in|to invite|Vi vill {bjuda in} dig.|We want to invite you.
att fira|to celebrate|Hur {firar} ni jul?|How do you celebrate Christmas?
jul|Christmas|God {jul}!|Merry Christmas!
grattis|congratulations|{Grattis} till det nya jobbet!|Congratulations on the new job!`,
"The body":`en arm|an arm|Jag har ont i {armen}.|My arm hurts.
ett ben|a leg|Hon har ont i {benet}.|Her leg hurts.
en hand|a hand|Min {hand} är kall.|My hand is cold.
en fot|a foot|Min {fot} gör ont.|My foot hurts.
en rygg|a back|Han har ont i {ryggen}.|His back hurts.
ett öga|an eye|Mina {ögon} är trötta.|My eyes are tired.
en tand|a tooth|Jag borstar {tänderna}.|I am brushing my teeth.
feber|a fever|Barnet har {feber}.|The child has a fever.`,
"Describing people":`snäll|kind|Din chef är {snäll}.|Your manager is kind.
ung|young|Hon är {ung}.|She is young.
gammal|old|Han är inte {gammal}.|He is not old.
lång|tall|Min bror är {lång}.|My brother is tall.
kort|short|Min syster är {kort}.|My sister is short.
ny|new|Vi har en {ny} kollega.|We have a new colleague.
vacker|beautiful|Hon har en {vacker} röst.|She has a beautiful voice.
rolig|funny|Han är {rolig}.|He is funny.`,
"Time words":`nu|now|Jag måste gå {nu}.|I must go now.
igår|yesterday|Jag var hemma {igår}.|I was at home yesterday.
snart|soon|Vi ses {snart}!|See you soon!
redan|already|Jag har {redan} ätit.|I have already eaten.
aldrig|never|Hon dricker {aldrig} kaffe.|She never drinks coffee.
ibland|sometimes|Jag cyklar {ibland}.|I sometimes cycle.
en morgon|a morning|God {morgon}!|Good morning!
en kväll|an evening|Vi ses i {kväll}.|See you this evening.`,
"Around the house":`en dörr|a door|Kan du stänga {dörren}?|Can you close the door?
ett fönster|a window|{Fönstret} är öppet.|The window is open.
en stol|a chair|Det finns fyra {stolar}.|There are four chairs.
ett golv|a floor|{Golvet} är kallt.|The floor is cold.
en vägg|a wall|{Väggarna} är vita.|The walls are white.
att stänga|to close|När {stänger} ni?|When do you close?
att öppna|to open|Jag {öppnar} dörren.|I am opening the door.
att hänga|to hang|Jackan {hänger} på stolen.|The jacket is hanging on the chair.`,
"Getting things done":`att hitta|to find|Jag kan inte {hitta} nyckeln.|I cannot find the key.
att glömma|to forget|Du får inte {glömma} mötet.|You must not forget the meeting.
att lämna|to leave (something)|Jag {lämnar} väskan här.|I am leaving the bag here.
att hämta|to fetch, to pick up|Jag {hämtar} barnen klockan fyra.|I pick up the children at four o'clock.
att köpa|to buy|Var kan jag {köpa} en biljett?|Where can I buy a ticket?
att sälja|to sell|De {säljer} cyklar.|They sell bicycles.
att använda|to use|Får jag {använda} din telefon?|May I use your phone?
att försöka|to try|Jag {försöker} igen.|I am trying again.`,
"Colours and sizes":`röd|red|Min jacka är {röd}.|My jacket is red.
blå|blue|Havet är {blått}.|The sea is blue.
grön|green|Jag har en {grön} tröja.|I have a green sweater.
gul|yellow|Solen är {gul}.|The sun is yellow.
brun|brown|Bordet är {brunt}.|The table is brown.
rund|round|Tårtan är {rund}.|The cake is round.
bred|wide|Vägen är {bred}.|The road is wide.
hög|high|Berget är {högt}.|The mountain is high.`,
"Where things are":`under|under|Katten ligger {under} bordet.|The cat is lying under the table.
bakom|behind|Cykeln står {bakom} huset.|The bicycle is behind the house.
framför|in front of|Bilen står {framför} skolan.|The car is in front of the school.
mellan|between|Banken ligger {mellan} två affärer.|The bank is between two shops.
bredvid|next to|Jag sitter {bredvid} Anna.|I am sitting next to Anna.
här|here|Vi bor {här}.|We live here.
där|there|Stationen ligger {där}.|The station is there.
borta|away, gone|Min nyckel är {borta}.|My key is gone.`,
"Connecting words":`också|also|Jag kommer {också}.|I am also coming.
därför|therefore|Jag är sjuk och {därför} hemma.|I am ill and therefore at home.
först|first|{Först} äter vi.|First we eat.
sedan|then|Vi äter och {sedan} går vi.|We eat and then we go.
innan|before (doing something)|Ring mig {innan} du kommer.|Call me before you come.
efter|after|Vi ses {efter} jobbet.|See you after work.
medan|while|Jag läser {medan} hon lagar mat.|I read while she cooks.
utan|without|Kaffe {utan} mjölk, tack.|Coffee without milk, please.`,
"On the road":`en bil|a car|{Bilen} är ny.|The car is new.
att köra|to drive|Kan du {köra} bil?|Can you drive a car?
trafik|traffic|Det är mycket {trafik} idag.|There is a lot of traffic today.
en bro|a bridge|{Bron} är lång.|The bridge is long.
att parkera|to park|Var kan jag {parkera}?|Where can I park?
farlig|dangerous|Vägen är {farlig}.|The road is dangerous.
långsam|slow|Tåget är {långsamt}.|The train is slow.
en olycka|an accident|Det har hänt en {olycka}.|There has been an accident.`,
"How much":`många|many|Hon har {många} vänner.|She has many friends.
några|some|Jag har {några} frågor.|I have some questions.
alla|all, everyone|{Alla} är här.|Everyone is here.
en del|a part|Det är en {del} av jobbet.|It is a part of the job.
mer|more|Vill du ha {mer} kaffe?|Do you want more coffee?
mindre|less, smaller|Vi måste använda {mindre} vatten.|We must use less water.
ungefär|approximately|Resan tar {ungefär} en timme.|The journey takes approximately one hour.
tillräckligt|enough|Vi har {tillräckligt} med tid.|We have enough time.`,
"Friends and guests":`att älska|to love|Jag {älskar} dig.|I love you.
att träffa|to meet|Jag vill {träffa} din familj.|I want to meet your family.
tillsammans|together|Vi arbetar {tillsammans}.|We work together.
att prata|to talk|Vi kan {prata} imorgon.|We can talk tomorrow.|att tala
en gäst|a guest|Vi har {gäster} idag.|We have guests today.
ett besök|a visit|Tack för {besöket}!|Thank you for the visit!
att sakna|to miss (someone)|Jag {saknar} min familj.|I miss my family.
att lova|to promise|Jag {lovar} att ringa.|I promise to call.`,
"In the countryside":`en gård|a farm, a yard|De bor på en {gård}.|They live on a farm.
en ö|an island|Vi bor på en {ö}.|We live on an island.
en kust|a coast|{Kusten} är vacker.|The coast is beautiful.
en strand|a beach|Vi går på {stranden}.|We are walking on the beach.
en by|a village|{Byn} är liten.|The village is small.
ett djur|an animal|Tycker du om {djur}?|Do you like animals?
en häst|a horse|{Hästen} är stor.|The horse is big.
gräs|grass|{Gräset} är grönt.|The grass is green.`,
"Comparing":`bättre|better|Det här är {bättre}.|This is better.
bäst|best|Vilken är {bäst}?|Which is best?
sämre|worse|Vädret är {sämre} idag.|The weather is worse today.
samma|same|Vi har {samma} chef.|We have the same manager.
olika|different|Vi har {olika} åsikter.|We have different opinions.
lika|equally|De är {lika} gamla.|They are equally old.
enda|only (single)|Det är den {enda} bussen.|It is the only bus.
bara|just, only|Jag har {bara} en fråga.|I have just one question.`,
"News and media":`en tidning|a newspaper|Jag läser {tidningen} varje dag.|I read the newspaper every day.
en nyhet|a piece of news|Har du hört {nyheten}?|Have you heard the news?
att höra|to hear|Jag kan inte {höra} dig.|I cannot hear you.
att lyssna|to listen|Hon {lyssnar} på radio.|She is listening to the radio.
att titta|to watch, to look|Hon {tittar} på huset.|She is looking at the house.
en artikel|an article|{Artikeln} är lång.|The article is long.
sann|true|Är det {sant}?|Is it true?
ett program|a programme|{Programmet} börjar klockan åtta.|The programme starts at eight o'clock.`,
"Plans and choices":`att bestämma|to decide|Du får {bestämma}.|You may decide.
att planera|to plan|Vi {planerar} en resa.|We are planning a journey.
att välja|to choose|Vilken {väljer} du?|Which one do you choose?
att ändra|to change (something)|Kan vi {ändra} tiden?|Can we change the time?
att hoppas|to hope|Jag {hoppas} att du kommer.|I hope that you are coming.
säker|sure, safe|Är du {säker}?|Are you sure?
möjlig|possible|Är det {möjligt}?|Is it possible?
en framtid|a future|Vad vill du göra i {framtiden}?|What do you want to do in the future?`,
"Health and habits":`en vana|a habit|Det är en bra {vana}.|It is a good habit.
hälsa|health|Sömn är bra för {hälsan}.|Sleep is good for your health.
att röka|to smoke|Hon {röker} inte.|She does not smoke.
att vila|to rest|Du måste {vila}.|You must rest.
stark|strong|Kaffet är {starkt}.|The coffee is strong.
svag|weak|Jag känner mig {svag}.|I feel weak.
att känna|to feel|Hur {känner} du dig?|How do you feel?
vanlig|common|Det är en {vanlig} fråga.|It is a common question.`,
"Working life":`ett ansvar|a responsibility|Jag har {ansvar} för projektet.|I have responsibility for the project.
ett mål|a goal|Vi har samma {mål}.|We have the same goal.
ett samarbete|a collaboration|Tack för ett bra {samarbete}!|Thank you for a good collaboration!
en möjlighet|an opportunity, a possibility|Det är en bra {möjlighet}.|It is a good opportunity.
ett företag|a company|{Företaget} ligger i Västerås.|The company is in Västerås.
en kund|a customer|{Kunden} är nöjd.|The customer is satisfied.
att leda|to lead|Vem {leder} mötet?|Who is leading the meeting?
en avdelning|a department|Vilken {avdelning} arbetar du på?|Which department do you work in?`,
"At university":`ett universitet|a university|{Universitetet} ligger i Umeå.|The university is in Umeå.
forskning|research|{Forskning} är viktigt.|Research is important.
en uppsats|an essay|Jag skriver en {uppsats}.|I am writing an essay.
en föreläsning|a lecture|{Föreläsningen} börjar klockan tio.|The lecture starts at ten o'clock.
ett ämne|a subject|Vilket {ämne} studerar du?|Which subject are you studying?
ett exempel|an example|Kan du ge ett {exempel}?|Can you give an example?
ett resultat|a result|{Resultatet} är bra.|The result is good.
en termin|a semester, a term|{Terminen} slutar i juni.|The semester ends in June.`,
"Presenting yourself":`en bakgrund|a background|Berätta om din {bakgrund}.|Tell me about your background.
en kunskap|knowledge|Jag har {kunskap} om datorer.|I have knowledge about computers.
att utveckla|to develop|Jag vill {utveckla} min svenska.|I want to develop my Swedish.
självständig|independent|Jag är {självständig}.|I am independent.
att passa|to suit, to fit|Jobbet {passar} mig bra.|The job suits me well.
intresserad|interested|Jag är {intresserad} av tjänsten.|I am interested in the position.
en lista|a list|Jag skriver en {lista}.|I am writing a list.
att kontakta|to contact|Du kan {kontakta} min chef.|You can contact my manager.`,
"Climate and environment":`ett klimat|a climate|{Klimatet} är varmt här.|The climate is warm here.
en miljö|an environment|Vi måste skydda {miljön}.|We must protect the environment.
att skydda|to protect|Hjälmen {skyddar} huvudet.|The helmet protects the head.
luft|air|{Luften} är kall.|The air is cold.
ren|clean|Vattnet är {rent}.|The water is clean.
energi|energy|Huset behöver mycket {energi}.|The house needs a lot of energy.
en temperatur|a temperature|{Temperaturen} är låg.|The temperature is low.
att öka|to increase|Priserna {ökar}.|The prices are increasing.`,
"Society":`ett samhälle|a society|Vi lever i ett modernt {samhälle}.|We live in a modern society.
en kommun|a municipality|{Kommunen} bygger en ny skola.|The municipality is building a new school.
en lag|a law|{Lagen} är tydlig.|The law is clear.
en skatt|a tax|Alla betalar {skatt}.|Everyone pays tax.
en rättighet|a right (entitlement)|Det är en viktig {rättighet}.|It is an important right.
en myndighet|a public authority|Jag väntar på svar från {myndigheten}.|I am waiting for an answer from the authority.
att bygga|to build|De {bygger} ett hus.|They are building a house.
ett val|a choice, an election|Det är ett svårt {val}.|It is a difficult choice.`,
"Numbers 0 to 12":`två|two|Vi har {två} barn.|We have two children.
tre|three|Mötet tar {tre} timmar.|The meeting takes three hours.
fem|five|Vi är {fem} personer.|We are five people.
sju|seven|Jag äter klockan {sju}.|I eat at seven o'clock.
tio|ten|Det kostar {tio} kronor.|It costs ten kronor.
tjugo|twenty|Han är {tjugo} år.|He is twenty years old.
hundra|a hundred|Boken har {hundra} sidor.|The book has a hundred pages.
tusen|a thousand|Jag har {tusen} frågor.|I have a thousand questions.
noll|zero|Det är {noll} grader ute.|It is zero degrees outside.
ett|one|Klockan är {ett}.|It is one o'clock.|en
fyra|four|Bordet har {fyra} ben.|The table has four legs.
sex|six|Kursen tar {sex} veckor.|The course takes six weeks.
åtta|eight|Jag börjar klockan {åtta}.|I start at eight o'clock.
nio|nine|Affären öppnar klockan {nio}.|The shop opens at nine o'clock.
elva|eleven|Hon är {elva} år.|She is eleven years old.
tolv|twelve|Ett år har {tolv} månader.|A year has twelve months.`,
"Days of the week":`tisdag|Tuesday|Jag är ledig på {tisdag}.|I am off work on Tuesday.
onsdag|Wednesday|Kursen slutar på {onsdag}.|The course ends on Wednesday.
torsdag|Thursday|Vi har möte på {torsdag}.|We have a meeting on Thursday.
lördag|Saturday|Affären är stängd på {lördag}.|The shop is closed on Saturday.
söndag|Sunday|Vi städar på {söndag}.|We are cleaning on Sunday.
en dag|a day|Det är en fin {dag}.|It is a nice day.
ett år|a year|Jag har bott här i ett {år}.|I have lived here for a year.
en minut|a minute|Bussen går om en {minut}.|The bus leaves in a minute.`,
"Months":`januari|January|Det är kallt i {januari}.|It is cold in January.
mars|March|Kursen börjar i {mars}.|The course starts in March.
april|April|Jag flyttar i {april}.|I am moving in April.
juni|June|{Juni} är en vacker månad.|June is a beautiful month.
augusti|August|Skolan börjar i {augusti}.|School starts in August.
september|September|Vi reser i {september}.|We are travelling in September.
oktober|October|Min födelsedag är i {oktober}.|My birthday is in October.
december|December|Det är mörkt i {december}.|It is dark in December.
februari|February|{Februari} är en kort månad.|February is a short month.
maj|May|Vi flyttar i {maj} eller juni.|We are moving in May or June.
juli|July|Det är varmt i {juli}.|It is warm in July.
november|November|{November} är ofta mörk.|November is often dark.`,
"Children and relatives":`en dotter|a daughter|Min {dotter} är fem år.|My daughter is five years old.
en son|a son|Deras {son} studerar i Växjö.|Their son is studying in Växjö.
en pojke|a boy|{Pojken} läser en bok.|The boy is reading a book.
en flicka|a girl|{Flickan} springer snabbt.|The girl is running fast.
en släkt|relatives, a wider family|Hela {släkten} kommer.|All the relatives are coming.
en kamrat|a mate, a friend|Han har en {kamrat} från skolan.|He has a mate from school.
att gråta|to cry|Barnet {gråter}.|The child is crying.
att skratta|to laugh|Varför {skrattar} du?|Why are you laughing?`,
"Face and body":`ett ansikte|a face|Hon har ett vackert {ansikte}.|She has a beautiful face.
ett hjärta|a heart|{Hjärtat} slår snabbt.|The heart is beating fast.
en röst|a voice|Jag hör din {röst}.|I hear your voice.
en kropp|a body|{Kroppen} behöver vila.|The body needs rest.
ett öra|an ear|Jag har ont i {örat}.|My ear hurts.
ett finger|a finger|Mitt {finger} gör ont.|My finger hurts.
ett knä|a knee|Mitt {knä} gör ont.|My knee hurts.
hår|hair|Hon har långt {hår}.|She has long hair.`,
"What people are like":`trevlig|nice|Din syster är {trevlig}.|Your sister is nice.
konstig|strange|Det var en {konstig} fråga.|It was a strange question.
rik|rich|Han är inte {rik}.|He is not rich.
fattig|poor|Familjen var {fattig}.|The family was poor.
klok|wise|Min pappa är {klok}.|My dad is wise.
duktig|good at something, clever|Du är {duktig} på svenska.|You are good at Swedish.
ärlig|honest|Du måste vara {ärlig}.|You must be honest.
lugn|calm|Hon är alltid {lugn}.|She is always calm.`,
"Things you do":`att sitta|to sit|Vi {sitter} vid bordet.|We are sitting at the table.
att stå|to stand|Han {står} vid dörren.|He is standing by the door.
att ligga|to lie (down)|Jag {ligger} i sängen.|I am lying in bed.
att ta|to take|Jag {tar} bussen.|I take the bus.
att låna|to borrow|Får jag {låna} din cykel?|May I borrow your bicycle?
att slänga|to throw away|Vi måste {slänga} maten.|We must throw away the food.
att låsa|to lock|Jag {låser} dörren.|I am locking the door.
att fixa|to fix|Kan du {fixa} cykeln?|Can you fix the bicycle?`,
"More things you do":`att få|to get|Jag {får} många mejl.|I get many emails.
att se|to see|Jag {ser} huset.|I see the house.
att säga|to say|Vad {säger} du?|What are you saying?
att gå|to go, to walk|Vi {går} till skolan.|We are walking to school.
att somna|to fall asleep|Jag {somnar} tidigt.|I fall asleep early.
att ljuga|to lie (not tell the truth)|Du får inte {ljuga}.|You must not lie.
att gissa|to guess|Kan du {gissa}?|Can you guess?
att blanda|to mix|Jag {blandar} mjölk och ägg.|I am mixing milk and eggs.`,
"Conversations":`att berätta|to tell|Kan du {berätta} mer?|Can you tell me more?
ett samtal|a conversation|Det var ett bra {samtal}.|It was a good conversation.
en idé|an idea|Det är en bra {idé}.|It is a good idea.
att mena|to mean (intend)|Vad {menar} du?|What do you mean?
ett misstag|a mistake|Det var ett {misstag}.|It was a mistake.
att påminna|to remind|Kan du {påminna} mig imorgon?|Can you remind me tomorrow?
att klaga|to complain|Han {klagar} alltid.|He always complains.
ett ljud|a sound|Jag hör ett {ljud}.|I hear a sound.`,
"Work and money":`att tjäna|to earn|Hon {tjänar} bra.|She earns well.
en kostnad|a cost|{Kostnaden} är hög.|The cost is high.
personal|staff|{Personalen} är trevlig.|The staff are nice.
en ledare|a leader|Vi behöver en bra {ledare}.|We need a good leader.
en avgift|a fee|{Avgiften} är hundra kronor.|The fee is a hundred kronor.
ett lån|a loan|Jag har ett {lån} på banken.|I have a loan at the bank.
ett konto|an account|Jag vill öppna ett {konto}.|I want to open an account.
en arbetsplats|a workplace|{Arbetsplatsen} är modern.|The workplace is modern.`,
"Growing at work":`ett uppdrag|an assignment, a mission|Jag har fått ett nytt {uppdrag}.|I have got a new assignment.
en framgång|a success|Mötet var en {framgång}.|The meeting was a success.
att förbättra|to improve|Jag vill {förbättra} min svenska.|I want to improve my Swedish.
att lyckas|to succeed|Jag hoppas att du {lyckas}.|I hope that you succeed.
en egenskap|a quality, a characteristic|Det är en bra {egenskap}.|It is a good quality.
en utmaning|a challenge|Jag söker en ny {utmaning}.|I am looking for a new challenge.
en karriär|a career|Hon har en lång {karriär}.|She has a long career.
en medarbetare|a co-worker|Vi söker en ny {medarbetare}.|We are looking for a new co-worker.`,
"House and garden":`ett hus|a house|{Huset} är nytt.|The house is new.
ett hem|a home|Välkommen till mitt {hem}!|Welcome to my home!
att leta|to look for|Jag {letar} efter min nyckel.|I am looking for my key.
skön|comfortable, pleasant|Sängen är {skön}.|The bed is comfortable.
en bostad|a place to live, housing|Vi letar efter en {bostad}.|We are looking for a place to live.
en trädgård|a garden|{Trädgården} är stor.|The garden is big.
ett tak|a roof, a ceiling|{Taket} är rött.|The roof is red.
ett hörn|a corner|Lampan står i {hörnet}.|The lamp is in the corner.`,
"Outdoors":`natur|nature|Jag älskar {naturen}.|I love nature.
en himmel|a sky|{Himlen} är blå.|The sky is blue.
en båt|a boat|Vi har en liten {båt}.|We have a small boat.
en växt|a plant|{Växten} behöver vatten.|The plant needs water.
en sten|a stone|Det ligger en {sten} på vägen.|There is a stone on the road.
en flod|a river|{Floden} är lång.|The river is long.
en stjärna|a star|Jag ser en {stjärna}.|I see a star.
att vandra|to hike|Vi {vandrar} i bergen.|We are hiking in the mountains.`,
"Hot and cold days":`att bli|to become|Det {blir} kallt imorgon.|It will be cold tomorrow.
en natt|a night|God {natt}!|Good night!
låg|low|Hyran är {låg}.|The rent is low.
ute|outside, out|Barnen är {ute}.|The children are outside.
värme|heat, warmth|Jag tycker om {värme}.|I like heat.
regn|rain|Det blir {regn} imorgon.|There will be rain tomorrow.
het|hot|Soppan är {het}.|The soup is hot.
att blåsa|to blow (wind)|Det {blåser} mycket idag.|It is very windy today.`,
"Around the city":`en stad|a city, a town|{Staden} är gammal.|The city is old.
en kyrka|a church|{Kyrkan} är gammal.|The church is old.
hemma|at home|Är du {hemma}?|Are you at home?
tillbaka|back (returning)|Jag kommer {tillbaka} snart.|I am coming back soon.
en flygplats|an airport|Var ligger {flygplatsen}?|Where is the airport?
en hamn|a harbour|Båten ligger i {hamnen}.|The boat is in the harbour.
ett museum|a museum|Vi besöker ett {museum}.|We are visiting a museum.
en restaurang|a restaurant|{Restaurangen} är öppen.|The restaurant is open.`,
"On the way":`ett steg|a step|Ta ett {steg} till höger.|Take a step to the right.
en gräns|a border, a limit|Var går {gränsen}?|Where is the border?
full|full|Bussen är {full}.|The bus is full.
en gång|a time, an occasion|Jag har varit där en {gång}.|I have been there one time.
att flyga|to fly|Vi {flyger} till Luleå.|We are flying to Luleå.
en järnväg|a railway|{Järnvägen} går till Kiruna.|The railway goes to Kiruna.
en promenad|a walk|Vi tar en {promenad}.|We are taking a walk.
en kilometer|a kilometre|Det är en {kilometer} till stranden.|It is one kilometre to the beach.`,
"More food":`mat|food|{Maten} är klar.|The food is ready.
ris|rice|Vi äter {ris} och fisk.|We are eating rice and fish.
god|good, tasty|Maten är {god}.|The food is good.
en frukt|a fruit|Jag äter en {frukt} varje dag.|I eat a fruit every day.
vin|wine|Vill du ha ett glas {vin}?|Do you want a glass of wine?
att smaka|to taste|Det {smakar} bra.|It tastes good.
olja|oil|Jag lagar mat med {olja}.|I cook with oil.
att skära|to cut|Jag {skär} brödet.|I am cutting the bread.`,
"Art and games":`en bild|a picture|Titta på {bilden}!|Look at the picture!
en låt|a song, a tune|Jag älskar den här {låten}.|I love this song.
konst|art|Hon studerar {konst}.|She studies art.
ett spel|a game|Vi köper ett nytt {spel}.|We are buying a new game.
att dansa|to dance|Vi {dansar} hela natten.|We are dancing all night.
att sjunga|to sing|Hon {sjunger} bra.|She sings well.
att måla|to paint|Jag {målar} väggen.|I am painting the wall.
en tävling|a competition|{Tävlingen} är på lördag.|The competition is on Saturday.`,
"At the hospital":`en sjukdom|an illness, a disease|Det är en vanlig {sjukdom}.|It is a common illness.
allvarlig|serious|Är det {allvarligt}?|Is it serious?
en skada|an injury|{Skadan} är liten.|The injury is small.
vård|care (medical)|Hon behöver {vård}.|She needs care.
ett sjukhus|a hospital|{Sjukhuset} ligger nära stationen.|The hospital is near the station.
en patient|a patient|{Patienten} väntar.|The patient is waiting.
en smärta|a pain|{Smärtan} är borta.|The pain is gone.
blod|blood|Det är {blod} på handen.|There is blood on the hand.`,
"More feelings":`en känsla|a feeling|Det är en konstig {känsla}.|It is a strange feeling.
kärlek|love|{Kärlek} är viktigt.|Love is important.
ett minne|a memory|Det är ett fint {minne}.|It is a nice memory.
en tanke|a thought|Jag har en {tanke}.|I have a thought.
stolt|proud|Jag är {stolt} över dig.|I am proud of you.
tacksam|grateful|Jag är {tacksam} för hjälpen.|I am grateful for the help.
förvånad|surprised|Hon är {förvånad}.|She is surprised.
nyfiken|curious|Jag är {nyfiken} på jobbet.|I am curious about the job.`,
"Good and bad":`intressant|interesting|Det är en {intressant} kurs.|It is an interesting course.
dålig|bad|Vädret är {dåligt}.|The weather is bad.
fantastisk|fantastic|Resan var {fantastisk}.|The journey was fantastic.
spännande|exciting|Filmen är {spännande}.|The film is exciting.
tråkig|boring|Mötet var {tråkigt}.|The meeting was boring.
ful|ugly|Huset är {fult}.|The house is ugly.
dum|stupid|Det var en {dum} idé.|It was a stupid idea.
perfekt|perfect|Lägenheten är {perfekt}.|The apartment is perfect.`,
"How often":`tidig|early|Vi tar ett {tidigt} tåg.|We are taking an early train.
igen|again|Kan du säga det {igen}?|Can you say it again?
sällan|rarely|Jag äter {sällan} kött.|I rarely eat meat.
fortfarande|still|Hon bor {fortfarande} i Halmstad.|She still lives in Halmstad.
ikväll|this evening|{Ikväll} stannar vi hemma.|This evening we are staying at home.
dagligen|daily|Jag tränar {dagligen}.|I exercise daily.
strax|shortly, in a moment|Jag kommer {strax}.|I am coming in a moment.
ett datum|a date (calendar)|Vilket {datum} är det idag?|What date is it today?`,
"Useful small words":`nästan|almost|Jag är {nästan} klar.|I am almost finished.
ganska|quite|Huset är {ganska} stort.|The house is quite big.
väldigt|very|Det är {väldigt} kallt.|It is very cold.
precis|exactly|Det är {precis} rätt.|It is exactly right.
överallt|everywhere|Det finns snö {överallt}.|There is snow everywhere.
någonstans|somewhere|Nyckeln är här {någonstans}.|The key is here somewhere.
annorlunda|different (from usual)|Det här är {annorlunda}.|This is different.
troligen|probably|Hon kommer {troligen} imorgon.|She will probably come tomorrow.`,
"Everyday things":`en sak|a thing|Jag behöver en {sak} till.|I need one more thing.
en klocka|a watch, a clock|Min {klocka} är gammal.|My watch is old.
kläder|clothes|Jag köper nya {kläder}.|I am buying new clothes.
en bit|a piece|Vill du ha en {bit} tårta?|Do you want a piece of cake?
ett papper|a paper|Jag behöver ett {papper}.|I need a piece of paper.
en kamera|a camera|{Kameran} är dyr.|The camera is expensive.
ett paket|a parcel|Jag väntar på ett {paket}.|I am waiting for a parcel.
ett verktyg|a tool|Har du rätt {verktyg}?|Do you have the right tool?`,
"Information":`information|information|Vi behöver mer {information}.|We need more information.
en hemsida|a website|{Hemsidan} är ny.|The website is new.
ett nummer|a number|Vad är ditt {nummer}?|What is your number?
att starta|to start (something)|Jag {startar} datorn.|I am starting the computer.
en video|a video|Vi tittar på en {video}.|We are watching a video.
en adress|an address|Vad är din {adress}?|What is your address?
ett dokument|a document|Kan du läsa {dokumentet}?|Can you read the document?
en annons|an advertisement|Jag läser {annonsen}.|I am reading the advertisement.`,
"In the classroom":`en text|a text|{Texten} är kort.|The text is short.
en elev|a pupil|{Eleven} läser en text.|The pupil is reading a text.
en forskare|a researcher|{Forskaren} arbetar i Linköping.|The researcher works in Linköping.
en grupp|a group|Vi arbetar i {grupp}.|We work in a group.
en övning|an exercise|{Övningen} är lätt.|The exercise is easy.
undervisning|teaching|{Undervisningen} är på svenska.|The teaching is in Swedish.
ett betyg|a grade|Hon har bra {betyg}.|She has good grades.
att översätta|to translate|Kan du {översätta} texten?|Can you translate the text?`,
"The world":`en värld|a world|{Världen} är stor.|The world is big.
svensk|Swedish|Jag läser en {svensk} bok.|I am reading a Swedish book.
internationell|international|Det är ett {internationellt} företag.|It is an international company.
en befolkning|a population|{Befolkningen} ökar.|The population is increasing.
en huvudstad|a capital city|Stockholm är Sveriges {huvudstad}.|Stockholm is the capital city of Sweden.
ett landskap|a landscape|{Landskapet} är vackert.|The landscape is beautiful.
utomlands|abroad|Hon arbetar {utomlands}.|She works abroad.
en flykting|a refugee|Många {flyktingar} behöver hjälp.|Many refugees need help.`,
"Politics":`en regering|a government|{Regeringen} har ett nytt förslag.|The government has a new proposal.
ett krig|a war|{Kriget} är slut.|The war is over.
fred|peace|Alla vill ha {fred}.|Everyone wants peace.
att rösta|to vote|Jag {röstar} på söndag.|I am voting on Sunday.
en minister|a minister|{Ministern} svarar på frågor.|The minister is answering questions.
en väljare|a voter|{Väljarna} är inte nöjda.|The voters are not satisfied.
ett förbud|a ban|De vill ha ett {förbud}.|They want a ban.
trygg|safe, secure|Jag känner mig {trygg} här.|I feel safe here.`,
"A changing climate":`att minska|to decrease|Priserna {minskar}.|The prices are decreasing.
att påverka|to affect|Klimatet {påverkar} alla.|The climate affects everyone.
en förändring|a change|Det är en stor {förändring}.|It is a big change.
att växa|to grow|Träden {växer} snabbt.|The trees are growing fast.
ett utsläpp|an emission|{Utsläppen} måste minska.|The emissions must decrease.
ett jordbruk|agriculture|{Jordbruket} behöver vatten.|Agriculture needs water.
hållbar|sustainable|Vi vill ha en {hållbar} framtid.|We want a sustainable future.
en katastrof|a disaster|Det var en {katastrof}.|It was a disaster.`,
"Rules and safety":`en regel|a rule|Det är en viktig {regel}.|It is an important rule.
en polis|a police officer|Hon är {polis}.|She is a police officer.
säkerhet|safety, security|{Säkerheten} är viktig.|Safety is important.
hjälp|help|Jag behöver {hjälp}.|I need help.
en eld|a fire|{Elden} är varm.|The fire is warm.
att förbjuda|to forbid|De vill {förbjuda} bilar här.|They want to forbid cars here.
att varna|to warn|Jag måste {varna} dig.|I must warn you.
en försäkring|an insurance|Har du en {försäkring}?|Do you have insurance?`,
"Moments":`ett ögonblick|a moment|Vänta ett {ögonblick}!|Wait a moment!
en sekund|a second|Det tar bara en {sekund}.|It only takes a second.
en eftermiddag|an afternoon|Vi ses på {eftermiddagen}.|See you in the afternoon.
plötsligt|suddenly|{Plötsligt} började det regna.|Suddenly it started to rain.
äntligen|finally|{Äntligen} är det fredag.|Finally it is Friday.
nyligen|recently|Vi har {nyligen} flyttat.|We have recently moved.
sista|last (final)|Det är min {sista} dag.|It is my last day.
förra|last (the one before)|{Förra} veckan var jag sjuk.|Last week I was ill.`,
"Things that happen":`att hända|to happen|Vad har {hänt}?|What has happened?
att förlora|to lose (a game)|Vi {förlorade} matchen.|We lost the match.
att vinna|to win|Hon vill {vinna}.|She wants to win.
att försvinna|to disappear|Katten har {försvunnit}.|The cat has disappeared.
att falla|to fall|Han {föll} på isen.|He fell on the ice.
att missa|to miss (a bus, a chance)|Jag {missade} bussen.|I missed the bus.
att upptäcka|to discover|Vi {upptäckte} en ny väg.|We discovered a new road.
att minnas|to remember|Jag {minns} det inte.|I do not remember it.`,
"Telling a story":`en historia|a story|Det är en lång {historia}.|It is a long story.
en början|a beginning|Det är en ny {början}.|It is a new beginning.
ett slut|an end|Filmen har ett bra {slut}.|The film has a good end.
en upplevelse|an experience (an event)|Det var en fin {upplevelse}.|It was a nice experience.
en dröm|a dream|Jag hade en konstig {dröm}.|I had a strange dream.
en detalj|a detail|Jag minns inte alla {detaljer}.|I do not remember all the details.
en sanning|a truth|Han berättade {sanningen}.|He told the truth.
en hemlighet|a secret|Det är en {hemlighet}.|It is a secret.`,
"Growing up":`en förälder|a parent|Mina {föräldrar} bor i Falun.|My parents live in Falun.
vuxen|adult, grown-up|Hennes son är {vuxen}.|Her son is grown-up.
att växa upp|to grow up|Jag {växte upp} i Eskilstuna.|I grew up in Eskilstuna.
att gifta sig|to get married|De ska {gifta sig} i maj.|They are going to get married in May.
en generation|a generation|Det är en ny {generation}.|It is a new generation.
att leka|to play (as children do)|Barnen {leker} i parken.|The children are playing in the park.
en ungdom|a young person|Många {ungdomar} söker jobb.|Many young people are looking for jobs.
en make|a husband|Hennes {make} heter Olof.|Her husband is called Olof.`,
"From place to place":`att vända|to turn, to turn back|Vi måste {vända} här.|We must turn back here.
att passera|to pass (a place)|Bussen {passerar} kyrkan.|The bus passes the church.
att anlända|to arrive|Tåget {anländer} klockan sex.|The train arrives at six o'clock.
en riktning|a direction|Vi går i fel {riktning}.|We are walking in the wrong direction.
ett avstånd|a distance|Det är ett kort {avstånd}.|It is a short distance.
framåt|forward|Gå {framåt}!|Walk forward!
en tur|a trip, a turn|Vi gör en {tur} till Mora.|We are making a trip to Mora.
att följa|to follow|Du kan {följa} vägen till sjön.|You can follow the road to the lake.`,
"How it was":`lyckad|successful|Festen var {lyckad}.|The party was successful.
hemsk|terrible|Vädret var {hemskt}.|The weather was terrible.
underbar|wonderful|Det var en {underbar} dag.|It was a wonderful day.
ovanlig|unusual|Det är ett {ovanligt} namn.|It is an unusual name.
tyst|quiet, silent|Huset var helt {tyst}.|The house was completely quiet.
enorm|enormous|Skogen är {enorm}.|The forest is enormous.
tom|empty|Rummet var {tomt}.|The room was empty.
otrolig|incredible|Det är en {otrolig} historia.|It is an incredible story.`,
"Shopping problems":`ett köp|a purchase|Jag är nöjd med {köpet}.|I am satisfied with the purchase.
ett märke|a brand|Vilket {märke} är det?|Which brand is it?
en storlek|a size|Har ni en större {storlek}?|Do you have a larger size?
gratis|free (no cost)|Kaffet är {gratis}.|The coffee is free.
att prova|to try, to try on|Får jag {prova} jackan?|May I try on the jacket?
att lämna tillbaka|to return (something)|Jag vill {lämna tillbaka} skorna.|I want to return the shoes.
en kassa|a checkout|Du betalar i {kassan}.|You pay at the checkout.
en summa|a sum|Det är en stor {summa}.|It is a large sum.`,
"When things break":`sönder|broken|Lampan är {sönder}.|The lamp is broken.
en maskin|a machine|{Maskinen} är gammal.|The machine is old.
att låta|to sound, to let|Det {låter} bra.|It sounds good.
att störa|to disturb|Förlåt att jag {stör}.|Sorry to disturb you.
att skada|to injure, to damage|Han {skadade} foten.|He injured his foot.
ett hål|a hole|Det är ett {hål} i väggen.|There is a hole in the wall.
att ordna|to arrange|Jag kan {ordna} det.|I can arrange it.
en orsak|a cause|Vad är {orsaken}?|What is the cause?`,
"Asking politely":`en ursäkt|an excuse, an apology|Det är ingen {ursäkt}.|That is no excuse.
att be|to ask for, to beg|Jag vill {be} om hjälp.|I want to ask for help.
att tacka|to thank|Jag vill {tacka} dig.|I want to thank you.
att erbjuda|to offer|Vi kan {erbjuda} ett annat rum.|We can offer another room.
att vägra|to refuse|Han {vägrar} betala.|He refuses to pay.
ansvarig|responsible|Vem är {ansvarig}?|Who is responsible?
självklart|of course, naturally|{Självklart} kan du få hjälp.|Of course you can get help.
tyvärr|unfortunately|{Tyvärr} är vi stängda.|Unfortunately we are closed.`,
"Living there":`ett boende|housing, accommodation|{Boendet} är billigt.|The accommodation is cheap.
en soffa|a sofa|Vi köper en ny {soffa}.|We are buying a new sofa.
en dusch|a shower|{Duschen} är kall.|The shower is cold.
en tvättmaskin|a washing machine|{Tvättmaskinen} är ny.|The washing machine is new.
ett element|a radiator|{Elementet} är kallt.|The radiator is cold.
att hyra|to rent|Vi {hyr} ett hus.|We rent a house.
att skaffa|to get, to acquire|Vi ska {skaffa} en hund.|We are going to get a dog.
en trappa|a staircase|Vi tar {trappan}.|We take the stairs.`,
"Bills and budgets":`en ränta|an interest rate|{Räntan} är hög.|The interest rate is high.
en räkning|a bill, an invoice|Jag har betalat {räkningen}.|I have paid the bill.
en inkomst|an income|Har du en fast {inkomst}?|Do you have a steady income?
en utgift|an expense|Hyran är min största {utgift}.|The rent is my largest expense.
en skuld|a debt|Han har inga {skulder}.|He has no debts.
att räkna|to count|Kan du {räkna} till tio?|Can you count to ten?
en budget|a budget|Vi måste ha en {budget}.|We must have a budget.
en betalning|a payment|{Betalningen} är klar.|The payment is finished.`,
"Reacting":`besviken|disappointed|Jag är {besviken}.|I am disappointed.
irriterad|annoyed|Hon är {irriterad} på mig.|She is annoyed with me.
överens|in agreement|Vi är {överens}.|We are in agreement.
en reaktion|a reaction|Vad var din {reaktion}?|What was your reaction?
att skrika|to shout, to scream|Varför {skriker} du?|Why are you shouting?
att oroa sig|to worry|Du behöver inte {oroa dig}.|You do not need to worry.
galen|crazy|Är du {galen}?|Are you crazy?
rimlig|reasonable|Priset är {rimligt}.|The price is reasonable.`,
"At the health centre":`en vårdcentral|a health centre|{Vårdcentralen} öppnar klockan åtta.|The health centre opens at eight o'clock.
en sjuksköterska|a nurse|{Sjuksköterskan} är snäll.|The nurse is kind.
en behandling|a treatment|{Behandlingen} tar en vecka.|The treatment takes a week.
att undersöka|to examine|Läkaren {undersöker} patienten.|The doctor is examining the patient.
en allergi|an allergy|Har du någon {allergi}?|Do you have any allergy?
att hosta|to cough|Barnet {hostar} mycket.|The child is coughing a lot.
förkyld|having a cold|Jag är {förkyld}.|I have a cold.
en kontroll|a check, a control|Jag ska på en {kontroll}.|I am going for a check.`,
"Health and rest":`en hals|a throat, a neck|Jag har ont i {halsen}.|My throat hurts.
en näsa|a nose|Min {näsa} är röd.|My nose is red.
en mun|a mouth|Kan du öppna {munnen}?|Can you open your mouth?
ett bröst|a chest, a breast|Han har ont i {bröstet}.|His chest hurts.
en axel|a shoulder|Jag har ont i {axeln}.|My shoulder hurts.
sömn|sleep|Jag behöver mer {sömn}.|I need more sleep.
stress|stress|{Stress} är inte bra.|Stress is not good.
en ålder|an age|Vad är din {ålder}?|What is your age?`,
"Forms":`en blankett|a form|Var är {blanketten}?|Where is the form?
ett efternamn|a surname|Skriv ditt {efternamn} här.|Write your surname here.
ett förnamn|a first name|Vad är ditt {förnamn}?|What is your first name?
ett personnummer|a personal identity number|Har du ett {personnummer}?|Do you have a personal identity number?
en underskrift|a signature|Vi behöver din {underskrift}.|We need your signature.
ett intyg|a certificate|Jag behöver ett {intyg} från läkaren.|I need a certificate from the doctor.
att fylla i|to fill in|Kan du {fylla i} ditt namn?|Can you fill in your name?
en kopia|a copy|Jag behöver en {kopia}.|I need a copy.`,
"Public services":`att anmäla|to report, to register|Jag vill {anmäla} en skada.|I want to report an injury.
att godkänna|to approve|De har {godkänt} ansökan.|They have approved the application.
ett bidrag|a grant, a contribution|Hon får ett {bidrag}.|She receives a grant.
att kontrollera|to check|Vi måste {kontrollera} adressen.|We must check the address.
en kö|a queue|{Kön} är lång.|The queue is long.
giltig|valid|Passet är {giltigt}.|The passport is valid.
nödvändig|necessary|Det är inte {nödvändigt}.|It is not necessary.
tillgänglig|available, accessible|Läkaren är {tillgänglig} nu.|The doctor is available now.`,
"Instructions":`en anledning|a reason|Vad är {anledningen}?|What is the reason?
att trycka|to press|Du ska {trycka} här.|You should press here.
en knapp|a button|Var är {knappen}?|Where is the button?
noga|carefully|Läs texten {noga}.|Read the text carefully.
enligt|according to|{Enligt} läkaren är jag frisk.|According to the doctor I am healthy.
en instruktion|an instruction|Läs {instruktionen} först.|Read the instruction first.
att upprepa|to repeat|Kan du {upprepa} frågan?|Can you repeat the question?
tydlig|clear, distinct|Texten är {tydlig}.|The text is clear.`,
"Emergencies":`en ambulans|an ambulance|Vi behöver en {ambulans}!|We need an ambulance!
en brand|a fire (accident)|Det är en {brand} i huset.|There is a fire in the building.
att rädda|to rescue, to save|De {räddade} barnet.|They rescued the child.
en fara|a danger|Vi är inte i {fara}.|We are not in danger.
försiktig|careful|Du måste vara {försiktig}.|You must be careful.
ett vittne|a witness|Hon är {vittne}.|She is a witness.
en tjuv|a thief|{Tjuven} tog min cykel.|The thief took my bicycle.
att stjäla|to steal|Någon har {stulit} min väska.|Someone has stolen my bag.`,
"At the office":`en skrivare|a printer|{Skrivaren} fungerar inte.|The printer is not working.
ett avtal|an agreement, a contract|Vi har ett {avtal}.|We have an agreement.
en kalender|a calendar|Jag har glömt min {kalender}.|I have forgotten my calendar.
en deltagare|a participant|Mötet har tio {deltagare}.|The meeting has ten participants.
ett schema|a schedule|Har du sett {schemat}?|Have you seen the schedule?
en paus|a break|Vi tar en {paus}.|We are taking a break.
erfaren|experienced|Hon är en {erfaren} lärare.|She is an experienced teacher.
utrustning|equipment|Vi behöver ny {utrustning}.|We need new equipment.`,
"Doing the job":`att ansvara|to be responsible|Jag {ansvarar} för schemat.|I am responsible for the schedule.
att samarbeta|to cooperate|Vi {samarbetar} bra.|We cooperate well.
att förbereda|to prepare|Jag {förbereder} mötet.|I am preparing the meeting.
att avsluta|to finish, to conclude|Vi måste {avsluta} projektet.|We must finish the project.
att delta|to take part|Kan du {delta} i mötet?|Can you take part in the meeting?
att informera|to inform|Chefen {informerar} personalen.|The manager is informing the staff.
att organisera|to organise|Vem {organiserar} festen?|Who is organising the party?
att lösa|to solve|Vi kan {lösa} problemet.|We can solve the problem.`,
"Jobs and conditions":`arbetslös|unemployed|Han är {arbetslös} nu.|He is unemployed now.
en pension|a pension|Min pappa har {pension}.|My dad has a pension.
ett yrke|a profession|Vad har du för {yrke}?|What is your profession?
en anställd|an employee|Företaget har tjugo {anställda}.|The company has twenty employees.
att anställa|to employ, to hire|Vi vill {anställa} dig.|We want to hire you.
heltid|full time|Hon arbetar {heltid}.|She works full time.
deltid|part time|Jag arbetar {deltid}.|I work part time.
kompetens|competence, skill|Vi behöver din {kompetens}.|We need your competence.`,
"Planning":`en planering|planning|{Planeringen} är klar.|The planning is finished.
ett syfte|a purpose|Vad är {syftet} med mötet?|What is the purpose of the meeting?
att ställa in|to cancel|Vi måste {ställa in} mötet.|We must cancel the meeting.
senast|at the latest|Svara {senast} på fredag.|Answer on Friday at the latest.
att hinna|to have time to|Jag {hinner} inte idag.|I do not have time today.
direkt|directly, right away|Jag kommer {direkt}.|I am coming right away.
en risk|a risk|Det finns en {risk}.|There is a risk.
ett alternativ|an alternative|Vi har ett {alternativ}.|We have an alternative.`,
"Discussing":`att föredra|to prefer|Jag {föredrar} te.|I prefer tea.
att anse|to consider, to think|Hon {anser} att det är fel.|She considers that it is wrong.
att acceptera|to accept|Vi kan {acceptera} förslaget.|We can accept the proposal.
en diskussion|a discussion|Det var en lång {diskussion}.|It was a long discussion.
att sammanfatta|to summarise|Kan du {sammanfatta} mötet?|Can you summarise the meeting?
att nämna|to mention|Han {nämnde} inte priset.|He did not mention the price.
en fördel|an advantage|Det är en stor {fördel}.|It is a big advantage.
en nackdel|a disadvantage|Finns det någon {nackdel}?|Is there any disadvantage?`,
"Making progress":`ett framsteg|a step forward, progress|Du gör stora {framsteg}.|You are making great progress.
att öva|to practise|Jag {övar} varje dag.|I practise every day.
att klara|to manage, to pass (a test)|Hon {klarade} provet.|She passed the test.
en examen|a degree, an exam|Han har en {examen}.|He has a degree.
ett intresse|an interest|Musik är mitt största {intresse}.|Music is my greatest interest.
en förmåga|an ability|Hon har en fantastisk {förmåga}.|She has a fantastic ability.
en chans|a chance|Ge mig en {chans}!|Give me a chance!
modig|brave|Du är {modig}.|You are brave.`,
"Around Sweden":`norra|northern|Vi bor i {norra} Sverige.|We live in northern Sweden.
södra|southern|De reser till {södra} Sverige.|They are travelling to southern Sweden.
landsbygd|countryside|Hon bor på {landsbygden}.|She lives in the countryside.
ett område|an area|Det är ett lugnt {område}.|It is a calm area.
en skärgård|an archipelago|{Skärgården} är vacker.|The archipelago is beautiful.
ett slott|a castle|Vi besöker {slottet}.|We are visiting the castle.
en utsikt|a view|{Utsikten} är fantastisk.|The view is fantastic.
lokal|local|Vi köper {lokal} mat.|We buy local food.`,
"Traditions":`en tradition|a tradition|Det är en gammal {tradition}.|It is an old tradition.
påsk|Easter|Vi firar {påsk} i april.|We celebrate Easter in April.
midsommar|Midsummer|{Midsommar} är i juni.|Midsummer is in June.
nyår|New Year|Vi ses på {nyår}.|See you at New Year.
en gåva|a gift|Tack för {gåvan}!|Thank you for the gift!
en dans|a dance|Det är en svensk {dans}.|It is a Swedish dance.
en sång|a song|Barnen sjunger en {sång}.|The children are singing a song.
att fika|to have a coffee break|Ska vi {fika}?|Shall we have a coffee break?`,
"Comparing places":`modern|modern|Köket är {modernt}.|The kitchen is modern.
trång|cramped, tight|Lägenheten är {trång}.|The apartment is cramped.
smal|narrow|Gatan är {smal}.|The street is narrow.
smutsig|dirty|Skorna är {smutsiga}.|The shoes are dirty.
en skillnad|a difference|Vad är {skillnaden}?|What is the difference?
en likhet|a similarity|Det finns många {likheter}.|There are many similarities.
liknande|similar|Vi har {liknande} jobb.|We have similar jobs.
att jämföra|to compare|Du kan inte {jämföra} dem.|You cannot compare them.`,
"In the wild":`en svamp|a mushroom|Jag hittade en {svamp}.|I found a mushroom.
att plocka|to pick|Barnen {plockar} blommor.|The children are picking flowers.
ett bär|a berry|{Bären} är röda.|The berries are red.
en älg|an elk, a moose|Jag såg en {älg} igår.|I saw a moose yesterday.
en stig|a path|{Stigen} går till sjön.|The path goes to the lake.
ett tält|a tent|Vi sover i {tält}.|We sleep in a tent.
att bada|to bathe, to go swimming|Vi {badar} i sjön.|We are swimming in the lake.
en björn|a bear|Det finns {björnar} i skogen.|There are bears in the forest.`,
"Culture":`en konsert|a concert|{Konserten} börjar klockan sju.|The concert starts at seven o'clock.
en teater|a theatre|Vi går på {teater} ikväll.|We are going to the theatre this evening.
en bio|a cinema|Ska vi gå på {bio}?|Shall we go to the cinema?
en park|a park|{Parken} är stor.|The park is big.
en förening|an association, a club|Vi har en {förening}.|We have an association.
en medlem|a member|Är du {medlem}?|Are you a member?
en publik|an audience|{Publiken} var stor.|The audience was large.
populär|popular|Boken är {populär}.|The book is popular.`,
"Food culture":`en köttbulle|a meatball|Jag älskar {köttbullar}.|I love meatballs.
en grönsak|a vegetable|Vi äter mycket {grönsaker}.|We eat a lot of vegetables.
en måltid|a meal|Det var en god {måltid}.|It was a good meal.
söt|sweet|Tårtan är {söt}.|The cake is sweet.
en kaka|a biscuit, a small cake|Vill du ha en {kaka}?|Do you want a biscuit?
sur|sour|Äpplet är {surt}.|The apple is sour.
smör|butter|Vill du ha {smör} på brödet?|Do you want butter on the bread?
enkel|simple|Det är ett {enkelt} recept.|It is a simple recipe.`,
"City and environment":`kollektivtrafik|public transport|{Kollektivtrafiken} är dyr.|Public transport is expensive.
el|electricity|{Elen} är billig idag.|Electricity is cheap today.
skräp|rubbish|Det ligger {skräp} på gatan.|There is rubbish on the street.
att återvinna|to recycle|Vi måste {återvinna} mer.|We must recycle more.
en resurs|a resource|Vatten är en viktig {resurs}.|Water is an important resource.
en kvalitet|a quality (standard)|{Kvaliteten} är hög.|The quality is high.
teknik|technology|{Tekniken} är ny.|The technology is new.
en fabrik|a factory|{Fabriken} är stängd.|The factory is closed.`,
"Giving arguments":`ett argument|an argument|Det är ett bra {argument}.|It is a good argument.
dessutom|moreover, besides|{Dessutom} är det billigt.|Moreover it is cheap.
ändå|anyway, still|Vi går {ändå}.|We are going anyway.
faktiskt|actually|Det är {faktiskt} sant.|It is actually true.
en konsekvens|a consequence|Vad är {konsekvensen}?|What is the consequence?
emot|against|Jag är {emot} förslaget.|I am against the proposal.
framför allt|above all|Det är {framför allt} dyrt.|It is above all expensive.
kritik|criticism|Förslaget får {kritik}.|The proposal is receiving criticism.`,
"Society and rights":`en demokrati|a democracy|Sverige är en {demokrati}.|Sweden is a democracy.
en riksdag|a parliament|{Riksdagen} ligger i Stockholm.|The parliament is in Stockholm.
en politiker|a politician|{Politikern} svarar på frågor.|The politician is answering questions.
ett parti|a political party|Landet har åtta {partier}.|The country has eight political parties.
en domstol|a court (of law)|{Domstolen} har beslutat.|The court has decided.
ett brott|a crime|Det är ett {brott}.|It is a crime.
frihet|freedom|{Frihet} är viktigt.|Freedom is important.
jämställdhet|gender equality|{Jämställdhet} är ett mål.|Gender equality is a goal.`,
"Checking the news":`en journalist|a journalist|{Journalisten} har en fråga.|The journalist has a question.
en källa|a source|Vad är din {källa}?|What is your source?
att publicera|to publish|De {publicerar} artikeln idag.|They are publishing the article today.
en rubrik|a headline|{Rubriken} är stor.|The headline is big.
en undersökning|a survey, an investigation|{Undersökningen} är klar.|The survey is finished.
en procent|a per cent|Tio {procent} svarade nej.|Ten per cent answered no.
ett rykte|a rumour|Det är bara ett {rykte}.|It is just a rumour.
falsk|false, fake|Nyheten är {falsk}.|The news is false.`,
"The economy":`en ekonomi|an economy|{Ekonomin} växer.|The economy is growing.
en marknad|a market|{Marknaden} är liten.|The market is small.
en vinst|a profit|{Vinsten} är stor.|The profit is large.
en produkt|a product|{Produkten} är ny.|The product is new.
handel|trade, commerce|{Handeln} ökar.|Trade is increasing.
konkurrens|competition (in business)|{Konkurrensen} ökar.|Competition is increasing.
en industri|an industry|{Industrin} behöver personal.|The industry needs staff.
att producera|to produce|De {producerar} cyklar.|They produce bicycles.`,
"Looking ahead":`ett hopp|a hope|Det finns {hopp}.|There is hope.
att önska|to wish|Vad {önskar} du?|What do you wish for?
lycka|happiness, luck|{Lycka} till!|Good luck!
en utveckling|a development|{Utvecklingen} går snabbt.|The development is moving fast.
att förändra|to change, to transform|Vi kan {förändra} världen.|We can change the world.
att lita på|to trust|Jag {litar på} dig.|I trust you.
ett stöd|a support|Tack för ditt {stöd}!|Thank you for your support!
rättvis|fair, just|Det är inte {rättvist}.|It is not fair.`,
"Numbers 13 to 100":`tretton|thirteen|Han är {tretton} år.|He is thirteen years old.
fjorton|fourteen|Det är {fjorton} grader ute.|It is fourteen degrees outside.
femton|fifteen|Vi är {femton} personer.|We are fifteen people.
sexton|sixteen|Jag bor i lägenhet {sexton}.|I live in apartment sixteen.
sjutton|seventeen|Bussen går om {sjutton} minuter.|The bus leaves in seventeen minutes.
arton|eighteen|Hon är {arton} år.|She is eighteen years old.
nitton|nineteen|Kaffet kostar {nitton} kronor.|The coffee costs nineteen kronor.
trettio|thirty|April har {trettio} dagar.|April has thirty days.
fyrtio|forty|Resan tar {fyrtio} minuter.|The journey takes forty minutes.
femtio|fifty|Boken kostar {femtio} kronor.|The book costs fifty kronor.
sextio|sixty|En timme har {sextio} minuter.|An hour has sixty minutes.
sjuttio|seventy|Min pappa är {sjuttio} år.|My dad is seventy years old.
åttio|eighty|Bilen kör i {åttio}.|The car is doing eighty.
nittio|ninety|Filmen är {nittio} minuter lång.|The film is ninety minutes long.`,
"Big numbers and prices":`en miljon|a million|Landet har tio {miljoner} invånare.|The country has ten million inhabitants.`};

// Lessons whose words are not simply the lines above in order.
// Keys are theme numbers, counted from 0. Each word is theme.line, also counted from 0.
// A word keeps its number for ever, since saved progress refers to it. Add new lines last and arrange them here.
// set: taught as one ordered list, in screens of the sizes given in chunks.
// combine: [lowest, highest] number to build and practise after the list.
window.GROUPS = {
  3: { words: "57.7 3.1 57.5 3.6 3.0 3.2 3.3 3.4 3.5 3.7" },
  10: { words: "10.3 10.4 10.5 10.6 10.7 10.8 10.9 10.10" },
  56: { words: "56.8 56.9 56.0 56.1 56.10 56.2 56.11 56.3 56.12 56.13 56.4 56.14 56.15", set: "numbers", chunks: [7, 6] },
  57: { words: "10.0 57.0 57.1 57.2 10.1 57.3 57.4 10.2", set: "names", chunks: [8] },
  58: { words: "58.0 58.8 58.1 58.2 58.9 58.3 58.10 58.4 58.5 58.6 58.11 58.7 57.6", set: "names", chunks: [6, 7] },
  122: {
    words: "122.0 122.1 122.2 122.3 122.4 122.5 122.6 56.5 122.7 122.8 122.9 122.10 122.11 122.12 122.13 56.6",
    set: "numbers", chunks: [7, 9], combine: [21, 99],
    rule: { title: "Building numbers", text: "Write the ones straight after the tens, as one word.", rows: [21, 35, 99] },
  },
  123: {
    words: "56.7 123.0", set: "numbers", chunks: [2], combine: [101, 9999],
    rule: { title: "Hundreds and thousands", text: "Say the parts in the same order as in English, without a word for and.", rows: [200, 245, 1500, 3000] },
  },
};

// Short reading texts. after = index of the theme it follows. Lines: Swedish, {word to fill in later} | English.
// Questions: question | right answer | wrong | wrong
window.TEXTS=[
{name:"A family in Kalmar",after:6,lines:`Jag heter Sara och bor i Kalmar.|My name is Sara and I live in Kalmar.
Jag är {gift} med Johan.|I am married to Johan.
Vi har två {barn}, en son och en dotter.|We have two children, a son and a daughter.
Min mamma {bor} i Sundsvall.|My mum lives in Sundsvall.
Hon är läkare och arbetar mycket.|She is a doctor and works a lot.
På söndag {kommer} hon till oss.|On Sunday she is coming to us.
Då äter vi middag tillsammans.|Then we eat dinner together.`,ask:`How many children does Sara have?|Two|One|Three
What is Sara's mum's job?|Doctor|Teacher|Manager
When is she coming?|On Sunday|On Monday|On Friday`},
{name:"Erik's Monday",after:9,lines:`Erik {vaknar} klockan sju.|Erik wakes up at seven o'clock.
Han dricker kaffe och äter {frukost}.|He drinks coffee and eats breakfast.
Klockan åtta {tar} han bussen till jobbet.|At eight o'clock he takes the bus to work.
Han har ett möte före lunch.|He has a meeting before lunch.
Efter jobbet köper han mat.|After work he buys food.
På kvällen läser han en {bok}.|In the evening he reads a book.
Han är trött och somnar tidigt.|He is tired and falls asleep early.`,ask:`When does Erik wake up?|At seven|At eight|At six
How does he get to work?|By bus|By car|By bicycle
What does he do in the evening?|He reads|He cooks|He exercises`},
{name:"The weather this weekend",after:10,lines:`På fredag är det kallt och det {regnar}.|On Friday it is cold and it is raining.
På lördag {skiner} solen hela dagen.|On Saturday the sun shines all day.
Det är {varmt} och fint vid havet.|It is warm and nice by the sea.
På söndag är det sol på morgonen.|On Sunday there is sun in the morning.
Men på kvällen kommer det {regn}.|But in the evening there will be rain.
Ta med en jacka om du är ute sent.|Bring a jacket if you are out late.`,ask:`Which day is best for the beach?|Saturday|Friday|Sunday
What is the weather like on Friday?|Cold and rainy|Warm and sunny|Cold and sunny
What should you bring if you are out late?|A jacket|A map|Food`},
{name:"An email from the landlord",after:12,lines:`Hej!|Hello!
Tack för ditt mejl om {lägenheten}.|Thank you for your email about the apartment.
Den är ledig från den första maj.|It is available from the first of May.
Hyran är sju tusen kronor i {månaden}.|The rent is seven thousand kronor a month.
Det finns en tvättstuga i huset.|There is a laundry room in the building.
Du kan titta på lägenheten på {torsdag}.|You can look at the apartment on Thursday.
{Ring} mig om du har frågor.|Call me if you have questions.
Hälsningar, Anna|Regards, Anna`,ask:`When is the apartment available?|From the first of May|From the first of June|Today
How much is the rent?|7,000 kronor|8,000 kronor|5,000 kronor
When can you see it?|On Thursday|On Tuesday|On Saturday`},
{name:"A lost jacket",after:16,lines:`Jag har tappat min jacka.|I have lost my jacket.
Den är {svart} och ganska ny.|It is black and quite new.
Jag tror att jag glömde den på {bussen}.|I think that I forgot it on the bus.
Det var på tisdag, klockan fem.|It was on Tuesday, at five o'clock.
Mina {nycklar} är i jackan.|My keys are in the jacket.
Har du {hittat} den?|Have you found it?
Skicka ett meddelande till mig, tack!|Send me a message, please!`,ask:`What colour is the jacket?|Black|White|Blue
Where was it probably lost?|On the bus|At school|In a shop
What is in the jacket?|Keys|A phone|Money`},
{name:"A job advertisement",after:18,lines:`Vi söker en ny kollega till vår affär.|We are looking for a new colleague for our shop.
{Tjänsten} är på heltid och börjar i augusti.|The position is full-time and starts in August.
Du är trevlig och tycker om att {hjälpa} människor.|You are nice and like to help people.
Du talar svenska och engelska.|You speak Swedish and English.
Det är bra om du har {erfarenhet} från en affär.|It is good if you have experience from a shop.
Körkort är inte ett {krav}.|A driving licence is not a requirement.
Skicka din ansökan före den tionde juni.|Send your application before the tenth of June.`,ask:`Where is the job?|In a shop|In a school|In a restaurant
When does it start?|In August|In June|In May
What is not required?|A driving licence|English|Swedish`},
{name:"A student's week",after:23,lines:`Maja studerar på {universitetet} i Uppsala.|Maja studies at the university in Uppsala.
Hon har föreläsningar på måndag och onsdag.|She has lectures on Monday and Wednesday.
På tisdag {arbetar} hon i en affär.|On Tuesday she works in a shop.
På torsdag är hon på biblioteket.|On Thursday she is at the library.
Hon har ett viktigt {prov} på fredag.|She has an important test on Friday.
Hon är lite orolig, men hon har studerat {mycket}.|She is a little worried, but she has studied a lot.`,ask:`When does Maja have lectures?|On Monday and Wednesday|On Tuesday and Thursday|On Friday
Where does she work?|In a shop|At the library|At a hotel
How does she feel about the test?|A little worried|Very calm|Angry`},
{name:"Winter in the north",after:28,lines:`På {vintern} är dagarna korta i norr.|In winter the days are short in the north.
I december är det mörkt nästan hela dagen.|In December it is dark almost all day.
Många åker {skidor} eller går i skogen.|Many people ski or walk in the forest.
Det är kallt och du behöver varma {kläder}.|It is cold and you need warm clothes.
På natten kan du ibland se norrsken.|At night you can sometimes see the northern lights.
I mars är dagarna längre och {solen} är tillbaka.|In March the days are longer and the sun is back.`,ask:`What is December like?|Dark almost all day|Warm and light|Mostly rainy
What do many people do?|They ski|They swim|They cycle
When are the days longer?|In March|In January|In December`},
{name:"A message from Göteborg",after:31,lines:`Hej! Vi är i Göteborg nu.|Hi! We are in Gothenburg now.
{Resan} tog fem timmar med tåg.|The journey took five hours by train.
Hotellet ligger nära vattnet och rummet är fint.|The hotel is near the water and the room is nice.
Igår {besökte} vi ett museum.|Yesterday we visited a museum.
Idag ska vi åka {båt}.|Today we are going to go by boat.
Maten är god men ganska {dyr}.|The food is good but quite expensive.
Vi kommer hem på söndag.|We are coming home on Sunday.`,ask:`How did they travel to Gothenburg?|By train|By car|By plane
What did they do yesterday?|They visited a museum|They went by boat|They went home
What is the food like?|Good but expensive|Cheap but bad|Bad and expensive`},
{name:"News: a new cycle path",after:48,lines:`Kommunen ska bygga en ny cykelväg.|The municipality is going to build a new cycle path.
Den ska gå mellan {stationen} och universitetet.|It will run between the station and the university.
Många {cyklar} till jobbet varje dag.|Many people cycle to work every day.
Men vägen är smal och {farlig}.|But the road is narrow and dangerous.
Den nya vägen ska vara klar i september.|The new road will be finished in September.
En student säger att det är en bra idé.|A student says that it is a good idea.
Andra tycker att den är för {dyr}.|Others think that it is too expensive.`,ask:`What is being built?|A cycle path|A station|A school
When will it be finished?|In September|In March|In December
What is wrong with the road today?|It is narrow and dangerous|It is long and dark|It is closed`},
{name:"A cover letter",after:53,lines:`Jag heter Alex och söker {tjänsten} på biblioteket.|My name is Alex and I am applying for the position at the library.
Jag har bott i Skellefteå i tre {år}.|I have lived in Skellefteå for three years.
Jag har arbetat på en skola.|I have worked at a school.
Där lärde jag mig att arbeta med olika {människor}.|There I learned to work with different people.
Jag är självständig men tycker om {samarbete}.|I am independent but like collaboration.
Jag kan börja i augusti.|I can start in August.
Jag hoppas att vi kan ses snart.|I hope that we can meet soon.`,ask:`How long has Alex lived in Skellefteå?|Three years|Two years|One year
Where has Alex worked?|At a school|At a hospital|In a shop
When can Alex start?|In August|In June|Today`},
{name:"Warmer summers",after:54,lines:`{Klimatet} förändras och somrarna blir varmare.|The climate is changing and the summers are getting warmer.
Det regnar mindre på många platser.|It rains less in many places.
Jordbruket behöver mer {vatten} när det är varmt.|Agriculture needs more water when it is warm.
Värmen kan också vara svår för äldre människor.|The heat can also be difficult for older people.
Därför måste vi {skydda} både människor och natur.|Therefore we must protect both people and nature.
Många vill minska {utsläppen}.|Many people want to reduce the emissions.`,ask:`What is happening to the summers?|They are getting warmer|They are getting shorter|They are getting wetter
What does agriculture need more of?|Water|Sun|Roads
Who can find the heat difficult?|Older people|Students|Drivers`},
{name:"A journey that went wrong",after:90,lines:`I somras skulle vi åka till Visby.|Last summer we were going to go to Visby.
Först {missade} vi tåget.|First we missed the train.
Sedan glömde min bror sin {väska} på stationen.|Then my brother forgot his bag at the station.
När vi kom till hamnen hade {båten} redan gått.|When we came to the harbour the boat had already left.
Vi sov på ett litet hotell.|We slept at a small hotel.
Nästa dag var vädret {underbart}.|The next day the weather was wonderful.
Nu är det en rolig historia.|Now it is a funny story.`,ask:`What did they miss first?|The train|The boat|The bus
Where did they sleep?|At a hotel|At the station|On the boat
What was the weather like the next day?|Wonderful|Terrible|Cold`},
{name:"A note to the neighbours",after:96,lines:`Hej alla grannar!|Hello all neighbours!
På lördag ska jag ha {fest} i min lägenhet.|On Saturday I am having a party in my apartment.
Vi börjar klockan sju och {slutar} klockan elva.|We start at seven o'clock and finish at eleven o'clock.
Ring mig om vi {stör} er.|Call me if we disturb you.
På söndag städar jag {trappan}.|On Sunday I will clean the stairs.
Tack för att ni är så snälla!|Thank you for being so kind!
Hälsningar, Olof|Regards, Olof`,ask:`What happens on Saturday?|A party|A meeting|Cleaning
What should the neighbours do if there is a problem?|Call Olof|Write a letter|Call the police
What will Olof do on Sunday?|Clean the stairs|Have a party|Move out`},
{name:"A letter from the health centre",after:102,lines:`Du har fått en tid hos läkaren den femte mars.|You have been given an appointment with the doctor on the fifth of March.
Kom tio minuter före din tid.|Come ten minutes before your appointment.
Skriv ditt {personnummer} på blanketten.|Write your personal identity number on the form.
Du {behöver} inte betala före besöket.|You do not need to pay before the visit.
Ring oss först om du är {förkyld}.|Call us first if you have a cold.
Vill du ändra tiden?|Do you want to change the time?
Ring {senast} den fjärde mars.|Call on the fourth of March at the latest.`,ask:`When is the appointment?|The fifth of March|The fourth of March|The tenth of March
When should you arrive?|Ten minutes early|One hour early|Exactly on time
When should you call first?|If you have a cold|If you have paid|If you have children`},
{name:"News from the manager",after:106,lines:`Hej alla!|Hello everyone!
Tack för ett bra {samarbete} den här månaden.|Thank you for good cooperation this month.
På måndag börjar två nya {kollegor}.|On Monday two new colleagues start.
De ska hjälpa våra {kunder}.|They are going to help our customers.
Vi måste ställa in mötet på onsdag.|We must cancel the meeting on Wednesday.
Vi ses på torsdag klockan nio.|See you on Thursday at nine o'clock.
Läs {rapporten} före mötet.|Read the report before the meeting.`,ask:`Who starts on Monday?|Two colleagues|Two customers|A new manager
When is the new meeting?|On Thursday|On Wednesday|On Monday
What should everyone do first?|Read the report|Call a customer|Write an email`},
{name:"Town or countryside?",after:113,lines:`Karin bodde i Göteborg i tio år.|Karin lived in Gothenburg for ten years.
Nu bor hon på {landsbygden} utanför Östersund.|Now she lives in the countryside outside Östersund.
Hon tycker att livet är {lugnare} där.|She thinks that life is calmer there.
Huset är större och {hyran} är lägre.|The house is bigger and the rent is lower.
Men det är långt till affären och bussen går {sällan}.|But it is far to the shop and the bus rarely runs.
Ibland saknar hon sina vänner i staden.|Sometimes she misses her friends in the city.
Hon vill ändå inte {flytta} tillbaka.|She still does not want to move back.`,ask:`Where does Karin live now?|In the countryside|In Gothenburg|By the sea
What is better there?|The rent is lower|The bus runs often|The shop is near
What does she miss?|Her friends|Her job|Her house`},
{name:"News: fewer cars in town",after:120,lines:`Kommunen vill ha färre bilar i staden.|The municipality wants fewer cars in the town.
Från januari blir det dyrare att {parkera}.|From January it will be more expensive to park.
Men bussarna ska gå oftare.|But the buses will run more often.
Många är {nöjda} med förslaget.|Many are satisfied with the proposal.
Men några affärer är {oroliga}.|But some shops are worried.
De tror att de kommer att {förlora} kunder.|They think that they will lose customers.
Politikerna ska besluta i december.|The politicians will decide in December.`,ask:`What will be more expensive?|Parking|The bus|Housing
What will the buses do?|Run more often|Cost more|Stop in January
Why are some shops worried?|They may lose customers|They must move|They must pay tax`}
];

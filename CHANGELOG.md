# Ändringslogg

Versionsnummer: STORT.MELLAN.LITET
- STORT: ändringar som påverkar sparad data
- MELLAN: nya funktioner
- LITET: rättade fel och små justeringar

Vid varje ny version uppdateras `VERSION` i `index.html` och `V` i `sw.js`, så att telefonen hämtar den nya versionen.

## 2.18.0 – 2026-12-22
- Fynd som redan finns kan flyttas. Tryck på fyndet, välj Ändra och sedan Där jag står eller Vid siktet under Position. Med Behåll ligger fyndet kvar där det är.
- Rättat: på vissa iPhone kunde det orange siktet hamna lite ovanför den punkt som sparades. Nu stämmer de överens.

## 2.17.3 – 2026-12-20
- Hjälpen för Platser och Nytt fynd visar nu vad fyndens förkortningar står för, till exempel KA = Kantarell och KJ = Karl Johan.

## 2.17.2 – 2026-12-20
- Vid skalan 1 km och längre ut syns varken fyndens ikoner eller deras namnbrickor, inte heller när en plats är vald. Zoomar man in igen kommer de tillbaka.

## 2.17.1 – 2026-12-20
- De korta namnen skrivs nu utan mellanslag: KA1, KA2, KJ1.

## 2.17.0 – 2026-12-20
- Nya fynd får korta namn: sortens två första bokstäver med stora bokstäver och ett nummer, t.ex. KA 1, KA 2 för Kantarell och BL 1 för Blåbär. Karl Johan blir KJ. Numreringen gäller per plats.
- Fynd som redan finns behåller sina namn. Ett gammalt namn som Kantarell 2 räknas med, så nästa blir KA 3.

## 2.16.1 – 2026-12-20
- Rättat: när man döpte om ett fynd och tryckte Spara försvann namnbrickorna. Nu ligger de kvar och visar det nya namnet.

## 2.16.0 – 2026-12-20
- Nya hjälpknappar: ett frågetecken uppe i rutan i menyn. Trycker man på det öppnas ett hjälpfönster på kartan som förklarar hur den delen fungerar. Fönstret stängs med krysset.
- Förklaringen under Synka ligger nu i hjälpfönstret i stället för direkt i rutan.

## 2.15.0 – 2026-12-20
- Nya zoomknappar till höger på kartan: plus för att zooma in och minus för att zooma ut. De ligger under knappen för karttyp, och när telefonen ligger ner bredvid positionsknappen.

## 2.14.2 – 2026-12-20
- Fyndens namnbrickor ligger kvar hela tiden så länge platsen är vald, även när man trycker på kartan eller öppnar ett fynds stora ruta. De byts när man väljer något annat i menyn och tas bort med positionsknappen.

## 2.14.1 – 2026-12-20
- Fyndens namnbrickor finns kvar på kartan när man stänger ett fynds stora ruta.

## 2.14.0 – 2026-12-20
- När man väljer en plats visas namnbrickor för alla fynd på platsen. Trycker man på en bricka öppnas fyndets stora ruta.

## 2.13.1 – 2026-12-20
- Fyndets namnbricka har nu samma storlek som platsens namnbricka.

## 2.13.0 – 2026-12-20
- När man väljer ett fynd i menyn visas nu först en liten namnbricka vid fyndet. Trycker man på brickan öppnas den stora rutan med alla uppgifter.
- Rättat: filen som gör att appen fungerar utan nät hade blivit tom i version 2.10.0. Den är nu återställd.

## 2.12.1 – 2026-12-20
- På iPhone ligger knappen som tar fram den dolda knappraden nu under sökknappen uppe till vänster.

## 2.12.0 – 2026-12-20
- På iPhone kan knappraden längst ner dras ner och döljas. En liten knapp med tre streck tar fram den igen.
- Rättat: i iPhone-appen kunde ett vitt fält synas under knappraden. Appen känner nu av det och fyller ut hela skärmen.

## 2.11.0 – 2026-12-20
- På iPhone visar menyn längst ner appens namn och versionsnummer överst.

## 2.10.0 – 2026-12-20
- På iPhone kan rutan längst ner dras ner med fingret för att stängas, som i Apples egna appar. Ta tag i rubriken eller det lilla strecket överst.

## 2.9.0 – 2026-12-20
- Positionsknappen (siktet uppe till höger) stänger nu alla öppna menyer, listor och rutor med ett tryck och för kartan tillbaka till din position. Knappen går att trycka på även när en meny är öppen.

## 2.8.2 – 2026-12-20
- Fyndens ikoner syns ett zoomsteg tidigare, när skalan visar 300 m (500 m i södra och mellersta Sverige) i stället för 200 m.

## 2.8.1 – 2026-12-19
- När du stänger en plats eller ett spår kommer du tillbaka till listan Platser & spår. Stäng listan för att se bara kartan.

## 2.8.0 – 2026-12-19
- En genomskinlig skala i meter och kilometer visas nederst till vänster på kartan.

## 2.7.1 – 2026-12-19
- Dela skickar nu bara en kartlänk, direkt när man trycker. För spår pekar länken på starten.

## 2.7.0 – 2026-12-19
- Dela en plats, ett fynd eller ett spår: som fil till någon annan med Skogskartan, som kartlänk eller, för spår,
  som GPX. En plats kan delas med eller utan sina fynd.
- Saker i en hämtad fil som appen inte kan visa hoppas över.
- Versionen visas inte längre under Synka.

## 2.6.4 – 2026-12-19
- Versionen visas med liten text under Skogskartan i menyn.
- Spår heter nu Nytt spår i menyn och ligger direkt under Nytt fynd.

## 2.6.3 – 2026-12-19
- Listan heter nu Platser & spår, och namnet får plats på en rad i menyn.

## 2.6.2 – 2026-12-19
- Mina saker heter nu Mina platser och spår.

## 2.6.1 – 2026-12-19
- Karttyp ligger nu på kartans högra kant även på iPad, i stället för i menyn. Terräng, Karta och Satellit
  fälls ut bredvid knappen.

## 2.6.0 – 2026-12-19
- Sök på kartan: egna platser, fynd och spår visas medan du skriver. Tryck Sök för att även hitta orter och platser
  via OpenStreetMap, eller skriv koordinater. En träff kan sparas som plats.

## 2.5.0 – 2026-12-18
- Gå till: navigera till ett fynd, en plats eller bilen direkt i appen. En pil visar riktningen, avståndet räknas
  ner och en linje visas på kartan. Pilen visar fågelvägen. Appen säger till när du är framme.

## 2.4.0 – 2026-12-18
- Kompass på kartan: en knapp visar var norr är och riktningen i grader, och en kägla vid den blå pricken
  visar åt vilket håll enheten pekar. Kartan har fortfarande norr uppåt.

## 2.3.0 – 2026-12-18
- Nytt fynd har färdiga val. Svamp: Kantarell, Trattkantarell och Karl Johan.
  Bär: Blåbär, Lingon, Smultron, Hallon och Björnbär. Valet blir fyndets namn.
- Flera fynd av samma sort på en plats numreras: Blåbär, Blåbär 2, Blåbär 3. Eget namn går fortfarande att skriva.
- Rättat: rätt fynd öppnas från listan även när flera fynd har samma position.

## 2.2.3 – 2026-12-18
- Promenad heter nu spår i hela appen. Spår som redan är sparade behåller sina namn.

## 2.2.2 – 2026-12-18
- Hämta data från fil: saker som tidigare tagits bort på enheten kan hämtas tillbaka med en knapp.

## 2.2.1 – 2026-12-18
- Hämta data från fil: resultatet visas i rutan tills du stänger den, med vad filen innehöll och vad
  som är nytt, ändrat, borttaget eller överhoppat. Fel förklaras i klartext.
- Knappen fungerar säkrare på iPhone, alla filer går att välja och samma fil kan väljas igen.

## 2.2.0 – 2026-12-18
- Fynd, platser och promenader kan visas i Apple Kartor, Google Maps och Magic Earth.
  Det ersätter vägbeskrivningen. Gå till bilen fungerar som förut.

## 2.1.0 – 2026-12-18
- Koordinaterna visas i fyndets ruta på kartan och längst ner på platsen, som decimalgrader och
  som grader, minuter och sekunder. Bra när du vill lägga in fyndet i Kompass på Apple Watch.

## 2.0.1 – 2026-12-18
- När du öppnar en plats, ett fynd, bilen eller en promenad går kartan dit och stannar kvar.
  GPS:en flyttar inte längre bort kartan. Tryck på siktknappen för att gå tillbaka till dig.
- iPhone: platsens nål syns ovanför rutan i stället för att hamna bakom den.

## 2.0.0 – 2026-12-18
- Områden är borta. Nu finns platser, t.ex. Slangen, med fynd i. Platsen har en egen nål med namnet på kartan.
- Gamla områden blir platser automatiskt, med nålen mitt bland fynden. Fynden finns kvar.
- Ny plats sparar en plats. Den nya knappen Nytt fynd sparar ett fynd i en plats.
- Fynden i en plats visas på kartan när du zoomar in. Tryck på platsens nål för att se dem i en lista.
- Pilen bredvid en plats i Mina saker visar eller döljer fynden på platsen.
- Platsens nål kan flyttas när du ändrar platsen.
- Om en plats tas bort finns fynden kvar under Utan plats.

## 1.5.0 – 2026-12-18
- Appen heter nu Skogskartan. Sparad data och gamla synkfiler fungerar som förut.
- iPad och andra stora skärmar: menyn är smalare, och en knapp på kartan döljer och öppnar den.
  Appen kommer ihåg valet.

## 1.4.0 – 2026-12-18
- iPad och andra stora skärmar: menyn nertill är borta. I stället finns en gemensam meny till vänster
  med Ny plats, Bilen, Promenad, Mina saker och Karttyp, och det du öppnar visas under menyn.
  Kartan ligger alltid bredvid.
- iPhone behåller menyn nertill, även när telefonen ligger ner.

## 1.3.2 – 2026-12-18
- Appikonen har fått en tunn gul kant runt kantarellfotot.

## 1.3.1 – 2026-12-18
- Ny appikon: ett foto av en kantarell i mossan.

## 1.3.0 – 2026-12-15
- iPad och andra breda skärmar: dialogrutor visas som en panel till vänster, skild från kartan.
  Kartan krymper till ytan bredvid och siktet hamnar mitt på den synliga kartan.
- iPhone behåller rutan som glider upp underifrån.

## 1.2.1 – 2026-12-15
- Ny appikon med en kantarell i stället för flugsvamp.
- Svampnålarna på kartan och i listan visar en gyllene kantarell.

## 1.2.0 – 2026-12-15
- Områden ritas inte längre på kartan. De är grupper som du lägger fynd i.
- Nytt område skapas direkt när du sparar ett fynd, eller under Mina saker.
- Appen föreslår området som har fynd närmast dig (inom 500 m), annars det område du senast använde.
- Ett område visar alla sina fynd på kartan och det närmaste fyndet från där du står.

## 1.1.0 – 2026-12-15
- Områden: rita en gräns på kartan runt t.ex. "Svampskogen 1".
- Nya fynd inom gränsen hamnar automatiskt i området, eller välj område själv.
- Fynd som redan låg inom gränsen kopplas till området när det skapas.
- Mina saker visar fynden grupperade per område. Tryck på ett område för att se det på kartan.
- Områden kan byta namn, få ny gräns och tas bort. Fynden finns då kvar utan område.
- Områden följer med i synkfilen. Gamla synkfiler fungerar fortfarande.

## 1.0.0 – 2026-12-15
- Första versionen.
- Terrängkarta, vanlig karta och satellitbild.
- GPS-position, och kartan kan följa dig.
- Spara platser för svamp, bär och annat, där du står eller vid siktet.
- Spara var bilen står och få vägbeskrivning tillbaka.
- Spela in promenader med sträcka och tid.
- Synka mellan enheter via fil (AirDrop) och exportera till GPX.
- Öppna platser i Apple Kartor eller Magic Earth.

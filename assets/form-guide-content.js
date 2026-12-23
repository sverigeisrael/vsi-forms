/* User-facing guidance only. No permissions, persistence or submission logic. */
window.VsiFormGuides = Object.freeze({
  styrelse: {
    title: 'Kontrollera föreningens styrelse',
    intro: 'Börja med styrelselistan. Kontrollera sedan ansvariga och föreningens publika uppgifter. Bekräfta och skicka in när allt stämmer.',
    after: 'Uppgifterna lämnas till administrationen för behandling. Att öppna länken eller välja en person är inte samma sak som att skicka in.',
    readOnly: {
      selector: '#visning-banner',
      title: 'Läs föreningens styrelseuppgifter',
      intro: 'Det här är en skrivskyddad sammanställning. Du kan läsa föreningens funktionärer och uppgifter. Kontakta administrationen om något behöver ändras.',
      after: 'Den här länken skickar inte in några ändringar. En behörig kontakt behöver använda en aktuell redigeringslänk för att rätta uppgifter.',
      short: ['Läs styrelselistan.', 'Se vem som är ansvarig och kontrollera föreningens uppgifter.', 'Meddela administrationen om något är fel.'],
      steps: [
        ['Läs styrelselistan', 'Här visas föreningens funktionärer och uppdrag. Du kan inte redigera listan i den här vyn.', '#sektioner-container'],
        ['Se medlemsansvarig', 'Här visas vem som är registrerad som kontakt för medlemsärenden.', '#medl-ansv-rad'],
        ['Se kalenderansvarig', 'Här visas vem som har utsetts för kalenderuppdraget.', '#kal-admin-rad'],
        ['Läs föreningens publika uppgifter', 'Kontrollera kontaktuppgifterna. Kontakta administrationen om något inte stämmer.', '#fs-epost']
      ]
    },
    short: ['Kontrollera vilka som ingår i styrelsen och deras roller.', 'Se över medlemsansvarig, kalenderansvarig och föreningsuppgifter.', 'Bekräfta att listan är aktuell och skicka in.'],
    steps: [
      ['Kontrollera styrelselistan', 'Kontrollera personerna under respektive roll. Ta bort dem som har slutat och lägg till rätt personer. Ombud till kongressen lämnas via ombudsbekräftelsen, inte i den här listan.', '#sektioner-container'],
      ['Vem får föreningens mejl?', 'Öppna Vilka får föreningsmejl? och se vilka som ska ta emot vidarebefordrad föreningspost. Detta är ett annat val än kalenderansvarig och medlemsansvarig.', '#fm-vaxel'],
      ['Välj medlemsansvarig', 'Kontrollera vem som ska få medlemsärenden via mejl. Om inget annat väljs används normalt ordföranden som standard. Uppdraget ger inte automatiskt rätt att redigera i MyClub.', '#medl-ansv-rad'],
      ['Välj kalenderansvarig', 'Välj vem som ska lämna föreningens evenemang. Den personen får efter behandling en personlig länk med instruktioner. Detta är ett separat uppdrag från medlemsansvarig.', '#kal-admin-rad'],
      ['Kontrollera föreningens publika uppgifter', 'Se över de uppgifter som ska visas på föreningens sida. Ange bara kontaktuppgifter som är avsedda att vara offentliga.', '#fs-epost'],
      ['Bekräfta och skicka', 'Kryssa i att uppgifterna är aktuella. Välj sedan Skicka in styrelselistan och invänta bekräftelsen på sidan.', '#bekr-checkbox']
    ],
    faq: [['Kan samma person vara medlemsansvarig och kalenderansvarig?', 'Ja. Välj personen i båda fälten om det är föreningens beslut. Uppdragen är fortfarande separata.'], ['Får någon MyClub-behörighet bara genom att väljas här?', 'Val av medlemsansvarig eller kalenderansvarig ger inte automatiskt MyClub-behörighet. Eventuella val av MyClub-administratör hanteras separat.'], ['Varför kan jag inte ändra något?', 'Länken kan vara skrivskyddad eller ha gått ut. Använd en aktuell redigeringslänk från administrationen.']]
  },
  uppdatera: {
    title: 'Kontrollera dina funktionärsuppgifter',
    intro: 'Det här gäller dina egna uppgifter. Kontrollera kontaktuppgifter och uppdrag, skriv en kommentar vid behov och skicka in även om allt stämmer.',
    after: 'Ditt svar lämnas till administrationen. Ett inskickat svar är inte i sig ett beslut om nya uppdrag eller behörigheter.',
    short: ['Kontrollera namn och kontaktuppgifter.', 'Kontrollera uppdrag och skriv vid behov en kommentar.', 'Skicka in din bekräftelse.'],
    steps: [
      ['Kontrollera ditt namn', 'Se efter att förnamn och efternamn är rätt. Detta är din personliga uppgiftskontroll, inte föreningens styrelseanmälan.', '#f-fornamn'],
      ['Se över dina kontaktuppgifter', 'Kontrollera särskilt e-post, telefon och postadress. Rätta det som har ändrats.', '#f-epost'],
      ['Kontrollera dina uppdrag', 'Se efter vilka uppdrag som stämmer. Meddela ändringar i kommentaren om något är oklart. Du kan inte själv ge dig ett nytt administratörsuppdrag genom detta formulär.', '#funktioner-grid'],
      ['Lämna en kommentar vid behov', 'Beskriv till exempel en avgång, ny adress eller annan uppgift som administrationen behöver förstå.', '#f-kommentar'],
      ['Skicka in bekräftelsen', 'Skicka även om alla uppgifter redan stämmer. Att bara öppna länken registrerar inget svar.', '#skicka-knapp']
    ],
    faq: [['Behöver jag ändra något om allt stämmer?', 'Nej, men skicka in bekräftelsen så att administrationen får ditt svar.'], ['Kan jag utse föreningens styrelse här?', 'Nej. Föreningens styrelselista hanteras i ett separat styrelseformulär.']]
  },
  'ladda-upp': {
    title: 'Lämna föreningens handlingar',
    intro: 'Kontrollera förening, handling och år. Välj sedan rätt PDF och skicka in. Vid ombudsbekräftelse anger du också vilka personer föreningen har utsett.',
    after: 'Handlingarna lämnas för granskning. Inskickat betyder inte automatiskt godkänt eller arkiverat.',
    short: ['Kontrollera vilken handling och vilket år länken gäller.', 'Välj dokumenttyper eller ombud om sådana steg visas.', 'Bifoga PDF och skicka in.'],
    steps: [
      ['Kontrollera handling och år', 'Kontrollera att rätt förening, dokumenttyp och verksamhetsår visas. Om länken gäller fel handling eller år, be administrationen om rätt länk.', '#dok-typ'],
      ['Markera vilka handlingar som ingår', 'Om en PDF innehåller flera handlingar: markera bara de dokumenttyper som verkligen ingår i filen.', '#samling-sektion'],
      ['Ange föreningens ombud', 'Välj föreningens beslutade ombud och eventuella ersättare. Kontrollera antal och namn. Bifoga även det beslutsunderlag som efterfrågas. Detta är mandatsteget, inte personens deltagaranmälan till kongressen.', '#ombud-sok'],
      ['Välj PDF-filen', 'Välj rätt PDF från din enhet. Formuläret visar vilka filer du valt och meddelar om filtyp eller storlek inte godtas. De valda PDF-filerna får tillsammans vara högst 10 MB.', '#fil-input'],
      ['Skicka in och invänta bekräftelse', 'Välj Skicka in när rätt filer och eventuella extra uppgifter är klara. Vänta tills uppladdningen och inskickningen har slutförts.', '#upload-knapp']
    ],
    faq: [['Kan jag skicka ett foto i stället för en PDF?', 'Det här dokumentformuläret tar emot PDF. Spara handlingen som PDF eller kontakta administrationen om du behöver hjälp.'], ['Vad är skillnaden mellan ombudsbekräftelse och kongressanmälan?', 'Ombudsbekräftelsen visar vilka föreningen har utsett. Deltagaren anmäler sedan sitt deltagande och sina praktiska val separat.'], ['Är handlingen godkänd när jag skickat in?', 'Nej. Inskickat underlag behöver granskas. Följ besked från administrationen om komplettering behövs.']]
  },
  kongress: {
    title: 'Anmäl deltagande till kongressen',
    intro: 'Samma formulär används för alla deltagarroller. Du kan anmäla upp till 14 personer i samma anmälan, till exempel en medföljande eller föreningens ombud. Kostnaden räknas ut per person och för hela anmälan.',
    after: 'Roll, eventuell subvention och betalning kontrolleras separat. Ett rollval ger inte automatiskt mandat och ett betalningsval betyder inte att betalningen är mottagen.',
    short: ['Kontrollera dina uppgifter och välj roll och deltagande.', 'Välj hur din kostnad ska betalas.', 'Lägg till fler personer vid behov, kontrollera sammanställningen och skicka.'],
    steps: [
      ['Kontrollera uppgifter och roll', 'Namn och e-post kommer från din personliga länk. Välj den roll du anmäler dig som. Ombudsmandatet behöver vara beslutat och bekräftat separat av föreningen.', '[name="fornamn"]'],
      ['Välj deltagande, logi och måltider', 'Välj de alternativ du behöver. Alternativ som ingår i ett kongresspaket kan inte väljas en gång till. Ska någon följa med dig och dela dina val, välj tvåpersonsalternativen.', '#options'],
      ['Beskriv resa och särskilda behov', 'Ange relevanta reseuppgifter, kostönskemål och tillgänglighetsbehov. Lämna fälten tomma om de inte behövs.', '[name="specialkost"]'],
      ['Välj hur det ska betalas', 'Har du en kostnad väljer du om den faktureras enskilt eller samfaktureras med en annan person i anmälan. Den som betalar väljer betalningssätt: privat via Swish, faktura till föreningen eller föreningens saldo.', '#betalning-1'],
      ['Lägg till fler personer', 'Välj + Lägg till person för varje person du vill anmäla, högst 14 personer. En medföljande delar en annan persons tvåpersonsval och kostar inget extra. Föreningens ombud väljs ur listan om en sådan visas – andra personer anmäls som övriga deltagare.', '#add-person'],
      ['Kontrollera sammanställningen', 'Sammanställningen visar kostnaden för varje person, vem som betalar och summan för hela anmälan.', '#summary'],
      ['Skicka anmälan', 'Skicka anmälan och invänta bekräftelsen på sidan. Är något fel markeras fältet och du får veta vad som behöver rättas.', '#submit']
    ],
    faq: [['Blir jag ombud när jag väljer Ombud?', 'Nej. Rollen jämförs med föreningens godkända ombudsunderlag.'], ['Hur anmäler jag min respektive?', 'Välj tvåpersonsalternativ för dig själv, lägg till en person och välj Medföljande. Personen ingår då i dina val.'], ['Vad betyder samfaktura?', 'Personens kostnad läggs på en annan persons betalningsunderlag i samma anmälan, så att det blir en betalning för flera personer.'], ['Har jag betalat när jag skickat anmälan?', 'Nej. Betalning hanteras och kontrolleras separat.'], ['Varför fungerar inte min gamla länk?', 'Be administrationen om en aktuell personlig länk om den gamla inte fungerar eller har gått ut.']]
  },
  'kongress-intresse': {
    title: 'Intresseanmälan till kongressen',
    intro: 'Här anmäler du intresse för att delta i kongressen. Det är inte själva anmälan – när intresseanmälan har godkänts får du en personlig länk till anmälningsformuläret via e-post.',
    after: 'Intresseanmälan behandlas av förbundets administration. Du får besked via e-post.',
    short: ['Fyll i namn och e-post.', 'Välj hur du vill delta och hur många ni är.', 'Godkänn hanteringen av uppgifterna och skicka.'],
    steps: [
      ['Fyll i dina uppgifter', 'Ange namn och en e-postadress som du läser – länken till anmälningsformuläret skickas dit. Telefon och medlems-ID är frivilliga.', '[name="fornamn"]'],
      ['Välj hur du vill delta', 'Välj den roll du vill delta som. Roller som ombud eller styrelseuppdrag kontrolleras av administrationen.', '[name="onskad_roll"]'],
      ['Ange antal personer', 'Ange hur många personer anmälan gäller, inklusive dig. Alla personer anmäls sedan i samma anmälningsformulär.', '[name="antal"]'],
      ['Godkänn och skicka', 'Godkänn att uppgifterna används för kongressanmälan och skicka. Invänta bekräftelsen på sidan.', '#submit']
    ],
    faq: [['Är jag anmäld nu?', 'Nej. Det här är en intresseanmälan. När den godkänns får du en personlig länk för själva anmälan.'], ['Hur länge sparas uppgifterna på hemsidan?', 'De tas bort från hemsidan när förbundets administration har tagit emot dem.']]
  },
  kalender: {
    title: 'Lämna ett evenemang till kalendern',
    intro: 'Beskriv föreningens evenemang så att besökaren förstår vad som händer, när det börjar och var det är. Förslaget lämnas till granskning.',
    after: 'Evenemanget sparas som utkast. Administrationen granskar före eventuell publicering.',
    short: ['Skriv en tydlig rubrik och välj datum och tid.', 'Ange plats och beskriv evenemanget.', 'Skicka för granskning.'],
    steps: [
      ['Skriv en rubrik', 'Beskriv kort vad aktiviteten handlar om. Kontrollera att rätt förening visas ovanför formuläret.', '[name="rubrik"]'],
      ['Ange datum och tid', 'Välj evenemangets datum och fyll i starttid om den är bestämd.', '[name="datum"]'],
      ['Ange plats', 'Fyll i ort och adress så att deltagarna hittar rätt.', '[name="ort"]'],
      ['Beskriv evenemanget', 'Berätta vad som händer och skriv praktisk information som deltagarna behöver.', '[name="beskrivning"]'],
      ['Skicka för granskning', 'Kontrollera uppgifterna och skicka. Invänta bekräftelsen i formuläret.', '#form button']
    ],
    faq: [['Publiceras evenemanget direkt?', 'Nej. Det sparas som utkast och behöver granskas.'], ['Får jag dela min länk?', 'Nej. Länken är personlig och tidsbegränsad. Be administrationen om en ny om den har gått ut.'], ['Är detta samma sak som MyClub-behörighet?', 'Nej. Kalenderuppdrag och MyClub-behörighet är separata saker.']]
  },
  kost: {
    title: 'Lämna kostönskemål',
    intro: 'Kontrollera att länken gäller dig. Markera de kostalternativ som stämmer och skriv en kort kommentar vid behov.',
    after: 'Ditt svar lämnas som kostunderlag för arrangemanget. Kontrollera bekräftelsen på sidan.',
    short: ['Kontrollera namn och arrangemang.', 'Markera kostalternativ och eventuell kommentar.', 'Skicka även om du inte har några särskilda önskemål.'],
    steps: [
      ['Kontrollera namn', 'Se efter att rätt namn visas och att länken gäller rätt arrangemang. Använd din egen länk.', '#vis-namn'],
      ['Markera kostönskemål och allergier', 'Markera de alternativ som stämmer in på dig. Lämna allt okryssat om du inte har några särskilda önskemål.', '#kryss-grid'],
      ['Skriv en kommentar vid behov', 'Förtydliga information som behöver komma fram. Kommentaren har en gräns på 80 tecken.', '#kommentar'],
      ['Skicka in svaret', 'Skicka även om du inte behöver någon specialkost, så att ditt svar registreras.', '#skicka-btn']
    ],
    faq: [['Måste jag välja något alternativ?', 'Nej. Du kan skicka utan kryss om du inte har särskilda kostönskemål.'], ['Vad gör jag om informationen inte ryms?', 'Skriv det viktigaste och kontakta arrangören om du behöver lämna mer information.']]
  },
  bekraftelse: {
    title: 'Kontrollera din kongressbekräftelse',
    intro: 'Läs sammanställningen. Bekräfta att allt stämmer eller ange vad som behöver korrigeras.',
    after: 'Ditt svar lämnas till administrationen. En begärd korrigering är inte automatiskt en ändrad beställning eller betalning.',
    short: ['Läs beställning, boende och övriga uppgifter som visas.', 'Välj om allt stämmer eller om något behöver rättas.', 'Skicka bekräftelsen.'],
    steps: [
      ['Kontrollera namn och sammanställning', 'Kontrollera att länken gäller dig. Läs igenom de delar som visas, till exempel beställning, betalning, boende, måltider och resa.', '#vis-namn'],
      ['Välj om uppgifterna stämmer', 'Välj Ja om allt är rätt. Välj Nej om du behöver meddela en korrigering.', '#btn-ja'],
      ['Beskriv korrigeringen', 'Skriv tydligt vilken uppgift som ska rättas. Den här rutan visas efter att du valt att meddela en korrigering.', '#kommentar'],
      ['Skicka din bekräftelse', 'Skicka när du har valt ett svar och invänta besked på sidan.', '#skicka-btn']
    ],
    faq: [['Varför ser jag inte alla delar?', 'Sammanställningen visar de uppgifter som finns för din anmälan.'], ['Ändras min bokning direkt om jag skriver en kommentar?', 'Kommentaren är ett meddelande till administrationen. Invänta hanteringen av korrigeringen.']]
  },
  inlagg: {
    title: 'Lämna ett inlägg till hemsidan',
    intro: 'Skriv rubrik och text. Lägg till ingress, kategori och bild om det behövs. Granska sedan innehållet och skicka in.',
    after: 'Inlägget publiceras på hemsidan när inskickningen lyckas. Läs därför igenom texten och kontrollera det publika namnet innan du skickar.',
    short: ['Kontrollera skribentnamn och skriv rubrik och text.', 'Lägg till valfria uppgifter och eventuell bild.', 'Granska allt och skicka för publicering.'],
    steps: [
      ['Kontrollera namnet som visas', 'Kontrollera namnet eller pseudonymen som ska användas för inlägget. Din personliga länk styr vem som lämnar materialet.', '#f-pseudonym'],
      ['Skriv rubrik och text', 'Välj en tydlig rubrik och skriv själva inlägget. Dela gärna upp texten i lättlästa stycken.', '#f-rubrik'],
      ['Lägg till ingress och kategori', 'En kort sammanfattning hjälper läsaren. Välj kategori om det är relevant för ditt inlägg.', '#f-ingress'],
      ['Bifoga bild vid behov', 'Välj en bild i ett format som formuläret godtar och kontrollera beskedet om uppladdningen.', '#f-bild'],
      ['Skicka in', 'Kontrollera innehållet noga: inskickningen publicerar inlägget. Läs eventuell information om bilden inte kunde följa med.', '#skicka-knapp']
    ],
    faq: [['Kan jag använda någon annans personliga länk?', 'Använd din egen länk. Be administrationen om en ny om den inte fungerar.'], ['Ger kalenderrollen rätt att skriva inlägg?', 'Nej. Behörighet för inlägg till hemsidan och kalenderuppdrag hanteras separat.']]
  },
  utlagg: {
    title: 'Redovisa dina utlägg',
    intro: 'Fyll i vem utläggen gäller, vad de avser och en rad per utlägg. Bifoga underlag och kontrollera summan innan du skickar.',
    after: 'Underlaget lämnas till administratören. Inskickat betyder inte att ersättning redan är godkänd eller utbetald.',
    short: ['Kontrollera mottagande organisation och dina uppgifter.', 'Beskriv ändamål och lägg in utlägg samt kvitton.', 'Kontrollera totalen och skicka, eller spara en PDF.'],
    steps: [
      ['Kontrollera dina uppgifter', 'Ange de person- och kontouppgifter som efterfrågas för ersättningen. Kontrollera organisationen om en väljare visas.', '#f-namn'],
      ['Beskriv ändamålet', 'Berätta kort varför utlägget gjordes och vilket sammanhang det gäller.', '#f-andamal'],
      ['Lägg in utläggen', 'Använd en rad per utlägg. Ange datum, kategori, beskrivning och belopp enligt tabellens fält. Lägg till fler rader vid behov.', '#utlagg-tabell-wrap'],
      ['Bifoga kvitton', 'Välj kvittofiler och kontrollera att rätt underlag kom med. Läs eventuella felmeddelanden innan du fortsätter.', '#kvitto-sektion'],
      ['Kontrollera och lämna in', 'Kontrollera totalsumman. Skicka till administratören när underlaget är färdigt. Spara PDF är ett separat alternativ och skickar inte i sig in underlaget.', '#knappar-rad']
    ],
    faq: [['Är ersättningen utbetald när jag skickat?', 'Nej. Administratören behöver behandla underlaget.'], ['Vad gör Spara PDF?', 'Den öppnar utskriftsfunktionen där du kan välja att spara som PDF. Det är inte samma sak som att skicka in.']]
  },
  arende: {
    title: 'Hantera ditt tilldelade ärende',
    intro: 'Läs ärendet och de meddelanden som visas. Vilka åtgärder du kan göra beror på om du äger eller biträder ärendet och om det är avslutat.',
    after: 'Svaret lämnas till VSI Admin för utskick. En intern kommentar går inte till den ursprungliga avsändaren.',
    short: ['Läs ärendet och senaste meddelandet.', 'Skriv svar eller intern kommentar beroende på din roll.', 'Kontrollera mottagare och om ärendet ska bockas av.'],
    steps: [
      ['Läs ärendet', 'Kontrollera avsändare, status och vilka som är tilldelade. Läs de senaste meddelandena innan du agerar.', '#meddelanden'],
      ['Svara avsändaren', 'Om du äger ett öppet ärende kan du skriva ett svar här. Kontrollera texten och om ärendet ska bockas av efter svaret.', '#svar'],
      ['Lämna en intern kommentar', 'Kommentaren är för de tilldelade eller ägaren. Den ska inte användas som ett svar till den ursprungliga avsändaren.', '#kommentar'],
      ['Kontrollera och skicka svaret', 'Välj Skicka svar när du vill lämna svaret för utskick via VSI Admin. Att bocka av utan att svara är en annan åtgärd.', '#skicka-svar'],
      ['Se översikten', 'Översikten visar ärendenas ämnen och status. Du ser bara det innehåll och de åtgärder din tilldelning ger tillgång till.', '#innehall table']
    ],
    faq: [['Varför ser jag inte något svarsfält?', 'Du kan biträda ärendet eller det kan vara avslutat. Hjälpen visar bara mål som är tillgängliga i den aktuella vyn.'], ['Går en intern kommentar till avsändaren?', 'Nej. Använd svarsfunktionen när du ska svara den ursprungliga avsändaren.'], ['Skickas svaret direkt från webbläsaren till avsändaren?', 'Svaret lämnas till VSI Admin som hanterar utskicket. Följ statusbeskedet på sidan.']]
  }
});

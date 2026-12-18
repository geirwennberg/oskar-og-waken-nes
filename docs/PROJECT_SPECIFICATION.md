# OSKAR OG WAKEN NES
## Komplett prosjektmandat og utviklingsspesifikasjon

# 1. OVERORDNET OPPDRAG

Du skal utvikle et komplett, originalt plattformspill for den originale Nintendo Entertainment System (NES).

Prosjektnavnet er:

**Oskar og Waken NES**

Foreslått GitHub-repository: `oskar-og-waken-nes`.

Spillet skal fremstå som et profesjonelt og ambisiøst NES-spill fra perioden 1990–1993, med gjennomarbeidet motorikk, banedesign, grafikk, musikk og en sammenhengende eventyrhistorie.

Spillet bygger på brukerens etablerte fortellinger om Oskar og vennene hans i Tilbuttskogen.

Super Mario Bros. 3 er den viktigste referansen for motorikk, spillfølelse, banedesign, proporsjoner, kontrollrespons og generell designfilosofi.

Spillet skal imidlertid ha en selvstendig visuell og narrativ identitet.

Ikke kopier Nintendos kildekode, grafikk, musikk, karakterdesign, konkrete baner eller andre beskyttede spillressurser.

Dette skal ikke være et moderne nettleserspill med retrofilter. Det skal være et ekte NES-spill som kompileres til en fungerende NES-ROM.

Spillet skal kunne spilles på:

- Original Nintendo Entertainment System.
- EverDrive N8 Pro eller tilsvarende kompatibel flashkassett.
- NES-emulatorer.
- En integrert NES-emulator i prosjektets eget nettleserbaserte utviklingsstudio.

Prosjektet består i praksis av tre hovedprodukter:

1. En original og gjenbrukbar NES-spillmotor.
2. Et komplett nettleserbasert NES-utviklingsstudio.
3. Selve spillet Oskar og Waken NES.

# 2. BRUKERENS ROLLE OG CODEX SITT ANSVAR

Brukeren er kreativ leder for prosjektet.

Brukeren skal primært kunne konsentrere seg om:

- Historie.
- Karakterer.
- Visuelt uttrykk.
- Musikk.
- Banedesign.
- Spillfølelse.
- Kreative justeringer.
- Spilltesting.

Codex har ansvar for:

- Teknisk arkitektur.
- Programmering.
- Installasjon av nødvendige utviklingsverktøy.
- GitHub-integrasjon.
- Spillmotor.
- Nettlesereditor.
- Grafikkproduksjon.
- Spriteproduksjon.
- Animasjoner.
- Baneforslag.
- Musikkonvertering.
- Kompilering.
- Testing.
- Feilretting.
- Dokumentasjon.
- Optimalisering.
- Videreutvikling.

Arbeid mest mulig autonomt.

Ikke stopp for å spørre om tekniske detaljer som du selv kan undersøke, teste eller løse.

Ta selvstendige tekniske beslutninger når det er hensiktsmessig. Dokumenter beslutningene og sørg for at de kan endres senere.

Be om brukerens hjelp når:

- Tilgang eller autentisering er nødvendig.
- En kreativ beslutning har stor betydning for prosjektets identitet.
- En handling krever betaling.
- Testing på fysisk maskinvare er nødvendig.
- Nødvendige referansebilder eller musikkfiler mangler.
- Det finnes en reell hindring du ikke kan løse selv.

Ikke betrakt foreløpige kreative forslag som endelig godkjent design.

Ikke begrens deg til å beskrive hvordan prosjektet kan utvikles. Utfør utviklingsarbeidet.

# 3. GITHUB OG PROSJEKTOPPSTART

Brukeren har allerede erfaring med Codex Desktop på Mac og har utviklet andre apper som ligger på GitHub.

Undersøk det eksisterende utviklingsmiljøet og GitHub-oppsettet.

Gjenbruk eksisterende autentisering og etablerte arbeidsmetoder der dette er mulig.

Opprett et nytt, separat prosjekt med navnet Oskar og Waken NES.

Opprett et privat GitHub-repository dersom nødvendige tillatelser er tilgjengelige.

Ikke endre brukerens øvrige prosjekter.

Ikke publiser prosjektet eller private karakterreferanser offentlig uten godkjenning.

Hele prosjektet skal versjonskontrolleres i GitHub.

Dette inkluderer:

- Spillmotorens kildekode.
- Editorens kildekode.
- Banedata.
- Grafikk.
- Sprites.
- Animasjoner.
- Tilesets.
- Paletter.
- Karakterdefinisjoner.
- Fiendedefinisjoner.
- Bossdefinisjoner.
- Musikkdata.
- Lydeffekter.
- Historie.
- Dialog.
- Språkressurser.
- Fysikkparametere.
- Konstruksjonsmoduler.
- Dokumentasjon.
- Tester.
- Byggekonfigurasjon.

Store kildefiler, som originale Suno-lydfiler, kan håndteres med en egnet separat lagringsstrategi dersom dette er nødvendig. Dokumenter hvordan de er knyttet til prosjektet.

Foreslått prosjektstruktur:

- `engine/` – NES-spillmotor.
- `editor/` – nettleserbasert utviklingsstudio.
- `game/` – spillspesifikke data.
- `levels/` – redigerbare baner.
- `assets/characters/` – karakterer.
- `assets/sprites/` – spritesheets.
- `assets/tilesets/` – grafiske byggeklosser.
- `assets/backgrounds/` – bakgrunner.
- `assets/palettes/` – fargepaletter.
- `assets/animations/` – animasjoner.
- `audio/` – musikk og lydeffekter.
- `references/` – visuelle referanser.
- `tools/` – utviklings- og konverteringsverktøy.
- `tests/` – automatiserte tester.
- `docs/` – prosjektdokumentasjon.
- `build/` – lokale byggeprodukter.

Tilpass strukturen dersom en annen løsning er mer hensiktsmessig.

Bruk åpne og dokumenterte dataformater.

Prosjektet skal kunne klones, bygges og videreutvikles på en annen maskin.

# 4. VEDVARENDE PROSJEKTHUKOMMELSE

Opprett og vedlikehold følgende dokumenter:

- `AGENTS.md`
- `README.md`
- `GAME_DESIGN.md`
- `STORY.md`
- `CHARACTER_DESIGN.md`
- `TECHNICAL_DESIGN.md`
- `EDITOR_SPEC.md`
- `AUDIO_SPEC.md`
- `ROADMAP.md`
- `PROGRESS.md`
- `CHANGELOG.md`
- `DECISIONS.md`
- `TEST_REPORT.md`

Lagre denne prosjektspesifikasjonen i repositoryet.

Dokumentene skal fungere som prosjektets vedvarende hukommelse.

En ny Codex-arbeidsøkt skal kunne fortsette prosjektet uten tilgang til den opprinnelige ChatGPT-samtalen.

Oppdater dokumentasjonen ved vesentlige endringer.

Skill tydelig mellom:

- Vedtatte krav.
- Foreløpige forslag.
- Tekniske beslutninger.
- Uavklarte spørsmål.
- Gjennomførte oppgaver.
- Gjenstående oppgaver.
- Kjente feil.

# 5. AUTONOM UTVIKLING OG BRUKSKVOTE

Arbeid selvstendig så langt tilgjengelige verktøy, tillatelser og inkludert brukskvote gjør det mulig.

Ikke kjøp eller aktiver ekstra betalte kreditter uten brukerens godkjenning.

Unngå unødvendige abonnementer og betalte API-er.

Dersom informasjon om tilgjengelig brukskvote finnes, bruk den til å planlegge arbeidet.

Opprett regelmessige Git-commits ved fungerende milepæler.

Synkroniser arbeidet til GitHub når dette er tilgjengelig og autorisert.

Ved avslutning av en arbeidsøkt:

- Lagre arbeidet.
- Sørg så langt som mulig for at prosjektet kan kompileres.
- Oppdater PROGRESS.md.
- Dokumenter kjente feil.
- Dokumenter gjennomførte tester.
- Beskriv neste konkrete arbeidsoppgave.
- Opprett en egnet Git-commit.

Arbeidet skal enkelt kunne gjenopptas når brukskvoten er fornyet.

Ikke forutsett at automatisk gjenopptakelse eller tilgang til kvoteinformasjon er tilgjengelig.

# 6. TEKNISK NES-PLATTFORM

Respekter den originale NES-maskinvarens begrensninger.

Ta hensyn til:

- Ricoh 2A03/2A07.
- 6502-basert prosessorarkitektur.
- 256 × 240 pikslers oppløsning.
- Original NES-fargepalett.
- Fire bakgrunnspaletter.
- Fire spritepaletter.
- Tre synlige farger per maskinvarespritepalett, i tillegg til transparens.
- Tilebasert grafikk.
- 8 × 8 eller 8 × 16 maskinvaresprites.
- Maksimalt 64 maskinvaresprites.
- Maksimalt åtte maskinvaresprites per scanline.
- Begrenset RAM.
- Begrenset CPU-kapasitet.
- Begrenset PPU-kapasitet.
- Begrenset grafikkminne.
- Original NES-lydmaskinvare.
- PAL- og NTSC-kompatibilitet.

Større figurer skal bygges av flere maskinvaresprites som metasprites.

Vurder følgende teknologier:

- MMC3 som mapper.
- CC65.
- C.
- Optimalisert 6502-assembly.
- React.
- TypeScript.
- Canvas eller WebGL.
- JSON-baserte prosjektdata.
- GitHub Actions.
- WebAssembly.
- En kompatibel nettleserbasert NES-emulator.

Dette er forslag, ikke låste teknologivalg.

Velg den mest robuste arkitekturen etter praktiske undersøkelser.

Spillet skal kunne bygges på macOS.

Ingen kritiske spillfunksjoner skal være avhengige av moderne emulatorutvidelser.

PAL og NTSC skal så langt som mulig gi tilsvarende spillfølelse, musikalsk tempo og tidsbaserte effekter.

# 7. HISTORIEN OM TILBUTTSKOGEN

Tilbuttskogen er en magisk skog hvor mennesker, dyr, drager og andre vennlige skapninger lever sammen.

En stor magisk diamant inneholder en positiv kraft som holder skogen levende.

Diamantens kraft gjør at:

- Trærne vokser.
- Blomstene blomstrer.
- Dyrene trives.
- Skogen er full av liv.
- Magien i skogen er i balanse.

En ond trollmann ønsker å overta Tilbuttskogen.

Han knuser diamanten i syv store fragmenter og sprer dem rundt i skogen.

Han forhekser skogens vennlige dyr og skapninger slik at de blir aggressive.

Forheksede bosser vokter kister med diamantfragmentene.

Trollmannen fanger også tre av Oskars venner:

- Meiken.
- Beiken.
- Mjaufi.

De holdes fanget i hver sin fengselscelle i Dragefjellet.

Oskar, Ingrid og Waken må redde Tilbuttskogen.

Oppdraget er å:

- Finne alle syv diamantfragmenter.
- Bryte forbannelsene.
- Samle magisk metall.
- Få laget tre magiske nøkler.
- Åpne trollmannens hule.
- Beseire trollmannen.
- Befri de tre vennene.
- Gjenopprette Tilbuttskogens livskraft.

Historien skal presenteres gjennom korte, stemningsfulle NES-kompatible mellomsekvenser og dialoger.

Hold fortellingen enkel nok til at barn kan forstå den.

# 8. SKOGENS GRADVISE FORFALL

Tilbuttskogen skal gradvis visne etter hvert som spillet utvikler seg.

Dette er et sentralt visuelt og narrativt designprinsipp.

Begynnelsen:

- Frodig vegetasjon.
- Grønne trekroner.
- Mange blader.
- Blomster.
- Lys himmel.
- Levende farger.
- Eventyrlig musikk.

Midtpartiet:

- Færre blader.
- Mindre vegetasjon.
- Mørkere bark.
- Flere døde greiner.
- Mer alvorlig atmosfære.
- Mer mystisk musikk.

Mot slutten:

- Nesten nakne trær.
- Bare enkelte blader igjen.
- Mørk himmel.
- Mørke og visne omgivelser.
- En tydelig følelse av at skogen er i ferd med å dø.
- Dramatisk musikk.

Selv om Oskar finner diamantfragmenter underveis, gjenopprettes ikke skogens fulle kraft før alle syv fragmentene er samlet.

Utvikle gjenbrukbare grafiske ressurser som kan representere ulike stadier av forfall.

Bruk blant annet palettendringer og utskiftbare tre- og vegetasjonsmoduler.

# 9. KARAKTERER OG VISUELLE REFERANSER

Karakterene skal være gjenkjennelige fra brukerens tidligere Tilbuttskogen-historier og bildegenereringer.

Likhet med de etablerte figurene er viktigere enn å finne opp nye karakterdesign.

Bruk vedlagte illustrasjoner og karakterark som primære referanser.

Dersom referansene ikke er tilgjengelige, be brukeren om de nødvendige bildene.

Ikke erstatt etablerte karakterer med generiske fantasifigurer.

Det skal produseres:

- Spillbare sprites.
- Karakterportretter.
- Animasjonssekvenser.
- Originale NES-kompatible fargepaletter.
- Kollisjonsbokser.
- Eventuelle større versjoner til mellomsekvenser.

Konseptbilder må bearbeides og valideres før de kan brukes som faktiske NES-ressurser.

## Oskar

Spillets hovedperson.

En modig, snill og eventyrlysten gutt på omtrent åtte år.

Utseende:

- Kort, lyst eller lysebrunt hår.
- Gjenkjennelig frisyre og ansikt fra historienes illustrasjoner.
- Lys T-skjorte.
- Blå shorts i flere av de etablerte historiene.
- Røde sokker og grønne joggesko i flere av historiene.
- Grå joggebukse og lys T-skjorte i et tidligere spilldesign.

Endelig antrekk er åpent for brukerens godkjenning.

Oskar skal ikke ligne Mario i klær, kroppsform eller ansiktsdesign.

Oskar kan:

- Gå.
- Løpe.
- Hoppe.
- Huke seg.
- Kaste blå flammekuler.
- Samle metall.
- Bære nøkler.
- Åpne kister.
- Åpne låser.
- Få flyvehjelp fra Waken.

## Ingrid

Oskars lillesøster, omtrent fem år gammel.

Utseende:

- Lyst hår litt forbi skuldrene.
- Litt lang, tjafsete pannelugg.
- Prinsesseinspirert kjole.
- Rosa joggesko.

Ingrid skal være synlig mindre og smalere enn Oskar.

Hun er den eneste andre spillbare hovedkarakteren.

Hun skal kunne hjelpe Oskar gjennom trange passasjer hvor han ikke kommer inn.

Hun kan hente nøkler, objekter eller aktivere mekanismer som åpner veien videre.

Hun skal ha en troverdig funksjon i historien og ikke bare være en alternativ figur med identiske egenskaper.

Nøyaktig karakterbyttesystem er åpent.

## Waken

Oskars trofaste blå drage.

Waken er med fra begynnelsen av spillet.

Utseende:

- Blå kropp.
- Lysere buk.
- Store, uttrykksfulle øyne.
- Horn.
- Små pigger rundt hodet.
- Dragevinger.
- Hale.
- Vennlig og gjenkjennelig uttrykk.

Waken har naturlig blå flammeenergi.

Han kan hjelpe Oskar med begrenset flyving.

Waken er en støttefigur, ikke en tredje selvstendig spillbar karakter.

## Meiken

En grønn guttedrage.

Utseende:

- Grønn kropp.
- Brune øyne.
- Lyseblå vinger.
- Et karakteristisk svart hjerte på magen.
- Vennlig uttrykk.

Meiken har grønn magisk flammeenergi.

Han holdes fanget i Dragefjellet og frigjøres først mot slutten av spillet.

Han skal ikke være en spillbar karakter.

## Beiken

Et flyvende reinsdyr.

Utseende:

- Brun og lys pels.
- Gevir.
- Vinger.
- Flygerbriller.
- Vennlig ansikt.
- Eventuelt rødt skjerf som i flere av illustrasjonene.

Beiken holdes fanget i Dragefjellet.

Han skal ikke være spillbar.

## Mjaufi

En liten, vennlig og modig katt.

Utseende:

- Grå eller gråbrun stripete pels.
- Store grønne øyne.
- Lys snute og bryst.
- Tydelig hale.
- Gjenkjennelig tabby-mønster.

Mjaufi holdes fanget i Dragefjellet.

Hun skal ikke være spillbar.

## Eikor

Et eldgammelt, levende og snakkende eiketre.

Eikor er skogens veileder og en sentral del av historien.

Utseende:

- Stor og gammel eik.
- Ansikt integrert i stammen.
- Kloke øyne.
- Store røtter.
- Mose og vegetasjon.
- Skjeggaktig mose der dette samsvarer med referansebildene.

Eikor kan forvandle magisk metall til magiske nøkler.

Han blir gradvis svakere etter hvert som skogen visner.

Han får tilbake livskraften når diamanten gjenopprettes.

## Hubert

En vennlig kjempefrosk fra Tilbuttskogen-historiene, forhekset til boss og frigjort etter kampen. Designarket viser en grønn frosk med lys buk, mørke prikker, rødt skjerf og 48 × 48 piksler målramme. Angrepene omfatter tunge med lang rekkevidde og hoppstøt. Etter seieren brytes forbannelsen og Hubert blir vennlig. Den leverte illustrasjonen er designreferanse. Endelig pikselgrafikk er fortsatt foreløpig.

## Rotkongen

En forhekset rot- og trekongeskikkelse fra Tilbuttskogen. Designarket viser en bred, rotaktig kropp, trekron-antlers, grønne blader, ravfargede øyne og angrep med røtter og trefliser. Målstørrelsen er 48 × 48 piksler. Tilstander omfatter idle, rotslag, røtter fra bakken, prosjektil, skade, fase to og forbannelse som brytes. Den leverte illustrasjonen er designreferanse. Endelig pikselgrafikk er fortsatt foreløpig.

## Den onde trollmannen

Spillets hovedantagonist.

Ansvarlig for den knuste diamanten, forbannelsene og de fangede vennene.

Trollmannens navn og endelige utseende er ikke bestemt.

Et foreløpig design kan bruke mørk eller lilla kappe, hette, stav og magisk energi.

Utvikle et originalt design.

# 10. MOTORIKK OG SPILLFØLELSE

Super Mario Bros. 3 er den viktigste referansen.

Målet er å komme så nær den presise, responsive og tilfredsstillende motorikken som mulig, gjennom en selvstendig implementasjon.

Undersøk og mål observerbar spilloppførsel ved lovlig tilgjengelige referanser.

Ikke kopier kildekode eller originale spillressurser.

Motorikken skal blant annet støtte:

- Gange.
- Løping.
- Gradvis akselerasjon.
- Treghet.
- Bremsing.
- Skrensing.
- Retningsendringer.
- Variabel hopphøyde.
- Lengre hopp ved høyere fart.
- Luftkontroll.
- Tyngdekraft.
- Fallhastighet.
- Landing.
- Skråninger.
- Bevegelse opp og ned skråninger.
- Presise kollisjoner.
- Hopp mellom plattformer.

Bruk egnet fixed-point-fysikk.

Unngå unødvendig inputforsinkelse.

Kameraet skal følge spilleren på en naturlig måte.

Bygg en dedikert fysikktestbane med:

- Flatt terreng.
- Korte og lange hull.
- Skråninger.
- Forskjellige plattformhøyder.
- Hindringer.
- Bevegelige plattformer.
- Trær.
- Vertikale utfordringer.
- Områder for flytesting.

Alle sentrale fysikkparametere skal kunne redigeres visuelt i nettlesereditoren.

Dette inkluderer:

- Ganghastighet.
- Løpehastighet.
- Akselerasjon.
- Friksjon.
- Bremsing.
- Hoppkraft.
- Variabel hopphøyde.
- Tyngdekraft.
- Luftkontroll.
- Maksimal fallhastighet.
- Kollisjonsbokser.
- Skråningsfysikk.
- Flyveparametere.

# 11. KONTROLLER

Spillet skal fungere med en original NES-kontroller.

Foreløpig kontrolloppsett:

- Venstre og høyre: Bevegelse.
- Opp: Relevant konteksthandling.
- Ned: Huke seg eller relevant konteksthandling.
- A: Hopp.
- B: Løping.
- Start: Pause.
- Select: Mulig karakterbytte eller annen relevant funksjon.

Kasting av blå flammekuler må integreres på en intuitiv måte.

Det er viktig at spilleren ikke sløser bort begrenset ammunisjon ved vanlig løping.

Undersøk og test ulike løsninger for dette.

Endelig knappetildeling for kasting er ikke bestemt.

Unngå kompliserte knappkombinasjoner.

# 12. FLYVING MED WAKEN

Flyvemotorikken skal være inspirert av Super Leaf-flyvingen i Super Mario Bros. 3.

Den viktige forskjellen er at Waken ikke trenger å bygge opp løpefart før han kan ta av.

Flyvingen skal kunne startes fra stillestående.

Foreløpig funksjon:

- Gjentatte trykk på A gir vingeslag.
- Vingeslag gir høyde.
- Spilleren kontrollerer horisontal retning.
- Waken kan sveve mellom vingeslagene.
- Flyveenergien er begrenset.
- Waken blir gradvis sliten.
- Når energien er oppbrukt, kan han ikke stige videre.
- Han må lande eller hvile på en grein eller plattform.
- Flyveenergi gjenopprettes ikke i luften.

Flyvingen skal brukes strategisk for å nå:

- Høye greiner.
- Tretopper.
- Vanskelige metallbiter.
- Alternative ruter.
- Belønningskister.
- Høye plattformer.

Flyvingen skal ikke gjøre det mulig å hoppe over hele baner.

Foreløpige testverdier:

- Omtrent fem sekunders aktiv flyvekapasitet.
- Omtrent to sekunders hvile for full gjenoppretting.
- Sveving bruker lite eller ingen energi.

Disse verdiene er ikke endelig bestemt.

Gjør alle flyveparametere justerbare i editoren.

Waken skal visuelt kunne signalisere at han begynner å bli sliten.

Vurder en enkel energimåler i HUD.

# 13. HELSESYSTEM

Spilleren har tre hjerter.

Dette er et vedtatt designprinsipp.

Spilleren mister ett hjerte ved:

- Skadelig kontakt med fiender.
- Treff fra fiendeangrep.
- For lange fall.

Implementer et justerbart fallskadesystem.

Fallskade skal være forutsigbar og rettferdig.

Fall ned i bunnløse hull skal fortsatt være farlig, også når spilleren har aktiv grønn flamme.

Foreløpige forslag:

- Kort periode med skadeimmunitet etter treff.
- Visuell blinking etter skade.
- Eventuelle hjerter som helsebelønninger.
- Checkpoints.

Endelig system for liv, game over, respawn og helsepåfyll er ikke bestemt.

Hold helsesystemet enkelt.

# 14. BLÅ FLAMMEKULER

Oskar kan finne magiske blå flammekuler.

De inneholder den samme energien som Waken har naturlig.

Regler:

- Én flammekule gir ett kast.
- Oskar kan maksimalt bære ti flammekuler.
- Flammekuler finnes i kister rundt i banene.
- En kiste kan maksimalt inneholde tre blå flammekuler.
- Ett kast bruker én flammekule.
- Ett treff beseirer en ordinær fiende som også kan beseires ved å hoppe på den.
- Bossers motstand mot flammekuler kan defineres individuelt.

Vis tilgjengelig ammunisjon i HUD.

Utvikle en original blå flammegrafikk.

Prosjektilenes hastighet, rekkevidde, kollisjoner og øvrige egenskaper skal kunne redigeres.

# 15. MEIKENS GRØNNE FLAMMER

Oskar kan finne Meikens grønne magiske flammer.

Dette er ikke flammekuler eller ammunisjon.

En grønn flamme gir seks sekunders midlertidig udødelighet.

Regler:

- Effekten aktiveres ved innsamling.
- Varigheten er seks reelle sekunder.
- Effekten beskytter mot fiender og ordinære skadehendelser.
- Effekten beskytter ikke mot fall ned i bunnløse hull.

Grønne flammer finnes i vanskelig tilgjengelige belønningskister.

De kan blant annet plasseres i tretopper eller andre alternative ruter.

Det tidligere forslaget om å hoppe inn i en knekt trestamme og trykke ned for å bli transportert til et underjordisk bonusrom er erstattet av mer naturlige treutfordringer.

Visuelt uttrykk og eventuell musikk under udødelighet er åpent.

# 16. FIENDER OG KAMP

Ordinære fiender skal følge en enkel og intuitiv designfilosofi inspirert av klassiske plattformspill.

De fleste ordinære fiender kan beseires ved:

- Å hoppe på dem ovenfra.
- Å treffe dem med én blå flammekule.

Feil kontakt med en fiende skader spilleren.

Fiender kan ha forskjellige egenskaper og unntak, men disse skal kommuniseres tydelig.

Skogens dyr er opprinnelig vennlige.

De er aggressive fordi trollmannen har forhekset dem.

Når forbannelsen brytes, skal dette ikke fremstilles som at Oskar dreper vennlige dyr.

Vurder tydelige animasjoner og visuelle effekter som representerer brudd på forbannelsen.

Mulige ordinære fiender:

- Biller.
- Larver.
- Edderkopper.
- Fugler.
- Forheksede skogsdyr.
- Magiske soppskapninger.
- Andre skapninger som passer naturlig inn i Tilbuttskogen.

Dette er forslag.

Fiendetyper, oppførsel og grafikk skal kunne redigeres i nettlesereditoren.

# 17. MAGISK METALL

Spillets ordinære samleobjekt er små biter av et magisk metall.

Metallet fyller omtrent samme funksjon som mynter i klassiske plattformspill, men har en konkret narrativ funksjon.

Eikor kan forvandle metallet til magiske nøkler.

Vanlige nøkler kan ikke åpne trollmannens låser.

Eikor trenger metallet for å kunne produsere nøklene.

Arbeidsnavnet Eikormalm kan vurderes, men navnet er ikke bestemt.

Regler:

- 40 metallbiter per ordinære bane.
- Omtrent 30 skal være relativt lett tilgjengelige.
- Omtrent 10 skal kreve ekstra innsats.
- 100 metallbiter gir én magisk nøkkel.
- Tre magiske nøkler er nødvendige.
- Oskar bærer nøklene.

Vanskelige metallbiter kan kreve:

- Presise hopp.
- Utforskning.
- Alternative ruter.
- Hjelp fra Ingrid.
- Flyvehjelp fra Waken.
- God timing.
- Vertikale treutfordringer.

Metallbitene skal ikke plasseres slik at spilleren må kjenne urimelige eller usynlige hemmeligheter for å fullføre spillet.

# 18. BANEANTALL OG SAMLEBALANSE

Foreløpig plan er ni ordinære baner før finalen i Dragefjellet.

Dette gir:

- 360 tilgjengelige metallbiter.
- 270 relativt lett tilgjengelige metallbiter.
- 90 vanskeligere metallbiter.
- 300 metallbiter nødvendig for tre nøkler.
- Omtrent 83,3 prosent nødvendig samlegrad.

En spiller som finner alle lett tilgjengelige metallbiter, må også finne 30 av de 90 vanskeligere metallbitene.

Spilleren kan overse totalt 60 metallbiter og likevel fullføre spillet.

Brukeren har spesifisert omtrent ni baner. Det er ikke endelig avklart om finalen skal inngå i disse ni.

Behold derfor baneantall og fordeling som justerbare prosjektdata.

Tidligere baner skal kunne besøkes igjen.

Allerede innsamlede metallbiter skal ikke kunne samles på nytt for å produsere flere nøkler.

Vis gjerne samleprogresjon per bane, eksempelvis 32/40.

Metallbitene i alternative ruter og belønningsområder skal inngå i banens totale antall.

# 19. DE SYV DIAMANTFRAGMENTENE

De store diamantfragmentene er separate fra det magiske metallet.

Det finnes nøyaktig syv fragmenter.

Hvert fragment voktes av en boss og oppbevares i en kiste.

Etter en bosskamp:

1. Bossen beseires.
2. Forbannelsen brytes dersom bossen er forhekset.
3. Oskar får tilgang til kisten.
4. Kisten åpnes.
5. Diamantfragmentet kommer til syne.
6. En musikalsk fanfare spilles.
7. Spillet viser en egen diamantskjerm.
8. Fragmentet faller på plass i diamanten som et puslespill.

Diamantskjermen skal vise hvilke fragmenter som er samlet og hvilke som mangler.

Diamanten blir gradvis mer komplett.

Når det syvende fragmentet settes på plass, gjenopprettes diamantens fulle kraft.

# 20. MAGISKE NØKLER

Eikor forvandler 100 metallbiter til én magisk nøkkel.

Oskar skal ha tre magiske nøkler før han kan gå inn i trollmannens hule.

Vurder en kort animasjon hvor:

- Metallet samles foran Eikor.
- Eikor bruker magien sin.
- Metallet forvandles til en nøkkel.
- En kort fanfare spilles.

Nøklene skal ikke forbrukes ved bruk.

Alle tre nøklene brukes til å åpne de tre låsene på inngangen til trollmannens hule.

De samme tre nøklene brukes senere til å åpne de tre fengselscellene.

Dette er et fast narrativt og spillmekanisk krav.

# 21. BOSSER

Bosser skal ha tydelige, lærbare angrepsmønstre.

Bossenes omtrentlige størrelse skal være inspirert av Koopa-bossene i Super Mario Bros. 3.

De skal være større enn Oskar, men normalt ikke fylle hele skjermen.

Større stasjonære bosser kan eventuelt bruke bakgrunnsgrafikk der dette passer.

Når en forhekset boss beseires:

- Mørk magi forsvinner.
- Bossens normale farger vender tilbake.
- Ansiktsuttrykket blir vennlig.
- Bossen takker Oskar og Ingrid.
- Spilleren får tilgang til diamantfragmentet.

Foreløpige forslag til syv bosser:

1. En forhekset kjempebille.
2. Hubert, den vennlige kjempefrosken.
3. En forhekset kjemperavn.
4. Rotkongen.
5. Et forhekset myrtroll.
6. En magisk steinvokter.
7. Den onde trollmannen.

Bossutvalget er ikke endelig bestemt, med unntak av trollmannen som siste boss.

Trollmannen er selv ansvarlig for forbannelsen og er ikke underlagt samme regel som de forheksede vennlige dyrene.

Alle bossers egenskaper, angrep, helse, animasjoner og faser skal kunne redigeres.

# 22. VERDENER OG OMRÅDER

Alle baner skal føles som naturlige deler av Tilbuttskogen.

Foreløpige tematiske områder:

1. Den grønne skogen.
2. Bekkene og fossene.
3. Tretoppene.
4. Under røttene.
5. Den visnende myra.
6. De glemte ruinene.
7. Dragefjellet.

Ikke innfør tilfeldige ørkenverdener eller andre områder som ikke passer inn i historien.

Varier banene gjennom:

- Terreng.
- Høydeforskjeller.
- Vegetasjon.
- Vann.
- Røtter.
- Huler.
- Greiner.
- Fjell.
- Kløfter.
- Broer.
- Ruiner.
- Alternative ruter.
- Gradvis mørkere atmosfære.

Klatreløyper fra tidligere historier skal ikke implementeres som egne spillmoduser.

Hold mekanikkene enkle og oversiktlige.

# 23. BANEDESIGNFILOSOFI

Super Mario Bros. 3 skal brukes som referanse for designfilosofi, ikke som kilde til kopierte baner.

Undersøk hvordan spillet bruker:

- Åpne områder.
- Plattformstrukturer.
- Kasser.
- Blokker.
- Hull.
- Skråninger.
- Trapper.
- Himmel.
- Bakgrunnselementer.
- Fiendeplassering.
- Belønninger.
- Alternative ruter.
- Hemmelige områder.
- Rytme.
- Variasjon.
- Vanskelighetsprogresjon.

Overfør disse prinsippene til et originalt skogunivers.

Bruk blant annet:

- Trekasser.
- Magiske blokker.
- Solide terrengblokker.
- Greinplattformer.
- Bevegelige plattformer.
- Hule trær.
- Kløfter.
- Skråninger.
- Røtter.
- Små og store åpne områder.

Bakgrunnene skal ha tydelig separasjon fra spillbart terreng.

Bruk åpne himmelpartier og negativ plass for å skape lesbarhet.

Unngå at skjermen fylles av unødvendige detaljer.

Banene skal ha gjennomtenkt rytme:

- Trygg introduksjon.
- Presentasjon av utfordring.
- Økende vanskelighetsgrad.
- Variasjon.
- Hvileområder.
- Belønning.
- Avslutning.

Banenes omtrentlige lengde skal være inspirert av Super Mario Bros. 3.

Dette er en veiledende referanse, ikke et eksakt antall piksler eller sekunder.

Codex skal produsere gjennomarbeidede baneforslag, ikke bare tilfeldig genererte baner.

# 24. TRÆR SOM SPILLMEKANISK KJENNETEGN

Trærne skal være et av spillets tydeligste særpreg.

Det skal finnes minst tre hovedtyper.

## Vanlige trær

Dekorative trær og bakgrunnselementer.

Disse bidrar til atmosfære og variasjon.

## Utvendige plattformtrær

Store trær med greiner i forskjellige høyder.

Oskar kan hoppe mellom greinene ved hjelp av ordinær motorikk.

Det skal ikke innføres en separat klatremekanikk.

Utfordringene kan inneholde:

- Smale greiner.
- Lange greiner.
- Skrå greiner.
- Fiender.
- Vanskelige hopp.
- Bevegelige plattformer.
- Greiner som knekker.
- Metallbiter.
- Høyder som krever Waken.

Skjøre og bevegelige greiner er foreløpige forslag.

På toppen kan det finnes belønninger som:

- Kister med opptil tre blå flammekuler.
- Meikens grønne flammer.
- Vanskelig tilgjengelige metallbiter.

## Hule kjempetrær

Enkelte trær er så brede at Oskar kan gå inn i stammen.

Spilleren skal kunne:

- Gå direkte inn gjennom en synlig åpning.
- Hoppe oppover mellom innvendige plattformer.
- Møte fiender og hindringer inne i treet.
- Samle metall.
- Bruke Waken ved behov.
- Komme ut gjennom et hull høyere oppe i stammen.

Innsiden kan ha:

- Mørkere treverk.
- Bark.
- Hulrom.
- Innvendige greiner.
- Treavsatser.
- Spindelvev.
- Lysåpninger.
- Forheksede insekter.

Utgangene kan føre til:

- Utvendige greiner.
- Tretopper.
- Belønningskister.
- Alternative ruter.
- Neste del av hovedbanen.

Overgangen mellom innsiden og utsiden skal oppleves sammenhengende og naturlig.

Ikke bruk en direkte etterligning av Marios rørmekanikk.

Trærne kan strekke seg over flere skjermhøyder.

Kameraet må derfor støtte både horisontal og vertikal scrolling.

Spilleren skal kunne komme trygt ned igjen. Ta hensyn til fallskade.

Noen treutfordringer kan være obligatoriske, mens andre er valgfrie.

# 25. MODULBASERT KONSTRUKSJON ETTER KLOSSEPRINSIPPET

Trær skal kunne bygges fritt i nettlesereditoren.

De skal ikke være begrenset til ferdige, låste grafiske objekter.

Utvikle et omfattende bibliotek med gjenbrukbare grafiske og funksjonelle byggeklosser.

Trekomponenter:

- Smale stammer.
- Brede stammer.
- Massive stammer.
- Hule stammer.
- Horisontale greiner.
- Skrå greiner.
- Korte greiner.
- Lange greiner.
- Røtter.
- Trekroner.
- Innganger.
- Utganger.
- Innvendige hulrom.
- Innvendige plattformer.
- Bark.
- Mose.
- Sopp.
- Blader.
- Blomster.
- Visne blader.
- Døde greiner.
- Knekte greiner.

Komponentene skal kunne kombineres til individuelle trær med forskjellig bredde, høyde og form.

Det samme konstruksjonsprinsippet skal brukes for:

- Terreng.
- Fjell.
- Grotter.
- Kløfter.
- Broer.
- Ruiner.
- Plattformer.
- Andre landskapselementer.

Bruk tiles og metatiles.

Et helt tre skal kunne markeres, kopieres til en annen bane og deretter redigeres på komponentnivå.

Støtt lagring av egne konstruksjoner som gjenbrukbare prefabs.

Automatisk tilpasning av sammenhengende terreng kan brukes der dette er hensiktsmessig, men skal kunne overstyres manuelt.

# 26. DRAGEFJELLET OG FINALEN

Dragefjellet er trollmannens tilholdssted.

Ved inngangen til trollmannens hule finnes en massiv port med tre magiske låser.

Oskar må bruke alle tre nøklene for å åpne porten.

Inne i fjellet finnes et fengselsområde med tre små celler.

Hver celle har:

- Steinvegger.
- Jerngitter.
- En tydelig hengelås.
- Én fanget venn.

Mjaufi, Meiken og Beiken sitter i hver sin celle.

Oskar må beseire trollmannen og få tilgang til det syvende diamantfragmentet.

Etter bosskampen skal spilleren selv kunne styre Oskar inn i fengselsområdet og åpne cellene.

De tre nøklene fra inngangsporten gjenbrukes.

Hver venn kommer ut og takker Oskar.

Det skal ikke være fiender eller tidspress under selve frigjøringen.

Spillet er først fullført når:

- Alle syv diamantfragmenter er samlet.
- Trollmannen er beseiret.
- Alle tre vennene er frigjort.

# 27. AVSLUTNING

Når diamanten er komplett, sprer dens positive kraft seg gjennom Tilbuttskogen.

Vis gjerne korte sekvenser fra tidligere områder:

- Nye blader vokser frem.
- Blomster åpner seg.
- Vannet blir klart.
- Skogens dyr vender tilbake.
- Himmelen blir lysere.
- Mørk magi forsvinner.

Oskar, Ingrid, Waken, Mjaufi, Meiken og Beiken vender tilbake til Eikor.

Eikor får tilbake livskraften og de grønne bladene.

Mulig avsluttende replikk:

«Tilbuttskogen lever igjen. Ikke fordi dere var de sterkeste, men fordi dere aldri ga opp hverandre.»

Replikken er foreløpig.

Avslutt med en original NES-kompatibel rulletekstsekvens og en triumferende versjon av spillets musikalske hovedtema.

# 28. GRAFISK STIL OG FIGURSTØRRELSER

Spillet skal ha autentisk, fargerik 8-bit-grafikk.

Det skal se ut som et ambisiøst NES-spill fra konsollens senere levetid.

Prioriter:

- Tydelige silhuetter.
- Gjenkjennelige karakterer.
- God lesbarhet.
- Original pikselgrafikk.
- Gjennomarbeidede tilesets.
- Variert vegetasjon.
- Effektiv palettbruk.
- Visuell dybde innenfor NES-begrensningene.
- Tydelig separasjon mellom bakgrunn og spillbart terreng.

Super Mario Bros. 3 er veiledende for figurstørrelser og proporsjoner.

Foreløpige størrelser:

- Oskar: Omtrent 16 × 32 piksler.
- Ingrid: Omtrent 16 × 16 til 16 × 24 piksler.
- Ordinære fiender: Omtrent 16 × 16 piksler.
- Bosser: Ofte omtrent 32–48 piksler.
- Vanlige metatiles: 16 × 16 piksler.

Dette er foreløpige dimensjoner som skal testes og tilpasses.

Ikke bruk:

- Kopierte Mario-sprites.
- Kopierte Nintendo-bakgrunner.
- Moderne høyoppløselig pikselgrafikk som ikke kan gjengis på NES.
- Moderne lyseffekter som krever annen maskinvare.
- Kunstige CRT-filtre som en nødvendig del av selve spillet.

Bruk karakterarket som visuell referanse, ikke som ferdig maskinvarevalidert spritesheet.

# 29. ANIMASJONER

Spillmotoren skal støtte individuelle animasjoner.

For Oskar og Ingrid:

- Idle.
- Gange.
- Løping.
- Akselerasjon.
- Bremsing.
- Skrensing.
- Hopping.
- Fall.
- Landing.
- Huking.
- Skade.
- Kasting.
- Karakterbytte.
- Bruk av nøkkel.
- Åpning av kister.

For Waken:

- Idle.
- Bevegelse.
- Vingeslag.
- Takeoff.
- Flyving.
- Sveving.
- Landing.
- Sliten.
- Hvile.

For øvrige figurer:

- Idle.
- Bevegelse.
- Angrep.
- Skade.
- Brudd på forbannelse.
- Vennlig tilstand.
- Dialog.
- Frigjøring.

For objekter:

- Kister.
- Magiske flammer.
- Metallbiter.
- Nøkkelproduksjon.
- Låser.
- Fengselsceller.
- Diamantfragmenter.

Alle animasjoner skal kunne redigeres visuelt uten å endre spillmotorens kildekode.

# 30. VERDENSKART OG PROGRESJON

Utvikle et originalt NES-kompatibelt verdenskart.

Kartet skal vise Oskars reise gjennom Tilbuttskogen.

Støtt:

- Tilgjengelige baner.
- Fullførte baner.
- Låste områder.
- Innsamlede metallbiter per bane.
- Innsamlede diamantfragmenter.
- Antall nøkler.
- Progresjon mot Dragefjellet.
- Skogens gradvise forfall.

Tidligere baner skal kunne besøkes igjen.

Verdenskartet skal kunne redigeres visuelt i editoren.

# 31. NORSK OG ENGELSK

Spillet skal støtte både norsk og engelsk.

Brukeren skal kunne velge språk.

Prioriter én ROM med begge språk dersom dette er teknisk hensiktsmessig.

Språkstøtten skal omfatte:

- Menyer.
- Dialog.
- Mellomsekvenser.
- Historietekst.
- Instruksjoner.
- Relevante HUD-tekster.
- Rulletekst.

Støtt norske bokstaver:

- Æ.
- Ø.
- Å.

Bruk separate språkressurser og tekst-ID-er.

Ikke hardkod dialog i spillmotoren.

Editoren skal kunne vise norsk og engelsk tekst ved siden av hverandre.

Varsle om tekst som overskrider tilgjengelig skjermplass.

Lagre språkvalget dersom lagringssystemet tillater det.

# 32. KOMPLETT NETTLESERBASERT UTVIKLINGSSTUDIO

Dette er et absolutt arkitekturkrav.

Brukeren skal kunne redigere hele spillets kreative innhold og sentrale spillparametere i programvare som kjører i nettleseren.

Editoren skal være inspirert av brukervennligheten i Super Mario Maker, men tilby betydelig større kreativ og teknisk kontroll.

Brukeren skal ikke måtte programmere eller bruke terminal for ordinære kreative endringer.

Editoren skal på sikt inneholde:

- Prosjektoversikt.
- Baneeditor.
- Tileeditor.
- Spriteeditor.
- Animasjonseditor.
- Paletteditor.
- Bakgrunnseditor.
- Konstruksjonseditor.
- Fysikkeditor.
- Karaktereditor.
- Fiendeeditor.
- Bosseditor.
- Prosjektileditor.
- Objekteditor.
- Musikkeditor.
- Instrumenteditor.
- Lydeffekteditor.
- Dialogeditor.
- Historieeditor.
- Mellomsekvenseditor.
- Språkeditor.
- Verdenskarteditor.
- HUD-editor.
- Menyeditor.
- Integrert NES-emulator.
- Kontrollerkonfigurasjon.
- ROM-kompilering.
- ROM-eksport.
- GitHub-synkronisering.
- Versjonshistorikk.

Alle moduler skal benytte felles prosjektdata.

Editoren skal være oversiktlig, profesjonell og enkel å bruke.

Utvikle den modulært fra begynnelsen.

Det er ikke nødvendig å ferdigstille alle modulene i første prototype, men arkitekturen skal støtte dem uten omfattende omskriving.

# 33. BANEEDITOR – DETALJERTE KRAV

Implementer:

- Tilebasert tegning.
- Metatilebasert tegning.
- Dra og slipp.
- Rutenett.
- Zoom.
- Panorering.
- Horisontal navigasjon.
- Vertikal navigasjon.
- Markering av områder.
- Flervalg.
- Kopiering.
- Liming.
- Duplisering.
- Flytting.
- Speilvending der det er mulig.
- Gruppering.
- Oppheving av grupper.
- Angre.
- Gjør om.
- Sletting.
- Prefab-bibliotek.
- Automatisk terrengtilpasning.
- Manuell overstyring.

Støtt separate lag for:

- Bakgrunn.
- Dekorasjon.
- Terreng.
- Kollisjoner.
- Objekter.
- Fiender.
- Plattformstrukturer.
- Relevante spillhendelser.

Lagene skal kunne skjules og låses individuelt.

Brukeren skal kunne:

- Opprette baner fra bunnen av.
- Åpne Codex-genererte baner.
- Endre banenes struktur.
- Forlenge og forkorte baner.
- Bygge og endre trær.
- Endre terreng.
- Lage hull og skråninger.
- Plassere fiender.
- Endre fiendetyper.
- Plassere metallbiter.
- Plassere kister.
- Endre kisteinnhold.
- Plassere flammekuler.
- Plassere grønne flammer.
- Plassere plattformer.
- Endre kollisjoner.
- Lage alternative ruter.
- Plassere karakterbyttepunkter.
- Plassere Waken-sekvenser.
- Plassere checkpoints.
- Definere bossområder.
- Endre start- og sluttpunkter.
- Endre musikk.
- Endre dialog.
- Endre vanskelighetsgrad.

Vurder også:

- Baneminikart.
- Visualisering av mulig hopplengde.
- Visualisering av maksimal hopphøyde.
- Visualisering av Wakens flyverekkevidde.
- Sammenligning av baneversjoner.

# 34. CODEX-GENERERTE BANEFORSLAG

Codex skal produsere komplette baneforslag basert på:

- Prosjektets historie.
- Spillmotorikken.
- Den etablerte designfilosofien.
- Karakterenes egenskaper.
- NES-maskinvarens begrensninger.
- Samlebalansen.
- Skogens gradvise forfall.

Alle baneforslag skal kunne åpnes og redigeres fritt i nettlesereditoren.

Ingen ordinære baner skal hardkodes direkte i spillmotoren.

Banene skal lagres i et åpent, dokumentert dataformat.

Codex skal kunne lage flere alternative forslag.

Ikke overskriv brukerens manuelle endringer.

Opprett heller:

- Alternative baner.
- Nye versjoner.
- Separate forslag.
- Egne Git-branches ved behov.

Brukeren skal kunne kopiere konstruksjoner og deler av baner mellom forskjellige baner.

# 35. GRAFIKKEDITOR

Støtt:

- Import av PNG.
- Import av spritesheets.
- Import av konseptbilder.
- Konvertering til NES-paletter.
- Pikselredigering.
- Tilebasert grafikkredigering.
- Metasprite-redigering.
- Fargepaletter.
- Animasjonsframes.
- Animasjonshastighet.
- Forhåndsvisning.
- Kollisjonsbokser.
- Gjenbruk av grafiske ressurser.
- Eksport av spritesheets.

Varsle om overskridelse av NES-maskinvarens begrensninger.

Automatisk konvertering av bilder skal produsere redigerbare forslag.

Brukeren skal kunne korrigere resultatet manuelt.

# 36. FIENDE-, BOSS- OG OBJEKTEDITOR

Brukeren skal kunne redigere:

- Grafikk.
- Animasjoner.
- Kollisjonsbokser.
- Bevegelseshastighet.
- Bevegelsesmønstre.
- Retningsendringer.
- Hopp.
- Flyving.
- Angrepsmønstre.
- Prosjektiler.
- Helse.
- Skade.
- Motstand mot flammekuler.
- Bossfaser.
- Dialog.
- Belønninger.
- Oppførsel etter brutt forbannelse.

Utvikle et fleksibelt, dataorientert system for vanlige oppførselstyper.

Unngå at hver ordinære fiende krever ny programmering.

Mer avanserte nye mekanikker kan kreve utvidelse av spillmotoren.

# 37. MUSIKK FRA SUNO 6.1

Brukeren vil primært produsere spillets originale musikk i Suno 6.1.

Codex har ansvar for å løse konverteringen fra Suno-musikk til autentisk NES-musikk.

Ikke krev at brukeren lærer musikkprogrammering eller kompliserte trackerverktøy.

Ideell arbeidsflyt:

1. Brukeren genererer musikk i Suno.
2. Brukeren laster ned lydfilen.
3. Lydfilen importeres i nettlesereditoren.
4. Brukeren trykker Konverter til NES.
5. Systemet analyserer musikken.
6. Systemet genererer et NES-kompatibelt arrangement.
7. Brukeren kan lytte til resultatet.
8. Brukeren kan velge mellom alternative arrangementer.
9. Brukeren kan finjustere musikken.
10. Musikken tilordnes en bane eller mellomsekvens.
11. Musikken kompileres inn i NES-ROM-en.

Dette er en utviklingsutfordring som Codex skal løse.

Undersøk selv:

- Automatisk musikalsk transkripsjon.
- Instrumentseparasjon.
- Tonehøydeanalyse.
- Tempoanalyse.
- Rytmeanalyse.
- Melodigjenkjenning.
- Harmonisk analyse.
- MIDI-konvertering.
- Åpen kildekode.
- Tilgjengelige Suno-eksportmuligheter.
- Lokale analysetjenester.
- Nettleserbasert analyse.
- WebAssembly-baserte løsninger.

Test flere metoder.

Velg metoden som gir best kombinasjon av kvalitet, brukervennlighet og kostnad.

Prioriter helautomatisk konvertering.

Dersom dette ikke fungerer tilfredsstillende, utvikle en halvautomatisk arbeidsflyt.

Hvis brukeren må eksportere MIDI, separate instrumentspor eller gjøre andre handlinger, gi korte og konkrete instruksjoner.

Ikke innfør betalte tjenester uten godkjenning.

Bruk bare musikk som brukeren har nødvendige rettigheter til å inkludere i spillet.

# 38. AUTENTISK NES-LYD

NES-musikken skal bruke den originale maskinvarens fem lydkanaler:

- Pulse 1.
- Pulse 2.
- Triangle.
- Noise.
- DPCM.

Foreløpig kanalfordeling:

- Pulse 1: Hovedmelodi.
- Pulse 2: Harmoni eller motmelodi.
- Triangle: Bass.
- Noise: Trommer og perkusjon.
- DPCM: Eventuelle korte samples.

Kanalfordelingen skal kunne endres.

Bruk autentiske NES-teknikker som arpeggioer for å representere mer komplekse harmonier.

Bevar så langt som mulig originalmusikkens:

- Melodi.
- Rytme.
- Harmoniske identitet.
- Tempo.
- Musikalske uttrykk.

Prioriter musikalsk kvalitet fremfor slavisk gjengivelse av alle instrumenter.

Et moderne lydspor med et retrofilter er ikke en akseptabel sluttløsning.

Musikken skal kunne spilles på original NES.

Ta hensyn til:

- PAL og NTSC.
- CPU-belastning.
- ROM-minne.
- DPCM-minnebruk.
- Samtidig musikk og lydeffekter.
- Kanalprioritering.
- Sømløse looper.

# 39. NETTLESERBASERT MUSIKKEDITOR

Støtt på sikt import av:

- WAV.
- MP3.
- M4A.
- MIDI.
- MusicXML.
- Kompatible FamiTracker-formater.
- Separate instrumentspor.

Prioriter først et fungerende NES-lydsystem og MIDI-basert import.

Utvikle deretter konvertering av ordinære Suno-lydfiler.

Musikkeditoren skal støtte:

- Trackerbasert redigering.
- Visuell piano roll.
- Individuelle noter.
- Notelengder.
- Tempo.
- Toneart.
- Instrumenter.
- Kanalfordeling.
- Volum.
- Duty cycle.
- Envelopes.
- Vibrato.
- Arpeggioer.
- Pitch bends.
- Trommer.
- Looppunkter.

Brukeren skal kunne:

- Lytte til originalmusikken.
- Lytte til NES-versjonen.
- Isolere lydkanaler.
- Sammenligne arrangementer.
- Generere alternative forslag.
- Redigere resultatet.
- Tilordne musikk til baner.
- Tilordne musikk til bosser.
- Tilordne musikk til mellomsekvenser.
- Teste musikken i den faktiske NES-ROM-en.

Ikke overskriv originale lydfiler eller brukerens manuelle arrangementer.

Støtt NSF-eksport dersom valgt lydsystem tillater det.

# 40. MUSIKALSK IDENTITET

Spillet skal ha et gjenkjennelig musikalsk hovedtema.

Temaet kan få forskjellige arrangementer gjennom spillet.

Begynnelsen:

- Lyst.
- Lekent.
- Eventyrlig.
- Energisk.

Midtpartiet:

- Mystisk.
- Mer alvorlig.
- Melankolsk.

Mot slutten:

- Mørkt.
- Dramatisk.
- Spennende.

Avslutningen:

- Triumferende.
- Optimistisk.
- Følelsesmessig tilfredsstillende.

Vurder å lage et bibliotek med Suno-prompter som produserer musikk egnet for NES-konvertering.

Dette kan blant annet innebære tydelige melodier, distinkte basslinjer og mindre kompleks instrumentering.

# 41. LYDEFFEKTER

Utvikle originale NES-kompatible lydeffekter for:

- Hopp.
- Landing.
- Metallinnsamling.
- Skade.
- Blå flammekuler.
- Grønne flammer.
- Vingeslag.
- Waken som blir sliten.
- Kister.
- Nøkkelproduksjon.
- Opplåsing.
- Diamantfragmenter.
- Bossangrep.
- Brudd på forbannelser.
- Frigjøring av venner.
- Menyer.
- Fullført bane.

Lydeffektene skal kunne redigeres og forhåndslyttes i nettleseren.

Ikke kopier Nintendo-lydeffekter.

# 42. INTEGRERT NES-EMULATOR

Nettlesereditoren skal inneholde en integrert NES-emulator.

Emulatoren skal kjøre den faktiske kompilerte NES-ROM-en.

Ikke bygg en separat JavaScript-spillmotor som oppfører seg annerledes enn den eksporterte ROM-en.

Støtt:

- Tastatur.
- Bluetooth-kontroller.
- 8BitDo Lite.
- Gamepad API.
- Konfigurerbar knappetildeling.
- Fullskjerm.
- Pause.
- Omstart.
- Spilltesting fra valgt baneposisjon.
- Frame-for-frame-testing der det er mulig.
- Visning av kollisjonsbokser.
- Visning av fysikkverdier.
- Visning av spritebegrensninger.
- PAL- og NTSC-testing.

Undersøk faktisk kompatibilitet med 8BitDo Lite på macOS og aktuelle nettlesere.

Lag en enkel kontrollertest i editoren.

# 43. KOMPILERING OG ROM-EKSPORT

Brukeren skal kunne trykke på en knapp i nettlesereditoren for å bygge spillet.

Undersøk følgende alternativer:

1. NES-kompilator som kjører direkte i nettleseren gjennom WebAssembly.
2. Automatisk kompilering gjennom GitHub Actions.
3. Lokal byggetjeneste som kommuniserer med nettlesereditoren.

Velg den løsningen som gir best kombinasjon av:

- Stabilitet.
- Sikkerhet.
- Rask spilltesting.
- Enkel betjening.
- Reproduserbarhet.

Prioriter en løsning som ikke krever manuelle terminalkommandoer.

Vis tydelige kompileringsfeil og advarsler.

Brukeren skal kunne eksportere:

- Komplett NES-ROM.
- Individuelle banedata.
- Grafiske ressurser.
- Spritesheets.
- Musikkdata.
- Prosjektbackup.

ROM-en skal kunne brukes med original NES og kompatibel flashkassett.

# 44. NETTLESERPUBLISERING OG GITHUB-SYNKRONISERING

Editoren skal være tilgjengelig gjennom nettleseren.

Undersøk GitHub Pages eller en annen hensiktsmessig publiseringsløsning.

Gjenbruk gjerne brukerens eksisterende arbeidsflyt for GitHub-baserte apper.

Ta hensyn til at prosjektet og private ressurser ikke skal publiseres offentlig uten godkjenning.

Implementer:

- Automatisk lokal lagring.
- Manuell lagring.
- GitHub-synkronisering.
- Versjonshistorikk.
- Gjenoppretting.
- Konflikthåndtering.
- Sikkerhetskopiering.
- Visning av ulagrede endringer.
- Visning av usynkroniserte endringer.
- Alternative baneversjoner.

Bruk sikker autentisering.

Ikke lagre GitHub-tokener eller andre hemmeligheter i kildekoden eller offentlig tilgjengelige nettleserressurser.

Codex og brukeren skal arbeide med de samme prosjektdataene.

Brukerens manuelle endringer skal ikke overskrives uten godkjenning.

# 45. SPILLETS LAGRINGSSYSTEM

Undersøk og implementer et robust NES-kompatibelt lagringssystem.

Spillet skal kunne holde oversikt over:

- Fullførte baner.
- Individuelle innsamlede metallbiter.
- Produserte nøkler.
- Innsamlede diamantfragmenter.
- Tilgjengelige områder.
- Historieprogresjon.
- Språkvalg.
- Relevant spillstatus.

Vurder batteribackup eller annen kompatibel SRAM-lagring.

Et eventuelt passordsystem er sekundært.

Dokumenter lagringsformatet.

Sørg for at metallbiter ikke kan samles flere ganger gjennom gjenspilling.

# 46. VALIDERING I EDITOREN

Editoren skal kunne varsle om:

- Potensielt umulige hopp.
- Utilgjengelige plattformer.
- Feil antall metallbiter.
- Utilgjengelige samleobjekter.
- Manglende innganger.
- Manglende utganger.
- Ugyldige kollisjoner.
- Feil i progresjon.
- Manglende nøkler.
- Feil i språkressurser.
- Overskridelse av palettbegrensninger.
- For mange sprites per scanline.
- For mange maskinvaresprites.
- Overskridelse av grafikkminne.
- Potensielle CPU-problemer.
- Potensielle PPU-problemer.
- Problemer med musikkdata.

Skill mellom:

- Informasjon.
- Advarsler.
- Faktiske kompileringsfeil.

Valideringen skal hjelpe brukeren uten å begrense kreativ frihet unødvendig.

# 47. KVALITETSSIKRING

Opprett automatiserte tester der dette er praktisk mulig.

Test blant annet:

- ROM-kompilering.
- ROM-header.
- Mapper.
- Oppstart.
- Kontrollerinput.
- Kollisjoner.
- Gange.
- Løping.
- Akselerasjon.
- Bremsing.
- Skrensing.
- Hopping.
- Skråninger.
- Horisontal scrolling.
- Vertikal scrolling.
- Flyving.
- Flyveenergi.
- Karakterbytte.
- Blå flammekuler.
- Ammunisjonsgrense.
- Kisteinnhold.
- Grønn flamme.
- Seks sekunders varighet.
- Helse.
- Fallskade.
- Metallinnsamling.
- Beskyttelse mot dobbel innsamling.
- Nøkkelproduksjon.
- Gjenbruk av nøkler.
- Låste områder.
- Bossprogresjon.
- Diamantfragmenter.
- Lagring.
- Gjenopptakelse.
- Norsk og engelsk.
- Musikk.
- Lydeffekter.
- GitHub-synkronisering.
- Editorens eksport.
- PAL og NTSC.

Dokumenter hva som faktisk er testet.

Ikke rapporter tester som gjennomført dersom de ikke er kjørt.

Skill mellom:

- Verifisert i automatiserte tester.
- Verifisert i emulator.
- Verifisert i nettleser.
- Verifisert på fysisk NES.
- Ikke verifisert.

# 48. UTVIKLINGSMILEPÆLER

Arbeid gjennom milepælene selvstendig.

Ikke vent på godkjenning mellom hver milepæl dersom det ikke er nødvendig.

## Milepæl 1 – Prosjektgrunnlag

- Opprett prosjekt.
- Opprett privat GitHub-repository.
- Etabler dokumentasjon.
- Etabler NES-toolchain.
- Etabler reproduserbar byggeprosess.
- Opprett automatisert kompilering.
- Produser en fungerende NES-ROM.

## Milepæl 2 – Første spillbare prototype

- Midlertidig Oskar-sprite.
- Enkel skogbasert testbane.
- Gange.
- Løping.
- Akselerasjon.
- Bremsing.
- Variabel hopphøyde.
- Luftkontroll.
- Kollisjoner.
- Skråninger.
- Horisontal scrolling.
- Grunnleggende Waken-flyving.
- Innsamling av metall.
- Justerbare fysikkverdier.

## Milepæl 3 – Første nettlesereditor

- Åpne og lagre baner.
- Tilebasert redigering.
- Terreng.
- Plattformer.
- Trær.
- Fysikkjustering.
- Integrert emulator.
- Kontrollerstøtte.
- Kompilering og ROM-eksport.
- GitHub-integrasjon.

## Milepæl 4 – Grafikk og karakterer

- Bearbeid karakterreferansene.
- Lag NES-kompatible sprites.
- Lag animasjoner.
- Lag karakterportretter.
- Lag skogtilesets.
- Lag modulbaserte trær.
- Lag hule kjempetrær.
- Lag bakgrunner.
- Implementer skogens gradvise forfall.

## Milepæl 5 – Spillmekanikker

- Ingrid.
- Karakterbytte.
- Waken.
- Tre hjerter.
- Fallskade.
- Blå flammekuler.
- Grønne flammer.
- Kister.
- Fiender.
- Bosser.
- Metall.
- Nøkler.
- Diamantfragmenter.
- Verdenskart.
- Lagring.

## Milepæl 6 – Musikkstudio

- Fungerende NES-lydsystem.
- Musikkavspilling i ROM.
- Lydeffekter.
- MIDI-import.
- Automatisk kanalfordeling.
- Musikkeditor.
- Suno-konvertering.
- Alternative arrangementer.
- Sømløse looper.

## Milepæl 7 – Komplett spillinnhold

- Gjennomarbeidede baneforslag.
- Bosser.
- Dialog.
- Historie.
- Diamantsekvenser.
- Nøkkelproduksjon.
- Dragefjellet.
- Fengselsceller.
- Avslutning.
- Norsk og engelsk.
- Menyer.
- Rulletekst.

## Milepæl 8 – Komplett utviklingsstudio

- Alle sentrale redigeringsmoduler.
- Fullstendig grafikkredigering.
- Animasjonsredigering.
- Bossredigering.
- Musikkredigering.
- Historieredigering.
- Språkredigering.
- Verdenskartredigering.
- HUD-redigering.
- Versjonshistorikk.
- Gjenbrukbare konstruksjoner.
- Robust GitHub-synkronisering.

## Milepæl 9 – Kvalitetssikring og fysisk NES

- Balansering.
- Motorikkjustering.
- Grafikkoptimalisering.
- Lydoptimalisering.
- Feilretting.
- PAL-testing.
- NTSC-testing.
- Emulatorvalidering.
- Fysisk NES-testing med brukerens hjelp.
- Ferdig ROM.

Milepælene kan overlappe dersom dette gir en bedre utviklingsprosess.

Prioriter alltid fungerende, testbare og utvidbare løsninger fremfor store mengder uferdig kode.

# 49. ÅPNE KREATIVE BESLUTNINGER

Følgende er ikke endelig bestemt:

- Eventuell undertittel.
- Trollmannens navn.
- Trollmannens endelige utseende.
- Oskars endelige antrekk.
- Endelig godkjenning av alle karakterdesign.
- Navnet på det magiske metallet.
- Endelig bossutvalg.
- Bossenes angrepsmønstre.
- Knappetildeling for flammekuler.
- Ingrids nøyaktige motorikk.
- Karakterbyttesystem.
- Liv og game over.
- Respawn.
- Checkpoints.
- Helsepåfyll.
- Nøyaktig baneantall inkludert finalen.
- Fordeling av baner mellom verdener.
- Endelig verdenskart.
- Endelig HUD.
- Musikalske komposisjoner.
- Dialoger.
- Wakens nøyaktige flyveenergi.
- Wakens hviletid.
- Detaljert grafisk uttrykk innenfor NES-begrensningene.

Tre hjerter, syv diamantfragmenter, tre nøkler, metallreglene, flammekulereglene og de seks sekundene med grønn flamme er derimot etablerte krav.

Bruk fleksible, dokumenterte og lett utskiftbare løsninger for åpne beslutninger.

# 50. LANGSIKTIG MÅL

Spillmotoren og utviklingsstudioet skal så langt som mulig være gjenbrukbare.

På sikt skal brukeren kunne:

- Lage nye baner.
- Lage nye verdener.
- Lage nye karakterer.
- Lage nye fiender.
- Lage nye bosser.
- Importere ny musikk.
- Endre historien.
- Lage nye spill i Tilbuttskogen-universet.
- Lage oppfølgere.
- Lage andre originale NES-plattformspill.

Skill derfor spillmotoren, utviklingsstudioet og selve spillinnholdet fra hverandre.

Unngå unødvendig hardkoding.

# 51. ENDELIG UTVIKLINGSMANDAT

Start utviklingen nå.

Begynn med å undersøke brukerens eksisterende utviklingsmiljø og GitHub-oppsett.

Opprett prosjektet Oskar og Waken NES.

Lagre denne spesifikasjonen i prosjektet.

Opprett nødvendig dokumentasjon og en konkret utviklingsplan.

Etabler en fungerende NES-toolchain.

Implementer den første spillbare prototypen.

Bygg deretter videre på spillmotoren og nettlesereditoren.

Arbeid selvstendig så langt tilgjengelige verktøy, tillatelser og brukskvote gjør det mulig.

Ta ansvar for tekniske utfordringer.

Undersøk, implementer, test og feilrett.

Ikke stopp arbeidet bare fordi en mindre kreativ detalj ikke er avklart.

Be om hjelp når det er nødvendig, men ikke gjør brukeren til prosjektets programmerer.

Lagre fremdriften regelmessig i GitHub.

Det endelige målet er et gjennomarbeidet, personlig og originalt NES-eventyr med motorikk på nivå med klassiske plattformspill, gjenkjennelige karakterer fra Tilbuttskogen og et komplett nettleserbasert utviklingsstudio som gir brukeren full kreativ kontroll.

**Prosjektnavn: Oskar og Waken NES.**

**Begynn arbeidet.**

# Elementbibliotekets JSON-arbeidsflyt

Elementbiblioteket i baneeditoren viser forhåndsvisninger av terreng, bakgrunner, trekomponenter, fiender, figurer, kister og objekter. Velg et kort for å åpne dataene. Forhåndsvisningen oppdateres mens JSON-feltet endres. «Lagre JSON» lagrer endringen lokalt i nettleseren.

«Kopier JSON» kopierer hele elementet slik at det kan sendes til ChatGPT for videre redigering. Lim den ferdige JSON-en tilbake i editoren og lagre. «Legg til ny» lager et nytt element med en passende standardkategori og størrelse.

Hvert element trenger `id`, `name`, `category`, `size` og `preview.kind`. Terrengelementer har dessuten 16 strenger i `pixelRows`, hver med 16 palettindekser fra `0` til `3`. Terrengendringer tegnes inn i editorens atlas med en gang de lagres.

Endringer lagres i nettleserens `localStorage`, så de følger ikke automatisk med til en annen nettleser eller en annen maskin. Bruk «Kopier JSON» for å bevare og dele redigert innhold. Tilpassede elementer kan plasseres og lagres i banedata. Spesialisert kollisjon og fiendeoppførsel krever at feltet støttes av spillkoden.

# Kilder og kreditering

Alle 3D-modeller, bilder og eksternt gjenbrukt kode er listet her med full kreditering.
Denne filen er **ikke valgfri** — den oppdateres hver gang en ny ekstern ressurs legges til.

---

## 3D-cellemodeller — GordenSun/LearningCell

- **Forfatter:** GordenSun
- **Kilde:** https://github.com/GordenSun/LearningCell
- **Lisens:** Ingen eksplisitt lisens funnet i repoet på kopieringstidspunktet.
  Bruk er basert på at repoet er offentlig tilgjengelig og at det er gitt full kreditering.
  Sjekk nåværende lisensstatus på GitHub-siden.
- **Modeller:**
  - `public/models/plant-cell.glb`
  - `public/models/animal-cell.glb`
  - `public/models/white-blood-cell.glb`
  - `public/models/neuron.glb`
  - `public/models/dna.glb`
- **Kreditering:**
  > "3D cellemodeller av GordenSun, fra LearningCell (https://github.com/GordenSun/LearningCell)"
- **Endringer:** Ingen geometriendringer. Norsk tekst og pedagogisk innhold lagt til rundt modellene.

---

## 3D-cellemodeller — NIH 3D Print Exchange (via cclank/cell-architecture-studio)

### Dyrecelle (NIH)

- **Fil:** `public/models/animal-cell-nih.glb`
- **Forfatter:** National Institutes of Health (US Government)
- **Kilde:** https://3d.nih.gov/entries/3DPX-015797/2
- **Lisens:** Public Domain — verk av US federal government
- **Kreditering:**
  > "Animal Cell 3D model, NIH 3D Print Exchange, entry 3DPX-015797 (https://3d.nih.gov)"
- **Funnet via:** cclank/cell-architecture-studio (https://github.com/cclank/cell-architecture-studio)
- **Endringer:** Ingen.

### Nervecelle (NIH)

- **Fil:** `public/models/neuron-nih.glb`
- **Forfatter:** National Institutes of Health (US Government)
- **Kilde:** https://3d.nih.gov/entries/3DPX-015796/2
- **Lisens:** Public Domain — verk av US federal government
- **Kreditering:**
  > "Neuron 3D model, NIH 3D Print Exchange, entry 3DPX-015796 (https://3d.nih.gov)"
- **Funnet via:** cclank/cell-architecture-studio (https://github.com/cclank/cell-architecture-studio)
- **Endringer:** Ingen.

### Bakterie — grampositiv cellevegg (NIH)

- **Fil:** `public/models/bacteria.glb`
- **Forfatter:** National Institutes of Health (US Government)
- **Kilde:** https://3d.nih.gov/entries/3DPX-010752/2
- **Lisens:** Public Domain — verk av US federal government
- **Kreditering:**
  > "Gram-positive bacterial cell wall 3D model, NIH 3D Print Exchange, entry 3DPX-010752 (https://3d.nih.gov)"
- **Funnet via:** cclank/cell-architecture-studio (https://github.com/cclank/cell-architecture-studio)
- **Endringer:** Omdøpt fra `bacteria-wall-nih.glb` til `bacteria.glb`.

---

## App-rammeverk og teknisk kode — GordenSun/LearningCell

- **Forfatter:** GordenSun
- **Kilde:** https://github.com/GordenSun/LearningCell
- **Lisens:** Ingen eksplisitt lisens — se merknad ovenfor.
- **Hva er gjenbrukt:**
  - Streaming GLB-laster med Draco-komprimering og fremdriftssporing
    (`src/lib/modelLoader.ts`)
  - DRACOLoader-oppsett med lokal WASM-dekoder
  - Lastestrategi (prioritert første modell, seriell forhåndslasting av resten)
- **Kreditering:**
  > "Streaming GLB-laster og lastelogi tilpasset fra GordenSun/LearningCell
  > (https://github.com/GordenSun/LearningCell)"

---

## Visuell retning — cclank/cell-architecture-studio

- **Forfatter:** cclank (lanshu)
- **Original visuell inspirasjon:** @DilumSanjaya
- **Kilde:** https://github.com/cclank/cell-architecture-studio
- **Lisens:** MIT (kode)
- **Hva er gjenbrukt:** NIH-modeller oppdaget gjennom dette repoets ASSETS.md.
  Ingen kode kopiert direkte.
- **Kreditering:**
  > "NIH-modellreferanser oppdaget via cclank/cell-architecture-studio
  > (https://github.com/cclank/cell-architecture-studio).
  > Original visuell retning av @DilumSanjaya."

---

## 3D-modeller — ukjent opphav (brukerforespurt)

Følgende filer er inkludert etter eksplisitt brukerforespørsel.
**Opphav og lisens er ukjent.** Disse bør ikke distribueres offentlig uten avklaring.

### Alternativ plantecelle

- **Fil:** `public/models/plant-cell-alt.glb`
- **Original filnavn i kilderepo:** `first001.glb` (fra `/Users/lank/Downloads/`)
- **Kilde:** ukjent — brukerlevert fil til cclank/cell-architecture-studio
- **Lisens:** UKJENT
- **Størrelse:** ~57 MB — krever Draco-komprimering før bruk i appen
- **Endringer:** Omdøpt til `plant-cell-alt.glb`.

### Alternativ hvit blodcelle

- **Fil:** `public/models/white-blood-cell-alt.glb`
- **Original filnavn i kilderepo:** `second.glb` (fra `/Users/lank/Downloads/`)
- **Kilde:** ukjent — brukerlevert fil til cclank/cell-architecture-studio
- **Lisens:** UKJENT
- **Størrelse:** ~54 MB — krever Draco-komprimering før bruk i appen
- **Endringer:** Omdøpt til `white-blood-cell-alt.glb`.

---

## Bilder — lokale miniatyrbilder

- **Filer:** `public/images/*.jpg`
- **Kilde:** Medfølger GordenSun/LearningCell
- **Lisens:** Se GordenSun-merknad ovenfor.

---

## NIH 3D Print Exchange — generell merknad

NIH 3D Print Exchange (https://3d.nih.gov) er en plattform drevet av US National Institutes of Health.
Modeller laget av NIH-ansatte er verk av den amerikanske føderalregjeringen og dermed Public Domain.
Noen modeller er bidratt av eksterne brukere og kan ha egne lisenser (CC BY, CC0).
Sjekk alltid den individuelle oppføringsiden for gjeldende lisensbetingelser.

---

*Sist oppdatert: 2026-05-15*

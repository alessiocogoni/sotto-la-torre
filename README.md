# Sotto la Torre — Ristorante & Pizzeria

Sito vetrina realizzato con React e Vite, con identità visiva ispirata alla tradizione sarda.

## Avvio
```bash
npm install
npm run dev
```
## Build
```bash
npm run build
npm run preview
```
## Struttura
- `src/App.jsx`: homepage e composizione delle sezioni
- `src/components/`: componenti riutilizzabili
- `src/data/menu.js`: carte pizze e bevande separate dalla grafica
- `src/styles/index.css`: stile responsive
- `.github/workflows/deploy.yml`: pubblicazione automatica su GitHub Pages

## Pubblicazione
Il progetto usa la base `/sotto-la-torre/`. In GitHub, impostare **Settings → Pages → Build and deployment → GitHub Actions**. Il workflow costruisce Vite e pubblica `dist`.

## Da confermare prima della pubblicazione commerciale
- La carta del ristorante (antipasti, primi, secondi, contorni e menu bambini) è predisposta ma deve essere completata con i piatti e i prezzi ufficiali.
- Prezzi e ingredienti di pizze e bevande devono essere confermati dal titolare.
- Telefono, WhatsApp, orari e giorni di apertura non sono ancora confermati.
- Sostituire le immagini illustrative con fotografie autorizzate del locale e dei piatti.
- Completare privacy e cookie policy in base agli strumenti effettivamente installati.

## Crediti
La foto della Torre di Su Loi è attribuita a Gianni Careddu su Wikimedia Commons, licenza CC BY-SA 4.0. Le immagini di cucina e ambiente sono illustrative da Unsplash.

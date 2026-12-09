# Suoni e Anima

Sito web statico (HTML, CSS, JavaScript, senza dipendenze) per un operatore di bagni di suono e trattamenti olistici.

## Struttura
- `index.html`: contenuti della pagina
- `css/style.css`: stile (i colori sono variabili in cima al file)
- `js/main.js`: menu mobile, animazioni, campana sintetizzata, modulo contatti

## Da personalizzare
Cerca nel codice i testi tra parentesi quadre, come `[Nome Cognome]`, `[prezzo]`, `[gg]`, `[Luogo, città]`, e sostituiscili con i dati reali.
- **Foto**: in `index.html`, sezione "Chi sono", sostituisci il segnaposto con `<img src="img/ritratto.jpg" alt="...">`.
- **Email del modulo**: modifica `EMAIL_CONTATTI` in `js/main.js` e il link `mailto:` in `index.html`.
- **Social**: aggiorna i link Instagram e Facebook nella sezione Contatti.

## Modulo contatti
Il modulo apre il programma di posta del visitatore con il messaggio già compilato. Per ricevere le richieste direttamente puoi usare [Formspree](https://formspree.io) o Netlify Forms.

## Pubblicazione
Basta caricare la cartella su un hosting statico qualsiasi, come GitHub Pages, Netlify o Vercel. Puoi anche aprire `index.html` direttamente nel browser.

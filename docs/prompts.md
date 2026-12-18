# Ordres i decisions de la construcció

Este fitxer arxiva les ordres clau donades a l'agent i les decisions que en van
eixir. És l'evidència del procés: serveix per a explicar què es va demanar, per
què es va fer d'una manera i com es pot tornar a provar.

## 1. Objectiu i regles de treball

- Web personal de Mar Ballester Pla publicada a GitHub Pages.
- **Idioma:** xat en valencià; tot el que entra al repo, en l'idioma del projecte.
- **No fer res sense confirmació:** «NO FACES RES QUE NO ET CONFIRME» — ni edits,
  ni commits, ni push, ni servidors.
- Treballar a la branca `experiment` i deixar `main` intacta fins que l'experiment
  funcione i l'usuària ho demane. Una vegada validat, «fes la fusió a github».
- No crear commits, branques, issues ni PRs «forçats» ni buits només per complir
  una rúbica.
- Preferir contingut legítim: portades SVG pròpies, cites breus amb atribució i
  enllaços a les editorials.
- No sacrificar l'atractiu visual per una pujada de puntuació a Lighthouse; es
  va acceptar un rendiment de 80 abans que llevar animacions.
- Les correccions de text s'apliquen en bloc, quan l'usuària ho demana.

## 2. Ordres que van definir la web

### Contacte i contingut
- Formulari real amb Web3Forms (clau d'accés pública) i camp anti-spam
  `botcheck`; comprovat que arriba correu. Un botó de contacte sense res no
  valia per a la rúbica.
- Llibre dels llindars: *El perfum*, de Süskind. Portada SVG pròpia animada i
  foto del exemplar de l'autora dins del desplegable, amb fragment breu i
  enllaç a l'editorial.
- Poemes en un carrusel dins de «Més mossets» («El poder de la poesia»):
  Frost i Carner amb cita breu atribuïda; Kipling i Machado són de domini públic.
- Videojoc: Journey → Els Sims (el record de la Game Boy a l'escola va anar a
  «Abans»). Sèrie: *La Rueda del Tiempo* → *Perdidos*. Tràilers verificats abans
  de posar-los.

### L'experiment dels dos camins
- «Integra les targetes i els llindars de manera que es vegen les seccions dels
  llindars i al premer un botó t'envie a cadascuna de les seccions.»
- «Vull música amb el gimnàs.»
- «05 sèrie que t'envie a la secció de baix de Més mossets, on diu Música: Disco
  i funk dels 70/80.»
- «Posa pelis i llibres els dos últims, com són més llargs quedarà menys carregat.»
- «En el llindar que diu Sèrie per a desconnectar, que enllace a l'altra sèrie,
  o a tot el llistat que teníem, disco i funk, sèries, etc.»
- Les targetes es van descartar com a portada: «no vull que es vegen les
  targetes; vull la funció enllaçadora aplicada a cada secció dels llindars.»
- «Més mossets» no es veu a la portada: s'hi accedeix amb els vincles.

### L'entrada (portada de Frost)
- «Un camí es bifurca en 2, 2 camins no es poden bifurcar en un» → títol
  corregit a «Un camí es bifurca en dos».
- «Pots fer que els camins semblen més tipus Google Maps» → «pot ser menys
  urbana, pren com a inspiració alguna de les fotos de natura de la galeria».
- «Podríem fer que el motiu de la bifurcació fora una muntanya?»
- «Que els camins envolcallen la muntanya.»
- «Que a la meitat s'enrosquen cap a la muntanya i quan arriben a tocar ja
  s'acaben.»
- «Retalla la part de la muntanya que creua els camins a la banda del riu.»
- «Torna a posar els canyissos de l'esquerra.»
- Es van llevar successivament el pont (orientació incorrecta) i l'ombra de la
  muntanya sobre els camins (massa evident).

### Correccions de text
Cronologia de DAM, 2026/2027, lleons i unicorn, «una drecera», «posta de sol»,
«Per fi he», text complet de Projecte Salvació, Els Sims, Perdidos i chatbot
coherent. README en valencià.

## 3. Decisions tècniques

- Només `camins.js`, `camins.css` i dues línies de `index.html` per a l'experiment:
  la web de sempre no es toca. El `<main>` de l'HTML es tanca abans d'hora, així
  que les vistes es controlen amb marques al `<html>` i classes, no amb la
  estructura del DOM.
- El botó ↺ es muntava només en carregar la pàgina; es va afegir també just després
  de triar el camí, perquè en la primera visita no apareixia.
- Els destins dels vincles s'identifiquen pel títol de l'obra, no per posició.
- Les dues branques remotes (`main` i `experiment`) apunten al mateix commit
  `e35345f` després de la fusió.

## 4. Com tornar-ho a provar

- Servidor local: `npx --yes serve -l 65474` des de l'arrel del projecte.
- Per veure l'entrada: botó ↺ o `localStorage.removeItem('camins-triats')`.
- Per forçar el camí dret: `localStorage.setItem('camins-triats', 'dreta')`.
- Comprovacions automatitzades amb Puppeteer: 20 assercions sobre portada,
  vincles, llista de mossets i camí esquerra; i una prova en viu a 390 px amb
  la consola neta.

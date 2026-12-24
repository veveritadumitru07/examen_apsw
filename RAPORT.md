# Raport • Civic

Elev: Veverița Dumitru

## Eroarea 1: linkul „Ghid” din meniu

- Pași de reproducere și date folosite: deschid catalogul la `/` și apăs „Ghid” în meniu.
- Rezultat observat: se deschide `/ajutor` cu mesajul „Pagină inexistentă”.
- Rezultat așteptat: se deschide `/ghid` cu pagina „Ghid de utilizare”.
- Fișier, componentă și cauză: `src/App.jsx`, componenta `App`. Linkul din meniu avea `to="/ajutor"`, dar ruta definită în `Routes` este `/ghid`.
- Modificare efectuată: am schimbat linkul în `<NavLink to="/ghid">`.
- Retestare și rezultat: apăs din nou „Ghid” și se deschide `/ghid` cu titlul „Ghid de utilizare”. Corect.

## Eroarea 2: butonul „Resetează” din catalog

- Pași de reproducere și date folosite: aleg categoria „Transport”, apoi apăs „Resetează”.
- Rezultat observat: categoria rămâne „Transport” și contorul arată „Rezultate (2)”.
- Rezultat așteptat: căutarea este goală, categoria este „Toate categoriile” și contorul arată „Rezultate (6)”.
- Fișier, componentă și cauză: `src/Catalog.jsx`, componenta `Catalog`. Funcția `reset()` golea doar starea `query`, nu și starea `category`.
- Modificare efectuată: am adăugat `setCategory('')` în funcția `reset()`.
- Retestare și rezultat: repet aceiași pași și apar toate cele șase servicii, cu ambele filtre goale. Corect.

## Eroarea 3: taxa zero în fișa serviciului

- Pași de reproducere și date folosite: în catalog, „Confirmarea domiciliului” are taxa „Gratuit”. Apăs „Detalii” și se deschide `/servicii/domiciliu`.
- Rezultat observat: fișa afișează „Taxă • Nespecificată”.
- Rezultat așteptat: fișa afișează „Gratuit”, la fel ca în catalog.
- Fișier, componentă și cauză: `src/Details.jsx`, componenta `Details`. Condiția `service.fee ? ... : ...` tratează valoarea 0 ca falsă, deci taxa zero ajungea pe ramura „Nespecificată”.
- Modificare efectuată: am folosit condiția `service.fee === 0 ? 'Gratuit' : service.fee + ' lei'`.
- Retestare și rezultat: fișa afișează „Gratuit”, la fel ca în catalog. Corect.

## Servicii favorite

- Componente create sau modificate: `src/Favorites.jsx` (pagina nouă, reutilizează `ServiceCard`), `src/App.jsx` (starea, linkul „Favorite (n)” și ruta `/favorite`), `src/Catalog.jsx` (butonul de pe fiecare card).
- Unde se păstrează starea și cum se actualizează: lista de id-uri este în starea `favorites` din `App` și ajunge la pagini prin props. `toggleFavorite(id)` elimină id-ul dacă există și îl adaugă dacă lipsește, deci nu apar dubluri. `useEffect` salvează lista în `localStorage`, iar `loadFavorites()` o citește la pornire. Contorul este `favorites.length`.
- Teste efectuate și rezultate:
  - Adaug două servicii: meniul arată „Favorite (2)”. Corect.
  - Reîncarc pagina: serviciile rămân salvate. Corect.
  - Deschid „Detalii” din pagina de favorite: apare fișa corectă. Corect.
  - Elimin ambele servicii: apar mesajul „Nu ai niciun serviciu salvat.” și linkul spre catalog. Corect.
  - Rulez `npm run build`: se termină fără erori. Corect.
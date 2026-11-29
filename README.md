# Kotova – Työvuorot

Selainpohjainen minidemo siivousyrityksen työvuorojen suunnitteluun, päivittäiseen työnjohtoon ja poikkeamien käsittelyyn.

## 1. Projektin tarkoitus

Projektin tavoitteena on helpottaa siivousyrityksen päivittäistä työvuorojen hallintaa. Demossa työntekijä voi tarkastella omia työvuorojaan, varata tarjolla olevia vuoroja, ilmoittaa työvuoron esteestä ja kirjata toteutuneen työajan. Esihenkilö voi tarkastella työvuoroja, seurata työntekijöitä ja käsitellä työntekijöiden tekemiä poikkeamailmoituksia.

Sovellus on tehtävänantoa varten rakennettu erillinen demo. Se käyttää kuvitteellisia henkilöitä, työvuoroja ja työkohteita. Sovellusta ei ole yhdistetty Kotovan tai muiden yritysten tuotantojärjestelmiin.

## 2. Käynnistäminen

### Vaatimukset

Ennen sovelluksen käynnistämistä varmista, että tietokoneelle on asennettu:

- **Node.js 22 tai uudempi** (suositus: Node.js 22 LTS).
- **npm**, joka sisältyy Node.js-asennukseen.
- **Git**, jos projekti kloonataan GitHubista.

Node.js 22:n käyttö on tärkeää, jotta projektin käyttämät Vite- ja Rolldown-versiot toimivat oikein. Vanhemmat Node.js-versiot eivät välttämättä ole yhteensopivia.

Voit tarkistaa asennetut versiot terminaalissa:

```bash
node -v
npm -v
```

Node.js-version tulisi olla vähintään `v22`.

### Asennus ja käynnistys

1. Lataa tai kloonaa projektin lähdekoodi.
2. Avaa projektin kansio terminaalissa.
3. Asenna projektin riippuvuudet:

   ```bash
   npm install
   ```

4. Käynnistä kehityspalvelin:

   ```bash
   npm run dev
   ```

5. Avaa terminaalin ilmoittama paikallinen osoite selaimessa. Vite käyttää oletuksena usein osoitetta:

   `http://localhost:5173/`

Sulje kehityspalvelin painamalla terminaalissa `Ctrl + C`.

## 3. Demotunnukset

Kirjautumissivulla voi kokeilla esihenkilön ja työntekijöiden näkymiä seuraavilla tunnuksilla.

| Käyttäjärooli | Käyttäjätunnus | Salasana  |
| ------------- | -------------- | --------- |
| Esihenkilö    | `esimies`      | `demo123` |
| Työntekijä    | `anna`         | `demo123` |
| Työntekijä    | `mikko`        | `demo123` |
| Työntekijä    | `lauri`        | `demo123` |

Tunnukset ovat vain tätä demoa varten. Älä käytä niitä oikeissa palveluissa.

## 4. Sovelluksen toiminnallisuudet

### Työntekijän näkymä

- Omien työvuorojen tarkastelu.
- Vapaana olevien työvuorojen tarkastelu ja varaaminen.
- Työvuoron esteestä ilmoittaminen.
- Toteutuneen aloitus- ja lopetusajan kirjaaminen.
- 30 minuutin ruokatauon merkitseminen.
- Kommentin lisääminen toteutuneeseen työvuoroon.
- Toteutuneen työvuoron tietojen tarkastelu.

Sovellus estää työntekijää varaamasta työvuoroa, jos hänellä on jo toinen samaan aikaan ajoittuva vuoro. Työntekijä ei myöskään voi varata uudelleen työvuoroa, jonka hän on aiemmin ilmoittanut esteelliseksi ja jonka esihenkilö on vapauttanut.

### Esihenkilön näkymä

- Työvuorojen ja työntekijöiden tarkastelu.
- Työvuorojen tilan ja toteutuneiden tuntien seuranta.
- Avoimien poikkeamien tarkastelu.
- Poikkeamailmoituksen käsittely ja työvuoron vapauttaminen muiden varattavaksi.

### Työajan laskenta

Toteutuneen työajan laskennassa huomioidaan työntekijän kirjaamat aloitus- ja lopetusajat. Jos työntekijä ilmoittaa pitäneensä 30 minuutin ruokatauon, se vähennetään työajasta. Sovellus vertaa toteutunutta aikaa suunniteltuun työaikaan.

## 5. Testausohje

Sovellusta kannattaa kokeilla molemmilla käyttäjärooleilla. Näin voidaan testata koko työnkulku työntekijän toiminnasta esihenkilön tekemään poikkeaman käsittelyyn.

### Testi 1: Kirjautuminen ja roolien näkymät

1. Avaa sovellus selaimessa.
2. Kirjaudu esihenkilön tunnuksilla (`esimies` / `demo123`).
3. Tarkista etusivun työvuoro-, työntekijä- ja poikkeamatiedot.
4. Kokeile sivupalkin näkymiä: Etusivu, Työvuorot, Työntekijät ja Poikkeamat.
5. Kirjaudu ulos.
6. Kirjaudu työntekijänä esimerkiksi tunnuksilla `anna` / `demo123`.
7. Tarkista, että työntekijä näkee omat työvuoronsa ja mahdolliset vapaat työvuorot.

### Testi 2: Vapaan työvuoron varaaminen

1. Kirjaudu työntekijänä.
2. Etsi **Vapaat työvuorot** -osio.
3. Valitse vapaa työvuoro ja paina **Varaa työvuoro**.
4. Tarkista, että vuoro siirtyy omiin työvuoroihin.
5. Tarkista esihenkilön näkymästä, että vuoron työntekijä on päivittynyt.

### Testi 3: Päällekkäisen työvuoron varaamisen esto

1. Kirjaudu työntekijänä.
2. Yritä varata vapaa työvuoro, joka menee ajallisesti päällekkäin työntekijän jo varaaman työvuoron kanssa.
3. Tarkista, että sovellus estää varauksen ja näyttää ilmoituksen päällekkäisyydestä.

Testi edellyttää, että testattavalle työntekijälle on tarjolla samaan päivään ja kellonaikaan osuva vapaa työvuoro. Tarvittaessa demodataa voi muokata testiä varten.

### Testi 4: Poikkeamailmoitus ja esihenkilön käsittely

1. Kirjaudu työntekijänä, jolla on suunniteltu työvuoro.
2. Valitse työvuoron kohdalta **Ilmoita esteestä**.
3. Kirjoita ilmoitukselle syy ja lähetä se.
4. Kirjaudu ulos ja sisään esihenkilön tunnuksilla.
5. Avaa etusivu tai Poikkeamat-näkymä.
6. Tarkista, että ilmoitus näkyy esihenkilölle.
7. Valitse ilmoituksen käsittely ja vahvista työvuoron vapauttaminen.
8. Tarkista, että työvuoro vapautuu muiden työntekijöiden varattavaksi.
9. Kirjaudu takaisin alkuperäisen työntekijän tunnuksilla ja tarkista, ettei hän voi varata samaa peruuttamaansa vuoroa uudelleen.

### Testi 5: Toteutuneen työajan kirjaaminen

1. Kirjaudu työntekijänä, jolla on suunniteltu työvuoro.
2. Paina työvuoron kohdalla **Merkitse toteutuneeksi**.
3. Tarkista suunniteltu työaika.
4. Syötä toteutunut aloitus- ja lopetusaika.
5. Kokeile ensin ilman ruokataukoa ja lisää halutessasi kommentti.
6. Vahvista toteutunut työvuoro.
7. Tarkista, että vuoron tila muuttuu toteutuneeksi.
8. Avaa **Tarkastele** ja tarkista tallennetut tiedot.

### Testi 6: Ruokatauon ja tuntieron tarkistaminen

1. Avaa suunnitellun työvuoron toteutuneeksi merkitsemisen lomake.
2. Syötä esimerkiksi aloitusajaksi `08:00` ja lopetusajaksi `14:00`.
3. Valitse 30 minuutin ruokatauko.
4. Vahvista työvuoro.
5. Tarkista toteutuneen työajan tiedoista, että työajasta on vähennetty 30 minuuttia.
6. Tarkista esihenkilön Työvuorot-näkymästä toteutunut työaika ja ero suunniteltuun aikaan.

### Testi 7: Tietojen säilyminen selaimessa

1. Tee jokin muutos, esimerkiksi varaa työvuoro tai kirjaa toteutunut työaika.
2. Päivitä selain.
3. Tarkista, että muutos on edelleen näkyvissä.

Demossa tiedot tallennetaan selaimen `localStorage`-tallennukseen. Tiedot säilyvät saman selaimen ja saman sovellusosoitteen käytössä, kunnes selaimen tallennus tyhjennetään.

## 6. Testidatan palauttaminen

Jos haluat aloittaa testauksen alusta, avaa selaimen kehittäjätyökalujen Console-välilehti ja suorita:

```javascript
localStorage.clear();
location.reload();
```

Tämä tyhjentää kyseisen sovellusosoitteen paikallisen tallennuksen ja lataa sovelluksen alkuperäisillä esimerkkitiedoilla.

Huomaa, että samalla poistuvat kaikki kyseiseen osoitteeseen tallennetut demomuutokset.

## 7. Teknologiat ja tekniset valinnat

- **React** – käyttöliittymän ja näkymien toteutus komponenttipohjaisesti.
- **Vite** – kehityspalvelin ja projektin käynnistys.
- **JavaScript** – sovelluksen toiminnallisuus ja työvuorojen käsittely.
- **CSS** – käyttöliittymän ulkoasu ja responsiivisuus.
- **localStorage** – demotietojen tallentaminen selaimeen.

Ratkaisu pidettiin tarkoituksella kevyenä: erillistä palvelinta tai tietokantaa ei tarvittu, jotta työnkulkuja voidaan kokeilla helposti selaimessa.

Tietojen tallennus on toteutettu keskitetysti apufunktioilla, ja sovelluksen esimerkkitiedot ovat erillisessä datatiedostossa.

## 8. Rajaukset ja keskeneräiset asiat

Tämä on rajattu selainpohjainen minidemo, ei tuotantokäyttöön tarkoitettu työvuorojärjestelmä.

- Tiedot tallentuvat vain paikalliseen selaimeen. Eri käyttäjien selaimet tai laitteet eivät jaa samoja tietoja.
- Käyttäjätunnukset ja salasanat ovat demodataa, eikä kirjautuminen ole tuotantotason tietoturvaratkaisu.
- Sovelluksessa ei ole palvelinpuolen tietokantaa, käyttäjähallintaa tai käyttöoikeuksien palvelinpuolista valvontaa.
- Sovellusta ei ole integroitu palkanlaskentaan, työajanseurantaan tai muihin yritysjärjestelmiin.
- Työvuorojen ja työntekijöiden tiedot ovat ennalta määriteltyä kuvitteellista testidataa.

Tuotantokäyttö edellyttäisi muun muassa palvelinpuolista tietojen tallennusta, asianmukaista tunnistautumista ja käyttöoikeuksien hallintaa sekä kattavampaa testausta.

## 9. Projektin kansiorakenne

Keskeiset lähdekooditiedostot:

```text
src/
├── components/
│   └── Login.jsx
├── data/
│   └── initialData.js
├── utils/
│   └── storage.js
├── App.jsx
├── App.css
├── index.css
└── main.jsx

public/
└── logo-dark.svg
```

Projektin juurikansiossa ovat lisäksi esimerkiksi `package.json` ja Viten asetustiedostot.

## 10. Yhteenveto

Demo havainnollistaa siivousyrityksen työvuorojen päivittäistä hallintaa kahden käyttäjäroolin kautta. Keskeinen työnkulku kattaa työvuoron varaamisen, toteutuneen työajan kirjaamisen sekä poikkeamatilanteen ilmoittamisen ja käsittelyn.

Toteutuksessa painotettiin selkeää käyttöliittymää, kokeiltavaa työnkulkua ja sitä, että myös poikkeustilanteen käsittely voidaan testata käytännössä.

Dokumentaatio tehtiin tekoälyn avustuksella.

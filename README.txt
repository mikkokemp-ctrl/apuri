APURI – tiivistetty käyttöliittymäprototyyppi

Sisältö:
- Tiiviimpi etusivun yleiskatsaus: auto, valot, päivän menot ja tehtävät
- Erilliset välilehdet: Koti, Viikko, Tehtävät, Hyväksynnät, Auto ja Valot
- Philips Hue -valojen demonäkymä: huonekytkimet, kirkkaus ja valaistustilat
- Volkswagen ID.3 -latausnäkymä, oletustavoite 80 %
- Hyväksyntää odottavien asioiden koonti

PÄIVITYS GITHUBIIN
1. Pura ZIP omalle koneellesi.
2. Avaa Apurin GitHub-repository.
3. Valitse Add file -> Upload files.
4. Vedä apuri-prototype-kansion SISÄLTÄ kaikki tiedostot latausalueelle. Älä lataa kansiota itsessään.
5. Hyväksy muutokset painamalla Commit changes.
6. GitHub Pages päivittyy yleensä hetken kuluttua. Avaa sama verkkosoite uudelleen.

Jos iPhonen aloitusnäyttöversio näyttää vanhaa näkymää, sulje Apuri kokonaan ja avaa uudelleen. Service worker -välimuistin tunniste on päivitetty tähän versioon. Tarvittaessa poista vanha aloitusnäytön kuvake ja lisää sivu uudelleen Safarista.

HUOM: Tämä on edelleen käyttöliittymän prototyyppi. Auto-, Hue-, kalenteri-, sähköposti- ja kauppayhteyksiä ei ole vielä kytketty oikeasti. Hue-ohjaimet muuttavat vain demotilaa. Hue Bridge -yhteys toteutetaan myöhemmin kotiverkossa erillisen turvallisen yhteysratkaisun kautta. Älä lisää salasanoja tai API-avaimia näihin staattisiin tiedostoihin.

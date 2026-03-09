import { Product } from './models/Product.js'; 

export const initialProducts = [
   // --- AKNE I MASNA KOŽA ---
    {
        name: "Krema za lice - hamamelis",
        brand: "Sofi",
        category: "Krema za lice",
        suitableFor: ["Masna", "Kombinovana"],
        ageRange: ["18-25", "26-35"],
        concern: ["Akne", "Sjaj"],
        description: "Lagana krema koja hidrira i osvežava kožu bez osećaja težine. Pomaže da ten bude ujednačen i matiran, a tekstura kože mekša i glatkija. Formula se brzo upija i ne ostavlja masni sjaj.",
        detail: "Svako jutro i veče naneti kremu na očišćenu kožu lica, vrata i dekoltea.",
        steps: "Drugi korak čišćenja",
        imageUrl: "https://www.marketzdravlja.rs/wp-content/uploads/2021/06/unnamed-1-1.png",
        price: 1290,
        timeOfDay: "Oba"
    },
    {
        name: "Blush serum za mešovitu i masnu kožu lica",
        brand: "Aromatherapist",
        category: "Serum za lice",
        suitableFor: ["Masna", "Kombinovana"],
        ageRange: ["18-25", "26-35", "36-45"],
        concern: ["Akne", "Pore"],
        description: "Umiruje upalna stanja, akne. Jako antibakterijsko i antivirusno delovanje eteričnih ulja iz seruma snažno deluje na smirivanje akni.",
        detail: "Nanositi svakodnevno 5-6 kapi na očišćenu kožu.",
        steps: "Posle pranja lica",
        imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTEvkYdQh8EDFytpEVPS3deY-xwUgf8GZwqgQ&s",
        price: 2200,
        timeOfDay: "Oba"
    },
    {
        name: "Tonik za lice - papaja + B3",
        brand: "Sofi",
        category: "Tonik za lice",
        suitableFor: ["Masna"],
        ageRange: ["18-25", "26-35"],
        concern: ["Akne", "Inflamacija"],
        description: "Tonik sa blagim eksfolijacionim i balansirajućim dejstvom, namenjen mešovitoj i masnoj koži. Pomaže u uklanjanju nečistoća i mrtvih ćelija, dok istovremeno osvežava i vraća koži ravnotežu.",
        detail: "Ekstrakt papaje i AHA kiseline deluju na površinsku eksfolijaciju, poboljšavaju teksturu kože i čine je glatkijom i sjajnijom. Hamamelis umiruje i sužava pore, dok niacinamid pomaže u ujednačavanju tena i smanjenju nepravilnosti. Formulacija se brzo upija i ostavlja kožu osveženom, čistom i uravnoteženom. Naneti tonik na tufer i nežno preći preko očišćenog lica. Koristiti jednom dnevno, idealno uveče.",
        steps: "Tretman pre kreme",
        imageUrl: "https://sofi.rs/cdn/shop/files/SOFI-tonik-papaja-01_2e94c884-8d92-4fb7-afdf-8b6fd4b2ece8.jpg?v=1686684132",
        price: 1670,
        timeOfDay: "Veče"
    },
    {
        name: "Hidratantna krema za masnu kožu lica, Purifying cream",
        brand: "HYGGE",
        category: "Krema za lice",
        suitableFor: ["Kombinovana", "Masna"],
        ageRange: ["18-25", "26-35"],
        concern: ["Sjaj"],
        description: "Hidratantna krema za masnu kožu lica, kao i mešovitu pruža optimalnu hidrataciju bez osećaja težine ili masnog sloja. Lagana i brzoupijajuća tekstura čini kožu glatkom, svežom i ujednačenom, dok istovremeno smanjuje nepravilnosti i vidljive pore. Ova krema za masnu i mešovitu kožu lica sadrži kompleks sa Serenoa serrulata, koji pomaže dugoročnoj regulaciji prekomerne proizvodnje sebuma. Struktura kože je poboljšana, a ten svež i blistav.",
        detail: "Tamarind deluje antiinflamatorno i antioksidativno, pomažući kod hiperpigmentacija i površinskih nepravilnosti. Ova formulacija čini Purifying Cream efikasnom opcijom među hidratantnim kremama za masnu kožu lica, koja je pogodna i za mešovite tipove kože.",
        steps: "Dnevna hidratacija",
        imageUrl: "https://www.hyggekozmetika.com/wp-content/uploads/2024/04/pruifying.jpg",
        price: 2200,
        timeOfDay: "Oba"
    },
    

    // --- DEHIDRATACIJA I HIDRATACIJA ---
    {
        name: "Intenz serum za suvu kožu lica",
        brand: "Aromatherapist",
        category: "Serum za lice",
        suitableFor: ["Svi tipovi"],
        ageRange: ["18-25", "26-35", "36-45", "46+"],
        concern: ["Dehidratacija"],
        description: "Intenz sadrži kombinaciju biljnih i eteričnih ulja koja prodiru duboko u sve slojeve kože. Postiže se efekat regeneracije i koža postaje elastična.",
        detail: "Nanositi svakodnevno 5-6 kapi na očišćenu kožu.",
        steps: "Na vlažnu kožu",
        imageUrl: "https://aromatherapist.rs/cdn/shop/products/intenzARMTPNEWPHOTOS0444.jpg?crop=center&height=1819&v=1619257891&width=1400",
        price: 2300,
        timeOfDay: "Oba"
    },
    {
        name: "Detox Toner",
        brand: "HYGGE",
        category: "Tonik za lice",
        suitableFor: ["Svi tipovi"],
        ageRange: ["18-25", "26-35", "36-45", "46+"],
        concern: ["Dehidratacija", "Umor"],
        description: "Detox toner sadrži pažljivo odabranu mešavinu hidrolata i biljnih ekstrakata koja dubinski osvežava i neguje kožu. Njegova lagana tekstura brzo se upija i pruža osećaj čistoće i svežine tokom celog dana.",
        detail: "Zahvaljujući ekstraktima poput hamamelisa (Witch Hazel), ovaj toner prirodno reguliše prekomerno lučenje sebuma i balansira pH vrednost kože. Redovnom upotrebom lice postaje glatko, zategnuto i mekano, a pore su vizuelno smanjene. Toner se nanosi na čisto lice. Po potrebi, može se koristiti i više puta dnevno tako što se nežno naprska na lice i ostavi se da ga koža upije.",
        steps: "Tokom celog dana",
        imageUrl: "https://www.hyggekozmetika.com/wp-content/uploads/2024/04/detox-toner-1.jpg",
        price: 1150,
        timeOfDay: "Jutro"
    },
    {
        name: "Hidratantna krema za lice M",
        brand: "KOOZMETIK",
        category: "Krema za lice",
        suitableFor: ["Normalna", "Suva"],
        ageRange: ["26-35", "36-45"],
        description: "Hidratantna krema svilenkaste strukture sa formulacijom eteričnih ulja koja stimulišu proces čišćenja kože i sprečavaju upale čineći je glatkom i hidriranom.",
        detail: "Naneti ujutru nakon čišćenja lica.",
        steps: "Zadnji korak",
        imageUrl: "https://i0.wp.com/koozmetik.co/wp-content/uploads/2021/07/M%402x.jpg?fit=960%2C960&ssl=1",
        price: 3560,
        timeOfDay: "Jutro"
    },

    // --- ANTI-AGE I BORE ---
    {
        name: "Hranljiva krema protiv bora na licu, β-etter Skin",
        brand: "HYGGE",
        category: "Krema za lice",
        suitableFor: ["Suva", "Normalna"],
        ageRange: ["36-45", "46+"],
        concern: ["Bore", "Crvenilo"],
        description: "Hranljivo i podmlađujuće rešenje za jačanje kožne barijere, revitalizaciju kože i značajno poboljšanje hidratacije.",
        detail: "BETA GLUCAN, aktivni kompleks koji poboljšava strukturu kože, štiti od stanjivanja kože i oksidativnih oštećenja. Stimuliše sintezu kolagena, smanjuje perutanje što dovodi do sjajnije, blistavije i čvršće kože. Smanjuje izgled finih linija bora. Kao noćni tretman naneti u debljem sloju kružnim pokretima, po želji i na vrat i dekolte. Nanosi se samostalno ili nakon što se upije serum. U jutarnjoj nezi naneti u tanjem sloju, a posebno je pogodan u hladnim i vetrovitim danima.",
        steps: "Pre kreme",
        imageUrl: "https://www.hyggekozmetika.com/wp-content/uploads/2024/11/better-skin.png",
        price: 3450,
        timeOfDay: "Oba"
    },
    {
        name: "Well aging serum za lice R3",
        brand: "KOOZMETIK",
        category: "Serum za lice",
        suitableFor: ["Svi tipovi"],
        ageRange: ["36-45", "46+"],
        concern: ["Bore", "Tekstura"],
        description: "Well Aging Serum kombinuje trenutne i dugoročne benefite: odmah zateže i osvežava kožu, dok je dubinski regeneriše i postepeno poboljšava tonus i elastičnost. Zahvaljujući bioaktivnim prirodnim sastojcima, vraća mladalački sjaj i vitalnost zreloj koži. Idealan je za kožu 30+ koja započinje svoju well-aging rutinu, podržavajući prirodnu vitalnost i otpornost. Bioaktivni sastojci dubinski hidriraju i hrane kožu, održavajući je zdravom, blistavom i prirodno lepom.",
        detail: "Nanesite nekoliko kapi na čistu kožu lica i vrata, ujutru i/ili uveče. Blago utapkajte ili umasirajte dok se potpuno ne upije. Nastavite negu svojom kremom za lice.",
        steps: "Pre kreme",
        imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTnHKWPjLSC4OpXBror9cZcG0fEKMppflB3jA&s",
        price: 3800,
        timeOfDay: "Oba"
    },
    {
        name: "Anti-aging Face serum",
        brand: "MayaM",
        category: "Serum za lice",
        suitableFor: ["Suva", "Zrela"],
        ageRange: ["36-45", "46+"],
        concern: ["Bore", "Dehidratacija"],
        description: "Serum ima odlično hidratantno dejstvo i smanjuje svrab i perutanje suve kože. Pogodno je i za tretiranje zrele, borama sklone kože. Zreloj koži daje sjaj i elastičnost i koža je punija, ima bolji tonus i mekša je. Bore su manje vidljive.",
        detail: "Nanositi svakodnevno 5-6 kapi na očišćenu kožu.",
        steps: "Pre kreme",
        imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTCe2pXfVO0FOoRcG8bmYT2N0dQsZA2d-IW_Q&s",
        price: 3600,
        timeOfDay: "Oba"
    },

    // --- CRVENILO I OSETLJIVOST ---
    {
        name: "Krema za osetljivu kožu lica sklonu crvenilu, Calming",
        brand: "HYGGE",
        category: "Krema za lice",
        suitableFor: ["Osetljiva", "Suva"],
        ageRange: ["18-25", "26-35", "36-45", "46+"],
        concern: ["Crvenilo", "Inflamacija"],
        description: "Calming Face Cream je prirodna krema za osetljivu kožu lica koja pruža trenutni osećaj umirenosti i dubinske hidratacije. Njena nežna formulacija posebno je pogodna za kožu sklonu crvenilu, iritacijama i rozacei, čineći ten ujednačenim i glatkim.",
        detail: "Naneti ujutru i/ili uveče na očišćeno lice, nakon tonika ili našeg prirodnog seruma. Po potrebi se može naneti dodatni sloj za intenzivnu hidrataciju i umirenje kože.",
        steps: "Zadnji korak",
        imageUrl: "https://sofi.rs/cdn/shop/files/SOFI-ulje-divljaruza-01.jpg?v=1686684981",
        price: 2350,
        timeOfDay: "Oba"
    },
    {
        name: "Feeding Me Softly Fluid za osetljivu kožu",
        brand: "Aromatherapist",
        category: "Fluid za lice",
        suitableFor: ["Osetljiva"],
        ageRange: ["18-25", "26-35", "36-45", "46+"],
        concern: ["Crvenilo"],
        description: "Smanjuje crvenilo i iritacije, neutralizuje sitne bore, fleke i neujednačen ton, dok snažni antioksidansi i vitamini C i E stimulišu sintezu kolagena i štite kožu od oksidativnog stresa.",
        detail: "Fluid ostavlja kožu mekom, glatkom i vitalnom, idealan je za dnevnu i noćnu negu, a može se kombinovati sa kremom ili serumom po potrebi tipu kože.",
        steps: "Umešati kapi u kremu",
        imageUrl: "https://aromatherapist.rs/cdn/shop/products/feeding-me-softly-aromatherapist.jpg?v=1671055697",
        price: 2600,
        timeOfDay: "Oba"
    },

    // --- ČIŠĆENJE I PILING ---
    {
        name: "Gel za umivanje sa cvetnom vodom organskog divljeg origana",
        brand: "Koreni",
        category: "Gel za umivanje",
        suitableFor: ["Svi tipovi"],
        ageRange: ["18-25", "26-35", "36-45", "46+"],
        concern: ["Pore", "Šminka"],
        description: "KORENI gel za umivanje je nova generacija facial wash gelova formulisana na bazi micelarnih, izuzetno blagih površinski aktivnih materija, bez sulfata. Sadrži organsku cvetnu vodu divljeg origana, hijaluronsku kiselinu, ulje smilja, glicerin i pantenol. pH vrednost je prilagođena optimalnim potrebama kože.",
        detail: "Nanositi svakog jutra i večeri na vlažnu kožu i nežno umasirati. Isprati vodom.",
        steps: "Na vlažno lice",
        imageUrl: "https://korenicosmetics.com/wp-content/uploads/2022/07/gel-1.jpg",
        price: 1999,
        timeOfDay: "Oba"
    },
    {
        name: "Micelarni proizvod sa cvetnom vodom organskog divljeg origana",
        brand: "Koreni",
        category: "Micelarna voda",
        suitableFor: ["Svi tipovi"],
        ageRange: ["26-35", "36-45", "46+"],
        concern: ["Umor", "Tekstura"],
        description: "KORENI micelarna voda namenjena je čišćenju kože, uklanjanju šminke i hidrataciji. Sadrži sadrži organski hidrolat divljeg origana, hijaluronsku kiselinu, ulje smilja, glicerin, pantenol, ulje pirinča, alantoin i bisabolol. pH vrednost pogoduje fiziološkoj potrebi kože.",
        detail: "Temeljno očistiti lice po potrebi. Ne ispirati vodom.",
        steps: "temeljno očistiti šminku",
        imageUrl: "https://korenicosmetics.com/wp-content/uploads/2022/07/micelarna-voda-1-copy-300x300.jpg",
        price: 2499,
        timeOfDay: "Oba"
    },

    // --- POSEBNA NEGA (OČI, USNE, SPF) ---
    {
        name: "Balzam za usne — vanila",
        brand: "Sofi",
        category: "Balzam za usne",
        suitableFor: ["Svi tipovi"],
        ageRange: ["26-35", "36-45", "46+"],
        concern: ["Bore", "Umor"],
        description: "Balzam za usne sa aromom vanile štiti i neguje kožu usana. Biljna ulja i puteri omekšavaju ispucale usne, dok vitamin E doprinosi regeneraciji i elastičnosti. Tekstura je hranljiva, a miris nežan i prijatan.",
        detail: "Svakodnevna nega i zaštita usana, u svim sezonama",
        steps: "Naneti na usne.",
        imageUrl: "https://sofi.rs/cdn/shop/files/SOFI-balzam-vanila-01.jpg?v=1686586992",
        price: 520,
        timeOfDay: "Oba"
    },
    {
        name: "Balzam za usne L",
        brand: "KOOZMETIK",
        category: "Balzam za usne",
        suitableFor: ["Svi tipovi"],
        ageRange: ["18-25", "26-35", "36-45", "46+"],
        concern: ["Bore", "Sjaj"],
        description: "Balzam za usne sa prirodnim ekstraktima i prirodnim pčelnjim voskom čini vaše usne neodoljivim. Dubinski ih hrani i hidrira, stvarajući zaštitni sloj koji ne ostavlja lepljiv trag na usnama.",
        detail: "Naneti na čiste i suve usne po potrebi.",
        steps: "Zadnji korak ujutru",
        imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRlZZGolMJFxAGaqYHeWx4On9Rr50LJckLQLw&s",
        price: 520,
        timeOfDay: "Oba"
    },
    {
        name: "Kapi za zube T",
        brand: "KOOZMETIK",
        category: "Kapi za zube",
        suitableFor: ["Svi tipovi"],
        ageRange: ["18-25", "26-35", "36-45", "46+"],
        concern: ["Dehidratacija"],
        description: "Miks funkcionalnih prirodnih ulja koja osvežavaju dah, čine zube blistavim a desni zdravim. Za poboljšanu oralnu higijenu. Klinički dokazano.",
        detail: "Nakon pranja zuba, naneti 2-3 kapi na čistu četkicu i ispolirati zube. Ne ispirati. Čuvati na tamnom i suvom mestu.",
        steps: "Po potrebi",
        imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTag_hbFjg9F5uiFTax_DCSyCmufbz3w_zZIQ&s",
        price: 840,
        timeOfDay: "Oba"
    },
    {
        name: "Maska za lice — aktivni ugalj + čajno drvo",
        brand: "Sofi",
        category: "Maska za lice",
        suitableFor: ["Normalna", "Kombinovana"],
        ageRange: ["18-25", "26-35", "36-45"],
        concern: ["Umor", "Sjaj"],
        description: "Pročišćavajuća maska sa aktivnim ugljem i čajnim drvetom osvežava kožu i dubinski čisti pore, uklanjajući višak masnoće i nečistoća. Istovremeno umiruje i hidrira, pa nakon upotrebe koža ostaje čista, mekana i uravnotežena. Kontinuiranom upotrebom ten postaje ujednačeniji i blistaviji, dok koža ostaje meka i bez zatezanja.",
        detail: "Koristiti 1-2 puta nedeljno za najbolji efekat. Ostaviti da deluje 20 minuta, ostatak ukloniti vlažnim tuferom.",
        steps: "Po potrebi",
        imageUrl: "https://sofi.rs/cdn/shop/files/SOFI-maska-01.jpg?v=1686677427",
        price: 1180,
        timeOfDay: "Oba"
    },
    {
        name: "SOS balzam",
        brand: "KOOZMETIK",
        category: "Balzam za usne",
        suitableFor: ["Suva", "Osetljiva"],
        ageRange: ["18-25", "26-35", "36-45", "46+"],
        concern: ["Crvenilo"],
        description: "Balzam intenzivno obnavlja iritirane i oštećene delove kože i usana. Za brz oporavak plikova, rana i herpesa.",
        detail: "Naneti na oštećene delove kože. Ponoviti više puta.",
        steps: "Naneti na usne",
        imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRwf2rTEW88hRMPkGSWZGhpEMFDv8avzoLMJQ&s",
        price: 560,
        timeOfDay: "Oba"
    },
    {
        name: "Okoloočna krema, najbolji antirid protiv bora | Eye-conic",
        brand: "HYGGE",
        category: "Krema za lice",
        suitableFor: ["Zrela"],
        ageRange: ["46+"],
        concern: ["Bore"],
        description: "Ova okoloočna krema ima laganu, ali izuzetno hranljivu teksturu, idealnu za svakodnevnu negu osetljivog predela oko očiju. Njena formula brzo se upija i ne ostavlja mastan trag, te je prijatna za nanošenje i ujutru i uveče.",
        detail: "Ova antirid krema za predeo oko očiju je pogodna za sve tipove kože i potpuno je veganska, bez sastojaka životinjskog porekla. Pakovanje od 15 ml čini je praktičnom za svakodnevnu upotrebu, kod kuće ili u putnoj torbi.",
        steps: "Uveče pre kreme",
        imageUrl: "https://www.hyggekozmetika.com/wp-content/uploads/2024/05/eye-conic.jpg",
        price: 2200,
        timeOfDay: "Oba"
    }
]
export const seedProducts = async () => {
    try {
        const count = await Product.countDocuments();
        if (count === 0) {
            await Product.insertMany(initialProducts);
            console.log("✅ Baza je uspešno naseljena sa 50 proizvoda.");
        } else {
            console.log("ℹ️ Proizvodi već postoje u bazi. Seed preskočen.");
        }
    } catch (error) {
        console.error("❌ Greška pri seeding-u proizvoda:", error);
    }
};
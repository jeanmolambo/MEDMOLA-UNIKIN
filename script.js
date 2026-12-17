// 1. LISTE DES COURS ET DES PDF
const listeCours = [
    {
        titre: "Anatomie",
        promo: "B1",
        resume: "Étude des os du squelette axial et appendiculaire.",
        details: "Description morphologique des os longs (humérus, fémur), des os plats (scapula, os coxal) et de la colonne vertébrale.",
        astuce: "Maîtrisez les repères anatomiques palpables et les gouttières nerveuses.",
        fichierPdf: "pdf/anatomieB1.pdf"
    }, 
    {
        titre: "Biochimie",
        promo: "B2",
        resume: "Glucides, lipides, protéines et acides nucléiques.",
        details: "Analyse de la structure chimique des biomolécules, des liaisons osidiques et peptidiques et des enzymes.",
        astuce: "Sachez dessiner la cyclisation du glucose et reconnaître les acides aminés essentiels.",
        fichierPdf: "pdf/biochimieB2.pdf"
    },
        {
        titre: "Anatomie : Splanchnologie Thoracique",
        promo: "B2",
        resume: "Étude anatomique des viscères du thorax : cœur, poumons, plèvres, trachée, œsophage thoracique et médiastin.",
        details: "Description topographique et morphologique de la cavité thoracique, des compartiments du médiastin (antérieur, moyen, postérieur), de la vascularisation coronarienne, de l'arbre trachéo-bronchique et des rapports vasculo-nerveux (nerfs vagues et phréniques).",
        astuce: "Maîtrisez les limites anatomiques du médiastin, les rapports de la crosse de l'aorte et la projection pariétale des culs-de-sac pleuraux et des foyers d'auscultation cardiaque.",
        fichierPdf: "pdf/Splanchnologie ThoraciqueB2.pdf"
    },
     {
        titre: "splanchnologie digestive",
        promo: "B2",
        resume: "L’appareil digestif de l’homme est constitué d’un long tube musculo membraneux appelé tube digestif qui traverse partant de la bouche jusqu’à l’anus. La transformation et l’assimilation des aliments s’effectuent à l’intérieur de ce tube.",
        details: "comprendre la digestion.",
        astuce: "Sachez dessiner et decrire les differents parties des organes digestifs.",
        fichierPdf: "pdf/splanchnologie digestiveB2.pdf"
    },
     {
        titre: "Anglais",
        promo: "B1",
        resume: "understand medical english easelly.",
        details: "english course.",
        astuce: "form many phrases and speak with friends.",
        fichierPdf: "pdf/Anglais B1.pdf"
    },
     {
        titre: "Biophysique",
        promo: "B1",
        resume: "biologie physique.",
        details: "comprendre la bio physique.",
        astuce: "----.",
        fichierPdf: "pdf/BiophysiqueB1.pdf"
    },
     {
        titre: "Bio Animale",
        promo: "B1",
        resume: "la vie des etre vivant ; differents mecanismes vivants.",
        details: "comprendre la vie , le commencement de la vie à partir des petites structures appelées cellules.",
        astuce: "liser attentivement pour comprendre avec les images.",
        fichierPdf: "pdf/Bio animaleB1.pdf"
    },
     {
        titre: "Bio Vegetale",
        promo: "B1",
        resume: "la vie des vegetaux.",
        details: "comprendre la vie des vegetaux.",
        astuce: "Sachez dessiner et decrire les differents parties des organes d'une plante.",
        fichierPdf: "pdf/bio vegetaleB1.pdf"
    },
     {
        titre: "Chimie generale",
        promo: "B1",
        resume: "comprendre differentes reaction dans le corps.",
        details: "chimie de docteurs.",
        astuce: "sachez representer les differentes molecules,.....",
        fichierPdf: "pdf/chimie generaleB1.pdf"
    },
    {
        titre: "Chimie Organique",
        promo: "B1",
        resume: "comprendre differentes reaction dans le corps.",
        details: "chimie de docteurs.",
        astuce: "sachez representer les differentes molecules,.....",
        fichierPdf: "pdf/chimie organiqueB1.pdf"
    },
    {
        titre: "Cytologie",
        promo: "B1",
        resume: "comprendre differentes cellules; cellule animale , vegetale.",
        details: ".",
        astuce: "sachez la structure de la cellule",
        fichierPdf: "pdf/cytologieB1.pdf"
    },
    {
        titre: "histoire de la medecine",
        promo: "B1",
        resume: "Connaissez vous l'histoire du domaine auquel vous etes plongés? HIPPOCRATE le pere de la medecine.",
        details: "hippocrate le pere de la medecine.",
        astuce: "sachez belle et bien ; IMMOTEP , HIPPOCRATE, GALIEN",
        fichierPdf: "pdf/histoire de la medecineB1.pdf"
    },
    {
        titre: "histologie generale",
        promo: "B1",
        resume: "Connaissez vous comment votre corps est construit? decouvrez les differents tissus de l'organisme.",
        details: "histologie.",
        astuce: "sachez les differentes regions qu'on trouve chaque tissus dans le corps",
        fichierPdf: "pdf/histologie generaleB1.pdf"
    },
    {
        titre: "Premier secours",
        promo: "B1",
        resume: "Le coeur ne choisit pas l'endroit pour s'arreter, apprenez à le reanimer.",
        details: "Arret Cardio Respiratoire(ACR).",
        astuce: "plus on tard plus on perds la chance de sauver une vie",
        fichierPdf: "pdf/premier secoursB1.pdf"
    },
     {
        titre: "Sante publique",
        promo: "B1",
        resume: "La santé c'est la vie, OMS , ONE HAELTH.",
        details: "OMS; Organisation Mondiale de la Santé.",
        astuce: "comprendre le differentes oganisations internationale de la santé",
        fichierPdf: "pdf/sante publiqueB1.pdf"
    },
     {
        titre: "vaccinologie",
        promo: "B1",
        resume: "les vaccins, reponse immunitaire et mecanismes de vaccination.",
        details: "OMS; Organisation Mondiale de la Santé.",
        astuce: "OMS",
        fichierPdf: "pdf/vaccinologieB1.pdf"
    },
    {
        titre: "Splanchnologie tete et cou",
        promo: "B2",
        resume: "1. TÊTE OSSEUSE 2. SYSTÈME MANDUCATEUR 3. CAVITES ET FOSSES de la TÊTE 4. VASCULARISATION ET INNERVATION 5. VISCĖRES de la TÊTE et du COU 6. ORGANES DE SENS.",
        details: "connatre à chematiser les normas.",
        astuce: "Chema + legende",
        fichierPdf: "pdf/splanchnologie tete et couB2.pdf"
    },
     {
        titre: "Splanchnologie urogenitale",
        promo: "B2",
        resume: "La connaissance de l’anatomie humaine revêt une importance capitale pour les étudiants ; futurs docteurs en médecine au cours de la formation qui les amènera à l’exercice de leur futur métie' appareil urogenitale.",
        details: ".",
        astuce: "Chema + legende",
        fichierPdf: "pdf/splanchnologie urogenitaleB2.pdf"
    },
     {
        titre: "soins infirmiers guide",
        promo: "B2",
        resume: "Lavages et / ou désinfections des mains Après le retrait de gants, entre deux patients,deux activités. - Des fiches techniques doivent décrire la technique à utiliser dans chaque cas. .",
        details: ".",
        astuce: "",
        fichierPdf: "pdf/soins infirmiers guideB2.pdf"
    },
    {
        titre: "Vaccinologie",
        promo: "B2",
        resume: "Acquérir les capacités pour administrer de manière sécurisée les vaccins et la vitamine A au cours d’une séance de vaccination.",
        details: ".",
        astuce: "",
        fichierPdf: "pdf/vaccinologieB2.pdf"
    },
    {
        titre: "Neuroanatomie",
        promo: "B2",
        resume: "Du point de vue anatomo-fonctionnel, on peut subdiviser le système nerveux en plusieurs parties ; Le système nerveux somatique et Le système nerveux végétatif.",
        details: ".",
        astuce: "",
        fichierPdf: "pdf/neuroanatomieB2.pdf"
    },
    {
        titre: "genetique",
        promo: "B2",
        resume: "Tous ce qui est inscrit dans nos gènes n’est pas toujours une copie identique de l’ADN de nos parents. Mais tous ce qui est dans notre ADN germinale est susceptible d’êtrepassé à notre descendance.",
        details: ".",
        astuce: "",
        fichierPdf: "pdf/genetiqueB2.pdf"
    },
    {
        titre: "Entomologie",
        promo: "B2",
        resume: "L’entomologie médicale est une science zoologique qui a pour but l’étude des insectes qui révèlent une importance médicale (sens restrictive)",
        details: ".",
        astuce: "",
        fichierPdf: "pdf/entomologieB2.pdf"
    },
    {
        titre: "Embryologie",
        promo: "B2",
        resume: "Une mutation génique peut altérer ou inhiber la fonction d’une protéine; ce qui ne justifie pas nécessairement la survenue d’une malformation ou la mort.",
        details: "On peut expliquer cette évolution grâce à une redondance des facteurs dans la transduction d’un signal on peut également évoquer la compensation de la perte d’un gène par d’autres gènes, membres de sa famille.",
        astuce: "",
        fichierPdf: "pdf/embryologieB2.pdf"
    },
    {
        titre: "Cytogenetique",
        promo: "B2",
        resume: "LES BASES CHROMOSOMIQUES DES MALADIES HUMAINES",
        details: ".",
        astuce: "",
        fichierPdf: "pdf/cytogenetiqueB2.pdf"
    },
    {
        titre: "bio moleculaire",
        promo: "B2",
        resume: " La Biologie Moléculaire est apparue au 20ème Siècle, à la suite de l'élaboration des lois de la génétique, la découverte des chromosomes et l'identification de l'ADN comme support chimique de l’information génétique",
        details: ".",
        astuce: "",
        fichierPdf: "pdf/bio moleculaireB2.pdf"
    },
    {
        titre: "Anglais",
        promo: "B2",
        resume: "English for Medical Purposes",
        details: "English course.",
        astuce: "understand converssation",
        fichierPdf: "pdf/anglaisB2.pdf"
    },
    {
        titre: "Physiologie",
        promo: "B2",
        resume: "Fonctionnement du cœur, cycle cardiaque et pression artérielle.",
        details: "Étude de l'automatisme cardiaque, de l'électrocardiogramme (ECG) normal et de la régulation de la pression artérielle.",
        astuce: "Retenez la formule PA = Débit Cardiaque × Résistances Périphériques.",
        fichierPdf: "pdf/physiologie generaleB2.pdf"
    },
    {
        titre: "Histologie Spéciale",
        promo: "B2",
        resume: "Étude microscopique des tissus et organes.",
        details: "Observation des épithéliums de revêtement et glandulaires, des tissus conjonctifs, du tissu nerveux et des appareils.",
        astuce: "Apprenez à différencier l'épithélium respiratoire de l'épithélium digestif.",
        fichierPdf: "pdf/histologie specialeB2.pdf"
    },
    {
        titre: "Sémiologie Médicale",
        promo: "B3",
        resume: "Apprentissage de l'examen clinique et des symptômes.",
        details: "Méthodologie de l'anamnèse et des quatre temps de l'examen physique : inspection, palpation, percussion et auscultation.",
        astuce: "Structurez toujours votre observation clinique : identité, motif, histoire de la maladie et antécédents.",
        fichierPdf: "pdf/semiologie_g3.pdf"
    },
    {
        titre: "Pathologie Tropicale",
        promo: "D1",
        resume: "Paludisme, fièvre typhoïde et pathologies endémiques.",
        details: "Prise en charge diagnostique et thérapeutique des urgences infectieuses en milieu tropical : paludisme grave, salmonelloses, méningites et VIH.",
        astuce: "Connaissez les critères de gravité du paludisme selon l'OMS et les protocoles de première ligne.",
        fichierPdf: "pdf/pathologies tropicalesB2.pdf"
    }
];
// =========================================================
// 2. GESTION DES COURS RÉVISÉS + AFFICHAGE ET FILTRES
// =========================================================
const grilleCours = document.getElementById("grilleCours");
const rechercheCours = document.getElementById("rechercheCours");
const filtrePromotion = document.getElementById("filtrePromotion");
const filtreEtatRevision = document.getElementById("filtreEtatRevision");

let coursRevises = [];
try {
    coursRevises = JSON.parse(localStorage.getItem("medmola_revises")) || [];
} catch (err) {
    coursRevises = [];
}

function mettreAJourCompteurRevises() {
    const compteurRev = document.getElementById("compteurRevises");
    if (compteurRev) {
        compteurRev.textContent = coursRevises.length + " / " + listeCours.length;
    }
}

function afficherCours() {
    if (!grilleCours) return;
    const texteRecherche = rechercheCours ? rechercheCours.value.toLowerCase().trim() : "";
    const promoChoisie = filtrePromotion ? filtrePromotion.value : "Tous";
    const etatChoisi = filtreEtatRevision ? filtreEtatRevision.value : "Tous";

    grilleCours.innerHTML = "";
    mettreAJourCompteurRevises();

    const coursFiltres = listeCours.filter(function(cours) {
        const estRevise = coursRevises.includes(cours.titre);
        const correspondTexte = cours.titre.toLowerCase().includes(texteRecherche) || 
                                cours.resume.toLowerCase().includes(texteRecherche);
        const correspondPromo = (promoChoisie === "Tous") || (cours.promo === promoChoisie);
        const correspondEtat = (etatChoisi === "Tous") ||
                               (etatChoisi === "Revises" && estRevise) ||
                               (etatChoisi === "NonRevises" && !estRevise);

        return correspondTexte && correspondPromo && correspondEtat;
    });

    if (coursFiltres.length === 0) {
        grilleCours.innerHTML = "<p>Aucun cours trouvé pour ces critères.</p>";
        return;
    }

    coursFiltres.forEach(function(cours) {
        const estRevise = coursRevises.includes(cours.titre);
        const carte = document.createElement("div");
        carte.className = estRevise ? "carte-cours est-revise" : "carte-cours";

        const badgeEtatHtml = estRevise ? '<span class="badge-revise">✅ Révisé</span>' : '';

        carte.innerHTML = 
            '<span class="badge">' + cours.promo + '</span>' +
            badgeEtatHtml +
            '<h3>' + cours.titre + '</h3>' +
            '<p>' + cours.resume + '</p>' +
            '<small style="color: #0d9488; font-weight: bold;">Lire le syllabus PDF →</small>';

        carte.addEventListener("click", function() {
            ouvrirFicheCours(cours);
        });
        grilleCours.appendChild(carte);
    });
}

if (rechercheCours) rechercheCours.addEventListener("input", afficherCours);
if (filtrePromotion) filtrePromotion.addEventListener("change", afficherCours);
if (filtreEtatRevision) filtreEtatRevision.addEventListener("change", afficherCours);
// =========================================================
// 3. LECTURE INTELLIGENTE DU PDF (PC NATIF + MOBILE PDF.JS)
// =========================================================
const fenetreCours = document.getElementById("fenetreCours");
const btnFermerModale = document.getElementById("btnFermerModale");
const btnMarquerRevise = document.getElementById("btnMarquerRevise");

const visionneuseIframe = document.getElementById("visionneusePdf");
const barrePdfMobile = document.getElementById("barrePdfMobile");
const canvasPdf = document.getElementById("canvasPdfMobile");
const infoPagePdf = document.getElementById("infoPagePdf");
const btnPagePrec = document.getElementById("btnPagePrec");
const btnPageSuiv = document.getElementById("btnPageSuiv");

let coursOuvertActuel = null;
let documentPdfCharge = null;
let numeroPageActuelle = 1;

if (window.pdfjsLib) {
    pdfjsLib.GlobalWorkerOptions.workerSrc = "https://cloudflare.com";
}


function afficherPagePdf(numPage) {
    if (!documentPdfCharge || !canvasPdf) return;
    infoPagePdf.textContent = "Page " + numPage + " / " + documentPdfCharge.numPages;

    documentPdfCharge.getPage(numPage).then(function(page) {
        const viewport = page.getViewport({ scale: 1.4 });
        const contexte = canvasPdf.getContext("2d");
        canvasPdf.height = viewport.height;
        canvasPdf.width = viewport.width;
        page.render({ canvasContext: contexte, viewport: viewport });
    });
}

if (btnPagePrec) {
    btnPagePrec.addEventListener("click", function() {
        if (numeroPageActuelle <= 1) return;
        numeroPageActuelle--;
        afficherPagePdf(numeroPageActuelle);
    });
}

if (btnPageSuiv) {
    btnPageSuiv.addEventListener("click", function() {
        if (!documentPdfCharge || numeroPageActuelle >= documentPdfCharge.numPages) return;
        numeroPageActuelle++;
        afficherPagePdf(numeroPageActuelle);
    });
}

function actualiserBoutonRevision() {
    if (!btnMarquerRevise || !coursOuvertActuel) return;
    const estRevise = coursRevises.includes(coursOuvertActuel.titre);
    if (estRevise) {
        btnMarquerRevise.textContent = "↩️ Retirer des révisés";
        btnMarquerRevise.classList.add("deja-fait");
    } else {
        btnMarquerRevise.textContent = "✅ Marquer comme révisé";
        btnMarquerRevise.classList.remove("deja-fait");
    }
}

if (btnMarquerRevise) {
    btnMarquerRevise.addEventListener("click", function() {
        if (!coursOuvertActuel) return;
        const titre = coursOuvertActuel.titre;
        const index = coursRevises.indexOf(titre);
        if (index === -1) coursRevises.push(titre);
        else coursRevises.splice(index, 1);

        try { localStorage.setItem("medmola_revises", JSON.stringify(coursRevises)); } catch (err) {}
        actualiserBoutonRevision();
        afficherCours();
    });
}

function ouvrirFicheCours(cours) {
    coursOuvertActuel = cours;
    document.getElementById("modalePromo").textContent = cours.promo;
    document.getElementById("modaleTitre").textContent = cours.titre;
    document.getElementById("modaleDetails").textContent = cours.details;
    document.getElementById("modaleAstuce").textContent = cours.astuce;

    document.getElementById("lienOuvrirPdf").href = cours.fichierPdf;
    document.getElementById("lienTelechargerPdf").href = cours.fichierPdf;

    actualiserBoutonRevision();
    if (fenetreCours) fenetreCours.style.display = "flex";

    const estMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);

    if (estMobile && window.pdfjsLib && window.location.protocol.startsWith("http")) {
        // Mode Téléphone en ligne : affichage page par page via PDF.js
        if (visionneuseIframe) visionneuseIframe.style.display = "none";
        if (barrePdfMobile) barrePdfMobile.style.display = "flex";
        if (canvasPdf) canvasPdf.style.display = "block";

        documentPdfCharge = null;
        numeroPageActuelle = 1;
        infoPagePdf.textContent = "Chargement...";

        pdfjsLib.getDocument(cours.fichierPdf).promise.then(function(pdf) {
            documentPdfCharge = pdf;
            afficherPagePdf(1);
        }).catch(function() {
            // Si le fichier PDF est introuvable ou bloqué, basculer sur l'iframe
            if (barrePdfMobile) barrePdfMobile.style.display = "none";
            if (canvasPdf) canvasPdf.style.display = "none";
            if (visionneuseIframe) {
                visionneuseIframe.style.display = "block";
                visionneuseIframe.src = cours.fichierPdf;
            }
        });
    } else {
        // Mode Ordinateur : affichage natif instantané
        if (barrePdfMobile) barrePdfMobile.style.display = "none";
        if (canvasPdf) canvasPdf.style.display = "none";
        if (visionneuseIframe) {
            visionneuseIframe.style.display = "block";
            visionneuseIframe.src = cours.fichierPdf;
        }
    }
}

function fermerFicheCours() {
    if (fenetreCours) fenetreCours.style.display = "none";
    if (visionneuseIframe) visionneuseIframe.src = "";
    documentPdfCharge = null;
    coursOuvertActuel = null;
}

if (btnFermerModale) btnFermerModale.addEventListener("click", fermerFicheCours);
if (fenetreCours) {
    fenetreCours.addEventListener("click", function(e) {
        if (e.target === fenetreCours) fermerFicheCours();
    });
}
// =========================================================
// 5. QCM MÉDICAL COMPLET AVEC CHOIX DE LA MATIÈRE
// =========================================================
const banqueQuestions = [
    // ANATOMIE
    {
        matiere: "Anatomie",
        question: "Quel os appartient au membre supérieur ?",
        options: ["Fémur", "Humérus", "Tibia", "Fibula"],
        reponse: "Humérus",
        explication: "L'humérus forme le squelette du bras (membre supérieur)."
    },
    {
        matiere: "Anatomie",
        question: "Dans quelle gouttière de l'humérus chemine le nerf radial ?",
        options: ["Gouttière bicipitale", "Sillon du nerf radial (face postérieure)", "Épicondyle médial", "Col anatomique"],
        reponse: "Sillon du nerf radial (face postérieure)",
        explication: "Une fracture de la diaphyse humérale peut léser le nerf radial dans ce sillon."
    },
    {
        matiere: "Anatomie",
        question: "Combien de vertèbres composent le rachis cervical chez l'être humain ?",
        options: ["5", "7", "12", "4"],
        reponse: "7",
        explication: "Le rachis cervical compte 7 vertèbres (C1 à C7), de l'atlas à la proéminente."
    },
    // BIO ANIMALE
    {
        matiere: "Bio animale",
        question: "Quel organite cellulaire contient des enzymes hydrolytiques acides responsables de la digestion intracellulaire ?",
        options: ["Le peroxysome", "Le lysosome", "Le ribosome", "Le centrosome"],
        reponse: "Le lysosome",
        explication: "Les lysosomes renferment des hydrolases actives à pH acide (environ 4,8) pour dégrader les macromolécules et les organites usés."
    },
    {
        matiere: "Bio animale",
        question: "Au cours de quelle phase de la méiose a lieu le brassage intrachromosomique (crossing-over) ?",
        options: ["Prophase I", "Métaphase I", "Anaphase II", "Télophase I"],
        reponse: "Prophase I",
        explication: "Les échanges de segments entre chromatides homologues se produisent au stade pachytène de la prophase I."
    },
    {
        matiere: "Bio animale",
        question: "Quelle structure assure la continuité cytoplasmique directe entre deux cellules végétales adjacentes ?",
        options: ["Le desmosome", "La jonction serrée", "Le plasmodesme", "La jonction communicante (gap)"],
        reponse: "Le plasmodesme",
        explication: "Les plasmodesmes sont des canaux traversant la paroi cellulosique des cellules végétales."
    },
    {
        matiere: "Bio animale",
        question: "Quelle est la garniture chromosomique d'une cellule humaine atteinte de trisomie 21 ?",
        options: ["45, X", "47, XX, +21", "47, XXY", "46, XY, del(5p)"],
        reponse: "47, XX, +21",
        explication: "La trisomie 21 correspond à la présence de trois chromosomes 21, soit 47 chromosomes au total."
    },
    {
        matiere: "Bio animale",
        question: "Quel composant du cytosquelette forme le fuseau mitotique lors de la division cellulaire ?",
        options: ["Les microfilaments d'actine", "Les filaments intermédiaires", "Les microtubules", "La laminine"],
        reponse: "Les microtubules",
        explication: "Les microtubules, polymères de tubuline, s'organisent à partir des centrosomes pour former le fuseau de division."
    },
    {
        matiere: "Bio animale",
        question: "Dans quel compartiment cellulaire se déroule la synthèse des sous-unités ribosomiques ?",
        options: ["Le nucléole", "L'appareil de Golgi", "Le réticulum endoplasmique lisse", "La matrice mitochondriale"],
        reponse: "Le nucléole",
        explication: "Le nucléole est le site de transcription des ARNr et d'assemblage des sous-unités des ribosomes."
    },
    {
        matiere: "Bio animale",
        question: "Quel type de transport membranaire nécessite directement de l'ATP pour déplacer des ions contre leur gradient de concentration ?",
        options: ["La diffusion simple", "La diffusion facilitée", "Le transport actif primaire", "L'osmose"],
        reponse: "Le transport actif primaire",
        explication: "La pompe Na+/K+-ATPase est l'exemple type du transport actif primaire utilisant directement l'énergie de l'ATP."
    },
    {
        matiere: "Bio animale",
        question: "Quelle phase de l'interphase est consacrée à la réplication de l'ADN ?",
        options: ["Phase G1", "Phase S", "Phase G2", "Phase G0"],
        reponse: "Phase S",
        explication: "Durant la phase S (synthèse), la quantité d'ADN double passant de 2n à 4n chromatides."
    },
    {
        matiere: "Bio animale",
        question: "Quel phénomène décrit la mort cellulaire programmée physiologique sans réaction inflammatoire ?",
        options: ["La nécrose", "L'apoptose", "L'autophagie", "La pyroptose"],
        reponse: "L'apoptose",
        explication: "L'apoptose est un processus génétiquement contrôlé impliquant les caspases, sans lyse membranaire brutale."
    },
    {
        matiere: "Bio animale",
        question: "Quelle structure bactérienne confère une résistance extrême à la chaleur et à la dessiccation ?",
        options: ["Le plasmide", "La capsule", "L'endospore", "Le pilus"],
        reponse: "L'endospore",
        explication: "Certaines bactéries Gram+ (Bacillus, Clostridium) forment des endospores dormantes très résistantes."
    },
    {
        matiere: "Bio animale",
        question: "Quel est le rôle principal du réticulum endoplasmique lisse dans les hépatocytes ?",
        options: ["La synthèse des protéines sécrétées", "La détoxification des médicaments et la synthèse lipidique", "La glycolyse", "La traduction des ARNm"],
        reponse: "La détoxification des médicaments et la synthèse lipidique",
        explication: "Le REL abrite les enzymes du cytochrome P450 impliquées dans la détoxification hépatique."
    },
    {
        matiere: "Bio animale",
        question: "Quel tissu embryonnaire donne naissance au système nerveux central ?",
        options: ["L'endoderme", "Le mésoderme", "L'ectoderme (neuroectoderme)", "Le trophoblaste"],
        reponse: "L'ectoderme (neuroectoderme)",
        explication: "La plaque neurale dérive de l'ectoderme dorsal et forme le tube neural."
    },
    {
        matiere: "Bio animale",
        question: "Un individu de groupe sanguin AB possède à la surface de ses hématies :",
        options: ["Uniquement l'antigène A", "Uniquement l'antigène B", "Les antigènes A et B", "Aucun antigène A ni B"],
        reponse: "Les antigènes A et B",
        explication: "Les allèles A et B sont codominants ; les deux antigènes sont donc exprimés sur la membrane érythrocytaire."
    },
    {
        matiere: "Bio animale",
        question: "Quelle hormone hypophysaire déclenche l'ovulation au 14e jour d'un cycle menstruel régulier de 28 jours ?",
        options: ["La prolactine", "L'ocytocine", "Le pic de LH", "La progestérone"],
        reponse: "Le pic de LH",
        explication: "Une décharge brutale de LH (hormone lutéinisante) provoque la rupture du follicule mûr de De Graaf."
    },
    {
        matiere: "Bio animale",
        question: "Quel organite possède son propre ADN circulaire et des ribosomes de type 70S ?",
        options: ["L'appareil de Golgi", "La mitochondrie", "Le lysosome", "La vacuole"],
        reponse: "La mitochondrie",
        explication: "Selon la théorie endosymbiotique, la mitochondrie possède un génome circulaire propre d'origine maternelle."
    },
    {
        matiere: "Bio animale",
        question: " Un sujet féminin de 31 ans, mesurant 1m48, n'a pas conçu d'enfant depuis son mariage il y a 7 ans, intelligence normale avec cependant une poitrine peu développée. A quelle aberration chromosomique penseriez-vous ? ",
        options: [" Syndrome de JACOBS ", " Syndrome de Turner", " Syndrome 47 XXX  d", " Syndrome de Klinefelter "],
        reponse: " Syndrome de Turner",
        explication: "ce sont les signes de syndrome de Turner."
    },
    
    //CYTOLOGIE
     {
        matiere: "Cytologie",
        question: "1. Compléter la phrase ci dessous: Des dépôts des composés tels que…………………. ou…………………modifient les propriétés physico chimiques de la paroi , la rendant plus rigide oui mperméabl ?",
        options: ["la cellulose ou suberine", "La Subérine ou la lignine", "la lignine ou la cellulose", "la pyrine ou col anatomique"],
        reponse: "La Subérine ou la lignine",
        explication: "."
    },
    {
        matiere: "Cytologie",
        question: "Un des organites parmi les assertions ci dessous intervient dans l’élimination de certains xénobiotiques ainsi que dans diverses fonctions sécrétoires selon les types des cellules ?",
        options: ["Réticulum endoplasmique rugueux( RER) ", "vacuole", "AG", "REL"],
        reponse: "Réticulum endoplasmique rugueux( RER) ",
        explication: " IL intervient dans l’élimination de certains xénobiotiques ainsi que dans diverses fonctions sécrétoires selon les types des cellules "
    },
     {
        matiere: "Cytologie",
        question: "2. Un des organites ci dessous parmi les assertions estune extension cytoplasmique de la membrane cellulair ?",
        options: [" Appareil de golgi (AG) ", "Réticulum endoplasmique lisse(REL)", "mitochondrie", "Cholestérol"],
        reponse: "Cholestérol",
        explication: "le cholesterol estune extension cytoplasmique de la membrane cellulair."
    },

    // BIOCHIMIE
{
matiere: "Biochimie",
question: "Quelle enzyme régulatrice clé catalyse l'étape limitante de la glycolyse ?",
options: ["L'hexokinase", "La phosphofructokinase-1 (PFK-1)", "La pyruvate kinase", "L'aldolase"],
reponse: "La phosphofructokinase-1 (PFK-1)",
explication: "La PFK-1 transforme le fructose-6-phosphate en fructose-1,6-bisphosphate et constitue le principal point de contrôle de la glycolyse."
},
{
matiere: "Biochimie",
question: "Combien de molécules d'ATP sont directement produites par phosphorylation au niveau du substrat lors d'un tour du cycle de Krebs ?",
options: ["1 molécule (sous forme de GTP)", "2 molécules", "12 molécules", "32 molécules"],
reponse: "1 molécule (sous forme de GTP)",
explication: "La succinyl-CoA synthétase génère 1 GTP (équivalent à 1 ATP) par tour de cycle de Krebs."
},
{
matiere: "Biochimie",
question: "Quel coenzyme réduit est indispensable à la biosynthèse réductrice des acides gras ?",
options: ["NADH, H+", "FADH2", "NADPH, H+", "Coenzyme Q10"],
reponse: "NADPH, H+",
explication: "Le NADPH, produit principalement par la voie des pentoses phosphates, fournit le pouvoir réducteur pour la lipogenèse."
},
{
matiere: "Biochimie",
question: "Quelle liaison chimique relie deux acides aminés au sein d'une chaîne polypeptidique ?",
options: ["Une liaison osidique", "Une liaison peptidique", "Une liaison phosphodiester", "Une liaison ester"],
reponse: "Une liaison peptidique",
explication: "La liaison peptidique est une liaison amide plane formée entre le groupe carboxyle d'un acide aminé et le groupe amine du suivant."
},
{
matiere: "Biochimie",
question: "Dans l'équation de Michaelis-Menten, à quoi correspond la constante Km lorsque la vitesse initiale vaut Vmax / 2 ?",
options: ["À la vitesse maximale de la réaction", "À la concentration en substrat donnant la moitié de la vitesse maximale", "À la concentration totale en enzyme", "À l'énergie d'activation"],
reponse: "À la concentration en substrat donnant la moitié de la vitesse maximale",
explication: "Km reflète l'affinité de l'enzyme pour son substrat : plus Km est faible, plus l'affinité est élevée."
},
{
matiere: "Biochimie",
question: "Quel glucide de réserve est stocké principalement dans le foie et les muscles squelettiques chez l'homme ?",
options: ["L'amidon", "La cellulose", "Le glycogène", "L'inuline"],
reponse: "Le glycogène",
explication: "Le glycogène est un polymère ramifié de glucose lié par des liaisons alpha(1-4) et alpha(1-6)."
},
{
matiere: "Biochimie",
question: "Quelle lipoprotéine plasmatique assure le transport inverse du cholestérol des tissus périphériques vers le foie ?",
options: ["Les chylomicrons", "Les VLDL", "Les LDL", "Les HDL"],
reponse: "Les HDL",
explication: "Les HDL captent l'excès de cholestérol tissulaire et le ramènent au foie pour son élimination biliaire."
},
{
matiere: "Biochimie",
question: "Où se déroule la bêta-oxydation des acides gras à chaîne longue dans les cellules eucaryotes ?",
options: ["Dans le cytosol", "Dans la matrice mitochondriale", "Dans le réticulum endoplasmique", "Dans le noyau"],
reponse: "Dans la matrice mitochondriale",
explication: "Les acides gras activés entrent dans la mitochondrie via la navette carnitine pour y subir la bêta-oxydation (hélice de Lynen)."
},
{
matiere: "Biochimie",
question: "Quel acide aminé contient un groupement thiol (-SH) permettant la formation de ponts disulfure ?",
options: ["La méthionine", "La cystéine", "La sérine", "La tyrosine"],
reponse: "La cystéine",
explication: "L'oxydation de deux résidus de cystéine forme une cystine reliée par un pont disulfure covalent."
},
{
matiere: "Biochimie",
question: "Quelle vitamine hydrosoluble est le précurseur des coenzymes NAD+ et NADP+ ?",
options: ["La vitamine B1 (thiamine)", "La vitamine B2 (riboflavine)", "La vitamine B3 ou PP (niacine)", "La vitamine B6 (pyridoxine)"],
reponse: "La vitamine B3 ou PP (niacine)",
explication: "L'acide nicotinique (vitamine B3) entre dans la structure du nicotinamide adénine dinucléotide (NAD+)."
},
{
matiere: "Biochimie",
question: "Quel est l'accepteur final des électrons de la chaîne respiratoire mitochondriale ?",
options: ["Le pyruvate", "Le dioxygène (O2)", "Le cytochrome c", "Le NAD+"],
reponse: "Le dioxygène (O2)",
explication: "Au niveau du complexe IV (cytochrome c oxydase), le dioxygène est réduit en eau (H2O)."
},
{
matiere: "Biochimie",
question: "Quel cycle métabolique hépatique permet d'éliminer l'ammoniac toxique issu du catabolisme des acides aminés ?",
options: ["Le cycle de Cori", "Le cycle de l'urée (ornithine)", "Le cycle de Krebs", "Le cycle des pentoses"],
reponse: "Le cycle de l'urée (ornithine)",
explication: "L'uréogenèse transforme l'ammonium (NH4+) en urée hydrosoluble excrétée par les reins."
},
{
matiere: "Biochimie",
question: "Quelle hormone pancréatique stimule la glycogénolyse et la néoglucogenèse hépatiques en période de jeûne ?",
options: ["L'insuline", "Le glucagon", "La somatostatine", "La leptine"],
reponse: "Le glucagon",
explication: "Sécrété par les cellules alpha des îlots de Langerhans, le glucagon est une hormone hyperglycémiante."
},
{
matiere: "Biochimie",
question: "Parmi ces acides gras, lequel est un acide gras essentiel polyinsaturé de la série oméga-6 ?",
options: ["L'acide palmitique", "L'acide stéarique", "L'acide oléique", "L'acide linoléique"],
reponse: "L'acide linoléique",
explication: "L'acide linoléique (C18:2 ω-6) ne peut pas être synthétisé par l'organisme humain et doit être apporté par l'alimentation."
},
{
matiere: "Biochimie",
question: "Quel type d'inhibition enzymatique augmente le Km apparent sans modifier la Vmax ?",
options: ["L'inhibition compétitive", "L'inhibition non compétitive", "L'inhibition incompétitive", "L'inhibition irréversible"],
reponse: "L'inhibition compétitive",
explication: "L'inhibiteur compétitif se fixe sur le site actif à la place du substrat ; un excès de substrat permet de retrouver la Vmax."
},
 {
        matiere: "Biochimie",
        question: "Quelle vitamine est indispensable à la synthèse hépatique des facteurs de coagulation ?",
        options: ["Vitamine C", "Vitamine K", "Vitamine B1", "Vitamine D"],
        reponse: "Vitamine K",
        explication: "La vitamine K active les facteurs II, VII, IX et X dans le foie."
    },
    {
        matiere: "Biochimie",
        question: "Quel type de liaison unit deux acides aminés dans une protéine ?",
        options: ["Liaison osidique", "Liaison peptidique", "Liaison ester", "Liaison hydrogène"],
        reponse: "Liaison peptidique",
        explication: "La liaison peptidique relie le groupe carboxyle (-COOH) d'un acide aminé à l'amine (-NH2) du suivant."
    },
    {
        matiere: "Biochimie",
        question: "Quel sucre est un disaccharide composé de glucose et de galactose ?",
        options: ["Saccharose", "Maltose", "Lactose", "Fructose"],
        reponse: "Lactose",
        explication: "Le lactose (sucre du lait) est hydrolysé par la lactase en glucose + galactose."
    },

    // PHYSIOLOGIE
    {
        matiere: "Physiologie",
        question: "Quelle onde de l'ECG correspond à la dépolarisation des oreillettes ?",
        options: ["Onde P", "Complexe QRS", "Onde T", "Segment ST"],
        reponse: "Onde P",
        explication: "L'onde P traduit la dépolarisation auriculaire précédant la systole auriculaire."
    },
    {
        matiere: "Physiologie",
        question: "Où se situe le pacemaker physiologique normal du cœur ?",
        options: ["Nœud auriculo-ventriculaire", "Nœud sinusal (de Keith et Flack)", "Faisceau de His", "Réseau de Purkinje"],
        reponse: "Nœud sinusal (de Keith et Flack)",
        explication: "Le nœud sinusal, situé dans l'oreillette droite, impose le rythme sinusal normal (60–100 bpm)."
    },
    {
        matiere: "Physiologie",
        question: "Quelle hormone hypophysaire stimule la réabsorption d'eau au niveau du tube collecteur rénal ?",
        options: ["Aldostérone", "ADH (Vasopressine)", "Insuline", "Parathormone"],
        reponse: "ADH (Vasopressine)",
        explication: "L'ADH augmente la perméabilité à l'eau du tube collecteur via les aquaporines."
    },

    // PATHOLOGIE TROPICALE & SÉMIOLOGIE
    {
        matiere: "Pathologie Tropicale",
        question: "Quel agent pathogène cause la forme la plus grave du paludisme en RDC ?",
        options: ["Plasmodium vivax", "Plasmodium falciparum", "Plasmodium ovale", "Salmonella typhi"],
        reponse: "Plasmodium falciparum",
        explication: "Plasmodium falciparum est responsable du neuropaludisme et des formes graves en Afrique centrale."
    },
    {
        matiere: "Pathologie Tropicale",
        question: "Quel est le traitement de première intention recommandé par l'OMS pour le paludisme grave ?",
        options: ["Quinine orale", "Artésunate injectable (IV)", "Amoxicilline", "Métronidazole"],
        reponse: "Artésunate injectable (IV)",
        explication: "L'artésunate parentéral réduit significativement la mortalité par rapport à la quinine."
    },
    {
        matiere: "Pathologie Tropicale",
        question: "Quel signe clinique évoque une irritation méningée à l'examen physique ?",
        options: ["Signe de Murphy", "Raideur de nuque et signe de Kernig", "Signe de Babinski", "Signe de Homans"],
        reponse: "Raideur de nuque et signe de Kernig",
        explication: "La triade méningée associe céphalées, vomissements en jet et raideur de nuque (Kernig/Brudzinski)."
    },
    // HISTOLOGIE
{
matiere: "Histologie",
question: "Quel type d'épithélium revêt l'épiderme de la peau ?",
options: ["Épithélium pavimenteux stratifié kératinisé", "Épithélium pavimenteux stratifié non kératinisé", "Épithélium cylindrique simple", "Épithélium cubique simple"],
reponse: "Épithélium pavimenteux stratifié kératinisé",
explication: "L'épiderme est protégé en surface par une couche cornée de kératine résistante à l'abrasion et à la déshydratation."
},
{
matiere: "Histologie",
question: "Quel type d'épithélium caractérise les voies urinaires excrétrices (uretère, vessie) ?",
options: ["Épithélium pseudostratifié cilié", "Épithélium transitionnel (urothélium)", "Épithélium pavimenteux simple", "Épithélium prismatique à plateau strié"],
reponse: "Épithélium transitionnel (urothélium)",
explication: "L'urothélium est un épithélium polymorphe capable de s'étirer lors du remplissage vésical."
},
{
matiere: "Histologie",
question: "Quelle structure sépare toujours un tissu épithélial du tissu conjonctif sous-jacent ?",
options: ["La lame basale (membrane basale)", "Le périchondre", "Le périoste", "L'endomysium"],
reponse: "La lame basale (membrane basale)",
explication: "Les épithéliums reposent sur une membrane basale riche en collagène de type IV et en laminine."
},
{
matiere: "Histologie",
question: "Quelle glande exocrine libère son produit de sécrétion par désintégration complète de la cellule (sécrétion holocrine) ?",
options: ["La glande sudoripare eccrine", "La glande sébacée", "La glande parotide", "Le pancréas exocrine"],
reponse: "La glande sébacée",
explication: "Dans les glandes sébacées, les sébocytes se chargent de lipides puis éclatent pour former le sébum."
},
{
matiere: "Histologie",
question: "Quelle cellule du tissu osseux est responsable de la résorption de la matrice osseuse ?",
options: ["L'ostéoblaste", "L'ostéocyte", "L'ostéoclaste", "Le chondroblaste"],
reponse: "L'ostéoclaste",
explication: "L'ostéoclaste est une cellule géante multinucléée d'origine hématopoïétique qui résorbe l'os dans les lacunes de Howship."
},
{
matiere: "Histologie",
question: "Quel type de cartilage est dépourvu de périchondre et se trouve au niveau des surfaces articulaires ?",
options: ["Le cartilage élastique", "Le cartilage hyalin articulaire", "Le fibrocartilage", "Le cartilage de conjugaison"],
reponse: "Le cartilage hyalin articulaire",
explication: "Le cartilage articulaire est un cartilage hyalin sans périchondre, nourri par le liquide synovial."
},
{
matiere: "Histologie",
question: "Quelle caractéristique distingue les fibres musculaires cardiaques (cardiomyocytes) des fibres musculaires squelettiques ?",
options: ["L'absence de stries transversales", "La présence de stries scalariformes (disques intercalaires) et d'un noyau central", "La présence de multiples noyaux périphériques", "La contraction uniquement volontaire"],
reponse: "La présence de stries scalariformes (disques intercalaires) et d'un noyau central",
explication: "Les cardiomyocytes sont striés, ramifiés, munis d'un ou deux noyaux centraux et reliés par des disques intercalaires."
},
{
matiere: "Histologie",
question: "Quelle cellule gliale synthétise la gaine de myéline dans le système nerveux central ?",
options: ["La cellule de Schwann", "L'oligodendrocyte", "L'astrocyte", "La cellule microgliale"],
reponse: "L'oligodendrocyte",
explication: "Un seul oligodendrocyte myélinise plusieurs axones dans le SNC, alors que la cellule de Schwann le fait dans le SNP."
},
{
matiere: "Histologie",
question: "Quel leucocyte sanguin possède un noyau bilobé et des granulations cytoplasmiques acidophiles (rouges à l'éosine) ?",
options: ["Le granulocyte neutrophile", "Le granulocyte éosinophile", "Le granulocyte basophile", "Le monocyte"],
reponse: "Le granulocyte éosinophile",
explication: "Les éosinophiles interviennent notamment dans les réactions allergiques et la défense antiparasitaire."
},
{
matiere: "Histologie",
question: "Quelle protéine fibreuse est majoritaire dans les tendons et les ligaments ?",
options: ["Le collagène de type I", "Le collagène de type II", "L'élastine", "La réticuline (collagène III)"],
reponse: "Le collagène de type I",
explication: "Les tendons sont des tissus conjonctifs denses réguliers constitués de faisceaux parallèles de collagène de type I."
},
{
matiere: "Histologie",
question: "Quelle cellule du tissu conjonctif libère de l'histamine et de l'héparine lors des réactions d'hypersensibilité immédiate ?",
options: ["Le plasmocyte", "Le mastocyte", "Le fibroblaste", "L'adipocyte brun"],
reponse: "Le mastocyte",
explication: "Les mastocytes possèdent des récepteurs aux IgE et dégranulent en libérant de l'histamine."
},
{
matiere: "Histologie",
question: "Comment nomme-t-on l'unité fonctionnelle élémentaire de l'os compact adulte ?",
options: ["Le sarcomère", "L'ostéon (système de Havers)", "Le lobule", "Le néphron"],
reponse: "L'ostéon (système de Havers)",
explication: "L'ostéon est formé de lamelles osseuses concentriques autour d'un canal de Havers contenant des vaisseaux et des nerfs."
},
{
matiere: "Histologie",
question: "Quel type de jonction intercellulaire assure l'étanchéité absolue au pôle apical des cellules épithéliales intestinales ?",
options: ["La zonula occludens (jonction serrée)", "La macula adherens (desmosome)", "La jonction gap", "L'hémidesmosome"],
reponse: "La zonula occludens (jonction serrée)",
explication: "Les jonctions serrées scellent l'espace intercellulaire et empêchent le passage paracellulaire libre des molécules."
},
{
matiere: "Histologie",
question: "Quelle cellule lymphoïde différenciée produit et sécrète les immunoglobulines (anticorps) ?",
options: ["Le lymphocyte T cytotoxique", "Le plasmocyte", "La cellule NK", "Le macrophage"],
reponse: "Le plasmocyte",
explication: "Le plasmocyte dérive du lymphocyte B activé et possède un réticulum endoplasmique rugueux très développé."
},
{
matiere: "Histologie",
question: "Quelle structure spécialisée de la membrane apicale augmente considérablement la surface d'absorption des entérocytes ?",
options: ["Les cils vibratiles", "Les microvillosités (plateau strié)", "Les stéréocils", "Les flagelles"],
reponse: "Les microvillosités (plateau strié)",
explication: "Les microvillosités sont des expansions membranaires immobiles soutenues par des filaments d'actine."
},
// SPLANCHNOLOGIE DIGESTIVE
{
matiere: "Splanchnologie digestive",
question: "Quelles sont les trois branches terminales du tronc cœliaque ?",
options: ["Artères gastrique gauche, splénique et hépatique commune", "Artères mésentérique supérieure, splénique et rénale", "Artères gastrique droite, gastroduodénale et cystique", "Artères colique droite, iléocolique et jéjunale"],
reponse: "Artères gastrique gauche, splénique et hépatique commune",
explication: "Le tronc cœliaque naît de la face antérieure de l'aorte abdominale en T12 et donne ces trois artères."
},
{
matiere: "Splanchnologie digestive",
question: "Quelle structure anatomique délimite l'orifice supérieur de l'estomac ?",
options: ["Le pylore", "Le cardia", "Le fundus", "L'incisure angulaire"],
reponse: "Le cardia",
explication: "Le cardia est la jonction œsogastrique située à gauche de la ligne médiane en regard de T11."
},
{
matiere: "Splanchnologie digestive",
question: "Combien de segments fonctionnels comporte le foie selon la classification de Couinaud ?",
options: ["4 segments", "6 segments", "8 segments", "10 segments"],
reponse: "8 segments",
explication: "La segmentation portale de Couinaud divise le foie en 8 segments numérotés de I à VIII."
},
{
matiere: "Splanchnologie digestive",
question: "Par la réunion de quelles veines se forme le tronc de la veine porte hépatique ?",
options: ["Veine splénique et veine mésentérique supérieure", "Veine cave inférieure et veine rénale gauche", "Veines hépatiques droite et gauche", "Veine gastrique gauche et veine azygos"],
reponse: "Veine splénique et veine mésentérique supérieure",
explication: "La veine porte naît en arrière du col du pancréas de l'union du tronc splénomésaraïque et de la veine mésentérique supérieure."
},
{
matiere: "Splanchnologie digestive",
question: "Quel ligament péritonéal relie la face antérieure du foie à la paroi abdominale antérieure et au diaphragme ?",
options: ["Le ligament falciforme (suspenseur)", "Le ligament splénorénal", "Le ligament gastrocolique", "Le ligament phrénicocolique"],
reponse: "Le ligament falciforme (suspenseur)",
explication: "Le ligament falciforme contient dans son bord inférieur libre le ligament rond du foie (vestige de la veine ombilicale)."
},
{
matiere: "Splanchnologie digestive",
question: "Quelle formation anatomique distingue macroscopiquement le côlon de l'intestin grêle ?",
options: ["La présence de valvules conniventes", "La présence de bandelettes longitudinales (taeniae coli) et d'appendices épiploïques", "L'absence de méso", "Une paroi dépourvue de musculeuse"],
reponse: "La présence de bandelettes longitudinales (taeniae coli) et d'appendices épiploïques",
explication: "Le côlon présente trois bandelettes musculaires longitudinales, des haustrations et des appendices épiploïques graisseux."
},
{
matiere: "Splanchnologie digestive",
question: "À quel niveau vertébral l'œsophage traverse-t-il le diaphragme par le hiatus œsophagien ?",
options: ["T8", "T10", "T12", "L2"],
reponse: "T10",
explication: "L'œsophage et les nerfs vagues traversent le pilier droit du diaphragme en regard de la 10e vertèbre thoracique (T10)."
},
{
matiere: "Splanchnologie digestive",
question: "Où se projette classiquement le point de McBurney utilisé dans le diagnostic de l'appendicite aiguë ?",
options: ["Au milieu de la ligne reliant l'ombilic à l'épine iliaque antéro-supérieure droite", "À l'union du tiers externe et des deux tiers internes de la ligne spino-ombilicale droite", "Sous le rebord costal droit", "Dans la fosse iliaque gauche"],
reponse: "À l'union du tiers externe et des deux tiers internes de la ligne spino-ombilicale droite",
explication: "Le point de McBurney correspond à la projection pariétale habituelle de la base de l'appendice vermiforme."
},
{
matiere: "Splanchnologie digestive",
question: "Quelle partie du pancréas est intimement encastrée dans le cadre duodénal ?",
options: ["La tête du pancréas", "Le col du pancréas", "Le corps du pancréas", "La queue du pancréas"],
reponse: "La tête du pancréas",
explication: "La tête du pancréas est enchâssée dans les quatre portions du duodénum, tandis que sa queue rejoint le hile de la rate."
},
{
matiere: "Splanchnologie digestive",
question: "Quelle artère vascularise le côlon gauche et le haut rectum ?",
options: ["L'artère mésentérique supérieure", "L'artère mésentérique inférieure", "L'artère hépatique propre", "L'artère iliaque externe"],
reponse: "L'artère mésentérique inférieure",
explication: "Née en L3, l'artère mésentérique inférieure donne l'artère colique gauche, les artères sigmoïdiennes et l'artère rectale supérieure."
},
{
matiere: "Splanchnologie digestive",
question: "Quel élément constitue la limite antérieure du foramen épiploïque (hiatus de Winslow) ?",
options: ["La veine cave inférieure", "Le pédicule hépatique dans le bord libre du petit omentum", "Le lobe caudé du foie", "Le premier duodénum"],
reponse: "Le pédicule hépatique dans le bord libre du petit omentum",
explication: "Le foramen de Winslow fait communiquer la grande cavité péritonéale avec la bourse omentale en arrière du pédicule hépatique."
},
{
matiere: "Splanchnologie digestive",
question: "De quelle réunion naît le conduit cholédoque ?",
options: ["Du conduit hépatique commun et du conduit cystique", "Des conduits hépatiques droit et gauche", "Du conduit pancréatique principal et accessoire", "De la vésicule biliaire et du duodénum"],
reponse: "Du conduit hépatique commun et du conduit cystique",
explication: "Le canal cystique (venant de la vésicule biliaire) rejoint le canal hépatique commun pour former le cholédoque."
},
{
matiere: "Splanchnologie digestive",
question: "Quelle portion du tube digestif fait directement suite au duodénum au niveau de l'angle duodénojéjunal (de Treitz) ?",
options: ["L'iléon", "Le jéjunum", "Le cæcum", "Le côlon transverse"],
reponse: "Le jéjunum",
explication: "L'angle de Treitz, fixé par le muscle suspenseur du duodénum en L2, marque le début du jéjunum intrapéritonéal."
},
{
matiere: "Splanchnologie digestive",
question: "Dans quel hypochondre se situe normalement la rate ?",
options: ["L'hypochondre droit", "L'hypochondre gauche", "L'épigastre", "La région ombilicale"],
reponse: "L'hypochondre gauche",
explication: "La rate est un organe lymphoïde thoraco-abdominal logé dans la loge splénique sous la coupole diaphragmatique gauche."
},
{
matiere: "Splanchnologie digestive",
question: "Quelle structure sépare le canal anal en une zone supérieure glandulaire et une zone inférieure épidermoïde ?",
options: ["La ligne pectinée (dentelée)", "La ligne blanche", "Le sphincter externe", "La valvule iléocæcale"],
reponse: "La ligne pectinée (dentelée)",
explication: "La ligne pectinée marque la jonction embryologique entre l'endoderme (rectum) et l'ectoderme (canal anal inférieur)."
},
// SPLANCHNOLOGIE MAXILLO-FACIALE
    {
        matiere: "Splanchnologie maxillo-faciale",
        question: "Où s'abouche le canal submandibulaire (de Wharton) dans la cavité buccale ?",
        options: ["En regard de la deuxième molaire supérieure", "Au niveau de la caroncule sublinguale, de part et d'autre du frein de la langue", "Sur le dos de la langue", "Dans le nasopharynx"],
        reponse: "Au niveau de la caroncule sublinguale, de part et d'autre du frein de la langue",
        explication: "Le canal de Wharton draine la glande submandibulaire et s'ouvre au plancher buccal près du frein lingual."
    },
    {
        matiere: "Splanchnologie maxillo-faciale",
        question: "Quel nerf traverse la glande parotide sans l'innerver sur le plan sécrétoire ?",
        options: ["Le nerf facial (VII)", "Le nerf hypoglosse (XII)", "Le nerf accessoire (XI)", "Le nerf optique (II)"],
        reponse: "Le nerf facial (VII)",
        explication: "Le nerf facial (VII) traverse la loge parotidienne et s'y divise en ses branches terminales motrices pour les muscles peauciers de la face."
    },
    {
        matiere: "Splanchnologie maxillo-faciale",
        question: "Combien de dents comporte la denture déciduale (dents de lait) complète chez l'enfant ?",
        options: ["16 dents", "20 dents", "28 dents", "32 dents"],
        reponse: "20 dents",
        explication: "La denture temporaire comprend 20 dents (8 incisives, 4 canines et 8 molaires) sans prémolaires."
    },
    {
        matiere: "Splanchnologie maxillo-faciale",
        question: "Quel nerf assure l'innervation motrice de la quasi-totalité des muscles de la langue ?",
        options: ["Le nerf lingual (V3)", "Le nerf hypoglosse (XII)", "Le nerf glossopharyngien (IX)", "Le nerf facial (VII)"],
        reponse: "Le nerf hypoglosse (XII)",
        explication: "Le nerf hypoglosse (XII) innerve tous les muscles intrinsèques et extrinsèques de la langue, à l'exception du palatoglosse (innervé par le X)."
    },
    {
        matiere: "Splanchnologie maxillo-faciale",
        question: "Quelle structure anatomique divise la langue en une partie antérieure (corps) et une partie postérieure (racine) ?",
        options: ["Le frein lingual", "Le sillon terminal (V lingual)", "La luette", "Le raphé médian"],
        reponse: "Le sillon terminal (V lingual)",
        explication: "Le V lingual est bordé en avant par les papilles caliciformes (vallées) et présente à son sommet le foramen cæcum."
    },
    {
        matiere: "Splanchnologie maxillo-faciale",
        question: "Quel os impair et médian forme la partie postérieure et inférieure de la cloison nasale ?",
        options: ["L'os lacrymal", "Le vomer", "L'os zygomatique", "Le cornet nasal inférieur"],
        reponse: "Le vomer",
        explication: "Le septum nasal est formé par la lame perpendiculaire de l'ethmoïde en haut, le vomer en bas et en arrière, et le cartilage septal en avant."
    },
    {
        matiere: "Splanchnologie maxillo-faciale",
        question: "Dans quel méat nasal s'ouvre le conduit lacrymonasal ?",
        options: ["Le méat nasal supérieur", "Le méat nasal moyen", "Le méat nasal inférieur", "Le récessus sphéno-ethmoïdal"],
        reponse: "Le méat nasal inférieur",
        explication: "Le conduit lacrymonasal draine les larmes depuis le sac lacrymal jusque sous le cornet nasal inférieur."
    },
    {
        matiere: "Splanchnologie maxillo-faciale",
        question: "Quel muscle masticateur permet la propulsion et l'ouverture (abaissement) de la mandibule ?",
        options: ["Le muscle masséter", "Le muscle temporal", "Le muscle ptérygoïdien latéral", "Le muscle ptérygoïdien médial"],
        reponse: "Le muscle ptérygoïdien latéral",
        explication: "Contrairement aux autres masticateurs qui sont élévateurs, le ptérygoïdien latéral tire le condyle mandibulaire en avant."
    },
    {
        matiere: "Splanchnologie maxillo-faciale",
        question: "Quelle est l'artère principale qui irrigue les structures profondes de la face et les dents ?",
        options: ["L'artère faciale", "L'artère maxillaire", "L'artère temporale superficielle", "L'artère linguale"],
        reponse: "L'artère maxillaire",
        explication: "Branche terminale de la carotide externe, l'artère maxillaire donne notamment les artères alvéolaires et méningée moyenne."
    },
    {
        matiere: "Splanchnologie maxillo-faciale",
        question: "Quelle tonsille (amygdale) est logée dans la fosse tonsillaire entre les arcs palatoglosse et palatopharyngien ?",
        options: ["La tonsille pharyngienne", "La tonsille palatine", "La tonsille linguale", "La tonsille tubaire"],
        reponse: "La tonsille palatine",
        explication: "Les tonsilles palatines appartiennent à l'anneau lymphatique de Waldeyer dans l'oropharynx."
    },
    {
        matiere: "Splanchnologie maxillo-faciale",
        question: "Quel nerf véhicule la sensibilité gustative des deux tiers antérieurs de la langue ?",
        options: ["La corde du tympan (branche du VII)", "Le nerf glossopharyngien (IX)", "Le nerf hypoglosse (XII)", "Le nerf vague (X)"],
        reponse: "La corde du tympan (branche du VII)",
        explication: "Les fibres gustatives empruntent le nerf lingual puis la corde du tympan (nerf intermédiaire VII bis)."
    },
    {
        matiere: "Splanchnologie maxillo-faciale",
        question: "Quelle structure fibreuse interposée divise l'articulation temporo-mandibulaire (ATM) en deux compartiments synoviaux ?",
        options: ["Le disque articulaire (ménisque)", "Le ligament stylomandibulaire", "Le cartilage thyroïde", "La membrane thyrohyoïdienne"],
        reponse: "Le disque articulaire (ménisque)",
        explication: "Le disque fibrocartilagineux biconcave assure la congruence entre le condyle mandibulaire et la fosse mandibulaire du temporal."
    },
    {
        matiere: "Splanchnologie maxillo-faciale",
        question: "Où s'ouvre la trompe auditive (d'Eustache) au niveau du pharynx ?",
        options: ["Sur la paroi latérale du nasopharynx (rhinopharynx)", "Dans l'oropharynx", "Dans le laryngopharynx", "Dans le vestibule buccal"],
        reponse: "Sur la paroi latérale du nasopharynx (rhinopharynx)",
        explication: "La trompe auditive relie la caisse du tympan au nasopharynx afin d'équilibrer les pressions."
    },
    {
        matiere: "Splanchnologie maxillo-faciale",
        question: "Quel cartilage impair du larynx forme la saillie laryngée antérieure (« pomme d'Adam ») ?",
        options: ["Le cartilage cricoïde", "Le cartilage thyroïde", "Le cartilage aryténoïde", "Le cartilage corniculé"],
        reponse: "Le cartilage thyroïde",
        explication: "Le cartilage thyroïde est formé de deux lames quadrilatères unies en avant selon un angle dièdre."
    },
    {
        matiere: "Splanchnologie maxillo-faciale",
        question: "Quelle glande salivaire principale est située sous la muqueuse du plancher buccal et possède plusieurs petits canaux excréteurs ?",
        options: ["La glande parotide", "La glande submandibulaire", "La glande sublinguale", "La glande lacrymale"],
        reponse: "La glande sublinguale",
        explication: "La glande sublinguale est la plus petite des trois glandes salivaires principales ; elle est essentiellement muqueuse."
    },
     // HISTOLOGIE SPÉCIALE
    {
        matiere: "Histologie spéciale",
        question: "Quelle structure de l'intestin grêle est composée de glandes muqueuses situées dans la sous-muqueuse du duodénum ?",
        options: ["Les glandes de Brunner", "Les plaques de Peyer", "Les cryptes de Lieberkühn", "Les cellules de Paneth"],
        reponse: "Les glandes de Brunner",
        explication: "Les glandes de Brunner sécrètent un mucus alcalin riche en bicarbonates pour neutraliser le chyme acide venant de l'estomac."
    },
    {
        matiere: "Histologie spéciale",
        question: "Quelle cellule du foie réside dans l'espace de Disse et stocke la vitamine A sous forme de gouttelettes lipidiques ?",
        options: ["La cellule de Kupffer", "La cellule étoilée (cellule de Ito)", "L'hépatocyte", "Le cholangiocyte"],
        reponse: "La cellule étoilée (cellule de Ito)",
        explication: "Les cellules de Ito stockent les rétinoïdes (vitamine A) et produisent du collagène en cas de fibrose hépatique."
    },
    {
        matiere: "Histologie spéciale",
        question: "Quelle cellule alvéolaire pulmonaire synthétise le surfactant pour abaisser la tension superficielle ?",
        options: ["Le pneumocyte de type I", "Le pneumocyte de type II", "Le macrophage alvéolaire", "La cellule caliciforme"],
        reponse: "Le pneumocyte de type II",
        explication: "Les pneumocytes de type II sont des cellules cuboïdes contenant des corps lamellaires riches en phospholipides du surfactant."
    },
    {
        matiere: "Histologie spéciale",
        question: "Dans le cortex surrénalien, quelle zone produit principalement l'aldostérone ?",
        options: ["La zone glomérulée", "La zone fasciculée", "La zone réticulée", "La médullosurrénale"],
        reponse: "La zone glomérulée",
        explication: "La zone glomérulée (la plus externe) sécrète les minéralocorticoïdes, la fasciculée les glucocorticoïdes et la réticulée les androgènes."
    },
    {
        matiere: "Histologie spéciale",
        question: "Quelle structure histologique est caractéristique de la médullaire du thymus ?",
        options: ["Les corpuscules de Hassall", "Les corpuscules de Malpighi", "Les îlots de Langerhans", "Les corps de Nissl"],
        reponse: "Les corpuscules de Hassall",
        explication: "Les corpuscules thymiques de Hassall sont des amas concentriques de cellules épithélio-réticulaires kératinisées."
    },
    {
matiere: "Histologie spéciale",
question: "Quelle cellule de la thyroïde sécrète la calcitonine ?",
options: ["La cellule folliculaire (thyréocyte)", "La cellule parafolliculaire (cellule C)", "La cellule oxyphile", "La cellule principale"],
reponse: "La cellule parafolliculaire (cellule C)",
explication: "Les cellules C dérivent des crêtes neurales et sécrètent la calcitonine hypocalcémiante."
},
{
matiere: "Histologie spéciale",
question: "Quel type de capillaires sanguins trouve-t-on dans les sinusoïdes hépatiques et la rate ?",
options: ["Capillaires continus", "Capillaires fenêtrés à diaphragme", "Capillaires discontinus (sinusoïdes)", "Capillaires lymphatiques"],
reponse: "Capillaires discontinus (sinusoïdes)",
explication: "Les sinusoïdes ont un endothélium fenêtré sans diaphragme et une lame basale absente ou discontinue permettant le passage de cellules."
},
{
matiere: "Histologie spéciale",
question: "Quelle cellule de la spermatogenèse est située contre la membrane basale du tube séminifère et assure le renouvellement cellulaire ?",
options: ["La spermatogonie", "Le spermatocyte II", "La spermatide", "Le spermatozoïde"],
reponse: "La spermatogonie",
explication: "Les spermatogonies sont des cellules souches diploïdes situées dans le compartiment basal du tube séminifère."
},
{
matiere: "Histologie spéciale",
question: "Quelle couche de la paroi de l'utérus subit des modifications cycliques et desquame lors des menstruations ?",
options: ["Le périmètre", "Le myomètre", "La couche fonctionnelle de l'endomètre", "La couche basale de l'endomètre"],
reponse: "La couche fonctionnelle de l'endomètre",
explication: "Vascularisée par les artères spiralées, la zone fonctionnelle de l'endomètre est éliminée à chaque cycle en l'absence de nidation."
},
{
matiere: "Histologie spéciale",
question: "Quelle cellule du cervelet possède un vaste arbre dendritique déployé dans un seul plan dans la couche moléculaire ?",
options: ["La cellule granulaire", "La cellule de Purkinje", "La cellule pyramidale de Betz", "La cellule en panier"],
reponse: "La cellule de Purkinje",
explication: "Les cellules de Purkinje constituent l'unique voie efférente inhibitrice (GABAergique) du cortex cérébelleux."
},
{
matiere: "Histologie spéciale",
question: "Quelle structure rénale est constituée par la macula densa, les cellules juxtaglomérulaires et les cellules mésangiales extraglomérulaires ?",
options: ["L'appareil juxtaglomérulaire", "La pyramide de Malpighi", "Le labyrinthe cortical", "La papille rénale"],
reponse: "L'appareil juxtaglomérulaire",
explication: "L'appareil juxtaglomérulaire régule la pression artérielle et le débit de filtration glomérulaire via la sécrétion de rénine."
},
{
matiere: "Histologie spéciale",
question: "Quelle cellule de l'épiderme assure la synthèse de la mélanine et la transfère aux kératinocytes ?",
options: ["La cellule de Langerhans", "Le mélanocyte", "La cellule de Merkel", "Le fibroblaste"],
reponse: "Le mélanocyte",
explication: "Situé dans la couche basale de l'épiderme, le mélanocyte protège l'ADN des kératinocytes contre les rayons UV."
},
{
matiere: "Histologie spéciale",
question: "Dans l'intestin grêle, quelle cellule située au fond des cryptes de Lieberkühn sécrète du lysozyme et des défensines antimicrobiennes ?",
options: ["La cellule caliciforme", "La cellule de Paneth", "La cellule entéroendocrine", "La cellule M"],
reponse: "La cellule de Paneth",
explication: "Les cellules de Paneth possèdent de volumineux grains éosinophiles apicaux participant à l'immunité innée intestinale."
},
{
matiere: "Histologie spéciale",
question: "Quelle tunique de la paroi d'une artère élastique (comme l'aorte) est la plus épaisse et riche en lames élastiques fenêtrées ?",
options: ["L'intima", "La média", "L'adventice", "L'endocarde"],
reponse: "La média",
explication: "La média de l'aorte contient de nombreuses lames d'élastine qui restituent l'énergie cinétique du sang pendant la diastole."
},
{
matiere: "Histologie spéciale",
question: "Quelle structure de l'œil contient les photorécepteurs (cônes et bâtonnets) ?",
options: ["La sclère", "La choroïde", "La rétine visuelle", "La cornée"],
reponse: "La rétine visuelle",
explication: "La rétine neurosensorielle transforme le stimulus lumineux en influx nerveux transmis au nerf optique."
},
 // HISTOLOGIE SPÉCIALE
    {
        matiere: "Histologie spéciale",
        question: "Quelle structure de l'intestin grêle est composée de glandes muqueuses situées dans la sous-muqueuse du duodénum ?",
        options: ["Les glandes de Brunner", "Les plaques de Peyer", "Les cryptes de Lieberkühn", "Les cellules de Paneth"],
        reponse: "Les glandes de Brunner",
        explication: "Les glandes de Brunner sécrètent un mucus alcalin riche en bicarbonates pour neutraliser le chyme acide venant de l'estomac."
    },
    {
        matiere: "Histologie spéciale",
        question: "Quelle cellule du foie réside dans l'espace de Disse et stocke la vitamine A sous forme de gouttelettes lipidiques ?",
        options: ["La cellule de Kupffer", "La cellule étoilée (cellule de Ito)", "L'hépatocyte", "Le cholangiocyte"],
        reponse: "La cellule étoilée (cellule de Ito)",
        explication: "Les cellules de Ito stockent les rétinoïdes (vitamine A) et produisent du collagène en cas de fibrose hépatique."
    },
    {
        matiere: "Histologie spéciale",
        question: "Quelle cellule alvéolaire pulmonaire synthétise le surfactant pour abaisser la tension superficielle ?",
        options: ["Le pneumocyte de type I", "Le pneumocyte de type II", "Le macrophage alvéolaire", "La cellule caliciforme"],
        reponse: "Le pneumocyte de type II",
        explication: "Les pneumocytes de type II sont des cellules cuboïdes contenant des corps lamellaires riches en phospholipides du surfactant."
    },
    {
        matiere: "Histologie spéciale",
        question: "Dans le cortex surrénalien, quelle zone produit principalement l'aldostérone ?",
        options: ["La zone glomérulée", "La zone fasciculée", "La zone réticulée", "La médullosurrénale"],
        reponse: "La zone glomérulée",
        explication: "La zone glomérulée (la plus externe) sécrète les minéralocorticoïdes, la fasciculée les glucocorticoïdes et la réticulée les androgènes."
    },
    {
        matiere: "Histologie spéciale",
        question: "Quelle structure histologique est caractéristique de la médullaire du thymus ?",
        options: ["Les corpuscules de Hassall", "Les corpuscules de Malpighi", "Les îlots de Langerhans", "Les corps de Nissl"],
        reponse: "Les corpuscules de Hassall",
        explication: "Les corpuscules thymiques de Hassall sont des amas concentriques de cellules épithélio-réticulaires kératinisées."
    },
    // SPLANCHNOLOGIE UROGÉNITALE
{
matiere: "Splanchnologie urogénitale",
question: "Quel est l'ordre d'avant en arrière des éléments du pédicule rénal au niveau du hile ?",
options: ["Veine rénale – Artère rénale – Bassinet (pyélon)", "Artère rénale – Veine rénale – Bassinet", "Bassinet – Artère rénale – Veine rénale", "Veine rénale – Bassinet – Artère rénale"],
reponse: "Veine rénale – Artère rénale – Bassinet (pyélon)",
explication: "Moyen mnémotechnique VAB : la veine est la plus antérieure, l'artère est intermédiaire et le bassinet est postérieur."
},
{
matiere: "Splanchnologie urogénitale",
question: "Pourquoi le rein droit est-il généralement situé légèrement plus bas que le rein gauche ?",
options: ["À cause du volume du lobe droit du foie", "À cause de la rate", "À cause du côlon sigmoïde", "À cause de l'estomac"],
reponse: "À cause du volume du lobe droit du foie",
explication: "Le rein droit se projette entre T12 et L3, soit environ une demi-vertèbre plus bas que le rein gauche."
},
{
matiere: "Splanchnologie urogénitale",
question: "Dans quelle veine se jette directement la veine testiculaire (ou ovarique) gauche ?",
options: ["La veine cave inférieure", "La veine rénale gauche", "La veine iliaque interne gauche", "La veine porte"],
reponse: "La veine rénale gauche",
explication: "La veine gonadique gauche rejoint à angle droit la veine rénale gauche, alors que la droite se jette directement dans la veine cave inférieure."
},
{
matiere: "Splanchnologie urogénitale",
question: "Quelle partie de l'urètre masculin est traversée par les conduits éjaculateurs ?",
options: ["L'urètre pré-prostatique", "L'urètre prostatique", "L'urètre membraneux", "L'urètre spongieux"],
reponse: "L'urètre prostatique",
explication: "Les conduits éjaculateurs s'abouchent au niveau du colliculus séminal (veru montanum) sur la paroi postérieure de l'urètre prostatique."
},
{
matiere: "Splanchnologie urogénitale",
question: "Quelle structure de la paroi vésicale délimite le trigone vésical (de Lieutaud) ?",
options: ["Les deux ostiums urétéraux et l'ostium interne de l'urètre", "L'ouraque et les artères ombilicales", "Le dôme vésical et le rectum", "Les vésicules séminales et la prostate"],
reponse: "Les deux ostiums urétéraux et l'ostium interne de l'urètre",
explication: "Le trigone vésical est une zone triangulaire lisse de la base de la vessie qui ne se plisse pas lorsque la vessie est vide."
},
{
matiere: "Splanchnologie urogénitale",
question: "Quel ligament fixe le pôle inférieur de l'ovaire à la corne utérine ?",
options: ["Le ligament propre de l'ovaire (utéro-ovarien)", "Le ligament suspenseur de l'ovaire (lombo-ovarien)", "Le ligament rond de l'utérus", "Le ligament cardinal"],
reponse: "Le ligament propre de l'ovaire (utéro-ovarien)",
explication: "Le ligament propre relie l'ovaire à l'utérus, tandis que le ligament suspenseur amène les vaisseaux ovariques."
},
{
matiere: "Splanchnologie urogénitale",
question: "Quel élément vasculaire important croise par-dessus l'uretère pelvien chez la femme à environ 1,5 cm du col utérin ?",
options: ["L'artère utérine", "L'artère ovarique", "L'artère épigastrique inférieure", "L'artère fémorale"],
reponse: "L'artère utérine",
explication: "L'artère utérine surcroise l'uretère (« l'eau passe sous le pont »), un rapport chirurgical majeur lors des hystérectomies."
},
{
matiere: "Splanchnologie urogénitale",
question: "Quel est le cul-de-sac péritonéal le plus déclive de la cavité abdominopelvienne chez la femme ?",
options: ["Le cul-de-sac vésico-utérin", "Le cul-de-sac recto-utérin (de Douglas)", "La fossette ovarienne", "L'espace rétropubien (de Retzius)"],
reponse: "Le cul-de-sac recto-utérin (de Douglas)",
explication: "Situé entre la face postérieure de l'utérus/vagin et la face antérieure du rectum, le cul-de-sac de Douglas est accessible par le toucher vaginal."
},
{
matiere: "Splanchnologie urogénitale",
question: "Où les spermatozoïdes acquièrent-ils leur mobilité et leur maturation fonctionnelle ?",
options: ["Dans les tubes séminifères", "Dans le conduit épididymaire", "Dans la prostate", "Dans les glandes bulbo-urétrales"],
reponse: "Dans le conduit épididymaire",
explication: "L'épididyme assure le stockage, la maturation et l'acquisition de la mobilité des spermatozoïdes."
},
{
matiere: "Splanchnologie urogénitale",
question: "Quelle est la position physiologique la plus fréquente de l'utérus chez la femme adulte ?",
options: ["Antéversé et antéfléchi", "Rétroversé et rétrofélchi", "En position verticale médiane", "Prolabé dans le vagin"],
reponse: "Antéversé et antéfléchi",
explication: "Le corps de l'utérus est incliné en avant sur le col (antéflexion) et l'axe de l'utérus est incliné en avant sur le vagin (antéversion)."
},
{
matiere: "Splanchnologie urogénitale",
question: "Quelle artère irrigue principalement les corps érectiles du pénis ?",
options: ["L'artère pudendale interne (honteuse interne)", "L'artère obturatrice", "L'artère mésentérique inférieure", "L'artère épigastrique supérieure"],
reponse: "L'artère pudendale interne (honteuse interne)",
explication: "Branche de l'artère iliaque interne, l'artère pudendale interne donne les artères dorsale et profonde du pénis."
},
{
matiere: "Splanchnologie urogénitale",
question: "Combien de rétrécissements physiologiques présente l'uretère sur son trajet ?",
options: ["1 rétrécissement", "2 rétrécissements", "3 rétrécissements", "Aucun rétrécissement"],
reponse: "3 rétrécissements",
explication: "L'uretère présente trois zones rétrécies : la jonction pyélo-urétérale, le croisement des vaisseaux iliaques et la traversée de la paroi vésicale."
},
{
matiere: "Splanchnologie urogénitale",
question: "Quel élément ne fait PAS partie du contenu du cordon spermatique chez l'homme ?",
options: ["Le conduit déférent", "L'artère testiculaire", "Le plexus pampiniforme", "L'uretère"],
reponse: "L'uretère",
explication: "Le cordon spermatique contient le conduit déférent, les vaisseaux testiculaires, le plexus pampiniforme, le rameau génital du nerf génito-fémoral et le vestige du processus vaginal."
},
{
matiere: "Splanchnologie urogénitale",
question: "Dans quelle zone de la prostate se développe le plus fréquemment le cancer de la prostate ?",
options: ["La zone périphérique", "La zone de transition", "La zone centrale", "Le stroma fibromusculaire antérieur"],
reponse: "La zone périphérique",
explication: "Environ 70 % des adénocarcinomes prostatiques naissent dans la zone périphérique (palpable au toucher rectal), tandis que l'hypertrophie bénigne touche la zone de transition."
},
{
matiere: "Splanchnologie urogénitale",
question: "Quel muscle constitue le plan principal du diaphragme pelvien soutenant les viscères pelviens ?",
options: ["Le muscle élévateur de l'anus (levator ani)", "Le muscle piriforme", "Le muscle psoas-iliaque", "Le muscle grand glutéal"],
reponse: "Le muscle élévateur de l'anus (levator ani)",
explication: "Le muscle élévateur de l'anus et le muscle coccygien forment le diaphragme pelvien."
},
// BIOLOGIE MOLÉCULAIRE
{
matiere: "Biologie moléculaire",
question: "Quelle liaison covalente relie les nucléotides adjacents le long d'un brin d'ADN ou d'ARN ?",
options: ["La liaison hydrogène", "La liaison phosphodiester 3'-5'", "La liaison N-glycosidique", "La liaison peptidique"],
reponse: "La liaison phosphodiester 3'-5'",
explication: "Le groupement phosphate relie le carbone 3' d'un pentose au carbone 5' du pentose suivant."
},
{
matiere: "Biologie moléculaire",
question: "Combien de liaisons hydrogène unissent une paire de bases Guanine-Cytosine (G-C) dans la double hélice d'ADN ?",
options: ["1 liaison hydrogène", "2 liaisons hydrogène", "3 liaisons hydrogène", "4 liaisons hydrogène"],
reponse: "3 liaisons hydrogène",
explication: "La paire G-C est stabilisée par 3 liaisons hydrogène, contre 2 pour la paire A-T."
},
{
matiere: "Biologie moléculaire",
question: "Quelle enzyme relie les fragments d'Okazaki sur le brin retardé lors de la réplication de l'ADN ?",
options: ["L'ADN ligase", "L'hélicase", "La primase", "La télomérase"],
reponse: "L'ADN ligase",
explication: "Après le remplacement des amorces d'ARN par de l'ADN, l'ADN ligase soude les coupures phosphodiester entre fragments d'Okazaki."
},
{
matiere: "Biologie moléculaire",
question: "Quelle modification post-transcriptionnelle est ajoutée à l'extrémité 5' des ARN messagers eucaryotes ?",
options: ["Une queue poly-A", "Une coiffe de 7-méthylguanosine", "Un peptide signal", "Un groupement ubiquityle"],
reponse: "Une coiffe de 7-méthylguanosine",
explication: "La coiffe en 5' protège l'ARNm contre les exonucléases et permet sa reconnaissance par le ribosome."
},
{
matiere: "Biologie moléculaire",
question: "Comment appelle-t-on le processus d'élimination des introns et de jonction des exons lors de la maturation de l'ARN pré-messager ?",
options: ["La polyadénylation", "L'épissage", "La traduction", "La rétrotranscription"],
reponse: "L'épissage",
explication: "L'épissage est assuré par le splicéosome (complexe de snRNP) pour produire un ARNm mature codant."
},
{
matiere: "Biologie moléculaire",
question: "Quel est le rôle principal de l'ARN de transfert (ARNt) au cours de la traduction ?",
options: ["Servir de matrice génétique", "Apporter l'acide aminé spécifique correspondant au codon de l'ARNm", "Catalyser la transcription", "Dégrader les protéines mal repliées"],
reponse: "Apporter l'acide aminé spécifique correspondant au codon de l'ARNm",
explication: "L'ARNt possède un anticodon complémentaire du codon de l'ARNm et porte l'acide aminé correspondant à son extrémité 3'."
},
{
matiere: "Biologie moléculaire",
question: "Parmi ces triplets de bases de l'ARNm, lequel est un codon STOP (non-sens) ?",
options: ["AUG", "UGG", "UAA", "UUU"],
reponse: "UAA",
explication: "Les trois codons stop universels sont UAA (ocre), UAG (ambre) et UGA (opale)."
},
{
matiere: "Biologie moléculaire",
question: "Quelle technique de biologie moléculaire permet d'amplifier exponentiellement une séquence spécifique d'ADN in vitro ?",
options: ["Le Western Blot", "La PCR (Polymerase Chain Reaction)", "L'ELISA", "La cytométrie en flux"],
reponse: "La PCR (Polymerase Chain Reaction)",
explication: "La PCR utilise des cycles de dénaturation, hybridation d'amorces et élongation par une ADN polymérase thermostable (Taq)."
},
{
matiere: "Biologie moléculaire",
question: "Quelle enzyme utilisée par les rétrovirus (comme le VIH) synthétise un ADN complémentaire (ADNc) à partir d'une matrice d'ARN ?",
options: ["L'ARN polymérase II", "La transcriptase inverse (rétrotranscriptase)", "L'endonucléase de restriction", "La topoisomérase II"],
reponse: "La transcriptase inverse (rétrotranscriptase)",
explication: "La transcriptase inverse est une ADN polymérase ARN-dépendante."
},
{
matiere: "Biologie moléculaire",
question: "Quel type de mutation ponctuelle remplace un codon codant un acide aminé par un codon stop prématuré ?",
options: ["Mutation silencieuse", "Mutation faux-sens", "Mutation non-sens", "Mutation par décalage du cadre de lecture"],
reponse: "Mutation non-sens",
explication: "Une mutation non-sens entraîne l'arrêt prématuré de la synthèse protéique et produit une protéine tronquée."
},
{
matiere: "Biologie moléculaire",
question: "Comment nomme-t-on l'unité fondamentale de compactage de la chromatine eucaryote composée d'ADN enroulé autour d'un octamère d'histones ?",
options: ["Le nucléosome", "Le centromère", "Le télomère", "Le plasmide"],
reponse: "Le nucléosome",
explication: "Environ 147 paires de bases d'ADN s'enroulent autour d'un cœur de 8 protéines histones (H2A, H2B, H3, H4 en double)."
},
{
matiere: "Biologie moléculaire",
question: "Quelle ARN polymérase eucaryote est responsable de la transcription des gènes codant les protéines (synthèse des pré-ARNm) ?",
options: ["L'ARN polymérase I", "L'ARN polymérase II", "L'ARN polymérase III", "La primase"],
reponse: "L'ARN polymérase II",
explication: "L'ARN polymérase I synthétise les grands ARNr, la II les ARNm et snARN, et la III les ARNt et l'ARNr 5S."
},
{
matiere: "Biologie moléculaire",
question: "Que signifie la propriété selon laquelle le code génétique est « redondant » (ou dégénéré) ?",
options: ["Un même codon peut coder plusieurs acides aminés différents", "Plusieurs codons différents peuvent coder le même acide aminé", "Le code génétique diffère selon chaque espèce", "Les codons se chevauchent lors de la lecture"],
reponse: "Plusieurs codons différents peuvent coder le même acide aminé",
explication: "Il existe 61 codons sens pour seulement 20 acides aminés ; la dégénérescence porte souvent sur la troisième base du codon."
},
{
matiere: "Biologie moléculaire",
question: "Quelle protéine nucléaire reconnaît la boîte TATA (TATA box) sur le promoteur des gènes eucaryotes ?",
options: ["La protéine TBP (sous-unité de TFIID)", "Le facteur Rho", "La protéine p53", "L'histone H1"],
reponse: "La protéine TBP (sous-unité de TFIID)",
explication: "La liaison de TBP (TATA-Binding Protein) initie l'assemblage du complexe de pré-initiation de la transcription."
},
{
matiere: "Biologie moléculaire",
question: "Quelle technique permet de séparer des fragments d'ADN selon leur taille sous l'effet d'un champ électrique ?",
options: ["L'électrophorèse sur gel d'agarose", "La centrifugation différentielle", "La chromatographie d'affinité", "La spectrophotométrie"],
reponse: "L'électrophorèse sur gel d'agarose",
explication: "Chargé négativement grâce à ses groupements phosphate, l'ADN migre vers l'anode (+), les petits fragments migrant plus vite."
},
// SPLANCHNOLOGIE THORACIQUE
{
matiere: "Splanchnologie thoracique",
question: "Quelle valve cardiaque sépare l'atrium gauche du ventricule gauche ?",
options: ["La valve tricuspide", "La valve mitrale (bicuspide)", "La valve aortique", "La valve pulmonaire"],
reponse: "La valve mitrale (bicuspide)",
explication: "L'ostium atrioventriculaire gauche est muni de la valve mitrale composée de deux cuspides (antérieure et postérieure)."
},
{
matiere: "Splanchnologie thoracique",
question: "Où se situe le nœud sinusal (de Keith et Flack), pacemaker physiologique du cœur ?",
options: ["Dans la paroi de l'atrium droit près de l'abouchement de la veine cave supérieure", "Dans le septum interventriculaire", "Dans l'atrium gauche", "À la pointe du ventricule gauche"],
reponse: "Dans la paroi de l'atrium droit près de l'abouchement de la veine cave supérieure",
explication: "Le nœud sino-atrial génère spontanément l'impulsion électrique cardiaque à une fréquence de 60 à 100 battements par minute."
},
{
matiere: "Splanchnologie thoracique",
question: "Quelles sont les trois branches naissant directement de la crosse de l'aorte (arc aortique) de droite à gauche ?",
options: ["Tronc artériel brachiocéphalique, artère carotide commune gauche, artère subclavière gauche", "Artère coronaire droite, artère coronaire gauche, tronc pulmonaire", "Artère carotide droite, artère subclavière droite, artère vertébrale gauche", "Artère thoracique interne, artère axillaire, tronc thyrocervical"],
reponse: "Tronc artériel brachiocéphalique, artère carotide commune gauche, artère subclavière gauche",
explication: "Le tronc brachiocéphalique se divise ensuite en artères carotide commune droite et subclavière droite."
},
{
matiere: "Splanchnologie thoracique",
question: "Quel élément anatomique constitue le hile du poumon gauche en position la plus supérieure ?",
options: ["L'artère pulmonaire gauche", "La bronche principale gauche", "Les veines pulmonaires gauches", "Le nerf phrénique"],
reponse: "L'artère pulmonaire gauche",
explication: "À gauche, l'artère pulmonaire passe au-dessus de la bronche principale (artère épartérielle), alors qu'à droite la bronche est la plus haute."
},
{
matiere: "Splanchnologie thoracique",
question: "À quel niveau vertébral la trachée se divise-t-elle en deux bronches principales droite et gauche (carène trachéale) ?",
options: ["C6", "T4 - T5 (angle sternal de Louis)", "T8", "T10"],
reponse: "T4 - T5 (angle sternal de Louis)",
explication: "La bifurcation trachéale se projette en regard du disque intervertébral T4-T5 et de l'angle manubrio-sternal."
},
{
matiere: "Splanchnologie thoracique",
question: "Quelle bronche principale est la plus courte, la plus large et la plus verticale (favorisant l'inhalation de corps étrangers) ?",
options: ["La bronche principale droite", "La bronche principale gauche", "La bronche lingulaire", "La bronche lobaire moyenne"],
reponse: "La bronche principale droite",
explication: "La bronche principale droite prolonge presque verticalement la direction de la trachée (angle d'environ 20-25°)."
},
{
matiere: "Splanchnologie thoracique",
question: "Quel nerf assure l'innervation motrice et sensitive du diaphragme ?",
options: ["Le nerf vague (X)", "Le nerf phrénique (C3-C5)", "Le nerf thoracique long", "Le nerf intercostal T1"],
reponse: "Le nerf phrénique (C3-C5)",
explication: "Né principalement de C4 (« C3, C4, C5 keeps the diaphragm alive »), le nerf phrénique descend dans le médiastin devant le pédicule pulmonaire."
},
{
matiere: "Splanchnologie thoracique",
question: "Dans quelle veine se jette la crosse de la grande veine azygos en passant au-dessus du pédicule pulmonaire droit ?",
options: ["La veine cave supérieure", "La veine cave inférieure", "La veine brachiocéphalique gauche", "L'atrium gauche"],
reponse: "La veine cave supérieure",
explication: "La veine azygos draine la paroi thoracique et fait communiquer les systèmes caves inférieur et supérieur."
},
{
matiere: "Splanchnologie thoracique",
question: "Quelle artère coronaire donne habituellement l'artère interventriculaire antérieure (IVA) et l'artère circonflexe ?",
options: ["L'artère coronaire droite", "L'artère coronaire gauche", "L'artère marginale droite", "L'artère thoracique interne"],
reponse: "L'artère coronaire gauche",
explication: "Le tronc commun coronaire gauche se bifurque rapidement en artère interventriculaire antérieure (IVA) et artère circonflexe (Cx)."
},
{
matiere: "Splanchnologie thoracique",
question: "Quel vaisseau lymphatique principal traverse le médiastin postérieur entre l'aorte thoracique et la veine azygos avant de rejoindre le confluent veineux jugulo-subclavier gauche ?",
options: ["Le conduit thoracique (canal thoracique)", "Le conduit lymphatique droit", "Le tronc bronchomédiastinal droit", "La citerne du chyle"],
reponse: "Le conduit thoracique (canal thoracique)",
explication: "Le conduit thoracique draine la lymphe des trois quarts inférieurs et gauches du corps."
},
{
matiere: "Splanchnologie thoracique",
question: "Combien de segments bronchopulmonaires compte classiquement chacun des deux poumons ?",
options: ["6 segments", "8 segments", "10 segments", "12 segments"],
reponse: "10 segments",
explication: "Chaque poumon est divisé en 10 segments bronchopulmonaires fonctionnels autonomes (parfois 8 à 10 à gauche par fusion)."
},
{
matiere: "Splanchnologie thoracique",
question: "Où se projette l'apex (la pointe) du cœur à la surface de la paroi thoracique antérieure ?",
options: ["Au 2e espace intercostal droit", "Au 5e espace intercostal gauche sur la ligne médioclaviculaire", "Au niveau de l'appendice xiphoïde", "Au 3e espace intercostal gauche"],
reponse: "Au 5e espace intercostal gauche sur la ligne médioclaviculaire",
explication: "Le choc de pointe du ventricule gauche est palpable au 5e espace intercostal gauche, à environ 7-9 cm de la ligne médiane."
},
{
matiere: "Splanchnologie thoracique",
question: "Quel récessus pleural représente le point le plus déclive de la cavité pleurale en position debout ?",
options: ["Le récessus costodiaphragmatique", "Le récessus costomédiastinal", "Le dôme pleural", "Le ligament pulmonaire"],
reponse: "Le récessus costodiaphragmatique",
explication: "Les épanchements pleuraux (pleurésies, hémothorax) s'accumulent en premier lieu dans le cul-de-sac costodiaphragmatique."
},
{
matiere: "Splanchnologie thoracique",
question: "Quel nerf contourne la crosse de l'aorte à gauche avant de remonter dans le sillon trachéo-œsophagien vers le larynx ?",
options: ["Le nerf laryngé récurrent gauche", "Le nerf phrénique gauche", "Le nerf grand splanchnique", "Le nerf intercostobrachial"],
reponse: "Le nerf laryngé récurrent gauche",
explication: "Branche du nerf vague gauche (X), le nerf laryngé récurrent gauche passe sous l'arc aortique, tandis que le droit contourne l'artère subclavière droite."
},
{
matiere: "Splanchnologie thoracique",
question: "Quelle structure relie la face interne des ventricules cardiaques aux cuspides des valves atrioventriculaires pour éviter leur éversion lors de la systole ?",
options: ["Les cordages tendineux et muscles papillaires", "Les muscles pectinés", "La fosse ovale", "Les valvules semi-lunaires"],
reponse: "Les cordages tendineux et muscles papillaires",
explication: "Les muscles papillaires se contractent en début de systole ventriculaire et mettent en tension les cordages tendineux."
}
];

let matiereActuelle = "Toutes";
let questionsActives = [...banqueQuestions];
let indexQuestion = 0;
let scoreQuiz = 0;

// 1. Son immédiat à chaque question (Bonne réponse vs Mauvaise réponse)
function jouerSonReponse(estBonne) {
    try {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        const ctx = new AudioCtx();

        if (estBonne) {
            // Petit riff joyeux en tierce (type guitare rumba : Mi -> Sol#)
            const notes = [
                { freq: 659.25, debut: 0.00, duree: 0.12 }, // Mi5
                { freq: 830.61, debut: 0.10, duree: 0.25 }  // Sol#5
            ];
            notes.forEach(function(n) {
                const osc = ctx.createOscillator();
                const gain = ctx.createGain();
                osc.type = "triangle";
                osc.frequency.setValueAtTime(n.freq, ctx.currentTime + n.debut);
                gain.gain.setValueAtTime(0.25, ctx.currentTime + n.debut);
                gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + n.debut + n.duree);
                osc.connect(gain);
                gain.connect(ctx.destination);
                osc.start(ctx.currentTime + n.debut);
                osc.stop(ctx.currentTime + n.debut + n.duree);
            });
        } else {
            // Son grave descendant pour mauvaise réponse
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.type = "sawtooth";
            osc.frequency.setValueAtTime(220, ctx.currentTime);
            osc.frequency.linearRampToValueAtTime(140, ctx.currentTime + 0.35);

            gain.gain.setValueAtTime(0.20, ctx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.38);

            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.start(ctx.currentTime);
            osc.stop(ctx.currentTime + 0.38);
        }
    } catch (err) {}
}

// 2. Mélodie joyeuse façon guitare rumba/sebene de Kinshasa (15+ et 20/20)
function jouerSonJoyeuxKinshasa(estParfait) {
    try {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        const ctx = new AudioCtx();

        // Arpège rythmé en tierces et sixtes typique de la guitare solo congolaise (Do majeur / Sol7)
        const riffKin = [
            { freq: 523.25, debut: 0.00, duree: 3}, // Do5
            { freq: 659.25, debut: 0.00, duree: 1 }, // Mi5 (tierce)
            { freq: 587.33, debut: 0.15, duree: 3 }, // Ré5
            { freq: 783.99, debut: 0.15, duree: 3 }, // Sol5 (quarte)
            { freq: 659.25, debut: 0.30, duree: 2 }, // Mi5
            { freq: 880.00, debut: 0.30, duree: 3 }, // La5 (sixte joyeuse)
            { freq: 783.99, debut: 0.45, duree: 0.18 }, // Sol5
            { freq: 1046.50, debut: 0.45, duree: 0.18 } // Do6
        ];

        // Si 20/20, on ajoute une deuxième boucle encore plus festive
        const boucle2 = estParfait ? [
            { freq: 880.00, debut: 0.68, duree: 1 }, // La5
            { freq: 1046.50, debut: 0.68, duree: 1 }, // Do6
            { freq: 987.77, debut: 0.83, duree: 1 }, // Si5
            { freq: 1174.66, debut: 0.83, duree: 1 }, // Ré6
            { freq: 1046.50, debut: 0.98, duree: 3 }, // Do6 final
            { freq: 1318.51, debut: 0.98, duree: 3 }  // Mi6 final brillant
        ] : [];

        const sequenceComplete = riffKin.concat(boucle2);

        sequenceComplete.forEach(function(note) {
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();

            // Timbre pincé comme une corde de guitare acoustique/électrique claire
            osc.type = "triangle";
            const t0 = ctx.currentTime + note.debut;
            osc.frequency.setValueAtTime(note.freq, t0);

            gain.gain.setValueAtTime(0.001, t0);
            gain.gain.linearRampToValueAtTime(0.24, t0 + 0.015);
            gain.gain.exponentialRampToValueAtTime(0.001, t0 + note.duree + 0.12);

            osc.connect(gain);
            gain.connect(ctx.destination);

            osc.start(t0);
            osc.stop(t0 + note.duree + 0.15);
        });
    } catch (err) {}
}

// 3. Pluie de confettis multicolores pour le 20/20
function lancerPluieMulticolore() {
    const couleurs = ["#ef4444", "#f59e0b", "#10b981", "#3b82f6", "#8b5cf6", "#ec4899", "#06b6d4"];
    for (let i = 0; i < 95; i++) {
        const confetti = document.createElement("div");
        confetti.className = "confetti-piece";
        confetti.style.left = Math.random() * 100 + "vw";
        confetti.style.backgroundColor = couleurs[Math.floor(Math.random() * couleurs.length)];
        confetti.style.animationDuration = (Math.random() * 2 + 2) + "s";
        confetti.style.animationDelay = (Math.random() * 0.8) + "s";
        document.body.appendChild(confetti);

        setTimeout(function() {
            confetti.remove();
        }, 4500);
    }
}

function filtrerQuestionsParMatiere(matiere) {
    matiereActuelle = matiere;
    if (matiere === "Toutes") {
        questionsActives = [...banqueQuestions];
    } else {
        questionsActives = banqueQuestions.filter(function(q) {
            return q.matiere === matiere;
        });
    }
    indexQuestion = 0;
    scoreQuiz = 0;
    chargerQuestion();
}

function chargerQuestion() {
    const zoneQuiz = document.getElementById("section-quiz") || document.querySelector(".zone-quiz");
    if (!zoneQuiz) return;

    zoneQuiz.innerHTML = "";

    const entete = document.createElement("div");
    entete.className = "entete-quiz";

    const titre = document.createElement("h2");
    titre.style.margin = "0";
    titre.textContent = "🧠 QCM Médical (" + matiereActuelle + ")";

    const selectMatiere = document.createElement("select");
    const matieres = [
    "Toutes",
    "Anatomie",
    "Bio animale",
    "Biochimie",
    "Biologie moléculaire",
    "Cytologie",
    "Histologie",
    "Histologie spéciale",
    "Pathologie Tropicale",
    "Physiologie",
    "Splanchnologie digestive",
    "Splanchnologie maxillo-faciale",
    "Splanchnologie thoracique",
    "Splanchnologie urogénitale"
];
;
    matieres.forEach(function(m) {
        const option = document.createElement("option");
        option.value = m;
        option.textContent = m === "Toutes" ? "Toutes les matières" : m;
        if (m === matiereActuelle) option.selected = true;
        selectMatiere.appendChild(option);
    });

    selectMatiere.addEventListener("change", function() {
        filtrerQuestionsParMatiere(selectMatiere.value);
    });

    entete.appendChild(titre);
    entete.appendChild(selectMatiere);
    zoneQuiz.appendChild(entete);

    // ================= ÉCRAN DE RÉSULTAT FINAL =================
    if (indexQuestion >= questionsActives.length) {
        const noteSur20 = Math.round((scoreQuiz / questionsActives.length) * 20);

        const titreScore = document.createElement("h3");
        titreScore.textContent = "Score : " + scoreQuiz + " / " + questionsActives.length + " — Note : " + noteSur20 + " / 20";
        zoneQuiz.appendChild(titreScore);

        const messageVerdict = document.createElement("p");

        if (noteSur20 === 20) {
            // 20/20 : Pluie multicolore + Ambiance guitare Kinshasa + Félicitations en couleurs
            messageVerdict.className = "texte-felicitations-20";
            messageVerdict.textContent = "🏆 FÉLICITATIONS !FELICITATION ! EXCELLENT score 20/20 !";
            jouerSonJoyeuxKinshasa(true);
            lancerPluieMulticolore();
        } else if (noteSur20 >= 15) {
            // >= 15/20 : Ambiance guitare Kinshasa + Félicitations
            messageVerdict.style.fontSize = "19px";
            messageVerdict.style.fontWeight = "bold";
            messageVerdict.style.color = "#16a34a";
            messageVerdict.textContent = "👏 FÉLICITATIONS ! Très beau score au-dessus de 15/20 !";
            jouerSonJoyeuxKinshasa(false);
        } else {
            // < 15/20 : COURAGE SANS SON
            messageVerdict.style.fontSize = "18px";
            messageVerdict.style.fontWeight = "bold";
            messageVerdict.style.color = "#ea580c";
messageVerdict.textContent = "💪 COURAGE ! Révise encore les syllabus et retente ta chance.";
}
zoneQuiz.appendChild(messageVerdict);
const btnRejouer = document.createElement("button");
btnRejouer.textContent = "🔄 Recommencer cette série";
btnRejouer.style.marginTop = "10px";
btnRejouer.addEventListener("click", function() {
indexQuestion = 0;
scoreQuiz = 0;
chargerQuestion();
});
zoneQuiz.appendChild(btnRejouer);
return;
}
// ================= AFFICHAGE DE LA QUESTION EN COURS =================
const q = questionsActives[indexQuestion];
const badgeMatiere = document.createElement("span");
badgeMatiere.className = "badge";
badgeMatiere.textContent = q.matiere + " • Question " + (indexQuestion + 1) + " / " + questionsActives.length;
const texteQuestion = document.createElement("p");
texteQuestion.style.fontWeight = "bold";
texteQuestion.style.fontSize = "16px";
texteQuestion.style.marginTop = "12px";
texteQuestion.textContent = q.question;
const conteneurBoutons = document.createElement("div");
conteneurBoutons.className = "options-quiz";
const zoneResultat = document.createElement("p");
zoneResultat.id = "resultatQuiz";
q.options.forEach(function(optionTexte) {
const bouton = document.createElement("button");
bouton.type = "button";
bouton.textContent = optionTexte;
bouton.addEventListener("click", function() {
const tousLesBoutons = conteneurBoutons.querySelectorAll("button");
tousLesBoutons.forEach(function(b) { b.disabled = true; });
if (optionTexte === q.reponse) {
scoreQuiz++;
jouerSonReponse(true); // Son joyeux immédiat pour bonne réponse
zoneResultat.textContent = "✅ Exact ! " + q.explication;
zoneResultat.style.color = "#16a34a";
} else {
jouerSonReponse(false); // Son grave immédiat pour mauvaise réponse
zoneResultat.textContent = "❌ Incorrect (Réponse : " + q.reponse + "). " + q.explication;
zoneResultat.style.color = "#dc2626";
}
setTimeout(function() {
indexQuestion++;
chargerQuestion();
}, 2200);
});
conteneurBoutons.appendChild(bouton);
});
zoneQuiz.appendChild(badgeMatiere);
zoneQuiz.appendChild(texteQuestion);
zoneQuiz.appendChild(conteneurBoutons);
zoneQuiz.appendChild(zoneResultat);
}
// =========================================================
// 5. MODE SOMBRE (THÈME NUIT)
// =========================================================
const btnModeSombre = document.getElementById("btnModeSombre");
function appliquerThemeSauvegarde() {
try {
const theme = localStorage.getItem("medmola_theme");
if (theme === "sombre") {
document.body.classList.add("mode-sombre");
if (btnModeSombre) btnModeSombre.textContent = "☀️ Mode Jour";
}
} catch (err) {}
}
if (btnModeSombre) {
btnModeSombre.addEventListener("click", function() {
document.body.classList.toggle("mode-sombre");
const estSombre = document.body.classList.contains("mode-sombre");
btnModeSombre.textContent = estSombre ? "☀️ Mode Jour" : "🌙 Mode Nuit";
try {
localStorage.setItem("medmola_theme", estSombre ? "sombre" : "clair");
} catch (err) {}
});
}
// =========================================================
// 6. OUTILS MÉDICAUX (IMC), CONVERTISSEUR CHIMIQUE & NOTES
// =========================================================
const btnCalculerImc = document.getElementById("btnCalculerImc");
const resultatImc = document.getElementById("resultatImc");
if (btnCalculerImc) {
btnCalculerImc.addEventListener("click", function() {
const poids = parseFloat(document.getElementById("poidsPatient").value);
const tailleCm = parseFloat(document.getElementById("taillePatient").value);
if (!poids || !tailleCm || poids <= 0 || tailleCm <= 0) {
alert("Veuillez entrer un poids et une taille valides.");
return;
}
const tailleM = tailleCm / 100;
const imc = (poids / (tailleM * tailleM)).toFixed(1);
let interpretation = "Corpulence normale";
let couleurFond = "#dcfce7";
let couleurTexte = "#15803d";
if (imc < 18.5) {
interpretation = "Insuffisance pondérale (Maigreur)";
couleurFond = "#fef9c3";
couleurTexte = "#a16207";
} else if (imc >= 25 && imc < 30) {
interpretation = "Surpoids";
couleurFond = "#ffedd5";
couleurTexte = "#c2410c";
} else if (imc >= 30) {
interpretation = "Obésité";
couleurFond = "#fee2e2";
couleurTexte = "#dc2626";
}
resultatImc.style.display = "block";
resultatImc.style.backgroundColor = couleurFond;
resultatImc.style.color = couleurTexte;
resultatImc.textContent = "IMC = " + imc + " kg/m² — " + interpretation;
});
}
const btnConvertirChimie = document.getElementById("btnConvertirChimie");
const resultatChimie = document.getElementById("resultatChimie");
const typeConversionChimie = document.getElementById("typeConversionChimie");
const valeurEntreeChimie = document.getElementById("valeurEntreeChimie");
if (typeConversionChimie && valeurEntreeChimie) {
typeConversionChimie.addEventListener("change", function() {
const mode = typeConversionChimie.value;
if (mode === "masseVersMol") {
valeurEntreeChimie.placeholder = "Masse m en grammes (ex: 18)";
} else if (mode === "molVersMasse") {
valeurEntreeChimie.placeholder = "Quantité n en moles (ex: 0.5)";
} else {
valeurEntreeChimie.placeholder = "Nombre de molécules (ex: 6.022e23)";
}
});
}
if (btnConvertirChimie) {
btnConvertirChimie.addEventListener("click", function() {
const mode = typeConversionChimie.value;
const M = parseFloat(document.getElementById("masseMolaireChimie").value);
const valeur = parseFloat(valeurEntreeChimie.value);
const AVOGADRO = 6.02214076e23;
if (!M || M <= 0 || isNaN(valeur) || valeur < 0) {
alert("Veuillez entrer une masse molaire M (> 0) et une valeur valide.");
return;
}
let masse = 0;
let moles = 0;
let molecules = 0;
if (mode === "masseVersMol") {
masse = valeur;
moles = masse / M;
molecules = moles * AVOGADRO;
} else if (mode === "molVersMasse") {
moles = valeur;
masse = moles * M;
molecules = moles * AVOGADRO;
} else {
molecules = valeur;
moles = molecules / AVOGADRO;
masse = moles * M;
}
resultatChimie.style.display = "block";
resultatChimie.innerHTML =
"⚖️ Masse (m) : " + masse.toFixed(4) + " g" +
"🧪 Moles (n) : " + moles.toFixed(5) + " mol" +
"⚛️ Molécules (N) : " + molecules.toExponential(3) + " entités";
});
}
const zoneNotes = document.getElementById("zoneNotesEtudiant");
const statutNote = document.getElementById("statutSauvegardeNote");
const btnEffacerNotes = document.getElementById("btnEffacerNotes");
if (zoneNotes) {
try {
const notesSauvegardees = localStorage.getItem("medmola_notes");
if (notesSauvegardees) zoneNotes.value = notesSauvegardees;
} catch (err) {}
zoneNotes.addEventListener("input", function() {
try {
localStorage.setItem("medmola_notes", zoneNotes.value);
if (statutNote) statutNote.textContent = "✓ Sauvegardé automatiquement";
} catch (err) {}
});
}
if (btnEffacerNotes && zoneNotes) {
btnEffacerNotes.addEventListener("click", function() {
if (confirm("Voulez-vous vraiment effacer toutes vos notes ?")) {
zoneNotes.value = "";
try {
localStorage.removeItem("medmola_notes");
} catch (err) {}
if (statutNote) statutNote.textContent = "Notes effacées";
}
});
}
// =========================================================
// 7. LANCEMENT DIRECT DU PORTAIL
// =========================================================
const compteur = document.getElementById("compteurCours");
if (compteur) compteur.textContent = listeCours.length;
appliquerThemeSauvegarde();
afficherCours();
chargerQuestion();

// =========================================================
// 8. BIBLIOTHÈQUE DE VIDÉOS DE COURS (HORS LIGNE)
// =========================================================
const listeVideos = [
    {
        titre: "Anatomie digestive",
        promo: "B2",
        duree: "1,3O min",
        description: "Ce qui se passe quand vous mangez.",
        fichierVideo: "videos/anatomie.mp4"
    },
    {
        titre: "Oesophage",
        promo: "B2",
        duree: "12 min",
        description: "structure, rapports, confuguration ext et int.",
        fichierVideo: "videos/oesophage.mp4"
    },
    {
        titre: "anatomie tete et cou",
        promo: "B2",
        duree: "3 min",
        description: "Differentes regions de la tete et cou.",
        fichierVideo: "videos/anatomie tete et cou.mp4"
    },
     {
        titre: "cerveau",
        promo: "B2",
        duree: "10 min",
        description: "les differnts lobes.",
        fichierVideo: "videos/cerveau.mp4"
    },
    {
        titre: "cerveau et signaux",
        promo: "B2",
        duree: "7 min",
        description: "Differentes regions de la tete et cou.",
        fichierVideo: "videos/cerveau et signaux.mp4"
    },
     {
        titre: "cou",
        promo: "B2",
        duree: "4 min",
        description: "dfiferentes region du cou.",
        fichierVideo: "videos/cou.mp4"
    },
     {
        titre: "Foie",
        promo: "B2",
        duree: "8 min",
        description: "structure, rapports, confuguration ext et int.",
        fichierVideo: "videos/foie.mp4"
    },
    {
        titre: "Differents types de recepteurs",
        promo: "B2",
        duree: "6 min",
        description: "structure, rapports, confuguration ext et int.",
        fichierVideo: "videos/types des recepteurs.mp4"
    },
    {
        titre: "Les muscles",
        promo: "B1",
        duree: "29 min",
        description: "tous les muscles en quelques munites.",
        fichierVideo: "videos/les muscles.mp4"
    },
    {
        titre: "Position anatomique",
        promo: "B1",
        duree: "7 min",
        description: "position anatomique, plans, axes.",
        fichierVideo: "videos/position anatomique.mp4"
    },
    {
        titre: "les os de la tete",
        promo: "B2",
        duree: "3 min",
        description: "tous les os de la tete.",
        fichierVideo: "videos/les os de la tete.mp4"
    },
     {
        titre: "mitochondrie",
        promo: "B2",
        duree: "5 min",
        description: "role de la mitochondrie; la respiration cellulaire.",
        fichierVideo: "videos/mitochondrie.mp4"
    },
    {
        titre: "Appareil cardio-vasculair",
        promo: "B2",
        duree: "3,55 min",
        description: "comprendre pas à pas l'anatomie.",
        fichierVideo: "videos/anatomie 1.mp4"
    }
   
];

const grilleVideos = document.getElementById("grilleVideos");
const cadreLecteurVideo = document.getElementById("cadreLecteurVideo");
const lecteurVideoHtml5 = document.getElementById("lecteurVideoHtml5");
const btnFermerVideo = document.getElementById("btnFermerVideo");

function lireVideoCours(video) {
    if (!cadreLecteurVideo || !lecteurVideoHtml5) return;

    document.getElementById("videoPromoActive").textContent = video.promo;
    document.getElementById("videoTitreActif").textContent = video.titre;
    document.getElementById("videoDescActive").textContent = video.description;

    lecteurVideoHtml5.src = video.fichierVideo;
    cadreLecteurVideo.style.display = "block";
    lecteurVideoHtml5.play().catch(function() {});

    // Faire défiler doucement jusqu'au lecteur vidéo
    cadreLecteurVideo.scrollIntoView({ behavior: "smooth", block: "center" });
}

if (btnFermerVideo) {
    btnFermerVideo.addEventListener("click", function() {
        if (lecteurVideoHtml5) {
            lecteurVideoHtml5.pause();
            lecteurVideoHtml5.src = "";
        }
        if (cadreLecteurVideo) {
            cadreLecteurVideo.style.display = "none";
        }
    });
}

function afficherVideos() {
    if (!grilleVideos) return;
    grilleVideos.innerHTML = "";

    listeVideos.forEach(function(video) {
        const carte = document.createElement("div");
        carte.className = "carte-video";
        carte.innerHTML = 
            '<span class="badge">' + video.promo + '</span>' +
            '<span class="badge-duree">⏱️ ' + video.duree + '</span>' +
            '<h3>' + video.titre + '</h3>' +
            '<p>' + video.description + '</p>' +
            '<small style="color: #2563eb; font-weight: bold;">▶️ Lancer la vidéo →</small>';

        carte.addEventListener("click", function() {
            lireVideoCours(video);
        });
        grilleVideos.appendChild(carte);
    });
}

afficherVideos();
// =========================================================
// 9. ACTIVATION DE LA PWA & BOUTON D'INSTALLATION MOBILE
// =========================================================
if ("serviceWorker" in navigator) {
    window.addEventListener("load", function() {
        navigator.serviceWorker.register("./sw.js").catch(function() {});
    });
}

let evenementInstallation = null;
const btnInstallerApp = document.getElementById("btnInstallerApp");

// Afficher le bouton d'installation dès le départ
if (btnInstallerApp) {
    btnInstallerApp.style.display = "inline-block";

    btnInstallerApp.addEventListener("click", function() {
        if (evenementInstallation) {
            evenementInstallation.prompt();
            evenementInstallation.userChoice.then(function(choix) {
                if (choix.outcome === "accepted") {
                    btnInstallerApp.style.display = "none";
                }
                evenementInstallation = null;
            });
        } else {
            alert("📲 Pour installer MEDMOLA sur votre téléphone :\n\n• Sur Android (Chrome) : Appuyez sur les 3 points (⋮) en haut à droite > « Ajouter à l'écran d'accueil » ou « Installer l'application ».\n• Sur iPhone (Safari) : Appuyez sur le bouton Partager en bas > « Sur l'écran d'accueil ».");
        }
    });
}

window.addEventListener("beforeinstallprompt", function(e) {
    e.preventDefault();
    evenementInstallation = e;
    if (btnInstallerApp) {
        btnInstallerApp.style.display = "inline-block";
    }
});
// =========================================================
// 10. MINUTEUR DE BLOCUS POMODORO (25 MIN ÉTUDE / 5 MIN PAUSE)
// =========================================================
const affichageChrono = document.getElementById("affichageChrono");
const etatSessionPomodoro = document.getElementById("etatSessionPomodoro");
const compteurSessionsJour = document.getElementById("compteurSessionsJour");
const btnDemarrerChrono = document.getElementById("btnDemarrerChrono");
const btnPauseChrono = document.getElementById("btnPauseChrono");
const btnResetChrono = document.getElementById("btnResetChrono");

let secondesRestantes = 25 * 60;
let intervalleChrono = null;
let estEnPause = false;
let sessionsTerminees = 0;

try {
    sessionsTerminees = parseInt(localStorage.getItem("medmola_sessions_blocus")) || 0;
} catch (err) {}

function actualiserAffichageChrono() {
    if (!affichageChrono) return;
    const minutes = Math.floor(secondesRestantes / 60);
    const secondes = secondesRestantes % 60;
    const minStr = minutes < 10 ? "0" + minutes : minutes;
    const secStr = secondes < 10 ? "0" + secondes : secondes;
    affichageChrono.textContent = minStr + ":" + secStr;

    if (compteurSessionsJour) {
        compteurSessionsJour.textContent = "🔥 " + sessionsTerminees + (sessionsTerminees > 1 ? " sessions terminées" : " session terminée");
    }
}

if (btnDemarrerChrono) {
    btnDemarrerChrono.addEventListener("click", function() {
        if (intervalleChrono) return;

        intervalleChrono = setInterval(function() {
            if (secondesRestantes > 0) {
                secondesRestantes--;
                actualiserAffichageChrono();
            } else {
                clearInterval(intervalleChrono);
                intervalleChrono = null;

                if (!estEnPause) {
                    // Fin des 25 minutes d'étude -> Son joyeux + passage en pause de 5 min
                    sessionsTerminees++;
                    try { localStorage.setItem("medmola_sessions_blocus", sessionsTerminees); } catch (err) {}
                    if (typeof jouerSonJoyeuxKinshasa === "function") jouerSonJoyeuxKinshasa(false);
                    alert("🎉 Bravo ! 25 minutes de blocus terminées. Prends 5 minutes de pause !");

                    estEnPause = true;
                    secondesRestantes = 5 * 60;
                    if (etatSessionPomodoro) {
                        etatSessionPomodoro.textContent = "☕ Pause (5 min)";
                        etatSessionPomodoro.style.backgroundColor = "#dcfce7";
                        etatSessionPomodoro.style.color = "#15803d";
                    }
                } else {
                    // Fin des 5 minutes de pause -> Retour à l'étude
                    alert("⏰ La pause est finie ! Prêt pour une nouvelle session de 25 minutes ?");
                    estEnPause = false;
                    secondesRestantes = 25 * 60;
                    if (etatSessionPomodoro) {
                        etatSessionPomodoro.textContent = "Session d'étude";
                        etatSessionPomodoro.style.backgroundColor = "#fef3c7";
                        etatSessionPomodoro.style.color = "#b45309";
                    }
                }
                actualiserAffichageChrono();
            }
        }, 1000);
    });
}

if (btnPauseChrono) {
    btnPauseChrono.addEventListener("click", function() {
        clearInterval(intervalleChrono);
        intervalleChrono = null;
    });
}

if (btnResetChrono) {
    btnResetChrono.addEventListener("click", function() {
        clearInterval(intervalleChrono);
        intervalleChrono = null;
        estEnPause = false;
        secondesRestantes = 25 * 60;
        if (etatSessionPomodoro) {
            etatSessionPomodoro.textContent = "Session d'étude";
            etatSessionPomodoro.style.backgroundColor = "#fef3c7";
            etatSessionPomodoro.style.color = "#b45309";
        }
        actualiserAffichageChrono();
    });
}

actualiserAffichageChrono();
// =========================================================
// 11. FLASHCARDS INTERACTIVES & PARTAGE WHATSAPP / QR CODE
// =========================================================
const listeFlashcards = [
    {
        matiere: "Splanchnologie Thoracique",
        recto: "Quelles sont les limites du médiastin ?",
        verso: "En avant : le sternum. En arrière : le rachis thoracique (T1–T12). Latéralement : les plèvres médiastinales. En bas : le diaphragme."
    },
    {
        matiere: "Physiologie",
        recto: "Quelle est la formule de la Pression Artérielle (PA) ?",
        verso: "PA = Débit Cardiaque (DC) × Résistances Périphériques Totales (RPT), avec DC = Fréquence Cardiaque × Volume d'Éjection Systolique."
    },
    {
        matiere: "Sémiologie",
        recto: "Quels sont les 4 temps de l'examen physique clinique ?",
        verso: "1. Inspection — 2. Palpation — 3. Percussion — 4. Auscultation."
    },
    {
        matiere: "Pathologie Tropicale",
        recto: "Quels sont les 3 signes de la triade méningée ?",
        verso: "1. Céphalées intenses — 2. Vomissements en jet (sans effort) — 3. Raideur de nuque (signes de Kernig et Brudzinski)."
    },
    {
        matiere: "Biochimie",
        recto: "Quel est le rôle principal de l'enzyme Héxokinase / Glucokinase ?",
        verso: "Elle catalyse la première étape de la glycolyse : la phosphorylation du Glucose en Glucose-6-Phosphate (consomme 1 ATP)."
    },
    {
        matiere: "Ostéologie",
        recto: "Quels nerfs sont directement exposés lors d'une fracture de l'humérus ?",
        verso: "Col chirurgical : nerf axillaire. Diaphyse (sillon radial) : nerf radial. Épicondyle médial : nerf ulnaire."
    }
];

let indexFlashcard = 0;
const carteFlashcard = document.getElementById("carteFlashcard");
const badgeFlashcard = document.getElementById("badgeFlashcard");
const questionFlashcard = document.getElementById("questionFlashcard");
const reponseFlashcard = document.getElementById("reponseFlashcard");
const compteurFlashcard = document.getElementById("compteurFlashcard");
const btnFlashcardPrec = document.getElementById("btnFlashcardPrec");
const btnFlashcardSuiv = document.getElementById("btnFlashcardSuiv");

function afficherFlashcard() {
    if (!carteFlashcard || !questionFlashcard) return;
    carteFlashcard.classList.remove("retournee");

    const fc = listeFlashcards[indexFlashcard];
    if (badgeFlashcard) badgeFlashcard.textContent = fc.matiere;
    questionFlashcard.textContent = fc.recto;
    if (reponseFlashcard) reponseFlashcard.textContent = fc.verso;
    if (compteurFlashcard) compteurFlashcard.textContent = (indexFlashcard + 1) + " / " + listeFlashcards.length;
}

if (carteFlashcard) {
    carteFlashcard.addEventListener("click", function() {
        carteFlashcard.classList.toggle("retournee");
    });
}

if (btnFlashcardPrec) {
    btnFlashcardPrec.addEventListener("click", function() {
        indexFlashcard = (indexFlashcard - 1 + listeFlashcards.length) % listeFlashcards.length;
        afficherFlashcard();
    });
}

if (btnFlashcardSuiv) {
    btnFlashcardSuiv.addEventListener("click", function() {
        indexFlashcard = (indexFlashcard + 1) % listeFlashcards.length;
        afficherFlashcard();
    });
}

afficherFlashcard();

// Génération automatique du QR Code officiel + Partage WhatsApp
const imageQrCode = document.getElementById("imageQrCodeMedmola");
const btnPartagerWhatsApp = document.getElementById("btnPartagerWhatsApp");
const lienOfficielSite = window.location.href.startsWith("http")
    ? window.location.href.split("#")[0]
    :"https://jeanmolambo.github.io/MEDMOLA-UNIKIN/";

if (imageQrCode) {
    imageQrCode.src = "https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=" + encodeURIComponent(lienOfficielSite);
}

if (btnPartagerWhatsApp) {
    btnPartagerWhatsApp.addEventListener("click", function() {
        const message = "🩺 *MEDMOLA — Faculté de Médecine UNIKIN* 🇨🇩\n\nAccédez gratuitement aux syllabus PDF, vidéos de cours, flashcards, QCM corrigés et calculateurs médicaux (installable sur téléphone) :\n👉 " + lienOfficielSite;
        const urlWhatsApp = "https://wa.me/?text=" + encodeURIComponent(message);
        window.open(urlWhatsApp, "_blank");
    });
}


// Navigation entre onglets
function changerOnglet(event, idOnglet) {
  document.querySelectorAll('.tab-content').forEach(el => el.style.display = 'none');
  document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
  document.getElementById(idOnglet).style.display = 'block';
  event.currentTarget.classList.add('active');
}

// Affichage dynamique des formulaires médicaux
function afficherChampsFormule() {
  const choix = document.getElementById('select-formule').value;
  document.querySelectorAll('.formule-box').forEach(box => box.style.display = 'none');
  document.getElementById('form-' + choix).style.display = 'block';
  document.getElementById('med-resultat').innerHTML = 'Entrez les valeurs ci-dessus.';
}

// 1. Calcul IMC
function calculerIMC() {
  const poids = parseFloat(document.getElementById('imc-poids').value);
  const tailleCm = parseFloat(document.getElementById('imc-taille').value);
  if (!poids || !tailleCm) return afficherErreurMed();
  
  const tailleM = tailleCm / 100;
  const imc = poids / (tailleM * tailleM);
  let statut = '';
  if (imc < 18.5) statut = 'Insuffisance pondérale';
  else if (imc < 25) statut = 'Corpulence normale';
  else if (imc < 30) statut = 'Surpoids';
  else statut = 'Obésité';

  document.getElementById('med-resultat').innerHTML = 
    `<strong>IMC : ${imc.toFixed(1)} kg/m²</strong><br>Statut : ${statut}`;
}

// 2. Score de Glasgow
function calculerGlasgow() {
  const y = parseInt(document.getElementById('gcs-y').value);
  const v = parseInt(document.getElementById('gcs-v').value);
  const m = parseInt(document.getElementById('gcs-m').value);
  const total = y + v + m;

  let etat = '';
  if (total === 15) etat = 'Conscience normale';
  else if (total >= 13) etat = 'Traumatisme crânien léger';
  else if (total >= 9) etat = 'Traumatisme crânien modéré';
  else etat = 'Coma / Traumatisme sévère (≤ 8)';

  document.getElementById('med-resultat').innerHTML = 
    `<strong>Score GCS : ${total} / 15</strong> (Y${y} V${v} M${m})<br>Évaluation : ${etat}`;
}

// 3. Posologie Pédiatrique
function calculerPediatrie() {
  const poids = parseFloat(document.getElementById('ped-poids').value);
  const doseKg = parseFloat(document.getElementById('ped-dose').value);
  const prises = parseInt(document.getElementById('ped-prises').value);
  const conc = parseFloat(document.getElementById('ped-conc').value);
  if (!poids || !doseKg) return afficherErreurMed();

  const doseTotaleJour = poids * doseKg;
  const doseParPrise = doseTotaleJour / prises;
  let texteSirop = '';

  if (conc && conc > 0) {
    const mlParPrise = (doseParPrise * 5) / conc;
    texteSirop = `<br>Volume sirop : <strong>${mlParPrise.toFixed(1)} mL</strong> par prise`;
  }

  document.getElementById('med-resultat').innerHTML = 
    `<strong>Dose totale : ${doseTotaleJour.toFixed(1)} mg/jour</strong><br>` +
    `Soit <strong>${doseParPrise.toFixed(1)} mg</strong> par prise (${prises}x/j)` + texteSirop;
}

// 4. Calcul Cockcroft-Gault
function calculerCockcroft() {
  const k = parseFloat(document.getElementById('cg-sexe').value);
  const age = parseFloat(document.getElementById('cg-age').value);
  const poids = parseFloat(document.getElementById('cg-poids').value);
  const creat = parseFloat(document.getElementById('cg-creat').value);
  if (!age || !poids || !creat) return afficherErreurMed();

  const clairance = ((140 - age) * poids * k) / creat;
  document.getElementById('med-resultat').innerHTML = 
    `<strong>Clairance : ${clairance.toFixed(1)} mL/min</strong><br><small>Formule de Cockcroft-Gault</small>`;
}

// 5. Conversion Créatinine
function calculerConvCreat() {
  const val = parseFloat(document.getElementById('creat-val').value);
  const sens = document.getElementById('creat-sens').value;
  if (!val) return afficherErreurMed();

  if (sens === 'mg_to_umol') {
    const umol = val * 88.4;
    document.getElementById('med-resultat').innerHTML = `<strong>${val} mg/dL = ${umol.toFixed(1)} µmol/L</strong>`;
  } else {
    const mg = val / 88.4;
    document.getElementById('med-resultat').innerHTML = `<strong>${val} µmol/L = ${mg.toFixed(2)} mg/dL</strong>`;
  }
}

// 6. Calcul Débit Perfusion
function calculerPerfusion() {
  const vol = parseFloat(document.getElementById('perf-vol').value);
  const heures = parseFloat(document.getElementById('perf-temps').value);
  const calibre = parseFloat(document.getElementById('perf-calibre').value);
  if (!vol || !heures) return afficherErreurMed();

  const gouttesMin = (vol * calibre) / (heures * 60);
  const mlHeure = vol / heures;
  document.getElementById('med-resultat').innerHTML = 
    `<strong>Débit : ${Math.round(gouttesMin)} gouttes/min</strong><br>Soit ${mlHeure.toFixed(1)} mL/heure`;
}

// 7. Conversion Température
function calculerTemp() {
  const val = parseFloat(document.getElementById('temp-val').value);
  const sens = document.getElementById('temp-sens').value;
  if (isNaN(val)) return afficherErreurMed();

  if (sens === 'c_to_f') {
    const f = (val * 9/5) + 32;
    document.getElementById('med-resultat').innerHTML = `<strong>${val} °C = ${f.toFixed(1)} °F</strong>`;
  } else {
    const c = (val - 32) * 5/9;
    document.getElementById('med-resultat').innerHTML = `<strong>${val} °F = ${c.toFixed(1)} °C</strong>`;
  }
}

function afficherErreurMed() {
  document.getElementById('med-resultat').innerHTML = 'Veuillez remplir tous les champs obligatoires.';
}

// Logique Calculatrice Scientifique
const ecran = document.getElementById('calc-ecran');
function ajouterCaractere(val) { if (ecran) ecran.value += val; }
function ajouterFonction(func) { if (ecran) ecran.value += func; }
function effacerTout() { if (ecran) ecran.value = ''; }
function supprimerDernier() { if (ecran) ecran.value = ecran.value.slice(0, -1); }
function calculerResultat() {
  if (!ecran) return;
  try {
    const res = Function('"use strict";return (' + ecran.value + ')')();
    ecran.value = Number.isFinite(res) ? res : 'Erreur';
  } catch (e) { ecran.value = 'Erreur'; }
}

// === CONNEXION SUPABASE MEDMOLA ===
const SUPABASE_URL = 'https://lmmbdlhrgqblpsbfkrft.supabase.co';
const SUPABASE_KEY = 'sb_publishable_neDV5FTwWxBM7hSXJyJbmw_E4jOwUjs';

const HEADERS = {
  'apikey': SUPABASE_KEY,
  'Content-Type': 'application/json',
  'Prefer': 'return=representation'
};
if (SUPABASE_KEY.startsWith('eyJ')) {
  HEADERS['Authorization'] = 'Bearer ' + SUPABASE_KEY;
}

const utilisateurActuel = JSON.parse(localStorage.getItem('medmola_user'));

document.addEventListener('DOMContentLoaded', async () => {
  if (!utilisateurActuel) return;

  const elIdentite = document.getElementById('user-identite');
  const elAvatar = document.getElementById('user-avatar');
  if (elIdentite) elIdentite.innerText = `${utilisateurActuel.nom} ${utilisateurActuel.prenom} (${utilisateurActuel.promotion})`;
  if (elAvatar) elAvatar.src = utilisateurActuel.photo_url || 'images/unikin.png';

  try {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/etudiants?telephone=eq.${encodeURIComponent(utilisateurActuel.telephone)}&select=*`, {
      headers: HEADERS,
      cache: 'no-store'
    });
    const profil = await res.json();
    if (Array.isArray(profil) && profil.length > 0) {
      localStorage.setItem('medmola_user', JSON.stringify(profil[0]));
      if (profil[0].role === 'admin') {
        const btnAdmin = document.getElementById('btn-ouvrir-admin');
        if (btnAdmin) btnAdmin.style.display = 'inline-block';
      }
    }
  } catch (e) {
    if (utilisateurActuel.role === 'admin') {
      const btnAdmin = document.getElementById('btn-ouvrir-admin');
      if (btnAdmin) btnAdmin.style.display = 'inline-block';
    }
  }

  chargerActualites();
  chargerElementsSupa();
  signalerPresence();
  setInterval(signalerPresence, 30000);
});

async function signalerPresence() {
  if (!utilisateurActuel || !utilisateurActuel.telephone) return;
  await fetch(`${SUPABASE_URL}/rest/v1/etudiants?telephone=eq.${encodeURIComponent(utilisateurActuel.telephone)}`, {
    method: 'PATCH',
    headers: HEADERS,
    body: JSON.stringify({ derniere_activite: new Date().toISOString() })
  });
}

function deconnexion() {
  localStorage.removeItem('medmola_user');
  window.location.href = 'inscription.html';
}

// 1. CHARGER LES ACTUALITÉS (PUBLIC + LISTE SUPPRESSION ADMIN)
async function chargerActualites() {
  const box = document.getElementById('liste-actualites');
  const adminBox = document.getElementById('admin-liste-actus');
  if (!box) return;

  try {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/actualites?select=*&order=created_at.desc`, {
      headers: HEADERS,
      cache: 'no-store'
    });
    const data = await res.json();

    if (!Array.isArray(data) || data.length === 0) {
      box.innerHTML = "<p>Aucune actualité publiée.</p>";
      if (adminBox) adminBox.innerHTML = "<p>Aucune actualité.</p>";
      return;
    }

    // Affichage pour tous les étudiants
    box.innerHTML = data.map(a => `
      <div style="margin-bottom:10px; border-bottom:1px solid #cbd5e1; padding-bottom:8px;">
        <strong style="color:#0284c7; font-size:16px;">${a.titre}</strong>
        <p style="margin:4px 0; color:#1e293b;">${a.contenu}</p>
      </div>
    `).join('');

    // Affichage avec bouton Supprimer dans l'Espace Admin
    if (adminBox) {
      adminBox.innerHTML = data.map(a => `
        <div style="display:flex; justify-content:space-between; align-items:center; padding:6px; border-bottom:1px solid #e2e8f0;">
          <span style="font-size:13px;"><strong>${a.titre}</strong></span>
          <button onclick="supprimerActualite('${a.id}')" style="background:#ef4444; color:white; border:none; padding:4px 8px; border-radius:4px; cursor:pointer; font-size:12px;">Supprimer</button>
        </div>
      `).join('');
    }
  } catch (err) {
    box.innerHTML = "<p style='color:red;'>Erreur de chargement des actualités.</p>";
  }
}

// 2. CHARGER LES ÉLÉMENTS (PDF, PHOTOS, VIDÉOS + LISTE SUPPRESSION ADMIN)
async function chargerElementsSupa() {
  const adminCoursBox = document.getElementById('admin-liste-cours');
  try {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/elements_cours?select=*&order=created_at.desc`, {
      headers: HEADERS,
      cache: 'no-store'
    });
    const data = await res.json();

    const ancienBloc = document.getElementById('bloc-nouveaux-cours');
    if (ancienBloc) ancienBloc.remove();

    if (!Array.isArray(data) || data.length === 0) {
      if (adminCoursBox) adminCoursBox.innerHTML = "<p>Aucun élément ajouté.</p>";
      return;
    }

    // Affichage adapté selon le type (Image, Vidéo ou PDF)
    const htmlSupa = data.map(c => {
      let apercu = `<a href="${c.lien_pdf}" target="_blank" style="color:#0284c7; font-weight:bold;">📄 Ouvrir le document</a>`;
      if (c.type_fichier === 'image') {
        apercu = `<div style="margin-top:8px;"><img src="${c.lien_pdf}" alt="${c.titre}" style="max-width:100%; max-height:300px; border-radius:6px; border:1px solid #cbd5e1;"></div>`;
      } else if (c.type_fichier === 'video') {
        apercu = `<div style="margin-top:8px;"><video src="${c.lien_pdf}" controls style="max-width:100%; max-height:320px; border-radius:6px; background:black;"></video></div>`;
      }

      return `
        <div style="padding:12px; background:#f0f9ff; color:#0f172a; margin:10px 0; border-radius:8px; border-left:4px solid #0284c7;">
          <div><strong>${c.titre}</strong> <span style="background:#0284c7; color:white; padding:2px 6px; border-radius:4px; font-size:12px;">${c.categorie}</span></div>
          ${apercu}
        </div>
      `;
    }).join('');

    const secActu = document.getElementById('section-actualites');
    if (secActu) {
      secActu.insertAdjacentHTML('afterend', `<section id="bloc-nouveaux-cours" style="max-width:1100px; margin:15px auto; padding:15px; background:white; color:#1e293b; border-radius:8px;"><h3>🆕 Cours, Schémas & Vidéos ajoutés</h3>${htmlSupa}</section>`);
    }

    // Affichage avec bouton Supprimer dans l'Espace Admin
    if (adminCoursBox) {
      adminCoursBox.innerHTML = data.map(c => `
        <div style="display:flex; justify-content:space-between; align-items:center; padding:6px; border-bottom:1px solid #e2e8f0;">
          <span style="font-size:13px;"><strong>${c.titre}</strong> (${c.categorie})</span>
          <button onclick="supprimerElement('${c.id}')" style="background:#ef4444; color:white; border:none; padding:4px 8px; border-radius:4px; cursor:pointer; font-size:12px;">Supprimer</button>
        </div>
      `).join('');
    }
  } catch (err) {
    console.error("Erreur cours :", err);
  }
}

function basculerAdmin() {
  const panel = document.getElementById('admin-panel');
  if (!panel) return;
  const visible = panel.style.display === 'block';
  panel.style.display = visible ? 'none' : 'block';
  if (!visible) {
    chargerListeEtudiantsAdmin();
    chargerActualites();
    chargerElementsSupa();
  }
}

// 3. PUBLIER & SUPPRIMER UNE ACTUALITÉ
async function publierActualite() {
  const titre = document.getElementById('admin-actu-titre').value.trim();
  const contenu = document.getElementById('admin-actu-contenu').value.trim();
  if (!titre || !contenu) return alert("Remplis le titre et le contenu.");

  const res = await fetch(`${SUPABASE_URL}/rest/v1/actualites`, {
    method: 'POST',
    headers: HEADERS,
    body: JSON.stringify({ titre, contenu })
  });

  if (!res.ok) return alert("Erreur lors de la publication.");
  document.getElementById('admin-actu-titre').value = '';
  document.getElementById('admin-actu-contenu').value = '';
  await chargerActualites();
  alert("Actualité publiée avec succès !");
}

async function supprimerActualite(id) {
  if (!confirm("Voulez-vous vraiment supprimer cette actualité ?")) return;
  await fetch(`${SUPABASE_URL}/rest/v1/actualites?id=eq.${id}`, {
    method: 'DELETE',
    headers: HEADERS
  });
  await chargerActualites();
}

// 4. AJOUTER (FICHIER OU LIEN) & SUPPRIMER UN ÉLÉMENT
async function ajouterElement() {
  const titre = document.getElementById('admin-elem-titre').value.trim();
  const categorie = document.getElementById('admin-elem-cat').value;
  const fichierInput = document.getElementById('admin-elem-fichier');
  const fichier = fichierInput.files[0];
  let lien_pdf = document.getElementById('admin-elem-lien').value.trim();
  let type_fichier = 'pdf';

  if (!titre) return alert("Écris le titre de l'élément.");
  if (!fichier && !lien_pdf) return alert("Choisis un fichier sur ton appareil ou colle un lien.");

  const btn = document.getElementById('btn-ajouter-elem');
  btn.disabled = true;
  btn.innerText = "Envoi en cours... Patienter";

  try {
    // Si un fichier (PDF, Photo, Vidéo) est choisi, l'envoyer sur Supabase Storage
    if (fichier) {
      if (fichier.type.startsWith('image/')) type_fichier = 'image';
      else if (fichier.type.startsWith('video/')) type_fichier = 'video';
      else type_fichier = 'pdf';

      const nomPropre = Date.now() + '_' + fichier.name.replace(/[^a-zA-Z0-9.\-_]/g, '_');
      const uploadHeaders = { 'apikey': SUPABASE_KEY, 'Content-Type': fichier.type };
      if (SUPABASE_KEY.startsWith('eyJ')) uploadHeaders['Authorization'] = 'Bearer ' + SUPABASE_KEY;

      const upRes = await fetch(`${SUPABASE_URL}/storage/v1/object/fichiers_medmola/${nomPropre}`, {
        method: 'POST',
        headers: uploadHeaders,
        body: fichier
      });

      if (!upRes.ok) {
        const errData = await upRes.json();
        throw new Error(errData.message || "Échec de l'envoi du fichier (vérifie le bucket fichiers_medmola)");
      }

      lien_pdf = `${SUPABASE_URL}/storage/v1/object/public/fichiers_medmola/${nomPropre}`;
    }

    const res = await fetch(`${SUPABASE_URL}/rest/v1/elements_cours`, {
      method: 'POST',
      headers: HEADERS,
      body: JSON.stringify({ titre, categorie, lien_pdf, type_fichier })
    });

    if (!res.ok) throw new Error("Erreur lors de l'enregistrement dans la base.");
document.getElementById('admin-elem-titre').value = '';
document.getElementById('admin-elem-lien').value = '';
fichierInput.value = '';
await chargerElementsSupa();
alert("Élément publié avec succès !");
} catch (err) {
alert("Erreur : " + err.message);
} finally {
btn.disabled = false;
btn.innerText = "Publier l'élément";
}
}
async function supprimerElement(id) {
if (!confirm("Voulez-vous vraiment supprimer cet élément ?")) return;
await fetch(`${SUPABASE_URL}/rest/v1/elements_cours?id=eq.${id}`, {
method: 'DELETE',
headers: HEADERS
});
await chargerElementsSupa();
}
// 5. LISTE DES ÉTUDIANTS INSCRITS & EN LIGNE
async function chargerListeEtudiantsAdmin() {
const listeDiv = document.getElementById('admin-liste-etudiants');
if (!listeDiv) return;
listeDiv.innerHTML = "Chargement de la liste...";
try {
const res = await fetch(`${SUPABASE_URL}/rest/v1/etudiants?select=*&order=nom.asc`, {
headers: HEADERS,
cache: 'no-store'
});
const data = await res.json();
if (!Array.isArray(data)) return;
const maintenant = new Date();
let enLigne = 0;
listeDiv.innerHTML = data.map(e => {
const actif = e.derniere_activite && (maintenant - new Date(e.derniere_activite)) < 120000;
if (actif) enLigne++;
return `<div style="display:flex; justify-content:space-between; padding:8px; border-bottom:1px solid #e2e8f0; color:#1e293b;"> <span>${actif ? '🟢' : '⚪'} <strong>${e.nom} ${e.prenom}</strong> (${e.promotion}) — ${e.telephone}</span> <small>${actif ? 'En ligne' : 'Hors ligne'}</small> </div>`;
}).join('');
document.getElementById('total-inscrits').innerText = data.length;
document.getElementById('total-en-ligne').innerText = enLigne;
} catch (err) {
listeDiv.innerHTML = "Erreur réseau.";
}
}
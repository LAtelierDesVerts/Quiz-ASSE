// Questions supplémentaires : [niveau (0 à 3), question, [réponses], index de la bonne réponse, explication]
// Pour en ajouter : copie une ligne, change le texte. La bonne réponse est toujours en premier (elle est mélangée au jeu).
window.EXTRA=[
// Niveau 0 : Remplaçant
[0,"Quelle est la couleur principale du maillot des Verts ?",["Vert","Rouge","Bleu","Jaune"],0,"Le vert, associé au blanc, est la couleur du club."],
[0,"Dans quelle région se trouve Saint-Étienne ?",["Auvergne-Rhône-Alpes","Occitanie","Bretagne","Grand Est"],0,"Saint-Étienne est dans la Loire, en Auvergne-Rhône-Alpes."],
[0,"Dans quel département se trouve Saint-Étienne ?",["La Loire","Le Rhône","L'Isère","Le Puy-de-Dôme"],0,"C'est la préfecture de la Loire."],
[0,"Que signifie ASSE ?",["Association Sportive de Saint-Étienne","Athlétic Stéphanois Sport Européen","Association des Supporters de Saint-Étienne","Amicale Sportive Stéphanoise"],0,"ASSE : Association Sportive de Saint-Étienne."],
[0,"Quel groupe de supporters est célèbre à Saint-Étienne ?",["Les Magic Fans","Les Boulogne Boys","Les Bad Gones","Le Commando Ultra"],0,"Les Magic Fans animent le Chaudron."],
[0,"Quelle est la capacité approximative du stade Geoffroy-Guichard ?",["42 000 places","20 000 places","60 000 places","80 000 places"],0,"Environ 42 000 places."],
[0,"À quel poste jouait Michel Platini ?",["Milieu offensif","Gardien","Défenseur central","Ailier gauche"],0,"Meneur de jeu, il a inscrit des buts décisifs."],
// Niveau 1 : Titulaire
[1,"Quel ancien Vert est devenu un célèbre consultant à la télé et à la radio ?",["Jean-Michel Larqué","Dominique Rocheteau","Oswaldo Piazza","Hervé Revelli"],0,"Jean-Michel Larqué est une voix connue du football français."],
[1,"De quelle nationalité est Oswaldo Piazza, défenseur de l'ASSE dans les années 70 ?",["Argentine","Brésilienne","Uruguayenne","Chilienne"],0,"Il était l'un des piliers de la défense des Verts."],
[1,"Quel ancien joueur de l'ASSE a dirigé l'équipe de France à l'Euro 2004 ?",["Jacques Santini","Robert Herbin","Gérard Houllier","Aimé Jacquet"],0,"Jacques Santini est passé par les Verts comme joueur."],
[1,"De quelle nationalité est Johnny Rep, ancien attaquant de l'ASSE ?",["Néerlandaise","Belge","Allemande","Danoise"],0,"Il a joué à Saint-Étienne à la fin des années 70."],
[1,"Combien de Ballons d'Or Michel Platini a-t-il remportés ?",["3","1","2","5"],0,"Trois d'affilée, de 1983 à 1985."],
[1,"En quelle année l'ASSE gagne-t-elle sa première Coupe de France ?",["1962","1957","1968","1974"],0,"Premier trophée national en coupe en 1962."],
[1,"Quel entraîneur mène l'ASSE à son titre de champion de 1957 ?",["Jean Snella","Robert Herbin","Christophe Galtier","Albert Batteux"],0,"Jean Snella est l'un des pères du club moderne."],
[1,"Combien de titres de champion d'affilée l'ASSE enchaîne-t-elle de 1967 à 1970 ?",["4","2","3","5"],0,"Quatre titres consécutifs."],
// Niveau 2 : Capitaine
[2,"De quelle nationalité était le gardien Ivan Ćurković, titulaire en 1976 ?",["Yougoslave","Polonaise","Argentine","Suédoise"],0,"Il a défendu les buts des Verts pendant l'épopée européenne."],
[2,"Quelle saison voit l'ASSE être reléguée après l'affaire de la caisse noire ?",["1983-84","1981-82","1986-87","1990-91"],0,"Après le scandale de 1982, le club chute."],
[2,"Quel club bat l'ASSE en finale de la Coupe de France 2020 ?",["Le PSG","L'OL","Le LOSC","L'AS Monaco"],0,"Le PSG s'impose 1-0, à huis clos."],
[2,"Contre quel club l'ASSE perd-elle le barrage de maintien en 2022 ?",["Auxerre","Rodez","Metz","Troyes"],0,"Les Verts descendent en Ligue 2."],
[2,"Contre quel club l'ASSE gagne-t-elle les barrages d'accession en 2024 ?",["Metz","Rodez","Auxerre","Bordeaux"],0,"Victoire 4-3 sur l'ensemble des deux matches."],
// Niveau 3 : Légende
[3,"Quel Vert algérien a rejoint l'équipe du FLN en 1958 avant de revenir à l'ASSE ?",["Rachid Mekhloufi","Salif Keita","Oswaldo Piazza","Hervé Revelli"],0,"Un destin hors du commun, devenu légende du club."],
[3,"Dans quel stade se joue la finale de la Coupe de la Ligue 2013 ?",["Le Stade de France","Le Parc des Princes","Gerland","Le Vélodrome"],0,"Les Verts y soulèvent leur premier trophée depuis 1981."]
];

// ===== Vague 2 : questions rédigées à la main =====
EXTRA.push(
[0,"Comment appelle-t-on les habitants de Saint-Étienne ?",["Les Stéphanois","Les Saint-Étiennois","Les Foréziens","Les Ligériens"],0,"Les Stéphanois, d'où le nom du club à ses débuts."],
[0,"De quoi Saint-Étienne est-elle « Ville UNESCO » ?",["Du design","De la gastronomie","Du cinéma","De la musique"],0,"Elle a rejoint le réseau des villes créatives UNESCO en 2010."],
[0,"Quel massif naturel se trouve près de Saint-Étienne ?",["Le Pilat","Les Vosges","Le Jura","Les Pyrénées"],0,"Le Parc naturel régional du Pilat est tout proche."],
[1,"Quelle enseigne de supermarchés est née à Saint-Étienne ?",["Casino","Carrefour","Auchan","Intermarché"],0,"Casino a été fondée par Geoffroy Guichard."],
[1,"Quelle entreprise stéphanoise était célèbre pour ses armes et ses cycles ?",["Manufrance","Peugeot","Citroën","Renault"],0,"Manufrance a marqué l'histoire industrielle de la ville."],
[1,"Quelle industrie textile a fait la renommée de Saint-Étienne ?",["La rubanerie","La soie de Lyon","Le denim","La dentelle de Calais"],0,"Saint-Étienne était la capitale du ruban."],
[1,"Dans quel club Michel Platini part-il après l'ASSE en 1982 ?",["La Juventus","Le PSG","Le Real Madrid","L'AC Milan"],0,"Il y remporte trois Ballons d'Or."],
[1,"Dans quelle ville est né Michel Platini ?",["Joeuf","Nancy","Metz","Saint-Étienne"],0,"Il est né à Joeuf, en Lorraine."],
[1,"En quelle année le stade Geoffroy-Guichard a-t-il été inauguré ?",["1931","1919","1946","1960"],0,"L'un des plus anciens stades de première division."],
[1,"Quel grand tournoi mondial a accueilli des matchs à Saint-Étienne en 1998 ?",["La Coupe du monde","Les Jeux olympiques","La Coupe des confédérations","La Ligue des champions"],0,"Le stade était l'une des villes hôtes."],
[1,"Quel Euro a aussi accueilli des matchs à Saint-Étienne en 2016 ?",["L'Euro 2016","L'Euro 2012","L'Euro 2020","L'Euro 2008"],0,"Saint-Étienne était ville hôte de l'Euro en France."],
[1,"Comment s'appelle le centre d'entraînement de l'ASSE ?",["L'Étrat","Clairefontaine","La Commanderie","La Jonelière"],0,"Le centre de l'Étrat est le cœur de la formation des Verts."],
[1,"Quel nom porte le derby entre l'ASSE et l'OL ?",["Le derby rhônalpin","Le Classique","Le derby de la Loire","Le choc du Nord"],0,"Un duel qui oppose Saint-Étienne à Lyon depuis des décennies."],
[1,"Quel défenseur emblématique a été longtemps capitaine des Verts ?",["Loïc Perrin","Laurent Blanc","Bixente Lizarazu","Mamadou Sakho"],0,"Il est resté fidèle au club pendant l'essentiel de sa carrière."],
[1,"Quel attaquant gabonais a joué à l'ASSE avant de rejoindre Dortmund ?",["Pierre-Emerick Aubameyang","Samuel Eto'o","Didier Drogba","Sadio Mané"],0,"Il a brillé à Saint-Étienne avant son transfert en Allemagne."],
[2,"Combien de buts Michel Platini a-t-il inscrits à l'Euro 1984 ?",["9","5","7","12"],0,"Un record pour un Euro, en 5 matches."],
[2,"Qui entraînait l'ASSE à la finale de Coupe de France 2020 ?",["Claude Puel","Christophe Galtier","Pascal Dupraz","Ghislain Printant"],0,"Claude Puel a mené les Verts à cette finale."],
[2,"Quel entraîneur a dirigé l'ASSE de 2009 à 2017 ?",["Christophe Galtier","Claude Puel","Alain Perrin","Laurent Roussey"],0,"Il a aussi gagné la Coupe de la Ligue 2013."],
[2,"Quel défenseur formé à l'ASSE a rejoint Arsenal en 2019 ?",["William Saliba","Dayot Upamecano","Raphaël Varane","Ibrahima Konaté"],0,"Il a ensuite connu une grande carrière à Arsenal."],
[2,"Quel défenseur a quitté l'ASSE pour Leicester en 2020 ?",["Wesley Fofana","William Saliba","Kurt Zouma","Mamadou Sakho"],0,"Il est ensuite passé par Chelsea."],
[2,"Quel défenseur de l'ASSE est parti pour Chelsea en 2014 ?",["Kurt Zouma","Wesley Fofana","Loïc Perrin","William Saliba"],0,"Il a quitté Saint-Étienne pour la Premier League."],
[2,"Quel milieu champion du monde 2018 a joué à l'ASSE avant le PSG ?",["Blaise Matuidi","N'Golo Kanté","Paul Pogba","Steven Nzonzi"],0,"Il est passé par Saint-Étienne en début de carrière."],
[2,"Vers quel club Dimitri Payet quitte-t-il l'ASSE en 2011 ?",["Le LOSC","L'OM","L'OL","Le PSG"],0,"Il y reste deux saisons avant de partir pour Marseille."],
[2,"Quel joueur a d'abord porté le maillot vert avant de devenir l'entraîneur de l'âge d'or ?",["Robert Herbin","Jean Snella","Albert Batteux","Michel Hidalgo"],0,"Il a connu les titres comme joueur, puis comme entraîneur."],
[3,"Contre quel club l'ASSE gagne-t-elle la Coupe de France 1977 ?",["Reims","Lens","Monaco","Nantes"],0,"C'est la dernière Coupe de France du club à ce jour."]
);

// ===== Vague 3 : questions générées à partir des palmarès (années vérifiées) =====
(function(){
const T=[1957,1964,1967,1968,1969,1970,1974,1975,1976,1981],C=[1962,1968,1970,1974,1975,1977],OFF=[-3,3,-5,5,-6,6,-7,7,-9,9];
const near=(y,ex)=>OFF.map(o=>y+o).filter(v=>v>1945&&v<1990&&!ex.includes(v)).slice(0,3).map(String);
T.forEach(y=>EXTRA.push([y<1970?1:2,"Parmi ces années, laquelle est un titre de champion de France de l'ASSE ?",[""+y,...near(y,T)],0,"Titres de l'ASSE : "+T.join(", ")+"."]));
C.forEach(y=>EXTRA.push([2,"Parmi ces années, laquelle est une victoire de l'ASSE en Coupe de France ?",[""+y,...near(y,C)],0,"Coupes de France : "+C.join(", ")+"."]));
[1958,1960,1965,1971,1972,1973,1977,1978,1979,1980,1982,1983].concat(T).forEach(y=>EXTRA.push([T.includes(y)?1:2,"L'ASSE a-t-elle été championne de France en "+y+" ?",T.includes(y)?["Oui","Non"]:["Non","Oui"],0,"Titres de l'ASSE : "+T.join(", ")+"."]));
[1963,1964,1965,1966,1969,1971,1972,1973,1976,1978,1979,1980,1981,1982].concat(C).forEach(y=>EXTRA.push([C.includes(y)?2:3,"L'ASSE a-t-elle gagné la Coupe de France en "+y+" ?",C.includes(y)?["Oui","Non"]:["Non","Oui"],0,"Coupes de France : "+C.join(", ")+"."]));
const P=["La Coupe de France","Le championnat de France","La Coupe de la Ligue","La Coupe UEFA"];
[[1962,0],[1964,1],[1969,1],[1976,1],[1977,0],[2013,2]].forEach(([y,k])=>EXTRA.push([2,"Quel trophée l'ASSE a-t-elle remporté en "+y+" ?",[P[k],...P.filter((_,j)=>j!=k).slice(0,3)],0,"Un trophée de plus au palmarès des Verts."]));
})();

// ===== Vague 4 : questions tirées de Wikipédia (faits vérifiés) =====
EXTRA.push(
[0,"Quel autre surnom que « Les Verts » porte l'ASSE ?",["Sainté","Les Canaris","Les Lions","Les Corsaires"],0,"« Sainté » est le surnom affectueux du club et de la ville."],
[1,"Pourquoi l'ASSE joue-t-elle en vert ?",["C'était la couleur de Casino","C'est la couleur de la ville","C'est un hommage à l'Irlande","C'est la couleur de la mine"],0,"Le vert était la couleur principale de Casino, l'entreprise des fondateurs."],
[1,"Quel attaquant arrive à l'ASSE à l'époque du titre de 1967 ?",["Hervé Revelli","Michel Platini","Dominique Rocheteau","Pierre-Emerick Aubameyang"],0,"Il deviendra le meilleur buteur de l'histoire du club."],
[1,"Quel ancien entraîneur de Reims remplace Jean Snella en 1967 ?",["Albert Batteux","Robert Herbin","Michel Hidalgo","Guy Roux"],0,"Il gagne le doublé dès sa première saison."],
[2,"Comment s'appelait le club à sa création en 1919 ?",["Amicale des Employés de la Société des Magasins Casino","Association Sportive Stéphanoise","Stade Forézien Universitaire","Club Sportif de la Loire"],0,"Les fondateurs étaient des employés de Casino."],
[2,"En quelle année le club devient-il professionnel et prend-il son nom actuel ?",["1933","1919","1927","1946"],0,"Il devient l'AS Saint-Étienne en 1933."],
[2,"En quelle année Roger Rocher devient-il président ?",["1961","1957","1967","1972"],0,"Il reste à la tête du club jusqu'à l'affaire de 1982."],
[2,"Contre quel club l'ASSE gagne-t-elle sa première Coupe de France en 1962 ?",["Nancy","Lens","Reims","Bordeaux"],0,"Victoire 1-0 en finale."],
[2,"En quelle saison l'ASSE réalise-t-elle son premier doublé coupe-championnat ?",["1967-68","1969-70","1973-74","1974-75"],0,"Sous Albert Batteux, dès sa première saison."],
[2,"Qui marque l'unique but de la finale de 1976 ?",["Franz Roth","Gerd Müller","Franz Beckenbauer","Uli Hoeneß"],0,"Le Bayern s'impose 1-0 à Hampden Park."],
[2,"Qui est capitaine de l'ASSE lors du titre de 1981 ?",["Michel Platini","Dominique Rocheteau","Jean-Michel Larqué","Oswaldo Piazza"],0,"C'est le dernier titre de champion à ce jour."],
[2,"Quel futur entraîneur légendaire jouait déjà défenseur dans l'équipe championne de 1957 ?",["Robert Herbin","Albert Batteux","Jean Snella","Christophe Galtier"],0,"Il jouait déjà en défense avant de devenir le Sphinx."],
[2,"À quelle place l'ASSE finit-elle la saison 2007-08 ?",["5e","1re","9e","12e"],0,"Elle se qualifie pour la Coupe UEFA."],
[2,"Lequel de ces joueurs fait partie de la génération montante du club vers 2008 ?",["Bafétimbi Gomis","Karim Benzema","Kylian Mbappé","Antoine Griezmann"],0,"Avec Perrin, Matuidi et Payet."],
[2,"Depuis combien de temps l'ASSE n'avait-elle pas gagné de trophée majeur en 2013 ?",["Plus de 30 ans","Environ 10 ans","Environ 20 ans","Moins de 5 ans"],0,"Le dernier remontait au titre de 1981."],
[2,"Quelle place l'ASSE obtient-elle en 2018-19 ?",["4e","2e","7e","10e"],0,"C'est son meilleur classement depuis la remontée."],
[2,"En quelle saison l'ASSE est-elle redescendue en Ligue 2 après sa remontée ?",["2024-25","2022-23","2023-24","2020-21"],0,"Elle n'est restée qu'une saison dans l'élite."],
[2,"Combien de fois l'ASSE a-t-elle gagné le Trophée des champions ?",["5","2","3","7"],0,"En 1957, 1962, 1967, 1968 et 1969."],
[2,"Qui est le meilleur buteur de l'histoire de l'ASSE ?",["Hervé Revelli","Michel Platini","Rachid Mekhloufi","Salif Keïta"],0,"Il compte 304 buts."],
[2,"En quelle année la section féminine de l'ASSE est-elle créée ?",["2009","1999","1989","2015"],0,"Elle s'ajoute alors à la section masculine."],
[3,"Pourquoi le club retire-t-il « Casino » de son nom en 1920 ?",["La Fédération interdit les marques dans les noms de clubs","Casino fait faillite","Le club déménage","Les joueurs le demandent"],0,"Le club garde le sigle ASC."],
[3,"Qui devient président du club en 1927 ?",["Pierre Guichard","Roger Rocher","Roland Romeyer","Bernard Caïazzo"],0,"Il fusionne le club avec le Stade Forézien Universitaire."],
[3,"Quel entraîneur anglais mène l'ASSE en première division pour 1938-39 ?",["Teddy Duckworth","Ignace Tax","Jean Snella","Albert Batteux"],0,"La guerre interrompt cette première saison dans l'élite."],
[3,"Derrière quel club l'ASSE finit-elle deuxième en 1945-46 ?",["Lille","Reims","Marseille","Nice"],0,"Une belle surprise pour la première saison après la guerre."],
[3,"Quel est le premier trophée du club, gagné en 1955 ?",["La Coupe Charles Drago","La Coupe de France","Le Trophée des champions","La Coupe Gambardella"],0,"Sous Jean Snella, qui la gagne encore en 1958."],
[3,"Quel club termine deuxième du championnat 1956-57, quatre points derrière l'ASSE ?",["Lens","Reims","Nice","Lille"],0,"C'est le premier titre de champion des Verts."],
[3,"Quel joueur néerlandais fait partie de l'équipe championne en 1957 ?",["Kees Rijvers","Johnny Rep","Ruud Gullit","Johan Cruyff"],0,"Il joue milieu de terrain avec René Ferrier."],
[3,"Dans quel pays Jean Snella entraîne-t-il entre ses deux passages à l'ASSE ?",["La Suisse","La Belgique","L'Italie","L'Espagne"],0,"Il revient de Servette avant le titre de 1964."],
[3,"Combien de doublés coupe-championnat l'ASSE a-t-elle réalisés ?",["4","2","3","5"],0,"En 1968, 1970, 1974 et 1975."],
[3,"Quel club français avait atteint la finale de la Coupe d'Europe avant l'ASSE, en 1959 ?",["Reims","Nice","Lyon","Marseille"],0,"L'ASSE est le premier club français à y revenir."],
[3,"Quels joueurs manquent des occasions en finale 1976 ?",["Santini, Bathenay et Piazza","Platini, Rocheteau et Larqué","Revelli, Keïta et Larqué","Rep, Roussey et Lopez"],0,"Les Verts touchent aussi les poteaux carrés."],
[3,"Quel club rival Robert Herbin rejoint-il après l'ASSE en 1983 ?",["Lyon","Marseille","Lens","Nice"],0,"Il quitte les Verts en février 1983."],
[3,"Qu'arrive-t-il à Roger Rocher après l'affaire de la caisse noire ?",["Il est emprisonné","Il devient entraîneur","Il part à Lyon","Il rejoint la Fédération"],0,"Il démissionne, puis finit en prison."],
[3,"Quel entraîneur dirige les Verts de 1984 à 1987, après la descente ?",["Henryk Kasperczak","Robert Herbin","Jean Djorkaeff","Christian Sarramagna"],0,"Il est là lors de la remontée de 1986."],
[3,"Quel gardien incarne la remontée en D1 de 1986 ?",["Jean Castaneda","Ivan Ćurković","Stéphane Ruffier","Jessy Moulin"],0,"Il est resté fidèle au club malgré ses difficultés."],
[3,"En quelle année l'ASSE remonte-t-elle en D1 après sa descente de 1996 ?",["1999","1998","2001","2004"],0,"Ce retour est de courte durée."],
[3,"Quel entraîneur gallois, ancien de Liverpool, dirige l'ASSE fin 2000 ?",["John Toshack","Ryan Giggs","Mark Hughes","Gareth Southgate"],0,"Son passage ne dure que quelques semaines."],
[3,"Quel scandale vaut sept points de pénalité à l'ASSE en 2001 ?",["Une affaire de faux passeports","Un match truqué","Une dette fiscale","Des incidents de supporters"],0,"Deux joueurs avaient de faux passeports portugais et grec."],
[3,"De quelle nationalité est le gardien Maksym Levytsky, impliqué en 2001 ?",["Ukrainienne","Russe","Polonaise","Serbe"],0,"Il est suspendu quatre mois, comme Alex Dias."],
[3,"Combien de saisons l'ASSE passe-t-elle en D2 de 2001 à 2004 ?",["3","1","2","5"],0,"Retour en Ligue 1 pour 2004-05."],
[3,"Quel entraîneur ramène l'ASSE en première division en 2004 ?",["Frédéric Antonetti","Élie Baup","Laurent Roussey","Alain Perrin"],0,"Il dirige le club de 2001 à 2004."],
[3,"Quand l'ASSE avait-elle battu l'OL à domicile avant le 3-0 de 2014 ?",["1994","2004","1984","2011"],0,"Vingt ans de disette à Geoffroy-Guichard."],
[3,"Quel entraîneur arrive en décembre 2017 et mène l'ASSE à la 7e place ?",["Jean-Louis Gasset","Óscar García","Julien Sablé","Ghislain Printant"],0,"Il enchaîne 13 matches sans défaite."],
[3,"Quel entraîneur remplace Claude Puel en décembre 2021 ?",["Pascal Dupraz","Laurent Batlles","Olivier Dall'Oglio","Ghislain Printant"],0,"Puel part après une lourde défaite à Rennes."],
[3,"À quelle place l'ASSE finit-elle sa première saison de Ligue 2, en 2022-23 ?",["8e","1re","3e","15e"],0,"C'est aussi la saison du nouveau blason."],
[3,"Quel entraîneur dirige l'ASSE lors de la remontée de 2024 ?",["Olivier Dall'Oglio","Laurent Batlles","Pascal Dupraz","Philippe Montanier"],0,"Il succède à Laurent Batlles en décembre 2023."],
[3,"Combien de titres de champion de Ligue 2 l'ASSE possède-t-elle ?",["3","1","5","7"],0,"En plus de ses 10 titres en Ligue 1."],
[3,"Combien de Coupes Gambardella l'ASSE a-t-elle gagnées ?",["4","2","1","6"],0,"Pour ses jeunes, entre 1963 et 2019."],
[3,"Quel joueur détient le record de matches avec l'ASSE ?",["René Domingo","Robert Herbin","Loïc Perrin","Christian Lopez"],0,"Il compte 518 matches."],
[3,"Quel Camerounais mythique a joué à l'ASSE ?",["Roger Milla","Samuel Eto'o","Patrick Mboma","Marc-Vivien Foé"],0,"Il a évolué à Saint-Étienne dans les années 80."],
[3,"Quel groupe est devenu l'unique actionnaire de l'ASSE en 2024 ?",["Kilmer Sports Ventures","Qatar Sports Investments","Red Bull","City Football Group"],0,"Ivan Gazidis en devient le président."]
);
(function(){
const W=[1957,1962,1967,1968,1969];
W.concat([1958,1959,1960,1961,1963,1964,1965,1966,1970,1974,1975,1976,1977,1981]).forEach(y=>EXTRA.push([1,"L'ASSE a-t-elle gagné le Trophée des champions en "+y+" ?",W.includes(y)?["Oui","Non"]:["Non","Oui"],0,"Ses cinq victoires : "+W.join(", ")+"."]));
})();

// ===== Vague 5 : surnoms, couleur verte, création, légendes (sources vérifiées) =====
EXTRA.push(
[0,"Quelle phrase célèbre résonne à Geoffroy-Guichard ?",["« Qui c'est les plus forts ? Évidemment c'est les Verts ! »","« On est les champions ! »","« Allez Sainté, allez ! »","« Verts un jour, Verts toujours »"],0,"Un refrain repris à chaque début de match et à chaque but."],
[1,"D'où vient la couleur verte du maillot ?",["Des tenues de travail du personnel Casino","D'un drapeau régional","Des collines du Forez","D'un ancien club anglais"],0,"Le vert était la couleur de Casino, enseigne des fondateurs."],
[1,"Quel est le surnom de Dominique Rocheteau ?",["L'Ange vert","Le Sphinx","Domingo","Le Rouquin"],0,"Un surnom qu'il n'a pourtant jamais vraiment aimé."],
[1,"Quel surnom porte Salif Keïta ?",["Domingo","L'Ange vert","Le Sphinx","Roby"],0,"Il est champion en 1968, 1969 et 1970."],
[1,"Quel surnom porte Robert Herbin comme entraîneur ?",["Le Sphinx","L'Ange vert","Domingo","Le Magicien"],0,"Il était taiseux et ne laissait paraître aucune émotion."],
[1,"Quel gardien yougoslave est un pilier des Verts dans les années 70 ?",["Ivan Ćurković","Claude Abbes","Jean Castaneda","Stéphane Ruffier"],0,"Il est le dernier rempart de l'épopée de 1976."],
[1,"Comment s'appelle le musée du club ?",["Le Musée des Verts","Le Musée de la Mine","Le Musée Casino","La Maison des Verts"],0,"Il retrace l'histoire des Verts."],
[2,"En quelle année Geoffroy Guichard fonde-t-il Casino à Saint-Étienne ?",["1898","1919","1912","1933"],0,"Son premier magasin ouvre dans un ancien cabaret."],
[2,"Quel surnom portait Robert Herbin joueur, avant « le Sphinx » ?",["Le Rouquin","Le Petit","Le Géant","Le Blond"],0,"On l'appelait aussi « Roby »."],
[2,"Dans quel club Dominique Rocheteau part-il en 1980 ?",["Le Paris Saint-Germain","L'Olympique Lyonnais","Nice","Marseille"],0,"Il y retrouve le poste d'avant-centre."],
[2,"Avec quelle sélection Rocheteau gagne-t-il l'Euro 1984 ?",["La France","L'Argentine","L'Espagne","L'Italie"],0,"Il fait partie du groupe vainqueur à domicile."],
[2,"Qui est le capitaine des Verts en finale 1976 ?",["Jean-Michel Larqué","Robert Herbin","Dominique Bathenay","Hervé Revelli"],0,"Il est resté le capitaine emblématique de l'épopée."],
[2,"À quelle date se joue la finale de 1976 ?",["12 mai 1976","12 juin 1976","1er mai 1976","20 mai 1976"],0,"À Hampden Park, à Glasgow."],
[2,"De quel club Ivan Ćurković arrive-t-il en 1972 ?",["Le Partizan Belgrade","Le Dinamo Zagreb","L'Étoile Rouge Belgrade","Le Hajduk Split"],0,"Il fera 383 matches avec les Verts."],
[2,"Combien de buts Platini marque-t-il lors du titre de 1980-81 ?",["20","10","30","15"],0,"Il était arrivé de Nancy en 1979."],
[2,"À quelle légende le centre sportif de l'Étrat rend-il hommage ?",["Robert Herbin","Jean Snella","Michel Platini","Roger Rocher"],0,"Il est rebaptisé « Centre sportif Robert-Herbin » en 2020."],
[2,"Quelle légende algérienne est capitaine des Verts dans les années 60 ?",["Rachid Mekhloufi","Salif Keïta","Hervé Revelli","Gérard Farison"],0,"Il revient en 1962 après l'équipe du FLN."],
[2,"Qui est le deuxième meilleur buteur de l'histoire de l'ASSE ?",["Rachid Mekhloufi","Michel Platini","Jean-Michel Larqué","Robert Herbin"],0,"Il compte 150 buts, derrière Hervé Revelli."],
[2,"Quel triplé l'ASSE réussit-elle en 1970 ?",["Championnat, Coupe de France et Gambardella","Championnat, Coupe d'Europe et Coupe de France","Coupe de France, Challenge et Gambardella","Championnat, Coupe de la Ligue et Gambardella"],0,"Sous Albert Batteux."],
[2,"Quel recruteur a fait venir Robert Herbin en 1957 et Ivan Ćurković en 1972 ?",["Pierre Garonnaire","Pierre Guichard","Roger Rocher","Albert Batteux"],0,"Il a inventé le métier de recruteur au club."],
[3,"Dans quel type de lieu Geoffroy Guichard ouvre-t-il son premier magasin ?",["Un ancien cabaret","Une ancienne gare","Une usine d'armes","Une mine désaffectée"],0,"C'était le Casino lyrique, à Saint-Étienne en 1898."],
[3,"Pourquoi Geoffroy Guichard encourage-t-il le sport chez ses employés ?",["Pour les éduquer et les renforcer moralement","Pour gagner des trophées","Pour vendre des maillots","Pour attirer des supporters"],0,"À ses yeux, le sport est un outil d'éducation."],
[3,"Quel nom porte le club de 1920 à 1927 ?",["Amical Sporting Club","Association Sportive Stéphanoise","Association Sportive Casino","Stade Forézien"],0,"Le sigle ASC est conservé après la suppression de « Casino »."],
[3,"Quel nom porte le club de 1927 à 1933 ?",["Association Sportive Stéphanoise","Amical Sporting Club","AS Saint-Étienne Loire","Club Stéphanois"],0,"Après la fusion avec le Stade Forézien Universitaire."],
[3,"Quelle particularité a la carrière de Rocheteau ?",["Il n'a jamais reçu de carton","Il a marqué dans dix finales","Il a joué gardien","Il a porté le maillot de Lyon"],0,"Un joueur réputé pour son fair-play."],
[3,"Dans quelle ville est né Dominique Rocheteau ?",["Saintes","Nantes","Saint-Étienne","Lyon"],0,"En Charente-Maritime."],
[3,"Quel joueur entre à la 82e minute de la finale 1976 ?",["Dominique Rocheteau","Patrick Revelli","Christian Lopez","Gérard Janvion"],0,"Il remplace Christian Sarramagna."],
[3,"Quel défenseur martiniquais s'impose à l'ASSE dans les années 70 ?",["Gérard Janvion","Christian Lopez","Pierre Repellini","Gérard Farison"],0,"Il est arrivé de la Martinique, repéré par le club."],
[3,"Dans quelle ville est né le gardien Ivan Ćurković ?",["Mostar","Belgrade","Zagreb","Sarajevo"],0,"Il a joué pour la Yougoslavie."],
[3,"Quelle paire de défenseurs forme la meilleure charnière de France à l'ASSE ?",["Piazza et Lopez","Perrin et Zouma","Bosquier et Farison","Janvion et Repellini"],0,"Un duo de légende des années 70."],
[3,"Quel attaquant camerounais forme un duo avec Mekhloufi ?",["Eugène N'Jo Léa","Roger Milla","Rigobert Song","Samuel Eto'o"],0,"Ils étaient les armes offensives de l'ASSE des années 50."],
[3,"En quelle année Mekhloufi revient-il à l'ASSE après l'équipe du FLN ?",["1962","1958","1960","1966"],0,"Après l'indépendance de l'Algérie."],
[3,"Contre quel club l'ASSE gagne-t-elle 5-0 la finale de Coupe de France 1970 ?",["Nantes","Rennes","Monaco","Lens"],0,"Après sa demi-finale gagnée contre Rennes."],
[3,"Contre quel club Larqué marque-t-il un ciseau d'anthologie en finale 1975 ?",["Lens","Bastia","Monaco","Reims"],0,"Il est élu plus beau but des cent premières éditions de la Coupe."],
[3,"Quel club écossais l'ASSE bat-elle en 1968 grâce à des buts de Keïta et Revelli ?",["Le Celtic","Les Rangers","Aberdeen","Hibernian"],0,"C'est une victoire à domicile sous Albert Batteux."],
[3,"Quel club écossais l'ASSE élimine-t-elle en huitièmes de la Coupe d'Europe 1976 ?",["Les Glasgow Rangers","Le Celtic","Aberdeen","Hearts"],0,"Victoire 2-1 à Glasgow."],
[3,"Quel score l'ASSE inflige-t-elle au Dynamo Kiev à Geoffroy-Guichard en 1976 ?",["3-0","2-0","4-1","1-0"],0,"Après une défaite 2-0 à l'aller, avec des buts de Revelli, Larqué et Rocheteau."],
[3,"Quelle star soviétique joue pour le Dynamo Kiev face à l'ASSE en 1976 ?",["Oleg Blokhine","Lev Yachine","Igor Belanov","Andriy Shevchenko"],0,"Kiev gagne 2-0 à l'aller."],
[3,"Quel club avait éliminé l'ASSE en Coupe d'Europe en 1975 ?",["Le Bayern Munich","Le Real Madrid","L'Ajax","Liverpool"],0,"Les Bavarois la retrouvent en finale l'année suivante."],
[3,"Avec quelle sélection Robert Herbin dispute-t-il la Coupe du monde 1966 ?",["La France","L'Algérie","La Belgique","La Suisse"],0,"Il compte 23 sélections."],
[3,"De quel club Robert Herbin arrive-t-il à l'ASSE en 1957 ?",["Le Cavigal de Nice","Reims","Lens","Nancy"],0,"Il ne jouera ensuite que pour les Verts."],
[3,"Quelle anecdote concerne Robert Herbin, devenu entraîneur ?",["Il a marqué un but en D1 en jouant","Il a gardé les buts","Il a arbitré un match","Il a chanté l'hymne"],0,"Il s'est offert un penalty face à Troyes."],
[3,"Quel club danois élimine l'ASSE en barrage de la Ligue Europa 2013 ?",["Esbjerg fB","FC Copenhague","Brøndby","FC Midtjylland"],0,"Les Verts finissent tout de même 4es de Ligue 1."],
[3,"Quel entraîneur mène l'ASSE à la 5e place en 2007-08 ?",["Laurent Roussey","Ivan Hašek","Alain Perrin","Christophe Galtier"],0,"Il est arrivé à l'été 2007."],
[3,"Qui rachète le club en 2004 ?",["Bernard Caïazzo","Roland Romeyer","Ivan Gazidis","Larry Tanenbaum"],0,"Roland Romeyer devient co-président en 2006."]
);

// ===== Vague 6 : classements, entraîneurs, palmarès, stade, ville (sources Wikipédia) =====
(function(){
const Q=(l,q,c,w,e)=>EXTRA.push([l,q,[c,...w],0,e]);
const num=n=>[n+11,Math.max(n-13,1),n+27].map(String);
// Buteurs et matches (Wikipédia, chiffres 2019)
const S=[["Hervé Revelli",304],["Rachid Mekhloufi",150],["Salif Keïta",143],["Ignace Tax",119],["Antoine Rodriguez",109],["Eugène N'Jo Léa",101],["Robert Herbin",99],["Jean-Michel Larqué",99],["Ivan Bek",93],["Michel Platini",82]];
const A=[["René Domingo",518],["Robert Herbin",489],["Loïc Perrin",470],["Christian Lopez",453],["Gérard Farison",412],["Hervé Revelli",405],["Jean-Michel Larqué",403],["Gérard Janvion",392],["Stéphane Ruffier",383],["Jean Castaneda",378]];
const oth=(L,i)=>[3,5,7].map(o=>L[(i+o)%L.length][0]);
S.forEach((p,i)=>{Q(2,"Combien de buts "+p[0]+" a-t-il marqués pour l'ASSE (Wikipédia) ?",""+p[1],num(p[1]),"Classement des meilleurs buteurs du club.");
 if(i!=6&&i!=7)Q(2,"Qui est n°"+(i+1)+" du classement des buteurs de l'histoire de l'ASSE ?",p[0],oth(S,i),p[0]+" : "+p[1]+" buts.")});
A.forEach((p,i)=>{Q(2,"Combien de matches "+p[0]+" a-t-il disputés avec l'ASSE (Wikipédia) ?",""+p[1],num(p[1]),"Classement des joueurs les plus utilisés.");
 Q(2,"Qui est n°"+(i+1)+" du classement des matches joués sous le maillot vert ?",p[0],oth(A,i),p[0]+" : "+p[1]+" matches.")});
// Entraîneurs
const C=[["Ignace Tax","de 1943 à 1950",3],["Jean Snella","de 1950 à 1959",2],["René Vernier","en 1959-1960",3],["Albert Batteux","de 1967 à 1972",2],["Robert Herbin","de 1972 à 1983",1],["Henryk Kasperczak","de 1984 à 1987",3],["Jacques Santini","de 1992 à 1994",3],["Robert Nouzaret","de 1998 à 2000",3],["Frédéric Antonetti","d'octobre 2001 à 2004",3],["Élie Baup","de 2004 à 2006",3],["Ivan Hašek","en 2006-2007",3],["Laurent Roussey","de 2007 à novembre 2008",3],["Alain Perrin","de novembre 2008 à décembre 2009",3],["Christophe Galtier","de décembre 2009 à mai 2017",2],["Jean-Louis Gasset","de décembre 2017 à juin 2019",3],["Claude Puel","d'octobre 2019 à décembre 2021",2],["Pascal Dupraz","de décembre 2021 à juin 2022",3],["Laurent Batlles","de juin 2022 à décembre 2023",3],["Olivier Dall'Oglio","de décembre 2023 à décembre 2024",3],["Eirik Horneland","de décembre 2024 à janvier 2026",3],["Philippe Montanier","de février à juin 2026",3],["Ian Cathro","depuis juin 2026",3]];
C.forEach((c,i)=>Q(c[2],"Quel entraîneur dirige l'ASSE "+c[1]+" ?",c[0],[4,9,14].map(o=>C[(i+o)%C.length][0]),"Liste des entraîneurs du club (Wikipédia)."));
["Jean Snella","Albert Batteux","Robert Herbin","Christophe Galtier","Claude Puel","Frédéric Antonetti","Jean-Louis Gasset","Pascal Dupraz","Laurent Batlles","Olivier Dall'Oglio","Eirik Horneland","Philippe Montanier","Ian Cathro","John Toshack","Rudi Garcia","Jacques Santini","Laurent Roussey","Henryk Kasperczak"].forEach(n=>Q(0,"L'ASSE a-t-elle été entraînée par "+n+" ?","Oui",["Non"],"Oui, il a bien dirigé les Verts."));
["Guy Roux","Arsène Wenger","Gérard Houllier","Raymond Domenech","Didier Deschamps","Carlo Ancelotti","José Mourinho","Pep Guardiola"].forEach(n=>Q(0,"L'ASSE a-t-elle été entraînée par "+n+" ?","Non",["Oui"],"Non, il n'a jamais dirigé les Verts."));
// Palmarès (saisons, vérifiées)
const yn=(l,t,list,yes,txt)=>list.forEach(s=>Q(l,t(s),yes.includes(s)?"Oui":"Non",[yes.includes(s)?"Non":"Oui"],txt));
yn(2,s=>"L'ASSE a-t-elle été championne de D2 ou de Ligue 2 en "+s+" ?",["1962-63","1998-99","2003-04","2001-02","2002-03","2022-23","2023-24"],["1962-63","1998-99","2003-04"],"Ses 3 titres de D2 : 1962-63, 1998-99 et 2003-04.");
yn(2,s=>"L'ASSE a-t-elle gagné la Coupe Gambardella en "+s+" ?",["1962-63","1969-70","1987-88","2018-19","1964-65","1975-76","1990-91","2005-06","2012-13","2016-17"],["1962-63","1969-70","1987-88","2018-19"],"Ses 4 victoires : 1963, 1970, 1988 et 2019.");
yn(2,s=>"L'ASSE a-t-elle gagné la Coupe Charles Drago en "+s+" ?",["1955","1958","1954","1956","1957","1959"],["1955","1958"],"Ses deux victoires : 1955 et 1958.");
const T0=[1956,1963,1966,1967,1968,1969,1973,1974,1975,1980],lb=y=>y+"-"+String(y+1).slice(2);
T0.forEach(t=>Q(2,"Parmi ces saisons, laquelle est un titre de champion de l'ASSE ?",lb(t),[3,-3,5,-5,7,-7,9].map(o=>t+o).filter(v=>v>1945&&v<1995&&!T0.includes(v)).slice(0,3).map(lb),"Titres de l'ASSE : 10 entre 1956-57 et 1980-81."));
[1957,1958,1959,1960,1964,1965,1970,1971,1972,1976,1977,1978,1979,1981].forEach(t=>Q(1,"L'ASSE est-elle championne de France en "+lb(t)+" ?",T0.includes(t)?"Oui":"Non",[T0.includes(t)?"Non":"Oui"],"Ses 10 titres : 1957, 1964, 1967 à 1970, 1974 à 1976 et 1981."));
// Stade Geoffroy-Guichard
Q(1,"Quel kop porte le nom de Jean Snella ?","Le Kop Sud",["Le Kop Nord","La tribune Henri Point","La tribune Pierre Faurand"],"Le kop historique est au sud.");
Q(2,"Quelle tribune porte le nom de Charles Paret ?","Le Kop Nord",["Le Kop Sud","La tribune Henri Point","La tribune Pierre Faurand"],"C'est la tribune nord.");
Q(2,"Quelle est la tribune officielle, à l'ouest ?","Pierre Faurand",["Henri Point","Charles Paret","Jean Snella"],"Elle abrite vestiaires, salons et presse.");
Q(2,"Quelle tribune se trouve à l'est du stade ?","Henri Point",["Pierre Faurand","Charles Paret","Jean Snella"],"La tribune latérale.");
Q(2,"Combien de tribunes compte Geoffroy-Guichard ?","4",["2","3","6"],"Pierre Faurand, Henri Point, Charles Paret, Jean Snella.");
Q(2,"Quelle est la capacité officielle du stade ?","41 965 places",["35 616 places","47 747 places","38 753 places"],"Limitée par les règles de sécurité.");
Q(2,"Quel est le record d'affluence du stade ?","47 747 spectateurs",["41 965 spectateurs","52 000 spectateurs","38 000 spectateurs"],"Établi le 11 mai 1985.");
Q(3,"Contre quel club est établi le record d'affluence, en 1985 ?","Lille",["Lyon","Marseille","Nantes"],"Un quart de finale de Coupe de France.");
Q(3,"Dans quelle compétition est battu le record d'affluence ?","La Coupe de France",["Le championnat","La Coupe d'Europe","La Coupe de la Ligue"],"Quart de finale contre Lille, en 1985.");
Q(3,"En quelle année Geoffroy Guichard achète-t-il le terrain du stade ?","1930",["1919","1946","1960"],"Le stade ouvre en 1931.");
Q(3,"À quoi servait le terrain avant le stade ?","À une décharge",["À une mine","À une usine d'armes","À un cimetière"],"Il servait de décharge avant 1930.");
Q(2,"Quel symbole les supporters du Kop Sud affichent-ils ?","Un chef indien",["Un aigle","Un lion","Un mineur"],"Leur emblème de longue date.");
Q(3,"Contre quel club le Kop Sud rénové est-il inauguré en 2013 ?","Bastia",["Lyon","Nice","Lille"],"Avec un grand tifo des supporters.");
Q(3,"Quelle compétition mène à la rénovation du stade de 1994 à 1997 ?","La Coupe du monde 1998",["L'Euro 1996","Les JO","La Ligue des champions"],"Les gradins debout deviennent des places assises.");
Q(3,"En quelle année a lieu l'inauguration du « nouveau stade » ?","1998",["1984","2006","2016"],"Avec des places assises dans les kops.");
Q(2,"En quelle année l'Euro passe-t-il à Geoffroy-Guichard pour la 1re fois ?","1984",["1976","1992","1996"],"L'Euro 1984 a eu lieu en France.");
Q(3,"Quel score donne le match Slovaquie-Angleterre de l'Euro 2016 à Saint-Étienne ?","0-0",["1-0","2-1","1-1"],"Match du groupe B, le 20 juin 2016.");
Q(3,"Quel huitième de finale de l'Euro 2016 se joue à Saint-Étienne ?","Suisse-Pologne",["France-Irlande","Belgique-Hongrie","Croatie-Portugal"],"1-1, puis tirs au but.");
Q(3,"Qui gagne aux tirs au but Suisse-Pologne à Saint-Étienne ?","La Pologne",["La Suisse","Personne, rejoué","L'Allemagne"],"Victoire 5-4 aux tirs au but.");
Q(3,"Quel arrêt de tram porte le nom d'un ancien président du club ?","Roger-Rocher",["Pierre-Guichard","Jean-Snella","Charles-Paret"],"Sur la ligne T1.");
Q(3,"Qui est propriétaire du stade Geoffroy-Guichard ?","La ville de Saint-Étienne",["Casino","Le club","L'État"],"Géré par Saint-Étienne Métropole.");
Q(3,"Quelles sont les dimensions de la pelouse ?","105 m x 68 m",["100 m x 60 m","110 m x 75 m","120 m x 80 m"],"Elle est en herbe naturelle.");
Q(3,"Dans quelle partie de la ville se trouve le stade ?","Au nord",["Au sud","Au centre","À l'ouest"],"Dans le quartier de Carnot Le Marais.");
// Saint-Étienne, la ville
Q(1,"Quelle rivière traverse Saint-Étienne ?","Le Furan",["Le Rhône","L'Isère","L'Allier"],"Un affluent de la Loire.");
Q(1,"De quel département Saint-Étienne est-elle la préfecture ?","La Loire",["Le Rhône","L'Isère","La Haute-Loire"],"Le club s'appelle aussi « Loire » dans son nom.");
Q(1,"Quelles étaient les trois grandes industries de la ville ?","Armes, cycles et rubans",["Soie, verre et acier","Vin, textile et bois","Bateaux, trains et avions"],"Saint-Étienne, ville de l'arme, du cycle et du ruban.");
Q(2,"Quel site abrite aujourd'hui la Cité du design ?","L'ancienne manufacture d'armes",["Une ancienne gare","Un ancien stade","Un ancien hôpital"],"Elle y est installée.");
Q(2,"En quelle année est inaugurée la Cité du design ?","2009",["1998","2004","2015"],"Sur le site de l'ancienne manufacture d'armes.");
Q(2,"En quelle année Saint-Étienne devient-elle ville UNESCO du design ?","2010",["2004","2014","2000"],"Elle rejoint le réseau des villes créatives.");
Q(3,"En quelle année la Biennale du design commence-t-elle ?","1998",["1984","2009","2010"],"La plus grande de France dans son domaine.");
Q(2,"Comment s'appelle le puits de mine emblématique de la ville ?","Le puits Couriot",["Le puits Guichard","Le puits Snella","Le puits Rocher"],"Son chevalement est célèbre.");
Q(2,"Quel bassin minier a fait la réputation de la ville ?","Le bassin houiller de la Loire",["Le bassin du Nord","Le bassin lorrain","Le bassin de Provence"],"Le charbon a fait la fortune de la ville.");
Q(2,"De qui la ville tient-elle son nom ?","Saint Étienne",["Étienne Marcel","Un maire","Un roi"],"Une église dédiée à saint Étienne.");
Q(3,"Quelle est la population de la ville, environ ?","172 000 habitants",["80 000 habitants","300 000 habitants","520 000 habitants"],"Plus de 500 000 dans l'agglomération.");
Q(2,"À quelle distance environ se trouve Lyon ?","50 km",["5 km","150 km","300 km"],"Les deux clubs se disputent le derby.");
Q(3,"Quel réseau Saint-Étienne a-t-elle gardé tout au long du XXe siècle ?","Le tramway",["Le métro","Le téléphérique","Le funiculaire"],"Avec Lille, c'est une rareté en France.");
Q(2,"Quelle première française a lieu à Saint-Étienne ?","Le premier chemin de fer",["Le premier métro","Le premier avion","Le premier stade"],"Le premier de France y a été construit.");
Q(2,"Quelle école d'ingénieurs renommée est à Saint-Étienne ?","L'École des Mines",["Polytechnique","Centrale","Supélec"],"Elle forme les ingénieurs depuis le XIXe siècle.");
Q(3,"Quel champion du monde de course d'orientation vit à Saint-Étienne ?","Thierry Gueorgiou",["Kylian Mbappé","Teddy Riner","Tony Parker"],"Une autre gloire sportive locale.");
Q(3,"Quel club de rugby est basé à Saint-Étienne ?","Le CA Saint-Étienne Loire Sud",["Le Stade toulousain","Le Racing 92","L'ASM Clermont"],"Le rugby local.");
Q(3,"Que vendait Manufrance, entreprise stéphanoise ?","Des produits par correspondance",["Des voitures","Des avions","Des maisons"],"Un catalogue très populaire dans les années 70.");
Q(3,"Quel est le plus grand parc de Saint-Étienne ?","Le parc de Montaud",["Le parc de l'Europe","Le jardin des Plantes","Le parc Guichard"],"Un poumon vert de la ville.");
Q(3,"Quelle abbaye cistercienne est fondée près de Saint-Étienne en 1222 ?","Valbenoîte",["Cluny","Cîteaux","Clairvaux"],"Au bord du Furan.");
Q(3,"En quelle année l'hôtel de ville est-il achevé ?","1830",["1730","1898","1931"],"Dans la période de l'essor de la ville.");
Q(3,"Quelle église futuriste, terminée en 2006, se trouve à Firminy ?","Saint-Pierre",["Saint-Étienne","Notre-Dame","Saint-Jean"],"Une architecture célèbre inscrite à l'UNESCO.");
})();

// ===== Vague 7 : derby, histoire, saisons, joueurs (sources Wikipédia) =====
(function(){
const Q=(l,q,c,w,e)=>EXTRA.push([l,q,[c,...w],0,e]);
// Derby rhônalpin
Q(2,"En quelle année a lieu le tout premier derby ASSE-OL ?","1951",["1933","1963","1976"],"Premier match le 28 octobre 1951.");
Q(3,"Quel est le score du premier derby, en 1951 ?","Lyon 4-2 Saint-Étienne",["Saint-Étienne 3-0 Lyon","Lyon 1-1 Saint-Étienne","Saint-Étienne 2-1 Lyon"],"En Division 1.");
Q(3,"Quel est le plus large score de l'histoire du derby ?","Lyon 1-7 Saint-Étienne",["Lyon 5-0 Saint-Étienne","Saint-Étienne 6-0 Lyon","Lyon 0-4 Saint-Étienne"],"Le 5 octobre 1969.");
Q(2,"En quelle année l'Olympique Lyonnais est-il fondé ?","1950",["1919","1933","1963"],"Le club naît le 26 mai 1950.");
Q(1,"Quel est le surnom des joueurs lyonnais ?","Les Gones",["Les Canuts","Les Lions","Les Rouges"],"Du dialecte local.");
Q(2,"Que signifie « Gones » en dialecte lyonnais ?","Les gamins",["Les gones, les ouvriers","Les mineurs","Les loups"],"Il signifie « les enfants ».");
Q(2,"Pourquoi l'appellation « derby du Rhône » est-elle inexacte ?","Saint-Étienne est dans la Loire",["Lyon est dans l'Isère","Il n'y a pas de fleuve","Le derby se joue en Loire"],"On dit plutôt derby rhônalpin.");
Q(2,"Quel club a gagné le plus de derbys ?","Lyon",["Saint-Étienne","Autant de victoires","Aucun, tous nuls"],"L'OL mène au bilan, avec une quarantaine de succès.");
Q(3,"Combien de derbys ont été joués entre 1951 et avril 2025 ?","126",["80","100","150"],"Au total, tous matchs confondus.");
Q(3,"Quel est le score du derby du 20 avril 2025 ?","Saint-Étienne 2-1 Lyon",["Lyon 2-0 Saint-Étienne","Saint-Étienne 0-0 Lyon","Lyon 1-0 Saint-Étienne"],"Une victoire stéphanoise.");
Q(3,"Quel joueur a disputé le plus de derbys ?","Serge Chiesa",["Hervé Revelli","Jean-Michel Larqué","Fleury Di Nallo"],"Il en a joué 28 avec Lyon.");
Q(3,"Quels deux joueurs ont marqué 14 buts chacun dans le derby ?","Hervé Revelli et Fleury Di Nallo",["Platini et Chiesa","Larqué et Aulas","Keïta et Rocheteau"],"Les deux meilleurs buteurs de l'histoire du derby.");
Q(2,"Qui a été propriétaire de l'OL de 1987 à 2022 ?","Jean-Michel Aulas",["Roland Romeyer","Ivan Gazidis","Bernard Caïazzo"],"Il a acheté le club en juin 1987.");
Q(3,"Qui rachète l'OL en décembre 2022 ?","John Textor",["Ivan Gazidis","Larry Tanenbaum","Jean-Michel Aulas"],"Un homme d'affaires américain.");
Q(2,"Combien de titres consécutifs Lyon gagne-t-il entre 2002 et 2008 ?","7",["4","5","10"],"Un record après l'âge d'or des Verts.");
Q(2,"Où jouait Lyon avant le Parc Olympique Lyonnais ?","À Gerland",["Aux Brotteaux","À Vénissieux","À Villeurbanne"],"Depuis 1950.");
Q(3,"Quel est le score du derby du 30 novembre 2014 ?","Saint-Étienne 3-0 Lyon",["Saint-Étienne 1-0 Lyon","Lyon 3-0 Saint-Étienne","Saint-Étienne 2-1 Lyon"],"Une victoire à domicile très attendue.");
Q(3,"Quel joueur est le premier à jouer pour les deux clubs, en 1951 ?","Antoine Rodriguez",["Aimé Jacquet","Steed Malbranque","Mouhamadou Dabo"],"Après neuf ans à Saint-Étienne.");
Q(3,"Quel sélectionneur de la France a joué à l'ASSE et à l'OL ?","Aimé Jacquet",["Raymond Domenech","Gérard Houllier","Michel Hidalgo"],"Il a joué pour les deux rivaux.");
Q(3,"Quel ancien Lyonnais signe à l'ASSE en 2012 après Sunderland ?","Steed Malbranque",["Sidney Govou","Juninho","Florent Malouda"],"Il joue ensuite 129 matches pour les Verts.");
Q(3,"Quel défenseur joue pour l'OL de 2005 à 2010 puis pour l'ASSE ?","Mouhamadou Dabo",["Anthony Réveillère","Cris","Jean-Alain Boumsong"],"Il rejoint les Verts en 2011.");
Q(2,"Quel score l'ASSE subit-elle en novembre 2017 contre Lyon ?","0-5",["0-1","1-3","2-2"],"Cette défaite coûte sa place à l'entraîneur.");
Q(3,"Combien de joueurs ont porté les deux maillots depuis 1951 ?","27",["5","50","100"],"Seulement 13 sont passés directement d'un club à l'autre.");
// Histoire du club
Q(3,"Avec quel club l'ASC fusionne-t-elle en 1927 ?","Le Stade Forézien Universitaire",["Le FC Lyon","Le Racing Club de Lyon","Le FC Grenoble"],"Naît alors l'Association Sportive Stéphanoise.");
Q(3,"Quel est le vote de la FFF pour le professionnalisme en 1930 ?","128 voix contre 20",["60 contre 50","100 contre 30","10 contre 5"],"Il ouvre la voie à l'ASSE professionnelle.");
Q(3,"Quel entraîneur d'après-guerre est né en Autriche ?","Ignace Tax",["Jean Snella","Albert Batteux","Teddy Duckworth"],"Il est aussi le 4e meilleur buteur du club.");
Q(3,"Dans quel pays est né Jean Snella ?","En Allemagne",["En France","En Pologne","En Suisse"],"De parents polonais.");
Q(3,"Quel club breton Jean Snella entraîne-t-il avant l'ASSE ?","Lorient",["Rennes","Brest","Nantes"],"De 1946 à 1948.");
Q(3,"Quel gardien est un héros du titre de 1957 ?","Claude Abbes",["Ivan Ćurković","Jean Castaneda","Georges Carnus"],"Recruté par Garonnaire en 1952.");
Q(3,"Quel attaquant est un des artisans du titre de 1957 ?","Georges Peyroche",["Hervé Revelli","Salif Keïta","Michel Platini"],"Avec Rijvers et Ferrier au milieu.");
Q(3,"Contre quel club l'ASSE perd-elle sa première finale de Coupe de France ?","Monaco",["Nancy","Lens","Nantes"],"Après prolongation, sous René Vernier.");
Q(3,"Avec quel entraîneur François Wicart dirige-t-il l'ASSE en 1962 ?","Henri Guérin",["Jean Snella","René Vernier","Albert Batteux"],"Ils gagnent la Coupe de France.");
Q(3,"Quel entraîneur gagne la 1re Coupe de France de l'ASSE ?","François Wicart",["Jean Snella","Albert Batteux","Robert Herbin"],"En 1962, avec Henri Guérin.");
Q(2,"Quelle saison l'ASSE gagne-t-elle la D2 et remonte-t-elle ?","1962-63",["1964-65","1959-60","1970-71"],"La remontée est immédiate.");
Q(2,"Quelle particularité a le titre de 1964 ?","Champion l'année de la remontée",["Premier doublé","Titre sans défaite","Titre avec Platini"],"Sous Jean Snella.");
Q(3,"Quel stade accueille la finale de Coupe de France 1970 ?","Yves-du-Manoir (Colombes)",["Le Parc des Princes","Gerland","Le Vélodrome"],"Le 31 mai 1970.");
Q(3,"Quel club l'ASSE bat-elle en demi-finale de la Coupe de France 1975 ?","Bastia",["Lens","Monaco","Reims"],"Victoire 2-0 au Parc des Princes.");
Q(3,"Quel club l'ASSE bat-elle en demi-finale de la Coupe de France 1970 ?","Rennes",["Nantes","Monaco","Bordeaux"],"Avant la finale contre Nantes.");
Q(3,"Quel club néerlandais est battu en demi-finale de la Coupe d'Europe 1976 ?","Le PSV Eindhoven",["L'Ajax","Feyenoord","Le FC Utrecht"],"Larqué marque sur coup franc.");
Q(2,"Où les Verts défilent-ils après la finale de 1976 ?","Sur les Champs-Élysées",["Sur la Canebière","Place Bellecour","À Hampden Park"],"Malgré la défaite en finale.");
Q(3,"Dans quelle ville est né Robert Herbin ?","Paris",["Saint-Étienne","Nice","Lyon"],"Un Parisien élevé à Nice.");
Q(3,"Combien de sélections en équipe de France Herbin compte-t-il ?","23",["5","50","100"],"Il joue la Coupe du monde 1966.");
Q(3,"À quel âge Herbin devient-il entraîneur de l'ASSE ?","33 ans",["25 ans","45 ans","50 ans"],"Après la démission de Batteux en 1972.");
Q(3,"Quel club saoudien Herbin entraîne-t-il en 1985-86 ?","Al Nasr",["Al Hilal","Al Ittihad","Al Ahli"],"Après deux saisons à Lyon.");
Q(3,"Quel club parisien Herbin entraîne-t-il dans les années 90 ?","Le Red Star",["Le PSG","Le Paris FC","Le Racing"],"Jusqu'en 1995.");
Q(2,"En quelle année Robert Herbin est-il décédé ?","2020",["2010","2015","2022"],"À 81 ans.");
Q(3,"Dans quel département est né Jean-Michel Larqué ?","Pyrénées-Atlantiques",["Loire","Rhône","Nord"],"Il fait des études en plus du foot.");
Q(3,"Quel concours permet à Garonnaire de repérer Larqué ?","Le Concours du jeune footballeur",["La Coupe Gambardella","Un tournoi militaire","La Coupe Drago"],"À Colombes.");
Q(3,"Quel score contre Rennes précède le départ de Claude Puel ?","0-5",["0-1","1-3","2-2"],"Le 5 décembre 2021.");
Q(3,"Combien de matches sans victoire en début de saison 2021-22 ?","12",["3","6","20"],"Avant le départ de Puel.");
Q(3,"Combien de blessés après le barrage perdu face à Auxerre ?","Plus de 30",["Une dizaine","Aucun","Plus de 200"],"Des incidents graves sur la pelouse.");
Q(3,"Quelle sanction frappe l'ASSE après les incidents de 2022 ?","3 points et 4 matches à huis clos",["Un an d'exclusion","Aucune","Une amende seulement"],"Après la relégation en Ligue 2.");
Q(3,"Quel jour se joue la finale de Coupe de France 2020 ?","24 juillet 2020",["14 mai 2020","1er juin 2020","10 août 2020"],"À huis clos, contre le PSG.");
Q(3,"Quelle année le conseil annonce-t-il la mise en vente du club ?","2021",["2004","2012","2024"],"Une lettre publique le 14 avril.");
Q(3,"Quelle est la première saison avec le nouveau blason ?","2022-23",["2013-14","2018-19","2024-25"],"Première saison en Ligue 2.");
Q(3,"Pourquoi Julien Sablé est-il remplacé fin 2017 ?","Il n'a pas le diplôme requis",["Il est blessé","Il démissionne","Il part en Ligue 2"],"Le club avait une amende de 25 000 € par match.");
Q(3,"À quelle place l'ASSE est-elle classée à l'arrêt de la saison 2019-20 ?","17e",["4e","10e","1re"],"La saison est arrêtée par le Covid.");
Q(3,"À quelle place l'ASSE finit-elle la saison 2020-21 ?","11e",["3e","17e","1re"],"Après une fin de saison solide.");
Q(3,"À quelle place l'ASSE finit-elle 2021-22, avant le barrage ?","18e",["8e","14e","3e"],"Elle est reléguée via les barrages.");
Q(3,"Qui préside l'ASSE depuis juin 2024 ?","Ivan Gazidis",["Roland Romeyer","Bernard Caïazzo","Jean-Michel Aulas"],"Kilmer Sports devient actionnaire unique.");
Q(3,"En quel mois l'ASSE gagne-t-elle la Coupe de la Ligue en 2013 ?","Avril",["Janvier","Juin","Novembre"],"Son premier trophée majeur depuis plus de 30 ans.");
Q(3,"Quelle est la meilleure affluence de la saison 2017-18 ?","38 993",["30 000","20 000","42 000"],"Lors du derby contre Lyon.");
Q(3,"Combien de finales de Coupe d'Europe des clubs champions l'ASSE a-t-elle jouées ?","1",["0","2","3"],"Perdue en 1976.");
Q(3,"Combien de matches l'ASSE a-t-elle joués en Coupe des clubs champions/Ligue des champions ?","41",["12","80","120"],"Dont 19 victoires.");
Q(3,"Combien de matches l'ASSE a-t-elle joués en Coupe UEFA/Ligue Europa ?","68",["20","120","150"],"Dont 28 victoires.");
Q(3,"Combien de buts l'ASSE marque-t-elle en Ligue des champions (Wikipédia) ?","50",["20","90","120"],"Pour 44 buts encaissés.");
Q(3,"Combien de buts Rocheteau marque-t-il pour l'ASSE entre 1971 et 1980 ?","57",["20","100","150"],"En 197 matches.");
Q(3,"En quelle année Mekhloufi arrive-t-il à l'ASSE ?","1954",["1946","1962","1966"],"Il y reste jusqu'en 1958, puis revient.");
Q(3,"Qui lui remet sa médaille de la Coupe de France 1968 ?","Charles de Gaulle",["Georges Pompidou","Michel Platini","Roger Rocher"],"Le président de la République.");
Q(3,"Dans quel pays est formée l'équipe du FLN en 1958 ?","En Tunisie",["En Suisse","En Égypte","Au Maroc"],"Elle devient l'ambassadrice du pays.");
Q(3,"Pour quelle compétition Mekhloufi était-il attendu avec les Bleus ?","La Coupe du monde 1958",["L'Euro 1960","Les JO 1956","La Coupe du monde 1954"],"Il choisit l'équipe du FLN.");
Q(3,"Combien de sélections Ćurković compte-t-il avec la Yougoslavie ?","19",["3","40","80"],"Entre 1963 et 1970.");
Q(3,"Dans quelle ville est né Oswaldo Piazza ?","Buenos Aires",["Rosario","Montevideo","Santiago"],"Il est argentin.");
Q(3,"Quel joueur n'arrive pas par le recrutement de Garonnaire parmi ces noms ?","Michel Platini",["Robert Herbin","Claude Abbes","Ivan Ćurković"],"Platini arrive de Nancy en 1979.");
// Buteurs et saisons récentes
Q(3,"Qui est le meilleur buteur de l'ASSE en championnat en 2012-13 ?","Pierre-Emerick Aubameyang",["Max Gradel","Brandão","Bafétimbi Gomis"],"Avec 19 buts en championnat.");
Q(3,"Qui est le meilleur buteur de l'ASSE en 2013-14 ?","Mevlüt Erdinç",["Pierre-Emerick Aubameyang","Max Gradel","Brandão"],"11 buts en championnat.");
Q(3,"Qui est le meilleur buteur de l'ASSE en championnat en 2016-17 ?","Romain Hamouma",["Robert Berić","Nolan Roux","Kévin Monnet-Paquet"],"Avec 7 buts.");
Q(3,"Qui est le meilleur buteur de l'ASSE toutes compétitions en 2016-17 ?","Robert Berić",["Romain Hamouma","Loïc Perrin","Nolan Roux"],"Avec 9 buts.");
Q(3,"Qui est le meilleur buteur de l'ASSE en championnat en 2004-05 ?","Pascal Feindouno",["Frédéric Piquionne","Mickaël Pagis","Lilian Compan"],"Avec 13 buts.");
Q(3,"Qui est le meilleur buteur de l'ASSE toutes compétitions en 2004-05 ?","Frédéric Piquionne",["Pascal Feindouno","Lilian Compan","Mickaël Pagis"],"Avec 16 buts.");
Q(3,"Qui est le meilleur buteur de l'ASSE en 2003-04, saison de la remontée ?","Lilian Compan",["Pascal Feindouno","Frédéric Piquionne","Alex Di Rocco"],"16 buts en tout.");
Q(3,"Qui est le meilleur buteur de l'ASSE en 2001-02 ?","Alex Di Rocco",["Lilian Compan","Patrice Carteron","Pascal Feindouno"],"En D2.");
Q(3,"Qui est le meilleur buteur de l'ASSE en championnat en 2002-03 ?","Patrice Carteron",["Alex Di Rocco","Pascal Feindouno","Frédéric Piquionne"],"Avec 8 buts, comme Compan en tout.");
Q(3,"À quelle place l'ASSE finit-elle sa 1re saison de retour en Ligue 1, en 2004-05 ?","6e",["1re","12e","17e"],"Avec Élie Baup sur le banc.");
Q(3,"Depuis quand l'ASSE n'avait-elle pas disputé la Coupe UEFA avant 2008 ?","1982",["1976","1990","2001"],"Grâce à sa 5e place.");
Q(3,"À quelle place l'ASSE finit-elle en 2008-09 et 2009-10 ?","17e",["5e","10e","1re"],"Deux saisons difficiles de suite.");
Q(3,"À quelle place l'ASSE finit-elle en 2013-14 ?","4e",["1re","9e","15e"],"Après la Coupe de la Ligue.");
Q(3,"De quel pays vient le milieu Ole Selnæs, joueur de l'ASSE en 2017-18 ?","La Norvège",["La Suède","La Finlande","Le Danemark"],"Il figure à l'effectif.");
Q(3,"De quel pays vient le défenseur Saidy Janko ?","La Suisse",["La Belgique","L'Autriche","Le Luxembourg"],"Joueur de l'ASSE en 2017-18.");
Q(3,"De quel club le Brésilien Hernani est-il prêté à l'ASSE en 2017-18 ?","Le Zenit",["Le Spartak","Le CSKA","Le Dynamo Moscou"],"Un milieu de terrain.");
Q(1,"Quel est le poste de Stéphane Ruffier ?","Gardien",["Défenseur","Milieu","Attaquant"],"Il compte 383 matches avec les Verts.");
Q(3,"Quel est le premier match en Coupe d'Europe de 1968-69 ?","Contre le Celtic",["Contre l'Ajax","Contre le Bayern","Contre Benfica"],"Victoire à domicile sous Batteux.");
})();

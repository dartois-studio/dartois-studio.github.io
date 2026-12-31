// Les données de la rétro 2026 du Racing Club : émissions, matchs, mois et couleurs (DS-026).
// La seule liste, lue par racing-club/index.html ; une affiche ajoutée ici s'ajoute aussi à worker/src/retro.js.
// Toutes les vidéos longues de la chaîne qui ont une affiche (relevé du 13/12/2026 : liste des mises en ligne, puis
// date et vues sur chaque page vidéo ; seul le total des vues s'affiche, sur l'écran Merci).
// [épisode, date, vues, match, titre de l'affiche, vidéo]
const D = [[1,"2026-01-12",1370,"FCSM vs RC Lens & Toulouse FC vs RC Lens","Le Racing Clutch !","4HP9s1aHc08"],
[2,"2026-01-19",1104,"RC Lens vs AJ Auxerre","Dreamin' !","epTnIv-vygg"],
[3,"2026-01-26",845,"OM vs RC Lens","Gagner le rebond !","r9hy8sPIWpk"],
[4,"2026-02-02",684,"RC Lens vs Le Havre AC","Le caviar Udol !","lD60_dAE1q0"],
[5,"2026-02-09",1765,"ESTAC vs RC Lens & RC Lens vs Stade Rennais, avec Florent Toniutti","Vu du banc !","h1m7bJ4_zbU"],
[6,"2026-02-16",929,"Paris FC vs RC Lens","Paris fessé !","mBWssB3hgaU"],
[7,"2026-02-23",550,"RC Lens vs AS Monaco","Un rocher dans la chaussure !","ylqUVng29dI"],
[8,"2026-03-02",928,"RC Strasbourg vs RC Lens","Un bon matelas !","JKuB-8gZxkY"],
[9,"2026-03-09",1384,"OL vs RC Lens & RC Lens vs FC Metz","Super Racing !","sRwmeJn_SBI"],
[10,"2026-03-16",646,"FC Lorient vs RC Lens","À la pêche !","jUpT_iJrAq4"],
[11,"2026-03-23",883,"RC Lens vs Angers SCO","SCOré !","seJRsCJQUOI"],
[12,"2026-03-30",964,"Report de RC Lens vs PSG, avec David Gluzman","Soft Power !","ET_mCIe4nYU"],
[13,"2026-04-13",866,"LOSC vs RC Lens","La clim ?","CLnawZyAArw"],
[14,"2026-04-20",858,"RC Lens vs Toulouse FC","Big Flow & All-in !","tTYwTDlCShc"],
[15,"2026-04-27",830,"RC Lens vs Toulouse FC & SB29 vs RC Lens","Contre-coup !","59AzMiy0yeA"],
[16,"2026-05-04",950,"OGC Nice vs RC Lens","Objectif Ligue des champions !","9GzuWTukyXs"],
[17,"2026-05-11",787,"RC Lens vs FC Nantes","The Champiooooons !","ybh6zHhtjC8"],
[18,"2026-05-18",1444,"OL vs RC Lens","The Last Dance !","mgFAGKVQip0"],
[19,"2026-05-20",1547,"Finale de la Coupe de France, avant-match","Bouquet final !","9JXcBjJsUbI"],
[20,"2026-05-25",1672,"RC Lens vs OGC Nice, Coupe de France","Pour l'Histoire !","RQ17lX_ln9Y"],
[21,"2026-06-01",1544,"Bilan de la saison","Le bilan, sagement !","UyFm7WpDZyQ"],
[22,"2026-06-29",2358,"Nomination de Dino Toppmöller","Topp Coach !","ybovkCQ4w90"],
[23,"2026-08-10",3096,"RC Lens vs Sunderland","RC Lens, Til I Die !","BHLJQkANCC8"],
[24,"2026-08-17",2148,"RC Lens vs PSG","Culture de la gagne !","4g1_0i9CNuU"],
[25,"2026-08-24",1950,"RC Lens vs AJ Auxerre","5-2 Méfie-te !","zq8WNWA5okU"],
[26,"2026-08-31",2412,"RC Strasbourg vs RC Lens","Sous l'eau !","Jov8Yc87I6c"],
[27,"2026-09-07",1588,"RC Lens vs FC Lorient","Vertige !","_0jgyGVvA7A"],
[28,"2026-09-14",2023,"Le Mans FC vs RC Lens","Double face !","h1TfBiNo45E"],
[29,"2026-09-15",5953,"Toppmöller licencié","Toppmöller licencié !","NHw1_0G2t6Q"],
[30,"2026-09-21",2938,"AS Monaco vs RC Lens","Nouveau départ ?","I3vVXVyrwow"],
[31,"2026-09-28",2919,"Analyse du mercato, avec Florent Toniutti","Le mercato","yOo4dVgEhGA"],
[32,"2026-10-11",3031,"RC Lens vs OL","Avec la niaque !","QQBIIQRstxw"],
[33,"2026-10-19",2302,"ESTAC vs RC Lens","GOAT !","jrSExiN5hjw"],
[34,"2026-10-26",2083,"RC Lens vs Paris FC","Lancés !","uZOBuw7H_yA"],
[35,"2026-11-02",2090,"LOSC vs RC Lens","Le néant !","Y_fi3D_rRBI"],
[36,"2026-11-09",3266,"RC Lens vs OM","Bienvenue chez le psy !","gOo4AQUnRNw"],
[37,"2026-11-12",3940,"Cahuzac débarqué, Sage en approche ?","Cahuzac débarqué","C49y47_LcTk"],
[38,"2026-11-16",19311,"Didier Digard nommé entraîneur","Digard nommé !","Vn4i_YB2bxo"],
[39,"2026-11-23",9491,"RC Lens vs Toulouse FC","Casse les c******s !","w4XjrYwK38s"],
[40,"2026-11-30",4315,"Angers SCO - RC Lens (2-5)","High Five !","U6k9oob1JOc"],
[41,"2026-12-07",8809,"RC Lens - Le Havre AC (0-1)","Clean Shit !","-D2MEFrk9KM"],
[42,"2026-12-14",446,"OGC Nice - RC Lens (1-2)","Sang froid !","20IqoMlHODM"],
[43,"2026-12-21",1751,"RC Lens - US Reipertswiller (2-0) et bilan de Noël","Sans éclat !","SL6v2QtTKEA"]];
// Les émissions hors numérotation : débriefs de Ligue des champions (J1 à J6 ; l'affiche de la J5, RB Leipzig, fournie
// par Guillaume le 13/12/2026). Le tuto du Racing Quiz n'est pas une émission : il sort de la rétro le 13/12/2026, et
// juillet devient un mois vide. Le Top 5 est la dernière émission de l'année (affiche fournie le 23/12/2026, vidéo et
// vues relevées le 31/12/2026). Pour une vidéo vide (''), la page annonce « Bientôt sur YouTube » au lieu d'un lien.
// [image, titre, date, vues, match, vidéo]
const X = [["ldc1","Ligue des champions · J1","2026-09-11",1791,"Slavia Prague vs RC Lens","Jmlra2hpXRM"],
["ldc2","Ligue des champions · J2","2026-10-14",1007,"RC Lens vs Sporting","GvG9Z_I3XX4"],
["ldc3","Ligue des champions · J3","2026-10-22",954,"Club Bruges vs RC Lens","f5anPtJQlVY"],
["ldc4","Ligue des champions · J4","2026-11-05",6092,"RC Lens vs Como 1907","NNq1_JVc1Is"],
["ldc5","Ligue des champions · J5","2026-11-25",1728,"RB Leipzig vs RC Lens","y7e1cMM5Tso"],
["ldc6","Ligue des champions · J6","2026-12-10",1521,"RC Lens vs Bodø/Glimt (4-0)","arB1ACE1IRw"],
["top5","Top 5, 100 % subjectif","2026-12-26",3211,"La dernière émission de l'année","KgE-UvN8fnU"]];
// Les matchs officiels du RC Lens en 2026 (retour de Guillaume du 13/12/2026 : « ajouter les scores des matchs qu'il y a eu
// dans la semaine »), relevés le 13/12/2026 sur Wikipédia (« Saison 2025-2026 » et « Saison 2026-2027 du Racing Club de
// Lens »). Les deux derniers n'y figuraient pas encore : score pris dans le titre des émissions (Ép. 41, débrief de la J6),
// date du match contre Le Havre approchée. Les matchs amicaux n'y sont pas. Chaque émission montre les matchs joués
// depuis l'émission précédente. [date, compétition, domicile, score, extérieur, tirs au but]
const MATCHS = [["2026-01-02","L1","Toulouse","0-3","Lens"],["2026-01-11","CdF","Sochaux","0-3","Lens"],
["2026-01-17","L1","Lens","1-0","Auxerre"],["2026-01-24","L1","Marseille","3-1","Lens"],["2026-01-30","L1","Lens","1-0","Le Havre"],
["2026-02-04","CdF","Troyes","2-4","Lens"],["2026-02-07","L1","Lens","3-1","Rennes"],["2026-02-14","L1","Paris FC","0-5","Lens"],
["2026-02-21","L1","Lens","2-3","Monaco"],["2026-02-27","L1","Strasbourg","1-1","Lens"],["2026-03-05","CdF","Lyon","2-2","Lens","4-5"],
["2026-03-08","L1","Lens","3-0","Metz"],["2026-03-14","L1","Lorient","2-1","Lens"],["2026-03-21","L1","Lens","5-1","Angers"],
["2026-04-04","L1","Lille","3-0","Lens"],["2026-04-17","L1","Lens","3-2","Toulouse"],["2026-04-21","CdF","Lens","4-1","Toulouse"],
["2026-04-24","L1","Brest","3-3","Lens"],["2026-05-02","L1","Nice","1-1","Lens"],["2026-05-09","L1","Lens","1-0","Nantes"],
["2026-05-13","L1","Lens","0-2","PSG"],["2026-05-16","L1","Lyon","0-4","Lens"],["2026-05-22","CdF","Lens","3-1","Nice"],
["2026-08-16","TdC","Lens","1-0","PSG"],["2026-08-22","L1","Lens","5-2","Auxerre"],["2026-08-29","L1","Strasbourg","2-1","Lens"],
["2026-09-05","L1","Lens","0-1","Lorient"],["2026-09-10","LdC","Slavia Prague","2-3","Lens"],["2026-09-13","L1","Le Mans","2-2","Lens"],
["2026-09-18","L1","Monaco","2-1","Lens"],["2026-10-09","L1","Lens","2-1","Lyon"],["2026-10-13","LdC","Lens","0-2","Sporting"],
["2026-10-17","L1","Troyes","1-3","Lens"],["2026-10-21","LdC","Bruges","3-0","Lens"],["2026-10-24","L1","Lens","2-1","Paris FC"],
["2026-10-30","L1","Lille","1-0","Lens"],["2026-11-04","LdC","Lens","1-9","Como"],["2026-11-08","L1","Lens","1-2","Marseille"],
["2026-11-21","L1","Lens","1-1","Toulouse"],["2026-11-24","LdC","Leipzig","3-1","Lens"],["2026-11-28","L1","Angers","2-5","Lens"],
["2026-12-05","L1","Lens","0-1","Le Havre"],["2026-12-09","LdC","Lens","4-0","Bodø/Glimt"],
["2026-12-20","CdF","Lens","2-0","Reipertswiller"],   // score et jour (« dimanche ») pris sur la page de l'Ép. 43
["2026-12-13","L1","Nice","1-2","Lens"]];   // Nice : score pris dans le titre de l'Ép. 42 (15/12/2026), date approchée (entre l'Ép. 41 et l'Ép. 42)
const COMP = { L1: 'Ligue 1', CdF: 'Coupe de France', LdC: 'Ligue des champions', TdC: 'Trophée des champions' };
const MOIS = ['Janvier','Février','Mars','Avril','Mai','Juin','Juillet','Août','Septembre','Octobre','Novembre','Décembre'];
const MOIS_COURTS = ['Janv.','Févr.','Mars','Avril','Mai','Juin','Juil.','Août','Sept.','Oct.','Nov.','Déc.'];   // la frise sur PC
const IDS_MOIS = ['janvier','fevrier','mars','avril','mai','juin','juillet','aout','septembre','octobre','novembre','decembre'];
const COUL = [['#101010'],['#A71B1C'],['#161311'],['#F6D40C','#111',1],['#A71B1C'],['#f7f1e6','#111',1],['#101010'],['#A71B1C'],['#F6D40C','#111',1],['#161311'],['#A71B1C'],['#101010']];
// Le back-office (worker/src/emissions.js) lit cette même liste ; dans la page, « module » n'existe pas et la ligne ne fait rien.
if (typeof module === 'object') module.exports = { D, X, MOIS };

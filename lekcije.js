// Pas à pas — sadržaj lekcija
// U zadacima "izbor" prvi odgovor u popisu je uvijek TOČAN (aplikacija ih sama promiješa).
// P = odlomak, T = tablica (prvi red je zaglavlje), E = primjer (fr, hr), N = napomena
// I = zadatak s izborom (rečenica s ___, odgovori, objašnjenje, prijevod), S = složi rečenicu (fr, hr)

const P = (x) => ({ b: 'p', x });
const T = (rows) => ({ b: 't', rows });
const E = (fr, hr) => ({ b: 'e', fr, hr });
const N = (x) => ({ b: 'n', x });
const I = (q, o, why, hr) => ({ t: 'i', q, o, why, hr });
const S = (fr, hr) => ({ t: 's', fr, hr });

const RAZINE = [
  { naziv: 'Osnove', od: 0, do: 8 },
  { naziv: 'Svakodnevica', od: 8, do: 16 },
  { naziv: 'Prošlost i budućnost', od: 16, do: 24 },
];

const LEKCIJE = [
  // ───────────── 1
  {
    id: 'clan-odredeni', naslov: 'Rod i članovi le, la, les', kratko: 'Muški i ženski rod imenica',
    teorija: [
      P('Svaka francuska imenica je <b>muškog</b> ili <b>ženskog</b> roda – srednjeg roda nema. Ispred imenice gotovo uvijek stoji član.'),
      T([['', 'jednina', 'množina'], ['muški rod', 'le', 'les'], ['ženski rod', 'la', 'les'], ['ispred samoglasnika ili nijemog h', "l'", 'les']]),
      E('le livre', 'knjiga'), E('la table', 'stol'), E("l'ami", 'prijatelj'), E('les livres', 'knjige'),
      N('Rod se često ne poklapa s hrvatskim: <b>la table</b> (stol) je ženskog roda. Zato imenicu uvijek učite zajedno s članom. Pomoć: riječi na <b>-tion, -té</b> obično su ženske, a na <b>-ment, -age</b> muške.'),
    ],
    vjezbe: [
      I('___ livre est sur la table.', ['Le', 'La', 'Les'], 'Livre je muškog roda, jednina → le.', 'Knjiga je na stolu.'),
      I('___ maison est grande.', ['La', 'Le', 'Les'], 'Maison je ženskog roda → la.', 'Kuća je velika.'),
      I('___ enfants jouent dans le jardin.', ['Les', 'Le', 'La'], 'Enfants je množina → les.', 'Djeca se igraju u vrtu.'),
      I("J'aime ___ école.", ["l'", 'le', 'la'], 'École počinje samoglasnikom → l\'.', 'Volim školu.'),
      I('___ voiture est rouge.', ['La', 'Le', 'Les'], 'Voiture je ženskog roda → la.', 'Auto je crven.'),
      I('Où est ___ hôtel ?', ["l'", 'le', 'la'], 'H u hôtel se ne izgovara (nijemi h) → l\'.', 'Gdje je hotel?'),
      I('Koja je riječ ženskog roda?', ['nation', 'garage', 'moment'], 'Riječi na -tion su gotovo uvijek ženskog roda: la nation.', ''),
      I('___ fromage est très bon.', ['Le', 'La', "L'"], 'Fromage je muškog roda → le.', 'Sir je vrlo dobar.'),
      S('Le chat est sur la table.', 'Mačka je na stolu.'),
      S('Les enfants aiment le chocolat.', 'Djeca vole čokoladu.'),
    ],
  },
  // ───────────── 2
  {
    id: 'clan-neodredeni', naslov: 'Članovi un, une, des', kratko: 'Neodređeni član',
    teorija: [
      P('Kad o nečemu govorimo prvi put ili općenito „neki, jedan”, koristimo neodređeni član.'),
      T([['', 'jednina', 'množina'], ['muški rod', 'un', 'des'], ['ženski rod', 'une', 'des']]),
      E('un livre', '(jedna) knjiga'), E('une pomme', '(jedna) jabuka'), E('des amis', '(neki) prijatelji'),
      N('Nakon glagola <b>aimer, adorer, détester</b> (voljeti, obožavati, mrziti) govorimo općenito, pa ide određeni član: <b>J\'aime le café.</b>'),
    ],
    vjezbe: [
      I("J'ai ___ chien.", ['un', 'une', 'des'], 'Chien je muškog roda → un.', 'Imam psa.'),
      I("C'est ___ belle ville.", ['une', 'un', 'des'], 'Ville je ženskog roda → une.', 'To je lijep grad.'),
      I('Il y a ___ enfants dans le parc.', ['des', 'un', 'une'], 'Množina → des.', 'U parku ima djece.'),
      I('Elle a ___ idée.', ['une', 'un', 'des'], 'Idée je ženskog roda → une.', 'Ona ima ideju.'),
      I("Je voudrais ___ café, s'il vous plaît.", ['un', 'une', 'des'], 'Café je muškog roda → un.', 'Htjela bih kavu, molim.'),
      I('Nous avons ___ questions.', ['des', 'une', 'un'], 'Questions je množina → des.', 'Imamo pitanja.'),
      I("J'aime ___ café.", ['le', 'un', 'des'], 'Nakon aimer govorimo općenito → određeni član le.', 'Volim kavu.'),
      I('Il y a ___ pharmacie près d\'ici ?', ['une', 'un', 'des'], 'Pharmacie je ženskog roda → une.', 'Ima li ljekarna u blizini?'),
      S("J'ai une sœur et un frère.", 'Imam sestru i brata.'),
      S('Il y a des fleurs dans le jardin.', 'U vrtu ima cvijeća.'),
    ],
  },
  // ───────────── 3
  {
    id: 'etre', naslov: 'Glagol être (biti)', kratko: 'Zamjenice i glagol biti',
    teorija: [
      P('Glagol <b>être</b> (biti) je nepravilan i treba ga naučiti napamet.'),
      T([['zamjenica', 'être'], ['je (ja)', 'suis'], ['tu (ti)', 'es'], ['il / elle / on (on, ona)', 'est'], ['nous (mi)', 'sommes'], ['vous (vi / Vi)', 'êtes'], ['ils / elles (oni, one)', 'sont']]),
      E('Je suis fatiguée.', 'Umorna sam.'), E('Nous sommes à Paris.', 'Mi smo u Parizu.'), E('Vous êtes très gentille.', 'Vrlo ste ljubazni.'),
      N('<b>Vous</b> znači „vi” (više osoba), ali i pristojno „Vi”. <b>On</b> se u govoru često koristi umjesto „mi”. <b>Ils</b> se koristi i za mješovitu skupinu muškaraca i žena.'),
    ],
    vjezbe: [
      I('Je ___ fatigué.', ['suis', 'es', 'est'], 'Je → suis.', 'Umoran sam.'),
      I('Nous ___ à Paris.', ['sommes', 'êtes', 'sont'], 'Nous → sommes.', 'Mi smo u Parizu.'),
      I('Vous ___ très gentille, madame.', ['êtes', 'sommes', 'est'], 'Vous → êtes.', 'Vrlo ste ljubazni, gospođo.'),
      I('Elles ___ sœurs.', ['sont', 'est', 'sommes'], 'Elles → sont.', 'One su sestre.'),
      I('Tu ___ prête ?', ['es', 'est', 'suis'], 'Tu → es.', 'Jesi li spremna?'),
      I('___ est médecin.', ['Elle', 'Elles', 'Je'], 'Est ide uz il / elle → Elle.', 'Ona je liječnica.'),
      I('Pierre et Marie ___ mariés.', ['sont', 'est', 'êtes'], 'Dvije osobe = ils → sont.', 'Pierre i Marie su vjenčani.'),
      I('Mon mari ___ à la maison.', ['est', 'es', 'sont'], 'Mon mari = il → est.', 'Moj muž je kod kuće.'),
      S('Je suis à la maison.', 'Ja sam kod kuće.'),
      S('Vous êtes très gentil.', 'Vrlo ste ljubazni.'),
    ],
  },
  // ───────────── 4
  {
    id: 'avoir', naslov: 'Glagol avoir (imati)', kratko: 'Imati i izrazi s njim',
    teorija: [
      P('Glagol <b>avoir</b> (imati) također je nepravilan i jedan od najvažnijih.'),
      T([['zamjenica', 'avoir'], ["j'", 'ai'], ['tu', 'as'], ['il / elle / on', 'a'], ['nous', 'avons'], ['vous', 'avez'], ['ils / elles', 'ont']]),
      E("J'ai deux enfants.", 'Imam dvoje djece.'), E("J'ai soixante ans.", 'Imam šezdeset godina.'),
      N('Francuzi „imaju” ono što mi „jesmo”: <b>avoir faim</b> (biti gladan), <b>avoir soif</b> (biti žedan), <b>avoir froid</b> (biti hladno), <b>avoir chaud</b> (biti vruće), <b>avoir … ans</b> (imati … godina).'),
    ],
    vjezbe: [
      I("J'___ deux enfants.", ['ai', 'as', 'a'], "J' → ai.", 'Imam dvoje djece.'),
      I('Elle ___ un chat.', ['a', 'as', 'ont'], 'Elle → a.', 'Ona ima mačku.'),
      I('Nous ___ faim.', ['avons', 'avez', 'ont'], 'Nous → avons. Avoir faim = biti gladan.', 'Gladni smo.'),
      I('Ils ___ une grande maison.', ['ont', 'a', 'avons'], 'Ils → ont.', 'Oni imaju veliku kuću.'),
      I('Vous ___ des questions ?', ['avez', 'avons', 'as'], 'Vous → avez.', 'Imate li pitanja?'),
      I('Ma petite-fille ___ onze ans.', ['a', 'est', 'as'], 'Godine se „imaju”: elle a onze ans.', 'Moja unuka ima jedanaest godina.'),
      I('Kako se kaže „Hladno mi je”?', ["J'ai froid.", 'Je suis froid.', "J'ai froide."], 'Hladnoća se „ima”: avoir froid. Froid se tu ne mijenja.', ''),
      I('Tu ___ soif ?', ['as', 'es', 'a'], 'Tu → as. Avoir soif = biti žedan.', 'Jesi li žedan?'),
      S("J'ai soif et j'ai faim.", 'Žedna sam i gladna sam.'),
      S('Nous avons une petite maison.', 'Imamo malu kuću.'),
    ],
  },
  // ───────────── 5
  {
    id: 'er', naslov: 'Glagoli na -er', kratko: 'Prezent pravilnih glagola',
    teorija: [
      P('Najveća skupina glagola završava na <b>-er</b> (parler, aimer, manger…). Odbaci se -er i doda nastavak:'),
      T([['', 'parler (govoriti)'], ['je', 'parle'], ['tu', 'parles'], ['il / elle', 'parle'], ['nous', 'parlons'], ['vous', 'parlez'], ['ils / elles', 'parlent']]),
      E('Je parle français.', 'Govorim francuski.'), E("J'aime le thé.", 'Volim čaj.'), E('Nous mangeons à midi.', 'Jedemo u podne.'),
      N('Oblici <b>parle, parles, parlent</b> izgovaraju se potpuno isto! Ispred samoglasnika je → <b>j\'</b> (j\'aime). Kod manger se piše <b>nous mangeons</b> (s e).'),
    ],
    vjezbe: [
      I('Je ___ français.', ['parle', 'parles', 'parlons'], 'Je → -e.', 'Govorim francuski.'),
      I('Tu ___ la télé ?', ['regardes', 'regarde', 'regardez'], 'Tu → -es.', 'Gledaš li televiziju?'),
      I('Nous ___ à huit heures.', ['mangeons', 'mangons', 'mangez'], 'Nous → -ons, a kod manger ostaje e: mangeons.', 'Jedemo u osam sati.'),
      I('Vous ___ où ?', ['habitez', 'habitons', 'habitent'], 'Vous → -ez.', 'Gdje stanujete?'),
      I('Ils ___ la musique.', ['aiment', 'aimez', 'aime'], 'Ils → -ent (ne izgovara se).', 'Oni vole glazbu.'),
      I('Elle ___ beaucoup.', ['travaille', 'travailles', 'travaillent'], 'Elle → -e.', 'Ona puno radi.'),
      I("J'___ le thé.", ['aime', 'aimes', 'aimons'], "J' → -e.", 'Volim čaj.'),
      I('Mes amis ___ demain.', ['arrivent', 'arrive', 'arrivez'], 'Mes amis = ils → -ent.', 'Moji prijatelji stižu sutra.'),
      S('Nous parlons un peu français.', 'Govorimo malo francuski.'),
      S('Elle cherche ses lunettes.', 'Ona traži svoje naočale.'),
    ],
  },
  // ───────────── 6
  {
    id: 'negacija', naslov: 'Niječnica ne … pas', kratko: 'Kako reći „ne”',
    teorija: [
      P('Niječnica ima dva dijela: <b>ne</b> ide ispred glagola, <b>pas</b> iza njega. Ispred samoglasnika ne → <b>n\'</b>.'),
      E('Je ne parle pas anglais.', 'Ne govorim engleski.'), E("Il n'aime pas le fromage.", 'Ne voli sir.'),
      P('Nakon niječnice <b>un, une, des, du, de la</b> postaju samo <b>de</b>:'),
      E("Je n'ai pas de voiture.", 'Nemam auto.'),
      T([['izraz', 'značenje'], ['ne … pas', 'ne'], ['ne … jamais', 'nikad'], ['ne … plus', 'više ne'], ['ne … rien', 'ništa']]),
      N('U svakodnevnom govoru Francuzi često ispuste „ne”: <b>Je sais pas.</b> U pismu ga uvijek pišemo.'),
    ],
    vjezbe: [
      I('Je ___ parle pas anglais.', ['ne', "n'", 'pas'], 'Parle počinje suglasnikom → ne.', 'Ne govorim engleski.'),
      I('Il ___ aime pas le fromage.', ["n'", 'ne', 'pas'], 'Aime počinje samoglasnikom → n\'.', 'On ne voli sir.'),
      I("Je n'ai pas ___ voiture.", ['de', 'une', 'la'], 'Nakon niječnice une → de.', 'Nemam auto.'),
      I('Nous ne sommes ___ fatigués.', ['pas', 'ne', 'de'], 'Drugi dio niječnice je pas.', 'Nismo umorni.'),
      I('Elle ne mange ___ de viande.', ['jamais', 'toujours', 'rien'], 'Nikad = ne … jamais.', 'Ona nikad ne jede meso.'),
      I('Je ne comprends ___.', ['rien', 'jamais', 'plus'], 'Ništa = ne … rien.', 'Ništa ne razumijem.'),
      I("Ils n'habitent ___ ici.", ['plus', 'jamais', 'rien'], 'Više ne = ne … plus.', 'Oni više ne žive ovdje.'),
      I("Elle n'a pas ___ enfants.", ['d\'', 'des', 'les'], 'Nakon niječnice des → de, a ispred samoglasnika d\'.', 'Ona nema djece.'),
      S('Je ne parle pas allemand.', 'Ne govorim njemački.'),
      S("Nous n'avons pas de chat.", 'Nemamo mačku.'),
    ],
  },
  // ───────────── 7
  {
    id: 'pridjevi', naslov: 'Pridjevi', kratko: 'Rod, broj i mjesto pridjeva',
    teorija: [
      P('Pridjev se slaže s imenicom u rodu i broju. Pravilo: ženski rod <b>+e</b>, množina <b>+s</b>.'),
      T([['', 'jednina', 'množina'], ['muški', 'petit', 'petits'], ['ženski', 'petite', 'petites']]),
      P('Većina pridjeva stoji <b>iza</b> imenice: <b>une voiture rouge</b>. Nekoliko kratkih stoji <b>ispred</b>: beau, bon, grand, petit, jeune, vieux, nouveau.'),
      E('une robe rouge', 'crvena haljina'), E('une petite maison', 'mala kuća'),
      T([['muški', 'ženski'], ['beau', 'belle'], ['nouveau', 'nouvelle'], ['vieux', 'vieille'], ['blanc', 'blanche'], ['heureux', 'heureuse']]),
      N('Ako pridjev već završava na <b>e</b> (rouge, jeune), u ženskom rodu se ne mijenja.'),
    ],
    vjezbe: [
      I('Elle porte une robe ___.', ['rouge', 'rouges', 'rougee'], 'Rouge već završava na e – ne mijenja se.', 'Ona nosi crvenu haljinu.'),
      I('Ma sœur est très ___.', ['grande', 'grand', 'grands'], 'Sœur je ženskog roda → grande.', 'Moja sestra je vrlo visoka.'),
      I('Les fleurs sont ___.', ['belles', 'beaux', 'belle'], 'Fleurs = ženski rod, množina → belles.', 'Cvijeće je lijepo.'),
      I("C'est une ___ maison.", ['vieille', 'vieux', 'vieil'], 'Ženski rod od vieux je vieille.', 'To je stara kuća.'),
      I('Elle est très ___.', ['heureuse', 'heureux', 'heureuses'], 'Ženski rod jednine od heureux → heureuse.', 'Ona je vrlo sretna.'),
      I('Koji je izraz točan?', ['un livre intéressant', 'un intéressant livre', 'une livre intéressante'], 'Većina pridjeva ide iza imenice, a livre je muškog roda.', ''),
      I("J'ai deux ___ chats.", ['petits', 'petites', 'petit'], 'Chats = muški rod, množina → petits.', 'Imam dvije male mačke.'),
      I('Les enfants sont ___.', ['contents', 'content', 'contentes'], 'Enfants = muški rod (ili mješovito), množina → contents.', 'Djeca su zadovoljna.'),
      S("J'habite dans une petite maison blanche.", 'Živim u maloj bijeloj kući.'),
      S('Ma voisine est très gentille.', 'Moja susjeda je vrlo ljubazna.'),
    ],
  },
  // ───────────── 8
  {
    id: 'pitanja', naslov: 'Pitanja', kratko: 'Kako postaviti pitanje',
    teorija: [
      P('Pitanje možemo postaviti na tri načina:'),
      E('Tu viens ?', '1. samo intonacijom (u govoru)'),
      E('Est-ce que tu viens ?', '2. s „est-ce que” (uvijek točno)'),
      E('Viens-tu ?', '3. zamjenom mjesta (svečanije)'),
      T([['upitna riječ', 'značenje'], ['où', 'gdje'], ['quand', 'kada'], ['comment', 'kako'], ['pourquoi', 'zašto'], ['combien', 'koliko'], ['qui', 'tko'], ["qu'est-ce que", 'što'], ['quel / quelle', 'koji / koja']]),
      E('Comment allez-vous ?', 'Kako ste?'), E('Combien ça coûte ?', 'Koliko to košta?'),
      N('Na francuskom se ispred <b>? ! : ;</b> piše razmak.'),
    ],
    vjezbe: [
      I('___ est la gare ?', ['Où', 'Quand', 'Qui'], 'Gdje = où.', 'Gdje je kolodvor?'),
      I('___ tu t\'appelles ?', ['Comment', 'Pourquoi', 'Combien'], 'Kako = comment.', 'Kako se zoveš?'),
      I('___ coûte ce pain ?', ['Combien', 'Comment', 'Quel'], 'Koliko = combien.', 'Koliko košta ovaj kruh?'),
      I('___ est-ce que tu pars ?', ['Quand', 'Qui', 'Quel'], 'Kada = quand.', 'Kada odlaziš?'),
      I('___ heure est-il ?', ['Quelle', 'Quel', 'Quels'], 'Heure je ženskog roda → quelle.', 'Koliko je sati?'),
      I('___-vous français ?', ['Parlez', 'Parle', 'Parlons'], 'Uz vous ide parlez – ovdje zamijenjenog mjesta.', 'Govorite li francuski?'),
      I('___ tu aimes le café ?', ['Est-ce que', "Qu'est-ce que", 'Est-ce'], 'Da/ne pitanje → est-ce que.', 'Voliš li kavu?'),
      I('___ tu fais ce soir ?', ["Qu'est-ce que", 'Est-ce que', 'Quel'], 'Što = qu\'est-ce que.', 'Što radiš večeras?'),
      S('Est-ce que vous parlez anglais ?', 'Govorite li engleski?'),
      S('Où habitez-vous ?', 'Gdje stanujete?'),
    ],
  },
  // ───────────── 9
  {
    id: 'posvojni', naslov: 'Moj, tvoj, njegov…', kratko: 'Posvojni pridjevi',
    teorija: [
      T([['', 'muški', 'ženski', 'množina'], ['moj', 'mon', 'ma', 'mes'], ['tvoj', 'ton', 'ta', 'tes'], ['njegov / njezin', 'son', 'sa', 'ses'], ['naš', 'notre', 'notre', 'nos'], ['vaš', 'votre', 'votre', 'vos'], ['njihov', 'leur', 'leur', 'leurs']]),
      E('ma mère', 'moja majka'), E('mon père', 'moj otac'), E('mes enfants', 'moja djeca'),
      N('Važno: <b>son / sa</b> slaže se s onim što se posjeduje, a ne s vlasnikom! <b>sa maison</b> = njegova ILI njezina kuća. Ispred samoglasnika i ženske riječi idu <b>mon, ton, son</b>: <b>mon amie</b>.'),
    ],
    vjezbe: [
      I("C'est ___ mère.", ['ma', 'mon', 'mes'], 'Mère je ženskog roda → ma.', 'To je moja majka.'),
      I('___ enfants sont gentils.', ['Mes', 'Mon', 'Ma'], 'Množina → mes.', 'Moja djeca su dobra.'),
      I('Pierre aime ___ voiture.', ['sa', 'son', 'ses'], 'Voiture je ženskog roda → sa (bez obzira što je Pierre muškarac).', 'Pierre voli svoj auto.'),
      I('Marie cherche ___ sac.', ['son', 'sa', 'ses'], 'Sac je muškog roda → son (bez obzira što je Marie žena).', 'Marie traži svoju torbu.'),
      I('___ amie s\'appelle Ana.', ['Mon', 'Ma', 'Mes'], 'Amie počinje samoglasnikom → mon (iako je ženskog roda).', 'Moja prijateljica se zove Ana.'),
      I('Nous aimons ___ maison.', ['notre', 'nos', 'votre'], 'Naša, jednina → notre.', 'Volimo našu kuću.'),
      I('Ils visitent ___ grands-parents.', ['leurs', 'leur', 'ses'], 'Njihovi, množina → leurs.', 'Oni posjećuju svoje bake i djedove.'),
      I('Madame, c\'est ___ sac ?', ['votre', 'vos', 'ton'], 'Pristojno „Vaš”, jednina → votre.', 'Gospođo, je li to Vaša torba?'),
      S('Ma fille habite à Zagreb.', 'Moja kći živi u Zagrebu.'),
      S('Voici notre jardin.', 'Evo našeg vrta.'),
    ],
  },
  // ───────────── 10
  {
    id: 'spojeni', naslov: 'Au, aux, du, des', kratko: 'Spajanje à i de s članom',
    teorija: [
      P('Prijedlozi <b>à</b> (u, na, k) i <b>de</b> (od, iz) stapaju se s članovima <b>le</b> i <b>les</b>:'),
      T([['', '+ le', '+ la', "+ l'", '+ les'], ['à', 'au', 'à la', "à l'", 'aux'], ['de', 'du', 'de la', "de l'", 'des']]),
      E('Je vais au marché.', 'Idem na tržnicu.'), E('Nous allons à la plage.', 'Idemo na plažu.'), E('la voiture du voisin', 'susjedov auto'),
      N('S <b>la</b> i <b>l\'</b> nema spajanja – samo s <b>le</b> i <b>les</b>.'),
    ],
    vjezbe: [
      I('Je vais ___ marché.', ['au', 'à le', 'à la'], 'À + le = au.', 'Idem na tržnicu.'),
      I('Nous allons ___ plage.', ['à la', 'au', 'aux'], 'Plage je ženskog roda → à la (bez spajanja).', 'Idemo na plažu.'),
      I('Elle parle ___ enfants.', ['aux', 'à les', 'au'], 'À + les = aux.', 'Ona razgovara s djecom.'),
      I('Il revient ___ bureau.', ['du', 'de le', 'de la'], 'De + le = du.', 'Vraća se iz ureda.'),
      I("C'est la voiture ___ voisine.", ['de la', 'du', 'des'], 'Voisine je ženskog roda → de la.', 'To je susjedin auto.'),
      I("J'ai mal ___ tête.", ['à la', 'au', 'aux'], 'Tête je ženskog roda → à la. Avoir mal à = boljeti.', 'Boli me glava.'),
      I('Tu vas ___ hôpital ?', ["à l'", 'au', 'à la'], 'Hôpital počinje nijemim h → à l\'.', 'Ideš li u bolnicu?'),
      I("J'ai mal ___ dents.", ['aux', 'au', 'à les'], 'Dents je množina → aux.', 'Bole me zubi.'),
      S('Je vais au cinéma avec mon mari.', 'Idem u kino sa svojim mužem.'),
      S('Le chien du voisin est noir.', 'Susjedov pas je crn.'),
    ],
  },
  // ───────────── 11
  {
    id: 'partitiv', naslov: 'Du pain, de la viande', kratko: 'Dijelni član (količina)',
    teorija: [
      P('Kad govorimo o <b>neodređenoj količini</b> nečega (malo kruha, nešto vode), Francuzi koriste dijelni član. Hrvatski ga nema.'),
      T([['rod', 'član', 'primjer'], ['muški', 'du', 'du pain'], ['ženski', 'de la', 'de la viande'], ['samoglasnik', "de l'", "de l'eau"], ['množina', 'des', 'des fruits']]),
      E('Je bois du café.', 'Pijem kavu.'), E('Elle achète de la viande.', 'Kupuje meso.'),
      N('Nakon niječnice i izraza količine ostaje samo <b>de</b>: <b>pas de pain</b>, <b>beaucoup de sucre</b>, <b>un kilo de pommes</b>.'),
    ],
    vjezbe: [
      I('Je bois ___ lait.', ['du', 'de la', 'le'], 'Lait je muškog roda → du.', 'Pijem mlijeko.'),
      I('Tu veux ___ eau ?', ["de l'", 'du', 'de la'], 'Eau počinje samoglasnikom → de l\'.', 'Hoćeš li vode?'),
      I('Elle achète ___ viande.', ['de la', 'du', 'des'], 'Viande je ženskog roda → de la.', 'Ona kupuje meso.'),
      I('Je ne mange pas ___ pain.', ['de', 'du', 'le'], 'Nakon niječnice → de.', 'Ne jedem kruh.'),
      I('Il y a beaucoup ___ monde.', ['de', 'du', 'des'], 'Nakon beaucoup → de.', 'Ima puno ljudi.'),
      I('Je voudrais un kilo ___ tomates.', ['de', 'des', 'du'], 'Nakon količine (un kilo) → de.', 'Htjela bih kilogram rajčica.'),
      I('Nous mangeons ___ fruits.', ['des', 'du', 'de la'], 'Množina → des.', 'Jedemo voće.'),
      I('Tu mets ___ sucre dans ton café ?', ['du', 'de la', 'des'], 'Sucre je muškog roda → du.', 'Stavljaš li šećer u kavu?'),
      S('Je prends du pain et du fromage.', 'Uzimam kruh i sir.'),
      S('Elle ne boit pas de café.', 'Ona ne pije kavu.'),
    ],
  },
  // ───────────── 12
  {
    id: 'aller', naslov: 'Aller i bliska budućnost', kratko: 'Ići + „upravo ću”',
    teorija: [
      T([['', 'aller (ići)'], ['je', 'vais'], ['tu', 'vas'], ['il / elle', 'va'], ['nous', 'allons'], ['vous', 'allez'], ['ils / elles', 'vont']]),
      P('Najlakši način za budućnost: <b>aller + infinitiv</b> (futur proche).'),
      E('Je vais manger.', 'Jest ću. / Idem jesti.'), E('Nous allons voyager.', 'Putovat ćemo.'), E('Il va pleuvoir.', 'Kišit će.'),
      N('<b>Ça va ?</b> = Kako je? / Je li sve u redu? Odgovor: <b>Ça va bien, merci.</b>'),
    ],
    vjezbe: [
      I('Je ___ à Paris demain.', ['vais', 'va', 'vas'], 'Je → vais.', 'Sutra idem u Pariz.'),
      I('Nous ___ au restaurant.', ['allons', 'allez', 'vont'], 'Nous → allons.', 'Idemo u restoran.'),
      I('Ils ___ partir.', ['vont', 'vais', 'allons'], 'Ils → vont.', 'Oni će otići.'),
      I('Tu ___ bien ?', ['vas', 'va', 'vais'], 'Tu → vas.', 'Jesi li dobro?'),
      I('Demain, je vais ___ ma sœur.', ['appeler', 'appelle', 'appelé'], 'Nakon aller ide infinitiv → appeler.', 'Sutra ću nazvati sestru.'),
      I('Vous allez ___ le train ?', ['prendre', 'prenez', 'pris'], 'Nakon aller ide infinitiv → prendre.', 'Hoćete li ići vlakom?'),
      I('Il va ___.', ['pleuvoir', 'pleut', 'plu'], 'Infinitiv glagola „kišiti” je pleuvoir.', 'Kišit će.'),
      I('Elle ___ faire un gâteau.', ['va', 'vas', 'vont'], 'Elle → va.', 'Ona će napraviti kolač.'),
      S('Nous allons voyager en France.', 'Putovat ćemo u Francusku.'),
      S('Je vais faire les courses.', 'Idem u kupnju.'),
    ],
  },
  // ───────────── 13
  {
    id: 'ir-re', naslov: 'Glagoli na -ir i -re', kratko: 'finir, attendre…',
    teorija: [
      T([['', 'finir (završiti)', 'attendre (čekati)'], ['je', 'finis', "j'attends"], ['tu', 'finis', 'attends'], ['il / elle', 'finit', 'attend'], ['nous', 'finissons', 'attendons'], ['vous', 'finissez', 'attendez'], ['ils / elles', 'finissent', 'attendent']]),
      P('Kao <b>finir</b>: choisir (birati), grandir (rasti), réussir (uspjeti). Kao <b>attendre</b>: vendre (prodavati), entendre (čuti), répondre (odgovoriti), descendre (sići).'),
      E('Je finis à cinq heures.', 'Završavam u pet.'), E("J'attends le bus.", 'Čekam autobus.'),
      N('Kod -ir glagola u množini se pojavljuje <b>-iss-</b>: nous fin<b>iss</b>ons.'),
    ],
    vjezbe: [
      I('Je ___ mon travail à 17 heures.', ['finis', 'finit', 'finissons'], 'Je → finis.', 'Završavam posao u 17 sati.'),
      I('Nous ___ le menu.', ['choisissons', 'choisons', 'choisissez'], 'Nous → -issons.', 'Biramo jelovnik.'),
      I('Ils ___ le bus.', ['attendent', 'attendons', 'attend'], 'Ils → -ent.', 'Oni čekaju autobus.'),
      I('Elle ___ au téléphone.', ['répond', 'réponds', 'répondent'], 'Elle → répond (bez nastavka).', 'Ona se javlja na telefon.'),
      I('Vous ___ votre maison ?', ['vendez', 'vendons', 'vendent'], 'Vous → -ez.', 'Prodajete li svoju kuću?'),
      I("Tu m'___ ?", ['entends', 'entend', 'entendez'], 'Tu → entends.', 'Čuješ li me?'),
      I('Les enfants ___ vite.', ['grandissent', 'grandent', 'grandissons'], 'Ils → -issent.', 'Djeca brzo rastu.'),
      I('Je ___ du train.', ['descends', 'descend', 'descendons'], 'Je → descends.', 'Silazim s vlaka.'),
      S("J'attends mon mari devant la gare.", 'Čekam muža ispred kolodvora.'),
      S('Nous finissons à six heures.', 'Završavamo u šest sati.'),
    ],
  },
  // ───────────── 14
  {
    id: 'nepravilni', naslov: 'Faire, prendre, vouloir, pouvoir', kratko: 'Četiri važna nepravilna glagola',
    teorija: [
      T([['', 'faire', 'prendre', 'vouloir', 'pouvoir'], ['je', 'fais', 'prends', 'veux', 'peux'], ['tu', 'fais', 'prends', 'veux', 'peux'], ['il', 'fait', 'prend', 'veut', 'peut'], ['nous', 'faisons', 'prenons', 'voulons', 'pouvons'], ['vous', 'faites', 'prenez', 'voulez', 'pouvez'], ['ils', 'font', 'prennent', 'veulent', 'peuvent']]),
      P('faire = raditi, činiti · prendre = uzeti · vouloir = htjeti · pouvoir = moći'),
      E('Il fait beau.', 'Lijepo je vrijeme.'), E('Je prends le bus.', 'Idem autobusom.'), E('Je peux entrer ?', 'Mogu li ući?'),
      N('Umjesto <b>je veux</b> (hoću) pristojnije je reći <b>je voudrais</b> (htjela bih).'),
    ],
    vjezbe: [
      I("Qu'est-ce que vous ___ ?", ['faites', 'faisez', 'font'], 'Vous → faites (nepravilno!).', 'Što radite?'),
      I('Je ___ un café.', ['prends', 'prend', 'prenons'], 'Je → prends.', 'Uzimam kavu.'),
      I('Nous ___ partir.', ['voulons', 'veulons', 'voulez'], 'Nous → voulons.', 'Želimo otići.'),
      I('Tu ___ m\'aider ?', ['peux', 'peut', 'pouvez'], 'Tu → peux.', 'Možeš li mi pomoći?'),
      I('Ils ___ du sport.', ['font', 'faisent', 'fait'], 'Ils → font.', 'Oni se bave sportom.'),
      I('Elle ___ le train.', ['prend', 'prends', 'prennent'], 'Elle → prend.', 'Ona ide vlakom.'),
      I("Je ___ un thé, s'il vous plaît.", ['voudrais', 'voulais', 'voulu'], 'Pristojno: je voudrais.', 'Htjela bih čaj, molim.'),
      I('Les enfants ___ jouer dehors.', ['veulent', 'voulent', 'veut'], 'Ils → veulent.', 'Djeca se žele igrati vani.'),
      S("Il fait beau aujourd'hui.", 'Danas je lijepo vrijeme.'),
      S('Est-ce que je peux entrer ?', 'Mogu li ući?'),
    ],
  },
  // ───────────── 15
  {
    id: 'pokazni', naslov: 'Ce, cet, cette, ces', kratko: 'Ovaj, ova, ovi',
    teorija: [
      T([['', 'oblik', 'primjer'], ['muški', 'ce', 'ce livre'], ['muški + samoglasnik', 'cet', 'cet homme'], ['ženski', 'cette', 'cette robe'], ['množina', 'ces', 'ces enfants']]),
      E('Ce pain est délicieux.', 'Ovaj kruh je ukusan.'), E('Cette année', 'ove godine'), E('Ce soir', 'večeras'),
      N('Ako treba naglasiti „ovaj ovdje” ili „onaj tamo”, dodaje se <b>-ci</b> ili <b>-là</b>: ce livre-ci, ce livre-là.'),
    ],
    vjezbe: [
      I('___ livre est intéressant.', ['Ce', 'Cet', 'Cette'], 'Livre je muškog roda, počinje suglasnikom → ce.', 'Ova knjiga je zanimljiva.'),
      I('___ homme est mon voisin.', ['Cet', 'Ce', 'Cette'], 'Muški rod + nijemi h → cet.', 'Ovaj čovjek je moj susjed.'),
      I('___ robe est jolie.', ['Cette', 'Ce', 'Ces'], 'Robe je ženskog roda → cette.', 'Ova haljina je lijepa.'),
      I('___ chaussures sont chères.', ['Ces', 'Cette', 'Ce'], 'Množina → ces.', 'Ove cipele su skupe.'),
      I("J'aime ___ hôtel.", ['cet', 'ce', 'cette'], 'Hôtel je muški, počinje nijemim h → cet.', 'Volim ovaj hotel.'),
      I('___ soir, nous sortons.', ['Ce', 'Cette', 'Cet'], 'Soir je muškog roda → ce.', 'Večeras izlazimo.'),
      I('___ année, je vais en France.', ['Cette', 'Cet', 'Ce'], 'Année je ženskog roda → cette.', 'Ove godine idem u Francusku.'),
      I('Tu connais ___ gens ?', ['ces', 'ce', 'cette'], 'Gens je množina → ces.', 'Poznaješ li te ljude?'),
      S('Cette maison est très vieille.', 'Ova kuća je vrlo stara.'),
      S("Je voudrais ce pain, s'il vous plaît.", 'Htjela bih ovaj kruh, molim.'),
    ],
  },
  // ───────────── 16
  {
    id: 'povratni', naslov: 'Povratni glagoli', kratko: 'se lever, s\'appeler…',
    teorija: [
      P('Povratni glagoli imaju zamjenicu kao naš „se” – ali ona se mijenja po osobi:'),
      T([['', 'se laver (prati se)'], ['je', 'me lave'], ['tu', 'te laves'], ['il / elle', 'se lave'], ['nous', 'nous lavons'], ['vous', 'vous lavez'], ['ils / elles', 'se lavent']]),
      E("Je m'appelle Ana.", 'Zovem se Ana.'), E('Je me lève à sept heures.', 'Ustajem u sedam.'),
      N('Ispred samoglasnika: me → <b>m\'</b>, te → <b>t\'</b>, se → <b>s\'</b>.'),
    ],
    vjezbe: [
      I('Je ___ lève à sept heures.', ['me', 'te', 'se'], 'Je → me.', 'Ustajem u sedam sati.'),
      I('Comment tu ___ appelles ?', ["t'", 'te', "s'"], 'Tu → te, ispred samoglasnika t\'.', 'Kako se zoveš?'),
      I('Elle ___ promène dans le parc.', ['se', 'me', 'te'], 'Elle → se.', 'Ona šeta parkom.'),
      I('Nous ___ reposons.', ['nous', 'vous', 'se'], 'Nous → nous.', 'Odmaramo se.'),
      I('Vous ___ habillez ?', ['vous', 'nous', 'se'], 'Vous → vous.', 'Oblačite li se?'),
      I('Ils ___ amusent bien.', ["s'", 'se', 'nous'], 'Ils → se, ispred samoglasnika s\'.', 'Dobro se zabavljaju.'),
      I('Je ne ___ souviens pas.', ['me', "m'", 'se'], 'Je → me (souviens počinje suglasnikom).', 'Ne sjećam se.'),
      I('Tu ___ couches tard ?', ['te', 'se', 'me'], 'Tu → te.', 'Ideš li kasno spavati?'),
      S('Je me couche tard.', 'Kasno liježem.'),
      S('Les enfants se lavent les mains.', 'Djeca peru ruke.'),
    ],
  },
  // ───────────── 17
  {
    id: 'pc-avoir', naslov: 'Prošlo vrijeme s avoir', kratko: 'Passé composé (1)',
    teorija: [
      P('<b>Passé composé</b> je glavno prošlo vrijeme. Tvori se: <b>avoir</b> (u prezentu) + <b>particip</b>.'),
      T([['glagol', 'particip'], ['-er: parler', 'parlé'], ['-ir: finir', 'fini'], ['-re: attendre', 'attendu']]),
      E("J'ai mangé.", 'Jela sam.'), E('Nous avons fini.', 'Završili smo.'),
      T([['nepravilni', 'particip'], ['faire', 'fait'], ['prendre', 'pris'], ['avoir', 'eu'], ['être', 'été'], ['voir', 'vu'], ['boire', 'bu'], ['lire', 'lu'], ['dire', 'dit']]),
      N('Niječnica obuhvaća <b>avoir</b>: <b>Je n\'ai pas mangé.</b> (Nisam jela.)'),
    ],
    vjezbe: [
      I("Hier, j'___ mangé une pizza.", ['ai', 'suis', 'as'], 'Manger ide s avoir, je → ai.', 'Jučer sam jela pizzu.'),
      I('Nous avons ___ le film.', ['vu', 'voir', 'vois'], 'Particip od voir je vu.', 'Gledali smo film.'),
      I('Elle a ___ un gâteau.', ['fait', 'faire', 'faité'], 'Particip od faire je fait.', 'Ona je napravila kolač.'),
      I('Vous avez ___ le bus ?', ['pris', 'prendu', 'prenez'], 'Particip od prendre je pris.', 'Jeste li išli autobusom?'),
      I('Ils ont ___ toute la nuit.', ['dormi', 'dormé', 'dormu'], 'Dormir → dormi.', 'Spavali su cijelu noć.'),
      I('Tu as ___ mon message ?', ['lu', 'lis', 'lisé'], 'Particip od lire je lu.', 'Jesi li pročitao moju poruku?'),
      I("J'ai ___ une heure.", ['attendu', 'attendé', 'attendi'], '-re glagoli → -u: attendu.', 'Čekala sam sat vremena.'),
      I("Je ___ pas compris.", ["n'ai", 'ai ne', 'ne suis'], 'Niječnica obuhvaća avoir: je n\'ai pas compris.', 'Nisam razumjela.'),
      S("Nous avons visité Paris l'année dernière.", 'Prošle godine smo posjetili Pariz.'),
      S("Je n'ai pas compris la question.", 'Nisam razumjela pitanje.'),
    ],
  },
  // ───────────── 18
  {
    id: 'pc-etre', naslov: 'Prošlo vrijeme s être', kratko: 'Passé composé (2)',
    teorija: [
      P('Neki glagoli – uglavnom glagoli <b>kretanja</b> – tvore prošlo vrijeme s <b>être</b> umjesto avoir:'),
      P('aller, venir, arriver, partir, entrer, sortir, monter, descendre, naître, mourir, rester, tomber, retourner, revenir, devenir'),
      P('S être idu i svi <b>povratni</b> glagoli: je me suis levée.'),
      E('Je suis allée au marché.', 'Išla sam na tržnicu.'), E('Ils sont partis.', 'Otišli su.'),
      N('Uz être se particip slaže s osobom kao pridjev: žena <b>+e</b>, množina <b>+s</b>: elle est allé<b>e</b>, nous sommes allé<b>s</b>, elles sont allé<b>es</b>.'),
    ],
    vjezbe: [
      I('Je ___ allé au marché.', ['suis', 'ai', 'es'], 'Aller ide s être, je → suis.', 'Išao sam na tržnicu.'),
      I('Elle est ___ hier.', ['arrivée', 'arrivé', 'arrivés'], 'Elle → particip dobiva -e.', 'Stigla je jučer.'),
      I('Nous sommes ___ à la maison.', ['restés', 'resté', 'restée'], 'Nous (muškarci ili mješovito) → -s.', 'Ostali smo kod kuće.'),
      I('Ils ___ partis à midi.', ['sont', 'ont', 'est'], 'Partir ide s être, ils → sont.', 'Otišli su u podne.'),
      I('Marie est ___ en 1960.', ['née', 'né', 'naît'], 'Naître → né, za ženu née.', 'Marie je rođena 1960.'),
      I('Elles sont ___ au cinéma.', ['allées', 'allés', 'allée'], 'Elles (žene, množina) → -es.', 'One su išle u kino.'),
      I('Je me ___ levée tôt.', ['suis', 'ai', 'me'], 'Povratni glagoli idu s être → je me suis.', 'Rano sam ustala.'),
      I('Le chat est ___ de la table.', ['tombé', 'tombée', 'tombés'], 'Le chat je muškog roda, jednina → tombé.', 'Mačka je pala sa stola.'),
      S('Ma mère est née à Split.', 'Moja majka je rođena u Splitu.'),
      S('Nous sommes allés à la mer.', 'Išli smo na more.'),
    ],
  },
  // ───────────── 19
  {
    id: 'imparfait', naslov: 'Imparfait', kratko: 'Kako je nekad bilo',
    teorija: [
      P('<b>Imparfait</b> opisuje prošlost: kako je bilo, što se ponavljalo, navike, stanja. Osnova je oblik za <b>nous</b> u prezentu bez <b>-ons</b>:'),
      T([['', 'parler → parl-'], ['je', 'parlais'], ['tu', 'parlais'], ['il / elle', 'parlait'], ['nous', 'parlions'], ['vous', 'parliez'], ['ils / elles', 'parlaient']]),
      P('Jedina iznimka je <b>être → ét-</b>: j\'étais, il était…'),
      E("Quand j'étais petite, j'habitais à la campagne.", 'Kad sam bila mala, živjela sam na selu.'),
      N('Razlika: <b>imparfait</b> = kako je bilo / što se ponavljalo. <b>Passé composé</b> = što se dogodilo (jednom). <b>Je lisais quand le téléphone a sonné.</b> – Čitala sam kad je zazvonio telefon.'),
    ],
    vjezbe: [
      I("Quand j'étais petite, j'___ à la campagne.", ['habitais', 'habite', 'habiterai'], 'Opis kako je nekad bilo → imparfait.', 'Kad sam bila mala, živjela sam na selu.'),
      I('Il ___ beau hier.', ['faisait', 'fait', 'faisais'], 'Opis vremena u prošlosti, il → faisait.', 'Jučer je bilo lijepo vrijeme.'),
      I('Nous ___ souvent au parc.', ['allions', 'allons', 'allaient'], 'Navika u prošlosti, nous → -ions.', 'Često smo išli u park.'),
      I('Tu ___ fatigué hier soir ?', ['étais', 'était', 'étaient'], 'Être → ét-, tu → -ais.', 'Jesi li sinoć bio umoran?'),
      I('Mes parents ___ un grand jardin.', ['avaient', 'avait', 'aviez'], 'Ils → -aient.', 'Moji roditelji su imali velik vrt.'),
      I('Je lisais quand le téléphone ___ sonné.', ['a', 'avait', 'était'], 'Jedan događaj (zazvonio je) → passé composé: a sonné.', 'Čitala sam kad je zazvonio telefon.'),
      I('Chaque été, nous ___ à la mer.', ['allions', 'sommes allés', 'irons'], 'Ponavljanje u prošlosti (svako ljeto) → imparfait.', 'Svako ljeto išli smo na more.'),
      I('Elle ___ très belle.', ['était', 'étais', 'été'], 'Opis, elle → était.', 'Bila je vrlo lijepa.'),
      S("Quand j'étais jeune, je chantais beaucoup.", 'Kad sam bila mlada, puno sam pjevala.'),
      S('Il faisait froid ce matin.', 'Jutros je bilo hladno.'),
    ],
  },
  // ───────────── 20
  {
    id: 'zamjenice-objekta', naslov: 'Le, la, lui, leur', kratko: 'Zamjenice: ga, je, mu, im',
    teorija: [
      T([['', 'koga/što (izravno)', 'komu (à + osoba)'], ['mene', 'me', 'me'], ['tebe', 'te', 'te'], ['njega / nju', 'le / la', 'lui'], ['nas', 'nous', 'nous'], ['vas', 'vous', 'vous'], ['njih', 'les', 'leur']]),
      P('Zamjenice stoje <b>ispred</b> glagola:'),
      E('Je le vois.', 'Vidim ga.'), E('Je lui parle.', 'Razgovaram s njim / njom.'), E('Je leur écris.', 'Pišem im.'),
      N('U prošlom vremenu zamjenica stoji ispred <b>avoir</b>: <b>Je l\'ai vu.</b> (Vidjela sam ga.) <b>Lui</b> vrijedi i za muškarca i za ženu.'),
    ],
    vjezbe: [
      I('Tu vois Pierre ? Oui, je ___ vois.', ['le', 'la', 'lui'], 'Voir koga? Pierre → le.', 'Vidiš li Pierrea? Da, vidim ga.'),
      I('Tu aimes cette robe ? Oui, je ___ aime.', ["l'", 'la', 'le'], 'La ispred samoglasnika → l\'.', 'Sviđa li ti se ova haljina? Da, sviđa mi se.'),
      I('Tu parles à ta mère ? Oui, je ___ parle.', ['lui', 'la', 'leur'], 'Parler à quelqu\'un → lui.', 'Razgovaraš li s majkom? Da, razgovaram s njom.'),
      I('Vous écrivez à vos amis ? Oui, nous ___ écrivons.', ['leur', 'les', 'leurs'], 'Écrire à + više osoba → leur (bez s!).', 'Pišete li prijateljima? Da, pišemo im.'),
      I('Tu as les clés ? Oui, je ___ ai.', ['les', 'leur', 'la'], 'Ključeve (izravno, množina) → les.', 'Imaš li ključeve? Da, imam ih.'),
      I('Il ___ téléphone ce soir.', ['me', 'moi', 'je'], 'Ispred glagola → me.', 'Nazvat će me večeras.'),
      I('Elle ___ donne un livre.', ['leur', 'les', 'lui'], 'Daje komu? Njima → leur.', 'Daje im knjigu.'),
      I('Tu as vu Marie ? Oui, je ___ ai vue.', ["l'", 'la', 'lui'], 'Ispred avoir: la → l\'.', 'Jesi li vidio Marie? Da, vidio sam je.'),
      S('Je les vois tous les jours.', 'Viđam ih svaki dan.'),
      S('Nous lui avons dit merci.', 'Rekli smo mu hvala.'),
    ],
  },
  // ───────────── 21
  {
    id: 'futur', naslov: 'Futur simple', kratko: 'Pravo buduće vrijeme',
    teorija: [
      P('Futur se tvori od <b>infinitiva</b> + nastavci (slični glagolu avoir):'),
      T([['', 'parler'], ['je', 'parlerai'], ['tu', 'parleras'], ['il / elle', 'parlera'], ['nous', 'parlerons'], ['vous', 'parlerez'], ['ils / elles', 'parleront']]),
      P('Glagoli na -re gube <b>e</b>: prendre → je prendrai.'),
      T([['nepravilni', 'osnova'], ['être', 'ser-'], ['avoir', 'aur-'], ['aller', 'ir-'], ['faire', 'fer-'], ['venir', 'viendr-'], ['pouvoir', 'pourr-'], ['voir', 'verr-']]),
      E('Demain, il fera beau.', 'Sutra će biti lijepo.'),
    ],
    vjezbe: [
      I('Demain, je ___ mes amis.', ['verrai', 'voirai', 'voyerai'], 'Voir → verr- + ai.', 'Sutra ću vidjeti prijatelje.'),
      I('Nous ___ en vacances en août.', ['irons', 'allerons', 'irez'], 'Aller → ir-, nous → -ons.', 'U kolovozu ćemo ići na odmor.'),
      I('Il ___ beau demain.', ['fera', 'faira', 'feras'], 'Faire → fer-, il → -a.', 'Sutra će biti lijepo vrijeme.'),
      I('Tu ___ à quelle heure ?', ['arriveras', 'arrivera', 'arriverai'], 'Tu → -as.', 'U koliko ćeš sati stići?'),
      I('Elles ___ contentes.', ['seront', 'étront', 'sera'], 'Être → ser-, elles → -ont.', 'Bit će zadovoljne.'),
      I('Je ___ le train de midi.', ['prendrai', 'prenderai', 'prendrais'], 'Prendre gubi e → prendr- + ai.', 'Ići ću vlakom u podne.'),
      I('Vous ___ le temps ?', ['aurez', 'averez', 'aurons'], 'Avoir → aur-, vous → -ez.', 'Hoćete li imati vremena?'),
      I('Ils ___ nous voir.', ['viendront', 'veniront', 'viendrons'], 'Venir → viendr-, ils → -ont.', 'Doći će nas posjetiti.'),
      S("Nous visiterons Rome l'année prochaine.", 'Sljedeće godine posjetit ćemo Rim.'),
      S('Je te téléphonerai ce soir.', 'Nazvat ću te večeras.'),
    ],
  },
  // ───────────── 22
  {
    id: 'usporedba', naslov: 'Plus, moins, aussi', kratko: 'Uspoređivanje',
    teorija: [
      T([['', 'izraz', 'primjer'], ['više', 'plus … que', 'plus grand que'], ['manje', 'moins … que', 'moins cher que'], ['jednako', 'aussi … que', 'aussi belle que'], ['najviše', 'le / la plus …', 'la plus belle']]),
      E('Paris est plus grand que Lyon.', 'Pariz je veći od Lyona.'), E("C'est la plus belle ville du monde.", 'To je najljepši grad na svijetu.'),
      N('Nepravilno: <b>bon → meilleur</b> (bolji, pridjev), <b>bien → mieux</b> (bolje, prilog). Nikad „plus bon”!'),
    ],
    vjezbe: [
      I('Paris est ___ grand que Lyon.', ['plus', 'meilleur', 'beaucoup'], 'Veći = plus grand.', 'Pariz je veći od Lyona.'),
      I("Ce gâteau est ___ que l'autre.", ['meilleur', 'plus bon', 'mieux'], 'Bon → meilleur (pridjev).', 'Ovaj kolač je bolji od drugog.'),
      I('Elle chante ___ que moi.', ['mieux', 'meilleur', 'plus bien'], 'Bien → mieux (prilog: kako pjeva).', 'Ona pjeva bolje od mene.'),
      I('Je suis aussi grande ___ ma sœur.', ['que', 'comme', 'de'], 'Aussi … que.', 'Visoka sam kao moja sestra.'),
      I("C'est la ___ belle ville du monde.", ['plus', 'plus de', 'très'], 'Najljepši = la plus belle.', 'To je najljepši grad na svijetu.'),
      I('Le train est ___ rapide que le bus.', ['plus', 'plus de', 'autant'], 'Uz pridjev ide plus.', 'Vlak je brži od autobusa.'),
      I('Ici, les fruits sont ___ chers qu\'au marché.', ['moins', 'moins de', 'peu'], 'Manje skup = moins cher.', 'Ovdje je voće jeftinije nego na tržnici.'),
      I('Mon fils parle ___ anglais que moi.', ['mieux', 'meilleur', 'plus bon'], 'Govori bolje (prilog) → mieux.', 'Moj sin govori engleski bolje od mene.'),
      S('Ma fille est plus grande que moi.', 'Moja kći je viša od mene.'),
      S('Ce restaurant est le meilleur de la ville.', 'Ovaj restoran je najbolji u gradu.'),
    ],
  },
  // ───────────── 23
  {
    id: 'y-en', naslov: 'Y i en', kratko: 'Tamo / od toga',
    teorija: [
      P('<b>y</b> zamjenjuje mjesto ili <b>à + stvar</b>: „tamo”, „na to”.'),
      E("Tu vas à Paris ? Oui, j'y vais.", 'Ideš li u Pariz? Da, idem (tamo).'),
      P('<b>en</b> zamjenjuje <b>de + nešto</b> i količine: „toga”, „od toga”.'),
      E("Tu veux du café ? Oui, j'en veux.", 'Hoćeš li kave? Da, hoću.'),
      E("Combien d'enfants avez-vous ? J'en ai trois.", 'Koliko djece imate? Imam troje.'),
      N('Kao i ostale zamjenice, y i en stoje <b>ispred</b> glagola. Izraz <b>il y a</b> = ima, postoji.'),
    ],
    vjezbe: [
      I("Tu vas à Paris ? Oui, j'___ vais.", ['y', 'en', 'le'], 'Mjesto (à Paris) → y.', 'Ideš li u Pariz? Da, idem.'),
      I("Tu veux du café ? Oui, j'___ veux.", ['en', 'y', 'le'], 'Du café (količina) → en.', 'Hoćeš li kave? Da, hoću.'),
      I("Combien d'enfants avez-vous ? J'___ ai trois.", ['en', 'y', 'les'], 'Uz broj → en.', 'Koliko djece imate? Imam troje.'),
      I("Tu penses à ton voyage ? Oui, j'___ pense.", ['y', 'en', 'lui'], 'Penser à + stvar → y.', 'Misliš li na svoje putovanje? Da, mislim.'),
      I('Elle revient de Rome ? Oui, elle ___ revient.', ['en', 'y', 'le'], 'De + mjesto → en.', 'Vraća li se iz Rima? Da, vraća se.'),
      I("Il y a du pain ? Non, il n'y ___ a pas.", ['en', 'y', 'le'], 'Du pain → en.', 'Ima li kruha? Ne, nema ga.'),
      I('Vous habitez à Zagreb ? Oui, nous ___ habitons.', ['y', 'en', 'la'], 'Mjesto → y.', 'Živite li u Zagrebu? Da, živimo.'),
      I('Tu as des pommes ? Oui, j\'___ ai acheté.', ['en', 'y', 'les'], 'Des pommes (količina) → en.', 'Imaš li jabuka? Da, kupila sam.'),
      S("J'en voudrais un kilo.", 'Htjela bih kilogram toga.'),
      S('Nous y allons demain.', 'Idemo tamo sutra.'),
    ],
  },
  // ───────────── 24
  {
    id: 'kondicional', naslov: 'Kondicional', kratko: 'Htjela bih, bilo bi…',
    teorija: [
      P('Kondicional = <b>osnova futura</b> + <b>nastavci imparfaita</b> (-ais, -ais, -ait, -ions, -iez, -aient).'),
      T([['', 'aimer'], ['je', 'aimerais'], ['tu', 'aimerais'], ['il / elle', 'aimerait'], ['nous', 'aimerions'], ['vous', 'aimeriez'], ['ils / elles', 'aimeraient']]),
      E('Je voudrais un café.', 'Htjela bih kavu.'), E('Pourriez-vous m\'aider ?', 'Biste li mi mogli pomoći?'), E('Ce serait super.', 'To bi bilo super.'),
      N('Uvjet: <b>Si + imparfait, kondicional</b>. <b>Si j\'avais le temps, je voyagerais.</b> – Da imam vremena, putovala bih. Pazi: <b>j\'aimerai</b> (futur) i <b>j\'aimerais</b> (kondicional) zvuče gotovo isto!'),
    ],
    vjezbe: [
      I("___-vous m'aider ?", ['Pourriez', 'Pourrez', 'Pouvriez'], 'Pouvoir → pourr- + iez.', 'Biste li mi mogli pomoći?'),
      I("J'___ un café.", ['aimerais', 'aimerai', 'aimais'], 'Želja → kondicional: aimerais.', 'Htjela bih kavu.'),
      I("Si j'avais de l'argent, j'___ une maison.", ['achèterais', 'achetais', 'achèterai'], 'Si + imparfait → kondicional.', 'Da imam novca, kupila bih kuću.'),
      I('Ce ___ super !', ['serait', 'serais', 'étrait'], 'Être → ser-, ce → -ait.', 'To bi bilo super!'),
      I('Si tu venais, nous ___ contents.', ['serions', 'serons', 'étions'], 'Si + imparfait → kondicional, nous → -ions.', 'Da dođeš, bili bismo sretni.'),
      I('À ta place, je ___ le train.', ['prendrais', 'prendrai', 'prenais'], 'Savjet („na tvom mjestu”) → kondicional.', 'Na tvom mjestu išla bih vlakom.'),
      I('Nous ___ partir demain.', ['voudrions', 'voulons', 'voudrons'], 'Htjeli bismo → voudrions.', 'Htjeli bismo otići sutra.'),
      I('Vous ___ venir dîner ?', ['voudriez', 'voudrez', 'voulez'], 'Pristojan poziv → kondicional: voudriez.', 'Biste li htjeli doći na večeru?'),
      S('Je voudrais une table pour deux.', 'Htjela bih stol za dvoje.'),
      S("Si j'étais riche, je voyagerais beaucoup.", 'Da sam bogata, puno bih putovala.'),
    ],
  },
];

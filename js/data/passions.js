// Données : passions
const PASSIONS = [
  {
    id: 'jeux',
    t: 'Jeux vidéo',
    s: 'Hollow Knight à 112 %, tous les Souls terminés, et des rangs élevés sur plusieurs jeux.',
    h: () => `<p class='lead rv' style='--i:1'>Précision, patience, et beaucoup de morts avant la victoire.</p>
<h3 class='sub rv' style='--i:2'>Exploits</h3>
<div class='cards'><div class='ach rv' style='--i:3'><b>Hollow Knight à 112 %</b><span>Et tous les boss terminés en Radiant dans l’Ascension.</span></div>
<div class='ach rv' style='--i:4'><b>Tous les Souls terminés</b><span>Toute la série et ses cousins.</span><div class='chips'><span>Dark Souls 1</span><span>Dark Souls 2</span><span>Dark Souls 3</span><span>Sekiro</span><span>Bloodborne</span><span>Elden Ring</span></div></div></div>
<h3 class='sub rv' style='--i:5'>Classements</h3>
<div class='cards'><div class='ach rk2 rv' style='--i:6'><i class='em gc'></i><div><b>Rocket League</b><span>Grand Champion</span></div></div>
<div class='ach rk2 rv' style='--i:7'><i class='em dia'></i><div><b>Apex Legends</b><span>Diamant</span></div></div>
<div class='ach rk2 rv' style='--i:8'><i class='em dia'></i><div><b>Valorant</b><span>Diamant</span></div></div>
<div class='ach rk2 rv' style='--i:9'><i class='em sil'></i><div><b>League of Legends</b><span>Argent, commencé en septembre</span></div></div></div>`,
  },
  {
    id: 'sport',
    t: 'Sport',
    s: 'Basket, gym et musculation : 100 kg au développé couché, 110 kg au squat.',
    h: () => `<p class='lead rv' style='--i:1'>Du basket, de la salle et de la fonte.</p>
<div class='cards'><div class='ach rv' style='--i:2'><b>Basket</b><span>Un sport collectif que je pratique.</span></div><div class='ach rv' style='--i:3'><b>Gym et musculation</b><span>Entraînement à la salle.</span></div></div>
<h3 class='sub rv' style='--i:4'>Records personnels</h3>
<div class='cards'><div class='ach rv' style='--i:5'><span>Développé couché</span><div class='big'><em data-n='100'>0</em> kg</div></div><div class='ach rv' style='--i:6'><span>Squat</span><div class='big'><em data-n='110'>0</em> kg</div></div></div>`,
  },
  {
    id: 'cyber',
    t: 'Cybersécurité',
    s: 'En apprentissage dans le milieu.',
    h: () => `<p class='lead rv' style='--i:1'>En apprentissage dans le milieu.</p>
<div class='cards'><div class='ach rv' style='--i:2'><b>Se former au contact du terrain</b><span>J’apprends la cybersécurité au contact du milieu professionnel, et je cherche un stage pour continuer à progresser.</span></div></div>`,
  },
];
const PASS2 = [
  {
    id: 'jeux',
    t: 'Jeux vidéo',
    s: 'Hollow Knight à 112 %, tous les Souls terminés et des rangs élevés sur plusieurs jeux.',
    t_en: 'Video games',
    s_en: 'Hollow Knight at 112%, every Souls game completed and high ranks in several games.',
    art: `<svg viewBox='0 0 200 200' fill='none' stroke='currentColor' stroke-width='4'><circle cx='100' cy='100' r='62'/><circle cx='100' cy='100' r='6' fill='currentColor'/><path d='M100 14v36M100 150v36M14 100h36M150 100h36'/><circle cx='100' cy='100' r='88' stroke-dasharray='3 10'/></svg>`,
    h: () => `<p class='lead rv' style='--i:1'>Précision, patience, et beaucoup de morts avant la victoire.</p>
<h3 class='sub rv' style='--i:2'>Exploits</h3>
<div class='rows'><div class='rowd rv' style='--i:3'><span class='n'>01</span><div class='tx'><b>Hollow Knight à 112 %</b><span>Et tous les boss terminés en Radiant dans l’Ascension.</span></div></div>
<div class='rowd rv' style='--i:4'><span class='n'>02</span><div class='tx'><b>Tous les Souls terminés</b><span>Dark Souls 1, 2 et 3, Sekiro, Bloodborne et Elden Ring.</span></div></div></div>
<h3 class='sub rv' style='--i:5'>Classements</h3>
<div class='rows'><div class='rowd rv' style='--i:6'><i class='em gc'></i><div class='tx'><b>Rocket League</b></div><span class='rkl'>Grand Champion</span></div>
<div class='rowd rv' style='--i:7'><i class='em dia'></i><div class='tx'><b>Apex Legends</b></div><span class='rkl'>Diamant</span></div>
<div class='rowd rv' style='--i:8'><i class='em dia'></i><div class='tx'><b>Valorant</b></div><span class='rkl'>Diamant</span></div>
<div class='rowd rv' style='--i:9'><i class='em sil'></i><div class='tx'><b>League of Legends</b><span>Commencé en septembre</span></div><span class='rkl'>Argent</span></div></div>`,
    h_en: () => `<p class='lead rv' style='--i:1'>Precision, patience, and a lot of deaths before victory.</p>
<h3 class='sub rv' style='--i:2'>Achievements</h3>
<div class='rows'><div class='rowd rv' style='--i:3'><span class='n'>01</span><div class='tx'><b>Hollow Knight at 112%</b><span>And every boss beaten on Radiant in Ascension.</span></div></div>
<div class='rowd rv' style='--i:4'><span class='n'>02</span><div class='tx'><b>Every Souls game completed</b><span>Dark Souls 1, 2 and 3, Sekiro, Bloodborne and Elden Ring.</span></div></div></div>
<h3 class='sub rv' style='--i:5'>Rankings</h3>
<div class='rows'><div class='rowd rv' style='--i:6'><i class='em gc'></i><div class='tx'><b>Rocket League</b></div><span class='rkl'>Grand Champion</span></div>
<div class='rowd rv' style='--i:7'><i class='em dia'></i><div class='tx'><b>Apex Legends</b></div><span class='rkl'>Diamond</span></div>
<div class='rowd rv' style='--i:8'><i class='em dia'></i><div class='tx'><b>Valorant</b></div><span class='rkl'>Diamond</span></div>
<div class='rowd rv' style='--i:9'><i class='em sil'></i><div class='tx'><b>League of Legends</b><span>Started in September</span></div><span class='rkl'>Silver</span></div></div>`,
  },
  {
    id: 'sport',
    t: 'Sport',
    s: 'Basket, gym et musculation : 100 kg au développé couché, 110 kg au squat.',
    t_en: 'Sport',
    s_en: 'Basketball, gym and weightlifting: 100 kg bench press, 110 kg squat.',
    art: `<svg viewBox='0 0 200 120' fill='none' stroke='currentColor' stroke-width='5'><path d='M14 60h172'/><rect x='34' y='22' width='14' height='76' rx='4'/><rect x='52' y='34' width='10' height='52' rx='3'/><rect x='152' y='22' width='14' height='76' rx='4'/><rect x='138' y='34' width='10' height='52' rx='3'/></svg>`,
    h: () => `<p class='lead rv' style='--i:1'>Du basket, de la salle et de la fonte.</p>
<div class='rows'><div class='rowd rv' style='--i:2'><span class='n'>01</span><div class='tx'><b>Basket</b><span>Un sport collectif que je pratique.</span></div></div>
<div class='rowd rv' style='--i:3'><span class='n'>02</span><div class='tx'><b>Gym et musculation</b><span>Entraînement à la salle.</span></div></div></div>
<h3 class='sub rv' style='--i:4'>Records personnels</h3>
<div class='stats'><div class='stat rv' style='--i:5'><span>Développé couché</span><div class='big'><em data-n='100'>0</em> kg</div></div><div class='stat rv' style='--i:6'><span>Squat</span><div class='big'><em data-n='110'>0</em> kg</div></div></div>`,
    h_en: () => `<p class='lead rv' style='--i:1'>Basketball, the gym and iron.</p>
<div class='rows'><div class='rowd rv' style='--i:2'><span class='n'>01</span><div class='tx'><b>Basketball</b><span>A team sport I play.</span></div></div>
<div class='rowd rv' style='--i:3'><span class='n'>02</span><div class='tx'><b>Gym and weightlifting</b><span>Training at the gym.</span></div></div></div>
<h3 class='sub rv' style='--i:4'>Personal records</h3>
<div class='stats'><div class='stat rv' style='--i:5'><span>Bench press</span><div class='big'><em data-n='100'>0</em> kg</div></div><div class='stat rv' style='--i:6'><span>Squat</span><div class='big'><em data-n='110'>0</em> kg</div></div></div>`,
  },
  {
    id: 'cyber',
    t: 'Cybersécurité',
    s: 'En plein apprentissage, avec une participation au CTF Inter IUT 2026.',
    t_en: 'Cybersecurity',
    s_en: 'Still learning, with a participation in the CTF Inter IUT 2026.',
    art: `<svg viewBox='0 0 120 140' fill='none' stroke='currentColor' stroke-width='5'><rect x='20' y='60' width='80' height='66' rx='10'/><path d='M36 60V42a24 24 0 0 1 48 0v18'/><circle cx='60' cy='92' r='7'/><path d='M60 99v14'/></svg>`,
    h: () => `<p class='term rv' style='--i:1'>&gt; apprentissage en cours…</p>
<p class='lead rv' style='--i:2'>Je n’ai pas encore de réelle expérience dans le milieu de la cybersécurité : je suis en plein apprentissage des différentes notions.</p>
<h3 class='sub rv' style='--i:3'>Compétition</h3>
<div class='rows'><div class='rowd rv' style='--i:4'><span class='n'>01</span><div class='tx'><b>CTF Inter IUT 2026</b><span>J’ai pu participer à ce Capture The Flag, une compétition de cybersécurité entre IUT.</span></div></div></div>
<p class='lead rv' style='--i:5'>Je cherche un stage pour progresser au contact de professionnels.</p>`,
    h_en: () => `<p class='term rv' style='--i:1'>&gt; learning in progress…</p>
<p class='lead rv' style='--i:2'>I don’t have real hands-on experience in cybersecurity yet: I am in the middle of learning its different concepts.</p>
<h3 class='sub rv' style='--i:3'>Competition</h3>
<div class='rows'><div class='rowd rv' style='--i:4'><span class='n'>01</span><div class='tx'><b>CTF Inter IUT 2026</b><span>I took part in this Capture The Flag, a cybersecurity competition between IUTs (French university institutes of technology).</span></div></div></div>
<p class='lead rv' style='--i:5'>I am looking for an internship to progress alongside professionals.</p>`,
  },
];

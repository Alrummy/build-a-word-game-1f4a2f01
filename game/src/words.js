// Dictionary membership and word-scoring helpers.
import { LENGTH_MULTIPLIER, VALUES } from './config.js';

const raw = `able about above abuse actor acute admit adopt
adult after again agent agree ahead alarm album
alert alike alive allow along alter among anger
angle angry apart apple apply arena argue arise
armor army around array arrow aside asset audio
avoid awake award aware awful basic beach began
begin being below bench berry birth black blame
blank blast blend bless blind block blood board
boast bonus booth bound brain brand brave bread
break brick bride brief bring broad broke brown
brush build burst buyer cabin cable camel candy
carry carve catch cause chain chair chalk charm
chart chase cheap check cheek cheer chest chief
child chill china choir chose civic claim class
clean clear clerk click climb clock close cloth
coach coast color comic coral could count court
cover craft crash cream crime crisp crowd crown
curve cycle daily dance dealt death debut delay
depth devil diary digit diner dirty doubt dozen
draft drama drawn dream dress dried drink drive
drove eager early earth eight elect elite empty
enemy enjoy enter entry equal error essay event
every exact exist extra faith false fancy fault
feast fence fewer fiber field fifth fifty fight
final first flame flash fleet flesh float floor
flour focus force forge frame frank fresh front
frost fruit fully funny ghost giant given glass
globe glory glove going grace grade grain grand
grant grass great green gross group grown guard
guess guest guide habit happy hardy harsh haste
heart heavy hence honey horse hotel house human
humor ideal image imply index inner input issue
itemize joint judge juice juicy knife know label
labor large later laugh layer learn least leave
legal lemon level light limit linen liquid listen
little live local logic lucky lunch magic major
march match maybe medal media merit metal meter
might minor minus mirror model modest money month
moral motor mountain mouse mouth movie music myself
narrow nation native nature nerve never night noble
noise normal north novel nurse object observe obtain
obvious ocean offer often olive onion opinion orange
order organ other ought outer owner oxygen palace
panel panic paper parade parent parrot party passage
patient pattern payment peace pencil people pepper
period person phrase piano pillow pilot pitch pizza
place plain plane plant plate play please plenty
pocket poem poetry point poison policy police polite
pool popular possible potato pottery power praise
prayer prefer pretty price pride prime print prize
problem process product proof proper provide public
pull puppy purple purpose pursue puzzle queen query
quest quick quiet quite quiz quote rabbit race radar
radio raise range rapid ratio reach react reader
ready realm reason record reduce reform refuse regard
region reject relate relief remain remind remote remove
repair repeat reply report rescue resist result return
reveal review reward rhythm ribbon rich right rigid
ring rise river road rock rocky romance rotate rough
round route royal rubber ruler rural salad sample
satire sauce save scale scene scope score scratch
scream screen script search season secret section secure
select senior sense series serious serve settle seven
shade shadow shake shall shallow shame shape share
shark sheet shelf shell shelter shift shine shirt
shock shoe shoot shore short should shoulder shout
shower shown signal silent silver simple since single
sister situate size skate sketch skill skin skirt
sleep slice slight slow small smart smile smoke
snack snake soccer social soft solar solid solution
solve someone song sorry sound south space spare
speak speed spell spend spice spirit spoke sport
spring square stable stage stain stair stand star
stare start state steam steel steep stem stick still
stock stone stood store storm story stove straight
strange street strong study stuff style sugar summer
summit sunlight sunset supply support sure surface
surprise swallow swamp sweet swift symbol system
table taken talent taste teach team temple tense
term test thank theory there thick thing think
third those three throw tight timber tiny title
today topic touch tough tower track trade train
treat tree trend trial trick trouble truck truly
trust truth twice twist union unique unit until
upper upset useful usual valley value vast vector
very video view village virtue visit vital vivid
voice volume wagon wait wake walk wall want warm
warrior watch water wave wealth weapon weather wedding
weight weird welcome whale wheel while white whole
wide widow width wife wild will wind window winner
winter wisdom wise wish woman wonder word work
world worry worth would writer wrong yellow yesterday
young youth zeal zebra amber anchor ancient artist
bakery basket beacon beauty bedroom believe bicycle
blanket blossom bottle bridge brother bucket butter
camera captain carpet cartoon century chamber chapter
charity chicken circle citizen college comfort company
concert corner crystal curious danger deliver dentist
diamond dinner dolphin doorway drawing eastern edition
educator electric element emperor empire evening example
excited exercise explore factory fantasy festival fiction
fifteen finger flight forest fortune forward freedom
friend gallery garden gateway general ginger graceful
greater hallway happiness healthy horizon holiday hundred
imaginary improve include industry innocent instant island
kitchen language laughter lawyer liberty library machine
manager marriage measure meeting memory message midnight
miracle mission morning movement mystery natural necklace
notebook nursery officer orchard organic outside pancake
patience peaceful penalty percent perfume picture pioneer
planet player pleasure princess privacy protect provide
quality question quickly railroad rainfall realize recipe
regular remember rescue resolve resource retire science
scratch seafood seasons second section segment sentence
serious shelter silence sixteen smallest slightly somebody
southwest sparkle species stadium steering stomach storage
stranger student success sudden suggest sunrise surprise
sweater teacher theatre thought tonight toolbox traffic
transfer triangle tropical umbrella unusual vacation valuable
vegetable velocity volcano warmth washing weekend welcome
western whisper wildlife wonderland writing`;

const words = (raw + ' ember spark anvil blaze glow game fire coal iron smith dragon castle knight jazz cloud clever letter harbor lantern compass journey treasure adventure butterfly rainbow autumn').toUpperCase().split(/\s+/).filter(w => w.length <= 8 || w === 'ADVENTURE' || w === 'BUTTERFLY');
export const WORDS = new Set(words);

export function isWord(word) {
  return WORDS.has(String(word).toUpperCase());
}

export function letterValue(letter) {
  return VALUES[String(letter).toUpperCase()] || 0;
}

export function scoreWord(word, usedGolden = false, combo = 1) {
  const w = String(word).toUpperCase();
  const sum = [...w].reduce((a, l) => a + letterValue(l), 0);
  return sum * LENGTH_MULTIPLIER(w.length) * (usedGolden ? 3 : 1) * combo;
}

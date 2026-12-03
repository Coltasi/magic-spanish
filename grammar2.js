/* Grammar levels 2 and 3, following Bregstein Parts I-VI (adjectives and adverbs, objects, reflexives, preterite,
   imperfect, perfect, future, conditional, subjunctive, commands). Spain Spanish, vosotros included. */

GRAMMAR.forEach(g => { if (!g.lv) g.lv = 1; });
const GRAM_LEVELS = [
  { lv: 1, t: "Básico", en: "Articles, ser and estar, present tense" },
  { lv: 2, t: "Intermedio", en: "Gerund, reflexives, pronouns, past tenses" },
  { lv: 3, t: "Avanzado", en: "Future, conditional, subjunctive, commands" }
];

GRAMMAR.push(
/* ---------- Level 2: Intermedio ---------- */
{
  id: "parts", lv: 2, t: "Partes de la oración", en: "The parts of speech. Spotting them tells you which ending to use.",
  rows: [["sustantivo · noun", "la casa, el libro"], ["adjetivo · adjective", "grande, rápido"], ["verbo · verb", "hablar, comer"], ["adverbio · adverb", "rápidamente, bien"], ["gerundio · gerund", "hablando, comiendo"]],
  ex: [["a quick car", "un coche rápido"], ["he drives quickly", "conduce rápidamente"], ["driving", "conduciendo"]],
  drill: [
    { p: "quick (adjective, feminine)", a: "rápida" }, { p: "quickly (adverb)", a: "rápidamente" }, { p: "speaking (gerund)", a: "hablando" },
    { p: "easily", a: "fácilmente", tip: "Adverb: feminine adjective + -mente." }, { p: "the speech (noun)", a: "el discurso" }
  ]
},
{
  id: "stem_e", lv: 2, t: "e → ie, o → ue", en: "In stem changers the stressed vowel splits. nosotros and vosotros keep it.",
  rows: [["querer", "quiero, quieres, queremos, queréis"], ["poder", "puedo, puedes, podemos, podéis"], ["jugar (u → ue)", "juego, juegas, jugamos"], ["pedir (e → i)", "pido, pides, pedimos"]],
  ex: [["I want to go out", "Quiero salir"], ["Can you all come?", "¿Podéis venir?"], ["I play tennis", "Juego al tenis"]],
  drill: [
    { p: "I want", a: "quiero" }, { p: "we can", a: "podemos" }, { p: "you (tú) sleep", a: "duermes" },
    { p: "you all want (friends)", a: "queréis", vos: true }, { p: "she asks for", a: "pide" }
  ]
},
{
  id: "yo_irreg", lv: 2, t: "Yo irregular", en: "Some verbs are only odd in the yo form: -go, -zco, or a new shape.",
  rows: [["-go", "hago, pongo, salgo, traigo"], ["-zco", "conozco, ofrezco, conduzco"], ["others", "sé, veo, doy, estoy"]],
  ex: [["I don't know", "No sé"], ["I drive to work", "Conduzco al trabajo"], ["I'm going out tonight", "Salgo esta noche"]],
  drill: [
    { p: "I do, make", a: "hago" }, { p: "I know (a fact)", a: "sé" }, { p: "I know (a person)", a: "conozco" },
    { p: "I drive", a: "conduzco" }, { p: "I give", a: "doy" }
  ]
},
{
  id: "saber", lv: 2, t: "Saber o conocer", en: "saber = know a fact or how to. conocer = know a person, place or thing by experience.",
  rows: [["sé nadar", "I know how to swim"], ["sé dónde está", "I know where it is"], ["conozco a Ana", "I know Ana"], ["conozco Madrid", "I know Madrid"]],
  ex: [["Do you know Barcelona?", "¿Conoces Barcelona?"], ["I don't know what time it is", "No sé qué hora es"], ["Can you swim?", "¿Sabes nadar?"]],
  drill: [
    { p: "I know Marta.", a: "Conozco a Marta.", tip: "A person after the verb takes a." }, { p: "I know how to cook.", a: "Sé cocinar." },
    { p: "Do you know where it is? (tú)", a: "¿Sabes dónde está?" }, { p: "We know Seville.", a: "Conocemos Sevilla." },
    { p: "Do you all know the answer? (friends)", a: "¿Sabéis la respuesta?", vos: true }
  ]
},
{
  id: "gerund", lv: 2, t: "Gerundio", en: "The gerund is the -ing form. estar + gerund = happening right now. seguir + gerund = still doing.",
  rows: [["-ar → -ando", "hablando, trabajando"], ["-er/-ir → -iendo", "comiendo, viviendo"], ["vowel + -er → -yendo", "leyendo, oyendo"], ["e → i, o → u", "pidiendo, durmiendo"]],
  ex: [["I'm working", "Estoy trabajando"], ["She's still sleeping", "Sigue durmiendo"], ["What are you reading?", "¿Qué estás leyendo?"]],
  drill: [
    { p: "I'm eating.", a: "Estoy comiendo." }, { p: "We're working.", a: "Estamos trabajando." },
    { p: "He's reading.", a: "Está leyendo.", tip: "leer → leyendo." }, { p: "She's still sleeping.", a: "Sigue durmiendo.", alt: ["Todavía está durmiendo."] },
    { p: "What are you all doing? (friends)", a: "¿Qué estáis haciendo?", vos: true }
  ]
},
{
  id: "reflex", lv: 2, t: "Verbos reflexivos", en: "Reflexive verbs carry -se: the action comes back to you. The pronoun goes before the verb.",
  rows: [["me levanto", "nos levantamos"], ["te levantas", "os levantáis"], ["se levanta", "se levantan"], ["me lavo las manos", "I wash my hands (not mis manos)"]],
  ex: [["I get up at seven", "Me levanto a las siete"], ["What's your name?", "¿Cómo te llamas?"], ["We're going to bed", "Nos acostamos"]],
  drill: [
    { p: "I shower.", a: "Me ducho." }, { p: "What's your name? (tú)", a: "¿Cómo te llamas?" }, { p: "They get up early.", a: "Se levantan temprano." },
    { p: "Are you all getting dressed? (friends)", a: "¿Os vestís?", alt: ["¿Os estáis vistiendo?"], vos: true },
    { p: "I wash my hands.", a: "Me lavo las manos.", tip: "With body parts use el / la / las, not mi / mis." }
  ]
},
{
  id: "reflex2", lv: 2, t: "Reflexivos: sentir y cambiar", en: "Reflexives also show feelings and change: enfadarse, ponerse nervioso, irse.",
  rows: [["me enfado", "I get angry"], ["me pongo nervioso", "I get nervous"], ["me voy", "I'm leaving"], ["me acuerdo de", "I remember"]],
  ex: [["Don't get angry", "No te enfades"], ["We're leaving now", "Nos vamos ya"], ["Do you remember me?", "¿Te acuerdas de mí?"]],
  drill: [
    { p: "I'm leaving.", a: "Me voy." }, { p: "I get nervous.", a: "Me pongo nervioso.", alt: ["Me pongo nerviosa."] },
    { p: "Do you remember? (tú)", a: "¿Te acuerdas?" }, { p: "She gets angry.", a: "Se enfada." }, { p: "We're leaving.", a: "Nos vamos." }
  ]
},
{
  id: "dobj", lv: 2, t: "Lo, la, los, las", en: "Direct object pronouns replace the thing or person. Before a conjugated verb, or stuck to an infinitive.",
  rows: [["me · te", "nos · os"], ["lo (him, it m.)", "los (them m.)"], ["la (her, it f.)", "las (them f.)"], ["voy a comprarlo", "= lo voy a comprar"]],
  ex: [["I see it", "Lo veo"], ["I'm going to buy them", "Voy a comprarlas"], ["Do you love me?", "¿Me quieres?"]],
  drill: [
    { p: "I see her.", a: "La veo." }, { p: "I buy it. (el pan)", a: "Lo compro." }, { p: "I'm going to call him.", a: "Voy a llamarlo.", alt: ["Lo voy a llamar.", "Voy a llamarle.", "Le voy a llamar."] },
    { p: "Do you know them? (tú, the girls)", a: "¿Las conoces?" }, { p: "I'll see you all. (friends)", a: "Os veo.", vos: true }
  ]
},
{
  id: "iobj", lv: 2, t: "Me, te, le, les", en: "Indirect object pronouns: to or for someone. le = to him, her, usted. les = to them.",
  rows: [["me · te", "to me · to you"], ["le", "to him, her, you (usted)"], ["nos · os", "to us · to you all"], ["les", "to them, ustedes"]],
  ex: [["I'll give you the book", "Te doy el libro"], ["I wrote to her", "Le escribí"], ["He tells us everything", "Nos cuenta todo"]],
  drill: [
    { p: "I give him the book.", a: "Le doy el libro." }, { p: "Tell me. (tú)", a: "Dime." }, { p: "I wrote to them.", a: "Les escribí." },
    { p: "He sends us a letter.", a: "Nos manda una carta.", alt: ["Nos envía una carta."] }, { p: "I tell you all the truth. (friends)", a: "Os digo la verdad.", vos: true }
  ]
},
{
  id: "gustar", lv: 2, t: "Gustar", en: "gustar: the thing liked is the subject. One thing: gusta. Several: gustan. Also encantar, doler, interesar.",
  rows: [["me gusta el vino", "I like wine"], ["me gustan los perros", "I like dogs"], ["a Ana le gusta", "Ana likes"], ["me duele la cabeza", "my head hurts"]],
  ex: [["Do you like Barcelona?", "¿Te gusta Barcelona?"], ["We love travelling", "Nos encanta viajar"], ["My feet hurt", "Me duelen los pies"]],
  drill: [
    { p: "I like wine.", a: "Me gusta el vino." }, { p: "I like dogs.", a: "Me gustan los perros." }, { p: "My head hurts.", a: "Me duele la cabeza." },
    { p: "We love travelling.", a: "Nos encanta viajar." }, { p: "Do you all like the city? (friends)", a: "¿Os gusta la ciudad?", vos: true }
  ]
},
{
  id: "pret_reg", lv: 2, t: "Pretérito indefinido", en: "The simple past for finished actions. -ar: é, aste, ó, amos, asteis, aron. -er/-ir: í, iste, ió, imos, isteis, ieron.",
  rows: [["hablé", "hablamos"], ["hablaste", "hablasteis"], ["habló", "hablaron"], ["comí · comió", "comimos · comieron"]],
  ex: [["I worked yesterday", "Ayer trabajé"], ["Did you all eat?", "¿Comisteis?"], ["They lived in Paris", "Vivieron en París"]],
  drill: [
    { p: "I spoke with Ana.", a: "Hablé con Ana." }, { p: "Did you eat? (tú)", a: "¿Comiste?" }, { p: "They wrote a letter.", a: "Escribieron una carta." },
    { p: "You all bought a car. (friends)", a: "Comprasteis un coche.", vos: true }, { p: "She opened the door.", a: "Abrió la puerta." }
  ]
},
{
  id: "pret_irr", lv: 2, t: "Pretérito irregular", en: "Common irregular pasts share endings with no accents: -e, -iste, -o, -imos, -isteis, -ieron.",
  rows: [["tener → tuve", "estar → estuve"], ["hacer → hice, hizo", "poder → pude"], ["venir → vine", "decir → dije, dijeron"], ["ir / ser → fui, fue", "dar → di, dio"]],
  ex: [["I had to work", "Tuve que trabajar"], ["What did you do?", "¿Qué hiciste?"], ["We went to Madrid", "Fuimos a Madrid"]],
  drill: [
    { p: "I went to the beach.", a: "Fui a la playa." }, { p: "What did you do? (tú)", a: "¿Qué hiciste?" }, { p: "She said no.", a: "Dijo que no." },
    { p: "We had a party.", a: "Tuvimos una fiesta." }, { p: "Where were you all? (friends)", a: "¿Dónde estuvisteis?", vos: true }
  ]
},
{
  id: "imperf", lv: 2, t: "Imperfecto", en: "The imperfect: used to, was doing, background, description. -ar: -aba. -er/-ir: -ía.",
  rows: [["hablaba", "hablábamos"], ["hablabas", "hablabais"], ["comía", "comíamos"], ["ser: era · ir: iba", "ver: veía"]],
  ex: [["I used to live in London", "Vivía en Londres"], ["It was raining", "Llovía"], ["We used to go every summer", "Íbamos cada verano"]],
  drill: [
    { p: "I used to play football.", a: "Jugaba al fútbol.", alt: ["Jugaba fútbol."] }, { p: "It was cold.", a: "Hacía frío." },
    { p: "We used to live here.", a: "Vivíamos aquí." }, { p: "She was very young.", a: "Era muy joven." },
    { p: "You all used to go to the beach. (friends)", a: "Ibais a la playa.", vos: true }
  ]
},
{
  id: "pret_imp", lv: 2, t: "Indefinido o imperfecto", en: "Indefinido for the event that happened. Imperfecto for the scene around it.",
  rows: [["llovía", "it was raining (scene)"], ["cuando salí", "when I went out (event)"], ["dormía", "I was sleeping"], ["sonó el teléfono", "the phone rang"]],
  ex: [["I was sleeping when the phone rang", "Dormía cuando sonó el teléfono"], ["It was sunny and we went to the beach", "Hacía sol y fuimos a la playa"], ["I was 10 when I learnt to swim", "Tenía diez años cuando aprendí a nadar"]],
  drill: [
    { p: "It was raining when I went out.", a: "Llovía cuando salí.", alt: ["Estaba lloviendo cuando salí."] },
    { p: "I was reading when she arrived.", a: "Leía cuando llegó.", alt: ["Estaba leyendo cuando llegó.", "Leía cuando ella llegó."] },
    { p: "Yesterday I went to the cinema.", a: "Ayer fui al cine." }, { p: "When I was a child, I lived in Madrid.", a: "Cuando era niño, vivía en Madrid.", alt: ["Cuando era niña, vivía en Madrid."] },
    { p: "It was cold and we stayed at home.", a: "Hacía frío y nos quedamos en casa." }
  ]
},
{
  id: "perf", lv: 2, t: "Pretérito perfecto", en: "haber + participle. In Spain it's the normal past for today, this week, this year and ever.",
  rows: [["he hablado", "hemos hablado"], ["has comido", "habéis comido"], ["ha vivido", "han vivido"], ["hecho, dicho, visto", "puesto, escrito, vuelto"]],
  ex: [["I've had breakfast", "He desayunado"], ["Have you ever been to Seville?", "¿Has estado alguna vez en Sevilla?"], ["What have you all done today?", "¿Qué habéis hecho hoy?"]],
  drill: [
    { p: "I have eaten.", a: "He comido." }, { p: "Have you seen the film? (tú)", a: "¿Has visto la película?" },
    { p: "We've written to Ana.", a: "Hemos escrito a Ana.", alt: ["Le hemos escrito a Ana."] }, { p: "What have you all done? (friends)", a: "¿Qué habéis hecho?", vos: true },
    { p: "She has said no.", a: "Ha dicho que no." }
  ]
},
{
  id: "porpara", lv: 2, t: "Por o para", en: "para = goal, purpose, recipient, deadline. por = cause, exchange, through, duration.",
  rows: [["para ti", "for you (recipient)"], ["para aprender", "in order to learn"], ["por la calle", "along the street"], ["gracias por", "thanks for"], ["por diez euros", "for ten euros"]],
  ex: [["This is for you", "Esto es para ti"], ["I study to learn", "Estudio para aprender"], ["Thanks for everything", "Gracias por todo"]],
  drill: [
    { p: "This is for you. (tú)", a: "Esto es para ti." }, { p: "Thanks for the coffee.", a: "Gracias por el café." },
    { p: "I work to live.", a: "Trabajo para vivir." }, { p: "We walk along the beach.", a: "Paseamos por la playa.", alt: ["Caminamos por la playa."] },
    { p: "I bought it for ten euros.", a: "Lo compré por diez euros." }
  ]
},
{
  id: "compar", lv: 2, t: "Más que, tan como", en: "Comparisons: más... que, menos... que, tan... como. Irregular: mejor, peor, mayor, menor.",
  rows: [["más alto que", "taller than"], ["menos caro que", "less expensive than"], ["tan grande como", "as big as"], ["mejor · peor", "better · worse"], ["el más alto", "the tallest"]],
  ex: [["Madrid is bigger than Seville", "Madrid es más grande que Sevilla"], ["This is better", "Esto es mejor"], ["She's the tallest in the class", "Es la más alta de la clase"]],
  drill: [
    { p: "Barcelona is bigger than Valencia.", a: "Barcelona es más grande que Valencia." }, { p: "This wine is better.", a: "Este vino es mejor." },
    { p: "I'm as tall as you. (tú)", a: "Soy tan alto como tú.", alt: ["Soy tan alta como tú."] }, { p: "It's the best restaurant.", a: "Es el mejor restaurante." },
    { p: "It's less expensive.", a: "Es menos caro.", alt: ["Es menos cara."] }
  ]
},
{
  id: "hace", lv: 2, t: "Hace y desde hace", en: "hace + time = ago. desde hace + time with the present = have been doing for.",
  rows: [["hace dos años", "two years ago"], ["vivo aquí desde hace un año", "I've lived here for a year"], ["hace calor · frío", "it's hot · cold"], ["¿cuánto tiempo hace que...?", "how long have...?"]],
  ex: [["I arrived a week ago", "Llegué hace una semana"], ["I've been studying Spanish for six months", "Estudio español desde hace seis meses"], ["It's very hot", "Hace mucho calor"]],
  drill: [
    { p: "two days ago", a: "hace dos días" }, { p: "I arrived a year ago.", a: "Llegué hace un año." },
    { p: "I've lived here for three years.", a: "Vivo aquí desde hace tres años.", alt: ["Hace tres años que vivo aquí."] },
    { p: "It's cold.", a: "Hace frío." }, { p: "It's very sunny.", a: "Hace mucho sol." }
  ]
},
/* ---------- Level 3: Avanzado ---------- */
{
  id: "future", lv: 3, t: "Futuro", en: "Future: infinitive + é, ás, á, emos, éis, án. A few verbs shorten the stem: tendré, haré, podré, saldré.",
  rows: [["hablaré", "hablaremos"], ["hablarás", "hablaréis"], ["hablará", "hablarán"], ["tener → tendré", "hacer → haré, decir → diré"]],
  ex: [["I'll call you tomorrow", "Te llamaré mañana"], ["It will rain", "Lloverá"], ["What will you all do?", "¿Qué haréis?"]],
  drill: [
    { p: "I will travel.", a: "Viajaré." }, { p: "We will see.", a: "Veremos." }, { p: "I will have time.", a: "Tendré tiempo." },
    { p: "What will you do? (tú)", a: "¿Qué harás?" }, { p: "Will you all come? (friends)", a: "¿Vendréis?", vos: true }
  ]
},
{
  id: "cond", lv: 3, t: "Condicional", en: "Conditional = would. Infinitive + ía, ías, ía, íamos, íais, ían. Same short stems as the future.",
  rows: [["hablaría", "hablaríamos"], ["hablarías", "hablaríais"], ["tendría · haría", "podría · saldría"], ["me gustaría", "I'd like"]],
  ex: [["I'd like a coffee", "Me gustaría un café"], ["Could you help me?", "¿Podría ayudarme?"], ["What would you do?", "¿Qué harías?"]],
  drill: [
    { p: "I would like to go.", a: "Me gustaría ir." }, { p: "Could you help me? (tú)", a: "¿Podrías ayudarme?" }, { p: "We would buy a house.", a: "Compraríamos una casa." },
    { p: "What would you do? (tú)", a: "¿Qué harías?" }, { p: "You all would come. (friends)", a: "Vendríais.", vos: true }
  ]
},
{
  id: "double", lv: 3, t: "Se lo, me lo", en: "Two pronouns: indirect before direct. le or les before lo, la becomes se.",
  rows: [["me lo da", "he gives it to me"], ["te la envío", "I send it to you"], ["le lo → se lo", "se lo doy = I give it to him"], ["dámelo", "give it to me (attached to commands)"]],
  ex: [["I'll lend it to you", "Te lo presto"], ["I told her", "Se lo dije"], ["Give it to me", "Dámelo"]],
  drill: [
    { p: "He gives it to me. (el libro)", a: "Me lo da." }, { p: "I give it to him. (el libro)", a: "Se lo doy." },
    { p: "I told her. (it)", a: "Se lo dije." }, { p: "Give it to me! (tú, el libro)", a: "¡Dámelo!" }, { p: "I'll send it to you. (tú, la carta)", a: "Te la envío.", alt: ["Te la mando."] }
  ]
},
{
  id: "imp_tu", lv: 3, t: "Imperativo tú y vosotros", en: "tú: use the él form (habla). vosotros: -r → -d (hablad). Pronouns stick on the end.",
  rows: [["habla · come · escribe", "hablad · comed · escribid"], ["ven · di · haz · pon", "venid · decid · haced · poned"], ["sal · ten · ve · sé", "salid · tened · id · sed"], ["siéntate", "sentaos (reflexive drops the d)"]],
  ex: [["Come here!", "¡Ven aquí!"], ["Sit down, everyone!", "¡Sentaos!"], ["Tell me", "Dime"]],
  drill: [
    { p: "Speak! (tú)", a: "¡Habla!" }, { p: "Come! (tú)", a: "¡Ven!" }, { p: "Do it! (tú)", a: "¡Hazlo!" },
    { p: "Come in, everyone! (vosotros)", a: "¡Entrad!", vos: true }, { p: "Sit down, everyone! (vosotros)", a: "¡Sentaos!", vos: true }
  ]
},
{
  id: "imp_neg", lv: 3, t: "Imperativo negativo y usted", en: "Negative commands and all usted commands use the subjunctive: no hables, hable usted.",
  rows: [["no hables (tú)", "no habléis (vosotros)"], ["hable (usted)", "hablen (ustedes)"], ["no lo toques", "pronouns go before in negatives"], ["pase, siéntese", "come in, sit down (usted)"]],
  ex: [["Don't worry", "No te preocupes"], ["Come in, please", "Pase, por favor"], ["Don't touch it, you all", "No lo toquéis"]],
  drill: [
    { p: "Don't speak! (tú)", a: "¡No hables!" }, { p: "Don't worry! (tú)", a: "¡No te preocupes!" }, { p: "Come in! (usted)", a: "¡Pase!", alt: ["¡Entre!"] },
    { p: "Sit down! (usted)", a: "¡Siéntese!" }, { p: "Don't eat it! (vosotros, the cake)", a: "¡No lo comáis!", vos: true }
  ]
},
{
  id: "subj_form", lv: 3, t: "Presente de subjuntivo", en: "Take the yo form, drop -o, add the opposite vowel: -ar → -e, -er/-ir → -a.",
  rows: [["hablar → hable", "hables, hable, hablemos, habléis, hablen"], ["comer → coma", "comas, coma, comamos, comáis, coman"], ["tener → tenga", "hacer → haga, salir → salga"], ["ser → sea · ir → vaya", "estar → esté · saber → sepa"]],
  ex: [["I want you to come", "Quiero que vengas"], ["so that you understand", "para que entiendas"], ["I hope it's good", "Espero que sea bueno"]],
  drill: [
    { p: "that I speak", a: "que hable" }, { p: "that you (tú) eat", a: "que comas" }, { p: "that she has", a: "que tenga" },
    { p: "that we go", a: "que vayamos" }, { p: "that you all are (friends, ser)", a: "que seáis", vos: true }
  ]
},
{
  id: "subj_wish", lv: 3, t: "Subjuntivo: deseos", en: "One person wants another to do something: querer que, pedir que, esperar que + subjunctive.",
  rows: [["quiero ir", "I want to go (same person)"], ["quiero que vayas", "I want you to go"], ["te pido que vengas", "I ask you to come"], ["ojalá + subj.", "I hope, if only"]],
  ex: [["I want you to call me", "Quiero que me llames"], ["I hope you have a good time", "Espero que lo pases bien"], ["Let's hope it doesn't rain", "Ojalá no llueva"]],
  drill: [
    { p: "I want you to come. (tú)", a: "Quiero que vengas." }, { p: "I hope you have a good time. (tú)", a: "Espero que lo pases bien." },
    { p: "I hope it doesn't rain.", a: "Ojalá no llueva." }, { p: "She wants us to study.", a: "Quiere que estudiemos." },
    { p: "I ask you all to listen. (friends)", a: "Os pido que escuchéis.", vos: true }
  ]
},
{
  id: "subj_emo", lv: 3, t: "Subjuntivo: emoción y duda", en: "Feelings, doubt and value judgements trigger the subjunctive: me alegro de que, dudo que, es importante que.",
  rows: [["me alegro de que", "I'm glad that"], ["siento que", "I'm sorry that"], ["dudo que · no creo que", "I doubt · I don't think"], ["es importante que", "it's important that"], ["creo que + indicativo", "I think (no subjunctive)"]],
  ex: [["I'm glad you're here", "Me alegro de que estés aquí"], ["I don't think it's true", "No creo que sea verdad"], ["I think it's true", "Creo que es verdad"]],
  drill: [
    { p: "I'm glad you're here. (tú)", a: "Me alegro de que estés aquí." }, { p: "I don't think it's true.", a: "No creo que sea verdad." },
    { p: "I think it's true.", a: "Creo que es verdad.", tip: "creo que takes the normal indicative." },
    { p: "It's important that you study. (tú)", a: "Es importante que estudies." }, { p: "I'm sorry you're ill. (tú)", a: "Siento que estés enfermo.", alt: ["Siento que estés enferma."] }
  ]
},
{
  id: "subj_conj", lv: 3, t: "Cuando, para que, aunque", en: "After cuando (future), para que, antes de que and aunque (unknown), use the subjunctive.",
  rows: [["cuando llegues", "when you arrive (future)"], ["cuando llego", "when I arrive (habit)"], ["para que entiendas", "so that you understand"], ["antes de que salgas", "before you go out"]],
  ex: [["Call me when you arrive", "Llámame cuando llegues"], ["I explain it so that you understand", "Te lo explico para que lo entiendas"], ["Even if it rains, I'll go", "Aunque llueva, iré"]],
  drill: [
    { p: "Call me when you arrive. (tú)", a: "Llámame cuando llegues." }, { p: "When I arrive home, I eat.", a: "Cuando llego a casa, como.", tip: "A habit: no subjunctive." },
    { p: "so that you understand (tú)", a: "para que entiendas" }, { p: "before you leave (tú)", a: "antes de que te vayas", alt: ["antes de que salgas"] },
    { p: "Even if it rains, I'll go.", a: "Aunque llueva, iré.", alt: ["Aunque llueva, voy a ir."] }
  ]
},
{
  id: "imp_subj", lv: 3, t: "Imperfecto de subjuntivo", en: "Take ellos in the past, drop -ron, add -ra: hablaron → hablara, tuvieron → tuviera.",
  rows: [["hablara", "habláramos"], ["hablaras", "hablarais"], ["tuviera · fuera", "hiciera · pudiera"], ["quería que vinieras", "I wanted you to come"]],
  ex: [["I wanted you to call me", "Quería que me llamaras"], ["He asked me to help him", "Me pidió que le ayudara"], ["as if nothing had happened", "como si nada"]],
  drill: [
    { p: "I wanted you to come. (tú)", a: "Quería que vinieras.", alt: ["Quería que vinieses."] },
    { p: "She asked me to help her.", a: "Me pidió que la ayudara.", alt: ["Me pidió que le ayudara.", "Me pidió que la ayudase."] },
    { p: "if I had", a: "si tuviera", alt: ["si tuviese"] }, { p: "if I were rich", a: "si fuera rico", alt: ["si fuera rica", "si fuese rico", "si fuese rica"] },
    { p: "They wanted us to go.", a: "Querían que fuéramos.", alt: ["Querían que fuésemos."] }
  ]
},
{
  id: "si", lv: 3, t: "Si...", en: "Real: si + present, future. Imagined: si + imperfect subjunctive, conditional.",
  rows: [["si llueve, me quedo", "if it rains, I stay"], ["si tengo tiempo, iré", "if I have time, I'll go"], ["si tuviera tiempo, iría", "if I had time, I'd go"], ["si fuera tú...", "if I were you..."]],
  ex: [["If you want, we'll go", "Si quieres, vamos"], ["If I won the lottery, I'd travel", "Si ganara la lotería, viajaría"], ["If I were you, I'd say yes", "Yo que tú, diría que sí"]],
  drill: [
    { p: "If it rains, I'll stay at home.", a: "Si llueve, me quedo en casa.", alt: ["Si llueve, me quedaré en casa."] },
    { p: "If I had money, I would travel.", a: "Si tuviera dinero, viajaría.", alt: ["Si tuviese dinero, viajaría."] },
    { p: "If you want, we'll go. (tú)", a: "Si quieres, vamos.", alt: ["Si quieres, iremos."] },
    { p: "If I were you, I'd go.", a: "Si fuera tú, iría.", alt: ["Yo que tú, iría.", "Si yo fuera tú, iría."] },
    { p: "If I had time, I would read more.", a: "Si tuviera tiempo, leería más." }
  ]
},
{
  id: "rel", lv: 3, t: "Que, quien, lo que", en: "Relatives join sentences. que for people and things, quien after a preposition, lo que = what (the thing that).",
  rows: [["el libro que leo", "the book (that) I'm reading"], ["la chica con quien hablo", "the girl I'm talking to"], ["lo que quieres", "what you want"], ["donde vivo", "where I live"]],
  ex: [["The man who lives here", "El hombre que vive aquí"], ["I don't understand what you're saying", "No entiendo lo que dices"], ["The friend I travel with", "El amigo con quien viajo"]],
  drill: [
    { p: "the book that I'm reading", a: "el libro que leo", alt: ["el libro que estoy leyendo"] }, { p: "what you want (tú)", a: "lo que quieres" },
    { p: "I don't understand what you're saying. (tú)", a: "No entiendo lo que dices." }, { p: "the man who lives here", a: "el hombre que vive aquí" },
    { p: "the friend I travel with", a: "el amigo con quien viajo", alt: ["el amigo con el que viajo"] }
  ]
},
{
  id: "se_imp", lv: 3, t: "Se impersonal y pasiva", en: "se + verb when nobody in particular does it: se habla español, se venden pisos. The real passive is ser + participle.",
  rows: [["se habla español", "Spanish is spoken"], ["se venden pisos", "flats for sale"], ["¿cómo se dice...?", "how do you say...?"], ["fue escrito por", "was written by"]],
  ex: [["How do you say 'fork'?", "¿Cómo se dice 'fork'?"], ["You can't smoke here", "No se puede fumar aquí"], ["The book was written by Cervantes", "El libro fue escrito por Cervantes"]],
  drill: [
    { p: "Spanish is spoken here.", a: "Aquí se habla español.", alt: ["Se habla español aquí."] }, { p: "How do you say 'fork'?", a: "¿Cómo se dice fork?" },
    { p: "You can't smoke here.", a: "No se puede fumar aquí.", alt: ["Aquí no se puede fumar."] }, { p: "Flats for sale.", a: "Se venden pisos." },
    { p: "It was written by Cervantes.", a: "Fue escrito por Cervantes." }
  ]
},
{
  id: "poss2", lv: 3, t: "El mío, el tuyo", en: "Possessive pronouns replace the noun and match it: el mío, la tuya, los nuestros, las vuestras.",
  rows: [["el mío · la mía", "mine"], ["el tuyo · la tuya", "yours (tú)"], ["el suyo", "his, hers, yours (usted), theirs"], ["el nuestro · el vuestro", "ours · yours (you all)"]],
  ex: [["This coffee is mine", "Este café es mío"], ["Is it yours?", "¿Es tuyo?"], ["Our house and yours", "Nuestra casa y la vuestra"]],
  drill: [
    { p: "It's mine. (el libro)", a: "Es mío.", alt: ["Es el mío."] }, { p: "Is it yours? (tú, la llave)", a: "¿Es tuya?", alt: ["¿Es la tuya?"] },
    { p: "My car and yours (tú)", a: "Mi coche y el tuyo" }, { p: "Our house is bigger than yours. (vosotros)", a: "Nuestra casa es más grande que la vuestra.", vos: true },
    { p: "a friend of mine", a: "un amigo mío" }
  ]
},
{
  id: "dimin", lv: 3, t: "Diminutivos y acentos", en: "-ito / -ita makes things small or affectionate. Accents mark stress that breaks the normal rule.",
  rows: [["un momento → un momentito", "just a moment"], ["la casa → la casita", "the little house"], ["café → cafecito", "a little coffee"], ["ends vowel, n, s", "stress the second-last syllable"], ["otherwise", "stress the last, or write an accent"]],
  ex: [["Just a moment", "Un momentito"], ["a little bit", "un poquito"], ["the little house", "la casita"]],
  drill: [
    { p: "just a moment", a: "un momentito" }, { p: "a little bit", a: "un poquito", tip: "poco → poquito: c becomes qu." }, { p: "the little house", a: "la casita" },
    { p: "the little dog", a: "el perrito" }, { p: "slowly, gently", a: "despacito" }
  ]
},
{
  id: "deber", lv: 3, t: "Deber, tener que, hay que", en: "Obligation: tengo que (I have to), debo (I should, must), hay que (one has to, in general).",
  rows: [["tengo que trabajar", "I have to work"], ["debes descansar", "you should rest"], ["hay que reservar", "you need to book"], ["deberías", "you ought to (softer)"]],
  ex: [["I have to go", "Tengo que irme"], ["You should call her", "Deberías llamarla"], ["You have to book ahead", "Hay que reservar antes"]],
  drill: [
    { p: "I have to work.", a: "Tengo que trabajar." }, { p: "You should rest. (tú)", a: "Debes descansar.", alt: ["Deberías descansar."] },
    { p: "You have to book. (in general)", a: "Hay que reservar." }, { p: "We have to leave.", a: "Tenemos que irnos.", alt: ["Tenemos que salir."] },
    { p: "You all should study. (friends)", a: "Deberíais estudiar.", alt: ["Debéis estudiar."], vos: true }
  ]
}
);

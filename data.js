/* Course content. Lessons follow Madrigal's Magic Key to Spanish (lessons 1-5), in Spain Spanish (castellano).
   Short sentences and word lists only. tú and vosotros practice is added on top of Madrigal's usted forms. */

const LESSONS = [
{
  n: 1, title: "El actor es popular", sub: "The actor is popular",
  idea: "Thousands of English words are already Spanish. Change the ending slightly and they work.",
  rules: [
    { en: "-or", es: "-or", ex: [["the doctor", "el doctor"], ["the colour", "el color"], ["the error", "el error"]] },
    { en: "-al", es: "-al", ex: [["the animal", "el animal"], ["natural", "natural"], ["local", "local"]] },
    { en: "-ble", es: "-ble", ex: [["possible", "posible"], ["terrible", "terrible"], ["horrible", "horrible"]] },
    { en: "-ic", es: "-ico", ex: [["electric", "eléctrico"], ["romantic", "romántico"], ["automatic", "automático"]] },
    { en: "-ent / -ant", es: "-ente / -ante", ex: [["the president", "el presidente"], ["important", "importante"], ["intelligent", "inteligente"]] }
  ],
  words: [
    ["el", "the (masculine)"], ["un", "a, an (masculine)"], ["es", "is, it is"], ["no es", "is not, it isn't"],
    ["sí", "yes"], ["ay no", "oh no"], ["el mono", "the monkey"], ["el estudiante", "the student"],
    ["curioso", "curious"], ["popular", "popular"], ["en mi opinión", "in my opinion"],
    ["el restaurante", "the restaurant"], ["el hotel", "the hotel"], ["excelente", "excellent"]
  ],
  chat: [
    ["m", "¿Es popular el actor?", "Is the actor popular?"],
    ["r", "Sí, el actor es popular.", "Yes, the actor is popular."],
    ["m", "¿Es romántico el mono?", "Is the monkey romantic?"],
    ["r", "Ay no, el mono no es romántico.", "Oh no, the monkey isn't romantic."],
    ["m", "¿Es inteligente el mono?", "Is the monkey intelligent?"],
    ["r", "Sí, en mi opinión, el mono es inteligente.", "Yes, in my opinion, the monkey is intelligent."]
  ],
  gap: { q: "¿Es excelente el restaurante?", before: "Sí, el restaurante", answer: "es", after: "excelente.", hint: "Yes, the restaurant IS excellent." },
  practice: [
    { t: "cognate", p: "important", a: "importante" },
    { t: "cognate", p: "possible", a: "posible" },
    { t: "cognate", p: "electric", a: "eléctrico" },
    { t: "cognate", p: "the president", a: "el presidente" },
    { t: "cognate", p: "different", a: "diferente" },
    { t: "cognate", p: "the elephant", a: "el elefante", tip: "ph becomes f in Spanish." },
    { t: "question", p: "El actor es popular.", a: "¿Es popular el actor?", tip: "Questions flip the order: Is popular the actor?" },
    { t: "question", p: "El doctor es inteligente.", a: "¿Es inteligente el doctor?" },
    { t: "answer", p: "¿Es terrible el profesor?", cue: "no", a: "No, el profesor no es terrible." },
    { t: "answer", p: "¿Es curioso el mono?", cue: "sí", a: "Sí, el mono es curioso." },
    { t: "translate", p: "The restaurant is excellent.", a: "El restaurante es excelente." },
    { t: "translate", p: "It isn't possible.", a: "No es posible.", tip: "Es also means it is." },
    { t: "translate", p: "It's important.", a: "Es importante." },
    { t: "translate", p: "The hotel is not terrible.", a: "El hotel no es terrible." }
  ]
},
{
  n: 2, title: "El pianista es famoso", sub: "The pianist is famous",
  idea: "Three more endings. And words ending in -ión are feminine: la, una.",
  rules: [
    { en: "-ist", es: "-ista", ex: [["the dentist", "el dentista"], ["the artist", "el artista"], ["the tourist", "el turista"]] },
    { en: "-ous", es: "-oso", ex: [["famous", "famoso"], ["delicious", "delicioso"], ["generous", "generoso"]] },
    { en: "-tion", es: "-ción", ex: [["the conversation", "la conversación"], ["the nation", "la nación"], ["an invitation", "una invitación"]] }
  ],
  words: [
    ["la", "the (feminine)"], ["una", "a, an (feminine)"], ["muy", "very"], ["en", "in, on"], ["mi", "my"],
    ["el programa", "the programme"], ["interesante", "interesting"], ["paciente", "patient"],
    ["famoso", "famous"], ["delicioso", "delicious"], ["el rosbif", "the roast beef"], ["el filete", "the steak"],
    ["la opinión", "the opinion"], ["la conversación", "the conversation"]
  ],
  chat: [
    ["r", "¿Es famoso el pianista?", "Is the pianist famous?"],
    ["m", "Sí, el pianista es muy famoso.", "Yes, the pianist is very famous."],
    ["r", "¿Es impaciente el dentista?", "Is the dentist impatient?"],
    ["m", "Ay no, el dentista es muy paciente.", "Oh no, the dentist is very patient."],
    ["r", "¿Es interesante el programa?", "Is the programme interesting?"],
    ["m", "Sí, en mi opinión, es muy interesante.", "Yes, in my opinion, it's very interesting."]
  ],
  gap: { q: "¿Es delicioso el filete?", before: "Sí, el filete es", answer: "muy", after: "delicioso.", hint: "Yes, the steak is VERY delicious." },
  practice: [
    { t: "cognate", p: "the dentist", a: "el dentista" },
    { t: "cognate", p: "famous", a: "famoso" },
    { t: "cognate", p: "curious", a: "curioso" },
    { t: "cognate", p: "the nation", a: "la nación", tip: "Every -ión word is feminine and the ó carries an accent." },
    { t: "cognate", p: "the decision", a: "la decisión", tip: "-sion becomes -sión. Never a double s." },
    { t: "cognate", p: "a conversation", a: "una conversación" },
    { t: "cognate", p: "a dentist", a: "un dentista", tip: "-ista words that are people take el or un for a man." },
    { t: "answer", p: "¿Es generoso el doctor?", cue: "sí", a: "Sí, el doctor es generoso.", alt: ["Sí, el doctor es muy generoso."] },
    { t: "answer", p: "¿Es impaciente el artista?", cue: "no", a: "No, el artista no es impaciente." },
    { t: "translate", p: "The pianist is famous.", a: "El pianista es famoso." },
    { t: "translate", p: "The programme is very interesting.", a: "El programa es muy interesante." },
    { t: "translate", p: "In my opinion, the restaurant is excellent.", a: "En mi opinión, el restaurante es excelente." },
    { t: "translate", p: "The steak is delicious.", a: "El filete es delicioso." }
  ]
},
{
  n: 3, title: "Preparé la cena", sub: "I prepared dinner",
  idea: "Your first verbs. Take a noun ending in -ación, drop it, add é for I and ó for you.",
  rules: [
    { en: "la preparación", es: "preparé · preparó", ex: [["I prepared", "preparé"], ["you (usted) prepared", "preparó"], ["you (tú) prepared", "preparaste"]] },
    { en: "la celebración", es: "celebré · celebró", ex: [["I celebrated", "celebré"], ["you (usted) celebrated", "celebró"], ["you (tú) celebrated", "celebraste"]] }
  ],
  words: [
    ["preparé", "I prepared"], ["no preparé", "I didn't prepare"], ["¿preparó usted?", "did you prepare? (usted)"],
    ["¿preparaste?", "did you prepare? (tú)"], ["la lección", "the lesson"], ["la clase", "the class"],
    ["la cena", "dinner (evening meal)"], ["la casa", "the house"], ["para", "for"], ["su", "your (usted)"],
    ["tu", "your (tú)"], ["esta mañana", "this morning"], ["esta tarde", "this afternoon"]
  ],
  chat: [
    ["m", "¡Hola, Roberto! ¿Qué tal?", "Hi, Roberto! How's it going?"],
    ["r", "Bien. ¿Preparaste la lección para la clase?", "Good. Did you prepare the lesson for class?"],
    ["m", "Sí, preparé la lección esta mañana.", "Yes, I prepared the lesson this morning."],
    ["r", "¿Y preparaste la cena esta tarde?", "And did you make dinner this afternoon?"],
    ["m", "Sí, preparé la cena en mi casa.", "Yes, I made dinner at my house."]
  ],
  gap: { q: "¿Y tú? ¿Preparaste la cena?", before: "Sí,", answer: "preparé", after: "la cena.", hint: "You did it, so it's yo: preparé." },
  verb: { stem: "prepar", inf: "preparar" },
  practice: [
    { t: "verb", p: "la celebración → I celebrated", a: "celebré" },
    { t: "verb", p: "la invitación → I invited", a: "invité" },
    { t: "verb", p: "la presentación → you (usted) presented", a: "presentó" },
    { t: "verb", p: "la conversación → you (tú) talked", a: "conversaste", tip: "tú takes -aste." },
    { t: "answer", p: "¿Preparó usted la cena?", cue: "sí", a: "Sí, preparé la cena.", table: true, tip: "They asked about you, so answer with yo." },
    { t: "answer", p: "¿Preparó usted la lección esta mañana?", cue: "no", a: "No, no preparé la lección esta mañana.", table: true },
    { t: "answer", p: "¿Preparaste la cena en tu casa?", cue: "sí", a: "Sí, preparé la cena en mi casa.", table: true, tip: "tu casa becomes mi casa." },
    { t: "translate", p: "I prepared the lesson for the class.", a: "Preparé la lección para la clase." },
    { t: "translate", p: "Did you prepare dinner? (tú)", a: "¿Preparaste la cena?", table: true },
    { t: "translate", p: "Did you prepare dinner? (usted)", a: "¿Preparó usted la cena?", table: true },
    { t: "translate", p: "I didn't prepare dinner this afternoon.", a: "No preparé la cena esta tarde." },
    { t: "answer", p: "¿Preparasteis la cena?", cue: "sí, we did", a: "Sí, preparamos la cena.", table: true, vos: true, tip: "vosotros asks, nosotros answers: preparamos." }
  ]
},
{
  n: 4, title: "Tomé un café", sub: "I had a coffee",
  idea: "Tomar means to take, and also to have food or drink. And -ty becomes -dad.",
  rules: [
    { en: "-ty", es: "-dad", ex: [["the city", "la ciudad"], ["the university", "la universidad"], ["the reality", "la realidad"]] },
    { en: "tomar", es: "tomé · tomó · tomaste", ex: [["I had a coffee", "tomé un café"], ["you (usted) took", "tomó"], ["you (tú) took", "tomaste"]] }
  ],
  words: [
    ["tomé", "I took, I had"], ["¿tomaste?", "did you take/have? (tú)"], ["el café", "coffee"], ["el té", "tea"],
    ["la sopa", "soup"], ["una ensalada", "a salad"], ["un bocadillo", "a sandwich (baguette)"], ["el tren", "the train"],
    ["el avión", "the plane"], ["el aeropuerto", "the airport"], ["la estación", "the station"], ["el taxi", "the taxi"],
    ["anoche", "last night"], ["y", "and"], ["eso es ridículo", "that's ridiculous"], ["la ciudad", "the city"]
  ],
  chat: [
    ["r", "¿Tomaste café esta mañana?", "Did you have coffee this morning?"],
    ["m", "Sí, tomé un café en el restaurante.", "Yes, I had a coffee in the restaurant."],
    ["r", "¿Y tomaste un taxi?", "And did you take a taxi?"],
    ["m", "No, tomé el tren en la estación.", "No, I took the train at the station."],
    ["r", "¿Tomaste una aspirina?", "Did you take an aspirin?"],
    ["m", "Ay no, eso es ridículo. Tomé sopa y una ensalada.", "Oh no, that's ridiculous. I had soup and a salad."]
  ],
  gap: { q: "¿Y tú? ¿Tomaste un café anoche?", before: "Sí,", answer: "tomé", after: "un café anoche.", hint: "I had = tomé." },
  verb: { stem: "tom", inf: "tomar" },
  practice: [
    { t: "cognate", p: "the city", a: "la ciudad" },
    { t: "cognate", p: "the university", a: "la universidad" },
    { t: "cognate", p: "speed (velocity)", a: "la velocidad", tip: "velocidad is the everyday word for speed." },
    { t: "answer", p: "¿Tomó usted sopa?", cue: "sí", a: "Sí, tomé sopa.", table: true },
    { t: "answer", p: "¿Tomaste un taxi esta mañana?", cue: "no", a: "No, no tomé un taxi esta mañana.", table: true },
    { t: "translate", p: "I had a salad in the restaurant.", a: "Tomé una ensalada en el restaurante." },
    { t: "translate", p: "I took the train at the station.", a: "Tomé el tren en la estación.", tip: "In Spanish you are always en a place, never at." },
    { t: "translate", p: "Did you take a taxi? (tú)", a: "¿Tomaste un taxi?", table: true },
    { t: "translate", p: "I had tea last night.", a: "Tomé té anoche." },
    { t: "translate", p: "That's ridiculous.", a: "Eso es ridículo." },
    { t: "answer", p: "¿Tomasteis café en el aeropuerto?", cue: "sí, we did", a: "Sí, tomamos café en el aeropuerto.", table: true, vos: true, tip: "vosotros asks, nosotros answers: tomamos." }
  ]
},
{
  n: 5, title: "Invité a Roberto", sub: "I invited Roberto",
  idea: "When a person follows the verb, add a: Invité a Roberto. And a + el = al.",
  rules: [
    { en: "-ry", es: "-rio", ex: [["necessary", "necesario"], ["the dictionary", "el diccionario"], ["extraordinary", "extraordinario"]] },
    { en: "-em / -am", es: "-ema / -ama", ex: [["the problem", "el problema"], ["the system", "el sistema"], ["the poem", "el poema"]] }
  ],
  words: [
    ["invité", "I invited"], ["visité", "I visited"], ["¿invitaste?", "did you invite? (tú)"], ["un amigo", "a friend (male)"],
    ["una amiga", "a friend (female)"], ["la fiesta", "the party"], ["el cine", "the cinema"], ["el teatro", "the theatre"],
    ["esta noche", "tonight"], ["a", "to"], ["al", "to the (a + el)"], ["mi mamá", "my mum"], ["mi papá", "my dad"],
    ["el problema", "the problem (masculine!)"]
  ],
  chat: [
    ["r", "¡Hola, Marta! ¿Invitaste a un amigo al cine?", "Hi, Marta! Did you invite a friend to the cinema?"],
    ["m", "Sí, invité a Carlos al cine esta noche.", "Yes, I invited Carlos to the cinema tonight."],
    ["r", "¿Y visitaste a tu mamá?", "And did you visit your mum?"],
    ["m", "Sí, visité a mi mamá esta tarde.", "Yes, I visited my mum this afternoon."],
    ["r", "¿Invitaste al profesor a la fiesta?", "Did you invite the teacher to the party?"],
    ["m", "No, no invité al profesor. ¡Eso es ridículo!", "No, I didn't invite the teacher. That's ridiculous!"]
  ],
  gap: { q: "¿Y tú? ¿Invitaste a un amigo a tu casa?", before: "Sí,", answer: "invité", after: "a un amigo a mi casa.", hint: "I invited = invité." },
  verb: { stem: "invit", inf: "invitar" },
  practice: [
    { t: "cognate", p: "necessary", a: "necesario" },
    { t: "cognate", p: "the problem", a: "el problema", tip: "-ema words are masculine: el problema." },
    { t: "cognate", p: "the dictionary", a: "el diccionario" },
    { t: "answer", p: "¿Invitó usted a su mamá al cine?", cue: "sí", a: "Sí, invité a mi mamá al cine.", table: true },
    { t: "answer", p: "¿Visitaste a Roberto esta mañana?", cue: "no", a: "No, no visité a Roberto esta mañana." },
    { t: "translate", p: "I visited the doctor.", a: "Visité al doctor.", tip: "a + el = al." },
    { t: "translate", p: "I invited Roberto to the party.", a: "Invité a Roberto a la fiesta.", tip: "A person after the verb takes a." },
    { t: "translate", p: "Did you invite a friend? (tú)", a: "¿Invitaste a un amigo?", table: true },
    { t: "translate", p: "I invited my dad to the theatre.", a: "Invité a mi papá al teatro." },
    { t: "translate", p: "I didn't invite the teacher.", a: "No invité al profesor." },
    { t: "answer", p: "¿Invitasteis a Roberto a la fiesta?", cue: "sí, we did", a: "Sí, invitamos a Roberto a la fiesta.", table: true, vos: true, tip: "vosotros asks, nosotros answers: invitamos." }
  ]
}
];

/* Phrase decks for Tarjetas. A trailing * marks Spain-only additions that are not in the books. */
const PHRASES = {
basics:[["Hola.","Hello."],["Buenos días.","Good morning."],["Buenas tardes.","Good afternoon."],["Buenas noches.","Good evening / good night."],["¿Qué tal?","How's it going? (Spain, everyday)*"],["¿Cómo estás? / ¿Cómo está usted?","How are you? (tú / usted)"],["Bien, gracias, ¿y tú?","Fine, thanks, and you?"],["Regular. Más o menos.","So-so. More or less."],["Me llamo Colin.","My name is Colin."],["¿Cómo te llamas? / ¿Cómo se llama usted?","What's your name? (tú / usted)"],["Mucho gusto. / Encantado.","Pleased to meet you."],["El gusto es mío.","The pleasure is mine."],["Hasta luego.","See you later."],["Hasta mañana.","See you tomorrow."],["Hasta pronto.","See you soon."],["Nos vemos.","See you."],["Adiós.","Goodbye."]],
everyday:[["Por favor.","Please."],["Gracias. / Muchas gracias.","Thank you. / Thank you very much."],["De nada.","You're welcome."],["Lo siento.","I'm sorry."],["Perdón.","Excuse me / sorry.*"],["Vale.","OK. (Spain, constantly)*"],["Claro.","Of course."],["Claro que no.","Of course not."],["Por supuesto.","Of course."],["No importa.","It doesn't matter."],["No te preocupes. / No se preocupe.","Don't worry. (tú / usted)"],["Otra vez, por favor.","Again, please."],["Más despacio, por favor.","Slower, please.*"],["¿Cuánto cuesta?","How much is it?"],["Me pone un café, por favor.","A coffee, please. (ordering in Spain)*"],["La cuenta, por favor.","The bill, please."],["¿Se puede?","May I (come in)?"],["Siéntate. / Siéntese, por favor.","Sit down, please. (tú / usted)"],["Ya voy.","I'm coming."],["Me duele la cabeza.","I have a headache."],["Se me ha olvidado.","I forgot."],["Se me ha hecho tarde.","I'm running late."]],
conversation:[["¿De veras?","Really?"],["¡No me digas!","You don't say!"],["Me alegro.","I'm glad."],["Me alegro de verte.","I'm glad to see you."],["¿Qué hay de nuevo? / ¿Qué tal todo?","What's new?"],["¿Qué ha pasado?","What happened?"],["¿Qué te parece?","What do you think?"],["Tienes razón.","You're right."],["No tienes razón.","You're wrong."],["¡Qué lástima!","What a pity!"],["¡Qué sorpresa!","What a surprise!"],["¡Qué raro!","How strange!"],["¡Imagínate!","Just imagine!"],["No es justo.","It isn't fair."],["Me lo he pasado muy bien.","I had a great time.*"],["Que te diviertas.","Have a good time."],["Que te mejores.","Get well soon."],["Como quieras.","As you like."],["Con mucho gusto.","Gladly."],["Hazme un favor.","Do me a favour."],["Tengo un compromiso.","I have a prior engagement."],["Acabo de llegar.","I've just arrived."],["Te echo de menos.","I miss you."],["Ya no puedo más.","I can't take any more."]],
idioms:[["Más vale tarde que nunca.","Better late than never."],["Poco a poco.","Little by little."],["Dicho y hecho.","No sooner said than done."],["Meter la pata.","To put your foot in it."],["Parece mentira.","It's hard to believe."],["Todo el mundo.","Everybody."],["Hacer caso.","To pay attention."],["Echar la culpa.","To blame."],["Dar gato por liebre.","To rip someone off."],["Dejar plantado a alguien.","To stand someone up."],["Echar la casa por la ventana.","To splash out."],["Estar entre la espada y la pared.","To be between a rock and a hard place."],["Hablar por los codos.","To talk non-stop."],["Ya lo creo.","I'll say! / Of course."],["Volver a hacerlo.","To do it again."],["Dejar de fumar.","To stop smoking."],["Tratar de entender.","To try to understand."]]
};

const BADGES = [
  { id: "s3", label: "3 días", short: "3", c: "b-yellow" },
  { id: "s7", label: "7 días", short: "7", c: "b-yellow" },
  { id: "s14", label: "14 días", short: "14", c: "b-amber" },
  { id: "s30", label: "30 días", short: "30", c: "b-red" },
  { id: "s100", label: "100 días", short: "100", c: "b-black" },
  { id: "l1", label: "Lección 1", short: "L1", c: "b-amber" },
  { id: "l5", label: "Lección 5", short: "L5", c: "b-red" },
  { id: "w25", label: "25 palabras", short: "25", c: "b-black" },
  { id: "w50", label: "50 palabras", short: "50", c: "b-black" },
  { id: "n20", label: "20 números", short: "20", c: "b-red" },
  { id: "p50", label: "50 frases", short: "50", c: "b-amber" },
  { id: "vos", label: "Vosotros", short: "vos", c: "b-yellow" }
];

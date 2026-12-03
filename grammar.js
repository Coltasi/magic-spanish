/* Daily grammar. One short topic a day, in the order of Bregstein's Complete Spanish Step-by-Step, Part I
   (nouns and articles, ser and estar, hay, questions, present tense, ir, tener). Spain Spanish: vosotros included.
   Each unit: a short explanation, a table, examples, then 5 drills. Pass with 4 of 5 to move on the next day. */

const GRAMMAR = [
{
  id: "gender", t: "El o la", en: "Every noun is masculine or feminine. Most -o words take el, most -a words take la.",
  rows: [["el", "masculine: el libro, el coche"], ["la", "feminine: la casa, la mesa"], ["-ión → la", "la estación, la opinión"], ["watch out", "el día, el mapa, la mano"]],
  ex: [["the book", "el libro"], ["the house", "la casa"], ["the station", "la estación"]],
  drill: [
    { p: "the table", a: "la mesa" }, { p: "the book", a: "el libro" }, { p: "the day", a: "el día", tip: "día ends in -a but is masculine." },
    { p: "the decision", a: "la decisión", tip: "Words in -ión are feminine." }, { p: "the hand", a: "la mano", tip: "mano ends in -o but is feminine." }
  ]
},
{
  id: "plural", t: "Los y las", en: "Plural: add -s after a vowel, -es after a consonant. el becomes los, la becomes las.",
  rows: [["el libro", "los libros"], ["la casa", "las casas"], ["el hotel", "los hoteles"], ["la canción", "las canciones"]],
  ex: [["the hotels", "los hoteles"], ["the tables", "las mesas"], ["the cities", "las ciudades"]],
  drill: [
    { p: "the books", a: "los libros" }, { p: "the houses", a: "las casas" }, { p: "the hotels", a: "los hoteles" },
    { p: "the songs", a: "las canciones", tip: "The accent drops in the plural: canción, canciones." }, { p: "the doctors", a: "los doctores" }
  ]
},
{
  id: "indef", t: "Un, una, unos, unas", en: "a / an is un or una. some is unos or unas. They match the noun.",
  rows: [["un", "un coche · a car"], ["una", "una casa · a house"], ["unos", "unos libros · some books"], ["unas", "unas mesas · some tables"]],
  ex: [["a car", "un coche"], ["a beer", "una cerveza"], ["some friends", "unos amigos"]],
  drill: [
    { p: "a book", a: "un libro" }, { p: "a table", a: "una mesa" }, { p: "some houses", a: "unas casas" },
    { p: "some cars", a: "unos coches" }, { p: "an opinion", a: "una opinión" }
  ]
},
{
  id: "adj", t: "Adjetivos", en: "Adjectives go after the noun and match it: -o / -a, plus -s in the plural. -e adjectives only add -s.",
  rows: [["el coche rojo", "los coches rojos"], ["la casa roja", "las casas rojas"], ["el libro grande", "los libros grandes"], ["la mesa grande", "las mesas grandes"]],
  ex: [["the white house", "la casa blanca"], ["the big cars", "los coches grandes"], ["an interesting book", "un libro interesante"]],
  drill: [
    { p: "the red house", a: "la casa roja" }, { p: "the white cars", a: "los coches blancos" }, { p: "a big table", a: "una mesa grande" },
    { p: "the small houses", a: "las casas pequeñas" }, { p: "an interesting book", a: "un libro interesante" }
  ]
},
{
  id: "pron", t: "Yo, tú, vosotros", en: "Subject pronouns. In Spain: tú is one friend, vosotros is several friends. usted and ustedes are polite.",
  rows: [["yo · I", "nosotros, nosotras · we"], ["tú · you (friend)", "vosotros, vosotras · you all (friends)"], ["él, ella · he, she", "ellos, ellas · they"], ["usted · you (polite)", "ustedes · you all (polite)"]],
  ex: [["we (women)", "nosotras"], ["you all, friends", "vosotros"], ["you, polite", "usted"]],
  drill: [
    { p: "I", a: "yo" }, { p: "we (a group of men)", a: "nosotros" }, { p: "you all (your friends)", a: "vosotros", vos: true },
    { p: "they (women)", a: "ellas" }, { p: "you (polite, one person)", a: "usted" }
  ]
},
{
  id: "estar", t: "Estar", en: "estar = to be, for where something is and how someone feels right now.",
  rows: [["yo estoy", "nosotros estamos"], ["tú estás", "vosotros estáis"], ["él, ella, usted está", "ellos, ustedes están"]],
  ex: [["I am tired", "estoy cansado"], ["Where are you all?", "¿Dónde estáis?"], ["The bathroom is here", "El baño está aquí"]],
  drill: [
    { p: "I am fine", a: "estoy bien", alt: ["yo estoy bien"] }, { p: "we are tired", a: "estamos cansados", alt: ["nosotros estamos cansados", "estamos cansadas"] },
    { p: "Where are you all? (friends)", a: "¿dónde estáis?", vos: true }, { p: "The book is on the table", a: "el libro está en la mesa" },
    { p: "How are you? (friend)", a: "¿cómo estás?" }
  ]
},
{
  id: "ser", t: "Ser", en: "ser = to be, for what something is: description, job, origin, identity, ownership.",
  rows: [["yo soy", "nosotros somos"], ["tú eres", "vosotros sois"], ["él, ella, usted es", "ellos, ustedes son"]],
  ex: [["I am English", "soy inglés"], ["She is a doctor", "es médica"], ["You are all from Barcelona", "sois de Barcelona"]],
  drill: [
    { p: "I am a student", a: "soy estudiante", alt: ["yo soy estudiante"], tip: "No un / una before a plain job." },
    { p: "you are intelligent (friend)", a: "eres inteligente", alt: ["tú eres inteligente"] },
    { p: "you all are from Madrid (friends)", a: "sois de Madrid", alt: ["vosotros sois de madrid"], vos: true },
    { p: "the house is big", a: "la casa es grande" }, { p: "they are doctors", a: "son médicos", alt: ["ellos son médicos", "son doctores"] }
  ]
},
{
  id: "serestar", t: "Ser o estar", en: "ser for what it is. estar for where it is and how it is right now.",
  rows: [["es alto", "he is tall (description)"], ["está cansado", "he is tired (right now)"], ["es de Londres", "is from London (origin)"], ["está en Londres", "is in London (location)"]],
  ex: [["The soup is good (tastes good)", "La sopa está buena"], ["Madrid is in Spain", "Madrid está en España"], ["Ana is a teacher", "Ana es profesora"]],
  drill: [
    { p: "Barcelona is in Spain", a: "Barcelona está en España" }, { p: "I am happy today", a: "hoy estoy contento", alt: ["estoy contento hoy", "estoy contenta hoy", "hoy estoy contenta"] },
    { p: "the car is red", a: "el coche es rojo" }, { p: "we are from England", a: "somos de Inglaterra" },
    { p: "the coffee is cold", a: "el café está frío", tip: "Cold right now is a state: estar." }
  ]
},
{
  id: "hay", t: "Hay", en: "hay = there is / there are. One form for both. Use it with un, una, numbers or no article.",
  rows: [["hay un bar", "there is a bar"], ["hay dos hoteles", "there are two hotels"], ["no hay pan", "there is no bread"], ["¿hay...?", "is there...? are there...?"]],
  ex: [["Is there a bathroom?", "¿Hay un baño?"], ["There are many people", "Hay mucha gente"], ["There is no milk", "No hay leche"]],
  drill: [
    { p: "there is a bar", a: "hay un bar" }, { p: "there are three books", a: "hay tres libros" }, { p: "there is no bread", a: "no hay pan" },
    { p: "Is there a pharmacy?", a: "¿hay una farmacia?" }, { p: "there are two tables", a: "hay dos mesas" }
  ]
},
{
  id: "quest", t: "Preguntas", en: "Question words always carry an accent. Questions open with ¿ and close with ?.",
  rows: [["¿qué?", "what?"], ["¿quién?", "who?"], ["¿dónde?", "where?"], ["¿cuándo?", "when?"], ["¿cómo?", "how?"], ["¿cuánto?", "how much?"]],
  ex: [["Where are you from?", "¿De dónde eres?"], ["What is it?", "¿Qué es?"], ["How much is it?", "¿Cuánto es?"]],
  drill: [
    { p: "Where is the station?", a: "¿dónde está la estación?" }, { p: "Who is it?", a: "¿quién es?" }, { p: "How much is it?", a: "¿cuánto es?", alt: ["¿cuánto cuesta?"] },
    { p: "Where are you from? (friend)", a: "¿de dónde eres?", tip: "The preposition de goes first: from where are you?" }, { p: "What is it?", a: "¿qué es?" }
  ]
},
{
  id: "ar", t: "Verbos en -ar", en: "Present tense: drop -ar and add the ending. hablar → habl-.",
  rows: [["yo hablo", "nosotros hablamos"], ["tú hablas", "vosotros habláis"], ["él, ella, usted habla", "ellos, ustedes hablan"]],
  ex: [["I speak Spanish", "Hablo español"], ["You all work a lot", "Trabajáis mucho"], ["They buy bread", "Compran pan"]],
  drill: [
    { p: "I speak English", a: "hablo inglés", alt: ["yo hablo inglés"] }, { p: "we work in Barcelona", a: "trabajamos en Barcelona", alt: ["nosotros trabajamos en barcelona"] },
    { p: "you all study a lot (friends)", a: "estudiáis mucho", alt: ["vosotros estudiáis mucho"], vos: true },
    { p: "she buys bread", a: "compra pan", alt: ["ella compra pan"] }, { p: "do you speak Spanish? (friend)", a: "¿hablas español?" }
  ]
},
{
  id: "er", t: "Verbos en -er", en: "Drop -er and add: -o, -es, -e, -emos, -éis, -en. comer → com-.",
  rows: [["yo como", "nosotros comemos"], ["tú comes", "vosotros coméis"], ["él, ella, usted come", "ellos, ustedes comen"]],
  ex: [["I drink water", "Bebo agua"], ["We read the newspaper", "Leemos el periódico"], ["What do you all eat?", "¿Qué coméis?"]],
  drill: [
    { p: "I eat bread", a: "como pan", alt: ["yo como pan"] }, { p: "you drink coffee (friend)", a: "bebes café", alt: ["tú bebes café"] },
    { p: "we read a lot", a: "leemos mucho", alt: ["nosotros leemos mucho"] }, { p: "you all understand (friends)", a: "entendéis", alt: ["vosotros entendéis", "comprendéis"], vos: true },
    { p: "they sell fruit", a: "venden fruta", alt: ["ellos venden fruta"] }
  ]
},
{
  id: "ir_verbs", t: "Verbos en -ir", en: "Like -er verbs, except nosotros -imos and vosotros -ís. vivir → viv-.",
  rows: [["yo vivo", "nosotros vivimos"], ["tú vives", "vosotros vivís"], ["él, ella, usted vive", "ellos, ustedes viven"]],
  ex: [["I live in Barcelona", "Vivo en Barcelona"], ["We write emails", "Escribimos correos"], ["Where do you all live?", "¿Dónde vivís?"]],
  drill: [
    { p: "I live in Spain", a: "vivo en España", alt: ["yo vivo en españa"] }, { p: "we live here", a: "vivimos aquí", alt: ["nosotros vivimos aquí"] },
    { p: "Where do you all live? (friends)", a: "¿dónde vivís?", vos: true }, { p: "she writes a letter", a: "escribe una carta", alt: ["ella escribe una carta"] },
    { p: "they open the door", a: "abren la puerta", alt: ["ellos abren la puerta"] }
  ]
},
{
  id: "neg", t: "No", en: "To make a sentence negative, put no right before the verb.",
  rows: [["hablo", "no hablo"], ["es caro", "no es caro"], ["hay pan", "no hay pan"], ["¿vives aquí?", "no, no vivo aquí"]],
  ex: [["I don't understand", "No entiendo"], ["It isn't expensive", "No es caro"], ["We don't work today", "Hoy no trabajamos"]],
  drill: [
    { p: "I don't understand", a: "no entiendo", alt: ["yo no entiendo", "no comprendo"] }, { p: "it isn't expensive", a: "no es caro" },
    { p: "we don't live here", a: "no vivimos aquí" }, { p: "No, I don't speak German", a: "no, no hablo alemán" },
    { p: "you all don't eat meat (friends)", a: "no coméis carne", vos: true }
  ]
},
{
  id: "ir", t: "Ir y ir a", en: "ir = to go. ir a + infinitive = going to do something. It's the easy future.",
  rows: [["yo voy", "nosotros vamos"], ["tú vas", "vosotros vais"], ["él, ella, usted va", "ellos, ustedes van"], ["voy a comer", "I'm going to eat"]],
  ex: [["I'm going to the beach", "Voy a la playa"], ["We're going to eat", "Vamos a comer"], ["Are you all going?", "¿Vais?"]],
  drill: [
    { p: "I'm going to the market", a: "voy al mercado", tip: "a + el becomes al." }, { p: "we're going to eat", a: "vamos a comer" },
    { p: "Where are you going? (friend)", a: "¿adónde vas?", alt: ["¿dónde vas?"] }, { p: "you all are going to dance (friends)", a: "vais a bailar", vos: true },
    { p: "she is going to study", a: "va a estudiar", alt: ["ella va a estudiar"] }
  ]
},
{
  id: "tener", t: "Tener", en: "tener = to have. Spanish also uses it for hunger, thirst, age, heat and cold.",
  rows: [["yo tengo", "nosotros tenemos"], ["tú tienes", "vosotros tenéis"], ["él, ella, usted tiene", "ellos, ustedes tienen"], ["tengo hambre", "I'm hungry"], ["tengo 30 años", "I'm 30"]],
  ex: [["I'm thirsty", "Tengo sed"], ["How old are you?", "¿Cuántos años tienes?"], ["We're cold", "Tenemos frío"]],
  drill: [
    { p: "I'm hungry", a: "tengo hambre" }, { p: "we're hot", a: "tenemos calor" }, { p: "How old are you? (friend)", a: "¿cuántos años tienes?" },
    { p: "you all have a car (friends)", a: "tenéis un coche", alt: ["tenéis coche"], vos: true }, { p: "she is 20", a: "tiene veinte años", alt: ["ella tiene veinte años", "tiene 20 años"] }
  ]
},
{
  id: "poss", t: "Mi, tu, su", en: "Possessives go before the noun and add -s in the plural. nuestro and vuestro also change -o / -a.",
  rows: [["mi · tu · su", "my · your · his, her, their"], ["mis amigos", "my friends"], ["nuestra casa", "our house"], ["vuestro piso", "your flat (you all)"]],
  ex: [["my friends", "mis amigos"], ["our city", "nuestra ciudad"], ["your car (you all)", "vuestro coche"]],
  drill: [
    { p: "my house", a: "mi casa" }, { p: "your books (friend)", a: "tus libros" }, { p: "our flat", a: "nuestro piso" },
    { p: "your city (you all, friends)", a: "vuestra ciudad", vos: true }, { p: "her friends", a: "sus amigos", alt: ["sus amigas"] }
  ]
},
{
  id: "dem", t: "Este, ese", en: "este = this (near me). ese = that (near you). They match the noun.",
  rows: [["este libro", "this book"], ["esta casa", "this house"], ["estos coches", "these cars"], ["esa mesa", "that table"]],
  ex: [["this week", "esta semana"], ["these days", "estos días"], ["that bar", "ese bar"]],
  drill: [
    { p: "this book", a: "este libro" }, { p: "this week", a: "esta semana" }, { p: "these houses", a: "estas casas" },
    { p: "that car", a: "ese coche" }, { p: "those tables", a: "esas mesas" }
  ]
}
];

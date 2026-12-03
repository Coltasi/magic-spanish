/* Madrigal lessons 6-25 (book lessons 6-26, two short ones merged), in Spain Spanish (castellano). Latin American words from the book are swapped:
   zumo (not jugo), patatas (not papas), piso (not departamento), conducir (not manejar), billete (not boleto). */

LESSONS.push(
{
  n: 6, title: "Admiré el arte", sub: "I admired the art",
  idea: "Many English verbs become Spanish -ar verbs. Drop the -e or add -ar, and the past is -é (I) and -ó (he, she, usted).",
  rules: [
    { en: "to admire", es: "admirar", ex: [["I admired", "admiré"], ["she admired", "admiró"], ["you (tú) admired", "admiraste"]] },
    { en: "-ate", es: "-ar", ex: [["to celebrate", "celebrar"], ["to separate", "separar"], ["to dominate", "dominar"]] }
  ],
  words: [["admiré", "I admired"], ["acepté", "I accepted"], ["invité", "I invited"], ["el arte", "art"], ["el museo", "the museum"], ["ayer", "yesterday"], ["esta mañana", "this morning"], ["anoche", "last night"]],
  chat: [
    ["m", "¿Visitaste el museo ayer?", "Did you visit the museum yesterday?"],
    ["r", "Sí, visité el museo y admiré el arte moderno.", "Yes, I visited the museum and admired the modern art."],
    ["m", "¿Aceptaste la invitación de Carlos?", "Did you accept Carlos's invitation?"],
    ["r", "Sí, acepté la invitación con mucho gusto.", "Yes, I accepted the invitation gladly."]
  ],
  gap: { q: "¿Celebraste tu cumpleaños?", before: "Sí,", answer: "celebré", after: "mi cumpleaños anoche.", hint: "I celebrated = celebré." },
  verb: { stem: "admir", inf: "admirar" },
  practice: [
    { t: "cognate", p: "to celebrate", a: "celebrar" }, { t: "cognate", p: "to accept", a: "aceptar" },
    { t: "translate", p: "I admired the museum.", a: "Admiré el museo.", table: true },
    { t: "translate", p: "Did you accept the invitation? (tú)", a: "¿Aceptaste la invitación?" },
    { t: "answer", p: "¿Admiró usted el arte?", cue: "sí", a: "Sí, admiré el arte.", table: true },
    { t: "translate", p: "She celebrated last night.", a: "Celebró anoche.", alt: ["Ella celebró anoche."] },
    { t: "answer", p: "¿Admirasteis el museo?", cue: "sí, we did", a: "Sí, admiramos el museo.", table: true, vos: true, tip: "vosotros asks, nosotros answers." }
  ]
},
{
  n: 7, title: "Hablé con Marta", sub: "I talked with Marta",
  idea: "hablé = I talked. hablar con = talk with, hablar de = talk about. English -ce and -cy become -cia.",
  rules: [
    { en: "-ce", es: "-cia", ex: [["the importance", "la importancia"], ["the distance", "la distancia"], ["the science", "la ciencia"]] },
    { en: "-cy", es: "-cia", ex: [["democracy", "la democracia"], ["the agency", "la agencia"], ["the pharmacy", "la farmacia"]] }
  ],
  words: [["hablé", "I talked"], ["¿hablaste?", "did you talk? (tú)"], ["hablé con", "I talked with"], ["hablé de", "I talked about"], ["por teléfono", "on the phone"], ["la carne", "the meat"], ["con", "with"], ["durante", "during"]],
  chat: [
    ["m", "¿Hablaste con Roberto ayer?", "Did you talk with Roberto yesterday?"],
    ["r", "Sí, hablé con Roberto por teléfono.", "Yes, I talked with Roberto on the phone."],
    ["m", "¿De qué hablasteis?", "What did you talk about?"],
    ["r", "Hablamos de la importancia de la ciencia.", "We talked about the importance of science."]
  ],
  gap: { q: "¿Hablaste con tu mamá?", before: "Sí,", answer: "hablé", after: "con mi mamá por teléfono.", hint: "I talked = hablé." },
  verb: { stem: "habl", inf: "hablar" },
  practice: [
    { t: "cognate", p: "the importance", a: "la importancia" }, { t: "cognate", p: "the pharmacy", a: "la farmacia" }, { t: "cognate", p: "democracy", a: "la democracia" },
    { t: "translate", p: "I talked with Marta.", a: "Hablé con Marta.", table: true },
    { t: "translate", p: "I talked on the phone.", a: "Hablé por teléfono." },
    { t: "answer", p: "¿Habló usted del programa?", cue: "no", a: "No, no hablé del programa.", tip: "de + el = del.", table: true },
    { t: "translate", p: "Did you talk about the distance? (tú)", a: "¿Hablaste de la distancia?" }
  ]
},
{
  n: 8, title: "¿Estudió usted?", sub: "Did you study?",
  idea: "Nouns you know hide verbs: la conversación → conversar. Past questions just add question marks: ¿Estudió usted?",
  rules: [
    { en: "-ción", es: "-ar", ex: [["the preparation → to prepare", "preparar"], ["the conversation → to converse", "conversar"], ["the reservation → to reserve", "reservar"]] },
    { en: "question", es: "¿verb + usted?", ex: [["Did you study?", "¿Estudió usted?"], ["Did you reserve?", "¿Reservó usted?"], ["Did you (tú) study?", "¿Estudiaste?"]] }
  ],
  words: [["estudié", "I studied"], ["reservé", "I reserved, booked"], ["una mesa", "a table"], ["el vocabulario", "the vocabulary"], ["el dinero", "the money"], ["el banco", "the bank"], ["y", "and"], ["de", "of, from"]],
  chat: [
    ["r", "¿Estudiaste el vocabulario?", "Did you study the vocabulary?"],
    ["m", "Sí, estudié el vocabulario esta mañana.", "Yes, I studied the vocabulary this morning."],
    ["r", "¿Reservaste una mesa en el restaurante?", "Did you book a table at the restaurant?"],
    ["m", "No, no reservé una mesa. Conversé con el camarero.", "No, I didn't book a table. I chatted with the waiter."]
  ],
  gap: { q: "¿Depositaste el dinero en el banco?", before: "Sí,", answer: "deposité", after: "el dinero en el banco.", hint: "I deposited = deposité." },
  practice: [
    { t: "cognate", p: "the reservation → to reserve", a: "reservar" }, { t: "cognate", p: "the observation → to observe", a: "observar" },
    { t: "question", p: "Usted estudió la lección.", a: "¿Estudió usted la lección?" },
    { t: "translate", p: "Did you book a table? (tú)", a: "¿Reservaste una mesa?" },
    { t: "translate", p: "I studied the vocabulary.", a: "Estudié el vocabulario." },
    { t: "answer", p: "¿Depositó usted el dinero?", cue: "sí", a: "Sí, deposité el dinero." },
    { t: "translate", p: "Did you all study? (friends)", a: "¿Estudiasteis?", vos: true }
  ]
},
{
  n: 9, title: "¿Cómo está usted?", sub: "How are you?",
  idea: "Greetings use estar, because health and mood change: ¿Cómo estás? Estoy bien. Está enfermo.",
  rules: [
    { en: "how are you", es: "¿cómo está? · ¿cómo estás?", ex: [["How are you? (usted)", "¿Cómo está usted?"], ["How are you? (tú)", "¿Cómo estás?"], ["How are you all?", "¿Cómo estáis?"]] },
    { en: "answers", es: "estoy...", ex: [["I'm well, thanks", "Estoy bien, gracias"], ["He's sick", "Está enfermo"], ["I'm at home", "Estoy en casa"]] }
  ],
  words: [["bien", "well"], ["mal", "badly, unwell"], ["enfermo", "sick"], ["cansado", "tired"], ["en casa", "at home"], ["la oficina", "the office"], ["gracias", "thank you"], ["pero", "but"]],
  chat: [
    ["m", "¡Hola, Roberto! ¿Cómo estás?", "Hi, Roberto! How are you?"],
    ["r", "Bien, gracias. ¿Y tú?", "Well, thanks. And you?"],
    ["m", "Estoy cansada. ¿Dónde está Carlos?", "I'm tired. Where is Carlos?"],
    ["r", "Está en casa. Está enfermo.", "He's at home. He's sick."]
  ],
  gap: { q: "¿Cómo estás hoy?", before: "", answer: "Estoy", after: "muy bien, gracias.", hint: "I am (how I feel) = estoy." },
  practice: [
    { t: "translate", p: "How are you? (tú)", a: "¿Cómo estás?" }, { t: "translate", p: "How are you? (usted)", a: "¿Cómo está usted?", alt: ["¿Cómo está?"] },
    { t: "translate", p: "I'm very well, thanks.", a: "Estoy muy bien, gracias." }, { t: "translate", p: "Carlos is sick.", a: "Carlos está enfermo." },
    { t: "translate", p: "She's at the office.", a: "Está en la oficina.", alt: ["Ella está en la oficina."] },
    { t: "translate", p: "How are you all? (friends)", a: "¿Cómo estáis?", vos: true },
    { t: "answer", p: "¿Está usted en casa?", cue: "sí", a: "Sí, estoy en casa." }
  ]
},
{
  n: 10, title: "Compré una blusa", sub: "I bought a blouse",
  idea: "compré = I bought, compró = he, she, you bought. English -ine often becomes -ina.",
  rules: [
    { en: "-ine", es: "-ina", ex: [["the medicine", "la medicina"], ["the discipline", "la disciplina"], ["the gasoline", "la gasolina"]] },
    { en: "to buy", es: "comprar", ex: [["I bought", "compré"], ["you (tú) bought", "compraste"], ["she bought", "compró"]] }
  ],
  words: [["compré", "I bought"], ["una tienda", "a shop"], ["una blusa", "a blouse"], ["un jersey", "a jumper, sweater"], ["el pan", "the bread"], ["la semana pasada", "last week"], ["bonito", "pretty"], ["cuándo", "when"]],
  chat: [
    ["r", "¿Qué compraste en la tienda?", "What did you buy at the shop?"],
    ["m", "Compré una blusa y un jersey.", "I bought a blouse and a jumper."],
    ["r", "¿Cuándo compraste la blusa?", "When did you buy the blouse?"],
    ["m", "La semana pasada. Es muy bonita.", "Last week. It's very pretty."]
  ],
  gap: { q: "¿Compraste pan esta mañana?", before: "Sí,", answer: "compré", after: "pan esta mañana.", hint: "I bought = compré." },
  verb: { stem: "compr", inf: "comprar" },
  practice: [
    { t: "cognate", p: "the medicine", a: "la medicina" }, { t: "cognate", p: "the gasoline", a: "la gasolina" },
    { t: "translate", p: "I bought a jumper.", a: "Compré un jersey.", table: true },
    { t: "translate", p: "When did you buy the bread? (tú)", a: "¿Cuándo compraste el pan?" },
    { t: "answer", p: "¿Compró usted la medicina?", cue: "sí", a: "Sí, compré la medicina.", table: true },
    { t: "translate", p: "Marta bought a blouse last week.", a: "Marta compró una blusa la semana pasada." },
    { t: "answer", p: "¿Comprasteis pan?", cue: "no, we didn't", a: "No, no compramos pan.", vos: true, table: true }
  ]
},
{
  n: 11, title: "Voy a viajar", sub: "I'm going to travel",
  idea: "The easy future: voy a + infinitive. Voy a viajar = I'm going to travel. English -ive becomes -ivo.",
  rules: [
    { en: "going to", es: "ir a + verb", ex: [["I'm going to travel", "voy a viajar"], ["are you (tú) going to buy?", "¿vas a comprar?"], ["she's going to study", "va a estudiar"]] },
    { en: "-ive", es: "-ivo", ex: [["active", "activo"], ["creative", "creativo"], ["the motive", "el motivo"]] }
  ],
  words: [["voy a", "I'm going to"], ["vas a", "you're going to (tú)"], ["va a", "he, she is going to"], ["mañana", "tomorrow"], ["en tren", "by train"], ["en avión", "by plane"], ["un billete", "a ticket"], ["probablemente", "probably"]],
  chat: [
    ["m", "¿Vas a viajar mañana?", "Are you going to travel tomorrow?"],
    ["r", "Sí, voy a viajar a Madrid en tren.", "Yes, I'm going to travel to Madrid by train."],
    ["m", "¿Vas a comprar el billete hoy?", "Are you going to buy the ticket today?"],
    ["r", "Probablemente. Voy a comprar el billete esta tarde.", "Probably. I'm going to buy the ticket this afternoon."]
  ],
  gap: { q: "¿Qué vas a estudiar mañana?", before: "", answer: "Voy a", after: "estudiar la lección.", hint: "I'm going to = voy a." },
  practice: [
    { t: "cognate", p: "active", a: "activo" }, { t: "cognate", p: "creative", a: "creativo" },
    { t: "translate", p: "I'm going to travel by train.", a: "Voy a viajar en tren." },
    { t: "translate", p: "Are you going to buy the ticket? (tú)", a: "¿Vas a comprar el billete?" },
    { t: "answer", p: "¿Va usted a viajar en avión?", cue: "no", a: "No, no voy a viajar en avión." },
    { t: "translate", p: "Marta is going to study tomorrow.", a: "Marta va a estudiar mañana." },
    { t: "translate", p: "Are you all going to travel? (friends)", a: "¿Vais a viajar?", vos: true }
  ]
},
{
  n: 12, title: "Voy a trabajar el lunes", sub: "I'm going to work on Monday",
  idea: "Days of the week take el: el lunes = on Monday, los lunes = on Mondays. No capital letters.",
  rules: [
    { en: "on Monday", es: "el lunes", ex: [["on Tuesday", "el martes"], ["on Wednesday", "el miércoles"], ["on Thursday", "el jueves"]] },
    { en: "on Fridays", es: "los viernes", ex: [["on Saturday", "el sábado"], ["on Sunday", "el domingo"], ["at the weekend", "el fin de semana"]] }
  ],
  words: [["trabajar", "to work"], ["trabajé", "I worked"], ["la fábrica", "the factory"], ["la universidad", "the university"], ["el lunes", "on Monday"], ["el fin de semana", "the weekend"], ["hoy", "today"], ["que", "that, what"]],
  chat: [
    ["r", "¿Trabajaste el sábado?", "Did you work on Saturday?"],
    ["m", "No, no trabajé el fin de semana.", "No, I didn't work at the weekend."],
    ["r", "¿Vas a trabajar el lunes?", "Are you going to work on Monday?"],
    ["m", "Sí, voy a trabajar el lunes y el martes.", "Yes, I'm going to work on Monday and Tuesday."]
  ],
  gap: { q: "¿Cuándo vas a trabajar?", before: "Voy a trabajar el", answer: "lunes", after: ".", hint: "Monday = lunes." },
  verb: { stem: "trabaj", inf: "trabajar" },
  practice: [
    { t: "translate", p: "on Wednesday", a: "el miércoles" }, { t: "translate", p: "on Sundays", a: "los domingos" },
    { t: "translate", p: "I worked on Saturday.", a: "Trabajé el sábado.", table: true },
    { t: "translate", p: "Are you going to work on Friday? (tú)", a: "¿Vas a trabajar el viernes?" },
    { t: "answer", p: "¿Trabajó usted el domingo?", cue: "no", a: "No, no trabajé el domingo.", table: true },
    { t: "translate", p: "I'm going to work at the weekend.", a: "Voy a trabajar el fin de semana." },
    { t: "answer", p: "¿Trabajasteis el lunes?", cue: "sí, we did", a: "Sí, trabajamos el lunes.", table: true, vos: true }
  ]
},
{
  n: 13, title: "Voy a comer", sub: "I'm going to eat",
  idea: "Verbs also end in -er and -ir: comer, vivir. Add -mente to an adjective for an adverb: rápida → rápidamente.",
  rules: [
    { en: "-er / -ir", es: "comer · escribir", ex: [["I'm going to eat", "voy a comer"], ["I'm going to write", "voy a escribir"], ["are you going to read?", "¿vas a leer?"]] },
    { en: "-ly", es: "-mente", ex: [["rapidly", "rápidamente"], ["naturally", "naturalmente"], ["frankly", "francamente"]] }
  ],
  words: [["comer", "to eat"], ["beber", "to drink"], ["escribir", "to write"], ["leer", "to read"], ["vender", "to sell"], ["una carta", "a letter"], ["el periódico", "the newspaper"], ["después", "afterwards"]],
  chat: [
    ["m", "¿Vas a comer en casa hoy?", "Are you going to eat at home today?"],
    ["r", "No, voy a comer en un restaurante.", "No, I'm going to eat at a restaurant."],
    ["m", "¿Y después?", "And afterwards?"],
    ["r", "Después voy a escribir una carta, naturalmente.", "Afterwards I'm going to write a letter, naturally."]
  ],
  gap: { q: "¿Vas a leer el periódico?", before: "Sí, voy a", answer: "leer", after: "el periódico.", hint: "to read = leer." },
  practice: [
    { t: "cognate", p: "naturally", a: "naturalmente" }, { t: "cognate", p: "probably", a: "probablemente" },
    { t: "translate", p: "I'm going to eat at home.", a: "Voy a comer en casa." },
    { t: "translate", p: "Are you going to write a letter? (tú)", a: "¿Vas a escribir una carta?" },
    { t: "translate", p: "She is going to sell the car.", a: "Va a vender el coche.", alt: ["Ella va a vender el coche."] },
    { t: "answer", p: "¿Va usted a beber vino?", cue: "no", a: "No, no voy a beber vino." },
    { t: "translate", p: "We're going to read rapidly.", a: "Vamos a leer rápidamente." }
  ]
},
{
  n: 14, title: "Comí paella", sub: "I ate paella",
  idea: "Past of -er and -ir verbs: -í (I), -iste (tú), -ió (he, she, usted). Plurals: add -s or -es.",
  rules: [
    { en: "comer", es: "comí · comiste · comió", ex: [["I ate", "comí"], ["you (tú) ate", "comiste"], ["he ate", "comió"]] },
    { en: "escribir", es: "escribí · escribiste · escribió", ex: [["I wrote", "escribí"], ["did you write?", "¿escribiste?"], ["she wrote", "escribió"]] }
  ],
  words: [["comí", "I ate"], ["bebí", "I drank"], ["escribí", "I wrote"], ["recibí", "I received"], ["vendí", "I sold"], ["la paella", "paella"], ["los amigos", "the friends"], ["las cartas", "the letters"]],
  chat: [
    ["r", "¿Dónde comiste ayer?", "Where did you eat yesterday?"],
    ["m", "Comí paella con unos amigos en la playa.", "I ate paella with some friends on the beach."],
    ["r", "¿Recibiste mis cartas?", "Did you get my letters?"],
    ["m", "Sí, recibí las cartas y escribí a mi mamá.", "Yes, I got the letters and wrote to my mum."]
  ],
  gap: { q: "¿Bebiste vino en la cena?", before: "No,", answer: "bebí", after: "agua.", hint: "I drank = bebí." },
  practice: [
    { t: "translate", p: "I ate in a restaurant.", a: "Comí en un restaurante." }, { t: "translate", p: "Did you write the letter? (tú)", a: "¿Escribiste la carta?" },
    { t: "translate", p: "She sold the house.", a: "Vendió la casa.", alt: ["Ella vendió la casa."] },
    { t: "answer", p: "¿Recibió usted las cartas?", cue: "sí", a: "Sí, recibí las cartas." },
    { t: "translate", p: "the restaurants", a: "los restaurantes" }, { t: "translate", p: "the cities", a: "las ciudades" },
    { t: "translate", p: "I drank water.", a: "Bebí agua." }
  ]
},
{
  n: 15, title: "Leí el periódico", sub: "I read the newspaper",
  idea: "leer and oír put a y in the he/she form: leyó, oyó. English -cle becomes -culo and -y often becomes -ía.",
  rules: [
    { en: "leer · oír", es: "leí, leyó · oí, oyó", ex: [["I read (past)", "leí"], ["did you hear? (usted)", "¿oyó usted?"], ["she read", "leyó"]] },
    { en: "-cle / -y", es: "-culo / -ía", ex: [["the vehicle", "el vehículo"], ["the article", "el artículo"], ["geography", "la geografía"]] }
  ],
  words: [["leí", "I read (past)"], ["oí", "I heard"], ["vi", "I saw"], ["la noticia", "the news item"], ["las noticias", "the news"], ["la revista", "the magazine"], ["la novela", "the novel"], ["varios", "several"]],
  chat: [
    ["m", "¿Leíste el artículo en el periódico?", "Did you read the article in the newspaper?"],
    ["r", "Sí, leí el artículo esta mañana.", "Yes, I read the article this morning."],
    ["m", "¿Oíste las noticias en la radio?", "Did you hear the news on the radio?"],
    ["r", "No, no oí las noticias. Vi la televisión.", "No, I didn't hear the news. I watched TV."]
  ],
  gap: { q: "¿Leyó Roberto la novela?", before: "Sí, Roberto", answer: "leyó", after: "la novela.", hint: "he read = leyó." },
  practice: [
    { t: "cognate", p: "the article", a: "el artículo" }, { t: "cognate", p: "the vehicle", a: "el vehículo" }, { t: "cognate", p: "biology", a: "la biología" },
    { t: "translate", p: "I read the magazine.", a: "Leí la revista." }, { t: "translate", p: "Did you hear the news? (tú)", a: "¿Oíste las noticias?" },
    { t: "translate", p: "Marta read the novel.", a: "Marta leyó la novela." }, { t: "answer", p: "¿Oyó usted la radio?", cue: "no", a: "No, no oí la radio." }
  ]
},
{
  n: 16, title: "Pasamos el verano en Mallorca", sub: "We spent the summer in Mallorca",
  idea: "Past of -ar verbs, plural: -amos (we), -asteis (vosotros), -aron (they, ustedes).",
  rules: [
    { en: "pasar", es: "pasamos · pasasteis · pasaron", ex: [["we spent", "pasamos"], ["you all spent", "pasasteis"], ["they spent", "pasaron"]] },
    { en: "pasar", es: "spend time · pass", ex: [["We spent the day at the beach", "Pasamos el día en la playa"], ["What happened?", "¿Qué pasó?"], ["They passed the exam", "Aprobaron el examen"]] }
  ],
  words: [["pasamos", "we spent"], ["el verano", "summer"], ["la playa", "the beach"], ["el mes", "the month"], ["nadamos", "we swam"], ["tomaron", "they took, had"], ["Roberto y yo", "Roberto and I"], ["las vacaciones", "the holidays"]],
  chat: [
    ["r", "¿Dónde pasasteis las vacaciones?", "Where did you all spend the holidays?"],
    ["m", "Pasamos el verano en Mallorca.", "We spent the summer in Mallorca."],
    ["r", "¿Nadasteis mucho?", "Did you swim a lot?"],
    ["m", "Sí, nadamos todos los días en la playa.", "Yes, we swam every day at the beach."]
  ],
  gap: { q: "¿Qué hicieron tus amigos?", before: "Mis amigos", answer: "pasaron", after: "el día en la playa.", hint: "they spent = pasaron." },
  verb: { stem: "pas", inf: "pasar" },
  practice: [
    { t: "translate", p: "We spent the summer at the beach.", a: "Pasamos el verano en la playa.", table: true },
    { t: "translate", p: "Where did you all spend the holidays? (friends)", a: "¿Dónde pasasteis las vacaciones?", vos: true, table: true },
    { t: "translate", p: "They worked a lot.", a: "Trabajaron mucho.", alt: ["Ellos trabajaron mucho."] },
    { t: "answer", p: "¿Nadaron ustedes en la playa?", cue: "sí", a: "Sí, nadamos en la playa.", table: true },
    { t: "translate", p: "What happened?", a: "¿Qué pasó?" },
    { t: "translate", p: "Roberto and I bought a car.", a: "Roberto y yo compramos un coche." }
  ]
},
{
  n: 17, title: "Comimos en julio", sub: "We ate in July",
  idea: "Past of -er and -ir verbs, plural: -imos (we), -isteis (vosotros), -ieron (they). Months take no capitals.",
  rules: [
    { en: "comer", es: "comimos · comisteis · comieron", ex: [["we ate", "comimos"], ["you all ate", "comisteis"], ["they ate", "comieron"]] },
    { en: "months", es: "enero... diciembre", ex: [["in January", "en enero"], ["in July", "en julio"], ["in December", "en diciembre"]] }
  ],
  words: [["enero", "January"], ["marzo", "March"], ["mayo", "May"], ["julio", "July"], ["septiembre", "September"], ["diciembre", "December"], ["salimos", "we went out"], ["vivieron", "they lived"]],
  chat: [
    ["m", "¿Cuándo vivisteis en Valencia?", "When did you all live in Valencia?"],
    ["r", "Vivimos en Valencia en 2020, de marzo a julio.", "We lived in Valencia in 2020, from March to July."],
    ["m", "¿Comisteis paella?", "Did you all eat paella?"],
    ["r", "¡Claro! Comimos paella todos los domingos.", "Of course! We ate paella every Sunday."]
  ],
  gap: { q: "¿Cuándo salieron tus padres?", before: "Mis padres", answer: "salieron", after: "en enero.", hint: "they went out = salieron." },
  practice: [
    { t: "translate", p: "in September", a: "en septiembre" }, { t: "translate", p: "We ate at home.", a: "Comimos en casa." },
    { t: "translate", p: "Did you all write the letters? (friends)", a: "¿Escribisteis las cartas?", vos: true },
    { t: "translate", p: "They lived in Barcelona.", a: "Vivieron en Barcelona.", alt: ["Ellos vivieron en Barcelona."] },
    { t: "answer", p: "¿Salieron ustedes anoche?", cue: "sí", a: "Sí, salimos anoche." },
    { t: "translate", p: "We received the news in May.", a: "Recibimos las noticias en mayo.", alt: ["Recibimos la noticia en mayo."] }
  ]
},
{
  n: 18, title: "Canté una canción", sub: "I sang a song",
  idea: "English -ct becomes -cto: perfect → perfecto. cantar is regular; oír goes oí, oíste, oyó.",
  rules: [
    { en: "-ct", es: "-cto", ex: [["perfect", "perfecto"], ["the contact", "el contacto"], ["the product", "el producto"]] },
    { en: "oír", es: "oí · oíste · oyó", ex: [["I heard the song", "oí la canción"], ["did you hear? (tú)", "¿oíste?"], ["they heard", "oyeron"]] }
  ],
  words: [["canté", "I sang"], ["la canción", "the song"], ["el concierto", "the concert"], ["la música", "the music"], ["la luna", "the moon"], ["¡Qué romántico!", "How romantic!"], ["por qué", "why"], ["porque", "because"]],
  chat: [
    ["r", "¿Fuiste al concierto anoche?", "Did you go to the concert last night?"],
    ["m", "Sí, y canté una canción con la orquesta.", "Yes, and I sang a song with the orchestra."],
    ["r", "¿Por qué cantaste?", "Why did you sing?"],
    ["m", "Porque la música fue perfecta. ¡Qué romántico!", "Because the music was perfect. How romantic!"]
  ],
  gap: { q: "¿Oíste la canción?", before: "Sí,", answer: "oí", after: "la canción en la radio.", hint: "I heard = oí." },
  practice: [
    { t: "cognate", p: "perfect", a: "perfecto" }, { t: "cognate", p: "the product", a: "el producto" }, { t: "cognate", p: "correct", a: "correcto" },
    { t: "translate", p: "I sang a song.", a: "Canté una canción." }, { t: "translate", p: "Did you hear the music? (tú)", a: "¿Oíste la música?" },
    { t: "translate", p: "Why? Because it's perfect.", a: "¿Por qué? Porque es perfecto.", alt: ["¿Por qué? Porque es perfecta."] },
    { t: "translate", p: "They heard the concert.", a: "Oyeron el concierto." }
  ]
},
{
  n: 19, title: "Estuve en la cultura", sub: "Culture and estar",
  idea: "English -ure becomes -ura and -ute becomes -uto. Use estar for where things are and how they are now.",
  rules: [
    { en: "-ure", es: "-ura", ex: [["the culture", "la cultura"], ["the temperature", "la temperatura"], ["the literature", "la literatura"]] },
    { en: "-ute", es: "-uto", ex: [["the minute", "el minuto"], ["absolute", "absoluto"], ["the institute", "el instituto"]] }
  ],
  words: [["la temperatura", "the temperature"], ["el minuto", "the minute"], ["la cultura", "culture"], ["está cerrado", "it's closed"], ["está abierto", "it's open"], ["en cinco minutos", "in five minutes"], ["pronto", "soon"], ["también", "also"]],
  chat: [
    ["m", "¿Está abierto el museo?", "Is the museum open?"],
    ["r", "No, está cerrado. Abre en cinco minutos.", "No, it's closed. It opens in five minutes."],
    ["m", "¿Y cómo está la temperatura hoy?", "And how's the temperature today?"],
    ["r", "Perfecta. Estamos en primavera.", "Perfect. It's spring."]
  ],
  gap: { q: "¿Está abierta la farmacia?", before: "No, la farmacia", answer: "está", after: "cerrada.", hint: "is (state) = está." },
  practice: [
    { t: "cognate", p: "the temperature", a: "la temperatura" }, { t: "cognate", p: "the minute", a: "el minuto" }, { t: "cognate", p: "the future", a: "el futuro" },
    { t: "translate", p: "The museum is closed.", a: "El museo está cerrado." }, { t: "translate", p: "Is the shop open?", a: "¿Está abierta la tienda?" },
    { t: "translate", p: "in five minutes", a: "en cinco minutos" }, { t: "translate", p: "We are in Barcelona.", a: "Estamos en Barcelona." }
  ]
},
{
  n: 20, title: "Estoy estudiando", sub: "I am studying",
  idea: "The -ing form: -ar → -ando, -er/-ir → -iendo. With estar it means right now: estoy estudiando.",
  rules: [
    { en: "-ing", es: "-ando · -iendo", ex: [["studying", "estudiando"], ["eating", "comiendo"], ["writing", "escribiendo"]] },
    { en: "be + -ing", es: "estar + -ando", ex: [["I'm studying", "estoy estudiando"], ["are you (tú) working?", "¿estás trabajando?"], ["they're eating", "están comiendo"]] }
  ],
  words: [["estudiando", "studying"], ["trabajando", "working"], ["comiendo", "eating"], ["escribiendo", "writing"], ["leyendo", "reading"], ["ahora", "now"], ["perezoso", "lazy"], ["mi abuela", "my grandmother"]],
  chat: [
    ["r", "¿Qué estás haciendo?", "What are you doing?"],
    ["m", "Estoy estudiando la lección de español.", "I'm studying the Spanish lesson."],
    ["r", "¿Y tu abuela?", "And your grandmother?"],
    ["m", "Está leyendo una novela en el sofá.", "She's reading a novel on the sofa."]
  ],
  gap: { q: "¿Estás trabajando ahora?", before: "No, estoy", answer: "comiendo", after: ".", hint: "eating = comiendo." },
  practice: [
    { t: "translate", p: "I'm studying.", a: "Estoy estudiando." }, { t: "translate", p: "Are you working now? (tú)", a: "¿Estás trabajando ahora?" },
    { t: "translate", p: "She's writing a letter.", a: "Está escribiendo una carta.", alt: ["Ella está escribiendo una carta."] },
    { t: "translate", p: "We're eating.", a: "Estamos comiendo." }, { t: "translate", p: "They are reading.", a: "Están leyendo.", tip: "leer → leyendo, with a y." },
    { t: "translate", p: "What are you all doing? (friends)", a: "¿Qué estáis haciendo?", vos: true }
  ]
},
{
  n: 21, title: "Hablo español", sub: "I speak Spanish",
  idea: "Present tense of -ar verbs, singular: -o (I), -as (tú), -a (he, she, usted).",
  rules: [
    { en: "hablar", es: "hablo · hablas · habla", ex: [["I speak", "hablo"], ["you (tú) speak", "hablas"], ["she speaks", "habla"]] },
    { en: "never", es: "nunca + verb", ex: [["I never dance", "nunca bailo"], ["sometimes", "a veces"], ["always", "siempre"]] }
  ],
  words: [["hablo", "I speak"], ["tomo", "I have (food, drink)"], ["el desayuno", "breakfast"], ["la comida", "lunch"], ["la cena", "dinner"], ["el zumo de naranja", "orange juice"], ["la leche", "milk"], ["un huevo", "an egg"]],
  chat: [
    ["m", "¿Qué tomas para el desayuno?", "What do you have for breakfast?"],
    ["r", "Tomo café con leche y pan tostado.", "I have white coffee and toast."],
    ["m", "¿Nunca tomas zumo de naranja?", "You never have orange juice?"],
    ["r", "A veces. Pero siempre tomo café.", "Sometimes. But I always have coffee."]
  ],
  gap: { q: "¿Hablas inglés?", before: "Sí,", answer: "hablo", after: "inglés y un poco de español.", hint: "I speak = hablo." },
  practice: [
    { t: "translate", p: "I speak Spanish.", a: "Hablo español." }, { t: "translate", p: "Do you speak English? (tú)", a: "¿Hablas inglés?" },
    { t: "translate", p: "I always have coffee for breakfast.", a: "Siempre tomo café para el desayuno." },
    { t: "translate", p: "I never dance.", a: "Nunca bailo." }, { t: "answer", p: "¿Habla usted alemán?", cue: "no", a: "No, no hablo alemán." },
    { t: "translate", p: "She works in an office.", a: "Trabaja en una oficina.", alt: ["Ella trabaja en una oficina."] }
  ]
},
{
  n: 22, title: "Vivo en Barcelona", sub: "I live in Barcelona",
  idea: "Present of -er and -ir verbs, singular: -o, -es, -e. como, comes, come · vivo, vives, vive.",
  rules: [
    { en: "comer", es: "como · comes · come", ex: [["I eat", "como"], ["you (tú) eat", "comes"], ["he eats", "come"]] },
    { en: "vivir", es: "vivo · vives · vive", ex: [["I live", "vivo"], ["where do you live?", "¿dónde vives?"], ["she lives", "vive"]] }
  ],
  words: [["vivo", "I live"], ["el piso", "the flat"], ["la ciudad", "the city"], ["la familia", "the family"], ["solo", "alone"], ["nuevo", "new"], ["todo el día", "all day"], ["todos los días", "every day"]],
  chat: [
    ["r", "¿Dónde vives ahora?", "Where do you live now?"],
    ["m", "Vivo en un piso nuevo en Barcelona.", "I live in a new flat in Barcelona."],
    ["r", "¿Vives sola?", "Do you live alone?"],
    ["m", "No, vivo con mi familia. Comemos juntos todos los días.", "No, I live with my family. We eat together every day."]
  ],
  gap: { q: "¿Qué lees por la mañana?", before: "", answer: "Leo", after: "el periódico.", hint: "I read (present) = leo." },
  practice: [
    { t: "translate", p: "I live in Barcelona.", a: "Vivo en Barcelona." }, { t: "translate", p: "Where do you live? (tú)", a: "¿Dónde vives?" },
    { t: "translate", p: "She eats at home every day.", a: "Come en casa todos los días.", alt: ["Ella come en casa todos los días."] },
    { t: "translate", p: "I write a letter.", a: "Escribo una carta." }, { t: "answer", p: "¿Vive usted solo?", cue: "no", a: "No, no vivo solo." },
    { t: "translate", p: "Do you understand? (tú)", a: "¿Entiendes?", alt: ["¿Comprendes?"] }
  ]
},
{
  n: 23, title: "Hablamos mucho", sub: "We talk a lot",
  idea: "Present plural. -ar: -amos, -áis, -an. -er: -emos, -éis, -en. -ir: -imos, -ís, -en.",
  rules: [
    { en: "-ar", es: "hablamos · habláis · hablan", ex: [["we speak", "hablamos"], ["you all speak", "habláis"], ["they speak", "hablan"]] },
    { en: "-er / -ir", es: "comemos · vivís · viven", ex: [["we eat", "comemos"], ["you all live", "vivís"], ["they live", "viven"]] }
  ],
  words: [["hablamos", "we speak"], ["comemos", "we eat"], ["vivimos", "we live"], ["juntos", "together"], ["mis padres", "my parents"], ["los vecinos", "the neighbours"], ["mucho", "a lot"], ["poco", "a little"]],
  chat: [
    ["m", "¿Habláis español en casa?", "Do you all speak Spanish at home?"],
    ["r", "Sí, hablamos español y un poco de catalán.", "Yes, we speak Spanish and a bit of Catalan."],
    ["m", "¿Y tus padres?", "And your parents?"],
    ["r", "Viven en Sevilla. Hablan andaluz, ¡muy rápido!", "They live in Seville. They speak Andalusian, very fast!"]
  ],
  gap: { q: "¿Dónde coméis los domingos?", before: "", answer: "Comemos", after: "en casa de mis padres.", hint: "we eat = comemos." },
  practice: [
    { t: "translate", p: "We speak Spanish.", a: "Hablamos español." },
    { t: "translate", p: "Do you all live here? (friends)", a: "¿Vivís aquí?", vos: true },
    { t: "translate", p: "They eat a lot.", a: "Comen mucho.", alt: ["Ellos comen mucho."] },
    { t: "translate", p: "My parents live in Seville.", a: "Mis padres viven en Sevilla." },
    { t: "translate", p: "What do you all drink? (friends)", a: "¿Qué bebéis?", vos: true },
    { t: "answer", p: "¿Trabajan ustedes juntos?", cue: "sí", a: "Sí, trabajamos juntos." }
  ]
},
{
  n: 24, title: "Tuve que trabajar", sub: "I had to work",
  idea: "Two irregular pasts: tuve (I had) and estuve (I was). tener que + verb = have to.",
  rules: [
    { en: "tener (past)", es: "tuve · tuviste · tuvo", ex: [["I had a cold", "tuve un resfriado"], ["I had to study", "tuve que estudiar"], ["did you have to work? (tú)", "¿tuviste que trabajar?"]] },
    { en: "estar (past)", es: "estuve · estuviste · estuvo", ex: [["I was ill", "estuve enfermo"], ["where were you? (tú)", "¿dónde estuviste?"], ["she was in class", "estuvo en clase"]] }
  ],
  words: [["tuve", "I had"], ["estuve", "I was"], ["tuve que", "I had to"], ["un resfriado", "a cold"], ["una cita", "an appointment"], ["la entrevista", "the interview"], ["la primavera", "spring"], ["el verano", "summer"]],
  chat: [
    ["r", "¿Dónde estuviste ayer?", "Where were you yesterday?"],
    ["m", "Estuve en casa. Tuve un resfriado.", "I was at home. I had a cold."],
    ["r", "¿No tuviste que trabajar?", "Didn't you have to work?"],
    ["m", "Sí, tuve una entrevista, pero estuve muy mal.", "Yes, I had an interview, but I felt very ill."]
  ],
  gap: { q: "¿Por qué no viniste a la fiesta?", before: "Porque", answer: "tuve", after: "que trabajar.", hint: "I had (to) = tuve (que)." },
  practice: [
    { t: "translate", p: "I had to work.", a: "Tuve que trabajar." }, { t: "translate", p: "Where were you? (tú)", a: "¿Dónde estuviste?" },
    { t: "translate", p: "I was ill last week.", a: "Estuve enfermo la semana pasada.", alt: ["Estuve enferma la semana pasada."] },
    { t: "translate", p: "She had a cold.", a: "Tuvo un resfriado.", alt: ["Ella tuvo un resfriado."] },
    { t: "answer", p: "¿Estuvo usted en la clase?", cue: "no", a: "No, no estuve en la clase." },
    { t: "translate", p: "Did you all have to study? (friends)", a: "¿Tuvisteis que estudiar?", vos: true }
  ]
},
{
  n: 25, title: "Fui y lo hice", sub: "I went and did it",
  idea: "ir: voy (I go), fui (I went). hacer: hice (I did, made). venir: vine (I came). ser shares fui with ir.",
  rules: [
    { en: "ir", es: "voy · fui", ex: [["I go to the market", "voy al mercado"], ["I went to Madrid", "fui a Madrid"], ["did you go? (tú)", "¿fuiste?"]] },
    { en: "hacer · venir", es: "hice · vine", ex: [["I did the homework", "hice los deberes"], ["what did you do? (tú)", "¿qué hiciste?"], ["I came by train", "vine en tren"]] }
  ],
  words: [["fui", "I went"], ["hice", "I did, made"], ["vine", "I came"], ["los deberes", "homework"], ["el mercado", "the market"], ["la cena", "dinner"], ["anoche", "last night"], ["el sábado pasado", "last Saturday"]],
  chat: [
    ["m", "¿Qué hiciste el sábado pasado?", "What did you do last Saturday?"],
    ["r", "Fui al mercado y hice la cena.", "I went to the market and made dinner."],
    ["m", "¿Viniste en coche?", "Did you come by car?"],
    ["r", "No, vine en metro. Es más rápido.", "No, I came by metro. It's faster."]
  ],
  gap: { q: "¿Adónde fuiste anoche?", before: "", answer: "Fui", after: "al cine con Marta.", hint: "I went = fui." },
  practice: [
    { t: "translate", p: "I went to the market.", a: "Fui al mercado." }, { t: "translate", p: "What did you do? (tú)", a: "¿Qué hiciste?" },
    { t: "translate", p: "I made dinner.", a: "Hice la cena." }, { t: "translate", p: "I came by train.", a: "Vine en tren." },
    { t: "translate", p: "Where did you all go? (friends)", a: "¿Adónde fuisteis?", alt: ["¿Dónde fuisteis?"], vos: true },
    { t: "translate", p: "She went to Madrid.", a: "Fue a Madrid.", alt: ["Ella fue a Madrid."] }
  ]
}
);

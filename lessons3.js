/* Madrigal lessons 26-40 (book lessons 27-45), Spain Spanish with tú and vosotros. */

LESSONS.push(
{
  n: 26, title: "He terminado", sub: "I have finished",
  idea: "Present perfect: haber + -ado / -ido. He hablado = I have spoken. Spain uses it for anything earlier today.",
  rules: [
    { en: "haber", es: "he · has · ha · hemos · habéis · han", ex: [["I have finished", "he terminado"], ["have you (tú) eaten?", "¿has comido?"], ["we have lived", "hemos vivido"]] },
    { en: "irregular", es: "visto · escrito · hecho", ex: [["I have seen", "he visto"], ["I have written", "he escrito"], ["what have you done? (tú)", "¿qué has hecho?"]] }
  ],
  words: [["he terminado", "I have finished"], ["he visto", "I have seen"], ["he escrito", "I have written"], ["he leído", "I have read"], ["este año", "this year"], ["hoy", "today"], ["últimamente", "lately"], ["varias veces", "several times"]],
  chat: [
    ["r", "¿Qué has hecho hoy?", "What have you done today?"],
    ["m", "He trabajado todo el día y he escrito varias cartas.", "I've worked all day and written several letters."],
    ["r", "¿Has visto la nueva película?", "Have you seen the new film?"],
    ["m", "Sí, la he visto dos veces este año.", "Yes, I've seen it twice this year."]
  ],
  gap: { q: "¿Has comido ya?", before: "Sí, ya", answer: "he", after: "comido.", hint: "I have = he." },
  practice: [
    { t: "translate", p: "I have finished.", a: "He terminado." }, { t: "translate", p: "Have you eaten? (tú)", a: "¿Has comido?" },
    { t: "translate", p: "We have lived here for two years.", a: "Hemos vivido aquí dos años.", alt: ["Hemos vivido aquí durante dos años."] },
    { t: "translate", p: "I have seen the film.", a: "He visto la película." },
    { t: "translate", p: "What have you all done? (friends)", a: "¿Qué habéis hecho?", vos: true },
    { t: "answer", p: "¿Ha leído usted la novela?", cue: "sí", a: "Sí, he leído la novela." }
  ]
},
{
  n: 27, title: "Llegué tarde", sub: "I arrived late",
  idea: "Spelling changes keep the sound in the yo past: -car → -qué, -gar → -gué, -zar → -cé.",
  rules: [
    { en: "-car / -gar", es: "-qué / -gué", ex: [["I looked for", "busqué"], ["I arrived", "llegué"], ["I paid", "pagué"]] },
    { en: "-zar", es: "-cé", ex: [["I started", "empecé"], ["I had lunch", "almorcé"], ["I played", "jugué"]] }
  ],
  words: [["llegué", "I arrived"], ["busqué", "I looked for"], ["pagué", "I paid"], ["empecé", "I started"], ["saqué", "I took out"], ["tarde", "late"], ["temprano", "early"], ["¿A qué hora?", "At what time?"]],
  chat: [
    ["m", "¿A qué hora llegaste a la oficina?", "What time did you get to the office?"],
    ["r", "Llegué tarde, a las diez.", "I arrived late, at ten."],
    ["m", "¿Pagaste la cuenta del restaurante?", "Did you pay the restaurant bill?"],
    ["r", "Sí, pagué yo. Saqué dinero del banco.", "Yes, I paid. I took money out of the bank."]
  ],
  gap: { q: "¿Cuándo empezaste a estudiar español?", before: "", answer: "Empecé", after: "el año pasado.", hint: "I started = empecé." },
  practice: [
    { t: "translate", p: "I arrived late.", a: "Llegué tarde." }, { t: "translate", p: "I paid the bill.", a: "Pagué la cuenta." },
    { t: "translate", p: "I looked for the keys.", a: "Busqué las llaves." }, { t: "translate", p: "I started yesterday.", a: "Empecé ayer." },
    { t: "translate", p: "He arrived early.", a: "Llegó temprano.", alt: ["Él llegó temprano."], tip: "Only the yo form changes spelling." },
    { t: "translate", p: "I played football.", a: "Jugué al fútbol.", alt: ["Jugué fútbol."] }
  ]
},
{
  n: 28, title: "Quiero y puedo", sub: "I want and I can",
  idea: "Stem changers: the stressed vowel splits. e → ie (quiero), o → ue (puedo). nosotros and vosotros don't change.",
  rules: [
    { en: "e → ie", es: "querer: quiero, quieres, queremos", ex: [["I want", "quiero"], ["do you (tú) want?", "¿quieres?"], ["you all want", "queréis"]] },
    { en: "o → ue", es: "poder: puedo, puedes, podemos", ex: [["I can", "puedo"], ["can you (tú)?", "¿puedes?"], ["they sleep", "duermen"]] }
  ],
  words: [["quiero", "I want"], ["puedo", "I can"], ["pienso", "I think"], ["vuelvo", "I come back"], ["duermo", "I sleep"], ["empiezo", "I begin"], ["cuesta", "it costs"], ["recuerdo", "I remember"]],
  chat: [
    ["r", "¿Quieres ir al cine esta noche?", "Do you want to go to the cinema tonight?"],
    ["m", "No puedo. Vuelvo tarde del trabajo.", "I can't. I get back late from work."],
    ["r", "¿Y mañana? ¿Podemos ir mañana?", "And tomorrow? Can we go tomorrow?"],
    ["m", "Sí, mañana puedo. Pienso que es buena idea.", "Yes, tomorrow I can. I think it's a good idea."]
  ],
  gap: { q: "¿Cuánto cuesta el billete?", before: "El billete", answer: "cuesta", after: "diez euros.", hint: "it costs = cuesta." },
  practice: [
    { t: "translate", p: "I want a coffee.", a: "Quiero un café." }, { t: "translate", p: "Can you come? (tú)", a: "¿Puedes venir?" },
    { t: "translate", p: "We can't.", a: "No podemos.", tip: "nosotros keeps the o: podemos." },
    { t: "translate", p: "How much does it cost?", a: "¿Cuánto cuesta?" }, { t: "translate", p: "I sleep eight hours.", a: "Duermo ocho horas." },
    { t: "translate", p: "Do you all want to eat? (friends)", a: "¿Queréis comer?", vos: true },
    { t: "translate", p: "I don't remember.", a: "No recuerdo.", alt: ["No me acuerdo."] }
  ]
},
{
  n: 29, title: "Tengo, pongo, salgo", sub: "Irregular verbs, one pattern",
  idea: "Many common verbs add -g in the yo form: tengo, pongo, salgo, vengo, hago, digo. The rest is mostly regular.",
  rules: [
    { en: "yo + g", es: "tengo · pongo · salgo", ex: [["I have", "tengo"], ["I put", "pongo"], ["I go out", "salgo"]] },
    { en: "yo + g", es: "vengo · hago · digo", ex: [["I come", "vengo"], ["I do, make", "hago"], ["I say", "digo"]] }
  ],
  words: [["tengo", "I have"], ["hago", "I do, make"], ["salgo", "I go out"], ["pongo", "I put"], ["vengo", "I come"], ["digo", "I say"], ["traigo", "I bring"], ["la mesa", "the table"]],
  chat: [
    ["m", "¿Qué haces los viernes?", "What do you do on Fridays?"],
    ["r", "Salgo con mis amigos. Siempre traigo vino.", "I go out with my friends. I always bring wine."],
    ["m", "¿Y tienes tiempo para estudiar?", "And do you have time to study?"],
    ["r", "Sí, hago los deberes el sábado por la mañana.", "Yes, I do homework on Saturday morning."]
  ],
  gap: { q: "¿Qué pones en la mesa?", before: "", answer: "Pongo", after: "los platos en la mesa.", hint: "I put = pongo." },
  practice: [
    { t: "translate", p: "I have a car.", a: "Tengo un coche." }, { t: "translate", p: "I go out on Fridays.", a: "Salgo los viernes." },
    { t: "translate", p: "What are you doing? / What do you do? (tú)", a: "¿Qué haces?" }, { t: "translate", p: "I bring the wine.", a: "Traigo el vino." },
    { t: "translate", p: "I come from the office.", a: "Vengo de la oficina." }, { t: "translate", p: "I say yes.", a: "Digo que sí." },
    { t: "translate", p: "Do you all have time? (friends)", a: "¿Tenéis tiempo?", vos: true }
  ]
},
{
  n: 30, title: "Lo vi", sub: "I saw him",
  idea: "him / it = lo, her / it = la, them = los, las. They go before the verb: Lo vi = I saw him.",
  rules: [
    { en: "him, her", es: "lo · la", ex: [["I saw him", "lo vi"], ["I saw her", "la vi"], ["I took her to the cinema", "la llevé al cine"]] },
    { en: "them", es: "los · las", ex: [["I bought them (books)", "los compré"], ["I know them (girls)", "las conozco"], ["do you see it? (tú)", "¿lo ves?"]] }
  ],
  words: [["lo", "him, it"], ["la", "her, it"], ["los", "them (m.)"], ["las", "them (f.)"], ["llevé", "I took (someone)"], ["mi primo", "my cousin (m.)"], ["mi prima", "my cousin (f.)"], ["¡Qué lástima!", "What a pity!"]],
  chat: [
    ["r", "¿Viste a Carlos en la fiesta?", "Did you see Carlos at the party?"],
    ["m", "Sí, lo vi. Bailé con él.", "Yes, I saw him. I danced with him."],
    ["r", "¿Y llevaste a tu prima al cine?", "And did you take your cousin to the cinema?"],
    ["m", "No, no la llevé. ¡Qué lástima!", "No, I didn't take her. What a pity!"]
  ],
  gap: { q: "¿Compraste los billetes?", before: "Sí,", answer: "los", after: "compré ayer.", hint: "them (billetes, masculine) = los." },
  practice: [
    { t: "translate", p: "I saw him.", a: "Lo vi." }, { t: "translate", p: "I saw her.", a: "La vi." },
    { t: "answer", p: "¿Compraste el pan?", cue: "sí", a: "Sí, lo compré.", tip: "el pan → lo." },
    { t: "answer", p: "¿Llevaste a Marta al cine?", cue: "sí", a: "Sí, la llevé al cine." },
    { t: "translate", p: "I bought them. (the books)", a: "Los compré." }, { t: "translate", p: "Do you see it? (tú, the car)", a: "¿Lo ves?" },
    { t: "translate", p: "I don't know her.", a: "No la conozco." }
  ]
},
{
  n: 31, title: "Le escribí", sub: "I wrote to him",
  idea: "to him, to her, to you (usted) = le. to them = les. Le escribí una carta = I wrote him a letter.",
  rules: [
    { en: "to him, her", es: "le", ex: [["I wrote to him", "le escribí"], ["I spoke to her", "le hablé"], ["I bought her a present", "le compré un regalo"]] },
    { en: "to me, you", es: "me · te · nos · os · les", ex: [["he wrote to me", "me escribió"], ["I'll tell you (tú)", "te digo"], ["I gave them a book", "les di un libro"]] }
  ],
  words: [["le escribí", "I wrote to him, her"], ["le compré", "I bought for him, her"], ["un regalo", "a present"], ["el cumpleaños", "the birthday"], ["la Navidad", "Christmas"], ["un disco", "a record"], ["largo", "long"], ["di", "I gave"]],
  chat: [
    ["m", "¿Qué le compraste a tu abuelo?", "What did you buy your grandfather?"],
    ["r", "Le compré un disco para su cumpleaños.", "I bought him a record for his birthday."],
    ["m", "¿Y le escribiste una carta?", "And did you write him a letter?"],
    ["r", "Sí, le escribí una carta muy larga.", "Yes, I wrote him a very long letter."]
  ],
  gap: { q: "¿Hablaste con tu madre?", before: "Sí,", answer: "le", after: "hablé por teléfono.", hint: "to her = le." },
  practice: [
    { t: "translate", p: "I wrote to him.", a: "Le escribí." }, { t: "translate", p: "I bought her a present.", a: "Le compré un regalo." },
    { t: "translate", p: "He wrote to me.", a: "Me escribió." }, { t: "translate", p: "I gave them a book.", a: "Les di un libro." },
    { t: "translate", p: "What did you give him? (tú)", a: "¿Qué le diste?" },
    { t: "translate", p: "I'll write to you all. (friends)", a: "Os escribo.", alt: ["Os voy a escribir.", "Voy a escribiros."], vos: true }
  ]
},
{
  n: 32, title: "Se lo di", sub: "I gave it to him",
  idea: "Two pronouns: the 'to' one comes first. me lo, te lo. But le / les + lo becomes se lo.",
  rules: [
    { en: "me lo · te lo", es: "to me it · to you it", ex: [["he gave it to me", "me lo dio"], ["I'll send it to you (tú)", "te lo mando"], ["tell me it!", "¡dímelo!"]] },
    { en: "le + lo", es: "se lo", ex: [["I gave it to him", "se lo di"], ["I sent it to her", "se la mandé"], ["I explained it to them", "se lo expliqué"]] }
  ],
  words: [["se lo di", "I gave it to him, her"], ["me lo dio", "he gave it to me"], ["mandar", "to send"], ["explicar", "to explain"], ["prestar", "to lend"], ["la caja", "the box"], ["la botella", "the bottle"], ["mi hermana", "my sister"]],
  chat: [
    ["r", "¿Le diste la caja de bombones a tu hermana?", "Did you give the box of chocolates to your sister?"],
    ["m", "Sí, se la di ayer.", "Yes, I gave it to her yesterday."],
    ["r", "¿Y el libro? ¿Me lo prestas?", "And the book? Will you lend it to me?"],
    ["m", "Claro, te lo presto mañana.", "Of course, I'll lend it to you tomorrow."]
  ],
  gap: { q: "¿Le mandaste la foto a Carlos?", before: "Sí,", answer: "se", after: "la mandé.", hint: "le + la becomes se la." },
  practice: [
    { t: "translate", p: "I gave it to him. (the book)", a: "Se lo di." }, { t: "translate", p: "He gave it to me. (the book)", a: "Me lo dio." },
    { t: "translate", p: "I'll lend it to you. (tú, the book)", a: "Te lo presto." },
    { t: "answer", p: "¿Le mandaste la carta?", cue: "sí", a: "Sí, se la mandé.", tip: "la carta → la; le → se." },
    { t: "translate", p: "Explain it to me! (tú)", a: "¡Explícamelo!" }
  ]
},
{
  n: 33, title: "Me gusta el helado", sub: "I like ice cream",
  idea: "gustar works backwards: the thing pleases you. Me gusta el café. Me gustan las patatas. -cer verbs go -zco: conozco.",
  rules: [
    { en: "I like", es: "me gusta · me gustan", ex: [["I like coffee", "me gusta el café"], ["I like potatoes", "me gustan las patatas"], ["do you (tú) like it?", "¿te gusta?"]] },
    { en: "-cer", es: "-zco", ex: [["I know (someone)", "conozco"], ["I offer", "ofrezco"], ["I seem", "parezco"]] }
  ],
  words: [["me gusta", "I like (one thing)"], ["me gustan", "I like (several)"], ["el postre", "dessert"], ["el helado", "ice cream"], ["el pollo", "chicken"], ["el arroz", "rice"], ["las verduras", "vegetables"], ["conozco", "I know (person, place)"]],
  chat: [
    ["m", "¿Te gusta el arroz con pollo?", "Do you like chicken with rice?"],
    ["r", "Sí, me gusta mucho. Pero no me gustan las zanahorias.", "Yes, I like it a lot. But I don't like carrots."],
    ["m", "¿Conoces un buen restaurante cerca de aquí?", "Do you know a good restaurant near here?"],
    ["r", "Sí, conozco uno. El helado de vainilla es fantástico.", "Yes, I know one. The vanilla ice cream is fantastic."]
  ],
  gap: { q: "¿Te gustan las verduras?", before: "Sí, me", answer: "gustan", after: "mucho.", hint: "verduras is plural: gustan." },
  practice: [
    { t: "translate", p: "I like coffee.", a: "Me gusta el café." }, { t: "translate", p: "I like potatoes.", a: "Me gustan las patatas." },
    { t: "translate", p: "Do you like ice cream? (tú)", a: "¿Te gusta el helado?" }, { t: "translate", p: "She likes chicken.", a: "Le gusta el pollo.", alt: ["A ella le gusta el pollo."] },
    { t: "translate", p: "We don't like carrots.", a: "No nos gustan las zanahorias." }, { t: "translate", p: "I know Madrid.", a: "Conozco Madrid." },
    { t: "translate", p: "Do you all like the music? (friends)", a: "¿Os gusta la música?", vos: true }
  ]
},
{
  n: 34, title: "Me levanto a las siete", sub: "I get up at seven",
  idea: "Reflexive verbs do it to yourself: levantarse. me levanto, te levantas, se levanta, nos, os, se.",
  rules: [
    { en: "levantarse", es: "me levanto · te levantas · se levanta", ex: [["I get up", "me levanto"], ["you (tú) shower", "te duchas"], ["he shaves", "se afeita"]] },
    { en: "plural", es: "nos · os · se", ex: [["we go to bed", "nos acostamos"], ["you all get up", "os levantáis"], ["they get dressed", "se visten"]] }
  ],
  words: [["me levanto", "I get up"], ["me ducho", "I shower"], ["me afeito", "I shave"], ["me visto", "I get dressed"], ["me acuesto", "I go to bed"], ["la toalla", "the towel"], ["el jabón", "soap"], ["a las siete", "at seven"]],
  chat: [
    ["r", "¿A qué hora te levantas?", "What time do you get up?"],
    ["m", "Me levanto a las siete y me ducho.", "I get up at seven and shower."],
    ["r", "¿Y a qué hora te acuestas?", "And what time do you go to bed?"],
    ["m", "Me acuesto a las once. ¡En España cenamos tarde!", "I go to bed at eleven. In Spain we have dinner late!"]
  ],
  gap: { q: "¿Te afeitaste esta mañana?", before: "Sí,", answer: "me", after: "afeité.", hint: "myself = me." },
  practice: [
    { t: "translate", p: "I get up at seven.", a: "Me levanto a las siete." }, { t: "translate", p: "Do you shower in the morning? (tú)", a: "¿Te duchas por la mañana?" },
    { t: "translate", p: "He shaves every day.", a: "Se afeita todos los días." }, { t: "translate", p: "We go to bed late.", a: "Nos acostamos tarde." },
    { t: "translate", p: "What time do you all get up? (friends)", a: "¿A qué hora os levantáis?", vos: true },
    { t: "translate", p: "I got dressed.", a: "Me vestí." }
  ]
},
{
  n: 35, title: "Cuando era niño", sub: "When I was a child",
  idea: "The imperfect: what used to happen or was going on. -ar → -aba, -er/-ir → -ía. Only ser, ir, ver are irregular.",
  rules: [
    { en: "used to", es: "-aba · -ía", ex: [["I used to play", "jugaba"], ["we used to live", "vivíamos"], ["you (tú) used to eat", "comías"]] },
    { en: "irregular", es: "era · iba · veía", ex: [["I was (a child)", "era niño"], ["I used to go", "iba"], ["I used to see", "veía"]] }
  ],
  words: [["era", "I was, it was"], ["iba", "I used to go"], ["jugaba", "I used to play"], ["vivía", "I used to live"], ["de niño", "as a child"], ["siempre", "always"], ["cada verano", "every summer"], ["el pueblo", "the village"]],
  chat: [
    ["m", "¿Dónde vivías cuando eras niño?", "Where did you live when you were a child?"],
    ["r", "Vivía en un pueblo cerca de Valencia.", "I lived in a village near Valencia."],
    ["m", "¿Y qué hacías en verano?", "And what did you do in summer?"],
    ["r", "Iba a la playa cada día y jugaba al fútbol.", "I went to the beach every day and played football."]
  ],
  gap: { q: "¿Cómo era tu abuela?", before: "", answer: "Era", after: "muy simpática.", hint: "she was (description) = era." },
  practice: [
    { t: "translate", p: "I used to live in London.", a: "Vivía en Londres." }, { t: "translate", p: "When I was a child...", a: "Cuando era niño...", alt: ["Cuando era niña..."] },
    { t: "translate", p: "We used to go to the beach.", a: "Íbamos a la playa." }, { t: "translate", p: "What did you use to do? (tú)", a: "¿Qué hacías?" },
    { t: "translate", p: "It was very pretty.", a: "Era muy bonito.", alt: ["Era muy bonita."] },
    { t: "translate", p: "You all used to play football. (friends)", a: "Jugabais al fútbol.", alt: ["Jugabais fútbol."], vos: true }
  ]
},
{
  n: 36, title: "¡Ven aquí!", sub: "Come here!",
  idea: "Commands. tú: the he/she form (habla). vosotros: swap -r for -d (hablad). usted: switch the vowel (hable).",
  rules: [
    { en: "tú", es: "habla · come · escribe", ex: [["speak!", "¡habla!"], ["eat!", "¡come!"], ["irregular: come, tell me", "¡ven! ¡dime!"]] },
    { en: "vosotros · usted", es: "hablad · hable", ex: [["come in, you all!", "¡entrad!"], ["come in (usted)", "pase"], ["don't speak (tú)", "no hables"]] }
  ],
  words: [["¡ven!", "come! (tú)"], ["¡dime!", "tell me! (tú)"], ["¡mira!", "look! (tú)"], ["¡espera!", "wait! (tú)"], ["¡pase!", "come in! (usted)"], ["¡venid!", "come! (vosotros)"], ["¡no toques!", "don't touch!"], ["¡cuidado!", "careful!"]],
  chat: [
    ["r", "¡Marta, ven aquí! ¡Mira esto!", "Marta, come here! Look at this!"],
    ["m", "¡Espera un momento! ¿Qué es?", "Wait a moment! What is it?"],
    ["r", "Una carta de tus primos. ¡Léela!", "A letter from your cousins. Read it!"],
    ["m", "¡Venid todos! Escuchad la carta.", "Come, everybody! Listen to the letter."]
  ],
  gap: { q: "¿Qué hago con la ventana?", before: "", answer: "Abre", after: "la ventana, por favor.", hint: "open! (tú) = abre." },
  practice: [
    { t: "translate", p: "Speak slowly! (tú)", a: "¡Habla despacio!" }, { t: "translate", p: "Come here! (tú)", a: "¡Ven aquí!" },
    { t: "translate", p: "Tell me! (tú)", a: "¡Dime!" }, { t: "translate", p: "Come in! (usted)", a: "¡Pase!", alt: ["¡Entre!"] },
    { t: "translate", p: "Listen, everybody! (vosotros)", a: "¡Escuchad!", vos: true },
    { t: "translate", p: "Don't touch! (tú)", a: "¡No toques!", tip: "Negative tú commands use the subjunctive: no toques." }
  ]
},
{
  n: 37, title: "Espero que vengas", sub: "I hope you come",
  idea: "Hope, wish, doubt and fear take the subjunctive after que. Switch the vowel: hablar → hable, comer → coma.",
  rules: [
    { en: "after que", es: "-ar → -e · -er/-ir → -a", ex: [["I hope you (tú) come", "espero que vengas"], ["I want you (tú) to speak", "quiero que hables"], ["I doubt it's true", "dudo que sea verdad"]] },
    { en: "ojalá", es: "I hope / if only", ex: [["I hope it doesn't rain", "ojalá no llueva"], ["I'm glad you're here", "me alegro de que estés aquí"], ["I'm afraid he won't come", "temo que no venga"]] }
  ],
  words: [["espero que", "I hope that"], ["quiero que", "I want (someone) to"], ["dudo que", "I doubt that"], ["ojalá", "I hope, if only"], ["me alegro de que", "I'm glad that"], ["vengas", "(you) come"], ["sea", "(it) is"], ["llueva", "(it) rains"]],
  chat: [
    ["m", "Espero que vengas a mi fiesta el sábado.", "I hope you come to my party on Saturday."],
    ["r", "¡Claro! Pero dudo que Carlos pueda venir.", "Of course! But I doubt Carlos can come."],
    ["m", "Ojalá no llueva. Es en la terraza.", "I hope it doesn't rain. It's on the terrace."],
    ["r", "Me alegro de que sea en la terraza.", "I'm glad it's on the terrace."]
  ],
  gap: { q: "¿Qué quieres que haga?", before: "Quiero que", answer: "hables", after: "con el profesor.", hint: "that you speak = que hables." },
  practice: [
    { t: "translate", p: "I hope you come. (tú)", a: "Espero que vengas." }, { t: "translate", p: "I want you to speak Spanish. (tú)", a: "Quiero que hables español." },
    { t: "translate", p: "I hope it doesn't rain.", a: "Ojalá no llueva.", alt: ["Espero que no llueva."] },
    { t: "translate", p: "I doubt it's true.", a: "Dudo que sea verdad." }, { t: "translate", p: "I'm glad you're here. (tú)", a: "Me alegro de que estés aquí." },
    { t: "translate", p: "I want you all to eat. (friends)", a: "Quiero que comáis.", vos: true }
  ]
},
{
  n: 38, title: "Me gustaría ir", sub: "I would like to go",
  idea: "Conditional: infinitive + -ía (hablaría). Past wishes use the imperfect subjunctive: quería que vinieras.",
  rules: [
    { en: "would", es: "-ía", ex: [["I would like", "me gustaría"], ["I would go", "iría"], ["would you (tú) come?", "¿vendrías?"]] },
    { en: "if I were", es: "si + -ara / -iera", ex: [["if I had money", "si tuviera dinero"], ["I wanted you (tú) to come", "quería que vinieras"], ["if I were you", "si yo fuera tú"]] }
  ],
  words: [["me gustaría", "I would like"], ["iría", "I would go"], ["haría", "I would do"], ["podría", "I could"], ["si tuviera", "if I had"], ["si fuera", "if I were"], ["viajaría", "I would travel"], ["el mundo", "the world"]],
  chat: [
    ["r", "¿Qué harías con un millón de euros?", "What would you do with a million euros?"],
    ["m", "Viajaría por todo el mundo.", "I'd travel around the whole world."],
    ["r", "Yo compraría una casa en la Costa Brava.", "I'd buy a house on the Costa Brava."],
    ["m", "Si tuviera dinero, me gustaría vivir en Mallorca.", "If I had money, I'd like to live in Mallorca."]
  ],
  gap: { q: "¿Podrías ayudarme?", before: "Sí, te", answer: "ayudaría", after: "con mucho gusto.", hint: "I would help = ayudaría." },
  practice: [
    { t: "translate", p: "I would like a coffee.", a: "Me gustaría un café.", alt: ["Quisiera un café."] }, { t: "translate", p: "Would you come? (tú)", a: "¿Vendrías?" },
    { t: "translate", p: "If I had money, I would travel.", a: "Si tuviera dinero, viajaría." },
    { t: "translate", p: "Could you help me? (usted)", a: "¿Podría ayudarme?" },
    { t: "translate", p: "I wanted you to come. (tú)", a: "Quería que vinieras.", alt: ["Quería que vinieses."] },
    { t: "translate", p: "What would you all do? (friends)", a: "¿Qué haríais?", vos: true }
  ]
},
{
  n: 39, title: "Pidió la cuenta", sub: "He asked for the bill",
  idea: "-ir stem changers also change in the past for él and ellos: pedir → pidió, dormir → durmió, sentir → sintió.",
  rules: [
    { en: "e → i", es: "pedir: pido · pidió", ex: [["I ask for", "pido"], ["he asked for the bill", "pidió la cuenta"], ["they served", "sirvieron"]] },
    { en: "o → u", es: "dormir: duermo · durmió", ex: [["she slept well", "durmió bien"], ["he died", "murió"], ["I felt", "sentí"]] }
  ],
  words: [["pedir", "to ask for, order"], ["servir", "to serve"], ["repetir", "to repeat"], ["seguir", "to follow, carry on"], ["dormir", "to sleep"], ["sentir", "to feel, be sorry"], ["la cuenta", "the bill"], ["el camarero", "the waiter"]],
  chat: [
    ["m", "¿Qué pediste en el restaurante?", "What did you order at the restaurant?"],
    ["r", "Pedí pescado, pero el camarero sirvió carne.", "I ordered fish, but the waiter served meat."],
    ["m", "¡Qué desastre! ¿Y Carlos?", "What a disaster! And Carlos?"],
    ["r", "Carlos durmió en la mesa y luego pidió la cuenta.", "Carlos slept at the table and then asked for the bill."]
  ],
  gap: { q: "¿Durmió bien tu hermana?", before: "Sí,", answer: "durmió", after: "muy bien.", hint: "she slept = durmió." },
  practice: [
    { t: "translate", p: "I order a coffee.", a: "Pido un café." }, { t: "translate", p: "He asked for the bill.", a: "Pidió la cuenta." },
    { t: "translate", p: "She slept well.", a: "Durmió bien.", alt: ["Ella durmió bien."] }, { t: "translate", p: "Can you repeat, please? (usted)", a: "¿Puede repetir, por favor?" },
    { t: "translate", p: "They served the dinner.", a: "Sirvieron la cena." }, { t: "translate", p: "I'm sorry.", a: "Lo siento." }
  ]
},
{
  n: 40, title: "Nunca he dicho nada", sub: "I've never said anything",
  idea: "Irregular participles: hecho, dicho, visto, puesto, roto, vuelto, escrito, abierto. Spanish happily doubles negatives.",
  rules: [
    { en: "participles", es: "hecho · dicho · puesto · roto", ex: [["I've done it", "lo he hecho"], ["what have you (tú) said?", "¿qué has dicho?"], ["it's broken", "está roto"]] },
    { en: "double negative", es: "no... nada · nadie · nunca", ex: [["I don't know anything", "no sé nada"], ["nobody came", "no vino nadie"], ["I've never been", "nunca he estado"]] }
  ],
  words: [["hecho", "done, made"], ["dicho", "said"], ["puesto", "put"], ["roto", "broken"], ["vuelto", "returned"], ["nada", "nothing"], ["nadie", "nobody"], ["debo", "I must, should"]],
  chat: [
    ["r", "¿Quién ha roto la ventana?", "Who has broken the window?"],
    ["m", "No sé nada. Yo no he hecho nada.", "I don't know anything. I haven't done anything."],
    ["r", "Nadie ha dicho la verdad.", "Nobody has told the truth."],
    ["m", "Debes preguntar a Carlos. Ha vuelto tarde.", "You should ask Carlos. He came back late."]
  ],
  gap: { q: "¿Has escrito la carta?", before: "Sí, la he", answer: "escrito", after: "esta mañana.", hint: "written = escrito." },
  practice: [
    { t: "translate", p: "I've done it.", a: "Lo he hecho." }, { t: "translate", p: "What have you said? (tú)", a: "¿Qué has dicho?" },
    { t: "translate", p: "I don't know anything.", a: "No sé nada." }, { t: "translate", p: "Nobody came.", a: "No vino nadie.", alt: ["Nadie vino."] },
    { t: "translate", p: "I've never been to Madrid.", a: "Nunca he estado en Madrid.", alt: ["No he estado nunca en Madrid."] },
    { t: "translate", p: "You should study. (tú)", a: "Debes estudiar." }, { t: "translate", p: "The window is broken.", a: "La ventana está rota." }
  ]
}
);

/* Levels for test-out: lessons grouped as in Madrigal's Test Your Progress points. */
const LESSON_LEVELS = [
  { n: 1, t: "Nivel 1", from: 1, to: 10, en: "Cognates, first past tense" },
  { n: 2, t: "Nivel 2", from: 11, to: 20, en: "Going to, -er/-ir verbs, -ing" },
  { n: 3, t: "Nivel 3", from: 21, to: 29, en: "Present tense, irregular pasts, he hecho" },
  { n: 4, t: "Nivel 4", from: 30, to: 35, en: "Pronouns, gustar, reflexives, imperfect" },
  { n: 5, t: "Nivel 5", from: 36, to: 40, en: "Commands, subjunctive, conditional" }
];

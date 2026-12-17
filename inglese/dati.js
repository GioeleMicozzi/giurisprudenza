// Percorso d'esame di Inglese (scritto il 16/12/2026 per l'appello del 17/12).
// Sintassi delle risposte: {a|b|c} alternative, [testo] facoltativo; piu' risposte intere in un array.
// Fonti: _cumulativo.json, appelli 11/12/2024, 12/02/2025, 08/02/2024 B, Mock exam 1-2 (Moodle),
// correzioni dei compiti (_inglese_lavorazione/correzioni.py).
window.PERCORSO = [

/* ───────────── 0. L'esame ───────────── */
{id:"esame", titolo:"Com'è fatto l'esame", gruppo:"Inizio", minuti:5, tipo:"info",
teoria:`
<p><b>60 minuti, livello B1, 30 domande.</b> Ogni punto vale uguale: 16 di grammatica e 14 di lessico.</p>
<table><tr><th>Parte</th><th>Che cosa fai</th><th>Domande</th></tr>
<tr><td>Sentence transformation</td><td>4 frasi al <b>passivo</b>, 4 con i <b>conditionals</b>, 4 con i <b>modali</b>, 4 in <b>reported speech</b>. Si riscrive <b>tutta</b> la frase, senza cambiare il senso.</td><td>16</td></tr>
<tr><td>Gap filling</td><td>10 frasi, una lista di 12-17 parole giuridiche: alcune non servono.</td><td>7-10</td></tr>
<tr><td>Word formation</td><td>10 frasi con la parola fra parentesi da trasformare: <i>(acquit)</i> → <i>acquittal</i>.</td><td>7-10</td></tr></table>
<p><b>Strategia per domani.</b> Le trasformazioni sono 16 punti su 30 e seguono sempre gli stessi schemi: imparati gli schemi, sono punti sicuri. Il lessico è quasi tutto nelle terne <i>reato / criminale / verbo</i> e nelle parole del processo; molte parole tornano identiche da un appello all'altro (<i>bail, plea, verdict, perjury, embezzlement, bribery, acquittal, accusation, forgery, burglary, arsonist</i>).</p>
<p><b>Come usare il percorso.</b> Fai le tappe in ordine. Ogni tappa: leggi la regola, poi gli esercizi, dal più facile al più difficile. Quello che sbagli torna più avanti nella stessa tappa e nel <b>Ripasso dei punti deboli</b>; diventa «saputo» appena lo fai giusto.</p>
<p><b>Un piano per oggi:</b> mattina le quattro trasformazioni (tappe 1-4), pomeriggio il lessico (5-8), sera due simulazioni a tempo e il ripasso dei punti deboli; domattina solo i punti deboli, 20 minuti.</p>`},

/* ───────────── 1. Passivo ───────────── */
{id:"passivo", titolo:"Il passivo", gruppo:"Grammatica d'esame", minuti:45, tipo:"tr",
consegna:"Riscrivi la frase al passivo, stesso tempo verbale.",
teoria:`
<p><b>Lo schema, sempre uguale.</b> 1) L'<b>oggetto</b> dell'attiva diventa soggetto. 2) Il verbo diventa <b>be</b> allo <b>stesso tempo</b> del verbo attivo + <b>participio passato</b>. 3) Chi fa l'azione va dopo <b>by</b> (mai <i>from</i>). 4) Il resto della frase (luogo, tempo, scopo) resta uguale, di solito in fondo.</p>
<table><tr><th>Attiva</th><th>Passiva: be +</th><th>Esempio d'esame</th></tr>
<tr><td>sells / sell</td><td><b>is / are sold</b></td><td><i>The bread is baked here.</i></td></tr>
<tr><td>is selling</td><td><b>is being sold</b></td><td><i>A new law is being passed.</i></td></tr>
<tr><td>sold</td><td><b>was / were sold</b></td><td><i>The stolen goods were sold on Facebook.</i></td></tr>
<tr><td>has sold</td><td><b>has / have been sold</b></td><td><i>A statement has already been made.</i></td></tr>
<tr><td>had sold</td><td><b>had been sold</b></td><td><i>The bread had been baked.</i></td></tr>
<tr><td>will sell</td><td><b>will be sold</b></td><td><i>The crime scene will be secured.</i></td></tr>
<tr><td>is going to sell</td><td><b>is going to be sold</b></td><td><i>The fine is going to be paid.</i></td></tr>
<tr><td>can / must / may / should sell</td><td><b>can / must / may / should be sold</b></td><td><i>That ruling can't be made without…</i></td></tr>
<tr><td>has to sell</td><td><b>has to be sold</b></td><td><i>The machine has to be repaired.</i></td></tr></table>
<p><b>Le trappole.</b> Present perfect: non dimenticare <b>been</b>, e l'avverbio va fra <i>has</i> e <i>been</i> (<i>has <b>already</b> been made</i>). Plurale: <i>were</i>, <i>have been</i>. Con due oggetti (<i>give, award, tell, offer…</i>) il soggetto è di solito la persona: <i>The plaintiff will be awarded $100,000</i>. La preposizione del verbo resta: <i>was worked <b>on</b></i>. Il participio irregolare deve essere giusto: <i>made, given, caught, brought, sold, found, held, taken, written, seen</i>.</p>`,
esempi:[
["The judge has acquitted the defendant.","The defendant has been acquitted by the judge."],
["The judge can't make that ruling without considering the defendant's past record.","That ruling can't be made by the judge without considering the defendant's past record."],
["The defendant wrote his will in 2014.","His will was written by the defendant in 2014."]],
esercizi:[
{id:"p1", liv:1, q:"The police arrest many shoplifters every week.", a:"Many shoplifters are arrested [by the police] every week.", w:"Present simple → are + participio; plurale perché il soggetto nuovo è «many shoplifters»."},
{id:"p2", liv:1, q:"The jury found the defendant guilty.", a:"The defendant was found guilty [by the jury].", w:"Past simple → was + participio. find – found – found."},
{id:"p3", liv:1, q:"Somebody stole my car last night.", a:"My car was stolen last night.", w:"Con «somebody» il complemento d'agente si toglie. steal – stole – stolen."},
{id:"p4", liv:1, q:"The customs officers seized the goods at the border.", a:"The goods were seized [by the customs officers] at the border.", w:"Plurale: were seized."},
{id:"p5", liv:2, q:"The detectives have arrested the suspect at his home.", a:"The suspect has been arrested [by the detectives] at his home.", w:"Present perfect → has been + participio (appello 12/02/2025)."},
{id:"p6", liv:2, q:"The judge will use the victim's statement during the trial.", a:"The victim's statement will be used [by the judge] during the trial.", w:"will → will be + participio (appello 12/02/2025)."},
{id:"p7", liv:2, q:"The victim has already made a statement to the police.", a:"A statement has already been made to the police [by the victim].", w:"«already» fra has e been (appello 11/12/2024)."},
{id:"p8", liv:2, q:"The government is passing a new law on speeding.", a:"A new law on speeding is being passed [by the government].", w:"Present continuous → is being + participio (appello 08/02/2024)."},
{id:"p9", liv:2, q:"The police are going to question the witnesses tomorrow.", a:"The witnesses are going to be questioned [by the police] tomorrow.", w:"going to → are going to be + participio."},
{id:"p10", liv:2, q:"The thieves had broken the window before the alarm went off.", a:"The window had been broken [by the thieves] before the alarm went off.", w:"Past perfect → had been + participio; la seconda frase (before…) non si tocca."},
{id:"p11", liv:3, q:"The magistrate cannot sign the arrest warrant without reasonable suspicion.", a:"The arrest warrant {cannot|can't} be signed [by the magistrate] without reasonable suspicion.", w:"Modale + be + participio (Mock exam 2)."},
{id:"p12", liv:3, q:"The plaintiff must sign the documents before the investigation can proceed.", a:"The documents must be signed [by the plaintiff] before the investigation can proceed.", w:"must be signed; la parte dopo before resta attiva (appello 12/02/2025)."},
{id:"p13", liv:3, q:"The court may postpone the hearing.", a:"The hearing may be postponed [by the court].", w:"may be + participio (appello 08/02/2024)."},
{id:"p14", liv:3, q:"The arbitrator will award the plaintiff $100,000 in damages.", a:["The plaintiff will be awarded $100,000 in damages [by the arbitrator].","$100,000 in damages will be awarded to the plaintiff [by the arbitrator]."], w:"Due oggetti: il soggetto più naturale è la persona (appello 08/02/2024)."},
{id:"p15", liv:3, q:"The court has to hear the case again.", a:"The case has to be heard again [by the court].", w:"has to be + participio; hear – heard – heard."},
{id:"p16", liv:3, q:"The lawyer might not work on the case.", a:"The case might not be worked on by the lawyer.", w:"La preposizione resta attaccata al verbo: worked on."},
{id:"p17", liv:3, q:"They didn't tell us the truth.", a:"We {weren't|were not} told the truth.", w:"Negativa al passato: weren't + participio; con tell il soggetto è la persona."},
{id:"p18", liv:3, q:"The defendant has given the business address in writing.", a:"The business address has been given in writing [by the defendant].", w:"give – gave – given (appello 08/02/2024)."}]},

/* ───────────── 2. Modali ───────────── */
{id:"modali", titolo:"I modali", gruppo:"Grammatica d'esame", minuti:40, tipo:"tr",
consegna:"Riscrivi la frase con un verbo modale, senza cambiare il senso.",
teoria:`
<p>All'esame la frase di partenza ha <b>sempre</b> una di queste formule. Riconosci la formula e sostituiscila con il modale: il resto della frase si copia.</p>
<table><tr><th>Nella frase c'è…</th><th>Modale</th><th>Esempio</th></tr>
<tr><td><b>It's impossible</b> for X to… / that…</td><td><b>can't</b> (mai <i>mustn't</i>)</td><td><i>The defendant can't be found guilty without sufficient evidence.</i></td></tr>
<tr><td><b>It's possible</b> that X will…</td><td><b>might / may / could</b> (senza <i>will</i>)</td><td><i>The evidence might be presented in court.</i></td></tr>
<tr><td><b>It's essential / necessary</b> that X (be)… / for X to…</td><td><b>must / has to</b></td><td><i>The crime scene must be secured by the police.</i></td></tr>
<tr><td><b>It's a good idea / advisable</b> to…; I advise you to…</td><td><b>should</b> (anche <i>ought to</i>)</td><td><i>The lawyer told his client that he should remain silent.</i></td></tr>
<tr><td><b>It's forbidden / not allowed</b> to…</td><td><b>mustn't</b></td><td><i>You mustn't smoke in the classroom.</i></td></tr>
<tr><td><b>It isn't necessary</b> to…</td><td><b>don't / doesn't have to</b></td><td><i>You don't have to leave a tip.</i></td></tr>
<tr><td><b>I'm sure</b> that X is… / I'm sure X isn't…</td><td><b>must be</b> / <b>can't be</b></td><td><i>He must be rich. He can't be at work.</i></td></tr>
<tr><td>It's impossible / I'm sure… al <b>passato</b> (<i>witnessed</i>)</td><td><b>can't have / must have</b> + participio</td><td><i>The police can't have witnessed the crime.</i></td></tr></table>
<p><b>Regole.</b> Dopo il modale l'infinito <b>senza to</b> (<i>should remain</i>, non <i>should to remain</i>). <b>Un solo modale</b>: non <i>will can</i>. Se la frase di partenza è passiva (<i>to be found</i>, <i>be secured</i>), resta passiva: <i>can't <b>be found</b></i>. Con <i>it was a good idea</i> riferito da qualcuno (<i>told his client that…</i>) si tiene <i>told … that</i> e si cambia solo la formula: <i>that <b>he should</b> remain silent</i>.</p>`,
esempi:[
["It is forbidden to smoke in the classroom.","You mustn't smoke in the classroom."],
["It's impossible for the defendant to be found guilty without sufficient evidence.","The defendant can't be found guilty without sufficient evidence."],
["It's possible that the evidence will be presented in court during the trial.","The evidence might be presented in court during the trial."]],
esercizi:[
{id:"m1", liv:1, q:"It is forbidden to park in that square.", a:"You {mustn't|must not} park in that square.", w:"forbidden → mustn't (appello 08/02/2024)."},
{id:"m2", liv:1, q:"It isn't necessary for you to bring your passport.", a:"You {don't|do not} have to bring your passport.", w:"non è necessario → don't have to (mustn't sarebbe un divieto)."},
{id:"m3", liv:1, q:"It's a good idea for you to talk to a solicitor.", a:"You {should|ought to} talk to a solicitor.", w:"good idea → should."},
{id:"m4", liv:1, q:"It's possible that the jury will reach a verdict today.", a:"The jury {might|may|could} reach a verdict today.", w:"possible that … will → might/may/could, e will sparisce."},
{id:"m5", liv:2, q:"It's impossible for the criminal to be caught, as the forest is impenetrable.", a:"The criminal {can't|cannot} be caught, as the forest is impenetrable.", w:"impossible → can't; resta passivo: be caught (appello 12/02/2025)."},
{id:"m6", liv:2, q:"It's possible that the witness will be called to testify next week.", a:"The witness {might|may|could} be called to testify next week.", w:"Resta passivo: might be called (appello 12/02/2025)."},
{id:"m7", liv:2, q:"It is essential that the suspect's alibi be confirmed before charges are pressed.", a:"The suspect's alibi {must|has to} be confirmed before charges are pressed.", w:"essential → must / has to (appello 12/02/2025)."},
{id:"m8", liv:2, q:"It is essential for the defence team to submit the appeal before the deadline.", a:"The {defence|defense} team {must|has to} submit the appeal before the deadline.", w:"essential for X to… → X must… (Mock exam 1)."},
{id:"m9", liv:2, q:"It is possible that the court will make a youth rehabilitation order.", a:"The court {might|may|could} make a youth rehabilitation order.", w:"(appello 08/02/2024)."},
{id:"m10", liv:2, q:"I think it's a good idea that you plead guilty.", a:["You should plead guilty.","I think you should plead guilty."], w:"good idea → should (appello 08/02/2024)."},
{id:"m11", liv:3, q:"The lawyer told his client that it was a good idea to remain silent during the questioning.", a:"The lawyer told his client that he should remain silent during the questioning.", w:"Si tiene «told his client that», si sostituisce solo la formula (appello 11/12/2024)."},
{id:"m12", liv:3, q:"The solicitor advised her client that it was advisable to negotiate a plea bargain.", a:["The solicitor {told|advised} her client that {he|she} should negotiate a plea bargain."], w:"advisable → should (Mock exam 1)."},
{id:"m13", liv:3, q:"If you are unsure about the terms of the contract, it's a good idea to seek legal advice.", a:"If you are unsure about the terms of the contract, you should seek legal advice.", w:"La parte con if resta uguale (appello 12/02/2025)."},
{id:"m14", liv:3, q:"It is essential that the crime scene be secured by the police to prevent contamination.", a:"The crime scene {must|has to} be secured by the police to prevent contamination.", w:"(appello 11/12/2024). Il docente: va bene anche must nello scritto."},
{id:"m15", liv:3, q:"I'm sure the defendant is lying: his story keeps changing.", a:"The defendant must be lying: his story keeps changing.", w:"Deduzione quasi certa → must be."},
{id:"m16", liv:3, q:"I'm sure he isn't the thief. He was in prison at the time.", a:"He {can't|cannot} be the thief. He was in prison at the time.", w:"Il contrario di must (deduzione) è can't, mai mustn't."},
{id:"m17", liv:3, q:"It is impossible that the police witnessed the crime.", a:"The police {can't|cannot|couldn't} have witnessed the crime.", w:"Impossibilità nel passato → can't have + participio (appello 08/02/2024)."}]},

/* ───────────── 3. Conditionals ───────────── */
{id:"condizionali", titolo:"I conditionals", gruppo:"Grammatica d'esame", minuti:45, tipo:"tr",
consegna:"Riscrivi la frase con if, senza cambiare il senso.",
teoria:`
<p><b>Lo schema del second conditional</b> (quello che serve quasi sempre). La frase d'esame è un <b>fatto</b> con la sua conseguenza: <i>X, <b>so</b> Y</i> oppure <i>Y <b>because / as</b> X</i>. Si scrive l'<b>ipotesi contraria</b>:</p>
<ol><li>trova la <b>causa</b> (dopo <i>as / because</i>, o prima di <i>so</i>) e mettila dopo <b>if</b>, al <b>past simple</b> e <b>rovesciata</b> (positiva ↔ negativa);</li>
<li>la <b>conseguenza</b> va con <b>would / wouldn't</b> + infinito, anche lei rovesciata;</li>
<li>il resto si copia.</li></ol>
<table><tr><th>Fatto</th><th>Ipotesi contraria</th></tr>
<tr><td><i>The jury <b>is</b> undecided, so the young man <b>will be found</b> innocent.</i></td><td><i>If the jury <b>wasn't</b> undecided, the young man <b>wouldn't be found</b> innocent.</i></td></tr>
<tr><td><i>Tom <b>has to</b> testify in court, as he <b>is</b> a key witness.</i></td><td><i>If Tom <b>wasn't</b> a key witness, he <b>wouldn't have to</b> testify in court.</i></td></tr>
<tr><td><i>The defendant <b>doesn't have</b> an alibi, so the judge <b>will convict</b> him.</i></td><td><i>If the defendant <b>had</b> an alibi, the judge <b>wouldn't convict</b> him.</i></td></tr></table>
<p><b>Rovesciare:</b> <i>is → wasn't/weren't</i>; <i>isn't → was/were</i>; <i>has to → didn't have to</i> (nell'if) / <i>wouldn't have to</i>; <i>can → couldn't</i> (nell'if) / <i>wouldn't be able to</i>; <i>there is → there wasn't</i>; <i>will probably not → would probably</i>; <i>won't → would</i>. Con <i>be</i> va bene <i>was</i> o <i>were</i> (<i>If I were you</i>).</p>
<p><b>First conditional</b> (cosa possibile): <i>if</i> + present simple, <i>will</i> + infinito. Serve quando la frase d'esame è una possibilità («based on whether…», «or else»): <i>Take a map or else you'll get lost</i> → <i>If you don't take a map, you'll get lost</i>.<br>
<b>Zero conditional</b> (regola generale): <i>if</i> + presente, presente. Serve quando la frase usa <i>when</i> per una regola o non ha verbo condizionale: <i>When the court grants an injunction, the defendant has to cease</i> → <i>If the court grants…, the defendant has to cease…</i>.</p>
<p><b>Mai will né would dopo if.</b> Il third conditional (<i>If he had…, would have…</i>) non è nel programma: nelle chiavi dei mock exam il docente lo usa per le frasi al futuro, ma lo schema del corso è il second, e lo accetto come giusto.</p>`,
esempi:[
["The jury is undecided, so the young man will be found innocent.","If the jury wasn't undecided, the young man wouldn't be found innocent."],
["The judge isn't here, so the trial won't go ahead.","If the judge were here, the trial would go ahead."],
["Take a map or else you'll get lost.","If you don't take a map, you'll get lost."]],
esercizi:[
{id:"c1", liv:1, q:"Tom doesn't do any exercise. That's why he is so out of shape.", a:"If Tom did {some|any} exercise, he {wouldn't|would not} be so out of shape.", w:"Second: doesn't do → did; is → wouldn't be (Grammar, compito del 04/11)."},
{id:"c2", liv:1, q:"The defendant doesn't have an alibi, so the judge will convict him.", a:"If the defendant had an alibi, the judge {wouldn't|would not} convict him.", w:"(appello 12/02/2025)."},
{id:"c3", liv:1, q:"The plaintiff is overseas, so the court will postpone the hearing of the case.", a:"If the plaintiff {wasn't|weren't|was not|were not} overseas, the court {wouldn't|would not} postpone the hearing of the case.", w:"(appello 08/02/2024)."},
{id:"c4", liv:1, q:"There is evidence of arson, so the police will investigate.", a:"If there {wasn't|weren't|was not|were not|was no|were no} evidence of arson, the police {wouldn't|would not} investigate.", w:"there is → there wasn't (appello 11/12/2024)."},
{id:"c5", liv:2, q:"Tom has to testify in court, as he is a key witness.", a:["If Tom {wasn't|weren't|was not|were not} a key witness, he {wouldn't|would not} have to testify in court.","Tom {wouldn't|would not} have to testify in court if he {wasn't|weren't|was not|were not} a key witness."], w:"La causa (dopo as) va nell'if (appello 11/12/2024)."},
{id:"c6", liv:2, q:"The evidence is weak, so the police will probably not prosecute.", a:"If the evidence {wasn't|weren't|was not|were not} weak, the police would probably prosecute.", w:"will probably not → would probably (appello 11/12/2024)."},
{id:"c7", liv:2, q:"The witness testimony is unreliable, so the prosecutor will probably drop the indictment.", a:["If the witness testimony {wasn't|weren't|was not|were not} unreliable, the prosecutor {probably wouldn't|wouldn't probably|would probably not} drop the indictment.","If the witness testimony was reliable, the prosecutor {probably wouldn't|wouldn't probably|would probably not} drop the indictment.","If the witness testimony hadn't been unreliable, the prosecutor probably wouldn't have dropped the indictment."], w:"(Mock exam 1)."},
{id:"c8", liv:2, q:"The lawyer must review the contract carefully because it is a high-value merger.", a:"If it {wasn't|weren't|was not|were not} a high-value merger, the lawyer {wouldn't|would not} have to review the contract carefully.", w:"must → wouldn't have to (Mock exam 1)."},
{id:"c9", liv:2, q:"The court finds the evidence inadmissible, so the prosecution will need to present alternative proof.", a:"If the court {didn't|did not} find the evidence inadmissible, the prosecution {wouldn't|would not} need to present alternative proof.", w:"finds → didn't find (appello 12/02/2025)."},
{id:"c10", liv:2, q:"You won't post bail, so you won't be released.", a:["If you posted bail, you would be released.","If you post bail, you will be released."], w:"Si accettano second (ipotesi contraria) e first (cosa possibile) (appello 11/12/2024)."},
{id:"c11", liv:3, q:"The suspect will not comply with the injunction, so the police will arrest him.", a:["If the suspect complied with the injunction, the police {wouldn't|would not} arrest him.","If the suspect had complied with the injunction, the police {wouldn't|would not} have arrested him."], w:"Second; la chiave del docente usa il third (Mock exam 1)."},
{id:"c12", liv:3, q:"The defendant can prove his innocence, so the charges will be dropped.", a:["If the defendant {couldn't|could not} prove his innocence, the charges {wouldn't|would not} be dropped.","If the defendant can prove his innocence, the charges will be dropped."], w:"can → couldn't nell'if (appello 08/02/2024)."},
{id:"c13", liv:3, q:"When the court grants an injunction, the defendant has to cease their activities.", a:"If the court grants an injunction, the defendant has to cease their activities.", w:"Regola generale → zero conditional: when diventa if, i tempi restano (appello 08/02/2024)."},
{id:"c14", liv:3, q:"Applicants without legal representation are assigned a court lawyer.", a:"If applicants {don't|do not} have legal representation, they are assigned a court lawyer.", w:"Zero conditional: «without» diventa una condizione con if (appello 08/02/2024)."},
{id:"c15", liv:3, q:"The authorities will provide protection based on whether he agrees to testify or not.", a:["If he agrees to testify, the authorities will provide protection.","The authorities will provide protection if he agrees to testify."], w:"Possibilità reale → first conditional (appello 12/02/2025)."},
{id:"c16", liv:3, q:"Get a lawyer or else you'll be convicted.", a:"If you {don't|do not} get a lawyer, you will be convicted.", w:"or else → first conditional con la condizione negativa."}]},

/* ───────────── 4. Reported speech ───────────── */
{id:"reported", titolo:"Il reported speech", gruppo:"Grammatica d'esame", minuti:40, tipo:"tr",
consegna:"Riscrivi la frase in reported speech: chi parla + said (that)…",
teoria:`
<p><b>Lo schema.</b> 1) Comincia con <b>chi parla + said (that)</b>: <i>«…», said the lawyer</i> → <i>The lawyer said (that)…</i>; se c'è la persona a cui si parla, <i>told his client that…</i> o <i>said to his client that…</i>. 2) Ogni verbo fa <b>un passo indietro</b>. 3) Cambiano pronomi ed espressioni di tempo.</p>
<table><tr><th>Diretto</th><th>Riportato</th></tr>
<tr><td>is / are · present simple</td><td>was / were · past simple</td></tr>
<tr><td>is doing · are going to</td><td>was doing · were going to</td></tr>
<tr><td>did · was charged</td><td><b>had done · had been charged</b></td></tr>
<tr><td>has done · has been recovered</td><td><b>had done · had been recovered</b></td></tr>
<tr><td>will · will be arrested</td><td><b>would · would be arrested</b></td></tr>
<tr><td>can</td><td>could</td></tr>
<tr><td>must / have to</td><td>had to</td></tr>
<tr><td>may</td><td>might</td></tr>
<tr><td>should, could, might, would, had done</td><td>non cambiano</td></tr></table>
<table><tr><th>Diretto</th><th>Riportato</th></tr>
<tr><td>next month / week</td><td>the following month / week</td></tr>
<tr><td>tomorrow</td><td>the next day / the following day</td></tr>
<tr><td>yesterday · last week</td><td>the day before · the week before</td></tr>
<tr><td>now · today · tonight</td><td>then · that day · that night</td></tr>
<tr><td>here · this</td><td>there · that</td></tr>
<tr><td>I, we · my, our</td><td>he/she, they · his/her, their</td></tr></table>
<p>All'esame il dialogo si presenta anche come <i>The defendant: "I did not commit the crime"</i> → <i>The defendant said (that) he had not committed the crime</i>. Il <i>that</i> è facoltativo.</p>`,
esempi:[
["“You will not be granted bail”, the lawyer said to his client.","The lawyer said to his client that he would not be granted bail."],
["“The defendant has been charged with theft”, said the lawyer.","The lawyer said that the defendant had been charged with theft."],
["“The case will proceed to trial next month”, said the lawyer.","The lawyer said that the case would proceed to trial the following month."]],
esercizi:[
{id:"r1", liv:1, q:"“The evidence is strong enough to convict the defendant”, said the prosecutor.", a:"The prosecutor said [that] the evidence was strong enough to convict the defendant.", w:"is → was (appello 11/12/2024)."},
{id:"r2", liv:1, q:"“The witness is credible and consistent”, said the prosecutor.", a:"The prosecutor said [that] the witness was credible and consistent.", w:"(Mock exam 2)."},
{id:"r3", liv:1, q:"The police officer: “I have seen all the evidence.”", a:"The police officer said [that] {he|she} had seen all the evidence.", w:"has seen → had seen; I → he/she (appello 08/02/2024)."},
{id:"r4", liv:1, q:"The defendant: “I did not commit the crime.”", a:"The defendant said [that] {he|she} {had not|hadn't} committed the crime.", w:"did not commit → had not committed (appello 12/02/2025)."},
{id:"r5", liv:2, q:"The detective: “The suspect will be arrested in connection with the burglary.”", a:"The detective said [that] the suspect would be arrested in connection with the burglary.", w:"will be → would be (appello 12/02/2025)."},
{id:"r6", liv:2, q:"The police: “The stolen property has been recovered from the suspect's home.”", a:"The police said [that] the stolen property had been recovered from the suspect's home.", w:"has been → had been (appello 12/02/2025)."},
{id:"r7", liv:2, q:"“The defendant can face serious charges if found guilty”, said the judge.", a:"The judge said [that] the defendant could face serious charges if found guilty.", w:"can → could (appello 11/12/2024)."},
{id:"r8", liv:2, q:"The witness: “She should return the stolen goods.”", a:"The witness said [that] she should return the stolen goods.", w:"should non cambia (appello 12/02/2025)."},
{id:"r9", liv:2, q:"“The court will deliver its ruling early next week”, said the judge.", a:"The judge said [that] the court would deliver its ruling early the following week.", w:"next week → the following week (Mock exam 2)."},
{id:"r10", liv:2, q:"The defendant: “We didn't lodge an appeal.”", a:"The defendant said [that] they {hadn't|had not} lodged an appeal.", w:"didn't lodge → hadn't lodged; we → they (appello 08/02/2024)."},
{id:"r11", liv:3, q:"The police officer: “We are going to investigate the crime thoroughly to find the perpetrator.”", a:"The police officer said [that] they were going to investigate the crime thoroughly to find the perpetrator.", w:"are going to → were going to (appello 08/02/2024)."},
{id:"r12", liv:3, q:"The judge: “You will be charged with a serious crime.”", a:["The judge said [that] {he|she|I} would be charged with a serious crime.","The judge told {him|her|me} [that] {he|she|I} would be charged with a serious crime."], w:"you → he/she/I secondo chi riporta (appello 08/02/2024)."},
{id:"r13", liv:3, q:"“The defence has requested a postponement of the hearing”, said the bailiff.", a:"The bailiff said [that] the {defence|defense} had requested a postponement of the hearing.", w:"(Mock exam 2)."},
{id:"r14", liv:3, q:"“The company can incur heavy fines for regulatory non-compliance”, stated the legal expert.", a:"The legal expert stated [that] the company could incur heavy fines for regulatory non-compliance.", w:"Si tiene il verbo introduttivo stated (Mock exam 1)."},
{id:"r15", liv:3, q:"“I must sign the documents today”, said the plaintiff.", a:"The plaintiff said [that] {he|she} had to sign the documents that day.", w:"must → had to; today → that day."},
{id:"r16", liv:3, q:"“My client was arrested yesterday”, said the lawyer.", a:"The lawyer said [that] {his|her} client had been arrested the {day before|previous day}.", w:"was arrested → had been arrested; yesterday → the day before."}]},

/* ───────────── 5. Reati ───────────── */
{id:"reati", titolo:"Reati: reato, criminale, verbo", gruppo:"Lessico", minuti:60, tipo:"terne",
teoria:`
<p>Le parole sicure dell'esame: nel gap fill esce il <b>reato</b> o il <b>criminale</b>, nella word formation si passa dall'uno all'altro (<i>(arson)</i> → <i>arsonist</i>, <i>(burgle)</i> → <i>burglary</i>). Per ogni reato scrivi le <b>tre forme</b>. Prima guarda la scheda (immagine, italiano, differenza con il reato vicino), poi prova a scriverle a memoria.</p>
<p><b>Le coppie che si confondono:</b> <i>theft</i> (furto in generale) / <i>burglary</i> (entrando in un edificio) / <i>robbery</i> (con violenza, in banca o negozio) / <i>mugging</i> (con violenza, per strada). <i>Fraud</i> (inganno) / <i>embezzlement</i> (soldi affidati a te). <i>Blackmail</i> (minaccia di rivelare) / <i>extortion</i> (violenza e minacce). <i>Murder</i> (volontario) / <i>manslaughter</i> (senza intenzione) / <i>assassination</i> (personaggio pubblico). <i>Kidnapping</i> (una persona) / <i>hijacking</i> (un mezzo). <i>Libel</i> (scritta) / <i>slander</i> (a voce). <i>Assault</i> (tentativo) / <i>battery</i> (forza usata).</p>`,
gruppi:[
["Rubare",[
 ["theft","thief","steal","furto (generale), senza violenza","theft"],
 ["burglary","burglar","burgle|break in","furto entrando in un edificio","burglary"],
 ["robbery","robber","rob","rapina, con violenza o minaccia, in banca o negozio","robbery"],
 ["mugging","mugger","mug","scippo con violenza, per strada","mugging"],
 ["shoplifting","shoplifter","shoplift","taccheggio, in un negozio","shoplifting"],
 ["pickpocketing","pickpocket","pickpocket","borseggio, dalle tasche o dalla borsa","pickpocketing"]]],
["Uccidere",[
 ["murder","murderer","murder","omicidio volontario","murder"],
 ["assassination","assassin","assassinate","assassinio di un personaggio pubblico","assassination"],
 ["manslaughter","killer","commit manslaughter","omicidio colposo, senza intenzione","manslaughter"],
 ["homicide","killer","kill","omicidio (termine generico)","homicide"]]],
["Soldi: inganni, minacce, corruzione",[
 ["fraud","fraudster","commit fraud|defraud","frode, truffa (aggettivo: fraudulent)","fraud"],
 ["embezzlement","embezzler","embezzle","appropriazione indebita di soldi affidati","embezzlement"],
 ["forgery","forger","forge","falsificazione di documenti, firme, denaro","forgery"],
 ["blackmail","blackmailer","blackmail","ricatto: minaccia di rivelare un segreto","blackmail"],
 ["extortion","extortionist","extort","estorsione con violenza e minacce","extortion"],
 ["bribery","briber","bribe","corruzione: offrire denaro a chi ha autorità","bribery"],
 ["money laundering","money launderer","launder money","riciclaggio","money_laundering"]]],
["Contro la persona",[
 ["kidnapping","kidnapper","kidnap","sequestro di persona","kidnapping"],
 ["hijacking","hijacker","hijack","dirottamento di un mezzo","hijacking"],
 ["rape","rapist","rape","stupro","rape"],
 ["stalking","stalker","stalk","atti persecutori","stalking"],
 ["assault","attacker|assailant","assault","aggressione (tentativo)","assault"],
 ["battery","attacker","batter","percosse (forza usata davvero)","battery"]]],
["Parole false",[
 ["libel","libeller","libel","diffamazione scritta","libel"],
 ["slander","slanderer","slander","diffamazione a voce","slander"],
 ["perjury","perjurer","commit perjury","falsa testimonianza sotto giuramento","perjury"]]],
["Stato, ordine pubblico, traffici",[
 ["treason","traitor","betray one's country|betray","alto tradimento","treason"],
 ["espionage","spy","spy","spionaggio","espionage"],
 ["terrorism","terrorist","commit acts of terrorism","terrorismo","terrorism"],
 ["vandalism","vandal","vandalise|vandalize","vandalismo: danneggiare cose pubbliche","vandalism"],
 ["arson","arsonist","set fire to","incendio doloso","arson"],
 ["drug dealing","drug dealer","deal drugs","spaccio","drug_dealing"],
 ["smuggling","smuggler","smuggle","contrabbando oltre i confini","smuggling"],
 ["hacking","hacker","hack","accesso abusivo a un computer","hacking"],
 ["piracy","pirate","pirate","pirateria: copiare opere protette","piracy"],
 ["speeding","speeder","speed","eccesso di velocità","speeding"]]]]},

/* ───────────── 6. Il processo ───────────── */
{id:"processo", titolo:"Le parole del processo", gruppo:"Lessico", minuti:50, tipo:"gap",
consegna:"Completa con la parola giusta della lista.",
teoria:`
<p>Il gap fill dà una lista di 12-17 parole: alcune non servono. Leggi tutta la frase e chiediti <b>che parte del discorso</b> manca (nome, verbo al participio, aggettivo) prima di scegliere: <i>was ___ to five years</i> vuole un participio (<i>sentenced</i>), <i>entered a ___ of not guilty</i> un nome (<i>plea</i>).</p>
<table><tr><th>Parola</th><th>Italiano</th><th>Come si usa</th></tr>
<tr><td>prosecutor / prosecution</td><td>pubblico ministero / l'accusa</td><td>deve provare la colpevolezza <i>beyond a reasonable doubt</i></td></tr>
<tr><td>plaintiff / claimant</td><td>attore (civile)</td><td>fa causa e chiede <i>damages</i></td></tr>
<tr><td>defendant / the accused</td><td>imputato, convenuto</td><td><i>The jury found the defendant guilty</i></td></tr>
<tr><td>plea · plead – pleaded</td><td>dichiarazione · dichiararsi</td><td><i>entered a plea of not guilty</i>; <i>pleaded guilty to the charges</i></td></tr>
<tr><td>verdict</td><td>verdetto della giuria</td><td><i>reached a unanimous verdict</i></td></tr>
<tr><td>sentence (to)</td><td>condannare a una pena</td><td><i>was sentenced to five years</i></td></tr>
<tr><td>convict (of)</td><td>condannare, dichiarare colpevole</td><td><i>was convicted of arson</i></td></tr>
<tr><td>acquit – acquitted (of)</td><td>assolvere</td><td><i>was acquitted of all charges</i></td></tr>
<tr><td>bail</td><td>cauzione, libertà su cauzione prima del processo</td><td><i>released on bail while awaiting trial</i></td></tr>
<tr><td>parole</td><td>libertà condizionale dopo parte della pena</td><td><i>apply for parole</i></td></tr>
<tr><td>custody</td><td>custodia</td><td><i>taken into police custody</i></td></tr>
<tr><td>warrant</td><td>mandato</td><td><i>a search / arrest warrant</i></td></tr>
<tr><td>subpoena</td><td>citazione a comparire</td><td>ordina a un testimone di presentarsi</td></tr>
<tr><td>affidavit</td><td>dichiarazione giurata scritta</td><td><i>swore an affidavit</i></td></tr>
<tr><td>testimony · testify</td><td>testimonianza · testimoniare</td><td><i>refused to testify</i></td></tr>
<tr><td>injunction</td><td>ingiunzione, ordine di non fare</td><td><i>issued an injunction to prevent…</i></td></tr>
<tr><td>indictment · indict</td><td>atto d'accusa formale</td><td><i>the formal indictment was read aloud</i></td></tr>
<tr><td>settlement</td><td>accordo, transazione</td><td><i>an out-of-court settlement</i></td></tr>
<tr><td>liable</td><td>responsabile (civilmente)</td><td><i>found liable for damages</i></td></tr>
<tr><td>extradite</td><td>estradare</td><td><i>was extradited to stand trial</i></td></tr></table>`,
temi:["Le persone in aula", "Accusa e indagine", "Il processo e la decisione", "Pene e libertà", "Il processo civile"],
parole:[
 ["prosecutor","pubblico ministero, l'accusa","The ___ must prove guilt beyond a reasonable doubt.","Le persone in aula"],
 ["plaintiff|claimant","attore, chi fa causa nel civile","The ___ asked for damages.","Il processo civile"],
 ["defendant","imputato, convenuto","The jury found the ___ guilty.","Le persone in aula"],
 ["plea","dichiarazione di colpevolezza o innocenza","He entered a ___ of not guilty.","Il processo e la decisione"],
 ["plead","dichiararsi (colpevole / innocente)","She decided to ___ guilty to the charges.","Il processo e la decisione"],
 ["verdict","verdetto della giuria","The jury reached a unanimous ___.","Il processo e la decisione"],
 ["sentence","condannare a una pena","He was ___d to five years in prison.","Il processo e la decisione"],
 ["convict","dichiarare colpevole","She was ___ed of arson.","Il processo e la decisione"],
 ["acquit","assolvere","He was ___ted of all charges.","Il processo e la decisione"],
 ["bail","cauzione, libertà su cauzione prima del processo","He was released on ___ while awaiting trial.","Pene e libertà"],
 ["parole","libertà condizionale dopo parte della pena","After half his sentence he applied for ___.","Pene e libertà"],
 ["custody","custodia, stato di fermo","He was taken into police ___.","Accusa e indagine"],
 ["warrant","mandato (di arresto, di perquisizione)","The police had a search ___.","Accusa e indagine"],
 ["subpoena","citazione a comparire per un testimone","The witness received a ___.","Accusa e indagine"],
 ["affidavit","dichiarazione giurata scritta","She swore an ___.","Accusa e indagine"],
 ["testify","testimoniare","He refused to ___ against his brother.","Accusa e indagine"],
 ["testimony","testimonianza","Her ___ convinced the jury.","Accusa e indagine"],
 ["injunction","ingiunzione, ordine del giudice di non fare","The court issued an ___ to stop the building work.","Il processo civile"],
 ["indictment","atto d'accusa formale","The formal ___ was read aloud.","Accusa e indagine"],
 ["settlement","accordo, transazione","They reached an out-of-court ___.","Il processo civile"],
 ["liable","responsabile (civilmente)","The company was found ___ for damages.","Il processo civile"],
 ["extradite","estradare","He was ___d to stand trial in the USA.","Pene e libertà"],
 ["jury","giuria","The ___ retired to consider the verdict.","Le persone in aula"],
 ["witness","testimone","A ___ saw the robbery.","Le persone in aula"],
 ["evidence","prove","There was not enough ___ to convict him.","Accusa e indagine"],
 ["damages","risarcimento dei danni","She was awarded €10,000 in ___.","Il processo civile"],
 ["appeal","ricorso in appello","He lodged an ___ against the sentence.","Il processo e la decisione"],
 ["fine","multa; multare","He had to pay a heavy ___.","Pene e libertà"],
 ["trial","processo","The ___ lasted three weeks.","Il processo e la decisione"],
 ["charge","accusare formalmente; l'accusa","He was ___d with murder.","Accusa e indagine"],
 ["hearing","udienza","The next ___ is in March.","Il processo e la decisione"],
 ["guilty","colpevole","The jury found him ___.","Il processo e la decisione"]],
banca:["prosecutor","plaintiff","defendant","plea","pleaded","verdict","sentenced","convicted","acquitted","bail","parole","custody","warrant","subpoena","affidavit","testify","testimony","injunction","indictment","settlement","liable","extradited","jury","witness","evidence","damages","appeal","fine","trial","charged","accused","hearing","guilty"],
esercizi:[
{id:"g1", liv:1, q:"The ___ argued that the evidence clearly showed the defendant's guilt beyond a reasonable doubt.", a:"prosecutor", w:"Chi prova la colpevolezza: prosecutor (appello 11/12/2024)."},
{id:"g2", liv:1, q:"After being found guilty of embezzlement, the executive was ___ to five years in prison.", a:"sentenced", w:"sentence somebody TO + pena."},
{id:"g3", liv:1, q:"The court refused to grant ___ because the defendant was considered a flight risk.", a:"bail", w:"grant bail = concedere la libertà su cauzione."},
{id:"g4", liv:1, q:"The defence lawyer entered a ___ of \"not guilty\" on behalf of her client.", a:"plea", w:"enter a plea (nome); plead è il verbo."},
{id:"g5", liv:1, q:"The jury reached a unanimous ___ after deliberating for hours.", a:"verdict", w:"reach a verdict."},
{id:"g6", liv:1, q:"The defendant ___ guilty to the charges and was sentenced accordingly.", a:"pleaded", w:"plead guilty TO the charges; past: pleaded."},
{id:"g7", liv:1, q:"The ___ must provide sufficient evidence to support their claim in a civil case.", a:"plaintiff", w:"Nel processo civile chi fa causa è il plaintiff."},
{id:"g8", liv:1, q:"The jury found the ___ guilty on all counts.", a:"defendant", w:"(appello 08/02/2024)."},
{id:"g9", liv:2, q:"The accused was ___ because the prosecution failed to present sufficient evidence.", a:"acquitted", w:"Senza prove → assolto."},
{id:"g10", liv:2, q:"He was ___ of arson and sentenced to a 10-year prison term.", a:"convicted", w:"convicted OF + reato."},
{id:"g11", liv:2, q:"The key witness refused to ___ in court without a guarantee of protection.", a:"testify", w:"Dopo refuse to serve un verbo: testify (testimony è il nome)."},
{id:"g12", liv:2, q:"The judge issued an immediate ___ to prevent the company from selling off assets during litigation.", a:"injunction", w:"Ordine del giudice di non fare qualcosa."},
{id:"g13", liv:2, q:"The suspect was taken into police ___ shortly after the burglary was reported.", a:"custody", w:"take into custody."},
{id:"g14", liv:2, q:"The judge signed a search ___ authorizing officers to inspect the commercial property.", a:"warrant", w:"search warrant = mandato di perquisizione."},
{id:"g15", liv:2, q:"Both companies preferred an out-of-court ___ to avoid expensive trial proceedings.", a:"settlement", w:"out-of-court settlement = transazione."},
{id:"g16", liv:2, q:"The manufacturer was found civilly ___ for damages caused by the defective machinery.", a:"liable", w:"liable for damages."},
{id:"g17", liv:2, q:"The foreign fugitive was eventually ___ to stand trial in his country of origin.", a:"extradited", w:"estradato."},
{id:"g18", liv:2, q:"After serving half of his sentence, the prisoner applied for ___.", a:"parole", w:"parole = dopo una parte della pena; bail = prima del processo."},
{id:"g19", liv:2, q:"The juvenile offender was released on ___ pending trial.", a:"bail", w:"pending trial → bail (appello 08/02/2024)."},
{id:"g20", liv:3, q:"The court ordered a ___ requiring the bank manager to appear as a witness.", a:"subpoena", w:"Ordine di comparire."},
{id:"g21", liv:3, q:"The witness signed an ___ confirming under oath that the statement was true.", a:"affidavit", w:"Dichiarazione giurata scritta."},
{id:"g22", liv:3, q:"The formal ___ listed three counts of fraud.", a:"indictment", w:"Atto d'accusa."},
{id:"g23", liv:3, q:"The judge awarded the plaintiff £50,000 in ___.", a:"damages", w:"damages = risarcimento (sempre al plurale)."},
{id:"g24", liv:3, q:"The court ___ him €20,000 for tax evasion.", a:"fined", alt:["fined"], w:"fine somebody FOR: multare.", banca:["fined","sentenced","charged","convicted"]},
{id:"g25", liv:3, q:"The ___ looked at and heard all the evidence before deciding.", a:"jury", w:"La giuria decide colpevole / innocente; il giudice la pena."},
{id:"g26", liv:3, q:"They were ___ with armed robbery and remanded in custody.", a:"charged", w:"charge somebody WITH; accuse somebody OF."},
{id:"g27", liv:3, q:"The defence lawyer will ___ the verdict to a higher court.", a:"appeal", w:"appeal = ricorrere in appello."},
{id:"g28", liv:3, q:"There was no solid ___ against him, so the case was dropped.", a:"evidence", w:"evidence è non numerabile: no evidence, some evidence."}]},

/* ───────────── 7. Word formation ───────────── */
{id:"wf", titolo:"Word formation", gruppo:"Lessico", minuti:45, tipo:"wf",
consegna:"Trasforma la parola fra parentesi perché entri nella frase.",
teoria:`
<p><b>Come si risolve.</b> 1) Guarda la parola <b>prima</b> dello spazio: <i>the / a / of / his / during</i> → serve un <b>nome</b>; <i>was / were / has been</i> → un <b>participio</b> (<i>acquitted, sentenced, prosecuted</i>); un nome dopo lo spazio → un <b>aggettivo</b> (<i>fraudulent practices</i>). 2) Chiediti se serve <b>il reato</b> o <b>la persona</b>: <i>The ___ was caught</i> = una persona (<i>arsonist</i>); <i>committing ___</i> = il reato (<i>embezzlement</i>).</p>
<table><tr><th>Suffisso</th><th>Parole</th></tr>
<tr><td>-ment (reato / fatto)</td><td>embezzle → embezzlement · settle → settlement · punish → punishment · imprison → imprisonment · indict → indictment</td></tr>
<tr><td>-ion / -ation</td><td>accuse → <b>accusation</b> · extort → extortion · coerce → coercion · prosecute → prosecution · convict → conviction · investigate → investigation · admit → admission</td></tr>
<tr><td>-al</td><td>acquit → <b>acquittal</b> (doppia t) · deny → denial</td></tr>
<tr><td>-ery / -ary / -y</td><td>bribe → <b>bribery</b> · forge → <b>forgery</b> · rob → robbery · burgle → <b>burglary</b> · testify → testimony</td></tr>
<tr><td>-ing</td><td>shoplift → shoplifting · kidnap → kidnapping · hijack → hijacking · mug → mugging</td></tr>
<tr><td>-er / -ar (persona)</td><td>rob → robber · burgle → burglar · forge → forger · hijack → <b>hijacker</b> · kidnap → <b>kidnapper</b> · offend → offender</td></tr>
<tr><td>-ist (persona)</td><td>arson → <b>arsonist</b> · terrorism → terrorist · extort → extortionist</td></tr>
<tr><td>irregolari</td><td>thief → <b>theft</b> · theft → thief · fraud → <b>fraudulent</b> (agg.) / fraudster · comply → compliance · guilt → guilty</td></tr>
<tr><td>negativi</td><td>il-legal · ir-responsible · in-valid · un-reliable · mis-understanding</td></tr></table>`,
esercizi:[
{id:"w1", liv:1, q:"The suspect was ___ of the charges after new evidence proved his innocence.", base:"acquit", a:"acquitted", w:"was + participio; doppia t."},
{id:"w2", liv:1, q:"The defendant's ultimate ___ surprised the prosecution team.", base:"acquit", a:"acquittal", w:"Dopo il possessivo serve un nome: acquittal."},
{id:"w3", liv:1, q:"The judge's ruling on the ___ of fraud shocked the courtroom.", base:"accuse", a:"accusation", w:"the ___ of → nome."},
{id:"w4", liv:1, q:"The company was accused of ___, and several executives were under investigation.", base:"bribe", a:"bribery", w:"Il reato: bribery."},
{id:"w5", liv:1, q:"The ___ had taken control of the plane, but the passengers overpowered him.", base:"hijack", a:"hijacker", w:"Una persona (him) → hijacker."},
{id:"w6", liv:1, q:"___ of official documents is a serious crime.", base:"forge", a:"forgery", w:"Il reato."},
{id:"w7", liv:1, q:"The company accountant was dismissed after being caught committing ___.", base:"embezzle", a:"embezzlement", w:"commit + reato."},
{id:"w8", liv:1, q:"The ___ was identified after security footage showed them near the burning warehouse.", base:"arson", a:"arsonist", w:"Persona."},
{id:"w9", liv:1, q:"During the ___, several valuable paintings were stolen from the private collection.", base:"burgle", a:"burglary", w:"Il fatto: burglary."},
{id:"w10", liv:1, q:"After being convicted of arson, the defendant was ___ to 10 years in prison.", base:"sentence", a:"sentenced", w:"was sentenced to."},
{id:"w11", liv:2, q:"The ___ has been planning the burglary for weeks.", base:"rob", a:"robber", w:"Persona (appello 12/02/2025)."},
{id:"w12", liv:2, q:"She admitted to ___ but her solicitor negotiated a reduced penalty.", base:"shoplift", a:"shoplifting", w:"admit to + -ing / reato."},
{id:"w13", liv:2, q:"The defence argued that the ___ was unintentional.", base:"thief", a:"theft", w:"Il reato del thief: theft."},
{id:"w14", liv:2, q:"The ___ demanded a ransom for the safe return of the businessman's daughter.", base:"kidnap", a:"kidnapper", w:"Persona."},
{id:"w15", liv:2, q:"The company faced legal action following allegations of ___ practices.", base:"fraud", a:"fraudulent", w:"Prima di un nome → aggettivo."},
{id:"w16", liv:2, q:"The criminal was identified as a repeat ___ by the probation officer.", base:"offend", a:"offender", w:"repeat offender = recidivo."},
{id:"w17", liv:2, q:"The formal ___ was read aloud by the court clerk.", base:"indict", a:"indictment", w:"indict si pronuncia «indait»."},
{id:"w18", liv:2, q:"The judge demanded immediate ___ from all parties in the courtroom.", base:"comply", a:"compliance", w:"comply → compliance."},
{id:"w19", liv:2, q:"The victim of the scam filed an official complaint regarding the ___.", base:"extort", a:"extortion", w:"Il reato."},
{id:"w20", liv:2, q:"The defendant claimed the statement was given under compulsory ___.", base:"coerce", a:"coercion", w:"coerce → coercion."},
{id:"w21", liv:3, q:"He was imprisoned in 1945 for ___ a twelve-year-old girl.", base:"murder", a:"murdering", w:"Dopo una preposizione (for) il verbo va in -ing."},
{id:"w22", liv:3, q:"Someone ___ my wallet on the bus yesterday.", base:"pickpocket", a:"pickpocketed", w:"Verbo al past simple."},
{id:"w23", liv:3, q:"People who hand in illegal weapons will not be ___ during the amnesty.", base:"prosecute", a:"prosecuted", w:"will not be + participio."},
{id:"w24", liv:3, q:"He was placed under arrest for suspicion of ___ a crime.", base:"commit", a:"committing", w:"of + -ing; doppia t."},
{id:"w25", liv:3, q:"The company was accused of making a ___ insurance claim.", base:"fraud", a:"fraudulent", w:"Aggettivo davanti a insurance claim."},
{id:"w26", liv:3, q:"Officers arrested him, accusing him of kidnapping and ___.", base:"extort", a:"extortion", w:"Parallelo a kidnapping: un reato."},
{id:"w27", liv:3, q:"A person doesn't have to walk into a building in order to commit a ___.", base:"burgle", a:"burglary", w:"commit a + reato."},
{id:"w28", liv:3, q:"The Tom Hardy ___ story got into all the newspapers.", base:"embezzle", a:"embezzlement", w:"Nome usato come aggettivo."},
{id:"w29", liv:3, q:"It is ___ to drive without insurance cover.", base:"legal", a:"illegal", w:"il- davanti a l."},
{id:"w30", liv:3, q:"The court rejected the witness's ___ testimony.", base:"reliable", a:"unreliable", w:"un- negativo."},
{id:"w31", liv:3, q:"The two firms reached an out-of-court ___.", base:"settle", a:"settlement", w:"-ment."},
{id:"w32", liv:3, q:"He made an ___ of responsibility for the accident.", base:"admit", a:"admission", w:"admit → admission."},
{id:"w33", liv:3, q:"He had ___ caused the fire by throwing away a lit cigarette end.", base:"accident", a:"accidentally", w:"Avverbio: per sbaglio."},
{id:"w34", liv:3, q:"The jury returned a ___ verdict.", base:"unanimity", a:"unanimous", w:"Aggettivo."}]},

/* ───────────── 8. Errori tipici ───────────── */
{id:"errori", titolo:"Gli errori tipici", gruppo:"Lessico", minuti:20, tipo:"mc",
consegna:"Scegli la forma giusta.",
teoria:`<p>Questi sono gli errori che il docente ha segnalato in aula e quelli corretti nei tuoi compiti (Grammar pp. 42-112). Ogni domanda ha una trappola sola: leggi la spiegazione anche quando indovini.</p>`,
esercizi:[
{id:"e1", q:"He ___ guilty to all the charges.", a:"pleaded", o:["declared himself","pleaded","plead to"], w:"plead guilty TO; non «declare oneself guilty»."},
{id:"e2", q:"They were accused ___ armed robbery.", a:"of", o:["of","to","with"], w:"accuse OF; charge WITH."},
{id:"e3", q:"Man charged ___ attempted murder.", a:"with", o:["of","with","for"], w:"charge WITH."},
{id:"e4", q:"Il contrario di «He must be rich» (deduzione) è:", a:"He can't be rich.", o:["He mustn't be rich.","He can't be rich.","He doesn't have to be rich."], w:"Deduzione negativa: can't, mai mustn't. (Nel tuo compito p. 43: «This jacket can't belong to Janet».)"},
{id:"e5", q:"Service is included, so you ___ leave a tip.", a:"don't have to", o:["mustn't","don't have to","shouldn't"], w:"Non necessario = don't have to; mustn't è un divieto."},
{id:"e6", q:"When I was a child, I ___ tidy my room every weekend.", a:"had to", o:["must","had to","have must"], w:"must non ha il passato: had to (tuo compito p. 42)."},
{id:"e7", q:"If they ___ me a discount, I would have bought it.", a:"had given", o:["would have given","had given","gave"], w:"Mai would dopo if (tuo compito p. 112)."},
{id:"e8", q:"Passivo di «Martians have kidnapped them»:", a:"They've been kidnapped by Martians.", o:["They've kidnapped Martians.","They've been kidnapped by Martians.","They were kidnapped from Martians."], w:"has/have been + participio; by, mai from (tuo compito p. 53)."},
{id:"e9", q:"I ___ Parma two years ago.", a:"saw", o:["have seen","saw","had seen"], w:"Momento passato preciso → past simple."},
{id:"e10", q:"I've lived here ___ 20 years.", a:"for", o:["since","for","from"], w:"for + periodo; since + punto di partenza."},
{id:"e11", q:"«Eventually» vuol dire:", a:"alla fine", o:["eventualmente","alla fine","probabilmente"], w:"Falso amico."},
{id:"e12", q:"The evidence ___ strong.", a:"is", o:["is","are","were"], w:"evidence è non numerabile: singolare."},
{id:"e13", q:"He was released ___ bail.", a:"on", o:["on","with","under"], w:"released ON bail."},
{id:"e14", q:"The judge ___ him to ten years in prison.", a:"sentenced", o:["condemned","sentenced","convicted"], w:"sentence TO una pena; convict OF un reato."},
{id:"e15", q:"The witness ___ in favour of the accused.", a:"testified", o:["testimonied","testified","witnessed"], w:"testify – testified."},
{id:"e16", q:"The goods were stolen ___ the thieves.", a:"by", o:["from","by","of"], w:"Complemento d'agente: by."},
{id:"e17", q:"«It's possible that the jury will acquit him» →", a:"The jury might acquit him.", o:["The jury will might acquit him.","The jury might acquit him.","The jury might to acquit him."], w:"Un solo modale, infinito senza to."},
{id:"e18", q:"If the evidence ___ weak, the police would prosecute.", a:"wasn't", o:["wouldn't be","wasn't","isn't"], w:"Second: past simple dopo if."},
{id:"e19", q:"Reported: «I will call you tomorrow» → He said he ___ me the next day.", a:"would call", o:["will call","would call","called"], w:"will → would; tomorrow → the next day."},
{id:"e20", q:"The thief was ___ driving to the airport.", a:"caught", o:["caughted","catched","caught"], w:"catch – caught – caught."}]},

/* ───────────── 9. Simulazioni ───────────── */
{id:"sim", titolo:"Simulazioni d'esame", gruppo:"Esame", minuti:60, tipo:"sim",
teoria:`<p>Cinque prove vere (appelli e mock exam del docente) e una <b>prova nuova</b> mescolata dagli esercizi del percorso. Fai la prova a tempo (60 minuti), poi la correzione: le trasformazioni sono controllate in automatico; se la tua è una variante giusta che il controllo non riconosce, segnala «Era giusta». Il punteggio è su 30, come all'esame.</p>`,
prove:[
{id:"a2024", nome:"Appello 11/12/2024",
 passivo:["The alleged thief sold the stolen goods on Facebook.|The stolen goods were sold on Facebook [by the alleged thief].","The police will secure the crime scene.|The crime scene will be secured [by the police].","p7","The judge can't make that ruling without considering the defendant's past record.|That ruling {can't|cannot} be made [by the judge] without considering the defendant's past record."],
 condizionali:["c10","c5","c4","c6"], modali:["It’s impossible for the defendant to be found guilty without sufficient evidence.|The defendant {can't|cannot} be found guilty without sufficient evidence.","It’s possible that the evidence will be presented in court during the trial.|The evidence {might|may|could} be presented in court during the trial.","m14","m11"],
 reported:["“The defendant has been charged with theft”, said the lawyer.|The lawyer said [that] the defendant had been charged with theft.","“The case will proceed to trial next month”, said the lawyer.|The lawyer said [that] the case would proceed to trial the following month.","r1","r7"],
 lista:"plea – bribery – rape – convict – prosecutor – sentenced – smuggle – guilty – blackmail – plaintiff – embezzlement – verdict – bail – arsonist",
 gap:[["The ___ argued that the evidence clearly showed the defendant’s guilt beyond a reasonable doubt.","prosecutor"],["After being found guilty of embezzlement, the executive was ___ to five years in prison.","sentenced"],["The ___ accused the burglar of breaking into their house and stealing valuable jewellery.","plaintiff"],["The court refused to grant ___ because the defendant was considered a flight risk.","bail"],["The ___ was charged after deliberately setting the warehouse on fire.","arsonist"],["The company was involved in a ___ scandal, where officials accepted money to grant illegal contracts.","bribery"],["The defence lawyer entered a ___ of \"not guilty\" on behalf of her client.","plea"],["The defendant was caught trying to ___ illegal substances across the border.","smuggle"],["The jury reached a unanimous ___ after deliberating for hours on the charge of the defendant.","verdict"],["The defendant was accused of ___ after threatening to release sensitive photos unless they were paid a large sum of money.","blackmail"]],
 wf:[["The suspect was ___ of the charges after new evidence proved his innocence.","acquit","acquitted"],["The judge's ruling on the ___ of fraud shocked the courtroom.","accuse","accusation"],["The company was accused of ___, and several executives were under investigation.","bribe","bribery"],["The ___ had taken control of the plane, but the passengers overpowered him before any harm was done.","hijack","hijacker"],["___ of official documents is a serious crime that can result in a lengthy prison sentence.","forge","forgery"],["The company accountant was dismissed after being caught committing ___.","embezzle","embezzlement"],["The ___ was identified after security footage showed them near the burning warehouse.","arson","arsonist"],["During the ___, several valuable paintings were stolen from the private collection.","burgle","burglary"],["After being convicted of arson, the defendant was ___ to 10 years in prison.","sentence","sentenced"],["The defendant denied being involved in the extortion, saying the ___ was baseless.","accuse","accusation"]]},
{id:"f2025", nome:"Appello 12/02/2025",
 passivo:["The media protected the victim’s identity to prevent further harm.|The victim's identity was protected [by the media] to prevent further harm.","p6","p5","p12"],
 condizionali:["c15","If a burgled house involves violence, the police will investigate the case thoroughly.|If a burgled house involves violence, the police investigate the case thoroughly.||If a burgled house didn't involve violence, the police wouldn't investigate the case thoroughly.||If a burgled house involved violence, the police would investigate the case thoroughly.","c9","c2"],
 modali:["m6","m7","m5","m13"],
 reported:["r4","r5","r8","r6"],
 lista:"plea – fraudulent – perjury – convict – prosecution – burglary – smuggle – guilty – plaintiff – blackmail – manslaughter – embezzlement – verdict – bail – parole – acquitted",
 gap:[["The ___ is responsible for proving the defendant’s guilt beyond a reasonable doubt.","prosecution"],["The defendant pleaded ___ to the charges and was sentenced accordingly.","guilty"],["The defendant was released on ___ while awaiting trial.","bail"],["The accused was ___ because the prosecution failed to present sufficient evidence.","acquitted"],["The ___ must provide sufficient evidence to support their claim in a civil case.","plaintiff"],["The suspect was charged with ___, the unlawful killing of another person without premeditation.","manslaughter"],["The company was accused of engaging in ___ trade practices that misled consumers.","fraudulent"],["The defendant was granted ___, allowing them to be released from custody while awaiting trial.","bail"],["The witness provided a false statement under oath, committing the crime of ___.","perjury"],["The police charged the suspect with ___ after they were caught breaking into a house.","burglary"]],
 wf:[["The ___ has been planning the burglary for weeks.","rob","robber"],["She admitted to ___ but her solicitor managed to negotiate a reduced penalty.","shoplift","shoplifting"],["The defence argued that the ___ was unintentional, and the accused had mistakenly taken the wrong item.","thief","theft"],["The artist was arrested for ___ after attempting to sell a fake Monet painting.","forge","forgery"],["The ___ was caught after setting fire to a building in a calculated attempt to cover up evidence.","arson","arsonist"],["The ___ demanded a ransom for the safe return of the wealthy businessman’s daughter.","kidnap","kidnapper"],["The judge's ruling on the ___ of fraud shocked the courtroom.","accuse","accusation"],["The company was accused of ___ and several executives were under investigation.","bribe","bribery"],["The public office director was investigated after being caught committing ___.","embezzle","embezzlement"],["Her ___ had no legal basis, so it was thrown out of court.","accuse","accusation"]]},
{id:"m1", nome:"Mock exam 1",
 passivo:["The suspect gave false information to the investigator during the interrogation.|False information was given to the investigator [by the suspect] during the interrogation.","The judge will deliver the final sentence tomorrow morning.|The final sentence will be delivered [by the judge] tomorrow morning.","The police officer has already impounded the getaway vehicle.|The getaway vehicle has already been impounded [by the police officer].","The magistrate cannot authorize the search warrant without probable cause.|The search warrant {cannot|can't} be authorized [by the magistrate] without probable cause."],
 condizionali:["c11","c8","There is video footage of the trespass, so the prosecution will proceed.|If there {wasn't|weren't|was no|were no} video footage of the trespass, the prosecution {wouldn't|would not} proceed.","c7"],
 modali:["It is impossible for the suspect to leave the jurisdiction while under court order.|The suspect {can't|cannot} leave the jurisdiction while under court order.","It is possible that the forensic examination will reveal new DNA evidence.|The forensic examination {might|may|could} reveal new DNA evidence.","m8","m12"],
 reported:["“The defendant has breached the terms of the settlement,” said the attorney.|The attorney said [that] the defendant had breached the terms of the settlement.","“The court will hear the appeal early next term,” said the clerk.|The clerk said [that] the court would hear the appeal early the following term.","“The prosecutor’s arguments are supported by solid documentation,” said the judge.|The judge said [that] the prosecutor's arguments were supported by solid documentation.","r14"],
 lista:"warrant – embezzlement – subpoena – acquitted – liable – testimony – testify – affidavit – perjury – custody – injunction – indictment – extradited – settlement",
 gap:[["The key witness refused to ___ in court without a guarantee of protection.","testify"],["After reviewing the corporate accounts, the internal auditor uncovered evidence of deliberate ___.","embezzlement"],["The judge issued an immediate ___ to prevent the company from selling off assets during litigation.","injunction"],["The suspect was taken into police ___ shortly after the burglary was reported.","custody"],["The defendant was completely ___ of all charges after key evidence was deemed inadmissible.","acquitted"],["The witness committed ___ by making false claims while under oath in court.","perjury"],["The judge signed a search ___ authorizing officers to inspect the commercial property.","warrant"],["Both corporate entities preferred an out-of-court ___ to avoid expensive trial proceedings.","settlement"],["The manufacturer was found civilly ___ for damages caused by the defective machinery.","liable"],["The foreign fugitive was eventually ___ to stand trial in his country of origin.","extradited"]],
 wf:[["The defendant's ultimate ___ surprised the prosecution team.","acquit","acquittal"],["The formal ___ was read aloud by the court clerk.","indict","indictment"],["The company faced legal action following allegations of ___ practices.","fraud","fraudulent"],["The criminal was identified as a repeat ___ by the probation officer.","offend","offender"],["Falsifying legal documents is a serious form of ___.","forge","forgery"],["The judge demanded immediate ___ from all parties in the courtroom.","comply","compliance"],["The victim of the scam filed an official complaint regarding the ___.","extort","extortion"],["Security staff managed to prevent the attempted ___ of the bank vault.","burgle","burglary"],["The magistrate considered aggravating factors before delivering the ___.","sentence","sentence"],["The defendant claimed the statement was given under compulsory ___.","coerce","coercion"]]},
{id:"m2", nome:"Mock exam 2",
 passivo:["The perpetrator altered the financial ledger to conceal the theft.|The financial ledger was altered [by the perpetrator] to conceal the theft.","The appellate court will review the decision next month.|The decision will be reviewed [by the appellate court] next month.","The detective has gathered crucial testimony from the eyewitness.|Crucial testimony has been gathered from the eyewitness [by the detective].","p11"],
 condizionali:["The tenant won't pay rent on time, so the landlord will evict him.|If the tenant paid rent on time, the landlord {wouldn't|would not} evict him.||If the tenant had paid rent on time, the landlord {wouldn't|would not} have evicted him.","The solicitor must draft the non-disclosure agreement because it is a sensitive commercial merger.|If it {wasn't|weren't|was not|were not} a sensitive commercial merger, the solicitor {wouldn't|would not} have to draft the non-disclosure agreement.","There is strong evidence of perjury, so the prosecutor will press charges.|If there {wasn't|weren't|was no|were no} strong evidence of perjury, the prosecutor {wouldn't|would not} press charges.","The circumstantial evidence is weak, so the jury will likely acquit.|If the circumstantial evidence {wasn't|weren't|was not|were not} weak, the jury {probably wouldn't|wouldn't probably|would probably not|likely wouldn't|wouldn't likely} acquit."],
 modali:["It is impossible for the witness to be questioned without legal representation present.|The witness {can't|cannot} be questioned without legal representation present.","It is possible that the tribunal will order a financial audit of the firm.|The tribunal {might|may|could} order a financial audit of the firm.","It is essential for the claimant to provide documentary evidence to support the motion.|The claimant {must|has to} provide documentary evidence to support the motion.","The legal advisor told her client that it was advisable to settle out of court.|The legal advisor told her client that {he|she} should settle out of court."],
 reported:["r13","r9","r2","“The company can face license revocation for repeat violations,” warned the regulator.|The regulator warned [that] the company could face {license|licence} revocation for repeat violations."],
 lista:"bribery – embezzlement – plaintiff – verdict – bail – arsonist – plea – convict – prosecutor – smuggle – blackmail – sentenced",
 gap:[["The defense attorney entered a formal ___ of 'not guilty'.","plea"],["The executive was found guilty of ___ after diverting company funds into private accounts.","embezzlement"],["The ___ filed a lawsuit seeking damages for breach of fiduciary duty.","plaintiff"],["The court set ___ at $100,000 pending trial.","bail"],["The accused was charged after attempting to ___ illicit goods past customs.","smuggle"],["Public officials were implicated in a widespread ___ scheme involving municipal contracts.","bribery"],["The judge ___ the offender to three years of probation.","sentenced"],["Investigators suspected an ___ was responsible for the destruction of the warehouse.","arsonist"],["The jury took three days of deliberation before reaching a unanimous ___.","verdict"],["The criminal threatened to release private records in an act of ___.","blackmail"]],
 wf:[["The suspect celebrated his complete ___ after charges were dropped.","acquit","acquittal"],["The prosecutor prepared a detailed ___ listing multiple counts of fraud.","accuse","accusation"],["Several officials were suspended during the investigation into political ___.","bribe","bribery"],["The armed ___ forced the vessel to change course.","hijack","hijacker"],["Signature ___ on legal deeds carries severe criminal penalties.","forge","forgery"],["Corporate misconduct led to the accountant's termination for ___.","embezzle","embezzlement"],["The suspect was questioned regarding the suspected ___ of the commercial facility.","arson","arson"],["Police investigated a high-profile ___ at the jewelry store.","burgle","burglary"],["The judge pronounced the mandatory custodial ___.","sentence","sentence"],["The victim reported threats and continuous ___.","extort","extortion"]]},
{id:"b2024", nome:"Appello 08/02/2024 B",
 passivo:["The police arrested the suspect for breaking and entering.|The suspect was arrested [by the police] for breaking and entering.","p14","p18","p8"],
 condizionali:["c3","When lawyers follow ethical and professional rules, trials are considered valid.|If lawyers follow ethical and professional rules, trials are considered valid.","c14","c12"],
 modali:["m9","It is essential for the Secretary of State to release a person under subsection (2).|The Secretary of State {must|has to} release a person under subsection (2).","m17","m1"],
 reported:["r11","r10","r12","r3"],
 lista:"arsonist – plaintiff – plea – hijacking – embezzlement – forgery – charge – bribery – sentenced – smuggle – guilty – produce – convicted – bail – defendant – pleaded",
 gap:[["The jury found the ___ guilty on all counts.","defendant"],["The defendant ___ guilty to the charges.","pleaded"],["They were caught trying to ___ exotic birds out of the country.","smuggle"],["Large profits from organised crime provide ample funds for ___ of public officials.","bribery"],["The company accountant was arrested for ___ of company funds.","embezzlement"],["The painting was a very clever ___.","forgery"],["He was ___ of arson and sentenced to a 10-year prison term.","convicted"],["The juvenile offender was released on ___ pending trial.","bail"],["The defendant entered a ___ of not guilty.","plea"],["The hijacker was ___ to life imprisonment.","sentenced"]],
 wf:[["He was imprisoned in 1945 for ___ a twelve-year old girl.","murder","murdering"],["Someone ___ my wallet on the bus yesterday.","pickpocket","pickpocketed"],["In 1993, about 59,600 defendants ___ by the police failed to appear.","bail","bailed"],["People who hand in illegal weapons will not be ___ during the amnesty.","prosecute","prosecuted"],["There have been allegations of ___ and corruption over a huge arms contract.","bribe","bribery"],["A person doesn't have to actually walk into a building in order to commit a ___.","burgle","burglary"],["He was placed under arrest for suspicion of ___ a crime.","commit","committing"],["The Tom Hardy ___ story got into all the newspapers.","embezzle","embezzlement"],["The company was accused of making a ___ insurance claim.","fraud","fraudulent"],["Officers arrested Celso Rodriguez, accusing him of kidnapping and ___.","extort","extortion"]]}]},

/* ───────────── Il resto del programma (non è un esercizio a sé all'esame) ───────────── */
{id:"participi", titolo:"Participi irregolari (servono al passivo)", gruppo:"Il resto del programma", minuti:20, tipo:"pp",
teoria:`<p>Al passivo e al present / past perfect serve il <b>participio</b>. Scrivi past simple e participio. Sono i verbi irregolari del corso che compaiono nelle frasi giuridiche.</p>`,
verbi:[["bring","brought","brought"],["buy","bought","bought"],["catch","caught","caught"],["seek","sought","sought"],["teach","taught","taught"],["think","thought","thought"],["build","built","built"],["deal","dealt","dealt"],["keep","kept","kept"],["lend","lent","lent"],["mean","meant","meant"],["send","sent","sent"],["spend","spent","spent"],["leave","left","left"],["lose","lost","lost"],["meet","met","met"],["flee","fled","fled"],["hear","heard","heard"],["hold","held","held"],["lead","led","led"],["make","made","made"],["pay","paid","paid"],["say","said","said"],["sell","sold","sold"],["tell","told","told"],["understand","understood","understood"],["strike","struck","struck"],["win","won","won"],["shoot","shot","shot"],["find","found","found"],["begin","began","begun"],["know","knew","known"],["throw","threw","thrown"],["break","broke","broken"],["choose","chose","chosen"],["speak","spoke","spoken"],["steal","stole","stolen"],["forget","forgot","forgotten"],["swear","swore","sworn"],["drive","drove","driven"],["write","wrote","written"],["bite","bit","bitten"],["hide","hid","hidden"],["eat","ate","eaten"],["fall","fell","fallen"],["forbid","forbade","forbidden"],["forgive","forgave","forgiven"],["give","gave","given"],["take","took","taken"],["see","saw","seen"],["become","became","become"],["run","ran","run"],["be","was|were","been"],["do","did","done"],["go","went","gone"],["put","put","put"],["set","set","set"],["hit","hit","hit"],["hurt","hurt","hurt"],["shut","shut","shut"]]},

{id:"tempi", titolo:"Tempi verbali, verb patterns, preposizioni", gruppo:"Il resto del programma", minuti:25, tipo:"mc",
consegna:"Scegli la forma giusta.",
teoria:`<p>Non sono un esercizio a sé all'esame, ma servono a costruire bene le frasi trasformate. Riguarda le tabelle del riassunto completo per <b>present perfect / past simple</b>, <b>past perfect</b>, <b>forme del futuro</b>, <b>verb patterns</b> (gerundio o <i>to</i> + infinito) e <b>preposizioni</b>.</p>`,
esercizi:[
{id:"t1", q:"When the police arrived, the thieves ___.", a:"had already left", o:["already left","had already left","have already left"], w:"Azione avvenuta prima di un'altra passata: past perfect."},
{id:"t2", q:"I ___ to Brazil a few times.", a:"have been", o:["went","have been","had gone"], w:"Esperienza senza tempo: present perfect."},
{id:"t3", q:"Giulia ___ in Modena since September.", a:"has been", o:["is","has been","was"], w:"Stato che continua: present perfect."},
{id:"t4", q:"I was reading when the telephone ___.", a:"rang", o:["was ringing","rang","had rung"], w:"Azione che interrompe: past simple."},
{id:"t5", q:"Look at those clouds! It ___ rain.", a:"is going to", o:["will","is going to","shall"], w:"Previsione con una prova: going to."},
{id:"t6", q:"I'm hot. — I ___ open the window.", a:"'ll", o:["'m going to","'ll","open"], w:"Decisione presa adesso: will."},
{id:"t7", q:"___ I help you with your luggage?", a:"Shall", o:["Will","Shall","Do"], w:"Offerta con I/we: shall."},
{id:"t8", q:"She risked ___ her job.", a:"losing", o:["to lose","losing","lose"], w:"risk + -ing."},
{id:"t9", q:"You have to avoid ___ the tangenziale at 6 pm.", a:"using", o:["to use","using","use"], w:"avoid + -ing."},
{id:"t10", q:"I can't afford ___ a new car.", a:"to buy", o:["buying","to buy","buy"], w:"afford + to + infinito."},
{id:"t11", q:"He refused ___ the question.", a:"to answer", o:["answering","to answer","answer"], w:"refuse + to."},
{id:"t12", q:"He admitted ___ the money.", a:"stealing", o:["to steal","stealing","steal"], w:"admit + -ing."},
{id:"t13", q:"It depends ___ the evidence.", a:"on", o:["from","on","of"], w:"depend ON."},
{id:"t14", q:"I look forward to ___ from you.", a:"hearing", o:["hear","hearing","heard"], w:"to qui è preposizione → -ing."},
{id:"t15", q:"We discussed ___ the case with our lawyer.", a:"— (niente)", o:["about","— (niente)","of"], w:"discuss something, senza about."},
{id:"t16", q:"I went ___ Pesaro last weekend.", a:"to", o:["in","to","at"], w:"Movimento: to."},
{id:"t17", q:"The work will be finished ___ Friday.", a:"by", o:["until","by","within the"], w:"by = entro."},
{id:"t18", q:"I can ___ hear you.", a:"hardly", o:["hard","hardly","hardy"], w:"hardly = a stento."}]}
];

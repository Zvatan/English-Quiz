import React, { useEffect, useState } from "react";

// Simple presentational components (no external UI libs required)
const Button = ({ children, onClick, disabled, className = "", variant = "solid" }) => (
  <button
    onClick={onClick}
    disabled={disabled}
    className={`px-3 py-2 rounded ${variant === "outline" ? "border bg-white" : "bg-blue-600 text-white"} ${className}`}
  >
    {children}
  </button>
);
const Card = ({ children, className = "" }) => (
  <div className={`bg-white border rounded-2xl shadow-sm ${className}`}>{children}</div>
);
const CardContent = ({ children, className = "" }) => <div className={`p-4 ${className}`}>{children}</div>;
const Badge = ({ children, className = "" }) => (
  <span className={`px-2 py-1 text-xs rounded bg-slate-200 text-slate-800 ${className}`}>{children}</span>
);
const Progress = ({ value }) => (
  <div className="w-full bg-slate-200 rounded-full h-2">
    <div className="h-2 bg-blue-600 rounded-full" style={{ width: `${value}%` }} />
  </div>
);

// --------------------
// Question pools (40 items each) - B1 & B2 Vocabulary + Grammar
// --------------------
const B1_VOCAB = [
  { id: "b1v1", prompt: "The company plans to ____ the new model next month.", options: ["launch", "dismiss", "repair", "reduce"], answer: "launch" },
  { id: "b1v2", prompt: "Choose the word closest in meaning to 'reluctant':", options: ["willing", "hesitant", "eager", "certain"], answer: "hesitant" },
  { id: "b1v3", prompt: "She was very ____ by the sudden change of plan.", options: ["surprised", "bored", "tired", "afraid"], answer: "surprised" },
  { id: "b1v4", prompt: "He made a serious ____ to finish the project on time.", options: ["effort", "error", "event", "effect"], answer: "effort" },
  { id: "b1v5", prompt: "She didn't ____ the exam yesterday.", options: ["pass", "passed", "passing", "passes"], answer: "pass" },
  { id: "b1v6", prompt: "I'm not ____ with that idea.", options: ["familiar", "fame", "family", "faint"], answer: "familiar" },
  { id: "b1v7", prompt: "He gave me some ____ about applying for the job.", options: ["advice", "advise", "advicer", "adviced"], answer: "advice" },
  { id: "b1v8", prompt: "I need to ____ a reservation for Friday night.", options: ["make", "do", "have", "take"], answer: "make" },
  { id: "b1v9", prompt: "The road was closed due to ____ in the area.", options: ["flooding", "flight", "feeding", "finding"], answer: "flooding" },
  { id: "b1v10", prompt: "Choose the word closest in meaning to 'accurate':", options: ["exact", "easy", "active", "angry"], answer: "exact" },
  { id: "b1v11", prompt: "He was ____ by how cheap the tickets were.", options: ["amazed", "amusing", "amusingly", "amaze"], answer: "amazed" },
  { id: "b1v12", prompt: "You should ____ your documents before the interview.", options: ["prepare", "prefer", "prevent", "present"], answer: "prepare" },
  { id: "b1v13", prompt: "She has a good ____ of humor.", options: ["sense", "sent", "since", "scene"], answer: "sense" },
  { id: "b1v14", prompt: "The teacher asked the students to ____ quietly.", options: ["work", "play", "talk", "sleep"], answer: "work" },
  { id: "b1v15", prompt: "He spends most of his ____ working late at the office.", options: ["time", "times", "timely", "timer"], answer: "time" },
  { id: "b1v16", prompt: "She's responsible ____ booking flights.", options: ["for", "to", "with", "by"], answer: "for" },
  { id: "b1v17", prompt: "They were ____ to arrive on time because of traffic.", options: ["unable", "uniform", "useful", "unlikely"], answer: "unable" },
  { id: "b1v18", prompt: "The manager asked him to ____ the meeting for an hour.", options: ["postpone", "promote", "propose", "prevent"], answer: "postpone" },
  { id: "b1v19", prompt: "He's ____ good at fixing computers.", options: ["particularly", "particular", "partake", "parting"], answer: "particularly" },
  { id: "b1v20", prompt: "Choose the word closest in meaning to 'approve':", options: ["accept", "attack", "avoid", "arrange"], answer: "accept" },
  { id: "b1v21", prompt: "We need to ____ a decision by tomorrow.", options: ["reach", "rich", "rate", "ride"], answer: "reach" },
  { id: "b1v22", prompt: "He looks ____ after the long journey.", options: ["tired", "tires", "tiered", "tight"], answer: "tired" },
  { id: "b1v23", prompt: "The new law will ____ changes to the industry.", options: ["introduce", "induce", "reduce", "produce"], answer: "introduce" },
  { id: "b1v24", prompt: "She quickly ____ to the news and smiled.", options: ["reacted", "acted", "reached", "rented"], answer: "reacted" },
  { id: "b1v25", prompt: "He didn't ____ much sleep last night.", options: ["get", "got", "getting", "gets"], answer: "get" },
  { id: "b1v26", prompt: "The book is ____ interesting than the film.", options: ["more", "most", "much", "very"], answer: "more" },
  { id: "b1v27", prompt: "She ____ to finish the assignment before Friday.", options: ["managed", "manages", "manage", "managing"], answer: "managed" },
  { id: "b1v28", prompt: "They offered him a ____ to work abroad.", options: ["chance", "change", "charge", "chant"], answer: "chance" },
  { id: "b1v29", prompt: "I ____ that I left my keys on the table.", options: ["realised", "realize", "relying", "relation"], answer: "realised" },
  { id: "b1v30", prompt: "Choose the word closest in meaning to 'benefit':", options: ["advantage", "damage", "delay", "debate"], answer: "advantage" },
  { id: "b1v31", prompt: "She ____ the documents carefully before signing.", options: ["checked", "check", "checks", "checking"], answer: "checked" },
  { id: "b1v32", prompt: "He has enough ____ to start his own business.", options: ["capital", "caption", "capture", "captive"], answer: "capital" },
  { id: "b1v33", prompt: "Please ____ your seat belts while the plane is taking off.", options: ["fasten", "fix", "fill", "find"], answer: "fasten" },
  { id: "b1v34", prompt: "The city is famous ____ its museums and galleries.", options: ["for", "with", "about", "on"], answer: "for" },
  { id: "b1v35", prompt: "He finally ____ the answer after thinking for a while.", options: ["found", "finded", "founded", "find"], answer: "found" },
  { id: "b1v36", prompt: "The company is looking to ____ new staff next month.", options: ["hire", "higher", "hires", "hired"], answer: "hire" },
  { id: "b1v37", prompt: "She was ____ to hear that she had passed the exam.", options: ["delighted", "delighting", "delights", "delightful"], answer: "delighted" },
  { id: "b1v38", prompt: "He ____ up smoking last year.", options: ["gave", "set", "made", "put"], answer: "gave" },
  { id: "b1v39", prompt: "They have lived in London ____ five years.", options: ["for", "since", "during", "from"], answer: "for" },
  { id: "b1v40", prompt: "The teacher asked the students to ____ their essays before submission.", options: ["proofread", "proofs", "prove", "provide"], answer: "proofread" }
];

const B1_GRAMMAR = [
  { id: "b1g1", prompt: "She ____ to the store yesterday.", options: ["go", "went", "gone", "going"], answer: "went" },
  { id: "b1g2", prompt: "If it ____ tomorrow, we'll stay at home.", options: ["rains", "rain", "rained", "will rain"], answer: "rains" },
  { id: "b1g3", prompt: "I ____ my homework yet.", options: ["haven't finished", "don't finish", "didn't finish", "won't finish"], answer: "haven't finished" },
  { id: "b1g4", prompt: "He ____ when the phone rang.", options: ["was sleeping", "slept", "is sleeping", "has slept"], answer: "was sleeping" },
  { id: "b1g5", prompt: "They ____ here since 2015.", options: ["have lived", "lived", "live", "are living"], answer: "have lived" },
  { id: "b1g6", prompt: "She ____ to finish the report by Friday.", options: ["has to", "have to", "had to", "having to"], answer: "has to" },
  { id: "b1g7", prompt: "Choose the correct article: She adopted ____ cat from the shelter.", options: ["a", "an", "the", "no article"], answer: "a" },
  { id: "b1g8", prompt: "He ____ play the piano when he was a child.", options: ["could", "can", "may", "might"], answer: "could" },
  { id: "b1g9", prompt: "We ____ already eaten when she arrived.", options: ["had", "have", "has", "having"], answer: "had" },
  { id: "b1g10", prompt: "It's important ____ your homework every day.", options: ["to do", "do", "doing", "did"], answer: "to do" },
  { id: "b1g11", prompt: "He asked me ____ the window.", options: ["to close", "closing", "close", "closed"], answer: "to close" },
  { id: "b1g12", prompt: "If I ____ enough money, I would travel the world.", options: ["had", "have", "will have", "had had"], answer: "had" },
  { id: "b1g13", prompt: "She ____ the report by the time the meeting started.", options: ["had finished", "finished", "has finished", "finishes"], answer: "had finished" },
  { id: "b1g14", prompt: "Choose the correct preposition: He is afraid ____ spiders.", options: ["of", "with", "for", "by"], answer: "of" },
  { id: "b1g15", prompt: "They ____ married in 2010.", options: ["got", "get", "getting", "have got"], answer: "got" },
  { id: "b1g16", prompt: "I ____ never seen such a beautiful place.", options: ["have", "had", "has", "having"], answer: "have" },
  { id: "b1g17", prompt: "She ____ to work by bus every day.", options: ["goes", "go", "going", "went"], answer: "goes" },
  { id: "b1g18", prompt: "Choose the correct passive form: The letter ____ by the manager.", options: ["was signed", "signed", "is signing", "has signed"], answer: "was signed" },
  { id: "b1g19", prompt: "He ____ play football when he was younger.", options: ["used to", "use to", "using to", "used"], answer: "used to" },
  { id: "b1g20", prompt: "If you heat water to 100°C it ____.", options: ["boils", "boiled", "will boil", "boiling"], answer: "boils" },
  { id: "b1g21", prompt: "She ____ TV when I arrived.", options: ["was watching", "watched", "is watching", "has watched"], answer: "was watching" },
  { id: "b1g22", prompt: "I ___ to the gym twice a week last year.", options: ["used to go", "use to go", "used go", "used gone"], answer: "used to go" },
  { id: "b1g23", prompt: "Choose correct relative pronoun: The student ____ won the prize is from Spain.", options: ["who", "which", "where", "whom"], answer: "who" },
  { id: "b1g24", prompt: "She ____ in London for three years before moving.", options: ["had lived", "lived", "has lived", "is living"], answer: "had lived" },
  { id: "b1g25", prompt: "They ____ finish the job if they work together.", options: ["can", "could", "will", "may"], answer: "can" },
  { id: "b1g26", prompt: "I think it ____ rain later.", options: ["might", "must", "should", "could"], answer: "might" },
  { id: "b1g27", prompt: "He suggested ____ earlier to avoid traffic.", options: ["leaving", "leave", "to leave", "left"], answer: "leaving" },
  { id: "b1g28", prompt: "Choose correct word order: Only then ____ we understand the problem.", options: ["did", "do", "does", "had"], answer: "did" },
  { id: "b1g29", prompt: "She ____ live in Japan when she was a child.", options: ["used to", "use to", "used", "using"], answer: "used to" },
  { id: "b1g30", prompt: "I ____ writing my thesis by next month.", options: ["will have finished", "will finish", "have finished", "finished"], answer: "will have finished" },
  { id: "b1g31", prompt: "He ____ the letter before he left.", options: ["had posted", "posted", "has posted", "posts"], answer: "had posted" },
  { id: "b1g32", prompt: "Choose correct tense: I ____ here since Tuesday.", options: ["have been", "had been", "was", "am"], answer: "have been" },
  { id: "b1g33", prompt: "She told me that she ____ late.", options: ["was", "is", "will be", "has been"], answer: "was" },
  { id: "b1g34", prompt: "Although he was tired, he ____ to finish the race.", options: ["managed", "manages", "manage", "managing"], answer: "managed" },
  { id: "b1g35", prompt: "Choose the correct preposition: He complained ____ the noise.", options: ["about", "of", "for", "to"], answer: "about" },
  { id: "b1g36", prompt: "By the time we arrived, they ____ dinner.", options: ["had finished", "have finished", "finished", "are finishing"], answer: "had finished" },
  { id: "b1g37", prompt: "She ____ to call him, but she forgot.", options: ["intended", "intends", "intending", "intention"], answer: "intended" },
  { id: "b1g38", prompt: "If he ____ earlier, he wouldn't have missed the train.", options: ["had left", "left", "would leave", "has left"], answer: "had left" },
  { id: "b1g39", prompt: "He ____ not to tell anyone about the plan.", options: ["decided", "decide", "deciding", "decision"], answer: "decided" },
  { id: "b1g40", prompt: "Choose correct tag question: You're coming, ____?", options: ["aren't you", "don't you", "won't you", "didn't you"], answer: "aren't you" }
];

const B2_VOCAB = [
  { id: "b2v1", prompt: "She showed great ____ in the face of adversity.", options: ["resilience", "redundancy", "reluctance", "reliance"], answer: "resilience" },
  { id: "b2v2", prompt: "Choose the word closest in meaning to 'meticulous':", options: ["careful", "quick", "messy", "loud"], answer: "careful" },
  { id: "b2v3", prompt: "His theory failed to ____ with the observed data.", options: ["correspond", "comply", "compose", "converge"], answer: "correspond" },
  { id: "b2v4", prompt: "She found the argument ____ and persuasive.", options: ["compelling", "compelled", "compete", "complete"], answer: "compelling" },
  { id: "b2v5", prompt: "He was charged ____ embezzlement of company funds.", options: ["with", "for", "by", "to"], answer: "with" },
  { id: "b2v6", prompt: "Choose the correct collocation: He ____ a swift recovery after surgery.", options: ["made", "did", "took", "gave"], answer: "made" },
  { id: "b2v7", prompt: "The CEO delivered a ____ speech about the future of the company.", options: ["visionary", "visible", "vicious", "varied"], answer: "visionary" },
  { id: "b2v8", prompt: "The results were ____ by several independent tests.", options: ["corroborated", "correlated", "collated", "calculated"], answer: "corroborated" },
  { id: "b2v9", prompt: "He tends to ____ to pessimism in difficult situations.", options: ["succumb", "succeed", "sustain", "subtract"], answer: "succumb" },
  { id: "b2v10", prompt: "Choose the word closest in meaning to 'ambiguous':", options: ["unclear", "obvious", "definite", "explicit"], answer: "unclear" },
  { id: "b2v11", prompt: "The committee will ____ the proposal next week.", options: ["review", "revise", "refuse", "relocate"], answer: "review" },
  { id: "b2v12", prompt: "He delivered the lecture with great ____.", options: ["eloquence", "eloquent", "elusive", "eloquently"], answer: "eloquence" },
  { id: "b2v13", prompt: "Her explanation failed to ____ the discrepancies.", options: ["justify", "ignore", "invent", "affect"], answer: "justify" },
  { id: "b2v14", prompt: "The politician's statement was widely ____ as misleading.", options: ["criticised", "criticize", "critical", "critically"], answer: "criticised" },
  { id: "b2v15", prompt: "Choose the correct collocation: to ____ a conclusion.", options: ["draw", "make", "give", "have"], answer: "draw" },
  { id: "b2v16", prompt: "The company must ____ its financial records annually.", options: ["audit", "augment", "avoid", "assist"], answer: "audit" },
  { id: "b2v17", prompt: "She has a ____ grasp of the subject matter.", options: ["profound", "profoundly", "profounder", "profoundest"], answer: "profound" },
  { id: "b2v18", prompt: "Choose the word closest in meaning to 'implicit':", options: ["implied", "expressed", "clear", "overt"], answer: "implied" },
  { id: "b2v19", prompt: "The study ____ a significant correlation between diet and health.", options: ["demonstrated", "demonstrate", "demonstrating", "demonstrates"], answer: "demonstrated" },
  { id: "b2v20", prompt: "He approached the problem in a very ____ manner.", options: ["systematic", "systematize", "systematically", "system"], answer: "systematic" },
  { id: "b2v21", prompt: "The novel's themes ____ issues of identity and memory.", options: ["address", "add", "adapt", "advise"], answer: "address" },
  { id: "b2v22", prompt: "She ____ to the conclusion that the plan would fail.", options: ["came", "came up", "come", "comes"], answer: "came" },
  { id: "b2v23", prompt: "The manager issued a ____ warning about safety standards.", options: ["stern", "sternly", "sterns", "sterne"], answer: "stern" },
  { id: "b2v24", prompt: "The scientist's findings ____ earlier research.", options: ["corroborate", "correlate", "corrode", "consolidate"], answer: "corroborate" },
  { id: "b2v25", prompt: "Choose the word closest in meaning to 'alleviate':", options: ["relieve", "worsen", "announce", "allocate"], answer: "relieve" },
  { id: "b2v26", prompt: "The government plans to ____ measures to reduce pollution.", options: ["implement", "implicate", "improvise", "impose"], answer: "implement" },
  { id: "b2v27", prompt: "The report offers a ____ overview of the current situation.", options: ["comprehensive", "compassionate", "compromised", "complicated"], answer: "comprehensive" },
  { id: "b2v28", prompt: "Choose the correct collocation: to ____ responsibility.", options: ["assume", "take", "give", "make"], answer: "assume" },
  { id: "b2v29", prompt: "Her findings have ____ implications for policy makers.", options: ["far-reaching", "farther", "further", "faint"], answer: "far-reaching" },
  { id: "b2v30", prompt: "He ____ the evidence before making a public statement.", options: ["scrutinized", "secured", "scattered", "scripted"], answer: "scrutinized" },
  { id: "b2v31", prompt: "Choose the word closest in meaning to 'ambivalent':", options: ["uncertain", "certain", "decisive", "clear"], answer: "uncertain" },
  { id: "b2v32", prompt: "The company needs to ____ its marketing strategy.", options: ["revamp", "revive", "review", "revisit"], answer: "revamp" },
  { id: "b2v33", prompt: "She ____ the necessary funds to launch the project.", options: ["secured", "sourced", "saved", "sank"], answer: "secured" },
  { id: "b2v34", prompt: "He objected ____ the decision.", options: ["to", "against", "at", "about"], answer: "to" },
  { id: "b2v35", prompt: "The analysis was ____ on a large dataset.", options: ["based", "built", "born", "biased"], answer: "based" },
  { id: "b2v36", prompt: "She has an ____ ability to spot errors in reports.", options: ["uncanny", "uncommon", "untidy", "unaware"], answer: "uncanny" },
  { id: "b2v37", prompt: "Choose the word closest in meaning to 'ephemeral':", options: ["short-lived", "eternal", "heavy", "empty"], answer: "short-lived" },
  { id: "b2v38", prompt: "The committee reached a ____ after hours of debate.", options: ["consensus", "contest", "consent", "consequence"], answer: "consensus" },
  { id: "b2v39", prompt: "He was ____ to admit his mistake.", options: ["reluctant", "quick", "eager", "proud"], answer: "reluctant" },
  { id: "b2v40", prompt: "The proposal failed to ____ widespread support.", options: ["garner", "garnish", "gather", "grant"], answer: "garner" }
];

const B2_GRAMMAR = [
  { id: "b2g1", prompt: "Had I known about the delay, I ____ earlier.", options: ["would have left", "will have left", "left", "would leave"], answer: "would have left" },
  { id: "b2g2", prompt: "She insisted that he ____ present at the meeting.", options: ["be", "is", "was", "being"], answer: "be" },
  { id: "b2g3", prompt: "By next month they ____ the bridge.", options: ["will have completed", "will complete", "have completed", "completed"], answer: "will have completed" },
  { id: "b2g4", prompt: "No sooner ____ the train when it started to rain.", options: ["had I boarded", "I had boarded", "did I board", "had I been boarding"], answer: "had I boarded" },
  { id: "b2g5", prompt: "She can't have ____ the message; she was nowhere near the office.", options: ["sent", "send", "sending", "sends"], answer: "sent" },
  { id: "b2g6", prompt: "The report ____ to be inaccurate by the committee.", options: ["was found", "found", "was finding", "is finding"], answer: "was found" },
  { id: "b2g7", prompt: "If he ____ harder, he might have succeeded.", options: ["had worked", "worked", "works", "would work"], answer: "had worked" },
  { id: "b2g8", prompt: "She ____ for three hours when she finally finished the task.", options: ["had been working", "worked", "has been working", "will have been working"], answer: "had been working" },
  { id: "b2g9", prompt: "He said he ____ to call me later.", options: ["would", "will", "did", "has"], answer: "would" },
  { id: "b2g10", prompt: "The document ____ by five different reviewers before publication.", options: ["was reviewed", "reviewed", "has reviewed", "is reviewing"], answer: "was reviewed" },
  { id: "b2g11", prompt: "Were I in your position, I ____ accept the offer.", options: ["would", "will", "should", "might"], answer: "would" },
  { id: "b2g12", prompt: "She ____ to have finished the work already.", options: ["seems", "seemed", "seem", "seeming"], answer: "seems" },
  { id: "b2g13", prompt: "The agreement requires that each party ____ their obligations.", options: ["fulfil", "fulfils", "fulfilling", "fulfilled"], answer: "fulfil" },
  { id: "b2g14", prompt: "Hardly ____ she entered the room than the phone rang.", options: ["had", "have", "has", "having"], answer: "had" },
  { id: "b2g15", prompt: "They demanded that the report ____ immediately.", options: ["be revised", "is revised", "was revised", "revises"], answer: "be revised" },
  { id: "b2g16", prompt: "I wish I ____ more time to prepare.", options: ["had", "have", "will have", "had had"], answer: "had" },
  { id: "b2g17", prompt: "He ____ to have submitted the application yesterday.", options: ["claimed", "claims", "claim", "claiming"], answer: "claimed" },
  { id: "b2g18", prompt: "The building is said ____ haunted.", options: ["to be", "be", "being", "been"], answer: "to be" },
  { id: "b2g19", prompt: "If only she ____ earlier, we could have helped.", options: ["had told", "told", "has told", "would tell"], answer: "had told" },
  { id: "b2g20", prompt: "The committee will not meet until the chair ____ present.", options: ["is", "was", "be", "has been"], answer: "is" },
  { id: "b2g21", prompt: "By the time you arrive, I ____ the documents.", options: ["will have prepared", "will prepare", "have prepared", "prepared"], answer: "will have prepared" },
  { id: "b2g22", prompt: "It was not until later that we ____ the truth.", options: ["discovered", "discover", "discovering", "have discovered"], answer: "discovered" },
  { id: "b2g23", prompt: "The manager, along with his team, ____ attending the conference.", options: ["is", "are", "were", "have"], answer: "is" },
  { id: "b2g24", prompt: "She looks as if she ____ in a lot of trouble.", options: ["were", "was", "is", "had"], answer: "were" },
  { id: "b2g25", prompt: "No account ____ for the missing funds was ever found.", options: ["could be made", "can be made", "could made", "was made"], answer: "could be made" },
  { id: "b2g26", prompt: "He ____ to speak at the conference if invited.", options: ["would be willing", "will be willing", "is willing", "was willing"], answer: "would be willing" },
  { id: "b2g27", prompt: "Little did I know ____ would happen next.", options: ["what", "that", "which", "who"], answer: "what" },
  { id: "b2g28", prompt: "She ____ in research for several years before joining academia.", options: ["had been working", "has been working", "worked", "will have been working"], answer: "had been working" },
  { id: "b2g29", prompt: "The proposal, which ____ by many experts, was finally accepted.", options: ["was supported", "supported", "has supported", "is supporting"], answer: "was supported" },
  { id: "b2g30", prompt: "She ____ to have left before the meeting started.", options: ["appears", "appeared", "appear", "appearing"], answer: "appears" },
  { id: "b2g31", prompt: "Only after the report ____ did they realize the error.", options: ["had been filed", "was filed", "had filed", "filed"], answer: "had been filed" },
  { id: "b2g32", prompt: "If I ____ you, I would consider the offer carefully.", options: ["were", "am", "had been", "was"], answer: "were" },
  { id: "b2g33", prompt: "The judge ordered that the documents ____ sealed.", options: ["be", "are", "were", "been"], answer: "be" },
  { id: "b2g34", prompt: "It ____ that the experiment was flawed.", options: ["became apparent", "becomes apparent", "was becoming apparent", "becoming apparent"], answer: "became apparent" },
  { id: "b2g35", prompt: "He ____ his resignation after the board meeting.", options: ["tendered", "tended", "tended to", "tentered"], answer: "tendered" },
  { id: "b2g36", prompt: "Were it not for your help, I ____ finished the project.", options: ["wouldn't have", "won't have", "wouldn't", "didn't have"], answer: "wouldn't have" },
  { id: "b2g37", prompt: "She demanded to know ____ the report had been completed.", options: ["whether", "if", "that", "what"], answer: "whether" },
  { id: "b2g38", prompt: "The new policy seeks to ensure that standards ____ maintained.", options: ["are", "is", "be", "were"], answer: "are" },
  { id: "b2g39", prompt: "Seldom ____ he seen such dedication in a team.", options: ["have", "has", "had", "having"], answer: "have" },
  { id: "b2g40", prompt: "By that time next year, she ____ at the company for a decade.", options: ["will have worked", "will work", "has worked", "worked"], answer: "will have worked" }
];

// --------------------
// Utilities
// --------------------
function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function exportJSON(data, filename = "exam_results.json") {
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

function exportCSV(exam, answers, filename = "exam_results.csv") {
  const headers = ["Question", "A", "B", "C", "D", "Answer", "UserAnswer", "Correct"];
  const rows = exam.map((q, i) => [
    `"${q.prompt.replace(/"/g, '""') }"`,
    `"${q.options[0]}"`,
    `"${q.options[1]}"`,
    `"${q.options[2]}"`,
    `"${q.options[3]}"`,
    `"${q.answer}"`,
    `"${answers[q.id] ?? ""}"`,
    `"${answers[q.id] === q.answer ? "1" : "0"}"`
  ].join(","));
  const csv = [headers.join(","), ...rows].join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

// --------------------
// Main App
// --------------------
export default function ExamApp() {
  const [level, setLevel] = useState("B1");
  const [category, setCategory] = useState("Vocabulary");
  const [items, setItems] = useState([]);
  const [answers, setAnswers] = useState({});
  const [current, setCurrent] = useState(0);
  const [started, setStarted] = useState(false);
  const [timeLeft, setTimeLeft] = useState(0);
  const [timeLimitMinutes, setTimeLimitMinutes] = useState(30);
  const [history, setHistory] = useState(() => JSON.parse(localStorage.getItem("exam_history") || "[]"));

  const EXAM_LENGTH = 40; // 40 questions per exam

  useEffect(() => {
    let t; 
    if (started && timeLeft > 0) {
      t = setInterval(() => setTimeLeft((s) => s - 1), 1000);
    }
    if (!started || timeLeft <= 0) {
      clearInterval(t);
    }
    if (timeLeft === 0 && started) {
      // auto submit if time runs out
      handleFinish();
    }
    return () => clearInterval(t);
  }, [started, timeLeft]);

  function buildPool() {
    if (level === "B1" && category === "Vocabulary") return B1_VOCAB;
    if (level === "B1" && category === "Grammar") return B1_GRAMMAR;
    if (level === "B2" && category === "Vocabulary") return B2_VOCAB;
    if (level === "B2" && category === "Grammar") return B2_GRAMMAR;
    return [];
  }

  function startExam() {
    const pool = buildPool();
    if (!pool.length) return alert("No questions in the selected pool.");
    const picked = shuffle(pool).slice(0, EXAM_LENGTH).map((q) => ({ ...q }));
    setItems(picked);
    setAnswers({});
    setCurrent(0);
    setStarted(true);
    setTimeLeft(timeLimitMinutes * 60);
  }

  function handlePick(qid, opt) {
    setAnswers((prev) => ({ ...prev, [qid]: opt }));
  }

  function handlePrev() { setCurrent((c) => Math.max(0, c - 1)); }
  function handleNext() { setCurrent((c) => Math.min(items.length - 1, c + 1)); }

  function computeResult(itemsLocal = items, answersLocal = answers) {
    const total = itemsLocal.length;
    const correct = itemsLocal.reduce((acc, q) => (answersLocal[q.id] === q.answer ? acc + 1 : acc), 0);
    const percent = total ? Math.round((correct / total) * 100) : 0;
    return { correct, total, percent };
  }

  function handleFinish() {
    setStarted(false);
    const results = computeResult();
    const record = { date: new Date().toISOString(), level, category, results, answers, items };
    const newHist = [record, ...history].slice(0, 50);
    setHistory(newHist);
    localStorage.setItem("exam_history", JSON.stringify(newHist));
  }

  function handleRestart() {
    setItems([]);
    setAnswers({});
    setCurrent(0);
    setStarted(false);
  }

  return (
    <div className="min-h-screen bg-slate-50 p-6">
      <div className="mx-auto max-w-4xl">
        <header className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl font-bold">Gamze Suiçmez English Test</h1>
            <p className="text-slate-600">B1–B2 practice: Vocabulary & Grammar (40 questions)</p>
          </div>
          <div className="text-sm text-slate-600">{started ? `Time left: ${Math.floor(timeLeft/60)}:${String(timeLeft%60).padStart(2,'0')}` : "Not started"}</div>
        </header>

        {!started && items.length === 0 && (
          <Card className="p-4 mb-6">
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm text-slate-600">Level</label>
                  <select value={level} onChange={(e) => setLevel(e.target.value)} className="w-full p-2 border rounded mt-1">
                    <option value="B1">B1</option>
                    <option value="B2">B2</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm text-slate-600">Category</label>
                  <select value={category} onChange={(e) => setCategory(e.target.value)} className="w-full p-2 border rounded mt-1">
                    <option value="Vocabulary">Vocabulary</option>
                    <option value="Grammar">Grammar</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm text-slate-600">Time limit (minutes)</label>
                  <input type="number" min={5} value={timeLimitMinutes} onChange={(e) => setTimeLimitMinutes(Math.max(1, Number(e.target.value) || 30))} className="w-full p-2 border rounded mt-1" />
                </div>
              </div>

              <div className="mt-4 flex gap-2">
                <Button onClick={startExam}>Start Exam (40)</Button>
                <Button onClick={() => { setItems([]); setAnswers({}); localStorage.removeItem('exam_history'); setHistory([]); }} variant="outline">Reset History</Button>
              </div>
            </CardContent>
          </Card>
        )}

        {started && items.length > 0 && (
          <div>
            <QuizView
              items={items}
              current={current}
              answers={answers}
              onPick={handlePick}
              onPrev={handlePrev}
              onNext={handleNext}
              onSubmit={handleFinish}
            />
          </div>
        )}

        {!started && items.length > 0 && (
          <div>
            <ResultView score={computeResult(items, answers)} items={items} answers={answers} onRestart={handleRestart} onExport={() => exportJSON({ items, answers, meta: { level, category } })} onExportCSV={() => exportCSV(items, answers)} />
          </div>
        )}

        <section className="mt-8">
          <h2 className="text-lg font-semibold mb-2">History</h2>
          {history.length === 0 ? <div className="text-slate-600">No previous exams</div> : (
            <ul className="space-y-2">
              {history.map((h, i) => (
                <li key={i} className="border p-3 rounded flex justify-between items-center">
                  <div>
                    <div className="font-semibold">{h.level} - {h.category}</div>
                    <div className="text-sm text-slate-600">{new Date(h.date).toLocaleString()} — {h.results.correct}/{h.results.total} ({h.results.percent}%)</div>
                  </div>
                  <div className="flex gap-2">
                    <Button onClick={() => exportJSON(h, `history_${i}.json`)} variant="outline">Export</Button>
                    <Button onClick={() => { setItems(h.items); setAnswers(h.answers); setStarted(false); }} variant="outline">Review</Button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>

      </div>
    </div>
  );
}

// --------------------
// QuizView and ResultView components
// --------------------
function QuizView({ items, current, answers, onPick, onPrev, onNext, onSubmit }) {
  const item = items[current];
  const picked = answers[item.id];
  const last = current === items.length - 1;
  const progress = Math.round(((current + 1) / items.length) * 100);

  return (
    <div>
      <div className="mb-4 flex items-center gap-3">
        <Progress value={progress} />
        <div className="text-sm text-slate-600">{current + 1}/{items.length}</div>
      </div>

      <Card className="mb-4">
        <CardContent>
          <div className="text-lg font-medium mb-3">
            <Badge className="mr-2">{item.id.startsWith('b1v')||item.id.startsWith('b2v') ? 'Vocabulary' : 'Grammar'}</Badge>
            {item.prompt}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {item.options.map((opt, idx) => (
              <button key={idx} onClick={() => onPick(item.id, opt)} className={`text-left p-3 border rounded ${picked === opt ? 'bg-blue-100' : ''}`}>
                <strong className="mr-2">{String.fromCharCode(65 + idx)}.</strong>{opt}
              </button>
            ))}
          </div>

          <div className="mt-4 flex items-center justify-between">
            <div className="flex gap-2">
              <Button onClick={onPrev} disabled={current === 0} variant="outline">Back</Button>
              <Button onClick={onNext} disabled={last} variant="outline">Next</Button>
            </div>
            <div>
              {!last ? (
                <Button onClick={onNext} disabled={!picked}>Continue</Button>
              ) : (
                <Button onClick={onSubmit} disabled={!picked}>Finish</Button>
              )}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function ResultView({ score, items, answers, onRestart, onExport, onExportCSV }) {
  return (
    <div>
      <Card className="mb-4">
        <CardContent>
          <div className="text-xl font-bold">Result</div>
          <div className="mt-2">Score: {score.correct}/{score.total} ({score.percent}%)</div>
          <div className="mt-2">
            {score.percent >= 75 ? (
              <div className="text-emerald-600 font-semibold">🎉 Tebrikler! RSBL mezunu olabilir misiniz?</div>
            ) : (
              <div className="text-rose-600 font-semibold">📖 RSBL Hazırlık okumanı öneririm.</div>
            )}
          </div>

          <div className="mt-4 flex gap-2">
            <Button onClick={onExport}>Export JSON</Button>
            <Button onClick={onExportCSV} variant="outline">Export CSV</Button>
            <Button onClick={onRestart} variant="outline">Restart</Button>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent>
          <div className="divide-y">
            {items.map((it, i) => {
              const picked = answers[it.id];
              const ok = picked === it.answer;
              return (
                <div key={it.id} className="py-3">
                  <div className="flex justify-between items-center">
                    <div><strong>{i + 1}.</strong> {it.prompt}</div>
                    <div>{ok ? '✅' : '❌'}</div>
                  </div>
                  <div className="text-sm text-slate-600 mt-1">Your answer: {picked ?? '—'} — Correct: {it.answer}</div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

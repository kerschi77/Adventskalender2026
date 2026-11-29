// =========================
// 1) HIER PERSONALISIEREN
// =========================

const CONFIG = {
  partnerName: "Vera",
  yourName: "Martin",
  year: 2026,

  // Zum Testen true setzen. Dann sind alle 24 Türchen offen.
  // Vor der Veröffentlichung auf false setzen.
  testMode: false,

  // Endgegner-Code
  finalCode: "2412"
};


// =========================
// 2) INHALTE DER 24 TÜRCHEN
// =========================

const DOORS = [
  {
    day: 1,
    title: "Die offizielle Weihnachtsverordnung",
    type: "write",

    intro:
      "Du wurdest mit sofortiger Wirkung zur obersten Weihnachtsbehörde unseres Haushalts ernannt. Die Dekoration untersteht dir ohnehin bereits. Heute geht es deshalb um die wirklich wichtigen Fragen.",

    question:
      "Erlasse drei verbindliche Regeln für unseren Dezember. Zum Beispiel zu Weihnachtsfilmen, Keksen, Ausschlafen, Essen oder zulässiger Weihnachtsmusik.",

    placeholder:
      "§ 1: ...\n§ 2: ...\n§ 3: ...",

    success:
      "Gespeichert ✓ Die drei Paragraphen sind heute Abend Martin persönlich vorzutragen. Erst nach der offiziellen Verkündung entfalten sie ihre volle Rechtswirkung."
  },

  {
    day: 2,
    title: "Der Weihnachts-Gerichtshof",
    type: "write",

    intro:
      "Angeklagt ist das Lied „Last Christmas“. Tatvorwurf: vorsätzliche und wiederholte Beschallung der Bevölkerung seit 1984.",

    question:
      "Fälle dein Urteil: schuldig oder nicht schuldig? Begründe die Entscheidung in zwei bis drei möglichst richterlich klingenden Sätzen.",

    placeholder:
      "Im Namen des Weihnachtsvolkes ergeht folgendes Urteil ...",

    success:
      "Urteil gespeichert ✓ Die offizielle Urteilsverkündung findet heute Abend vor Martin statt. Ein unnötig strenger Tonfall wird ausdrücklich empfohlen."
  },

  {
    day: 3,
    title: "Die unnötige Präsentation",
    type: "task",

    intro:
      "Nimm eine gewöhnliche Christbaumkugel. Heute ist sie kein Dekorationsgegenstand, sondern ein revolutionäres Hightech-Produkt.",

    question:
      "Bereite für heute Abend einen 60-Sekunden-Pitch vor. Pflichtbestandteile: Produktname, drei innovative Features, übertriebener Preis und ein vollkommen unrealistisches Kundenversprechen.",

    button:
      "Pitch für heute Abend vormerken",

    success:
      "Investorenrunde vorgemerkt ✓ Der vollständige Pitch ist heute Abend live vor Martin zu halten. PowerPoint ist nicht erforderlich, übertriebene Gestik dagegen schon."
  },

  {
    day: 4,
    title: "Die Reklamationsabteilung",
    type: "write",

    intro:
      "Der Dezember weist mehrere bekannte Qualitätsmängel auf: zu dunkel, zu kalt und eindeutig zu wenig Feiertage.",

    question:
      "Verfasse eine offizielle Beschwerde an den Weihnachtsmann. Geschenke dürfen nicht erwähnt werden. Stelle außerdem mindestens eine absurd konkrete Forderung.",

    placeholder:
      "Sehr geehrter Herr Weihnachtsmann,\n\nhiermit reklamiere ich ...",

    success:
      "Reklamation gespeichert ✓ Die Beschwerde ist heute Abend Martin als inoffiziellem Vertreter des Weihnachtsmanns vorzulesen. Martin besitzt keinerlei Entscheidungsbefugnis."
  },

  {
    day: 5,
    title: "Bedienungsanleitung für Martin",
    type: "write",

    intro:
      "Das Produkt „Martin“ wurde offenbar ohne ausreichende Dokumentation ausgeliefert. Dieser Zustand ist nicht länger tragbar.",

    question:
      "Erstelle eine kurze Bedienungsanleitung mit Energieversorgung, Warnhinweis, bekanntem Fehler, Neustart-Anleitung und Wartungshinweis.",

    placeholder:
      "ENERGIEVERSORGUNG:\n\nWARNUNG:\n\nBEKANNTER FEHLER:\n\nNEUSTART:\n\nWARTUNG:",

    success:
      "Dokumentation gespeichert ✓ Die Bedienungsanleitung ist heute Abend dem betroffenen Gerät persönlich vorzulesen. Mit technischen Rückfragen und beleidigtem Schweigen ist zu rechnen."
  },

  {
    day: 6,
    title: "Stiftung Weihnachtstest",
    type: "write",

    intro:
      "Besorge dir einen Weihnachtskeks, Lebkuchen oder ein vergleichbares Testobjekt. Der folgende Produkttest ist vollständig unabhängig, sofern man Hunger nicht als Interessenkonflikt betrachtet.",

    question:
      "Bewerte Geschmack, Aussehen, Preis-Leistung und Weihnachtsfaktor jeweils von 1 bis 10. Vergib anschließend eine schonungslos ehrliche Gesamtnote.",

    placeholder:
      "TESTOBJEKT:\nGeschmack: __/10\nAussehen: __/10\nPreis-Leistung: __/10\nWeihnachtsfaktor: __/10\nGesamtnote:",

    success:
      "Testergebnis gespeichert ✓ Das Ergebnis ist heute Abend der Öffentlichkeit, vertreten durch Martin, bekanntzugeben. Verbleibende Testprodukte dürfen dabei vernichtet werden."
  },

  {
    day: 7,
    title: "Der Krisenstab",
    type: "write",

    intro:
      "Krisenlage am 24. Dezember, 17:43 Uhr: Das Essen ist noch nicht fertig. Ein Geschenk ist nicht eingepackt. Das Sofa ist sehr bequem. Martin sagt: „Wir haben genug Zeit.“",

    question:
      "Bringe die vier Probleme in die richtige Bearbeitungsreihenfolge und formuliere eine kurze Dienstanweisung für Martin.",

    placeholder:
      "Priorität 1:\nPriorität 2:\nPriorität 3:\nPriorität 4:\n\nDienstanweisung an Martin:",

    success:
      "Krisenplan gespeichert ✓ Der Plan und insbesondere die Dienstanweisung sind heute Abend Martin persönlich mitzuteilen. Diskussionen über Zuständigkeiten werden nicht akzeptiert."
  },

  {
    day: 8,
    title: "Die Weihnachts-Verschwörung",
    type: "write",

    intro:
      "Die Begriffe Nordpol, Amazon und Rentiere stehen offensichtlich miteinander in Verbindung. Die Öffentlichkeit darf nur noch erfahren, wie genau.",

    question:
      "Entwickle eine Verschwörungstheorie. Sie braucht einen Drahtzieher, ein Motiv und eine Methode zur Vertuschung.",

    placeholder:
      "Drahtzieher:\nMotiv:\nVertuschungsmethode:\n\nDie ganze Wahrheit:",

    success:
      "Verschwörung gespeichert ✓ Die vollständige Theorie ist heute Abend Martin mit absoluter Überzeugung vorzutragen. Lachen gilt als Verlust der Glaubwürdigkeit."
  },

  {
    day: 9,
    title: "Die Marketingabteilung",
    type: "write",

    intro:
      "Das Produkt „Lametta“ klingt altmodisch und günstig. Es braucht dringend ein überteuertes Premium-Rebranding.",

    question:
      "Erfinde einen englisch klingenden Produktnamen, einen Werbeslogan, eine Zielgruppe und einen vollkommen überzogenen Verkaufspreis.",

    placeholder:
      "Premium-Produktname:\nWerbeslogan:\nZielgruppe:\nVerkaufspreis:",

    success:
      "Rebranding gespeichert ✓ Das neue Premium-Produkt ist heute Abend Martin vorzustellen. Der Preis muss verteidigt werden, als hättest du persönlich drei Jahre daran geforscht."
  },

  {
    day: 10,
    title: "Das Bewerbungsgespräch",
    type: "write",

    intro:
      "Am Nordpol ist die Stelle als leitende Chef-Elfe frei geworden. Gegen dich liegen bislang keine schwerwiegenden personalrechtlichen Bedenken vor.",

    question:
      "Beantworte die Fragen: Wo siehst du dich in fünf Weihnachten? Wie löst du Konflikte zwischen Rentieren? Was ist deine größte Schwäche? Entscheide danach selbst, ob du eingestellt wirst.",

    placeholder:
      "In fünf Weihnachten:\n\nKonflikte zwischen Rentieren:\n\nMeine größte Schwäche:\n\nENTSCHEIDUNG: EINGESTELLT / ABGELEHNT",

    success:
      "Bewerbung gespeichert ✓ Die Ergebnisse sind heute Abend der Personalabteilung Martin vorzulegen. Die Personalabteilung ist weder vorbereitet noch qualifiziert."
  },

  {
    day: 11,
    title: "Die offizielle Weihnachtsrangliste",
    type: "write",

    intro:
      "Nicht alle Weihnachtsbestandteile sind gleich wichtig. Manche sind unverzichtbar. Andere wurden vermutlich nur von der Weihnachtsindustrie erfunden.",

    question:
      "Sortiere diese Dinge von Platz 1 bis 6: gutes Essen, Weihnachtsfilm, Familie, Ausschlafen, gemeinsame Zeit und Weihnachtsmusik.",

    placeholder:
      "1.\n2.\n3.\n4.\n5.\n6.",

    success:
      "Rangliste gespeichert ✓ Die endgültige Reihenfolge ist heute Abend Martin zu präsentieren. Insbesondere die letzten beiden Plätze sind schonungslos zu begründen."
  },

  {
    day: 12,
    title: "Halbzeit. Das Mitarbeitergespräch.",
    type: "write",

    intro:
      "Zwölf Türchen sind geschafft. Es ist Zeit für ein formelles Mitarbeitergespräch in der Abteilung Weihnachten.",

    question:
      "Nenne deinen größten bisherigen Erfolg, dein Verbesserungspotenzial und ein realistisches Ziel bis zum 24. Dezember.",

    placeholder:
      "Größter Erfolg:\n\nVerbesserungspotenzial:\n\nZiel bis 24. Dezember:",

    success:
      "Mitarbeitergespräch gespeichert ✓ Die Ergebnisse sind heute Abend mit Martin zu besprechen. Eine Gehaltserhöhung ist mangels Gehaltsstruktur ausgeschlossen."
  },

  {
    day: 13,
    title: "Die Budgetverhandlung",
    type: "write",

    intro:
      "Dir stehen exakt 100 imaginäre Weihnachts-Euro zur Verfügung. Leider ist auch imaginäres Geld begrenzt.",

    question:
      "Verteile das Budget auf gutes Essen, gemeinsamen Ausflug, Filmabend, Faulenzen, Familie und unnötigen Luxus. Die Summe muss exakt 100 Euro ergeben.",

    placeholder:
      "Gutes Essen: __ €\nGemeinsamer Ausflug: __ €\nFilmabend: __ €\nFaulenzen: __ €\nFamilie: __ €\nUnnötiger Luxus: __ €\n\nSUMME: 100 €",

    success:
      "Haushaltsplan gespeichert ✓ Das Budget ist heute Abend dem Finanzministerium Martin vorzulegen. Jede auffällige Position ist mit maximaler Selbstsicherheit zu verteidigen."
  },

  {
    day: 14,
    title: "Das Weihnachtsministerium",
    type: "write",

    intro:
      "Du wurdest zur Bundesministerin für Weihnachten und sonstigen Dezemberwahnsinn ernannt.",

    question:
      "Schaffe ein Weihnachtsproblem per Gesetz ab. Gib dem Gesetz einen offiziellen Namen und bestimme eine angemessen absurde Strafe bei Verstoß.",

    placeholder:
      "Abgeschafftes Problem:\n\nName des Gesetzes:\n\nStrafe bei Verstoß:",

    success:
      "Gesetz gespeichert ✓ Das neue Gesetz ist heute Abend feierlich zu verkünden. Martin übernimmt wider Willen die Rolle der uninformierten Bevölkerung."
  },

  {
    day: 15,
    title: "Die Beziehungspressekonferenz",
    type: "write",

    intro:
      "Die Öffentlichkeit verlangt Antworten zur bisherigen Zusammenarbeit mit Martin. Bitte bewahre trotz des enormen medialen Drucks die Fassung.",

    question:
      "Beantworte drei Fragen: Wie bewertest du die Zusammenarbeit? Wo besteht Verbesserungspotenzial? Kannst du Gerüchte bestätigen, wonach Martin gelegentlich recht hat?",

    placeholder:
      "Bewertung der Zusammenarbeit:\n\nVerbesserungspotenzial:\n\nZu den Gerüchten über Martin:",

    success:
      "Antworten gespeichert ✓ Die Pressekonferenz findet heute Abend live vor Martin statt. Kritische Nachfragen sind aufgrund mangelnder Pressefreiheit nicht vorgesehen."
  },

  {
    day: 16,
    title: "Die offizielle Produktbewertung",
    type: "write",

    intro:
      "Du hast das Produkt „Martin“ inzwischen ausführlich getestet. Andere Interessenten verlangen eine ehrliche Onlinebewertung.",

    question:
      "Vergib einen bis fünf Sterne. Nenne einen positiven Punkt, einen bekannten Mangel und entscheide: Würdest du das Produkt erneut kaufen?",

    placeholder:
      "Sterne: __/5\n\nPositiv:\n\nBekannter Mangel:\n\nWürde ich wieder kaufen: Ja / Nein / Nur im Angebot",

    success:
      "Bewertung gespeichert ✓ Die vollständige Produktbewertung ist heute Abend dem Hersteller persönlich mitzuteilen. Die Rückgabefrist bleibt unabhängig vom Ergebnis abgelaufen."
  },

  {
    day: 17,
    title: "Die völlig übertriebene Pressemitteilung",
    type: "write",

    intro:
      "Ausgangslage: Wir haben gemeinsam einen Weihnachtsfilm geschaut. Ein banaler Vorgang, der dringend übertrieben werden muss.",

    question:
      "Schreibe eine dramatische Überschrift, ein Expertenzitat und einen Satz über die weitreichenden Folgen für die Bevölkerung.",

    placeholder:
      "EILMELDUNG:\n\nExpertenzitat:\n\nFolgen für die Bevölkerung:",

    success:
      "Pressemitteilung gespeichert ✓ Die Meldung ist heute Abend mit angemessen dramatischer Stimme zu verlesen. Martin spielt die internationale Öffentlichkeit."
  },

  {
    day: 18,
    title: "Die große Entscheidung",
    type: "write",

    intro:
      "Eine Entscheidung ohne gute Lösung. Demokratische Grundrechte können heute leider nicht berücksichtigt werden.",

    question:
      "Wähle: Nie wieder Weihnachtskekse oder ab dem 1. Dezember ausschließlich Weihnachtsmusik? Begründe, warum du dich für das kleinere persönliche Unglück entschieden hast.",

    placeholder:
      "Meine Entscheidung:\n\nMeine bedauerliche Begründung:",

    success:
      "Entscheidung gespeichert ✓ Die Entscheidung und ihre bedauerliche Begründung sind heute Abend Martin mitzuteilen. Eine Revision ist ausgeschlossen."
  },

  {
    day: 19,
    title: "Antrag auf vorübergehende Sonderrechte",
    type: "write",

    intro:
      "Antrag 19-B: Sonderrechte aufgrund außergewöhnlicher Produktionsleistung. Aktuelles Projekt: einen vollständigen Menschen herstellen. Projektstatus: laufend.",

    question:
      "Genehmige dir drei offizielle Sonderrechte für den Dezember. Zum Beispiel Snackversorgung, Sofa-Vorrang, spontanes Vetorecht oder das Recht auf Planänderungen ohne Begründung.",

    placeholder:
      "Sonderrecht 1:\n\nSonderrecht 2:\n\nSonderrecht 3:",

    success:
      "Antrag gespeichert ✓ Die drei Sonderrechte sind heute Abend der Geschäftsführung Martin offiziell zu verkünden. Es handelt sich ausdrücklich nicht um eine Verhandlung."
  },

  {
    day: 20,
    title: "Paartherapie für Weihnachtsgegenstände",
    type: "write",

    intro:
      "Der Weihnachtsbaum und die Lichterkette befinden sich in einer schweren Beziehungskrise. Die Lichterkette sagt: „Ich muss hier immer alles zum Leuchten bringen.“ Der Baum erwidert: „Und ich trage den gesamten Schmuck.“",

    question:
      "Übernimm die Paartherapie. Formuliere für beide Seiten jeweils einen Rat und anschließend einen gemeinsamen Kompromiss.",

    placeholder:
      "Rat an die Lichterkette:\n\nRat an den Weihnachtsbaum:\n\nGemeinsamer Kompromiss:",

    success:
      "Therapieergebnis gespeichert ✓ Der Lösungsvorschlag ist heute Abend Martin vorzustellen. Die betroffenen Weihnachtsgegenstände dürfen aus Datenschutzgründen schweigen."
  },

  {
    day: 21,
    title: "Die unnötige Weihnachts-Business-Idee",
    type: "write",

    intro:
      "Das Problem: Menschen müssen ihren alkoholfreien Punsch noch immer selbst umrühren. Dieser untragbare Zustand verlangt ein Start-up.",

    question:
      "Erfinde Firmenname, Produkt, Zielgruppe, Preis und eine Begründung, warum Investoren sofort einsteigen müssen.",

    placeholder:
      "Firmenname:\n\nProdukt:\n\nZielgruppe:\n\nPreis:\n\nWarum Investoren sofort einsteigen müssen:",

    success:
      "Businessplan gespeichert ✓ Das Start-up ist heute Abend einem äußerst skeptischen Investor namens Martin vorzustellen. Erwartet wird eine völlig übertriebene Unternehmensbewertung."
  },

  {
    day: 22,
    title: "Die große Weihnachts-Auktion",
    type: "write",

    intro:
      "Du besitzt 1.000 imaginäre Euro. Folgende Lose werden versteigert: Frühstück ans Sofa, Film aussuchen, gemeinsamer Ausflug, Lieblingsessen und ein Tag, an dem Martin jede Diskussion mit „Du hast recht“ beginnen muss.",

    question:
      "Verteile dein Budget. Die Summe muss genau 1.000 Euro ergeben. Eine strategische Investition wird empfohlen.",

    placeholder:
      "Frühstück ans Sofa: __ €\nFilm aussuchen: __ €\nGemeinsamer Ausflug: __ €\nLieblingsessen: __ €\n„Du hast recht“-Tag: __ €\n\nSUMME: 1.000 €",

    success:
      "Gebote gespeichert ✓ Die Auktionsergebnisse sind heute Abend Martin offenzulegen. Insbesondere der Wert des „Du hast recht“-Tages wird einer intensiven Prüfung unterzogen."
  },

  {
    day: 23,
    title: "Der Jahresrückblick, den niemand beauftragt hat",
    type: "write",

    intro:
      "Die hochkarätig besetzte Jury, bestehend ausschließlich aus dir, vergibt die wichtigsten Auszeichnungen des Jahres.",

    question:
      "Vergib Awards für unseren besten gemeinsamen Moment, den größten Fail, den dümmsten Lachanfall, das beste Essen, das schönste Abenteuer und den Moment, den wir unbedingt wiederholen sollten.",

    placeholder:
      "Bester gemeinsamer Moment:\n\nGrößter Fail:\n\nDümmster Lachanfall:\n\nBestes Essen:\n\nSchönstes Abenteuer:\n\nDas sollten wir wiederholen:",

    success:
      "Gewinner gespeichert ✓ Die offizielle Preisverleihung findet heute Abend statt. Martin muss anwesend sein und sämtliche Juryentscheidungen kommentarlos akzeptieren."
  },

  {
    day: 24,
    title: "Der Endgegner 🎅",
    type: "final",

    intro:
      "23 Tage lang hast du Vorschriften erlassen, Martin bewertet, Weihnachten reformiert und einen Menschen hergestellt. Eine letzte bürokratische Hürde bleibt.",

    question:
      "Der Abschlusscode besteht aus der Anzahl aller Türchen und dem Monat von Weihnachten. Gib beide Zahlen jeweils zweistellig und ohne Leerzeichen ein."
  }
];


// =========================
// 3) SPEICHER UND ELEMENTE
// =========================

const STORAGE_KEY = `advent-${CONFIG.year}-state`;

let state = loadState();

const calendar = document.querySelector("#calendar");
const dialog = document.querySelector("#doorDialog");
const dialogContent = document.querySelector("#dialogContent");
const dialogDay = document.querySelector("#dialogDay");

document.querySelector("#partnerNameTop").textContent =
  CONFIG.partnerName;

const resetBtn = document.querySelector("#resetBtn");

if (CONFIG.testMode) {

  // Reset-Button nur im Testmodus anzeigen
  resetBtn.style.display = "inline-block";

  resetBtn.addEventListener("click", () => {
    const confirmed = confirm(
      "Wirklich alles zurücksetzen? 24 Tage emotionaler Fortschritt wären weg."
    );

    if (!confirmed) {
      return;
    }

    localStorage.removeItem(STORAGE_KEY);
    state = loadState();
    renderCalendar();

    toast(
      "Fortschritt gelöscht. Weihnachten ist unbeeindruckt."
    );
  });

} else {

  // Im echten Adventskalender komplett ausblenden
  resetBtn.style.display = "none";

}


// =========================
// 4) SPEICHERFUNKTIONEN
// =========================

function loadState() {
  try {
    const savedState =
      localStorage.getItem(STORAGE_KEY);

    if (!savedState) {
      return {
        opened: [],
        answers: {},
        scores: {}
      };
    }

    const parsedState =
      JSON.parse(savedState);

    return {
      opened: Array.isArray(parsedState.opened)
        ? parsedState.opened
        : [],

      answers:
        parsedState.answers &&
        typeof parsedState.answers === "object"
          ? parsedState.answers
          : {},

      scores:
        parsedState.scores &&
        typeof parsedState.scores === "object"
          ? parsedState.scores
          : {}
    };
  } catch (error) {
    console.error(
      "Der gespeicherte Fortschritt konnte nicht gelesen werden:",
      error
    );

    return {
      opened: [],
      answers: {},
      scores: {}
    };
  }
}

function saveState() {
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(state)
  );
}


// =========================
// 5) FREISCHALTUNG
// =========================

function isUnlocked(day) {
  if (CONFIG.testMode) {
    return true;
  }

  const now = new Date();
  const currentYear = now.getFullYear();
  const currentMonth = now.getMonth();
  const currentDay = now.getDate();

  if (currentYear > CONFIG.year) {
    return true;
  }

  if (currentYear < CONFIG.year) {
    return false;
  }

  if (currentMonth < 11) {
    return false;
  }

  if (currentMonth > 11) {
    return true;
  }

  return currentDay >= day;
}


// =========================
// 6) KALENDER DARSTELLEN
// =========================

function renderCalendar() {
  calendar.innerHTML = "";

  let availableDoors = 0;

  DOORS.forEach(item => {
    const unlocked =
      isUnlocked(item.day);

    const opened =
      state.opened.includes(item.day);

    const completed =
      state.scores[item.day] === true;

    if (unlocked) {
      availableDoors += 1;
    }

    const button =
      document.createElement("button");

    button.type = "button";
    button.disabled = !unlocked;

    button.className = [
      "door",
      opened ? "opened" : "",
      completed ? "completed" : ""
    ]
      .filter(Boolean)
      .join(" ");

    button.setAttribute(
      "aria-label",
      unlocked
        ? `Türchen ${item.day}: ${item.title}`
        : `Türchen ${item.day} ist noch gesperrt`
    );

    let stateText = "gesperrt";

    if (completed) {
      stateText = "erledigt";
    } else if (opened) {
      stateText = "geöffnet";
    } else if (unlocked) {
      stateText = "bereit";
    }

    button.innerHTML = `
      <span class="door-state">
        ${escapeHtml(stateText)}
      </span>
    
      <span class="door-number">
        ${item.day}
      </span>
    
      <span class="door-title">
        ${
          unlocked
            ? escapeHtml(item.title)
            : "Noch Geduld"
        }
      </span>
    `;

    button.addEventListener(
      "click",
      () => openDoor(item)
    );

    calendar.appendChild(button);
  });

  const statusText =
    document.querySelector("#statusText");

  if (CONFIG.testMode) {
    statusText.textContent =
      "Testmodus aktiv. Zeit ist nur ein gesellschaftliches Konstrukt.";
  } else {
    statusText.textContent =
      `${availableDoors} von 24 Türchen sind heute geöffnet. ` +
      "Schummeln wäre technisch möglich, moralisch aber armselig.";
  }
}


// =========================
// 7) TÜRCHEN ÖFFNEN
// =========================

function openDoor(item) {
  if (!state.opened.includes(item.day)) {
    state.opened.push(item.day);
  }

  saveState();
  renderCalendar();

  dialogDay.textContent =
    `Türchen ${item.day}`;

  dialogContent.innerHTML =
    baseHeader(item) +
    renderInteraction(item);

  wireInteraction(item);

  dialog.showModal();
}

function baseHeader(item) {
  return `
    <p class="kicker">
      Nur für ${escapeHtml(CONFIG.partnerName)}
    </p>

    <h2 id="dialogTitle">
      ${escapeHtml(item.title)}
    </h2>

    <p>
      ${escapeHtml(item.intro)}
    </p>
  `;
}


// =========================
// 8) AUFGABEN DARSTELLEN
// =========================

function renderInteraction(item) {
  if (item.type === "final") {
    return renderFinal(item);
  }

  if (item.type === "task") {
    return renderTask(item);
  }

  return renderWriteTask(item);
}

function renderTask(item) {
  const completed =
    state.scores[item.day] === true;

  const buttonText = completed
    ? "Für heute Abend vorgemerkt ✓"
    : item.button;

  return `
    <div class="panel">
      <p class="question">
        ${escapeHtml(item.question)}
      </p>

      <button
        type="button"
        class="primary"
        id="taskDone"
      >
        ${escapeHtml(buttonText)}
      </button>

      <div
        id="result"
        aria-live="polite"
      ></div>
    </div>
  `;
}

function renderWriteTask(item) {
  const savedAnswer =
    state.answers[item.day] || "";

  const completed =
    state.scores[item.day] === true;

  const buttonText = completed
    ? "Antwort aktualisieren"
    : "Antwort speichern";

  return `
    <div class="panel">
      <p class="question">
        ${escapeHtml(item.question)}
      </p>

      <textarea
        id="answer"
        placeholder="${escapeHtml(
          item.placeholder || ""
        )}"
      >${escapeHtml(savedAnswer)}</textarea>

      <button
        type="button"
        class="primary"
        id="submitAnswer"
      >
        ${buttonText}
      </button>

      <div
        id="result"
        aria-live="polite"
      ></div>
    </div>
  `;
}


// =========================
// 9) INTERAKTIONEN
// =========================

function wireInteraction(item) {
  wireTaskInteraction(item);
  wireWriteInteraction(item);
  wireFinalInteraction();
}

function wireTaskInteraction(item) {
  const taskButton =
    document.querySelector("#taskDone");

  if (!taskButton) {
    return;
  }

  taskButton.addEventListener(
    "click",
    () => {
      state.scores[item.day] = true;

      saveState();
      renderCalendar();

      showResult(item.success);

      taskButton.textContent =
        "Für heute Abend vorgemerkt ✓";
    }
  );
}

function wireWriteInteraction(item) {
  const submitButton =
    document.querySelector("#submitAnswer");

  if (!submitButton) {
    return;
  }

  submitButton.addEventListener(
    "click",
    () => {
      const field =
        document.querySelector("#answer");

      const value =
        field.value.trim();

      if (!value) {
        showResult(
          "Eine leere Antwort? Kühn. Leider nicht ausreichend."
        );

        return;
      }

      state.answers[item.day] = value;
      state.scores[item.day] = true;

      saveState();
      renderCalendar();

      showResult(item.success);

      submitButton.textContent =
        "Gespeichert ✓";
    }
  );
}


// =========================
// 10) ENDBOSS
// =========================

function renderFinal(item) {
  return `
    <div class="panel">
      <p class="question">
        ${escapeHtml(item.question)}
      </p>

      <input
        id="finalCode"
        class="big-code"
        type="text"
        inputmode="numeric"
        maxlength="4"
        autocomplete="off"
        placeholder="_ _ _ _"
      >

      <button
        type="button"
        class="primary"
        id="finalSubmit"
      >
        Schloss öffnen
      </button>

      <div
        id="result"
        aria-live="polite"
      ></div>
    </div>
  `;
}

function wireFinalInteraction() {
  const finalButton =
    document.querySelector("#finalSubmit");

  if (!finalButton) {
    return;
  }

  finalButton.addEventListener(
    "click",
    () => {
      const code =
        document
          .querySelector("#finalCode")
          .value
          .trim();

      if (code !== CONFIG.finalCode) {
        showResult(
          "Nein. 23 Tage Vorbereitung und dann das. Versuch es noch einmal."
        );

        return;
      }

      state.scores[24] = true;

      saveState();
      renderCalendar();

      const result =
        document.querySelector("#result");

      result.innerHTML = `
        <div class="result">
          <strong>
            IDENTITÄT BESTÄTIGT.
          </strong>

          <br><br>

          Es ist tatsächlich die Person, die sich
          23 Tage lang freiwillig mit diesem
          Adventskalender beschäftigt hat.

          <br><br>

          Spaß beiseite.

          <br><br>

          Dieses Weihnachten sind wir eigentlich
          schon nicht mehr ganz zu zweit.

          <br><br>

          Und vermutlich wird es für lange Zeit
          das letzte Weihnachten sein, das noch
          so ruhig ist.

          <br><br>

          Ich freue mich auf das Chaos, das kommt.
          Aber vor allem darauf, es mit dir zu haben.

          <br><br>

          <strong>
            Frohe Weihnachten,
            ${escapeHtml(CONFIG.partnerName)} ❤️
          </strong>

          <br>

          ${escapeHtml(CONFIG.yourName)}
        </div>
      `;
    }
  );
}


// =========================
// 11) HILFSFUNKTIONEN
// =========================

function showResult(message) {
  const result =
    document.querySelector("#result");

  if (!result) {
    return;
  }

  const safeMessage =
    escapeHtml(message)
      .replace(/\n/g, "<br>");

  result.innerHTML = `
    <div class="result">
      ${safeMessage}
    </div>
  `;
}

function escapeHtml(value) {
  return String(value).replace(
    /[&<>'"]/g,
    character => {
      const replacements = {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        "'": "&#39;",
        '"': "&quot;"
      };

      return replacements[character];
    }
  );
}

function toast(message) {
  const template =
    document.querySelector("#toastTemplate");

  if (!template) {
    return;
  }

  const toastElement =
    template.content
      .firstElementChild
      .cloneNode(true);

  toastElement.textContent =
    message;

  document.body.appendChild(
    toastElement
  );

  setTimeout(
    () => toastElement.remove(),
    2600
  );
}


// =========================
// 12) APP STARTEN
// =========================

renderCalendar();

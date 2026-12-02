"use strict";

const translations = {
  de: {
    install: "Installieren",
    installDialogTitle: "App installieren",
    installDialogClose: "Verstanden",
    installFirefoxHint: "Firefox bietet je nach Version und Betriebssystem keinen automatischen Installationsknopf. Öffne das Firefox-Menü und suche nach „Als App installieren“ oder „Zu Startbildschirm hinzufügen“. Fehlt die Option, kann diese Firefox-Version PWA-Installationen nicht anbieten.",
    installOtherHint: "Öffne das Browser-Menü und suche nach „Zum Startbildschirm hinzufügen“, „App installieren“ oder „Seite hinzufügen“. Die genaue Bezeichnung hängt von Browser und Gerät ab.",
    names: "Namen",
    hardnessTab: "Mohs-Härte",
    propertiesTab: "Eigenschaften",
    startTab: "Start",
    quizTab: "Quiz",
    primaryNavigation: "Hauptnavigation",
    quickControls: "Schnelleinstellungen",
    openNavigation: "Menü öffnen",
    closeNavigation: "Menü schließen",
    retryOfflineImages: "Offline-Bilder laden",
    soundEnabled: "Töne bei Antworten, Menüs und Rundenenden",
    pageTitle: "Finde deinen nächsten Fund.",
    pageDescription: "Wähle dein Lernziel und starte eine Runde in deinem Tempo.",
    greetingMorning: "Guten Morgen",
    greetingDay: "Guten Tag",
    greetingEvening: "Guten Abend",
    modeTitle: "Übungsart",
    homeSpecimenLabel: "Dein nächster Fund",
    gemstoneCarousel: "Edelsteinbilder",
    carouselSlideLabel: "Bild {current} von {total}: {name}",
    learningPathToday: "Dein Lernpfad heute",
    learningPathSteps: "Üben · festigen · wiedererkennen",
    settingsTitle: "Einstellungen",
    photoPackTitle: "Zusatzbilder für Edelsteine",
    photoPackDescription: "Lade weitere Aufnahmen einmalig herunter. Danach sind sie auch offline verfügbar.",
    downloadPhotoPack: "Zusatzbilder laden",
    photoPackDownloading: "Zusatzbilder werden geladen …",
    photoPackChecking: "Offline-Zusatzbilder werden geprüft …",
    photoPackReady: "{count} Zusatzbilder sind offline verfügbar.",
    photoPackPartial: "{cached} von {total} Zusatzbildern gespeichert. Fehlende Bilder kannst du erneut laden.",
    photoPackNone: "Für dieses Bildpaket sind keine zusätzlichen Aufnahmen verfügbar.",
    photoPackError: "Das Bildpaket konnte nicht gespeichert werden. Prüfe deine Verbindung und versuche es erneut.",
    photoPackDownloaded: "Zusatzbilder geladen",
    usePhotoVariety: "Zusatzbilder beim Üben verwenden",
    photoPackProgress: "{cached} von {total} Zusatzbildern gespeichert",
    photoPackProgressLabel: "Zusatzbilder: {cached} von {total} gespeichert",
    photoPackCheckingProgress: "{completed} von {total} Zusatzbildern geprüft",
    streak: "Tage in Folge",
    due: "zur Wiederholung",
    reviewDue: "Fällige Steine wiederholen: {count}",
    specimen: "Stein",
    colorReading: "Farbprobe",
    difficult: "Schwieriger Stein",
    type: "Eintippen",
    typeDescription: "Antworte selbst – ohne vorgegebene Auswahl.",
    flashcard: "Karteikarte",
    flashcardDescription: "Rufe die Antwort aus dem Gedächtnis ab, decke sie auf und bewerte dich.",
    flashcardRevealPrompt: "Karte antippen, um die Antwort aufzudecken",
    flashcardAnswerSide: "Antwort",
    choice: "Auswahl",
    choiceDescription: "Erkenne die passende Antwort.",
    matching: "Zuordnen",
    matchingDescription: "Ordne Steine den passenden Namen, Bildern oder Angaben zu.",
    review: "Wiederholen",
    reviewDescription: "Wiederholung: zuerst fällige Lernkarten; ohne Fälligkeit wird ein Stein aus deinem Lernpfad gewählt.",
    timed: "60-Sekunden-Quiz",
    timedDescription: "Erkenne in 60 Sekunden so viele Steine wie möglich. Häufige Handelsware erscheint öfter; seltene Steine bleiben im Pool. Die Verfügbarkeitsstufen sind redaktionelle Einschätzungen, keine Marktstatistik.",
    timedStatusLabel: "Zeitquiz-Status",
    timedTimer: "Zeit {time}",
    timedScore: "Punkte {score}",
    timedTier: "Verfügbarkeit: {tier}",
    learningAreaPickerLabel: "Lernbereich auswählen: {area}",
    tierCommon: "häufig",
    tierOccasional: "gelegentlich",
    tierRare: "selten",
    timedResult: "{score} Punkte · {answered} Antworten",
    quizAnswerLabel: "Die Antwort ist:",
    quizNotQuite: "Nicht ganz.",
    timedReviewTitle: "Deine Antworten",
    timedReviewCorrect: "Richtig",
    timedReviewIncorrect: "Falsch",
    timedReviewUnanswered: "Nicht beantwortet",
    timedReviewAttempt: "Deine Antwort: {answer}",
    timedReviewImageAlt: "Bild von {name}",
    timedReviewBlankAnswer: "leere Eingabe",
    homeImageLoading: "Steinbild wird geladen …",
    loadingImageProgress: "Steinbild wird geladen",
    loadingDataProgress: "Steinsammlung wird geladen",
    loadingSensitivityProgress: "Werkstatttabelle wird geladen",
    loadingWorkshopProgress: "PDF-Werkstatttabelle wird geladen",
    offlineProgress: "Offline-Bilder werden gespeichert",
    updateProgress: "App-Aktualisierung wird geladen",
    updateProgressCount: "{completed} von {total} Aktualisierungsschritten abgeschlossen",
    importProgress: "Sicherung wird geladen",
    homeImageUnavailable: "Steinbild gerade nicht verfügbar.",
    next: "Nächster Stein",
    continueQuestion: "Weiter",
    source: "Quelle ansehen",
    progressTitle: "Stein um Stein",
    progressEmpty: "Dein Fortschritt bleibt auf diesem Gerät gespeichert.",
    progressDone: "Heute bearbeitet",
    collectionTitle: "Steinbibliothek",
    searchLabel: "Steine durchsuchen",
    searchPlaceholder: "Name, Farbe oder Fundort suchen",
    attribution: "Edelstein-Steckbriefe und Bilder:",
    offlineNote: "Lernfortschritt wird nur auf diesem Gerät gespeichert.",
    questionName: "Welcher Stein ist das?",
    questionHardness: "Wie hart ist dieser Stein nach Mohs?",
    questionProperty: "Welche Angabe trifft auf {property} zu?",
    answerLabel: "Deine Antwort",
    answerPlaceholder: "Antwort eintippen …",
    check: "Prüfen",
    reveal: "Antwort aufdecken",
    knewIt: "Wusste ich",
    practiceAgain: "Noch üben",
    correct: "Richtig — gut erkannt.",
    incorrect: "Knapp – betrachte den Stein nochmal genauer. Die Antwort ist:",
    selectPair: "Wähle erst links, dann die passende Angabe rechts.",
    wrongPair: "Das passt noch nicht. Versuch es erneut.",
    matched: "Zuordnung stimmt.",
    allMatched: "Alle Zuordnungen stimmen. Stark kombiniert!",
    continue: "Weiterlernen",
    roundReady: "Neue Runde",
    roundTitle: "Dein Lernziel",
    roundDescription: "Was möchtest du heute lernen?",
    goalScopeLabel: "Welche Steine?",
    goalGroupLabel: "Steingruppe",
    scopeStarter: "20 Basissteine",
    scopeFavorites: "Meine Favoriten",
    scopeFamily: "Eine Steingruppe",
    scopeAll: "Alle Steine",
    goalSummary: "{count} Steine verfügbar · bis zu 10 pro Runde",
    goalNoFavorites: "Markiere zuerst Favoriten in der Steinbibliothek.",
    goalEmptyGroup: "Für diese Steingruppe sind keine passenden Aufgaben verfügbar.",
    startRound: "Runde starten",
    roundComplete: "Runde beendet",
    backToGoal: "Zurück zum Lernziel",
    leaveRound: "Runde verlassen",
    roundResult: "{correct} von {total} richtig",
    roundResultDetail: "Modus: {mode}",
    noQuestions: "Für diese Eigenschaft liegen in der Quelle noch keine Angaben vor.",
    missingSource: "Keine Angabe in der Quelle",
    unavailableFormation: "Die Enzyklopädie nennt keine geologische Entstehung für diesen Eintrag.",
    noDue: "Nichts ist gerade fällig. Wir wiederholen einen Stein aus deinem Lernpfad.",
    offlineChecking: "Offline-Daten werden geprüft …",
    offlineReady: "Offline-Bibliothek bereit",
    offlinePartial: "Offline-Bibliothek unvollständig: {count} Bilder fehlen",
    offlineMissing: "Offline-Bibliothek noch nicht vollständig",
    offlineRetry: "Tippen zum erneuten Laden der Bilder",
    offlineError: "Offline-Speicherung nicht verfügbar",
    offlineProgressCount: "{completed} von {total} Offline-Bildern verarbeitet",
    onlineOnly: "Online verfügbar",
    online: "Online",
    offline: "Offline",
    loading: "Steine werden geladen …",
    loadError: "Die lokale Steinsammlung konnte nicht geladen werden. Lade die Seite neu, sobald eine Verbindung besteht.",
    storageError: "Der Browser kann Lernfortschritte nicht speichern.",
    savedLocal: "Fortschritt lokal gespeichert",
    noSearchResults: "Keine passenden Steine gefunden.",
    searchResults: "{shown} von {total} Steinen",
    myCollection: "Meine Sammlung",
    collectionSummary: "{owned} sicher gelernte Steine · {seals} erhaltene Auszeichnungen",
    rankNames: "Rohling|Geschliffen|Poliert|Juwel|Meisterstein",
    ownedCount: "{count} sicher gelernte Steine",
    rankMeter: "Sicher gelernte Steine bis zum nächsten Rang",
    rankLadderLabel: "Alle Rangstufen",
    currentRankLabel: "Aktueller Rang",
    rankProgressLabel: "Rangstufen",
    ownedStonesLabel: "Sicher gelernte Steine",
    rankCurrent: "Aktuell",
    rankReached: "Erreicht",
    rankLocked: "Gesperrt",
    rankBeginning: "Start",
    rankUnlockAtOne: "Ab 1 Stein",
    rankUnlockAt: "Ab {count} Steinen",
    dailyExpedition: "Tagesziel",
    dailyExpeditionTask: "Erkenne 10 Steine richtig",
    dailyExpeditionProgress: "{done}/10",
    dailyExpeditionComplete: "Tagesziel geschafft · {done}/10",
    streakPreserved: "Deine Fundserie ist für heute bewahrt.",
    weeklyExpedition: "Wochenziel",
    weeklyExpeditionTask: "Meistere 10 neue Steine",
    weeklyExpeditionProgress: "{done}/10 sichere Fundstücke · Auszeichnung „Sammler“ bei Ziel",
    sealsTitle: "Auszeichnungen",
    sealFirst: "Erster Fund",
    sealStreak: "Fleißiger Sammler",
    sealTwenty: "Hüter der 20",
    sealGroups: "Gruppen-Meister",
    sealFavorites: "Favoriten-Kenner",
    sealPerfect: "Lupenrein",
    sealCollector: "Sammler",
    sealLocked: "Noch nicht erhalten",
    inCollection: "Im Besitz",
    favorite: "Favorit",
    dailyStreak: "Fundserie",
    streakDay: "Tag {count}",
    preserveStreak: "Fundserie bewahren",
    newRank: "Ein neuer Rang: {rank}!",
    roundLoot: "Neue Steine: {newStones} · Fundserie Tag {streak}",
    newSeals: "Neue Auszeichnungen: {seals}",
    noNewSeals: "Noch keine neue Auszeichnung",
    sensitivityTitle: "Werkstatt-Empfindlichkeit",
    sensitivityNavShort: "Werkstatt",
    sensitivityQuarterLabel: "{filled} von 4 Abschnitten in der Vorlage dunkel gefüllt",
    sensitivityStone: "Stein",
    sensitivityPage: "Seiten",
    sensitivitySearchPlaceholder: "Stein oder Seitenangabe suchen",
    sensitivityAcid: "Säure",
    sensitivityLye: "Lauge",
    sensitivityHeat: "Hitze",
    sensitivityUltrasound: "Ultraschall",
    sensitivityImpact: "Druck/Schlag",
    sensitivityReview: "Bitte prüfen",
    sensitivityEmpty: "Keine passenden Tabellenzeilen gefunden.",
    sensitivityLoadError: "Die Empfindlichkeitstabelle konnte nicht geladen werden. Lade die Seite neu, sobald eine Verbindung besteht.",
    sensitivityResults: "{shown} von {total} Einträgen",
    workshopTableTitle: "Weitere Empfindlichkeitstabelle",
    workshopPdfSearch: "Eintrag oder Feldinhalt suchen",
    workshopPdfLoadError: "Die PDF-Tabelle konnte nicht geladen werden. Lade die Seite neu, sobald eine Verbindung besteht.",
    workshopPdfEmpty: "Keine passenden PDF-Einträge gefunden.",
    sensitivityCleavage: "Spaltbarkeit / Elastizität",
    sensitivityColorChange: "Farbänderung",
    sensitivityAcids: "Säuren",
    sensitivityCementSolvents: "Kittlösemittel",
    dataTools: "Einstellungen & Datensicherung",
    showCollectionProgress: "Sammler-Fortschritt anzeigen",
    exportData: "Daten sichern",
    restoreData: "Sicherung wiederherstellen",
    resetData: "App-Daten zurücksetzen",
    checkUpdates: "Auf Aktualisierungen prüfen",
    checkingUpdates: "Suche nach Aktualisierungen …",
    updateFound: "Ein Update wurde gefunden und wird geladen.",
    updateReady: "Aktualisierung installiert. Die App startet neu.",
    currentVersion: "Du verwendest die aktuelle Version.",
    updateError: "Aktualisierung fehlgeschlagen. Prüfe deine Internetverbindung und versuche es erneut.",
    reloadApp: "App neu laden",
    reloadAppShort: "Neu laden",
    updateShort: "Update",
    versionLabel: "Version {version}",
    appVersion: "App-Version",
    resetConfirm: "Alle Lernstände und Einstellungen auf diesem Gerät zurücksetzen? Exportiere vorher eine Sicherung, wenn du sie behalten möchtest.",
    resetDone: "Die App-Daten wurden zurückgesetzt.",
    exportDone: "Sicherung wurde heruntergeladen.",
    importDone: "Sicherung wurde wiederhergestellt.",
    importError: "Sicherung konnte nicht gelesen werden. Deine vorhandenen Daten sind unverändert.",
    noOwnedStones: "Deine sicher gelernten Steine erscheinen hier.",
    modeUnavailable: "Für dieses Lernziel sind nicht genügend unterschiedliche Antworten verfügbar.",
    themePreferenceLabel: "Erscheinungsbild",
    themeAutomatic: "Automatisch · dunkel von 21:00 bis 07:30",
    themeLight: "Hell",
    themeDark: "Dunkel",
    moreDetails: "Sammlung & mehr",
    crystalDiagram: "Kristallform aus dem Quellen-Steckbrief",
    crystalImageAlt: "Kristallform von {stone} ({system})",
    crystalExample: "Beispielstein: {stone}",
    crystalImageSource: "Bildquelle: {stone}",
    noCrystalLattice: "kein Kristallgitter",
    propertyName: "Name",
    propertyHardness: "Mohs-Härte",
    propertyFormula: "Chemische Formel",
    propertyColor: "Farbe",
    propertyOtherColors: "Weitere Farben",
    propertyStreak: "Strichfarbe",
    propertyLuster: "Glanz",
    propertyCleavage: "Spaltbarkeit",
    propertyDensity: "Dichte",
    propertyFracture: "Bruch",
    propertyTransparency: "Transparenz",
    propertyRefraction: "Lichtbrechung",
    propertyCrystalSystem: "Kristallsystem",
    propertyLocations: "Fundorte",
    propertyFormation: "Geologische Entstehung",
    incompleteHardness: "Die Quelle nennt 0.0 als Obergrenze; angezeigt wird nur der angegebene Wert.",
    answerFor: "Antwort für {name}",
    displayPair: "Bild",
    comparePair: "Angabe",
    streakLabel: "Serie",
    noSourceData: "Keine Übungsdaten für diesen Bereich.",
    difficultMarked: "Als schwierig markiert.",
    difficultUnmarked: "Markierung entfernt.",
    ariaLearningAreas: "Lernbereiche",
    ariaPracticeModes: "Übungsart",
    ariaDailyProgress: "Lernfortschritt heute",
    gemAlt: "Edelstein",
    otherLanguage: "Name in der anderen Sprache",
    metaDescription: "Lerne Edelstein-Namen und ihre Eigenschaften mit Lernstein — zweisprachig, kostenlos und offline.",
    knownColors: "Bekannte Farben",
    matchingImage: "Name + Bild",
    matchingLanguage: "Deutsch + Englisch",
    propertyFracture: "Bruch",
    propertyOtherColors: "Weitere Farben",
  },
  en: {
    install: "Install",
    installDialogTitle: "Install app",
    installDialogClose: "Got it",
    installFirefoxHint: "Firefox does not offer an automatic install button on every version and operating system. Open the Firefox menu and look for “Install” or “Add to home screen.” If the option is missing, this Firefox version cannot install PWAs.",
    installOtherHint: "Open the browser menu and look for “Add to home screen,” “Install app,” or “Add page.” The exact label depends on your browser and device.",
    names: "Names",
    hardnessTab: "Mohs hardness",
    propertiesTab: "Properties",
    startTab: "Start",
    quizTab: "Quiz",
    primaryNavigation: "Main navigation",
    quickControls: "Quick controls",
    openNavigation: "Open menu",
    closeNavigation: "Close menu",
    retryOfflineImages: "Load offline images",
    soundEnabled: "Sounds for answers, menus, and round endings",
    pageTitle: "Find your next discovery.",
    pageDescription: "Choose your learning goal and start a round at your own pace.",
    greetingMorning: "Good morning",
    greetingDay: "Good afternoon",
    greetingEvening: "Good evening",
    modeTitle: "Practice format",
    homeSpecimenLabel: "Your next discovery",
    gemstoneCarousel: "Gemstone photos",
    carouselSlideLabel: "Photo {current} of {total}: {name}",
    learningPathToday: "Your learning path today",
    learningPathSteps: "Practice · strengthen · recognize",
    settingsTitle: "Settings",
    photoPackTitle: "Additional gemstone photos",
    photoPackDescription: "Download extra photographs once. They will then be available offline.",
    downloadPhotoPack: "Download extra photos",
    photoPackDownloading: "Downloading extra photos …",
    photoPackChecking: "Checking offline extra photos …",
    photoPackReady: "{count} extra photos are available offline.",
    photoPackPartial: "{cached} of {total} extra photos saved. You can retry missing photos.",
    photoPackNone: "No additional photographs are available in this pack.",
    photoPackError: "The photo pack could not be saved. Check your connection and try again.",
    photoPackDownloaded: "Extra photos downloaded",
    usePhotoVariety: "Use extra photos while practicing",
    photoPackProgress: "{cached} of {total} extra photos saved",
    photoPackProgressLabel: "Extra photos: {cached} of {total} saved",
    photoPackCheckingProgress: "{completed} of {total} extra photos checked",
    streak: "day streak",
    due: "ready to review",
    reviewDue: "Review {count} due stones",
    specimen: "Stone",
    colorReading: "Color sample",
    difficult: "Difficult stone",
    type: "Type answer",
    typeDescription: "Recall the answer yourself without multiple-choice prompts.",
    flashcard: "Flashcard",
    flashcardDescription: "Recall the answer, reveal it, then rate how well you knew it.",
    flashcardRevealPrompt: "Activate the card to reveal the answer",
    flashcardAnswerSide: "Answer",
    choice: "Choose",
    choiceDescription: "Recognize the matching answer.",
    matching: "Match",
    matchingDescription: "Match stones with their names, pictures, or properties.",
    review: "Review",
    reviewDescription: "Review: practice due items first; if nothing is due, choose a stone from your learning path.",
    timed: "60-second quiz",
    timedDescription: "Recognize as many stones as you can in 60 seconds. Commonly traded stones appear more often; rare stones remain in the pool. Availability tiers are editorial estimates, not market statistics.",
    timedStatusLabel: "Timed quiz status",
    timedTimer: "Time {time}",
    timedScore: "Points {score}",
    timedTier: "Availability: {tier}",
    learningAreaPickerLabel: "Choose learning area: {area}",
    tierCommon: "common",
    tierOccasional: "occasional",
    tierRare: "rare",
    timedResult: "{score} points · {answered} answers",
    quizAnswerLabel: "The answer is:",
    quizNotQuite: "Not quite.",
    timedReviewTitle: "Your answers",
    timedReviewCorrect: "Correct",
    timedReviewIncorrect: "Incorrect",
    timedReviewUnanswered: "Not answered",
    timedReviewAttempt: "Your answer: {answer}",
    timedReviewImageAlt: "Image of {name}",
    timedReviewBlankAnswer: "blank entry",
    homeImageLoading: "Loading the stone image …",
    loadingImageProgress: "Loading gemstone image",
    loadingDataProgress: "Loading gemstone collection",
    loadingSensitivityProgress: "Loading workshop table",
    loadingWorkshopProgress: "Loading PDF workshop table",
    offlineProgress: "Saving offline images",
    updateProgress: "Loading app update",
    updateProgressCount: "{completed} of {total} update steps complete",
    importProgress: "Loading backup",
    homeImageUnavailable: "The stone image is unavailable right now.",
    next: "Next stone",
    continueQuestion: "Continue",
    source: "View source",
    progressTitle: "Stone by stone",
    progressEmpty: "Your progress stays on this device.",
    progressDone: "Practiced today",
    collectionTitle: "Stone library",
    searchLabel: "Search gemstones",
    searchPlaceholder: "Search name, color, or location",
    attribution: "Gemstone profiles and images:",
    offlineNote: "Learning progress is stored only on this device.",
    questionName: "Which stone is this?",
    questionHardness: "How hard is this stone on the Mohs scale?",
    questionProperty: "What is the {property}?",
    answerLabel: "Your answer",
    answerPlaceholder: "Type your answer …",
    check: "Check",
    reveal: "Reveal answer",
    knewIt: "I knew it",
    practiceAgain: "Practice again",
    correct: "Correct — well recognized.",
    incorrect: "Close — take another look at the stone. The answer is:",
    selectPair: "Choose on the left, then match it on the right.",
    wrongPair: "That is not a match yet. Try again.",
    matched: "Match found.",
    allMatched: "All pairs matched. Nicely done!",
    continue: "Keep learning",
    roundReady: "New round",
    roundTitle: "Your learning goal",
    roundDescription: "What would you like to learn today?",
    goalScopeLabel: "Which stones?",
    goalGroupLabel: "Stone group",
    scopeStarter: "20 foundation stones",
    scopeFavorites: "My favorites",
    scopeFamily: "One stone group",
    scopeAll: "All stones",
    goalSummary: "{count} stones available · up to 10 per round",
    goalNoFavorites: "Mark some favorites in the Stone library first.",
    goalEmptyGroup: "There are no matching questions in this stone group.",
    startRound: "Start round",
    roundComplete: "Round complete",
    backToGoal: "Back to your goal",
    leaveRound: "Leave round",
    roundResult: "{correct} of {total} correct",
    roundResultDetail: "Mode: {mode}",
    noQuestions: "The source has no facts for this property yet.",
    missingSource: "Not specified in the source",
    unavailableFormation: "The encyclopedia does not specify a geological formation for this entry.",
    noDue: "Nothing is due right now. Here is a stone from your learning path.",
    offlineChecking: "Checking offline library …",
    offlineReady: "Offline library ready",
    offlinePartial: "Offline library incomplete: {count} images missing",
    offlineMissing: "Offline library is incomplete",
    offlineRetry: "Tap to retry downloading images",
    offlineError: "Offline storage is unavailable",
    offlineProgressCount: "{completed} of {total} offline images processed",
    onlineOnly: "Available online",
    online: "Online",
    offline: "Offline",
    loading: "Loading gemstones …",
    loadError: "The local gemstone collection could not be loaded. Reload when a connection is available.",
    storageError: "This browser cannot save learning progress.",
    savedLocal: "Progress saved locally",
    noSearchResults: "No matching gemstones found.",
    searchResults: "{shown} of {total} stones",
    myCollection: "My collection",
    collectionSummary: "{owned} confidently learned stones · {seals} earned awards",
    rankNames: "Rough|Cut|Polished|Jewel|Master gem",
    ownedCount: "{count} confidently learned stones",
    rankMeter: "Confidently learned stones until the next rank",
    rankLadderLabel: "All rank levels",
    currentRankLabel: "Current rank",
    rankProgressLabel: "Rank levels",
    ownedStonesLabel: "Confidently learned stones",
    rankCurrent: "Current",
    rankReached: "Reached",
    rankLocked: "Locked",
    rankBeginning: "Start",
    rankUnlockAtOne: "From 1 stone",
    rankUnlockAt: "From {count} stones",
    dailyExpedition: "Today's goal",
    dailyExpeditionTask: "Recognize 10 stones correctly",
    dailyExpeditionProgress: "{done}/10",
    dailyExpeditionComplete: "Today's goal complete · {done}/10",
    streakPreserved: "Your find series is preserved for today.",
    weeklyExpedition: "Weekly goal",
    weeklyExpeditionTask: "Master 10 new stones",
    weeklyExpeditionProgress: "{done}/10 confidently learned · “Collector” award at goal",
    sealsTitle: "Awards",
    sealFirst: "First find",
    sealStreak: "Diligent collector",
    sealTwenty: "Keeper of 20",
    sealGroups: "Group master",
    sealFavorites: "Favorite expert",
    sealPerfect: "Flawless lens",
    sealCollector: "Collector",
    sealLocked: "Not earned yet",
    inCollection: "Collected",
    favorite: "Favorite",
    dailyStreak: "Find series",
    streakDay: "Day {count}",
    preserveStreak: "Preserve find series",
    newRank: "A new rank: {rank}!",
    roundLoot: "New stones: {newStones} · Day {streak} find series",
    newSeals: "New awards: {seals}",
    noNewSeals: "No new award this time",
    sensitivityTitle: "Workshop sensitivity",
    sensitivityNavShort: "Workshop",
    sensitivityQuarterLabel: "{filled} of 4 segments filled dark in the source",
    sensitivityStone: "Stone",
    sensitivityPage: "Pages",
    sensitivitySearchPlaceholder: "Search stone or page",
    sensitivityAcid: "Acid",
    sensitivityLye: "Lye",
    sensitivityHeat: "Heat",
    sensitivityUltrasound: "Ultrasound",
    sensitivityImpact: "Pressure/impact",
    sensitivityReview: "Please review",
    sensitivityEmpty: "No matching table rows found.",
    sensitivityLoadError: "The sensitivity table could not be loaded. Reload the page when a connection is available.",
    sensitivityResults: "{shown} of {total} entries",
    workshopTableTitle: "Additional sensitivity table",
    workshopPdfSearch: "Search entries or cell text",
    workshopPdfLoadError: "The PDF table could not be loaded. Reload the page when a connection is available.",
    workshopPdfEmpty: "No matching PDF entries found.",
    sensitivityCleavage: "Cleavage / elasticity",
    sensitivityColorChange: "Color change",
    sensitivityAcids: "Acids",
    sensitivityCementSolvents: "Cement solvents",
    dataTools: "Settings & data backup",
    showCollectionProgress: "Show collector progress",
    exportData: "Back up data",
    restoreData: "Restore backup",
    resetData: "Reset app data",
    checkUpdates: "Check for updates",
    checkingUpdates: "Checking for updates …",
    updateFound: "An update was found and is loading.",
    updateReady: "Update installed. The app is restarting.",
    currentVersion: "You’re using the latest version.",
    updateError: "Update check failed. Check your internet connection and try again.",
    reloadApp: "Reload app",
    reloadAppShort: "Reload",
    updateShort: "Update",
    versionLabel: "Version {version}",
    appVersion: "App version",
    resetConfirm: "Reset all learning progress and settings on this device? Export a backup first if you want to keep them.",
    resetDone: "App data has been reset.",
    exportDone: "Backup downloaded.",
    importDone: "Backup restored.",
    importError: "Could not read the backup. Your existing data is unchanged.",
    noOwnedStones: "Stones you have confidently learned will appear here.",
    modeUnavailable: "This learning goal does not have enough distinct answers for this format.",
    themePreferenceLabel: "Appearance",
    themeAutomatic: "Automatic · dark from 21:00 to 07:30",
    themeLight: "Light",
    themeDark: "Dark",
    moreDetails: "Collection & more",
    crystalDiagram: "Crystal form from the source profile",
    crystalImageAlt: "Crystal form of {stone} ({system})",
    crystalExample: "Example stone: {stone}",
    crystalImageSource: "Image source: {stone}",
    noCrystalLattice: "no crystal lattice",
    propertyName: "Name",
    propertyHardness: "Mohs hardness",
    propertyFormula: "Chemical formula",
    propertyColor: "Color",
    propertyOtherColors: "Other colors",
    propertyStreak: "Streak",
    propertyLuster: "Luster",
    propertyCleavage: "Cleavage",
    propertyDensity: "Density",
    propertyFracture: "Fracture",
    propertyTransparency: "Transparency",
    propertyRefraction: "Refractive index",
    propertyCrystalSystem: "Crystal system",
    propertyLocations: "Locations",
    propertyFormation: "Geological formation",
    incompleteHardness: "The source lists 0.0 as the upper bound; only the available value is shown.",
    answerFor: "Answer for {name}",
    displayPair: "Image",
    comparePair: "Fact",
    streakLabel: "Streak",
    noSourceData: "No practice facts are available in this area.",
    difficultMarked: "Marked as difficult.",
    difficultUnmarked: "Mark removed.",
    ariaLearningAreas: "Learning areas",
    ariaPracticeModes: "Practice mode",
    ariaDailyProgress: "Learning progress today",
    gemAlt: "Gemstone",
    otherLanguage: "Name in the other language",
    metaDescription: "Learn gemstone names and properties with Lernstein — bilingual and offline.",
    knownColors: "Known colors",
    matchingImage: "Name + image",
    matchingLanguage: "German + English",
  },
};

const propertyOptions = [
  ["chemical_formula", "propertyFormula"],
  ["color", "propertyColor"],
  ["other_colors", "propertyOtherColors"],
  ["streak", "propertyStreak"],
  ["luster", "propertyLuster"],
  ["cleavage", "propertyCleavage"],
  ["density", "propertyDensity"],
  ["fracture", "propertyFracture"],
  ["transparency", "propertyTransparency"],
  ["refractive_index", "propertyRefraction"],
  ["crystal_system", "propertyCrystalSystem"],
  ["locations", "propertyLocations"],
  ["formation", "propertyFormation"],
];

const learningOptions = [
  ["names", "names"],
  ["hardness", "propertyHardness"],
  ...propertyOptions,
];

const FOUNDATION_STONE_IDS = [
  "gem-006", "gem-007", "gem-012", "gem-016", "gem-070", "gem-077", "gem-085",
  "gem-095", "gem-102", "gem-133", "gem-142", "gem-154", "gem-171", "gem-174",
  "gem-183", "gem-211", "gem-213", "gem-254", "gem-255", "gem-280",
];
const RANK_THRESHOLDS = [0, 1, 10, 40, 100];
const CRYSTAL_SYSTEM_IMAGES = {
  cubic: { src: "./assets/crystal-systems/garnet.gif", stoneId: "gem-012" },
  tetragonal: { src: "./assets/crystal-systems/anatase.gif", stoneId: "gem-019" },
  orthorhombic: { src: "./assets/crystal-systems/adamite.gif", stoneId: "gem-002" },
  hexagonal: { src: "./assets/crystal-systems/afghanite.gif", stoneId: "gem-005" },
  trigonal: { src: "./assets/crystal-systems/quartz-prismatic.gif", stoneId: "gem-016" },
  monoclinic: { src: "./assets/crystal-systems/actinolite.gif", stoneId: "gem-001" },
  triclinic: { src: "./assets/crystal-systems/aenigmatite.gif", stoneId: "gem-004" },
};
const SEALS = [
  ["first", "sealFirst"],
  ["streak", "sealStreak"],
  ["twenty", "sealTwenty"],
  ["groups", "sealGroups"],
  ["favorites", "sealFavorites"],
  ["perfect", "sealPerfect"],
  ["collector", "sealCollector"],
];

const colorNames = {
  de: {
    weiß: "#f7f5eb", weiss: "#f7f5eb", farblos: "#d8e5e2", blau: "#5288c4", braun: "#80604a",
    grau: "#8c9997", gelb: "#e5bd45", schwarz: "#293436", orange: "#dc8040", rosa: "#d98ca4",
    rot: "#c45758", grün: "#4b946d", violett: "#8064a9", pink: "#d883aa",
  },
  en: {
    white: "#f7f5eb", colourless: "#d8e5e2", colorless: "#d8e5e2", blue: "#5288c4", brown: "#80604a",
    grey: "#8c9997", gray: "#8c9997", yellow: "#e5bd45", black: "#293436", orange: "#dc8040",
    pink: "#d98ca4", red: "#c45758", green: "#4b946d", violet: "#8064a9", purple: "#8064a9",
  },
};

const STORAGE_KEY = "lernstein-state-v1";
const StateStore = window.LernsteinState;
const translationsFor = (key) => translations[state.language][key] || key;
const ui = {
  topbar: document.querySelector(".topbar"),
  topbarMenuButton: document.querySelector("#topbar-menu-button"),
  topbarMenuPanel: document.querySelector("#topbar-menu-panel"),
  topbarNav: document.querySelector("#topbar-nav"),
  topbarPanels: [...document.querySelectorAll(".topbar-panel")],
  offlineButton: document.querySelector("#offline-status"),
  offlineLabel: document.querySelector("#offline-label"),
  offlinePanelCopy: document.querySelector("#offline-panel-copy"),
  offlineRetryButton: document.querySelector("#offline-retry-button"),
  updateControl: document.querySelector(".update-control"),
  updatePanelTrigger: document.querySelector("#update-panel-trigger"),
  installControl: document.querySelector("#install-control"),
  installPanelTrigger: document.querySelector("#install-panel-trigger"),
  installButton: document.querySelector("#install-button"),
  installDialog: document.querySelector("#install-dialog"),
  installDialogCopy: document.querySelector("#install-dialog-copy"),
  installDialogClose: document.querySelector("#install-dialog-close"),
  languageButton: document.querySelector("#language-button"),
  themeButton: document.querySelector("#theme-button"),
  themePreference: document.querySelector("#theme-preference"),
  homeGreeting: document.querySelector("#home-greeting"),
  learningTabsShell: document.querySelector(".learning-tabs-shell"),
  learningAreaSelector: document.querySelector("#learning-area-selector"),
  learningAreaSummary: document.querySelector("#learning-area-summary"),
  learningAreaSummaryIcon: document.querySelector("#learning-area-summary-icon"),
  learningAreaSummaryLabel: document.querySelector("#learning-area-summary-label"),
  learningTabs: document.querySelector("#learning-tabs"),
  tabs: [],
  pageTitle: document.querySelector("#page-title"),
  pageDescription: document.querySelector("#page-description"),
  streak: document.querySelector("#streak-value"),
  due: document.querySelector("#due-value"),
  reviewStartButton: document.querySelector("#review-start-button"),
  index: document.querySelector("#specimen-index"),
  figure: document.querySelector("#specimen-figure"),
  specimenName: document.querySelector("#specimen-name"),
  specimenFamily: document.querySelector("#specimen-family"),
  colorReading: document.querySelector(".color-reading"),
  graphicLabel: document.querySelector("#graphic-label"),
  colorSwatches: document.querySelector("#color-swatches"),
  propertyScale: document.querySelector("#property-scale"),
  colorText: document.querySelector("#color-reading-text"),
  sourceNote: document.querySelector("#source-note"),
  crystalSystemVisual: document.querySelector("#crystal-system-visual"),
  homeConfig: document.querySelector("#home-config"),
  homeDailyBrief: document.querySelector(".home-daily-brief"),
  homeDailyCopy: document.querySelector("#home-daily-copy"),
  homeDailyFill: document.querySelector("#home-daily-fill"),
  homeSpecimen: document.querySelector("#home-specimen"),
  homeSpecimenImage: document.querySelector("#home-specimen-image"),
  homeSpecimenImageStatus: document.querySelector("#home-specimen-image-status"),
  homeSpecimenImageProgress: document.querySelector("#home-specimen-image-progress"),
  homeCarouselPagination: document.querySelector("#home-carousel-pagination"),
  appLoadingProgress: document.querySelector("#app-loading-progress"),
  offlineProgress: document.querySelector("#offline-progress"),
  updateProgress: document.querySelector("#update-progress"),
  sensitivityProgress: document.querySelector("#sensitivity-loading-progress"),
  workshopProgress: document.querySelector("#workshop-loading-progress"),
  importProgress: document.querySelector("#import-progress"),
  homeSpecimenName: document.querySelector("#home-specimen-name"),
  homeSpecimenFamily: document.querySelector("#home-specimen-family"),
  workbench: document.querySelector(".workbench"),
  roundConfig: document.querySelector(".round-config"),
  goalScope: document.querySelector("#goal-scope"),
  goalGroup: document.querySelector("#goal-group"),
  goalGroupLabel: document.querySelector("#goal-group-label"),
  goalSummary: document.querySelector("#goal-summary"),
  roundStart: document.querySelector("#round-start"),
  roundResult: document.querySelector("#round-result"),
  roundResultTitle: document.querySelector("#round-result-title"),
  roundResultDetail: document.querySelector("#round-result-detail"),
  timedQuizReviewPanel: document.querySelector("#timed-quiz-review-panel"),
  timedQuizReview: document.querySelector("#timed-quiz-review"),
  leaveRoundButton: document.querySelector("#leave-round-button"),
  startRoundButton: document.querySelector("#start-round-button"),
  newRoundButton: document.querySelector("#new-round-button"),
  question: document.querySelector("#question-title"),
  hint: document.querySelector("#question-hint"),
  modes: [...document.querySelectorAll(".mode-button")],
  modeDescription: document.querySelector("#mode-description"),
  matchingVariants: document.querySelector("#matching-variants"),
  answerArea: document.querySelector("#answer-area"),
  feedback: document.querySelector("#feedback"),
  next: document.querySelector("#next-button"),
  source: document.querySelector("#source-link"),
  sequence: document.querySelector("#exercise-sequence"),
  timedQuizStatus: document.querySelector("#timed-quiz-status"),
  timedQuizTimer: document.querySelector("#timed-quiz-timer"),
  timedQuizScore: document.querySelector("#timed-quiz-score"),
  timedQuizTier: document.querySelector("#timed-quiz-tier"),
  bookmark: document.querySelector("#bookmark-button"),
  progressSummary: document.querySelector("#progress-summary"),
  progressTrack: document.querySelector(".progress-track"),
  progressFill: document.querySelector("#progress-track-fill"),
  progressCount: document.querySelector("#progress-count"),
  collectionCount: document.querySelector("#collection-count"),
  moreDetails: document.querySelector(".more-details"),
  collectionSection: document.querySelector("#collection-section"),
  collectionSearch: document.querySelector("#collection-search"),
  collectionStatus: document.querySelector("#collection-status"),
  collectionList: document.querySelector("#collection-list"),
  collectorSection: document.querySelector("#collection-progress"),
  collectorSummary: document.querySelector("#collector-summary"),
  preserveStreakButton: document.querySelector("#preserve-streak-button"),
  streakFeedback: document.querySelector("#streak-feedback"),
  ownedStoneList: document.querySelector("#owned-stone-list"),
  rankName: document.querySelector("#rank-name"),
  ownedCount: document.querySelector("#owned-count"),
  facetTrack: document.querySelector("#facet-track"),
  rankLadder: document.querySelector("#rank-ladder"),
  dailyExpeditionCopy: document.querySelector("#daily-expedition-copy"),
  dailyExpeditionFill: document.querySelector("#daily-expedition-fill"),
  weeklyExpeditionCopy: document.querySelector("#weekly-expedition-copy"),
  weeklyExpeditionFill: document.querySelector("#weekly-expedition-fill"),
  sealList: document.querySelector("#seal-list"),
  gamificationToggle: document.querySelector("#gamification-toggle"),
  soundToggle: document.querySelector("#sound-toggle"),
  exportButton: document.querySelector("#export-button"),
  importFile: document.querySelector("#import-file"),
  resetButton: document.querySelector("#reset-button"),
  dataFeedback: document.querySelector("#data-feedback"),
  sensitivitySearch: document.querySelector("#sensitivity-search"),
  sensitivityTableBody: document.querySelector("#sensitivity-table-body"),
  sensitivityStatus: document.querySelector("#sensitivity-status"),
  workshopSensitivitySearch: document.querySelector("#workshop-sensitivity-search"),
  workshopSensitivityTableBody: document.querySelector("#workshop-sensitivity-table-body"),
  workshopSensitivityStatus: document.querySelector("#workshop-sensitivity-status"),
  photoPackStatus: document.querySelector("#photo-pack-status"),
  photoPackProgress: document.querySelector("#photo-pack-progress"),
  downloadPhotoPackButton: document.querySelector("#download-photo-pack-button"),
  photoVarietyToggle: document.querySelector("#photo-variety-toggle"),
  appVersion: document.querySelector("#app-version"),
  settingsAppVersion: document.querySelector("#settings-app-version"),
  checkUpdatesButton: document.querySelector("#check-updates-button"),
  updateFeedback: document.querySelector("#update-feedback"),
};

let storageAvailable = true;
let state = StateStore.freshState();
let updateReady = false;
let versionLoading = false;
let updateCheckInProgress = false;
let updateInstalling = false;
let updateInstallFailed = false;
let updateProgressTotal = 0;
let updateFeedbackKey = "";
let appVersion = "1.4.0";
let hasActiveServiceWorker = false;
let collectionSearchIndex = [];
let greetingTimer = null;
let appearanceTimer = null;
let updateReloadScheduled = false;
let feedbackAudioContext = null;
let lastPointerType = "keyboard";
const FEEDBACK_SOUND_CUES = {
  click: [[740, 0, 0.045, 0.012]],
  correct: [[660, 0, 0.1, 0.035], [880, 0.11, 0.14, 0.035]],
  incorrect: [[330, 0, 0.11, 0.024], [247, 0.13, 0.14, 0.022]],
  "lesson-complete": [[523, 0, 0.12, 0.032], [659, 0.12, 0.12, 0.032], [784, 0.24, 0.2, 0.032]],
  "quiz-complete": [[784, 0, 0.11, 0.032], [988, 0.12, 0.13, 0.032], [1175, 0.25, 0.22, 0.036]],
};
const HAPTIC_PATTERNS = {
  correct: [24, 35, 28],
  incorrect: [48, 30, 48],
  "lesson-complete": [25, 30, 55],
  "quiz-complete": [20, 25, 20, 30, 60],
};
try {
  const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
  if (saved) {
    state = StateStore.normalizeState(saved);
    if (JSON.stringify(saved) !== JSON.stringify(state)) {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      } catch {
        storageAvailable = false;
      }
    }
  }
} catch {
  storageAvailable = false;
  state = StateStore.freshState();
}

function getFlashcardAnswerLabel() {
  if (state.category === "names") return translationsFor("flashcardAnswerSide");
  return getPropertyLabel(state.category === "hardness" ? "hardness" : state.property);
}

let gemstones = [];
let currentGem = null;
let hasAnswered = false;
let answerRevealed = false;
let reviewFallback = false;
let sessionNumber = 0;
let roundActive = false;
let roundAnswered = 0;
let roundCorrect = 0;
const ROUND_LENGTH = 10;
let roundLength = ROUND_LENGTH;
let roundQueue = [];
let timedQuizCycle = null;
let timedQuizCountdown = null;
let timedQuizReview = [];
let roundMasteredStart = 0;
let roundSealsStart = 0;
let roundRankStart = 0;
let roundFavoriteTarget = new Set();
let roundFavoriteCorrect = new Set();
let roundFavoriteErrors = new Set();
let matchData = null;
let matchSelectedId = null;
let deferredInstallPrompt = null;
let offlineStatusKind = "checking";
let offlineMissingCount = 0;
let offlineWorker = null;
let photoPackTotal = 0;
let photoPackCached = 0;
let photoPackDownloading = false;
let photoPackChecking = false;
let photoPackCheckCompleted = 0;
let featuredGemId = null;
let homeCarouselGemIds = [];
let homeCarouselIndex = 0;
const recentImageByGem = new Map();
const selectedImageByGem = new Map();
let sensitivityRows = [];
let workshopSensitivityRows = [];
let workshopSensitivityColumns = [];

function persist() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    storageAvailable = true;
  } catch {
    storageAvailable = false;
  }
  if (!storageAvailable) showFeedback(translationsFor("storageError"), "note");
  renderProgress();
}

function todayKey(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function translate(key, values = {}) {
  let text = translationsFor(key);
  for (const [name, value] of Object.entries(values)) {
    text = text.replaceAll(`{${name}}`, String(value));
  }
  return text;
}

function setTopbarMenuOpen(open, { restoreFocus = false } = {}) {
  const isOpen = Boolean(open && window.matchMedia("(max-width: 1016px)").matches);
  ui.topbar.classList.toggle("is-menu-open", isOpen);
  ui.topbarMenuButton.setAttribute("aria-expanded", String(isOpen));
  ui.topbarMenuButton.setAttribute("aria-label", translationsFor(isOpen ? "closeNavigation" : "openNavigation"));
  closeTopbarPanels();
  if (restoreFocus) ui.topbarMenuButton.focus();
}

function closeTopbarPanels() {
  ui.topbarPanels.forEach((panel) => {
    panel.classList.remove("is-open");
    panel.querySelector("[aria-controls]")?.setAttribute("aria-expanded", "false");
    panel.querySelector(".topbar-popover")?.setAttribute("aria-hidden", "true");
  });
}

function setTopbarPanelOpen(panel, open) {
  if (open) closeTopbarPanels();
  panel.classList.toggle("is-open", open);
  panel.querySelector("[aria-controls]")?.setAttribute("aria-expanded", String(open));
  panel.querySelector(".topbar-popover")?.setAttribute("aria-hidden", String(!open));
}

function syncTopbarCurrentLink(hash = window.location.hash || "#home-config") {
  ui.topbarNav.querySelectorAll(".topbar-link").forEach((link) => {
    if (link.hash === hash) {
      link.setAttribute("aria-current", "location");
    } else {
      link.removeAttribute("aria-current");
    }
  });
}

function renderAppVersion() {
  [ui.appVersion, ui.settingsAppVersion].forEach((element) => {
    element.textContent = `v${appVersion}`;
    element.setAttribute("aria-label", translate("versionLabel", { version: appVersion }));
  });
}

function applyLanguage() {
  document.documentElement.lang = state.language;
  document.title = state.language === "de" ? "Lernstein — Edelsteine lernen" : "Lernstein — Learn gemstones";
  document.querySelector('meta[name="description"]').content = translationsFor("metaDescription");
  document.querySelectorAll("[data-copy]").forEach((element) => {
    element.textContent = translationsFor(element.dataset.copy);
  });
  document.querySelectorAll("[data-placeholder]").forEach((element) => {
    element.placeholder = translationsFor(element.dataset.placeholder);
  });
  document.querySelectorAll("[data-aria-copy]").forEach((element) => {
    element.setAttribute("aria-label", translationsFor(element.dataset.ariaCopy));
  });
  setTopbarMenuOpen(ui.topbarMenuButton.getAttribute("aria-expanded") === "true");
  ui.checkUpdatesButton.querySelector(".update-label").textContent = translationsFor(updateReady ? "reloadApp" : "checkUpdates");
  ui.checkUpdatesButton.querySelector(".update-short").textContent = translationsFor(updateReady ? "reloadAppShort" : "updateShort");
  ui.checkUpdatesButton.setAttribute("aria-label", translationsFor(updateReady ? "reloadApp" : "checkUpdates"));
  ui.updatePanelTrigger.setAttribute("aria-label", translationsFor(updateReady ? "reloadApp" : "checkUpdates"));
  if (updateFeedbackKey) ui.updateFeedback.textContent = translationsFor(updateFeedbackKey);
  renderAppVersion();
  ui.languageButton.textContent = state.language === "de" ? "EN" : "DE";
  ui.languageButton.setAttribute("aria-label", state.language === "de" ? "Switch to English" : "Zu Deutsch wechseln");
  ui.installButton.setAttribute("aria-label", translationsFor("install"));
  ui.installPanelTrigger.setAttribute("aria-label", translationsFor("install"));
  ui.soundToggle.checked = state.soundEnabled;
  ui.themePreference.value = state.theme;
  refreshOfflineStatusCopy();
  ui.installDialogCopy.textContent = /Firefox\//i.test(navigator.userAgent)
    ? translationsFor("installFirefoxHint")
    : translationsFor("installOtherHint");
  ui.themeButton.setAttribute(
    "aria-label",
    getEffectiveTheme() === "dark"
      ? (state.language === "de" ? "Hellmodus aktivieren" : "Switch to light mode")
      : (state.language === "de" ? "Dunkelmodus aktivieren" : "Switch to dark mode"),
  );
  ui.collectionSearch.setAttribute("aria-label", translationsFor("searchLabel"));
  document.querySelector(".learning-tabs").setAttribute("aria-label", translationsFor("ariaLearningAreas"));
  document.querySelector(".mode-picker").setAttribute("aria-label", translationsFor("ariaPracticeModes"));
  document.querySelector(".mode-picker").setAttribute("aria-describedby", "mode-description");
  updateModeDescription();
  ui.progressTrack.setAttribute("aria-label", translationsFor("ariaDailyProgress"));
  document.querySelector("#gem-fallback").setAttribute("aria-label", translationsFor("gemAlt"));
  ui.colorSwatches.setAttribute("aria-label", translationsFor("knownColors"));
  document.querySelectorAll(".image-loading-progress").forEach((progress) => {
    progress.setAttribute("aria-label", translationsFor("loadingImageProgress"));
  });
  if (!ui.updateProgress.hidden) {
    if (ui.updateProgress.hasAttribute("value")) {
      setUpdateProgress(Number(ui.updateProgress.value), Number(ui.updateProgress.max));
    } else {
      setUpdateProgress();
    }
  }
  if (photoPackTotal > 0) {
    updatePhotoPackUI(photoPackDownloading ? "loading" : photoPackChecking ? "checking" : "status");
  }
  updateHomeSpecimenImageState();
  setOfflineStatus(offlineStatusKind);
}

function setTheme() {
  const theme = getEffectiveTheme();
  document.documentElement.dataset.theme = theme;
  const themeColor = document.querySelector('meta[name="theme-color"]');
  themeColor.content = theme === "dark" ? "#241b16" : "#f5efe5";
  applyLanguage();
  scheduleAppearanceChange();
}

function getEffectiveTheme(date = new Date()) {
  return state.theme === "auto"
    ? StateStore.isAutomaticDarkTime(date) ? "dark" : "light"
    : state.theme;
}

function scheduleAppearanceChange() {
  clearTimeout(appearanceTimer);
  if (state.theme !== "auto") return;
  const now = new Date();
  const minutes = now.getHours() * 60 + now.getMinutes();
  const next = new Date(now);
  if (minutes < 7 * 60 + 30) {
    next.setHours(7, 30, 0, 0);
  } else if (minutes < 21 * 60) {
    next.setHours(21, 0, 0, 0);
  } else {
    next.setDate(next.getDate() + 1);
    next.setHours(7, 30, 0, 0);
  }
  appearanceTimer = setTimeout(setTheme, Math.max(1000, next.getTime() - now.getTime() + 100));
}

function updateGreeting() {
  clearTimeout(greetingTimer);
  if (roundActive || ui.homeConfig.hidden) return;
  const now = new Date();
  const period = StateStore.greetingPeriod(now);
  ui.homeGreeting.textContent = translationsFor(`greeting${period[0].toUpperCase()}${period.slice(1)}`);
  ui.homeGreeting.hidden = false;
  const minutes = now.getHours() * 60 + now.getMinutes();
  const next = new Date(now);
  if (minutes < 11 * 60) {
    next.setHours(11, 0, 0, 0);
  } else if (minutes < 18 * 60) {
    next.setHours(18, 0, 0, 0);
  } else {
    next.setDate(next.getDate() + 1);
    next.setHours(0, 0, 0, 0);
  }
  greetingTimer = setTimeout(updateGreeting, Math.max(1000, next.getTime() - now.getTime() + 100));
}

function normalizeAnswer(value) {
  return String(value || "")
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[’']/g, "")
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim()
    .replace(/\s+/g, " ");
}

function capitalizeName(value) {
  const text = String(value || "").trim();
  return text ? text.charAt(0).toLocaleUpperCase(state.language) + text.slice(1) : text;
}

function getPropertyLabel(property = state.property) {
  const option = propertyOptions.find(([key]) => key === property);
  if (property === "hardness") return translationsFor("propertyHardness");
  return option ? translationsFor(option[1]) : property;
}

function usableHardness(value) {
  if (typeof value !== "string") return value;
  const incompleteRange = value.match(/^(\d+(?:[.,]\d+)?)\s+(?:to|bis zu)\s+0(?:[.,]0)?$/i);
  return incompleteRange ? incompleteRange[1] : value;
}

function normalizeHardnessDisplay(value) {
  const numbers = String(value || "").match(/\d+(?:[.,]\d+)?/g);
  if (!numbers?.length) return String(value || "");
  const formatted = numbers.map((number) => number.replace(/(?:\.|,)0$/, "").replace(",", "."));
  return formatted.length > 1 ? `${formatted[0]}–${formatted[1]}` : formatted[0];
}

function getExpectedValue(gem, category = state.category, property = state.property) {
  if (!gem) return null;
  if (category === "names") return capitalizeName(gem.name[state.language]) || null;
  if (category === "hardness") return usableHardness(gem.properties.hardness?.[state.language]) || null;
  if (property === "locations") {
    const locations = gem.locations?.[state.language];
    return Array.isArray(locations) && locations.length ? locations : null;
  }
  return gem.properties[property]?.[state.language] || null;
}

function displayValue(value) {
  if (value === null || value === undefined || value === "") return translationsFor("missingSource");
  if (Array.isArray(value)) return value.join(", ");
  if (state.category === "hardness") return normalizeHardnessDisplay(value);
  return String(value);
}

function expectedForCurrent(gem = currentGem) {
  return getExpectedValue(gem);
}

function activeProgressKey(gem = currentGem) {
  const field = state.category === "properties" ? state.property : state.category;
  return `${gem.id}:${field}`;
}

function candidatesFor(category = state.category, property = state.property) {
  return gemstones.filter((gem) => getExpectedValue(gem, category, property) !== null);
}

function goalBaseGems() {
  if (state.goal.scope === "starter20") {
    const ids = new Set(FOUNDATION_STONE_IDS);
    return gemstones.filter((gem) => ids.has(gem.id));
  }
  if (state.goal.scope === "favorites") {
    const ids = new Set(state.markedStones);
    return gemstones.filter((gem) => ids.has(gem.id));
  }
  if (state.goal.scope === "family") {
    return gemstones.filter((gem) => gem.family.de === state.goal.group);
  }
  return gemstones;
}

function goalCandidates(category = state.category, property = state.property) {
  const baseIds = new Set(goalBaseGems().map((gem) => gem.id));
  return candidatesFor(category, property).filter((gem) => baseIds.has(gem.id));
}

function candidatesForLearningCategory(category) {
  return category === "names" || category === "hardness"
    ? goalCandidates(category)
    : goalCandidates("properties", category);
}

function answerKey(value, category = state.category) {
  if (value === null || value === undefined) return "";
  const text = Array.isArray(value) ? value.join(", ") : String(value);
  return normalizeAnswer(category === "hardness" ? normalizeHardnessDisplay(text) : text);
}

function distinctMatchingCandidates(candidates, category = state.category, variant = state.matchingVariant, count = 4) {
  const selected = [];
  const names = new Set();
  const answers = new Set();
  for (const gem of candidates) {
    const name = normalizeAnswer(gem.name?.[state.language]);
    if (!name || names.has(name)) continue;
    let answer;
    if (category === "names" && variant === "language") {
      answer = answerKey(gem.name[state.language === "de" ? "en" : "de"], "names");
    } else if (category === "names") {
      if (!gem.image) continue;
      answer = gem.image;
    } else {
      answer = answerKey(getExpectedValue(gem, category), category);
    }
    if (!answer || answers.has(answer)) continue;
    names.add(name);
    answers.add(answer);
    selected.push(gem);
    if (selected.length === count) break;
  }
  return selected;
}

function isModeAvailable(mode, category = state.category, variant = state.matchingVariant) {
  if (mode === "timed") return category === "names" && goalCandidates("names").length > 0;
  const candidates = goalCandidates(category);
  if (!candidates.length) return false;
  if (mode === "choice") {
    return new Set(candidates.map((gem) => answerKey(getExpectedValue(gem, category), category)).filter(Boolean)).size >= 2;
  }
  if (mode === "matching") {
    return distinctMatchingCandidates(candidates, category, variant).length >= 4;
  }
  return ["type", "flashcard", "review"].includes(mode);
}

function updateGoalControls() {
  ui.goalScope.value = state.goal.scope;
  ui.goalGroup.replaceChildren();
  const groups = [...new Map(gemstones.map((gem) => [gem.family.de, gem.family[state.language]])).entries()]
    .sort((a, b) => a[1].localeCompare(b[1], state.language));
  for (const [key, name] of groups) {
    const option = document.createElement("option");
    option.value = key;
    option.textContent = name || key;
    ui.goalGroup.append(option);
  }
  if (!groups.some(([key]) => key === state.goal.group)) state.goal.group = groups[0]?.[0] || "";
  ui.goalGroup.value = state.goal.group;
  ui.goalGroup.hidden = state.goal.scope !== "family";
  ui.goalGroupLabel.hidden = state.goal.scope !== "family";
  const pool = goalCandidates();
  const noFavorites = state.goal.scope === "favorites" && !state.markedStones.length;
  ui.goalSummary.textContent = noFavorites
    ? translationsFor("goalNoFavorites")
    : pool.length
      ? translate("goalSummary", { count: pool.length })
      : translationsFor("goalEmptyGroup");
  ui.startRoundButton.disabled = !pool.length || !isModeAvailable(state.mode);
  ui.startRoundButton.hidden = state.mode === "timed";
  renderHomeSpecimen();
  renderHeadings();
}

function availableImagesFor(gem) {
  const additional = state.photoVarietyEnabled && photoPackTotal > 0 && photoPackCached === photoPackTotal
    ? (gem.gallery || []).filter((image) => image.available && image.path).map((image) => image.path)
    : [];
  return [...new Set([gem.image, ...additional].filter(Boolean))];
}

function selectGemImage(gem, advance = false) {
  if (!gem) return null;
  const current = selectedImageByGem.get(gem.id);
  if (current && !advance) return current;
  const images = availableImagesFor(gem);
  if (!images.length) return null;
  const previous = recentImageByGem.get(gem.id);
  const choices = images.length > 1 ? images.filter((image) => image !== previous) : images;
  const selected = choices[Math.floor(Math.random() * choices.length)];
  recentImageByGem.set(gem.id, selected);
  selectedImageByGem.set(gem.id, selected);
  return selected;
}

const HOME_CAROUSEL_SIZE = 5;

function getHomeCarouselGems() {
  const candidates = goalBaseGems().filter((candidate) => candidate.image);
  const candidateIds = new Set(candidates.map((candidate) => candidate.id));
  if (!homeCarouselGemIds.length || homeCarouselGemIds.some((id) => !candidateIds.has(id))) {
    const preferred = candidates.find((candidate) => candidate.id === featuredGemId)
      || candidates[Math.floor(Math.random() * candidates.length)];
    const remaining = candidates.filter((candidate) => candidate.id !== preferred?.id);
    homeCarouselGemIds = [
      ...(preferred ? [preferred] : []),
      ...shuffled(remaining).slice(0, HOME_CAROUSEL_SIZE - 1),
    ].map((candidate) => candidate.id);
    homeCarouselIndex = 0;
  }
  return homeCarouselGemIds
    .map((id) => candidates.find((candidate) => candidate.id === id))
    .filter(Boolean);
}

function renderHomeCarouselPagination(gems) {
  const currentDots = [...ui.homeCarouselPagination.querySelectorAll("button")];
  const canReuseDots = currentDots.length === gems.length
    && currentDots.every((button, index) => button.dataset.gemId === gems[index].id);
  if (!canReuseDots) ui.homeCarouselPagination.replaceChildren();
  ui.homeCarouselPagination.hidden = gems.length <= 1;
  gems.forEach((gem, index) => {
    const name = capitalizeName(gem.name[state.language]);
    const button = canReuseDots ? currentDots[index] : createElement("button", "home-carousel-dot");
    if (!canReuseDots) {
      button.type = "button";
      button.dataset.gemId = gem.id;
      button.addEventListener("click", () => renderHomeSpecimen({ slideIndex: index }));
      ui.homeCarouselPagination.append(button);
    }
    button.setAttribute("aria-label", translate("carouselSlideLabel", {
      current: index + 1,
      total: gems.length,
      name,
    }));
    button.setAttribute("aria-current", String(index === homeCarouselIndex));
  });
}

function renderHomeSpecimen({ slideIndex = homeCarouselIndex } = {}) {
  const candidates = getHomeCarouselGems();
  homeCarouselIndex = candidates.length
    ? (slideIndex + candidates.length) % candidates.length
    : 0;
  const gem = candidates[homeCarouselIndex];
  renderHomeCarouselPagination(candidates);
  featuredGemId = gem?.id || null;
  ui.homeSpecimen.hidden = !gem;
  if (!gem) return;
  const imagePath = selectGemImage(gem);
  if (!imagePath) return;
  const imageSrc = new URL(`./${imagePath}`, document.baseURI).href;
  const changed = ui.homeSpecimenImage.src !== imageSrc;
  ui.homeSpecimenImage.hidden = false;
  if (ui.homeSpecimenImage.src !== imageSrc) ui.homeSpecimenImage.src = imageSrc;
  ui.homeSpecimenName.textContent = capitalizeName(gem.name[state.language]);
  ui.homeSpecimenImage.alt = capitalizeName(gem.name[state.language]);
  ui.homeSpecimenFamily.textContent = gem.family[state.language] || "";
  updateHomeSpecimenImageState();
  if (changed) replayMotion(ui.homeSpecimen, "is-changing", 440);
}

function renderSensitivityTable(query = "") {
  const normalizedQuery = normalizeAnswer(query);
  ui.sensitivityTableBody.replaceChildren();
  const visible = sensitivityRows.filter((row) => {
    if (!normalizedQuery) return true;
    return normalizeAnswer(`${row.stone.de} ${row.stone.en} ${row.pageRef || ""}`).includes(normalizedQuery);
  });
  if (!visible.length) {
    ui.sensitivityStatus.textContent = translationsFor("sensitivityEmpty");
    return;
  }
  ui.sensitivityStatus.textContent = translate("sensitivityResults", {
    shown: visible.length,
    total: sensitivityRows.length,
  });
  for (const row of visible) {
    const tr = document.createElement("tr");
    const labels = ["acid", "lye", "heat", "ultrasound", "impact"];
    const fixedValues = [capitalizeName(row.stone[state.language])];
    fixedValues.forEach((value, index) => {
      const cell = document.createElement(index === 0 ? "th" : "td");
      if (index === 0) cell.scope = "row";
      cell.textContent = String(value || "");
      tr.append(cell);
    });
    labels.forEach((label) => {
      const cell = row.cells?.[label];
      const td = document.createElement("td");
      const quarters = cell?.quarters;
      const bar = createElement("span", "sensitivity-level-bar");
      bar.setAttribute("aria-label", translate("sensitivityQuarterLabel", { filled: quarters }));
      bar.setAttribute("role", "img");
      for (let segment = 1; segment <= 4; segment += 1) {
        const part = createElement("span", `sensitivity-level-part${segment <= quarters ? " is-filled" : ""}`);
        part.setAttribute("aria-hidden", "true");
        bar.append(part);
      }
      td.append(bar);
      if (cell?.note || cell?.needsReview) {
        const note = document.createElement("small");
        note.className = cell.needsReview ? "sensitivity-cell-note is-review" : "sensitivity-cell-note";
        note.textContent = [
          cell.note,
          cell.needsReview ? translationsFor("sensitivityReview") : "",
        ].filter(Boolean).join(" · ");
        td.append(note);
        if (cell.needsReview) td.setAttribute("aria-label", `${td.getAttribute("aria-label")}; ${note.textContent}`);
      }
      tr.append(td);
    });
    ui.sensitivityTableBody.append(tr);
  }
}

async function loadSensitivityTable() {
  ui.sensitivityProgress.hidden = false;
  try {
    const response = await fetch("./data/sensitivity-table.json");
    if (!response.ok) throw new Error(`Sensitivity table request failed (${response.status})`);
    const data = await response.json();
    sensitivityRows = Array.isArray(data.rows) ? data.rows : [];
  } catch (error) {
    sensitivityRows = [];
    ui.sensitivityStatus.textContent = translationsFor("sensitivityLoadError");
    console.error("Could not load sensitivity table:", error);
    return;
  } finally {
    ui.sensitivityProgress.hidden = true;
  }
  renderSensitivityTable();
}

function renderWorkshopSensitivityTable(query = "") {
  const normalizedQuery = normalizeAnswer(query);
  const visible = workshopSensitivityRows.filter((row) => {
    if (!normalizedQuery) return true;
    return normalizeAnswer(`${row.stone} ${Object.values(row.cells || {}).join(" ")}`).includes(normalizedQuery);
  });
  ui.workshopSensitivityTableBody.replaceChildren();
  if (!visible.length) {
    ui.workshopSensitivityStatus.textContent = translationsFor("workshopPdfEmpty");
    return;
  }
  ui.workshopSensitivityStatus.textContent = translate("sensitivityResults", {
    shown: visible.length,
    total: workshopSensitivityRows.length,
  });
  for (const row of visible) {
    const tr = document.createElement("tr");
    const stone = document.createElement("th");
    stone.scope = "row";
    stone.textContent = row.stone;
    tr.append(stone);
    for (const column of workshopSensitivityColumns) {
      const cell = document.createElement("td");
      cell.textContent = row.cells?.[column] ?? "";
      tr.append(cell);
    }
    ui.workshopSensitivityTableBody.append(tr);
  }
}

async function loadWorkshopSensitivityTable() {
  ui.workshopProgress.hidden = false;
  try {
    const response = await fetch("./data/workshop-sensitivity-pdf.json");
    if (!response.ok) throw new Error(`Workshop PDF table request failed (${response.status})`);
    const data = await response.json();
    if (!Array.isArray(data.columns) || !Array.isArray(data.rows) || !data.rows.length) {
      throw new Error("Workshop PDF table is empty or malformed");
    }
    workshopSensitivityColumns = data.columns;
    workshopSensitivityRows = data.rows;
    renderWorkshopSensitivityTable();
  } catch (error) {
    workshopSensitivityRows = [];
    workshopSensitivityColumns = [];
    ui.workshopSensitivityStatus.textContent = translationsFor("workshopPdfLoadError");
    console.error("Could not load workshop PDF sensitivity table:", error);
  } finally {
    ui.workshopProgress.hidden = true;
  }
}

function updateHomeSpecimenImageState() {
  const statusText = ui.homeSpecimenImageStatus.querySelector("[data-copy]");
  const imageLoaded = ui.homeSpecimenImage.complete && ui.homeSpecimenImage.naturalWidth > 0;
  if (imageLoaded) {
    ui.homeSpecimenImage.hidden = false;
    ui.homeSpecimenImageStatus.hidden = true;
    ui.homeSpecimenImageProgress.hidden = true;
    ui.homeSpecimen.classList.remove("is-image-loading", "has-image-error");
    return;
  }

  if (ui.homeSpecimenImage.complete) {
    ui.homeSpecimenImage.hidden = true;
    statusText.textContent = translationsFor("homeImageUnavailable");
    ui.homeSpecimenImageStatus.hidden = false;
    ui.homeSpecimenImageProgress.hidden = true;
    ui.homeSpecimen.classList.remove("is-image-loading");
    ui.homeSpecimen.classList.add("has-image-error");
    return;
  }

  ui.homeSpecimenImage.hidden = false;
  statusText.textContent = translationsFor("homeImageLoading");
  ui.homeSpecimenImageStatus.hidden = false;
  ui.homeSpecimenImageProgress.hidden = false;
  ui.homeSpecimen.classList.add("is-image-loading");
  ui.homeSpecimen.classList.remove("has-image-error");
}

function updateModeDescription(mode = state.mode) {
  const description = translationsFor(`${mode}Description`);
  ui.modeDescription.textContent = isModeAvailable(mode)
    ? description
    : `${description} ${translationsFor("modeUnavailable")}`;
}

function shuffled(values) {
  const result = [...values];
  for (let index = result.length - 1; index > 0; index -= 1) {
    const other = Math.floor(Math.random() * (index + 1));
    [result[index], result[other]] = [result[other], result[index]];
  }
  return result;
}

function dueForGem(gem, category = state.category, property = state.property) {
  const field = category === "properties" ? property : category;
  const entry = state.progress[`${gem.id}:${field}`];
  return entry && Number(entry.due) <= Date.now();
}

function chooseGem() {
  if (roundActive && roundQueue.length) {
    const position = state.mode === "matching" && state.goal.scope === "favorites"
      ? roundAnswered * 4
      : roundAnswered;
    currentGem = roundQueue[position % roundQueue.length];
    return;
  }
  if (roundActive && state.mode === "timed" && timedQuizCycle) {
    currentGem = timedQuizCycle.next();
    return;
  }
  const candidates = goalCandidates();
  reviewFallback = false;
  if (!candidates.length) {
    currentGem = gemstones[Math.floor(Math.random() * gemstones.length)] || null;
    return;
  }
  let pool = candidates;
  if (state.mode === "review") {
    const due = candidates.filter((gem) => dueForGem(gem));
    if (due.length) pool = due;
    else reviewFallback = true;
  }
  if (pool.length > 1 && currentGem) {
    const withoutPrevious = pool.filter((gem) => gem.id !== currentGem.id);
    if (withoutPrevious.length) pool = withoutPrevious;
  }
  currentGem = pool[Math.floor(Math.random() * pool.length)];
}

function createElement(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text !== undefined) element.textContent = text;
  return element;
}

function trackImageLoading(image, parent = image.parentElement) {
  if (!parent || image.complete) return;
  const progress = createElement("progress", "loading-progress image-loading-progress");
  progress.max = 1;
  progress.setAttribute("aria-label", translationsFor("loadingImageProgress"));
  parent.classList.add("has-image-loading-progress");
  parent.append(progress);
  const finish = () => {
    progress.remove();
    parent.classList.remove("has-image-loading-progress");
  };
  image.addEventListener("load", finish, { once: true });
  image.addEventListener("error", finish, { once: true });
}

function setGemImage(gem) {
  const oldImage = ui.figure.querySelector(".gem-image");
  if (oldImage) oldImage.remove();
  ui.figure.classList.remove("has-image");
  const imagePath = selectGemImage(gem, true);
  if (!imagePath) return;
  const image = createElement("img", "gem-image");
  image.alt = translationsFor("gemAlt");
  image.decoding = "async";
  image.src = new URL(`./${imagePath}`, document.baseURI).href;
  image.addEventListener("load", () => {
    ui.figure.classList.add("has-image");
    replayMotion(image, "is-entering", 380);
  }, { once: true });
  image.addEventListener("error", () => {
    image.remove();
    ui.figure.classList.remove("has-image");
  }, { once: true });
  ui.figure.insertBefore(image, document.querySelector("#gem-fallback"));
  trackImageLoading(image, ui.figure);
}

function splitColors(value) {
  if (!value) return [];
  return String(value).split(/[,;،]/).map((color) => color.trim()).filter(Boolean);
}

function renderColorReadout(gem) {
  const numericField = state.category === "properties" && ["density", "refractive_index"].includes(state.property)
    ? state.property
    : null;
  if (numericField) {
    const rawValue = gem.properties[numericField]?.[state.language];
    const value = numericField === "hardness" ? usableHardness(rawValue) : rawValue;
    const incompleteRange = numericField === "hardness" && value !== rawValue;
    const numbers = String(value || "").match(/-?\d+(?:[.,]\d+)?/g)?.map((part) => Number(part.replace(",", "."))) || [];
    const bounds = numericField === "hardness" ? [1, 10] : numericField === "density" ? [1, 8] : [1, 3];
    const low = numbers[0] ?? bounds[0];
    const high = incompleteRange ? low : numbers[1] ?? low;
    const left = Math.max(0, Math.min(100, ((low - bounds[0]) / (bounds[1] - bounds[0])) * 100));
    const right = Math.max(left + 2.5, Math.min(100, ((high - bounds[0]) / (bounds[1] - bounds[0])) * 100));
    ui.graphicLabel.textContent = getPropertyLabel(numericField);
    ui.colorSwatches.hidden = true;
    ui.propertyScale.hidden = false;
    ui.propertyScale.replaceChildren();
    const minimum = createElement("span", "", String(bounds[0]));
    const track = createElement("div", "property-scale-track");
    const range = createElement("span", "property-scale-range");
    range.style.left = `${left}%`;
    range.style.width = `${Math.max(2.5, right - left)}%`;
    track.append(range);
    const maximum = createElement("span", "", String(bounds[1]));
    ui.propertyScale.setAttribute("role", "meter");
    ui.propertyScale.setAttribute("aria-valuemin", String(bounds[0]));
    ui.propertyScale.setAttribute("aria-valuemax", String(bounds[1]));
    ui.propertyScale.setAttribute("aria-valuenow", String((low + high) / 2));
    ui.propertyScale.setAttribute("aria-valuetext", displayValue(value));
    ui.propertyScale.setAttribute("aria-label", `${getPropertyLabel(numericField)}: ${displayValue(value)}`);
    ui.propertyScale.append(minimum, track, maximum);
    ui.colorText.textContent = displayValue(value);
    ui.sourceNote.hidden = !incompleteRange;
    ui.sourceNote.textContent = incompleteRange ? translationsFor("incompleteHardness") : "";
    ui.colorReading.hidden = false;
    return;
  }

  const colors = [
    ...splitColors(gem.properties.color?.[state.language]),
    ...splitColors(gem.properties.other_colors?.[state.language]),
  ].slice(0, 7);
  ui.graphicLabel.textContent = translationsFor("colorReading");
  ui.colorSwatches.hidden = false;
  ui.propertyScale.hidden = true;
  ui.colorSwatches.replaceChildren();
  for (const color of colors) {
    const swatch = createElement("span", "color-swatch");
    const colorMap = colorNames[state.language];
    swatch.style.backgroundColor = colorMap[color.toLowerCase()] || "#8b9b97";
    swatch.title = color;
    swatch.setAttribute("aria-label", color);
    ui.colorSwatches.append(swatch);
  }
  ui.colorText.textContent = colors.slice(0, 3).join(", ");
  ui.sourceNote.hidden = true;
  ui.sourceNote.textContent = "";
  ui.colorReading.hidden = false;
}

function renderCrystalSystem(gem) {
  const rawSystems = gem.properties.crystal_system?.[state.language];
  ui.crystalSystemVisual.replaceChildren();
  ui.crystalSystemVisual.hidden = state.category !== "properties" || state.property !== "crystal_system" || !rawSystems;
  if (ui.crystalSystemVisual.hidden) return;

  const title = createElement("span", "crystal-diagram-label", translationsFor("crystalDiagram"));
  const systems = String(rawSystems).split(/[,;،]/).map((system) => system.trim()).filter(Boolean);
  const diagrams = createElement("div", "crystal-diagrams");
  for (const system of systems) {
    const normalized = normalizeAnswer(system);
    const kind = normalized.includes("hexagonal") ? "hexagonal"
      : normalized.includes("trigonal") ? "trigonal"
        : normalized.includes("tetragonal") ? "tetragonal"
          : normalized.includes("orthorhomb") ? "orthorhombic"
            : normalized.includes("monoclin") ? "monoclinic"
              : normalized.includes("triklin") || normalized.includes("triclin") ? "triclinic"
                : normalized.includes("kubisch") || normalized.includes("cubic") ? "cubic"
                  : normalized.includes("amorph") ? "amorphous"
                    : null;
    if (kind === "amorphous") {
      diagrams.append(createElement("span", "crystal-system-note", `${system} · ${translationsFor("noCrystalLattice")}`));
      continue;
    }
    const diagram = CRYSTAL_SYSTEM_IMAGES[kind];
    if (!diagram) continue;
    const sourceGem = gemstones.find((candidate) => candidate.id === diagram.stoneId);
    if (!sourceGem) continue;
    const sourceName = capitalizeName(sourceGem.name[state.language]);
    const image = createElement("img", "crystal-system-image");
    image.src = diagram.src;
    image.alt = translate("crystalImageAlt", { stone: sourceName, system });
    image.loading = "lazy";
    const caption = createElement("figcaption", "crystal-diagram-caption");
    caption.append(
      createElement("span", "crystal-system-name", system),
      createElement("span", "crystal-example", translate("crystalExample", { stone: sourceName })),
    );
    const source = createElement("a", "crystal-image-source", translate("crystalImageSource", { stone: sourceName }));
    source.href = sourceGem.source[state.language];
    source.target = "_blank";
    source.rel = "noreferrer";
    const item = createElement("figure", "crystal-diagram");
    item.append(image, caption, source);
    trackImageLoading(image, item);
    diagrams.append(item);
  }
  ui.crystalSystemVisual.append(title, diagrams);
}

function buildLearningTabs() {
  ui.learningTabs.replaceChildren();
  ui.tabs = [];
  for (const [category, labelKey] of learningOptions) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "learning-tab";
    button.dataset.category = category;
    const glyph = document.createElement("span");
    glyph.className = "tab-glyph";
    glyph.setAttribute("aria-hidden", "true");
    const label = document.createElement("span");
    label.className = "learning-tab-label";
    label.textContent = translationsFor(labelKey);
    button.append(glyph, label);
    button.addEventListener("click", () => {
      switchCategory(category);
      ui.learningAreaSelector.open = false;
      ui.learningAreaSummary.focus({ preventScroll: true });
    });
    ui.learningTabs.append(button);
    ui.tabs.push(button);
  }
  renderHeadings();
}

function learningIcon(category) {
  return category;
}

function renderHeadings() {
  const activeCategory = state.category === "properties" ? state.property : state.category;
  const activeOption = learningOptions.find(([category]) => category === activeCategory) || learningOptions[0];
  ui.learningAreaSummaryIcon.dataset.category = learningIcon(activeOption[0]);
  ui.learningAreaSummaryLabel.textContent = translationsFor(activeOption[1]);
  ui.learningAreaSummary.setAttribute("aria-label", translate("learningAreaPickerLabel", {
    area: translationsFor(activeOption[1]),
  }));
  ui.tabs.forEach((tab) => {
    const active = tab.dataset.category === activeCategory;
    tab.classList.toggle("is-active", active);
    if (active) tab.setAttribute("aria-current", "page");
    else tab.removeAttribute("aria-current");
    tab.disabled = state.mode === "timed" || !candidatesForLearningCategory(tab.dataset.category).length;
  });
  ui.modes.forEach((mode) => {
    const active = mode.dataset.mode === state.mode;
    mode.classList.toggle("is-active", active);
    mode.setAttribute("aria-pressed", String(active));
    mode.disabled = roundActive || !isModeAvailable(mode.dataset.mode);
  });
  updateModeDescription();
  ui.sequence.hidden = state.mode === "timed";
  ui.timedQuizStatus.hidden = !(roundActive && state.mode === "timed");
  updateTimedQuizStatus();
  ui.matchingVariants.hidden = state.mode !== "matching" || roundActive;
  const languageVariant = ui.matchingVariants.querySelector('[data-matching-variant="language"]');
  if (languageVariant) {
    languageVariant.hidden = state.category !== "names";
    if (state.category !== "names" && state.matchingVariant === "language") {
      state.matchingVariant = "image";
    }
  }
  ui.matchingVariants.querySelectorAll(".matching-variant").forEach((button) => {
    const active = button.dataset.matchingVariant === state.matchingVariant;
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-pressed", String(active));
    button.disabled = !isModeAvailable("matching", state.category, button.dataset.matchingVariant);
  });
  if (state.category === "names") {
    ui.pageTitle.textContent = translationsFor("names");
    ui.pageDescription.textContent = translationsFor("pageDescription");
    ui.question.textContent = translationsFor("questionName");
  } else if (state.category === "hardness") {
    ui.pageTitle.textContent = translationsFor("hardnessTab");
    ui.pageDescription.textContent = translationsFor("questionHardness");
    ui.question.textContent = translationsFor("questionHardness");
  } else {
    ui.pageTitle.textContent = translationsFor("propertiesTab");
    ui.pageDescription.textContent = getPropertyLabel();
    const propertyLabel = getPropertyLabel();
    ui.question.textContent = translate("questionProperty", {
      property: state.language === "de" ? propertyLabel : propertyLabel.toLowerCase(),
    });
  }
  ui.hint.textContent = state.category === "names"
    ? (state.language === "de" ? "Betrachte Form und Farbe des Steins." : "Study the stone's shape and color.")
    : state.category === "hardness"
      ? (state.language === "de" ? "Gib den Mohs-Wert so an, wie er in der Quelle steht." : "Enter the Mohs value as it appears in the source.")
      : (state.language === "de" ? "Jede Antwort führt zurück zum belegten Steckbrief." : "Every answer is tied back to its sourced profile.");
  if (state.mode === "review" && reviewFallback) ui.hint.textContent = translationsFor("noDue");
  ui.hint.hidden = state.mode === "flashcard";
}

function renderSpecimen() {
  if (!currentGem) return;
  const sourceIndex = Number.parseInt(currentGem.id.slice(-3), 10);
  ui.index.textContent = `${String(sourceIndex).padStart(3, "0")} / ${String(gemstones.length).padStart(3, "0")}`;
  setGemImage(currentGem);
  ui.specimenName.textContent = capitalizeName(currentGem.name[state.language]) || "";
  ui.specimenName.hidden = state.category === "names";
  ui.specimenFamily.textContent = currentGem.family[state.language] || "";
  ui.specimenFamily.hidden = state.category === "names";
  renderColorReadout(currentGem);
  renderCrystalSystem(currentGem);
  ui.source.href = currentGem.source[state.language];
  ui.source.hidden = false;
  const isMarked = state.markedStones.includes(currentGem.id);
  ui.bookmark.setAttribute("aria-pressed", String(isMarked));
  ui.bookmark.classList.toggle("is-marked", isMarked);
  ui.sequence.textContent = `${Math.max(1, sessionNumber)} / ${roundLength}`;
  updateTimedQuizStatus();
}

function replayMotion(element, className, duration = 400) {
  if (!element || !className) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  element.classList.remove(className);
  void element.offsetWidth;
  element.classList.add(className);
  window.setTimeout(() => element.classList.remove(className), duration);
}

function showFeedback(message, kind = "note", answer, answerLabel = message) {
  ui.feedback.hidden = false;
  ui.feedback.className = `feedback is-${kind === "correct" ? "correct" : kind === "incorrect" ? "incorrect" : "note"}`;
  if (answer !== undefined) {
    const feedbackParts = [];
    if (answerLabel !== message) feedbackParts.push(createElement("span", "feedback-status", message));
    feedbackParts.push(
      createElement("span", "feedback-answer-label", answerLabel),
      createElement("strong", "feedback-answer", answer),
    );
    ui.feedback.replaceChildren(...feedbackParts);
  } else {
    ui.feedback.textContent = message;
  }
  replayMotion(ui.feedback, "is-entering", 240);
  const figureMotion = kind === "correct" ? "is-correct" : kind === "incorrect" ? "is-incorrect" : "";
  const motionDuration = kind === "correct" ? 1200 : kind === "incorrect" ? 760 : 540;
  replayMotion(ui.figure, figureMotion, motionDuration);
}

function hideFeedback() {
  ui.feedback.hidden = true;
  ui.feedback.textContent = "";
  ui.feedback.className = "feedback";
}

function numericAnswerMatches(user, expected) {
  const numberPattern = /-?\d+(?:[.,]\d+)?/g;
  const entered = String(user).match(numberPattern)?.map((value) => Number(value.replace(",", ".")));
  const sourced = String(expected).match(numberPattern)?.map((value) => Number(value.replace(",", ".")));
  if (!entered?.length || !sourced?.length || entered.length !== sourced.length) return false;
  return entered.every((value, index) => Math.abs(value - sourced[index]) < 0.0001);
}

function answersMatch(user, expected) {
  if (state.category === "names" && currentGem) {
    return [currentGem.name.de, currentGem.name.en].some((name) => normalizeAnswer(user) === normalizeAnswer(name));
  }
  if (Array.isArray(expected)) {
    const entered = normalizeAnswer(user).split(" ").filter(Boolean);
    const expectedNames = expected.map(normalizeAnswer);
    return entered.length > 0 && entered.every((part) => expectedNames.some((name) => name.includes(part)));
  }
  if (state.category === "hardness" || (state.category === "properties" && ["hardness", "density", "refractive_index"].includes(state.property))) {
    if (numericAnswerMatches(user, expected)) return true;
  }
  return normalizeAnswer(user) === normalizeAnswer(expected);
}

function markDailyPractice() {
  const day = todayKey();
  if (!state.daily[day]) state.daily[day] = { completed: 0 };
  state.daily[day].completed += 1;
}

function weekKey(date = new Date()) {
  const monday = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  monday.setDate(monday.getDate() - ((monday.getDay() + 6) % 7));
  return todayKey(monday);
}

function dayGap(from, to) {
  return Math.round((new Date(`${to}T12:00:00`) - new Date(`${from}T12:00:00`)) / 86400000);
}

function currentRankIndex(ownedCount = state.gamification.ownedStones.length) {
  return RANK_THRESHOLDS.reduce((index, threshold, candidate) => (ownedCount >= threshold ? candidate : index), 0);
}

function addSeal(seal) {
  if (!state.gamification.seals.includes(seal)) state.gamification.seals.push(seal);
}

function refreshExpeditionWindows() {
  const gamification = state.gamification;
  const day = todayKey();
  const week = weekKey();
  if (gamification.dailyExpedition.day !== day) {
    gamification.dailyExpedition = { day, correct: 0 };
  }
  if (gamification.weeklyExpedition.week !== week) {
    gamification.weeklyExpedition = { week, masteredStones: [] };
  }
}

function updateFundserie() {
  const fundserie = state.gamification.fundserie;
  const day = todayKey();
  if (fundserie.lastDay === day) return;
  const gap = fundserie.lastDay ? dayGap(fundserie.lastDay, day) : 0;
  fundserie.days = gap === 1 ? fundserie.days + 1 : 1;
  fundserie.lastDay = day;
  if (fundserie.days >= 7) addSeal("streak");
}

function preserveFundserie() {
  const fundserie = state.gamification.fundserie;
  const day = todayKey();
  const week = weekKey();
  if (!fundserie.lastDay || dayGap(fundserie.lastDay, day) !== 2 || fundserie.lastGraceWeek === week) return;
  fundserie.lastDay = todayKey(new Date(Date.now() - 86400000));
  fundserie.lastGraceWeek = week;
  persist();
  ui.streakFeedback.textContent = translationsFor("streakPreserved");
  ui.streakFeedback.hidden = false;
}

function updateCollectionSeals() {
  const owned = new Set(state.gamification.ownedStones);
  if (FOUNDATION_STONE_IDS.every((id) => owned.has(id))) addSeal("twenty");
}

function playFeedbackSound(kind) {
  if (!state.soundEnabled) return;
  const AudioContext = window.AudioContext || window.webkitAudioContext;
  const cue = FEEDBACK_SOUND_CUES[kind];
  if (!AudioContext || !cue) return;
  try {
    feedbackAudioContext ||= new AudioContext();
    if (feedbackAudioContext.state === "suspended") {
      void feedbackAudioContext.resume().catch((error) => console.warn("Could not resume feedback sound:", error));
    }
    const start = feedbackAudioContext.currentTime;
    for (const [frequency, offset, duration, peak] of cue) {
      const oscillator = feedbackAudioContext.createOscillator();
      const volume = feedbackAudioContext.createGain();
      oscillator.type = "sine";
      oscillator.frequency.setValueAtTime(frequency, start + offset);
      volume.gain.setValueAtTime(0.0001, start + offset);
      volume.gain.exponentialRampToValueAtTime(peak, start + offset + 0.015);
      volume.gain.exponentialRampToValueAtTime(0.0001, start + offset + duration);
      oscillator.connect(volume);
      volume.connect(feedbackAudioContext.destination);
      oscillator.start(start + offset);
      oscillator.stop(start + offset + duration + 0.01);
    }
  } catch (error) {
    console.warn("Could not play feedback sound:", error);
  }
}

function vibrateForOutcome(kind) {
  const pattern = HAPTIC_PATTERNS[kind];
  if (!pattern || typeof navigator.vibrate !== "function") return;
  navigator.vibrate(pattern);
}

function bindControlSounds() {
  document.addEventListener("click", (event) => {
    const target = event.target instanceof Element ? event.target.closest("button, summary") : null;
    if (!target || target.disabled || target.closest("#answer-area")) return;
    playFeedbackSound("click");
  });
  document.addEventListener("change", (event) => {
    if (event.target instanceof HTMLSelectElement) playFeedbackSound("click");
  });
}

function recordCorrectRecognition(gem, entry) {
  const gamification = state.gamification;
  refreshExpeditionWindows();
  const rankBefore = currentRankIndex();
  updateFundserie();

  const daily = gamification.dailyExpedition;
  daily.correct += 1;

  const weekly = gamification.weeklyExpedition;
  const masteredBefore = gamification.ownedStones.includes(gem.id);
  const hasMastery = entry.repetitions >= 3 || Object.entries(state.progress).some(([key, progress]) =>
    key.startsWith(`${gem.id}:`) && Number(progress.repetitions) >= 3);
  if (hasMastery && !masteredBefore) {
    gamification.ownedStones.push(gem.id);
    if (!weekly.masteredStones.includes(gem.id)) weekly.masteredStones.push(gem.id);
  }
  if (weekly.masteredStones.length >= 10) addSeal("collector");
  updateCollectionSeals();
  if (currentRankIndex() > rankBefore) {
    ui.rankName.classList.remove("is-new-rank");
    requestAnimationFrame(() => ui.rankName.classList.add("is-new-rank"));
  }
}

function recordResult(gem, correct) {
  const field = state.category === "properties" ? state.property : state.category;
  const key = `${gem.id}:${field}`;
  const entry = state.progress[key] || { repetitions: 0, lapses: 0, due: 0 };
  if (roundActive && roundFavoriteTarget.has(gem.id)) {
    if (correct) roundFavoriteCorrect.add(gem.id);
    else roundFavoriteErrors.add(gem.id);
  }
  if (correct) {
    const intervals = [1, 3, 7, 14, 30];
    entry.repetitions += 1;
    const days = intervals[Math.min(entry.repetitions - 1, intervals.length - 1)];
    entry.due = Date.now() + days * 24 * 60 * 60 * 1000;
    entry.lastResult = "correct";
    recordCorrectRecognition(gem, entry);
  } else {
    entry.lapses += 1;
    entry.repetitions = 0;
    entry.due = Date.now() + 10 * 60 * 1000;
    entry.lastResult = "incorrect";
  }
  entry.lastSeen = Date.now();
  state.progress[key] = entry;
  markDailyPractice();
  sessionNumber += 1;
  persist();
}

function countRoundResult(correct) {
  if (!roundActive) return;
  roundAnswered += 1;
  roundCorrect = state.mode === "timed"
    ? LernsteinTimedQuiz.addPoint(roundCorrect, correct)
    : roundCorrect + (correct ? 1 : 0);
  ui.sequence.textContent = `${Math.min(roundAnswered + 1, roundLength)} / ${roundLength}`;
  updateTimedQuizStatus();
}

function completeAnswer(userAnswer) {
  if (hasAnswered || !currentGem) return;
  if (state.mode === "timed" && timedQuizCountdown
    && LernsteinTimedQuiz.remainingSeconds(timedQuizCountdown.deadline, performance.now()) === 0) {
    finishRound();
    return;
  }
  const expected = expectedForCurrent();
  const correct = answersMatch(userAnswer, expected);
  hasAnswered = true;
  if (state.mode === "choice") markChoiceFeedback(userAnswer, expected);
  countRoundResult(correct);
  if (state.mode === "timed") {
    timedQuizReview.push(LernsteinTimedQuiz.createReviewEntry(currentGem, userAnswer, correct));
  }
  recordResult(currentGem, correct);
  playFeedbackSound(correct ? "correct" : "incorrect");
  vibrateForOutcome(correct ? "correct" : "incorrect");
  if (state.mode === "timed") {
    showFeedback(
      translationsFor(correct ? "correct" : "quizNotQuite"),
      correct ? "correct" : "incorrect",
      displayValue(expected),
      translationsFor("quizAnswerLabel"),
    );
    disableCurrentControls();
    const continueButton = ui.answerArea.querySelector(".answer-form button[type=submit]");
    if (continueButton) {
      continueButton.textContent = translationsFor("continueQuestion");
      continueButton.focus({ preventScroll: true });
    }
    renderProgress();
    return;
  }
  const feedbackMessage = correct ? translationsFor("correct") : translationsFor("incorrect");
  showFeedback(feedbackMessage, correct ? "correct" : "incorrect", correct ? undefined : displayValue(expected));
  ui.next.hidden = state.mode === "type";
  disableCurrentControls();
  if (state.mode === "type") {
    const continueButton = ui.answerArea.querySelector(".answer-form button[type=submit]");
    if (continueButton) {
      continueButton.textContent = translationsFor("continueQuestion");
      continueButton.focus({ preventScroll: true });
    }
  } else {
    ui.next.focus({ preventScroll: true });
  }
  renderProgress();
}

function markChoiceFeedback(userAnswer, expected) {
  const selectedAnswer = normalizeAnswer(userAnswer);
  ui.answerArea.querySelectorAll(".choice-option").forEach((button) => {
    const value = button.dataset.answerValue || "";
    const isCorrect = answersMatch(value, expected);
    const isSelected = normalizeAnswer(value) === selectedAnswer;
    button.classList.toggle("is-correct", isCorrect);
    button.classList.toggle("is-incorrect", isSelected && !isCorrect);
  });
}

function disableCurrentControls() {
  ui.answerArea.querySelectorAll("input, button").forEach((control) => {
    if ((state.mode === "type" || state.mode === "timed")
      && control.matches(".answer-form button[type=submit]")) return;
    if (control !== ui.next) control.disabled = true;
  });
}

function renderTypedAnswer() {
  const form = createElement("form", "answer-form");
  const input = createElement("input", "answer-input");
  input.id = "answer-input";
  input.name = "answer";
  input.type = "text";
  input.autocomplete = "off";
  input.autocapitalize = "none";
  input.required = true;
  input.placeholder = translationsFor("answerPlaceholder");
  input.setAttribute("aria-label", translate("answerFor", { name: currentGem.name[state.language] }));
  input.disabled = hasAnswered;
  const submit = createElement("button", "primary-button", translationsFor("check"));
  submit.type = "submit";
  submit.disabled = hasAnswered;
  form.append(input, submit);
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (hasAnswered) {
      nextQuestion();
      return;
    }
    completeAnswer(input.value);
  });
  ui.answerArea.append(form);
}

function optionValues() {
  const expected = expectedForCurrent();
  const eligible = goalCandidates().filter((gem) => gem.id !== currentGem.id);
  const wrong = shuffled(eligible)
    .map((gem) => getExpectedValue(gem))
    .filter((value) => value !== null && normalizeAnswer(displayValue(value)) !== normalizeAnswer(displayValue(expected)))
    .filter((value, index, values) => values.findIndex((other) => normalizeAnswer(displayValue(other)) === normalizeAnswer(displayValue(value))) === index)
    .slice(0, 3);
  return shuffled([expected, ...wrong]);
}

function renderChoices() {
  const list = createElement("div", "choice-list");
  const letters = ["A", "B", "C", "D"];
  optionValues().forEach((value, index) => {
    const button = createElement("button", "choice-option");
    button.type = "button";
    button.disabled = hasAnswered;
    const letter = createElement("span", "option-letter", letters[index]);
    letter.setAttribute("aria-hidden", "true");
    const label = createElement("span", "", displayValue(value));
    button.dataset.answerValue = displayValue(value);
    button.append(letter, label);
    button.addEventListener("click", () => completeAnswer(displayValue(value)));
    list.append(button);
  });
  ui.answerArea.append(list);
}

function appendFlashcardRatingActions(wrapper) {
  const actions = createElement("div", "flashcard-actions");
  const again = createElement("button", "soft-button is-retry", translationsFor("practiceAgain"));
  again.type = "button";
  again.addEventListener("click", () => rateFlashcard(false));
  const knew = createElement("button", "soft-button is-success", translationsFor("knewIt"));
  knew.type = "button";
  knew.addEventListener("click", () => rateFlashcard(true));
  actions.append(again, knew);
  wrapper.append(actions);
  return actions;
}

function renderFlashcard() {
  const isFlipCard = state.mode === "flashcard";
  const answerLabel = getFlashcardAnswerLabel();
  const wrapper = createElement("div", `flashcard-wrap${isFlipCard ? " is-flip-card" : ""}`);
  const card = createElement("button", `flashcard${isFlipCard ? " flashcard-flip" : ""}`);
  card.type = "button";
  card.setAttribute("aria-expanded", String(answerRevealed));
  const imagePath = selectGemImage(currentGem);
  if (isFlipCard) {
    card.classList.toggle("is-revealed", answerRevealed);
    card.setAttribute(
      "aria-label",
      answerRevealed
        ? `${answerLabel}: ${displayValue(expectedForCurrent())}`
        : translationsFor("flashcardRevealPrompt"),
    );
    const front = createElement("span", "flashcard-face flashcard-front");
    front.setAttribute("aria-hidden", String(answerRevealed));
    if (imagePath) {
      const image = createElement("img", "flashcard-specimen");
      image.src = new URL(`./${imagePath}`, document.baseURI).href;
      image.alt = "";
      image.loading = "lazy";
      front.append(image);
      trackImageLoading(image, front);
    }
    front.append(createElement("span", "flashcard-label", translationsFor("flashcardRevealPrompt")));
    const back = createElement("span", "flashcard-face flashcard-back");
    back.setAttribute("aria-hidden", String(!answerRevealed));
    back.append(
      createElement("span", "flashcard-label", answerLabel),
      createElement("strong", "flashcard-value", displayValue(expectedForCurrent())),
    );
    card.append(front, back);
    card.disabled = answerRevealed || hasAnswered;
    card.addEventListener("click", () => {
      if (answerRevealed) return;
      playFeedbackSound("click");
      answerRevealed = true;
      card.classList.add("is-revealed");
      card.setAttribute("aria-expanded", "true");
      card.setAttribute("aria-label", `${answerLabel}: ${displayValue(expectedForCurrent())}`);
      card.disabled = true;
      front.setAttribute("aria-hidden", "true");
      back.setAttribute("aria-hidden", "false");
      appendFlashcardRatingActions(wrapper);
      ui.answerArea.querySelector(".flashcard-actions button")?.focus({ preventScroll: true });
    });
    wrapper.append(card);
    if (answerRevealed) appendFlashcardRatingActions(wrapper);
    ui.answerArea.append(wrapper);
    return;
  }
  if (imagePath) {
    const image = createElement("img", "flashcard-specimen");
    image.src = new URL(`./${imagePath}`, document.baseURI).href;
    image.alt = translationsFor("gemAlt");
    image.loading = "lazy";
    card.append(image);
    trackImageLoading(image, card);
  }
  const label = createElement("span", "flashcard-label", answerRevealed ? translationsFor("knewIt") : translationsFor("reveal"));
  if (answerRevealed) {
    const value = createElement("strong", "flashcard-value", displayValue(expectedForCurrent()));
    card.append(createElement("span", "flashcard-label", answerLabel), value);
  } else {
    card.append(label);
  }
  card.disabled = hasAnswered;
  card.addEventListener("click", () => {
    playFeedbackSound("click");
    answerRevealed = true;
    renderAnswerArea();
  });
  wrapper.append(card);
  if (answerRevealed) {
    const actions = appendFlashcardRatingActions(wrapper);
    if (hasAnswered) actions.querySelectorAll("button").forEach((button) => { button.disabled = true; });
  }
  ui.answerArea.append(wrapper);
}

function rateFlashcard(correct) {
  if (hasAnswered) return;
  hasAnswered = true;
  countRoundResult(correct);
  recordResult(currentGem, correct);
  playFeedbackSound(correct ? "correct" : "incorrect");
  vibrateForOutcome(correct ? "correct" : "incorrect");
  if (state.mode === "flashcard" || state.mode === "review") {
    renderProgress();
    nextQuestion();
    return;
  }
  const message = correct ? translationsFor("correct") : translationsFor("incorrect");
  showFeedback(message, correct ? "correct" : "incorrect", correct ? undefined : displayValue(expectedForCurrent()));
  ui.next.hidden = false;
  renderAnswerArea();
  ui.next.focus({ preventScroll: true });
  renderProgress();
}

function renderMatching() {
  if (!matchData) createMatchData();
  if (!matchData) {
    ui.answerArea.append(createElement("p", "empty-state", translationsFor("noSourceData")));
    return;
  }
  const board = createElement("div", "matching-board");
  const left = createElement("div", "matching-column");
  const right = createElement("div", "matching-column");
  left.append(createElement("span", "matching-heading", translationsFor("propertyName")));
  const rightHeading = state.category === "names"
    ? (state.matchingVariant === "language" ? translationsFor("otherLanguage") : translationsFor("displayPair"))
    : getPropertyLabel();
  right.append(createElement("span", "matching-heading", rightHeading));
  const rightOrder = matchData.rightOrder;
  for (const pair of matchData.pairs) {
    const button = createElement("button", "match-option", capitalizeName(pair.gem.name[state.language]));
    button.type = "button";
    button.dataset.side = "left";
    button.dataset.gemId = pair.gem.id;
    if (matchData.matched.has(pair.gem.id)) {
      button.classList.add("is-matched");
      button.disabled = true;
    } else if (matchSelectedId === pair.gem.id) {
      button.classList.add("is-selected");
    }
    button.addEventListener("click", () => selectMatch("left", pair.gem.id));
    left.append(button);
  }
  for (const [index, pair] of rightOrder.entries()) {
    const button = createElement("button", "match-option");
    button.type = "button";
    button.dataset.side = "right";
    button.dataset.gemId = pair.gem.id;
    if (matchData.matched.has(pair.gem.id)) {
      button.classList.add("is-matched");
      button.disabled = true;
    }
    if (state.category !== "names") {
      button.textContent = capitalizeName(displayValue(pair.value));
    } else if (state.matchingVariant === "language") {
      button.textContent = capitalizeName(displayValue(pair.value));
    } else {
      const image = createElement("img", "match-image");
      image.src = new URL(`./${pair.gem.image}`, document.baseURI).href;
      image.alt = `${translationsFor("displayPair")} ${index + 1}`;
      image.loading = "lazy";
      button.append(image);
      trackImageLoading(image, button);
    }
    button.addEventListener("click", () => selectMatch("right", pair.gem.id));
    right.append(button);
  }
  board.append(left, right);
  ui.answerArea.append(board);
}

function createMatchData() {
  const eligible = goalCandidates();
  if (distinctMatchingCandidates(eligible).length < 4) {
    matchData = null;
    return;
  }
  let candidates;
  if (roundActive && state.goal.scope === "favorites") {
    candidates = roundQueue.slice(roundAnswered * 4);
  } else {
    candidates = shuffled(eligible);
  }
  let pool = distinctMatchingCandidates(candidates);
  if (pool.length < 4) pool = distinctMatchingCandidates(shuffled(eligible));
  if (pool.length < 4) {
    matchData = null;
    return;
  }
  matchData = {
    pairs: pool.map((gem) => ({
      gem,
      value: state.category === "names" && state.matchingVariant === "language"
        ? gem.name[state.language === "de" ? "en" : "de"]
        : getExpectedValue(gem),
    })),
    matched: new Set(),
  };
  matchData.rightOrder = shuffled(matchData.pairs);
  matchSelectedId = null;
}

function selectMatch(side, gemId) {
  if (hasAnswered || !matchData) return;
  if (side === "left") {
    playFeedbackSound("click");
    matchSelectedId = gemId;
    hideFeedback();
    renderAnswerArea();
    return;
  }
  if (!matchSelectedId) {
    playFeedbackSound("click");
    showFeedback(translationsFor("selectPair"), "note");
    return;
  }
  if (matchSelectedId === gemId) {
    matchData.matched.add(gemId);
    const matchedGem = matchData.pairs.find((pair) => pair.gem.id === gemId)?.gem;
    if (matchedGem) recordResult(matchedGem, true);
    matchSelectedId = null;
    hideFeedback();
    if (matchData.matched.size === matchData.pairs.length) {
      hasAnswered = true;
      countRoundResult(true);
      playFeedbackSound("correct");
      vibrateForOutcome("correct");
      showFeedback(translationsFor("allMatched"), "correct");
      ui.next.hidden = false;
      ui.next.focus({ preventScroll: true });
    } else {
      playFeedbackSound("click");
    }
    renderAnswerArea();
    return;
  }
  for (const id of [matchSelectedId, gemId]) {
    if (roundFavoriteTarget.has(id)) roundFavoriteErrors.add(id);
  }
  matchSelectedId = null;
  playFeedbackSound("incorrect");
  vibrateForOutcome("incorrect");
  showFeedback(translationsFor("wrongPair"), "incorrect");
  renderAnswerArea();
}

function renderAnswerArea() {
  ui.answerArea.replaceChildren();
  if (!currentGem) {
    ui.answerArea.append(createElement("p", "empty-state", translationsFor("noSourceData")));
    return;
  }
  const expected = expectedForCurrent();
  if (expected === null) {
    const message = state.category === "properties" && state.property === "formation"
      ? translationsFor("unavailableFormation")
      : translationsFor("noQuestions");
    ui.answerArea.append(createElement("p", "empty-state", message));
    return;
  }
  if (state.mode === "matching") {
    renderMatching();
  } else if (state.mode === "flashcard" || state.mode === "review") {
    renderFlashcard();
  } else if (state.mode === "choice") {
    renderChoices();
  } else {
    renderTypedAnswer();
  }
}

function renderQuestion() {
  if (!currentGem) {
    ui.answerArea.replaceChildren(createElement("p", "empty-state", translationsFor("loading")));
    return;
  }
  hasAnswered = false;
  answerRevealed = false;
  matchData = null;
  matchSelectedId = null;
  hideFeedback();
  ui.next.hidden = true;
  renderHeadings();
  renderSpecimen();
  renderAnswerArea();
}

function nextQuestion() {
  if (!roundActive) return;
  if (state.mode !== "timed" && roundAnswered >= roundLength) {
    finishRound();
    return;
  }
  chooseGem();
  sessionNumber = roundAnswered + 1;
  renderQuestion();
  ui.answerArea.querySelector("input, button:not([disabled])")?.focus({ preventScroll: true });
  replayMotion(document.querySelector(".specimen-side"), "is-entering", 380);
  replayMotion(document.querySelector(".exercise-side"), "is-entering", 440);
}

function getModeLabel() {
  const labelKeys = {
    type: "type",
    flashcard: "flashcard",
    choice: "choice",
    matching: "matching",
    review: "review",
    timed: "timed",
  };
  return translationsFor(labelKeys[state.mode] || "type");
}

function setRoundControlsVisible(active) {
  document.body.classList.toggle("round-active", active);
  document.body.classList.toggle("round-flashcard", active && state.mode === "flashcard");
  document.body.classList.toggle("round-typed-answer", active && state.mode === "type");
  ui.learningTabsShell.hidden = active;
  if (active) ui.learningAreaSelector.open = false;
  document.querySelector(".study-heading").hidden = active;
  document.querySelector(".progress-section").hidden = active;
  document.querySelector(".collection-section").hidden = active;
  document.querySelector(".topbar").hidden = active;
  ui.roundStart.hidden = active;
  ui.roundConfig.hidden = active;
  ui.roundResult.hidden = true;
  ui.leaveRoundButton.hidden = !active;
  ui.modes.forEach((button) => {
    button.disabled = active;
  });
  ui.next.hidden = true;
  ui.source.hidden = !active;
  ui.bookmark.hidden = !active;
  document.querySelector(".exercise-topline").hidden = !active;
  document.querySelector(".question-block").hidden = !active;
  ui.answerArea.hidden = !active;
  ui.feedback.hidden = true;
  ui.sequence.textContent = active ? `${Math.min(roundAnswered + 1, roundLength)} / ${roundLength}` : "0 / 0";
  ui.sequence.hidden = state.mode === "timed";
  ui.timedQuizStatus.hidden = !(active && state.mode === "timed");
  updateTimedQuizStatus();
}

function updateTimedQuizStatus() {
  if (!ui.timedQuizStatus) return;
  ui.timedQuizScore.textContent = translate("timedScore", { score: roundCorrect });
  if (currentGem) {
    const tier = LernsteinTimedQuiz.availabilityTier(currentGem);
    ui.timedQuizTier.textContent = translate("timedTier", { tier: translationsFor(`tier${tier[0].toUpperCase()}${tier.slice(1)}`) });
  } else {
    ui.timedQuizTier.textContent = "";
  }
  if (!timedQuizCountdown) {
    ui.timedQuizTimer.textContent = translate("timedTimer", { time: "1:00" });
    return;
  }
  const seconds = LernsteinTimedQuiz.remainingSeconds(timedQuizCountdown.deadline, performance.now());
  const time = `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
  ui.timedQuizTimer.textContent = translate("timedTimer", { time });
}

function stopTimedQuizTimer() {
  timedQuizCountdown?.stop();
  timedQuizCountdown = null;
}

function startTimedQuizTimer() {
  stopTimedQuizTimer();
  timedQuizCountdown = LernsteinTimedQuiz.startCountdown({
    now: () => performance.now(),
    schedule: (callback, interval) => window.setInterval(callback, interval),
    cancel: (intervalId) => window.clearInterval(intervalId),
    onTick: (seconds) => {
      const time = `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
      ui.timedQuizTimer.textContent = translate("timedTimer", { time });
      if (seconds === 0) finishRound();
    },
  });
  updateTimedQuizStatus();
}

function showRoundSetup() {
  stopTimedQuizTimer();
  timedQuizReview = [];
  ui.timedQuizReview.replaceChildren();
  ui.timedQuizReviewPanel.hidden = true;
  setTopbarMenuOpen(false);
  document.body.classList.remove("round-active");
  document.body.classList.remove("round-typed-answer");
  document.body.classList.remove("round-result-active");
  ui.learningTabsShell.hidden = false;
  ui.learningTabs.hidden = false;
  document.querySelector(".topbar").hidden = false;
  document.querySelector(".study-heading").hidden = false;
  document.querySelector(".progress-section").hidden = false;
  document.querySelector(".collection-section").hidden = false;
  roundActive = false;
  updateViewportInsets();
  roundAnswered = 0;
  roundCorrect = 0;
  roundQueue = [];
  timedQuizCycle = null;
  roundLength = ROUND_LENGTH;
  ui.timedQuizStatus.hidden = true;
  ui.sequence.hidden = state.mode === "timed";
  ui.roundConfig.hidden = false;
  ui.homeConfig.hidden = false;
  ui.workbench.hidden = true;
  ui.roundStart.hidden = false;
  ui.roundResult.hidden = true;
  ui.leaveRoundButton.hidden = true;
  ui.sequence.textContent = "0 / 0";
  ui.next.hidden = true;
  ui.source.hidden = true;
  ui.bookmark.hidden = true;
  document.querySelector(".exercise-topline").hidden = true;
  document.querySelector(".question-block").hidden = true;
  ui.answerArea.hidden = true;
  ui.feedback.hidden = true;
  updateGoalControls();
  updateGreeting();
}

function leaveRound() {
  if (!roundActive) return;
  showRoundSetup();
  renderProgress();
  persist();
}

function startRound() {
  let candidates = goalCandidates(state.mode === "timed" ? "names" : state.category);
  reviewFallback = false;
  if (state.mode === "review") {
    const due = candidates.filter((gem) => dueForGem(gem));
    if (due.length) candidates = due;
    else reviewFallback = true;
  }
  if (!candidates.length || !isModeAvailable(state.mode)) {
    updateGoalControls();
    return;
  }
  setTopbarMenuOpen(false);
  roundLength = state.mode === "timed"
    ? candidates.length
    : state.goal.scope === "favorites"
    ? state.mode === "matching" ? Math.ceil(candidates.length / 4) : candidates.length
    : Math.min(ROUND_LENGTH, candidates.length);
  if (state.mode === "timed") {
    roundQueue = [];
    timedQuizCycle = LernsteinTimedQuiz.createCandidateCycle(candidates);
  } else {
    roundQueue = shuffled(candidates).slice(0, state.goal.scope === "favorites" ? candidates.length : roundLength);
    timedQuizCycle = null;
  }
  roundFavoriteTarget = state.goal.scope === "favorites" ? new Set(candidates.map((gem) => gem.id)) : new Set();
  roundFavoriteCorrect = new Set();
  roundFavoriteErrors = new Set();
  timedQuizReview = [];
  ui.timedQuizReview.replaceChildren();
  ui.timedQuizReviewPanel.hidden = true;
  roundActive = true;
  roundAnswered = 0;
  roundCorrect = 0;
  roundSealsStart = state.gamification.seals.length;
  roundRankStart = currentRankIndex();
  refreshExpeditionWindows();
  roundMasteredStart = state.gamification.weeklyExpedition.masteredStones.length;
  sessionNumber = 1;
  ui.homeConfig.hidden = true;
  ui.workbench.hidden = false;
  setRoundControlsVisible(true);
  chooseGem();
  renderQuestion();
  if (state.mode === "timed") startTimedQuizTimer();
  replayMotion(ui.workbench, "is-entering", 360);
  replayMotion(document.querySelector(".specimen-side"), "is-entering", 380);
  replayMotion(document.querySelector(".exercise-side"), "is-entering", 440);
  updateViewportInsets();
  document.querySelector(".workbench").scrollIntoView({ behavior: "smooth", block: "start" });
}

function renderTimedQuizReview() {
  const statusLabels = {
    correct: "timedReviewCorrect",
    incorrect: "timedReviewIncorrect",
    unanswered: "timedReviewUnanswered",
  };
  ui.timedQuizReview.replaceChildren();
  timedQuizReview.forEach((entry) => {
    const item = createElement("li", "timed-quiz-review-item");
    const correctName = capitalizeName(entry.correctName[state.language]);
    const image = createElement("img", "timed-quiz-review-image");
    image.src = new URL(`./${entry.image}`, document.baseURI).href;
    image.alt = translate("timedReviewImageAlt", { name: correctName });
    image.loading = "lazy";
    const copy = createElement("div", "timed-quiz-review-copy");
    const status = createElement(
      "span",
      `timed-quiz-review-status is-${entry.status}`,
      translationsFor(statusLabels[entry.status]),
    );
    const name = createElement("strong", "timed-quiz-review-name", correctName);
    const attempt = entry.status === "unanswered"
      ? translationsFor("timedReviewUnanswered")
      : entry.givenAnswer || translationsFor("timedReviewBlankAnswer");
    const answer = createElement(
      "span",
      "timed-quiz-review-answer",
      translate("timedReviewAttempt", { answer: attempt }),
    );
    copy.append(status, name, answer);
    item.append(image, copy);
    ui.timedQuizReview.append(item);
  });
  ui.timedQuizReviewPanel.hidden = timedQuizReview.length === 0;
}

function finishRound() {
  if (!roundActive) return;
  stopTimedQuizTimer();
  if (state.mode === "timed" && !hasAnswered && currentGem) {
    timedQuizReview.push(LernsteinTimedQuiz.createReviewEntry(currentGem, null, null));
  }
  const completionCue = state.mode === "timed" ? "quiz-complete" : "lesson-complete";
  playFeedbackSound(completionCue);
  vibrateForOutcome(completionCue);
  document.body.classList.remove("round-active");
  ui.learningTabsShell.hidden = false;
  ui.learningTabs.hidden = false;
  document.querySelector(".topbar").hidden = false;
  document.querySelector(".study-heading").hidden = false;
  document.querySelector(".progress-section").hidden = false;
  document.querySelector(".collection-section").hidden = false;
  roundActive = false;
  refreshExpeditionWindows();
  addSeal("first");
  if (state.mode !== "timed" && roundCorrect === roundLength) addSeal("perfect");
  if (roundFavoriteTarget.size
    && [...roundFavoriteTarget].every((id) => roundFavoriteCorrect.has(id))
    && roundFavoriteErrors.size === 0) addSeal("favorites");
  if (state.goal.scope === "family" && state.goal.group) {
    if (!state.gamification.groupRounds.includes(state.goal.group)) {
      state.gamification.groupRounds.push(state.goal.group);
    }
    const allFamilies = new Set(gemstones.map((gem) => gem.family.de).filter(Boolean));
    if ([...allFamilies].every((family) => state.gamification.groupRounds.includes(family))) addSeal("groups");
  }
  setRoundControlsVisible(false);
  ui.roundStart.hidden = true;
  ui.roundConfig.hidden = true;
  ui.roundResult.hidden = false;
  ui.learningTabsShell.hidden = true;
  const newStones = Math.max(0, state.gamification.weeklyExpedition.masteredStones.length - roundMasteredStart);
  const newSeals = state.gamification.seals
    .slice(roundSealsStart)
    .map((seal) => translationsFor(SEALS.find(([id]) => id === seal)?.[1] || seal));
  const loot = translate("roundLoot", {
    newStones,
    streak: state.gamification.fundserie.days,
  });
  const sealText = newSeals.length
    ? translate("newSeals", { seals: newSeals.join(", ") })
    : translationsFor("noNewSeals");
  const rankText = currentRankIndex() > roundRankStart
    ? translate("newRank", { rank: translationsFor("rankNames").split("|")[currentRankIndex()] })
    : "";
  ui.roundResultTitle.textContent = state.mode === "timed"
    ? translate("timedResult", { score: roundCorrect, answered: roundAnswered })
    : translate("roundResult", { correct: roundCorrect, total: roundLength });
  ui.timedQuizReviewPanel.hidden = state.mode !== "timed";
  if (state.mode === "timed") renderTimedQuizReview();
  else ui.timedQuizReview.replaceChildren();
  ui.roundResultDetail.textContent = [
    translate("roundResultDetail", { mode: getModeLabel() }),
    loot,
    sealText,
    rankText,
  ].filter(Boolean).join(" · ");
  ui.sequence.textContent = `${roundLength} / ${roundLength}`;
  ui.next.hidden = true;
  ui.answerArea.hidden = true;
  ui.feedback.hidden = true;
  ui.source.hidden = true;
  ui.bookmark.hidden = true;
  document.querySelector(".exercise-topline").hidden = true;
  document.querySelector(".question-block").hidden = true;
  ui.modes.forEach((button) => {
    button.disabled = false;
  });
  document.body.classList.add("round-result-active");
  replayMotion(ui.roundResult, "is-entering", 620);
  (state.mode === "timed" ? ui.roundResultTitle : ui.newRoundButton).focus({ preventScroll: true });
  persist();
}

function renderDueAndStreak() {
  const now = Date.now();
  const dueCount = Object.values(state.progress).filter((entry) => Number(entry.due) <= now).length;
  ui.due.textContent = String(dueCount);
  ui.reviewStartButton.disabled = dueCount === 0;
  ui.reviewStartButton.setAttribute("aria-label", translate("reviewDue", { count: dueCount }));
  const lastDay = state.gamification.fundserie.lastDay;
  const gap = lastDay ? dayGap(lastDay, todayKey()) : Infinity;
  ui.streak.textContent = String(gap <= 1 ? state.gamification.fundserie.days : 0);
  const canPreserve = gap === 2 && state.gamification.fundserie.lastGraceWeek !== weekKey();
  ui.preserveStreakButton.hidden = !canPreserve || !state.gamification.enabled;
}

function renderCollectorProgress() {
  const gamification = state.gamification;
  ui.collectorSection.hidden = !gamification.enabled;
  ui.homeDailyBrief.hidden = !gamification.enabled;
  ui.gamificationToggle.checked = gamification.enabled;
  if (!gamification.enabled) return;
  refreshExpeditionWindows();

  const rank = currentRankIndex();
  const rankNames = translationsFor("rankNames").split("|");
  const currentThreshold = RANK_THRESHOLDS[rank];
  const nextThreshold = RANK_THRESHOLDS[rank + 1] ?? currentThreshold;
  const facetCount = 10;
  const ownedCount = gamification.ownedStones.length;
  const filled = rank === RANK_THRESHOLDS.length - 1
    ? facetCount
    : Math.max(0, Math.min(facetCount, Math.floor(((ownedCount - currentThreshold) / (nextThreshold - currentThreshold)) * facetCount)));
  ui.rankName.textContent = rankNames[rank];
  ui.ownedCount.textContent = translate("ownedCount", { count: ownedCount });
  ui.facetTrack.replaceChildren();
  ui.facetTrack.setAttribute("aria-label", translationsFor("rankMeter"));
  ui.facetTrack.setAttribute("aria-valuemin", String(currentThreshold));
  ui.facetTrack.setAttribute("aria-valuemax", String(nextThreshold));
  ui.facetTrack.setAttribute("aria-valuenow", String(Math.min(ownedCount, nextThreshold)));
  for (let index = 0; index < facetCount; index += 1) {
    const facet = createElement("span", "facet");
    if (index < filled) facet.classList.add("is-filled");
    ui.facetTrack.append(facet);
  }

  ui.rankLadder.setAttribute("aria-label", translationsFor("rankLadderLabel"));
  ui.rankLadder.replaceChildren();
  for (let index = 0; index < rankNames.length; index += 1) {
    const rankState = index < rank ? "reached" : index === rank ? "current" : "locked";
    const stateLabel = translationsFor(`rank${rankState[0].toUpperCase()}${rankState.slice(1)}`);
    const threshold = RANK_THRESHOLDS[index];
    const requirement = index === 0
      ? translationsFor("rankBeginning")
      : translate(threshold === 1 ? "rankUnlockAtOne" : "rankUnlockAt", { count: threshold });
    const step = createElement("li", `rank-step is-${rankState}`);
    step.dataset.state = rankState;
    step.setAttribute("aria-label", `${rankNames[index]} · ${stateLabel} · ${requirement}`);

    const heading = createElement("span", "rank-step-heading");
    const marker = createElement("span", "rank-step-marker", rankState === "reached" ? "✓" : rankState === "current" ? "●" : "◇");
    marker.setAttribute("aria-hidden", "true");
    heading.append(marker, createElement("strong", "rank-step-name", rankNames[index]));
    step.append(heading, createElement("span", "rank-step-status", stateLabel));
    step.append(createElement("span", "rank-step-requirement", requirement));

    const track = createElement("span", "rank-step-track");
    track.setAttribute("aria-hidden", "true");
    const fill = createElement("span", "rank-step-fill");
    const stepProgress = index < rank
      ? 1
      : index === rank && nextThreshold > currentThreshold
        ? Math.max(0, Math.min(1, (ownedCount - currentThreshold) / (nextThreshold - currentThreshold)))
        : index === rank ? 1 : 0;
    fill.style.transform = `scaleX(${stepProgress})`;
    track.append(fill);
    step.append(track);
    ui.rankLadder.append(step);
  }

  const owned = new Set(gamification.ownedStones);
  ui.collectorSummary.textContent = translate("collectionSummary", {
    owned: owned.size,
    seals: gamification.seals.length,
  });
  ui.ownedStoneList.replaceChildren();
  const ownedGems = gemstones.filter((gem) => owned.has(gem.id));
  if (!ownedGems.length) {
    ui.ownedStoneList.append(createElement("span", "collection-status", translationsFor("noOwnedStones")));
  } else {
    for (const gem of ownedGems.slice(0, 10)) {
      const item = createElement("span", "owned-stone");
      item.append(createElement("span", "owned-mark", "✓"), createElement("span", "", capitalizeName(gem.name[state.language])));
      ui.ownedStoneList.append(item);
    }
  }

  const daily = gamification.dailyExpedition;
  const dailyDone = Math.min(daily.correct, 10);
  const dailyCopy = dailyDone >= 10
    ? translate("dailyExpeditionComplete", { done: dailyDone })
    : `${translationsFor("dailyExpeditionTask")} · ${translate("dailyExpeditionProgress", { done: dailyDone })}`;
  ui.dailyExpeditionCopy.textContent = dailyCopy;
  ui.dailyExpeditionFill.style.transform = `scaleX(${dailyDone / 10})`;
  ui.homeDailyCopy.textContent = dailyCopy;
  ui.homeDailyFill.style.transform = `scaleX(${dailyDone / 10})`;
  const weekly = gamification.weeklyExpedition;
  const weeklyDone = Math.min(weekly.masteredStones.length, 10);
  ui.weeklyExpeditionCopy.textContent = `${translationsFor("weeklyExpeditionTask")} · ${translate("weeklyExpeditionProgress", { done: weeklyDone })}`;
  ui.weeklyExpeditionFill.style.transform = `scaleX(${weeklyDone / 10})`;

  ui.sealList.replaceChildren();
  for (const [id, labelKey] of SEALS) {
    if (!gamification.seals.includes(id)) continue;
    const seal = createElement("span", "seal is-open");
    seal.textContent = `✦ ${translationsFor(labelKey)}`;
    ui.sealList.append(seal);
  }
  if (!gamification.seals.length) {
    ui.sealList.append(createElement("span", "collection-status", translationsFor("noNewSeals")));
  }
}

function renderProgress() {
  const count = state.daily[todayKey()]?.completed || 0;
  ui.progressCount.textContent = `${Math.min(count, 10)} / 10`;
  ui.progressTrack.setAttribute("aria-valuenow", String(Math.min(count, 10)));
  ui.progressFill.style.transform = `scaleX(${Math.min(count, 10) / 10})`;
  ui.progressSummary.textContent = count
    ? `${translationsFor("progressDone")}: ${count} / 10`
    : translationsFor("progressEmpty");
  renderDueAndStreak();
  renderCollectorProgress();
}

function buildCollectionDetails(gem, detailsPanel) {
  const fieldRows = [
    gem.properties.chemical_formula?.[state.language],
    gem.properties.color?.[state.language],
    gem.properties.luster?.[state.language],
    gem.properties.cleavage?.[state.language],
    gem.properties.density?.[state.language],
    gem.properties.refractive_index?.[state.language],
    gem.properties.crystal_system?.[state.language],
    (gem.locations?.[state.language] || []).join(", "),
    gem.properties.formation?.[state.language],
  ];
  const detailGrid = createElement("dl", "collection-detail-grid");
  const detailLabels = [
    "propertyFormula", "propertyColor", "propertyLuster", "propertyCleavage", "propertyDensity",
    "propertyRefractiveIndex", "propertyCrystalSystem", "locations", "formation",
  ];
  detailLabels.forEach((key, index) => {
    if (!fieldRows[index]) return;
    const wrapper = createElement("div", "");
    const translatedLabel = key === "locations"
      ? translationsFor("propertyLocations")
      : key === "formation"
        ? translationsFor("propertyFormation")
        : translationsFor(key);
    wrapper.append(
      createElement("dt", "", translatedLabel || key),
      createElement("dd", "", displayValue(fieldRows[index])),
    );
    detailGrid.append(wrapper);
  });
  const gallery = createElement("div", "collection-gallery");
  const imagePaths = [...new Set([gem.image, ...(gem.gallery || [])
    .filter((item) => item.available && item.path)
    .map((item) => item.path)])];
  imagePaths.forEach((path) => {
    const galleryImage = createElement("img", "collection-gallery-image");
    galleryImage.src = `./${path}`;
    galleryImage.alt = `${capitalizeName(gem.name[state.language])} – ${translationsFor("gemAlt")}`;
    galleryImage.loading = "lazy";
    const imageFrame = createElement("span", "collection-gallery-item");
    imageFrame.append(galleryImage);
    trackImageLoading(galleryImage, imageFrame);
    gallery.append(imageFrame);
  });
  detailsPanel.append(detailGrid, gallery);
}

function renderCollection(query = "") {
  const results = StateStore.searchGemstones(gemstones, collectionSearchIndex, query);
  ui.collectionList.replaceChildren();
  const fragment = document.createDocumentFragment();
  const owned = new Set(state.gamification.ownedStones);
  for (const gem of results) {
    const row = createElement("div", "collection-row");
    const detailsPanel = createElement("div", "collection-expanded");
    detailsPanel.hidden = true;
    const image = createElement("img", "collection-thumb");
    image.src = `./${gem.image}`;
    image.alt = "";
    image.loading = "lazy";
    const name = createElement("button", "", capitalizeName(gem.name[state.language]));
    name.type = "button";
    name.setAttribute("aria-expanded", "false");
    let detailsBuilt = false;
    name.addEventListener("click", () => {
      const expanded = row.classList.toggle("is-expanded");
      if (expanded && !detailsBuilt) {
        buildCollectionDetails(gem, detailsPanel);
        detailsBuilt = true;
      }
      name.setAttribute("aria-expanded", String(expanded));
      detailsPanel.hidden = !expanded;
    });
    const rawHardness = gem.properties.hardness[state.language];
    const hardnessValue = usableHardness(rawHardness);
    const hardness = createElement("span", "collection-detail", displayValue(hardnessValue));
    if (hardnessValue !== rawHardness) {
      hardness.title = translationsFor("incompleteHardness");
      hardness.setAttribute("aria-label", `${displayValue(hardnessValue)}. ${translationsFor("incompleteHardness")}`);
    }
    const family = createElement("span", "collection-family", gem.family[state.language] || "—");
    const details = createElement("span", "collection-details");
    const detailsText = [
      gem.properties.color?.[state.language],
      gem.properties.crystal_system?.[state.language],
    ].filter(Boolean).join(" · ");
    details.textContent = detailsText || translationsFor("missingSource");
    const info = createElement("span", "collection-info");
    info.append(hardness, family, details);
    const ownership = createElement("span", `collection-ownership${owned.has(gem.id) ? " is-owned" : ""}`,
      owned.has(gem.id) ? `✓ ${translationsFor("inCollection")}` : "");
    const favorite = createElement("button", "collection-favorite", state.markedStones.includes(gem.id) ? "♥" : "♡");
    favorite.type = "button";
    favorite.setAttribute("aria-label", `${translationsFor("favorite")}: ${capitalizeName(gem.name[state.language])}`);
    favorite.setAttribute("aria-pressed", String(state.markedStones.includes(gem.id)));
    favorite.addEventListener("click", () => {
      const marked = new Set(state.markedStones);
      if (marked.has(gem.id)) marked.delete(gem.id);
      else marked.add(gem.id);
      state.markedStones = [...marked];
      persist();
      updateGoalControls();
      renderCollection(ui.collectionSearch.value);
    });
    const source = createElement("a", "source-link");
    const sourceIcon = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    sourceIcon.setAttribute("viewBox", "0 0 24 24");
    sourceIcon.setAttribute("aria-hidden", "true");
    sourceIcon.innerHTML = '<path d="M14 4h6v6m0-6-9 9"/><path d="M18 13v6a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h6"/>';
    source.append(sourceIcon);
    source.href = gem.source[state.language];
    source.target = "_blank";
    source.rel = "noreferrer";
    source.setAttribute("aria-label", `${translationsFor("source")}: ${capitalizeName(gem.name[state.language])}`);
    row.append(image, name, info, ownership, favorite, source, detailsPanel);
    trackImageLoading(image, row);
    fragment.append(row);
  }
  ui.collectionList.append(fragment);
  ui.collectionCount.textContent = String(gemstones.length);
  ui.collectionStatus.textContent = results.length
    ? translate("searchResults", { shown: results.length, total: gemstones.length })
    : translationsFor("noSearchResults");
}

function switchCategory(category) {
  if (roundActive) return;
  if (state.mode === "timed") return;
  if (category === "names" || category === "hardness") {
    state.category = category;
  } else {
    state.category = "properties";
    state.property = category;
  }
  if (state.category !== "names" && state.matchingVariant === "language") {
    state.matchingVariant = "image";
  }
  chooseGem();
  updateGoalControls();
  persist();
  renderQuestion();
}

function switchMode(mode, { forceTimedNames = false } = {}) {
  if (roundActive) return;
  if (mode === "timed" && forceTimedNames) state.category = "names";
  if (!isModeAvailable(mode) && !forceTimedNames) return;
  state.mode = mode;
  if (mode === "timed") state.category = "names";
  chooseGem();
  updateGoalControls();
  persist();
  renderQuestion();
}

function refreshOfflineStatusCopy() {
  const message = offlineStatusKind === "ready"
    ? translationsFor("offlineReady")
    : offlineStatusKind === "partial"
      ? translate("offlinePartial", { count: offlineMissingCount })
      : offlineStatusKind === "error"
        ? translationsFor("offlineError")
        : offlineStatusKind === "online"
          ? translationsFor("online")
          : offlineStatusKind === "offline"
            ? translationsFor("offline")
            : translationsFor("offlineChecking");
  const hint = offlineStatusKind === "partial" ? translationsFor("offlineRetry") : message;
  ui.offlineLabel.textContent = message;
  ui.offlinePanelCopy.textContent = message;
  ui.offlineButton.title = hint;
  ui.offlineButton.setAttribute("aria-label", message);
}

function setOfflineStatus(kind, detail) {
  offlineStatusKind = kind;
  ui.offlineProgress.hidden = kind !== "checking";
  if (kind === "checking") {
    ui.offlineProgress.max = 1;
    ui.offlineProgress.removeAttribute("value");
  }
  if (kind === "partial" && Number.isFinite(Number(detail))) offlineMissingCount = Number(detail);
  ui.offlineButton.classList.remove("is-ready", "is-error");
  if (kind === "ready") ui.offlineButton.classList.add("is-ready");
  if (kind === "partial" || kind === "error") ui.offlineButton.classList.add("is-error");
  ui.offlineRetryButton.hidden = !["partial", "error"].includes(kind);
  refreshOfflineStatusCopy();
}

function updatePhotoPackUI(kind = "status") {
  const ready = photoPackTotal > 0 && photoPackCached === photoPackTotal;
  ui.photoVarietyToggle.checked = ready && state.photoVarietyEnabled;
  ui.photoVarietyToggle.disabled = !ready;
  ui.downloadPhotoPackButton.disabled = photoPackDownloading || photoPackChecking || photoPackTotal === 0 || ready;
  ui.photoPackProgress.max = Math.max(1, photoPackTotal);
  ui.photoPackProgress.value = photoPackChecking
    ? Math.min(photoPackCheckCompleted, photoPackTotal)
    : Math.min(photoPackCached, photoPackTotal);
  ui.photoPackProgress.hidden = photoPackTotal === 0
    || (photoPackCached === 0 && !photoPackDownloading && !photoPackChecking);
  ui.photoPackProgress.setAttribute("aria-valuetext", photoPackChecking
    ? translate("photoPackCheckingProgress", { completed: photoPackCheckCompleted, total: photoPackTotal })
    : translate("photoPackProgressLabel", { cached: photoPackCached, total: photoPackTotal }));
  if (kind === "loading") {
    ui.photoPackStatus.textContent = translationsFor("photoPackDownloading");
    ui.downloadPhotoPackButton.textContent = translationsFor("photoPackDownloading");
  } else if (kind === "checking") {
    ui.photoPackStatus.textContent = translationsFor("photoPackChecking");
    ui.downloadPhotoPackButton.textContent = translationsFor("photoPackChecking");
  } else if (kind === "error") {
    ui.photoPackStatus.textContent = translationsFor("photoPackError");
    ui.downloadPhotoPackButton.textContent = translationsFor("downloadPhotoPack");
  } else if (photoPackTotal === 0) {
    ui.photoPackStatus.textContent = translationsFor("photoPackNone");
    ui.downloadPhotoPackButton.textContent = translationsFor("downloadPhotoPack");
  } else if (ready) {
    ui.photoPackStatus.textContent = translate("photoPackReady", { count: photoPackTotal });
    ui.downloadPhotoPackButton.textContent = translationsFor("photoPackDownloaded");
  } else {
    ui.photoPackStatus.textContent = photoPackCached
      ? translate("photoPackPartial", { cached: photoPackCached, total: photoPackTotal })
      : translate("photoPackProgress", { cached: 0, total: photoPackTotal });
    ui.downloadPhotoPackButton.textContent = translationsFor("downloadPhotoPack");
  }
}

function requestPhotoPackDownload() {
  if (!photoPackTotal || photoPackDownloading) return;
  if (!navigator.onLine || !offlineWorker) {
    updatePhotoPackUI("error");
    return;
  }
  photoPackDownloading = true;
  updatePhotoPackUI("loading");
  offlineWorker.postMessage({ type: "DOWNLOAD_PHOTO_PACK" });
}

async function registerOfflineWorker() {
  if (!("serviceWorker" in navigator)) {
    setOfflineStatus("error");
    return;
  }
  hasActiveServiceWorker = Boolean(navigator.serviceWorker.controller);
  navigator.serviceWorker.addEventListener("controllerchange", () => {
    const controller = navigator.serviceWorker.controller;
    if (hasActiveServiceWorker && controller) {
      markUpdateReady();
      reloadAfterAppliedUpdate();
    }
    hasActiveServiceWorker = Boolean(controller);
    offlineWorker = controller || offlineWorker;
  });
  navigator.serviceWorker.addEventListener("message", (event) => {
    if (event.data?.type === "APP_UPDATE_PROGRESS") {
      if (updateCheckInProgress || updateInstalling) {
        updateInstalling = true;
        setUpdateProgress(event.data.completed, event.data.total);
      }
    } else if (event.data?.type === "OFFLINE_CACHE_PROGRESS" && offlineStatusKind === "checking") {
      const { cachedImages, completedImages, totalImages } = event.data;
      if (Number.isFinite(totalImages) && totalImages > 0) {
        ui.offlineProgress.max = totalImages;
        const completed = Number.isFinite(completedImages) ? completedImages : cachedImages || 0;
        ui.offlineProgress.value = Math.min(completed, totalImages);
        ui.offlineProgress.hidden = false;
        ui.offlineProgress.setAttribute("aria-valuetext", translate("offlineProgressCount", {
          completed,
          total: totalImages,
        }));
      }
    } else if (event.data?.type === "OFFLINE_CACHE_STATUS") {
      setOfflineStatus(event.data.missing ? "partial" : "ready", event.data.missing);
    } else if (event.data?.type === "PHOTO_PACK_PROGRESS") {
      photoPackCached = event.data.cachedImages || 0;
      photoPackTotal = event.data.totalImages || photoPackTotal;
      photoPackDownloading = true;
      photoPackChecking = false;
      updatePhotoPackUI("loading");
      ui.photoPackStatus.textContent = translate("photoPackProgress", {
        cached: photoPackCached,
        total: photoPackTotal,
      });
    } else if (event.data?.type === "PHOTO_PACK_STATUS") {
      photoPackCached = event.data.cachedImages || 0;
      photoPackTotal = event.data.totalImages || 0;
      photoPackDownloading = false;
      photoPackChecking = false;
      updatePhotoPackUI();
    } else if (event.data?.type === "PHOTO_PACK_CHECK_PROGRESS") {
      photoPackCached = event.data.cachedImages || 0;
      photoPackTotal = event.data.totalImages || photoPackTotal;
      photoPackCheckCompleted = event.data.completedImages || 0;
      photoPackChecking = true;
      updatePhotoPackUI("checking");
    } else if (event.data?.type === "PHOTO_PACK_ERROR") {
      photoPackDownloading = false;
      photoPackChecking = false;
      updatePhotoPackUI("error");
    }
  });
  try {
    await navigator.serviceWorker.register("./service-worker.js");
    const registration = await navigator.serviceWorker.ready;
    offlineWorker = navigator.serviceWorker.controller || registration.active;
    offlineWorker?.postMessage({ type: "CHECK_CACHE" });
    offlineWorker?.postMessage({ type: "CHECK_PHOTO_PACK" });
  } catch {
    setOfflineStatus("error");
  }
}

function showDataFeedback(message, isError = false) {
  ui.dataFeedback.hidden = false;
  ui.dataFeedback.textContent = message;
  ui.dataFeedback.classList.toggle("is-error", isError);
}

function renderCurrentState() {
  roundActive = false;
  currentGem = null;
  showRoundSetup();
  setTheme();
  buildLearningTabs();
  updateGoalControls();
  chooseGem();
  renderQuestion();
  renderCollection();
  renderProgress();
}

function exportData() {
  const backup = StateStore.createBackup(state);
  const blob = new Blob([JSON.stringify(backup, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const link = createElement("a");
  link.href = url;
  link.download = `lernstein-sicherung-${todayKey()}.json`;
  link.click();
  URL.revokeObjectURL(url);
  showDataFeedback(translationsFor("exportDone"));
}

async function importData(file) {
  ui.importProgress.hidden = false;
  ui.importProgress.max = 1;
  ui.importProgress.removeAttribute("value");
  try {
    const restored = StateStore.parseBackup(await file.text());
    const knownIds = new Set(gemstones.map((gem) => gem.id));
    restored.markedStones = restored.markedStones.filter((id) => knownIds.has(id));
    restored.gamification.ownedStones = restored.gamification.ownedStones.filter((id) => knownIds.has(id));
    restored.gamification.weeklyExpedition.masteredStones =
      restored.gamification.weeklyExpedition.masteredStones.filter((id) => knownIds.has(id));
    restored.progress = Object.fromEntries(Object.entries(restored.progress).filter(([key]) => {
      const id = key.slice(0, key.lastIndexOf(":"));
      return knownIds.has(id);
    }));
    localStorage.setItem(STORAGE_KEY, JSON.stringify(restored));
    state = restored;
    storageAvailable = true;
    renderCurrentState();
    showDataFeedback(translationsFor("importDone"));
  } catch (error) {
    console.error("Could not restore Lernstein data:", error);
    showDataFeedback(translationsFor("importError"), true);
  } finally {
    ui.importProgress.hidden = true;
  }
}

function resetData() {
  if (!window.confirm(translationsFor("resetConfirm"))) return;
  const fresh = StateStore.freshState();
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(fresh));
    state = fresh;
    storageAvailable = true;
    renderCurrentState();
    showDataFeedback(translationsFor("resetDone"));
  } catch (error) {
    console.error("Could not reset Lernstein data:", error);
    showDataFeedback(translationsFor("storageError"), true);
  }
}

function updateViewportInsets() {
  const visual = window.visualViewport;
  const keyboardInset = visual
    ? Math.max(0, window.innerHeight - visual.height - visual.offsetTop)
    : 0;
  document.documentElement.style.setProperty("--keyboard-inset", `${keyboardInset}px`);
}

function showUpdateFeedback(key) {
  updateFeedbackKey = key;
  ui.updateFeedback.textContent = translate(key);
  ui.updateFeedback.hidden = false;
  setTopbarPanelOpen(ui.updateControl, true);
}

function setUpdateProgress(completed, total) {
  ui.updateProgress.hidden = false;
  if (Number.isFinite(total) && total > 0 && Number.isFinite(completed)) {
    updateProgressTotal = total;
    ui.updateProgress.max = total;
    ui.updateProgress.value = Math.min(Math.max(completed, 0), total);
    ui.updateProgress.setAttribute("aria-valuetext", translate("updateProgressCount", {
      completed: ui.updateProgress.value,
      total,
    }));
    return;
  }
  ui.updateProgress.max = 1;
  ui.updateProgress.removeAttribute("value");
  ui.updateProgress.removeAttribute("aria-valuetext");
}

function clearUpdateProgressWhenIdle() {
  if (!versionLoading && !updateCheckInProgress && !updateInstalling && !updateReady) {
    ui.updateProgress.hidden = true;
    ui.updateProgress.removeAttribute("value");
    ui.updateProgress.removeAttribute("aria-valuetext");
  }
}

async function loadAppVersion() {
  versionLoading = true;
  setUpdateProgress();
  try {
    const response = await fetch("./version.json", { cache: "no-store" });
    if (!response.ok) throw new Error(`Version request failed (${response.status})`);
    const metadata = await response.json();
    if (typeof metadata.version !== "string" || !/^\d+\.\d+\.\d+(?:-[\w.-]+)?$/.test(metadata.version)) {
      throw new Error("Version metadata is invalid");
    }
    appVersion = metadata.version;
  } catch (error) {
    console.error("Could not load app version:", error);
  } finally {
    versionLoading = false;
    clearUpdateProgressWhenIdle();
  }
  renderAppVersion();
}

function markUpdateReady() {
  updateReady = true;
  updateInstalling = false;
  updateInstallFailed = false;
  if (updateProgressTotal > 0) {
    setUpdateProgress(updateProgressTotal, updateProgressTotal);
  } else {
    ui.updateProgress.hidden = true;
  }
  ui.checkUpdatesButton.querySelector(".update-label").textContent = translate("reloadApp");
  ui.checkUpdatesButton.querySelector(".update-short").textContent = translate("reloadAppShort");
  ui.checkUpdatesButton.setAttribute("aria-label", translate("reloadApp"));
  ui.updatePanelTrigger.setAttribute("aria-label", translate("reloadApp"));
  ui.checkUpdatesButton.disabled = false;
  showUpdateFeedback("updateReady");
}

function reloadAfterAppliedUpdate() {
  if (updateReloadScheduled) return;
  const reloadKey = "lernstein-update-reload-at";
  try {
    const previousReload = Number(sessionStorage.getItem(reloadKey));
    if (Number.isFinite(previousReload) && Date.now() - previousReload < 30_000) return;
    sessionStorage.setItem(reloadKey, String(Date.now()));
  } catch {
    // The per-document guard still prevents duplicate reloads when storage is unavailable.
  }
  updateReloadScheduled = true;
  window.location.reload();
}

function handleUpdateAction() {
  if (updateReady) {
    window.location.reload();
    return;
  }
  if (!updateCheckInProgress) void checkForUpdates();
}

function watchInstallingWorker(registration) {
  const worker = registration.installing;
  if (!worker) return;
  worker.addEventListener("statechange", () => {
    if (worker.state === "installed" && navigator.serviceWorker.controller) markUpdateReady();
    else if (worker.state === "redundant") {
      updateInstalling = false;
      updateInstallFailed = true;
      showUpdateFeedback("updateError");
      clearUpdateProgressWhenIdle();
    }
  });
}

async function checkForUpdates() {
  if (updateCheckInProgress || updateReady) return;
  updateCheckInProgress = true;
  updateInstalling = false;
  updateInstallFailed = false;
  setUpdateProgress();
  ui.checkUpdatesButton.disabled = true;
  showUpdateFeedback("checkingUpdates");
  let updateFound = false;
  try {
    const versionResponse = await fetch("./version.json", { cache: "no-store" });
    if (!versionResponse.ok) throw new Error(`Version request failed (${versionResponse.status})`);
    const metadata = await versionResponse.json();
    if (typeof metadata.version !== "string" || !/^\d+\.\d+\.\d+(?:-[\w.-]+)?$/.test(metadata.version)) {
      throw new Error("Version metadata is invalid");
    }
    appVersion = metadata.version;
    renderAppVersion();
    if (!("serviceWorker" in navigator)) {
      showUpdateFeedback("currentVersion");
      return;
    }
    const registration = await navigator.serviceWorker.getRegistration();
    if (!registration) {
      showUpdateFeedback("currentVersion");
      return;
    }
    updateFound = Boolean(registration.installing || registration.waiting);
    const onUpdateFound = () => {
      updateFound = true;
      updateInstalling = true;
      updateInstallFailed = false;
      setUpdateProgress();
      watchInstallingWorker(registration);
      showUpdateFeedback("updateFound");
    };
    registration.addEventListener("updatefound", onUpdateFound, { once: true });
    if (registration.installing) watchInstallingWorker(registration);
    await registration.update();

    if (registration.waiting && navigator.serviceWorker.controller) {
      markUpdateReady();
    } else if (registration.installing) {
      updateFound = true;
      updateInstalling = true;
      setUpdateProgress();
      showUpdateFeedback("updateFound");
    } else if (!updateFound) {
      showUpdateFeedback("currentVersion");
    }
  } catch (error) {
    console.error("Could not check for app updates:", error);
    showUpdateFeedback("updateError");
  } finally {
    updateCheckInProgress = false;
    if (updateFound && !updateReady && !updateInstallFailed) updateInstalling = true;
    clearUpdateProgressWhenIdle();
    ui.checkUpdatesButton.disabled = false;
  }
}

function wireControls() {
  syncTopbarCurrentLink();
  bindControlSounds();
  ui.topbarMenuButton.addEventListener("click", () => {
    setTopbarMenuOpen(ui.topbarMenuButton.getAttribute("aria-expanded") !== "true");
  });
  ui.topbarNav.addEventListener("click", (event) => {
    const link = event.target.closest?.(".topbar-link");
    if (!link) return;
    const startsTimedQuiz = link.dataset.mode === "timed";
    if (startsTimedQuiz) {
      event.preventDefault();
      if (window.location.hash !== link.hash) window.history.pushState(null, "", link.hash);
    }
    if (link.dataset.mode) switchMode(link.dataset.mode, { forceTimedNames: startsTimedQuiz });
    if (startsTimedQuiz) startRound();
    syncTopbarCurrentLink(link.hash);
    const isMobile = window.matchMedia("(max-width: 1016px)").matches;
    if (isMobile) setTopbarMenuOpen(false);
    if (startsTimedQuiz && roundActive) {
      ui.answerArea.querySelector("input, button:not([disabled])")?.focus({ preventScroll: true });
      return;
    }
    if (!isMobile) return;
    document.querySelector(link.hash)?.focus({ preventScroll: true });
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Tab") lastPointerType = "keyboard";
    if (event.key !== "Escape") return;
    const openPanel = ui.topbarPanels.find((panel) => panel.classList.contains("is-open"));
    if (openPanel) {
      event.preventDefault();
      const trigger = openPanel.querySelector("[aria-controls]");
      trigger?.focus({ preventScroll: true });
      closeTopbarPanels();
      return;
    }
    if (ui.topbarMenuButton.getAttribute("aria-expanded") !== "true") return;
    event.preventDefault();
    setTopbarMenuOpen(false, { restoreFocus: true });
  });
  document.addEventListener("pointerdown", (event) => {
    lastPointerType = event.pointerType;
  }, true);
  ui.topbarPanels.forEach((panel) => {
    const trigger = panel.querySelector("[aria-controls]");
    panel.addEventListener("pointerenter", (event) => {
      if (event.pointerType === "mouse") setTopbarPanelOpen(panel, true);
    });
    panel.addEventListener("pointerleave", () => {
      if (window.matchMedia("(hover: hover) and (pointer: fine)").matches
        && !panel.contains(document.activeElement)) {
        setTopbarPanelOpen(panel, false);
      }
    });
    panel.addEventListener("focusin", () => {
      if (lastPointerType !== "touch" && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
        setTopbarPanelOpen(panel, true);
      }
    });
    panel.addEventListener("focusout", (event) => {
      if (panel.contains(event.relatedTarget)) return;
      if (!panel.matches(":hover")) setTopbarPanelOpen(panel, false);
    });
    trigger?.addEventListener("click", () => {
      if (panel === ui.updateControl) {
        setTopbarPanelOpen(panel, true);
        handleUpdateAction();
        return;
      }
      const isOpen = panel.classList.contains("is-open");
      const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
      setTopbarPanelOpen(panel, lastPointerType === "touch" || !canHover ? !isOpen : true);
    });
  });
  document.addEventListener("click", (event) => {
    if (ui.topbarPanels.some((panel) => panel.contains(event.target))) return;
    closeTopbarPanels();
  });
  document.addEventListener("click", (event) => {
    if (!window.matchMedia("(max-width: 1016px)").matches
      || ui.topbarMenuButton.getAttribute("aria-expanded") !== "true"
      || ui.topbarMenuButton.contains(event.target)
      || ui.topbarMenuPanel.contains(event.target)) return;
    setTopbarMenuOpen(false);
  });
  window.addEventListener("hashchange", () => {
    syncTopbarCurrentLink();
    setTopbarMenuOpen(false);
  });
  window.addEventListener("resize", () => setTopbarMenuOpen(false));
  ui.learningAreaSelector.addEventListener("keydown", (event) => {
    if (event.key !== "Escape" || !ui.learningAreaSelector.open) return;
    ui.learningAreaSelector.open = false;
    ui.learningAreaSummary.focus({ preventScroll: true });
  });
  document.addEventListener("click", (event) => {
    if (ui.learningAreaSelector.open && !ui.learningAreaSelector.contains(event.target)) {
      ui.learningAreaSelector.open = false;
    }
  });
  ui.homeSpecimenImage.addEventListener("load", updateHomeSpecimenImageState);
  ui.homeSpecimenImage.addEventListener("error", updateHomeSpecimenImageState);
  let homeSwipeStart = null;
  ui.homeSpecimen.addEventListener("pointerdown", (event) => {
    if (event.pointerType !== "touch" || homeSwipeStart || event.target.closest("button, a")) return;
    homeSwipeStart = { x: event.clientX, y: event.clientY, pointerId: event.pointerId };
  });
  window.addEventListener("pointerup", (event) => {
    if (!homeSwipeStart || homeSwipeStart.pointerId !== event.pointerId) return;
    const deltaX = event.clientX - homeSwipeStart.x;
    const deltaY = event.clientY - homeSwipeStart.y;
    homeSwipeStart = null;
    if (Math.abs(deltaX) < 40 || Math.abs(deltaX) <= Math.abs(deltaY)) return;
    const direction = deltaX < 0 ? 1 : -1;
    renderHomeSpecimen({ slideIndex: homeCarouselIndex + direction });
  });
  window.addEventListener("pointercancel", (event) => {
    if (homeSwipeStart?.pointerId !== event.pointerId) return;
    homeSwipeStart = null;
  });
  ui.modes.forEach((button) => {
    button.addEventListener("focus", () => updateModeDescription(button.dataset.mode));
    button.addEventListener("pointerenter", () => updateModeDescription(button.dataset.mode));
    button.addEventListener("click", () => {
      switchMode(button.dataset.mode);
      if (button.dataset.mode === "timed") {
        startRound();
        if (roundActive) {
          ui.answerArea.querySelector("input, button:not([disabled])")?.focus({ preventScroll: true });
        }
      }
    });
  });
  ui.matchingVariants.querySelectorAll(".matching-variant").forEach((button) => {
    button.addEventListener("click", () => {
      if (roundActive) return;
      state.matchingVariant = button.dataset.matchingVariant;
      persist();
      matchData = null;
      renderHeadings();
      if (state.mode === "matching") renderAnswerArea();
    });
  });
  ui.startRoundButton.addEventListener("click", startRound);
  ui.reviewStartButton.addEventListener("click", () => {
    switchMode("review");
    startRound();
  });
  ui.newRoundButton.addEventListener("click", () => {
    ui.roundResult.hidden = true;
    showRoundSetup();
  });
  ui.goalScope.addEventListener("change", () => {
    state.goal.scope = ui.goalScope.value;
    updateGoalControls();
    persist();
  });
  ui.goalGroup.addEventListener("change", () => {
    state.goal.group = ui.goalGroup.value;
    updateGoalControls();
    persist();
  });
  ui.preserveStreakButton.addEventListener("click", preserveFundserie);
  ui.next.addEventListener("click", nextQuestion);
  ui.leaveRoundButton.addEventListener("click", leaveRound);
  ui.bookmark.addEventListener("click", () => {
    const marked = new Set(state.markedStones);
    if (marked.has(currentGem.id)) {
      marked.delete(currentGem.id);
      showFeedback(translationsFor("difficultUnmarked"), "note");
    } else {
      marked.add(currentGem.id);
      showFeedback(translationsFor("difficultMarked"), "note");
    }
    state.markedStones = [...marked];
    persist();
    updateGoalControls();
    renderCollection(ui.collectionSearch.value);
    renderSpecimen();
    ui.next.hidden = false;
  });
  ui.languageButton.addEventListener("click", () => {
    state.language = state.language === "de" ? "en" : "de";
    persist();
    applyLanguage();
    buildLearningTabs();
    updateGoalControls();
    chooseGem();
    renderQuestion();
    renderCollection(ui.collectionSearch.value);
    renderSensitivityTable(ui.sensitivitySearch.value);
    renderWorkshopSensitivityTable(ui.workshopSensitivitySearch.value);
    renderProgress();
    updateGreeting();
  });
  ui.themeButton.addEventListener("click", () => {
    state.theme = getEffectiveTheme() === "light" ? "dark" : "light";
    setTheme();
    persist();
  });
  ui.themePreference.addEventListener("change", () => {
    state.theme = ui.themePreference.value;
    setTheme();
    persist();
  });
  ui.collectionSearch.addEventListener("input", () => renderCollection(ui.collectionSearch.value));
  ui.sensitivitySearch.addEventListener("input", () => renderSensitivityTable(ui.sensitivitySearch.value));
  ui.workshopSensitivitySearch.addEventListener("input", () => renderWorkshopSensitivityTable(ui.workshopSensitivitySearch.value));
  ui.downloadPhotoPackButton.addEventListener("click", requestPhotoPackDownload);
  ui.photoVarietyToggle.addEventListener("change", () => {
    if (ui.photoVarietyToggle.checked && photoPackCached !== photoPackTotal) {
      ui.photoVarietyToggle.checked = false;
      return;
    }
    state.photoVarietyEnabled = ui.photoVarietyToggle.checked;
    selectedImageByGem.clear();
    featuredGemId = null;
    renderHomeSpecimen();
    persist();
  });
  ui.gamificationToggle.addEventListener("change", () => {
    state.gamification.enabled = ui.gamificationToggle.checked;
    persist();
  });
  ui.soundToggle.addEventListener("change", () => {
    state.soundEnabled = ui.soundToggle.checked;
    persist();
  });
  ui.exportButton.addEventListener("click", exportData);
  ui.importFile.addEventListener("change", () => {
    const file = ui.importFile.files?.[0];
    if (file) importData(file);
    ui.importFile.value = "";
  });
  ui.resetButton.addEventListener("click", resetData);
  ui.checkUpdatesButton.addEventListener("click", handleUpdateAction);
  ui.offlineRetryButton.addEventListener("click", () => {
    if (!offlineWorker) {
      setOfflineStatus("error");
      return;
    }
    offlineWorker.postMessage({ type: "PRECACHE_IMAGES" });
    setOfflineStatus("checking");
  });
  window.addEventListener("offline", () => setOfflineStatus("offline"));
  window.addEventListener("online", () => setOfflineStatus("online"));
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState !== "visible") return;
    setTheme();
    updateGreeting();
  });
  updateViewportInsets();
  window.addEventListener("resize", updateViewportInsets);
  window.visualViewport?.addEventListener("resize", updateViewportInsets);
  window.visualViewport?.addEventListener("scroll", updateViewportInsets);
  const isFirefox = /Firefox\//i.test(navigator.userAgent);
  const isStandalone = window.matchMedia("(display-mode: standalone)").matches
    || window.navigator.standalone === true;
  if (!isStandalone && (isFirefox || /Safari\//i.test(navigator.userAgent) && !/Chrome|Chromium|CriOS|Edg\//i.test(navigator.userAgent))) {
    ui.installControl.hidden = false;
  }
  window.addEventListener("beforeinstallprompt", (event) => {
    event.preventDefault();
    deferredInstallPrompt = event;
    ui.installControl.hidden = false;
  });
  window.addEventListener("appinstalled", () => {
    deferredInstallPrompt = null;
    ui.installControl.hidden = true;
    closeTopbarPanels();
  });
  ui.installButton.addEventListener("click", async () => {
    if (deferredInstallPrompt) {
      await deferredInstallPrompt.prompt();
      deferredInstallPrompt = null;
      ui.installControl.hidden = true;
      return;
    }
    ui.installDialogCopy.textContent = isFirefox
      ? translationsFor("installFirefoxHint")
      : translationsFor("installOtherHint");
    if (typeof ui.installDialog.showModal === "function") ui.installDialog.showModal();
  });
  ui.installDialogClose.addEventListener("click", () => {
    ui.installDialog.close();
  });
}

async function start() {
  wireControls();
  applyLanguage();
  void loadAppVersion();
  setTheme();
  buildLearningTabs();
  setOfflineStatus("checking");
  try {
    const response = await fetch("./data/gemstones.json");
    if (!response.ok) throw new Error(`Dataset request failed (${response.status})`);
    const data = await response.json();
    if (!Array.isArray(data) || data.length === 0) throw new Error("Dataset is empty or malformed");
    gemstones = data.filter((gem) => gem.name?.de && gem.name?.en && gem.properties && gem.source?.de && gem.source?.en);
    if (gemstones.length !== data.length) throw new Error("Dataset contains invalid gemstone records");
    collectionSearchIndex = StateStore.buildGemSearchIndex(gemstones);
    ui.appLoadingProgress.hidden = true;
    photoPackTotal = gemstones.reduce((total, gem) => total + (gem.gallery || []).filter((image) => image.available && image.path).length, 0);
    updatePhotoPackUI();
    ui.collectionCount.textContent = String(gemstones.length);
    const startsTimedQuiz = window.location.hash === "#quiz-section";
    if (startsTimedQuiz) switchMode("timed", { forceTimedNames: true });
    updateGoalControls();
    showRoundSetup();
    if (startsTimedQuiz) startRound();
    renderCollection();
    renderProgress();
    void loadSensitivityTable();
    void loadWorkshopSensitivityTable();
    registerOfflineWorker();
  } catch (error) {
    console.error("Could not load local gemstone data:", error);
    ui.appLoadingProgress.hidden = true;
    ui.answerArea.replaceChildren(createElement("p", "empty-state", translationsFor("loadError")));
    ui.collectionStatus.textContent = translationsFor("loadError");
    setOfflineStatus("error");
  }
}

start();

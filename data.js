/* ============================================================
   English Grammar & Tenses — Curriculum Data
   Single source of truth for the whole UI.
   Formula tokens: [text, key] where key = s (Subject),
   a (Auxiliary), v (Main Verb), x (other).
   ============================================================ */

const TENSES_DATA = {
  tenses: [
    /* ---------------- A1 ---------------- */
    {
      id: "present-simple",
      name: "Present Simple",
      cefr: "A1",
      category: "Present",
      timeFocus: "Habits, routines, facts and permanent situations — true in general, not only right now.",
      formula: {
        affirmative: [["Subject", "s"], ["V1 (+s/es)", "v"]],
        negative: [["Subject", "s"], ["do/does not", "a"], ["V1", "v"]],
        question: [["Do/Does", "a"], ["subject", "s"], ["V1?", "v"]]
      },
      timeline: { type: "habitual", note: "Repeats across past, present and future." },
      usages: [
        "Daily routines and habits: I start work at 9.",
        "General truths and scientific facts: Water boils at 100°C.",
        "Permanent situations: She lives in Madrid.",
        "Schedules and timetables: The train leaves at 6:45."
      ],
      signalWords: ["always", "usually", "often", "sometimes", "never", "every day", "on Mondays", "twice a week"],
      examples: [
        { sentence: "She **works** at a tech company.", note: "Permanent situation" },
        { sentence: "I **drink** coffee every morning.", note: "Daily routine" },
        { sentence: "The sun **rises** in the east.", note: "General truth" },
        { sentence: "**Does** he **speak** French?", note: "Question with does + base verb" }
      ],
      commonMistake: {
        wrong: "She work here. / Does she works here?",
        right: "She works here. / Does she work here?",
        explanation: "Add -s/-es only for third-person singular (he, she, it). After do/does, always use the base verb."
      },
      quiz: [
        {
          question: "Water ___ at 100 degrees Celsius.",
          options: ["boil", "boils", "is boiling"],
          answer: "boils",
          explanation: "Scientific facts use the Present Simple."
        },
        {
          question: "My brother ___ like spicy food.",
          options: ["doesn't", "don't", "isn't"],
          answer: "doesn't",
          explanation: "Third-person singular negative uses doesn't + base verb."
        },
        {
          question: "They ___ to the gym on Tuesdays.",
          options: ["goes", "go", "going"],
          answer: "go",
          explanation: "'They' is plural, so the verb stays in its base form."
        }
      ]
    },
    {
      id: "present-continuous",
      name: "Present Continuous",
      cefr: "A1",
      category: "Present",
      timeFocus: "Actions happening at or around the moment of speaking, and temporary situations.",
      formula: {
        affirmative: [["Subject", "s"], ["am/is/are", "a"], ["V-ing", "v"]],
        negative: [["Subject", "s"], ["am/is/are not", "a"], ["V-ing", "v"]],
        question: [["Am/Is/Are", "a"], ["subject", "s"], ["V-ing?", "v"]]
      },
      timeline: { type: "ongoing", note: "In progress at NOW; started before and continues after." },
      usages: [
        "Actions happening right now: I'm reading a book.",
        "Temporary situations: She's staying with friends this week.",
        "Changing situations: The climate is getting warmer.",
        "Fixed future arrangements (with a time): We're meeting at 7 tonight."
      ],
      signalWords: ["now", "right now", "at the moment", "currently", "today", "this week", "Look!", "Listen!"],
      examples: [
        { sentence: "I **am studying** for my exam right now.", note: "Happening at this moment" },
        { sentence: "They **are living** in Berlin temporarily.", note: "Temporary situation" },
        { sentence: "**Is** she **working** today?", note: "Yes/No question" },
        { sentence: "We **'re meeting** the client at noon.", note: "Future arrangement" }
      ],
      commonMistake: {
        wrong: "I am work now. / She is knowing the answer.",
        right: "I am working now. / She knows the answer.",
        explanation: "Never drop -ing after am/is/are, and avoid continuous forms with stative verbs like know, believe, want."
      },
      quiz: [
        {
          question: "Be quiet! The baby ___.",
          options: ["sleeps", "is sleeping", "sleep"],
          answer: "is sleeping",
          explanation: "An action happening at this moment takes the Present Continuous."
        },
        {
          question: "___ you ___ to the party on Friday?",
          options: ["Do / come", "Are / coming", "Is / coming"],
          answer: "Are / coming",
          explanation: "A fixed future arrangement uses am/is/are + -ing."
        },
        {
          question: "I ___ what you mean.",
          options: ["am seeing", "see", "am see"],
          answer: "see",
          explanation: "'See' (understand) is stative, so it stays in the Present Simple."
        }
      ]
    },
    {
      id: "past-simple",
      name: "Past Simple",
      cefr: "A1",
      category: "Past",
      timeFocus: "Completed actions at a specific, finished time in the past.",
      formula: {
        affirmative: [["Subject", "s"], ["V2", "v"]],
        negative: [["Subject", "s"], ["did not", "a"], ["V1", "v"]],
        question: [["Did", "a"], ["subject", "s"], ["V1?", "v"]]
      },
      timeline: { type: "finished-past", note: "One completed event before NOW; finished time." },
      usages: [
        "Finished actions with a stated time: I visited Rome in 2019.",
        "Sequences of past events: He got up, showered and left.",
        "Past habits (often with used to): We played outside every summer.",
        "Stories and biographies: She wrote her first novel at 25."
      ],
      signalWords: ["yesterday", "last week", "last year", "ago", "in 2010", "when I was a child", "then"],
      examples: [
        { sentence: "We **watched** a film last night.", note: "Finished time (last night)" },
        { sentence: "She **didn't go** to the meeting.", note: "Negative: didn't + base verb" },
        { sentence: "**Did** you **finish** the report?", note: "Question: did + base verb" },
        { sentence: "They **moved** to Canada in 2015.", note: "Specific past time" }
      ],
      commonMistake: {
        wrong: "I did saw him. / Did you went home?",
        right: "I saw him. / Did you go home?",
        explanation: "After did (or didn't), always use the base form — did already shows the past."
      },
      quiz: [
        {
          question: "I ___ my keys yesterday.",
          options: ["lose", "lost", "have lost"],
          answer: "lost",
          explanation: "'Yesterday' is a finished time, so Past Simple is required."
        },
        {
          question: "___ she ___ the email this morning?",
          options: ["Did / send", "Did / sent", "Does / sent"],
          answer: "Did / send",
          explanation: "Questions use did + base form, never the past form."
        },
        {
          question: "We ___ at home last weekend.",
          options: ["stay", "stayed", "are staying"],
          answer: "stayed",
          explanation: "'Last weekend' is over, so the action is complete."
        }
      ]
    },
    {
      id: "future-simple",
      name: "Future Simple (will / going to)",
      cefr: "A1",
      category: "Future",
      timeFocus: "Actions not yet started: predictions, spontaneous decisions, plans and intentions.",
      formula: {
        affirmative: [["Subject", "s"], ["will", "a"], ["V1", "v"]],
        negative: [["Subject", "s"], ["will not (won't)", "a"], ["V1", "v"]],
        question: [["Will", "a"], ["subject", "s"], ["V1?", "v"]]
      },
      timeline: { type: "point-future", note: "A single event after NOW." },
      usages: [
        "Predictions and opinions: I think it will rain.",
        "Spontaneous decisions made while speaking: I'll help you with that.",
        "Promises and offers: I'll call you later.",
        "Prior plans and intentions (going to): We're going to buy a house."
      ],
      signalWords: ["tomorrow", "next week", "soon", "later", "in the future", "tonight", "I think...", "maybe"],
      examples: [
        { sentence: "I **will call** you tomorrow.", note: "Promise" },
        { sentence: "It **'s going to snow** — look at those clouds!", note: "Prediction based on evidence" },
        { sentence: "We **won't be** late.", note: "Negative with won't" },
        { sentence: "**Will** you **come** to the party?", note: "Invitation / question" }
      ],
      commonMistake: {
        wrong: "I will to call you. / She will comes tomorrow.",
        right: "I will call you. / She will come tomorrow.",
        explanation: "After will, always use the bare infinitive — no 'to', no -s."
      },
      quiz: [
        {
          question: "A: The phone's ringing. B: Don't worry, I ___ it.",
          options: ["answer", "'ll answer", "am answering"],
          answer: "'ll answer",
          explanation: "A decision made at the moment of speaking uses will."
        },
        {
          question: "They ___ get married next June — it's all arranged.",
          options: ["will", "are going to", "would"],
          answer: "are going to",
          explanation: "A plan decided before speaking uses going to."
        },
        {
          question: "I promise I ___ tell anyone.",
          options: ["won't", "don't", "am not"],
          answer: "won't",
          explanation: "Promises about the future use will not (won't)."
        }
      ]
    },
    /* ---------------- A2 ---------------- */
    {
      id: "past-continuous",
      name: "Past Continuous",
      cefr: "A2",
      category: "Past",
      timeFocus: "An action in progress at a specific moment in the past, often interrupted.",
      formula: {
        affirmative: [["Subject", "s"], ["was/were", "a"], ["V-ing", "v"]],
        negative: [["Subject", "s"], ["was/were not", "a"], ["V-ing", "v"]],
        question: [["Was/Were", "a"], ["subject", "s"], ["V-ing?", "v"]]
      },
      timeline: { type: "past-interrupt", note: "In progress in the past; often cut by a Past Simple event." },
      usages: [
        "Actions in progress at a past moment: At 8 pm, I was cooking.",
        "An action interrupted by a shorter one: I was sleeping when you called.",
        "Two parallel actions: While she was reading, he was tidying up.",
        "Background description in stories: The sun was shining and birds were singing."
      ],
      signalWords: ["while", "when", "at 8 pm yesterday", "all morning", "as", "at that moment"],
      examples: [
        { sentence: "I **was cooking** dinner when the doorbell rang.", note: "Interrupted action" },
        { sentence: "They **were playing** football all afternoon.", note: "Extended past activity" },
        { sentence: "While we **were waiting**, it started to rain.", note: "Two past actions" },
        { sentence: "**Was** she **working** at 6 pm?", note: "Question about a past moment" }
      ],
      commonMistake: {
        wrong: "I was seeing a movie when he was calling.",
        right: "I was watching a movie when he called.",
        explanation: "The longer background action takes was/were + -ing; the short interrupting action takes Past Simple."
      },
      quiz: [
        {
          question: "She ___ her bike when it started to rain.",
          options: ["rode", "was riding", "is riding"],
          answer: "was riding",
          explanation: "The ongoing action interrupted by 'started to rain' takes the Past Continuous."
        },
        {
          question: "___ you ___ TV when I phoned?",
          options: ["Did / watch", "Were / watching", "Was / watching"],
          answer: "Were / watching",
          explanation: "'You' takes were, and the activity in progress needs -ing."
        },
        {
          question: "At 9 pm last night, we ___ dinner.",
          options: ["had", "were having", "have"],
          answer: "were having",
          explanation: "An action in progress at a specific past moment."
        }
      ]
    },
    {
      id: "present-perfect",
      name: "Present Perfect",
      cefr: "A2",
      category: "Present",
      timeFocus: "Past actions with present relevance: experience, recent news, results now.",
      formula: {
        affirmative: [["Subject", "s"], ["have/has", "a"], ["V3 (past participle)", "v"]],
        negative: [["Subject", "s"], ["have/has not", "a"], ["V3", "v"]],
        question: [["Have/Has", "a"], ["subject", "s"], ["V3?", "v"]]
      },
      timeline: { type: "past-to-present", note: "Bridges the past and NOW; time frame is unfinished." },
      usages: [
        "Life experience (time not stated): I've been to Japan twice.",
        "Past action with a present result: I've lost my keys (I don't have them now).",
        "Unfinished time periods: She's written three emails today.",
        "News and recent events: The company has launched a new app."
      ],
      signalWords: ["already", "just", "yet", "ever", "never", "so far", "recently", "since 2020", "for ten years"],
      examples: [
        { sentence: "I **have finished** my homework.", note: "Result visible now" },
        { sentence: "She **has never eaten** sushi.", note: "Life experience" },
        { sentence: "**Have** you **ever visited** London?", note: "Experience question" },
        { sentence: "We **'ve lived** here for five years.", note: "Started in the past, still true" }
      ],
      commonMistake: {
        wrong: "I have seen him yesterday. / I am working here since 2019.",
        right: "I saw him yesterday. / I have worked here since 2019.",
        explanation: "Never combine Present Perfect with finished-time words (yesterday, last week). Use it with since/for for situations continuing to now."
      },
      quiz: [
        {
          question: "I ___ this movie three times.",
          options: ["saw", "have seen", "see"],
          answer: "have seen",
          explanation: "Life experience with no specific time = Present Perfect."
        },
        {
          question: "___ you finished the report ___?",
          options: ["Did / already", "Have / yet", "Have / already"],
          answer: "Have / yet",
          explanation: "In questions and negatives, 'yet' goes with the Present Perfect."
        },
        {
          question: "She ___ in Paris since 2018.",
          options: ["lives", "lived", "has lived"],
          answer: "has lived",
          explanation: "'Since 2018' connects the past to now — Present Perfect."
        }
      ]
    },
    /* ---------------- B1 ---------------- */
    {
      id: "present-perfect-continuous",
      name: "Present Perfect Continuous",
      cefr: "B1",
      category: "Present",
      timeFocus: "An activity that started in the past and is still running — emphasising duration.",
      formula: {
        affirmative: [["Subject", "s"], ["have/has been", "a"], ["V-ing", "v"]],
        negative: [["Subject", "s"], ["have/has not been", "a"], ["V-ing", "v"]],
        question: [["Have/Has", "a"], ["subject", "s"], ["been V-ing?", "v"]]
      },
      timeline: { type: "duration-to-now", note: "Duration from a past point up to NOW, often still ongoing." },
      usages: [
        "Ongoing activities with duration: I've been learning English for six years.",
        "Recent activity with present evidence: You've been crying!",
        "Explaining a present situation: Why are you tired? — I've been running.",
        "Temporary situations up to now: He's been staying with us this month."
      ],
      signalWords: ["for", "since", "all day", "lately", "recently", "how long...?"],
      examples: [
        { sentence: "I **have been working** here since 2019.", note: "Started in the past, still true" },
        { sentence: "She **'s been studying** all day — she needs a break.", note: "Explains her tiredness now" },
        { sentence: "It **has been raining** since morning.", note: "Ongoing up to now" },
        { sentence: "**How long have** you **been waiting**?", note: "Duration question" }
      ],
      commonMistake: {
        wrong: "I am living here since 2015. / I've been knowing him for years.",
        right: "I have lived here since 2015. / I've known him for years.",
        explanation: "Stative verbs (know, like, own) reject continuous forms — use Present Perfect instead."
      },
      quiz: [
        {
          question: "They ___ football for two hours.",
          options: ["play", "have been playing", "are playing"],
          answer: "have been playing",
          explanation: "Duration ('for two hours') continuing to now = Present Perfect Continuous."
        },
        {
          question: "How long ___ you ___ English?",
          options: ["do / learn", "have / been learning", "are / learning"],
          answer: "have / been learning",
          explanation: "'How long' asks about duration up to the present."
        },
        {
          question: "I ___ this book — that's why I can't put it down.",
          options: ["have been enjoying", "have enjoyed", "enjoy"],
          answer: "have been enjoying",
          explanation: "An ongoing activity with an effect right now."
        }
      ]
    },
    {
      id: "past-perfect",
      name: "Past Perfect",
      cefr: "B1",
      category: "Past",
      timeFocus: "The earlier of two past events — 'the past of the past'.",
      formula: {
        affirmative: [["Subject", "s"], ["had", "a"], ["V3 (past participle)", "v"]],
        negative: [["Subject", "s"], ["had not", "a"], ["V3", "v"]],
        question: [["Had", "a"], ["subject", "s"], ["V3?", "v"]]
      },
      timeline: { type: "before-past", note: "Completed before another past moment." },
      usages: [
        "An action completed before another past action: The film had started when we arrived.",
        "Reported thoughts and speech: She said she had never seen the sea.",
        "Third conditional: If I had known, I would have come.",
        "Explaining a past situation: He was tired because he hadn't slept."
      ],
      signalWords: ["by the time", "before", "after", "already", "just", "when", "until then"],
      examples: [
        { sentence: "The train **had left** before we got to the station.", note: "First event = Past Perfect" },
        { sentence: "She **had finished** dinner by 8 pm.", note: "Completed before a past time" },
        { sentence: "He couldn't enter because he **had forgotten** his ticket.", note: "Cause of a past situation" },
        { sentence: "**Had** you **studied** French before you moved?", note: "Question about the earlier past" }
      ],
      commonMistake: {
        wrong: "When I arrived, the meeting already started.",
        right: "When I arrived, the meeting had already started.",
        explanation: "Use Past Perfect for the event that happened first; Past Simple covers the later one."
      },
      quiz: [
        {
          question: "By the time we arrived, the film ___.",
          options: ["started", "had started", "has started"],
          answer: "had started",
          explanation: "'By the time + past event' points to the earlier action: Past Perfect."
        },
        {
          question: "She was upset because she ___ her flight.",
          options: ["missed", "had missed", "has missed"],
          answer: "had missed",
          explanation: "The missing happened before she was upset."
        },
        {
          question: "___ he ___ abroad before that job?",
          options: ["Did / work", "Had / worked", "Has / worked"],
          answer: "Had / worked",
          explanation: "Experience before a past reference point = Past Perfect."
        }
      ]
    },
    {
      id: "future-continuous",
      name: "Future Continuous",
      cefr: "B1",
      category: "Future",
      timeFocus: "An action that will be in progress at a specific future moment.",
      formula: {
        affirmative: [["Subject", "s"], ["will be", "a"], ["V-ing", "v"]],
        negative: [["Subject", "s"], ["will not be", "a"], ["V-ing", "v"]],
        question: [["Will", "a"], ["subject", "s"], ["be V-ing?", "v"]]
      },
      timeline: { type: "future-duration", note: "Ongoing around a future point in time." },
      usages: [
        "In progress at a future time: At 10 am tomorrow, I'll be flying.",
        "Polite enquiries about plans: Will you be using the car tonight?",
        "Future as a matter of course: We'll be passing the library anyway.",
        "Parallel future actions: While you're cooking, I'll be setting the table."
      ],
      signalWords: ["this time tomorrow", "at 8 pm tonight", "all day tomorrow", "in an hour"],
      examples: [
        { sentence: "This time next week, I **'ll be lying** on a beach.", note: "In progress at a future moment" },
        { sentence: "**Will** you **be working** at 6 pm?", note: "Checking a future activity" },
        { sentence: "Don't call at 9 — we **'ll be having** dinner.", note: "Activity in progress" },
        { sentence: "She **won't be waiting** for us.", note: "Negative ongoing future" }
      ],
      commonMistake: {
        wrong: "Tomorrow at 5 I will work.",
        right: "Tomorrow at 5 I will be working.",
        explanation: "'Will work' states a simple future event; 'will be working' describes an action already in progress at that time."
      },
      quiz: [
        {
          question: "At 9 pm tonight, I ___ for my exam.",
          options: ["will study", "will be studying", "study"],
          answer: "will be studying",
          explanation: "An action in progress at a specific future time."
        },
        {
          question: "___ you ___ the printer this afternoon? I need it too.",
          options: ["Will / be using", "Do / use", "Will / use"],
          answer: "Will / be using",
          explanation: "Future Continuous makes enquiries about plans more polite."
        },
        {
          question: "This time tomorrow, they ___ to Rome.",
          options: ["will fly", "fly", "will be flying"],
          answer: "will be flying",
          explanation: "Mid-journey at that future moment = Future Continuous."
        }
      ]
    },
    /* ---------------- B2 ---------------- */
    {
      id: "past-perfect-continuous",
      name: "Past Perfect Continuous",
      cefr: "B2",
      category: "Past",
      timeFocus: "A long activity in progress up to a point in the past, often with visible results.",
      formula: {
        affirmative: [["Subject", "s"], ["had been", "a"], ["V-ing", "v"]],
        negative: [["Subject", "s"], ["had not been", "a"], ["V-ing", "v"]],
        question: [["Had", "a"], ["subject", "s"], ["been V-ing?", "v"]]
      },
      timeline: { type: "duration-before-past", note: "Duration leading up to a past reference point." },
      usages: [
        "Duration before a past event: She had been waiting for an hour when the bus came.",
        "Cause of a past state: His eyes were red — he'd been chopping onions.",
        "Background to a past situation: They'd been living abroad, so everything felt new.",
        "Reasoning about the past: If I hadn't been driving so fast, I wouldn't have crashed."
      ],
      signalWords: ["for two hours before...", "since morning (past)", "all day (past)", "by the time"],
      examples: [
        { sentence: "He **had been working** there for ten years before he quit.", note: "Duration before a past point" },
        { sentence: "The ground was wet — it **had been raining**.", note: "Evidence of earlier activity" },
        { sentence: "We **had been driving** for hours when we saw the sea.", note: "Long action then event" },
        { sentence: "**Had** she **been waiting** long?", note: "Question about earlier duration" }
      ],
      commonMistake: {
        wrong: "She had been knowing him since school.",
        right: "She had known him since school.",
        explanation: "Stative verbs like know, believe, and own use the simple form even in the past-of-the-past."
      },
      quiz: [
        {
          question: "She was exhausted because she ___ since dawn.",
          options: ["worked", "had been working", "has been working"],
          answer: "had been working",
          explanation: "Duration before a past moment with a visible result."
        },
        {
          question: "They ___ for thirty minutes when the train finally arrived.",
          options: ["waited", "had been waiting", "were waiting"],
          answer: "had been waiting",
          explanation: "The waiting started long before the arrival."
        },
        {
          question: "I ___ that novel before — I just recognised the cover.",
          options: ["had been reading", "had read", "have read"],
          answer: "had read",
          explanation: "A completed result, not an ongoing activity, takes Past Perfect."
        }
      ]
    },
    {
      id: "future-perfect",
      name: "Future Perfect",
      cefr: "B2",
      category: "Future",
      timeFocus: "An action that will be complete before a specific point in the future.",
      formula: {
        affirmative: [["Subject", "s"], ["will have", "a"], ["V3 (past participle)", "v"]],
        negative: [["Subject", "s"], ["will not have", "a"], ["V3", "v"]],
        question: [["Will", "a"], ["subject", "s"], ["have V3?", "v"]]
      },
      timeline: { type: "done-by-future", note: "Completed before a future deadline." },
      usages: [
        "Completion before a future deadline: I'll have finished by Friday.",
        "Predicting achieved milestones: She'll have graduated by next summer.",
        "Assumptions about the past: They'll have landed by now.",
        "Progress targets: By 2030, we will have cut emissions by half."
      ],
      signalWords: ["by Monday", "by the time", "by next year", "by then", "in two weeks' time"],
      examples: [
        { sentence: "By 2030, I **will have worked** here for 20 years.", note: "Completed duration before a future point" },
        { sentence: "She **'ll have finished** the report by noon.", note: "Deadline completion" },
        { sentence: "**Will** you **have checked** the figures before the meeting?", note: "Question about future completion" },
        { sentence: "They **won't have received** the parcel yet.", note: "Negative assumption" }
      ],
      commonMistake: {
        wrong: "I will finish the project by Friday. (when stressing completion)",
        right: "I will have finished the project by Friday.",
        explanation: "'By + future time' with emphasis on completed results calls for the Future Perfect."
      },
      quiz: [
        {
          question: "By June, we ___ the whole course.",
          options: ["will complete", "will have completed", "complete"],
          answer: "will have completed",
          explanation: "Finished before a future point ('by June') = Future Perfect."
        },
        {
          question: "Don't phone at 8 — he ___ dinner by then.",
          options: ["will have had", "will has", "has"],
          answer: "will have had",
          explanation: "The dinner will be finished before that future time."
        },
        {
          question: "___ you ___ the contract by Monday?",
          options: ["Will / have signed", "Will / sign", "Have / signed"],
          answer: "Will / have signed",
          explanation: "Future Perfect question: will + have + participle."
        }
      ]
    },
    {
      id: "future-perfect-continuous",
      name: "Future Perfect Continuous",
      cefr: "B2",
      category: "Future",
      timeFocus: "How long an activity will have been running by a future point.",
      formula: {
        affirmative: [["Subject", "s"], ["will have been", "a"], ["V-ing", "v"]],
        negative: [["Subject", "s"], ["will not have been", "a"], ["V-ing", "v"]],
        question: [["Will", "a"], ["subject", "s"], ["have been V-ing?", "v"]]
      },
      timeline: { type: "duration-to-future", note: "Ongoing duration measured up to a future deadline." },
      usages: [
        "Duration up to a future deadline: In May, I'll have been teaching for 15 years.",
        "Emphasising continuous effort: By tonight, she'll have been driving for 12 hours.",
        "Project planning: By launch day, the team will have been testing for a month."
      ],
      signalWords: ["by... for...", "next month", "in ten years' time", "by then"],
      examples: [
        { sentence: "In August, we **'ll have been living** here for a decade.", note: "Duration measured to a future point" },
        { sentence: "By midnight, he **'ll have been studying** for six hours.", note: "Ongoing effort at a deadline" },
        { sentence: "She **'ll have been working** on it all week by Friday.", note: "Continuous up to future time" }
      ],
      commonMistake: {
        wrong: "By 2026 I will work here for ten years.",
        right: "By 2026 I will have been working here for ten years.",
        explanation: "To stress the ongoing duration up to a future point, use will have been + -ing."
      },
      quiz: [
        {
          question: "Next month, he ___ for this company for 25 years.",
          options: ["will work", "will have been working", "works"],
          answer: "will have been working",
          explanation: "Ongoing duration measured to a future point."
        },
        {
          question: "By 10 pm, she ___ for eight hours.",
          options: ["will have been driving", "will drive", "drives"],
          answer: "will have been driving",
          explanation: "The driving continues up to that future moment."
        }
      ]
    },
    {
      id: "passive-voice-tenses",
      name: "Passive Voice Across Tenses",
      cefr: "B2",
      category: "Voice & Nuance",
      timeFocus: "Shifting focus from the doer to the action or receiver — available in every tense.",
      formula: {
        affirmative: [["Subject (receiver)", "s"], ["be (required tense)", "a"], ["V3", "v"], ["(by agent)", "x"]],
        negative: [["Subject", "s"], ["be + not", "a"], ["V3", "v"]],
        question: [["Be (tense)", "a"], ["subject", "s"], ["V3?", "v"]]
      },
      timeline: { type: "habitual", note: "Passive exists in every tense; the timeline matches the active tense used." },
      usages: [
        "When the doer is unknown or obvious: My bike has been stolen.",
        "Process descriptions: The data is collected and analysed.",
        "Formal and scientific style: The samples were tested twice.",
        "Emphasising the receiver: The bridge was designed in 1901."
      ],
      signalWords: ["by (agent)", "is said to", "was built", "has been done", "must be completed"],
      examples: [
        { sentence: "The house **is being renovated**.", note: "Present Continuous passive" },
        { sentence: "The results **have been published**.", note: "Present Perfect passive" },
        { sentence: "The bridge **was built** in 1890.", note: "Past Simple passive" },
        { sentence: "The contract **will be signed** tomorrow.", note: "Future Simple passive" }
      ],
      commonMistake: {
        wrong: "The window was broke. / A letter wrote by John.",
        right: "The window was broken. / A letter was written by John.",
        explanation: "The passive always needs be + past participle (V3); keep 'be' in the tense you need."
      },
      quiz: [
        {
          question: "The Mona Lisa ___ by Leonardo da Vinci.",
          options: ["painted", "was painted", "is painting"],
          answer: "was painted",
          explanation: "Past Simple passive: was/were + past participle."
        },
        {
          question: "My phone ___ at the moment — can I call you back?",
          options: ["is repaired", "is being repaired", "repairs"],
          answer: "is being repaired",
          explanation: "Ongoing present action on the receiver = Present Continuous passive."
        },
        {
          question: "The tickets ___ already ___ booked.",
          options: ["have / been", "has / been", "are / being"],
          answer: "have / been",
          explanation: "Present Perfect passive: have/has been + participle."
        }
      ]
    },
    /* ---------------- C1/C2 ---------------- */
    {
      id: "historic-present",
      name: "The Historic (Dramatic) Present",
      cefr: "C1/C2",
      category: "Nuance",
      timeFocus: "Present Simple used for past events to make storytelling vivid and immediate.",
      formula: {
        affirmative: [["Subject", "s"], ["V1 (+s/es)", "v"], ["(past context)", "x"]],
        negative: [["Subject", "s"], ["do/does not", "a"], ["V1", "v"]],
        question: [["Do/Does", "a"], ["subject", "s"], ["V1? (past context)", "v"]]
      },
      timeline: { type: "narrative", note: "Past events told as if happening NOW." },
      usages: [
        "Jokes and anecdotes: So he walks in and says...",
        "Live commentary: She passes to Martinez — and scores!",
        "Summaries of books and plots: Hamlet dies in the final scene.",
        "Headlines: 'Prime Minister resigns' (reported after the fact)."
      ],
      signalWords: ["so...", "and then...", "suddenly", "guess what"],
      examples: [
        { sentence: "Yesterday I **see** Tom, and he **tells** me the news.", note: "Vivid retelling of the past" },
        { sentence: "Messi **runs**, he **shoots** — he **scores**!", note: "Live commentary" },
        { sentence: "In the novel, the hero **returns** home a changed man.", note: "Plot summary convention" }
      ],
      commonMistake: {
        wrong: "Switching randomly: So he walks in, and then he sat down.",
        right: "So he walks in, and then he sits down.",
        explanation: "Keep the narrative present consistent; switch deliberately only to signal background or a shift."
      },
      quiz: [
        {
          question: "So I ___ into the shop, and the assistant ___ at me like I'm crazy.",
          options: ["walk / looks", "walked / looked", "am walking / looked"],
          answer: "walk / looks",
          explanation: "Anecdotes use the historic present consistently for drama."
        },
        {
          question: "In the film's ending, the detective ___ the truth to everyone.",
          options: ["revealed", "reveals", "has revealed"],
          answer: "reveals",
          explanation: "Plot summaries conventionally use the present simple."
        }
      ]
    },
    {
      id: "future-in-the-past",
      name: "Future-in-the-Past",
      cefr: "C1/C2",
      category: "Nuance",
      timeFocus: "A future seen from a past viewpoint: was going to, would, was about to.",
      formula: {
        affirmative: [["Subject", "s"], ["was/were going to / would", "a"], ["V1", "v"]],
        negative: [["Subject", "s"], ["was not going to / would not", "a"], ["V1", "v"]],
        question: [["Was/Were", "a"], ["subject", "s"], ["going to V1? / Would ... V1?", "v"]]
      },
      timeline: { type: "future-from-past", note: "A 'future' measured from a past moment, fulfilled or not." },
      usages: [
        "Plans made in the past: We were going to move to Lisbon.",
        "Predictions from a past viewpoint: She said the market would recover.",
        "Unfulfilled intentions: I was about to leave when it started raining.",
        "Reported speech for will: 'I'll help' → He said he would help."
      ],
      signalWords: ["said (that)... would", "was going to", "was about to", "was on the point of"],
      examples: [
        { sentence: "I **was going to call** you, but I fell asleep.", note: "Intention not carried out" },
        { sentence: "She **knew** the app **would change** everything.", note: "Prediction from the past" },
        { sentence: "We **were about to start** when the alarm went off.", note: "On the point of doing" }
      ],
      commonMistake: {
        wrong: "He said he will come. / I was going to going home.",
        right: "He said he would come. / I was going to go home.",
        explanation: "In reported speech, will backs to would; going to is always followed by the base verb."
      },
      quiz: [
        {
          question: "'I'll send the file.' — She said she ___ the file.",
          options: ["will send", "would send", "sends"],
          answer: "would send",
          explanation: "Will shifts to would in reported speech."
        },
        {
          question: "We ___ renovate the attic, but we ran out of money.",
          options: ["are going to", "were going to", "will"],
          answer: "were going to",
          explanation: "An unfulfilled past intention uses was/were going to."
        }
      ]
    },
    {
      id: "narrative-tenses",
      name: "Narrative Tense Control",
      cefr: "C1/C2",
      category: "Nuance",
      timeFocus: "Mixing Past Simple, Continuous and Past Perfect to build time layers in storytelling.",
      formula: {
        affirmative: [["Background", "x"], ["was/were V-ing", "a"], ["Events", "x"], ["V2", "v"], ["Earlier past", "x"], ["had V3", "v"]],
        negative: [["Subject", "s"], ["had not / was not", "a"], ["V3 / V-ing", "v"]],
        question: [["Had/Was", "a"], ["subject", "s"], ["V3 / V-ing? (in narrative)", "v"]]
      },
      timeline: { type: "narrative-layers", note: "Three layers: earlier past (had V3), background (V-ing), events (V2)." },
      usages: [
        "Setting the scene with Past Continuous: The rain was falling.",
        "Main events with Past Simple: Then the lights went out.",
        "Flashback with Past Perfect: She had warned him about this.",
        "Resultative backdrop with Past Perfect Continuous: He'd been drinking, and it showed."
      ],
      signalWords: ["earlier that day", "by then", "meanwhile", "all evening", "suddenly", "by the time"],
      examples: [
        { sentence: "It **had been snowing** all night; the village **woke** to silence.", note: "Backdrop → event" },
        { sentence: "She **was rehearsing** the speech she **had written** years ago.", note: "Background + flashback" },
        { sentence: "By the time police **arrived**, the thief **had been gone** for an hour.", note: "Layered time reference" }
      ],
      commonMistake: {
        wrong: "When the police arrived, the thief escaped.",
        right: "By the time the police arrived, the thief had already escaped.",
        explanation: "Without the Past Perfect, the sequence of events becomes ambiguous or reversed."
      },
      quiz: [
        {
          question: "The village was cut off — it ___ heavily for two days.",
          options: ["snowed", "had been snowing", "was snowing"],
          answer: "had been snowing",
          explanation: "Ongoing cause before the past situation: Past Perfect Continuous."
        },
        {
          question: "While the guests ___, the host ___ the final preparations.",
          options: ["arrived / made", "were arriving / was making", "had arrived / makes"],
          answer: "were arriving / was making",
          explanation: "Parallel background actions in progress take Past Continuous."
        }
      ]
    },
    {
      id: "stative-verbs-continuous",
      name: "Stative Verbs in Continuous Forms",
      cefr: "C1/C2",
      category: "Nuance",
      timeFocus: "When stative verbs can take continuous forms — and how meaning shifts when they do.",
      formula: {
        affirmative: [["Subject", "s"], ["am/is/are (or was/were)", "a"], ["being / V-ing (selectively)", "v"]],
        negative: [["Subject", "s"], ["be not", "a"], ["being / V-ing (selectively)", "v"]],
        question: [["Be", "a"], ["subject", "s"], ["V-ing? (only dynamic senses)", "v"]]
      },
      timeline: { type: "state-vs-event", note: "States stretch over time; dynamic uses of the same verb become point-like." },
      usages: [
        "Typically stative: know, believe, love, own, seem → simple forms only.",
        "Deliberate behaviour: She's being rude (= acting that way temporarily).",
        "Dynamic senses: I'm seeing the dentist at 4 (meeting); He's having lunch (eating).",
        "Emphasis/annoyance: He's always complaining (irritating frequency)."
      ],
      signalWords: ["being (behaviour)", "always + -ing (annoyance)", "see = meet", "have = experience"],
      examples: [
        { sentence: "She **is being** unusually quiet today.", note: "Temporary behaviour, not character" },
        { sentence: "I **'m seeing** the doctor tomorrow.", note: "'See' = meet (dynamic)" },
        { sentence: "He **'s always losing** his keys.", note: "Irritating frequency, not literal 'always'" },
        { sentence: "I **have** two brothers. (NOT: am having)", note: "Possession stays stative" }
      ],
      commonMistake: {
        wrong: "I am loving this city. (formal writing) / She is having a car.",
        right: "I love this city. / She has a car.",
        explanation: "'I'm loving it' is informal marketing English; possession and true states reject the continuous in standard use."
      },
      quiz: [
        {
          question: "Why is he so difficult? — He ___ stubborn today.",
          options: ["is", "is being", "being"],
          answer: "is being",
          explanation: "'Is being + adjective' describes temporary behaviour, not permanent character."
        },
        {
          question: "I ___ the results at 3 pm tomorrow.",
          options: ["am seeing", "see", "am see"],
          answer: "am seeing",
          explanation: "'See someone' = meet; a scheduled appointment can take the continuous."
        },
        {
          question: "This soup ___ delicious. (formal)",
          options: ["is tasting", "tastes", "taste"],
          answer: "tastes",
          explanation: "Perception verbs like taste and smell use the simple form for states."
        }
      ]
    }
  ],
  comparisonPresets: [
    {
      title: "Present Simple vs. Present Continuous",
      tenseA: "present-simple",
      tenseB: "present-continuous",
      contrastNote: "Present Simple = permanent/routine; Present Continuous = temporary/around now.",
      pairExample: {
        sentenceA: "I **live** in Berlin. (my permanent home)",
        sentenceB: "I **'m living** in Berlin. (a temporary arrangement)"
      }
    },
    {
      title: "Past Simple vs. Present Perfect",
      tenseA: "past-simple",
      tenseB: "present-perfect",
      contrastNote: "Past Simple closes the event at a finished time; Present Perfect connects it to now.",
      pairExample: {
        sentenceA: "I **lived** in London for 3 years. (I don't live there now)",
        sentenceB: "I **have lived** in London for 3 years. (I still live there)"
      }
    },
    {
      title: "Past Simple vs. Past Perfect",
      tenseA: "past-simple",
      tenseB: "past-perfect",
      contrastNote: "Past Perfect marks the earlier of two past events; Past Simple marks the later one.",
      pairExample: {
        sentenceA: "When I **arrived**, the train **left**. (arrival first, then departure)",
        sentenceB: "When I **arrived**, the train **had left**. (departure before arrival)"
      }
    },
    {
      title: "Will vs. Going to",
      tenseA: "future-simple",
      tenseB: "future-simple",
      contrastNote: "Will = spontaneous decision, prediction, promise. Going to = prior plan or evidence-based prediction.",
      pairExample: {
        sentenceA: "It's cold — I **'ll close** the window. (decided now)",
        sentenceB: "I **'m going to close** the window. (planned already)"
      }
    },
    {
      title: "Present Perfect vs. Present Perfect Continuous",
      tenseA: "present-perfect",
      tenseB: "present-perfect-continuous",
      contrastNote: "Present Perfect highlights the result/completion; the Continuous highlights the ongoing activity and its duration.",
      pairExample: {
        sentenceA: "I **'ve painted** the kitchen. (it's finished — look at it!)",
        sentenceB: "I **'ve been painting** the kitchen. (that's why I smell of paint)"
      }
    },
    {
      title: "Past Continuous vs. Past Perfect Continuous",
      tenseA: "past-continuous",
      tenseB: "past-perfect-continuous",
      contrastNote: "Past Continuous is in progress at a past moment; Past Perfect Continuous had already been running before that past moment.",
      pairExample: {
        sentenceA: "At 6 pm, I **was waiting** for the bus. (in progress at 6)",
        sentenceB: "At 6 pm, I **had been waiting** for an hour. (waiting started at 5)"
      }
    },
    {
      title: "Future Simple vs. Future Continuous",
      tenseA: "future-simple",
      tenseB: "future-continuous",
      contrastNote: "Future Simple states the event; Future Continuous shows it in progress at a future moment.",
      pairExample: {
        sentenceA: "I **'ll see** him tomorrow. (the event will happen)",
        sentenceB: "I **'ll be seeing** him tomorrow. (it's already on my agenda)"
      }
    },
    {
      title: "Future Perfect vs. Future Perfect Continuous",
      tenseA: "future-perfect",
      tenseB: "future-perfect-continuous",
      contrastNote: "Future Perfect: how much will be DONE. Future Perfect Continuous: how long it will have been GOING ON.",
      pairExample: {
        sentenceA: "By June, I **'ll have translated** 300 pages. (completed output)",
        sentenceB: "By June, I **'ll have been translating** this book for a year. (duration of activity)"
      }
    },
    {
      title: "Active vs. Passive (Past Simple)",
      tenseA: "past-simple",
      tenseB: "passive-voice-tenses",
      contrastNote: "Active focuses on the doer; Passive focuses on the receiver of the action.",
      pairExample: {
        sentenceA: "Shakespeare **wrote** *Hamlet*. (focus: the author)",
        sentenceB: "*Hamlet* **was written** by Shakespeare. (focus: the work)"
      }
    }
  ]
};

/* Plain-script global; module export kept for tests */
if (typeof module !== "undefined" && module.exports) {
  module.exports = TENSES_DATA;
}

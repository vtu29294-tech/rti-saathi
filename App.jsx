const { useEffect, useMemo, useRef, useState } = React;

const translations = {
  en: {
    switchLanguage: "हिंदी", online: "Online · Ready to help", offlineReady: "Offline Guide · Ready",
    chatgptReady: "ChatGPT · Ready", title: "Your right to know",
    hero: "Clear answers.", heroAccent: "Stronger applications.",
    intro: "Understand the Right to Information Act, 2005 and prepare focused requests. Get practical guidance on deadlines, fees, appeals and the information you can ask for.",
    legalNote: "Guidance only, not legal advice. RTI procedures and fees can vary by the public authority and applicable Central or State rules. Verify current requirements before filing.",
    welcome: "Namaste! I’m your RTI guide. Ask me about filing an application, response deadlines, fees or appeals—or tell me what information you need and I’ll help you draft a focused request.",
    today: "TODAY", placeholder: "Ask anything about RTI…", footnote: "RTI guidance is informational and not legal advice.",
    typing: "RTI Assistant is preparing an answer…", suggestions: ["File an RTI", "Response time", "Fees", "First appeal", "Draft request"],
    features: ["Legal guidance", "Draft an application", "Accessible by design"],
    descriptions: ["Explore key sections, exemptions and appeal routes.", "Turn your request into a clear, record-focused draft.", "Use voice input, audio answers and Hindi mode."],
    close: "Close", draftTitle: "RTI application drafter", draftSubtitle: "Choose a template, add details and review your draft before filing.",
    template: "Template", name: "Your name", address: "Postal address", authority: "Public authority / PIO",
    subject: "Subject or location", details: "Information requested", preview: "LIVE PREVIEW", editable: "Editable in form",
    copy: "Copy to clipboard", download: "Download .TXT", print: "Print / Save PDF",
    disclaimer: "The assistant provides general information, not legal advice.",
    aiTitle: "ChatGPT settings",
    aiSubtitle: "Use OpenAI ChatGPT for custom RTI answers, or switch to the built-in offline guide.",
    aiModeLabel: "Assistant engine",
    aiModeChatGPT: "ChatGPT (OpenAI API)",
    aiModeOffline: "Built-in offline guide",
    aiServerConfigured: "Server OPENAI_API_KEY is configured and ready.",
    aiServerMissing: "No server OPENAI_API_KEY detected. Set OPENAI_API_KEY in .env on the server, or enter a session-only key below.",
    aiKeyLabel: "Session OpenAI API key (optional, kept in memory only)",
    aiKeyPlaceholder: "sk-...",
    aiModelLabel: "Model",
    aiSave: "Apply settings",
    aiFallbackNotice: "Using offline guide"
  },
  hi: {
    switchLanguage: "English", online: "ऑनलाइन · सहायता के लिए तैयार", offlineReady: "ऑफ़लाइन मार्गदर्शक · तैयार",
    chatgptReady: "ChatGPT · तैयार", title: "जानकारी आपका अधिकार",
    hero: "स्पष्ट जवाब।", heroAccent: "बेहतर आवेदन।",
    intro: "सूचना का अधिकार अधिनियम, 2005 को समझें और स्पष्ट आवेदन तैयार करें। समय-सीमा, शुल्क, अपील और मांगी जा सकने वाली जानकारी पर व्यावहारिक मार्गदर्शन पाएं।",
    legalNote: "यह केवल सामान्य जानकारी है, कानूनी सलाह नहीं। RTI प्रक्रिया और शुल्क केंद्रीय या राज्य नियमों के अनुसार अलग हो सकते हैं। आवेदन से पहले मौजूदा निर्देश जाँचें।",
    welcome: "नमस्ते! मैं आपका RTI मार्गदर्शक हूँ। आवेदन, समय-सीमा, शुल्क या अपील के बारे में पूछें—या बताएं कि आपको कौन-सी जानकारी चाहिए, मैं स्पष्ट अनुरोध तैयार करने में मदद करूँगा।",
    today: "आज", placeholder: "RTI के बारे में कुछ भी पूछें…", footnote: "यह RTI मार्गदर्शन केवल जानकारी के लिए है, कानूनी सलाह नहीं।",
    typing: "RTI सहायक उत्तर तैयार कर रहा है…", suggestions: ["RTI कैसे दाखिल करें", "जवाब की समय-सीमा", "शुल्क", "पहली अपील", "आवेदन लिखें"],
    features: ["कानूनी मार्गदर्शन", "आवेदन का मसौदा", "सुलभ अनुभव"],
    descriptions: ["मुख्य धाराओं, छूट और अपील के बारे में जानें।", "अपने अनुरोध को स्पष्ट रिकॉर्ड-केंद्रित मसौदे में बदलें।", "वॉइस इनपुट, ऑडियो जवाब और हिंदी का उपयोग करें।"],
    close: "बंद करें", draftTitle: "RTI आवेदन प्रारूप", draftSubtitle: "प्रारूप चुनें, विवरण भरें और जमा करने से पहले मसौदा देखें।",
    template: "प्रारूप", name: "आपका नाम", address: "डाक का पता", authority: "लोक प्राधिकरण / PIO",
    subject: "विषय या स्थान", details: "मांगी गई जानकारी", preview: "लाइव पूर्वावलोकन", editable: "फ़ॉर्म में संपादन योग्य",
    copy: "क्लिपबोर्ड पर कॉपी करें", download: ".TXT डाउनलोड करें", print: "प्रिंट / PDF सहेजें",
    disclaimer: "सहायक सामान्य जानकारी देता है, कानूनी सलाह नहीं।",
    aiTitle: "ChatGPT सेटिंग्स",
    aiSubtitle: "विस्तृत RTI उत्तरों के लिए OpenAI ChatGPT चुनें या बिल्ट-इन ऑफ़लाइन मार्गदर्शक का उपयोग करें।",
    aiModeLabel: "सहायक इंजन",
    aiModeChatGPT: "ChatGPT (OpenAI API)",
    aiModeOffline: "बिल्ट-इन ऑफ़लाइन मार्गदर्शक",
    aiServerConfigured: "सर्वर पर OPENAI_API_KEY कॉन्फ़िगर है और तैयार है।",
    aiServerMissing: "सर्वर पर OPENAI_API_KEY नहीं मिली। .env में सेट करें या नीचे केवल इस सत्र के लिए कुंजी दर्ज करें।",
    aiKeyLabel: "सत्र OpenAI API कुंजी (वैकल्पिक, केवल मेमोरी में)",
    aiKeyPlaceholder: "sk-...",
    aiModelLabel: "मॉडल",
    aiSave: "लागू करें",
    aiFallbackNotice: "ऑफ़लाइन मार्गदर्शक"
  }
};

const MODEL_OPTIONS = [
  "gpt-4o-mini",
  "gpt-4o",
  "gpt-4.1-mini",
  "gpt-4.1",
  "gpt-4.1-nano"
];

const answerBank = [
  {
    keys: ["section 3", "citizen", "who can apply", "right to information"],
    en: "<p>Under Section 3, <strong>all citizens</strong> have the right to information, subject to the Act. You may request information from a public authority in the manner set out in Section 6. The right covers records and other information held by or under the control of a public authority; it does not generally require the PIO to create a new explanation.</p><span class='cite'>Sections 3, 6(1)</span>",
    hi: "<p>धारा 3 के तहत <strong>सभी नागरिकों</strong> को अधिनियम के अधीन सूचना का अधिकार है। धारा 6 की प्रक्रिया से लोक प्राधिकरण से जानकारी मांगी जा सकती है। यह अधिकार प्राधिकरण के पास या उसके नियंत्रण में मौजूद रिकॉर्ड/जानकारी पर लागू होता है; PIO को सामान्यतः नया स्पष्टीकरण बनाने की आवश्यकता नहीं होती।</p><span class='cite'>धारा 3, 6(1)</span>"
  },
  {
    keys: ["life", "liberty", "48 hour", "48-hour"],
    en: "<p>Where the information sought concerns the life or liberty of a person, the PIO must provide a response within <strong>48 hours</strong> of receipt of the request.</p><span class='cite'>Section 7(1), proviso</span>",
    hi: "<p>जहाँ मांगी गई जानकारी किसी व्यक्ति के जीवन या स्वतंत्रता से संबंधित हो, वहाँ PIO को आवेदन मिलने के <strong>48 घंटे</strong> के भीतर जवाब देना होता है।</p><span class='cite'>धारा 7(1) का परंतुक</span>"
  },
  {
    keys: ["deadline", "time limit", "response time", "how long", "30 day", "30 days", "time to respond"],
    en: "<p>For a regular request, the PIO must respond within <strong>30 days</strong> of receiving it. If submitted through an APIO, add 5 days. A life-or-liberty request is due within 48 hours. If no decision is received within the applicable period, it is treated as a deemed refusal for appeal purposes.</p><span class='cite'>Sections 7(1), 7(2)</span>",
    hi: "<p>सामान्य आवेदन पर PIO को प्राप्ति के <strong>30 दिनों</strong> के भीतर जवाब देना होता है। APIO के माध्यम से देने पर 5 दिन अतिरिक्त जुड़ते हैं। जीवन या स्वतंत्रता से जुड़ी जानकारी 48 घंटे में दी जानी चाहिए। समय पर निर्णय न मिले तो अपील की जा सकती है।</p><span class='cite'>धारा 7(1), 7(2)</span>"
  },
  {
    keys: ["fee", "fees", "cost", "price", "bpl", "below poverty"],
    en: "<p>For Central public authorities, the usual application fee is <strong>₹10</strong>; applicants below the poverty line are exempt on providing prescribed proof. Under the Central RTI Rules, copies are generally charged at <strong>₹2 per A4/A3 page</strong>; other formats may be charged at the prescribed rate or actual cost. Payment methods and State fees can differ. Check the authority’s current instructions. A first-appeal fee, if any, depends on the applicable rules.</p><span class='cite'>Section 7(5) · RTI Rules</span>",
    hi: "<p>केंद्रीय लोक प्राधिकरणों में सामान्य आवेदन शुल्क <strong>₹10</strong> है; गरीबी रेखा से नीचे के आवेदकों को निर्धारित प्रमाण देने पर छूट मिलती है। केंद्रीय RTI नियमों के तहत A4/A3 प्रति के लिए सामान्यतः <strong>₹2 प्रति पृष्ठ</strong> शुल्क है; अन्य प्रारूपों के लिए निर्धारित दर या वास्तविक लागत ली जा सकती है। भुगतान विधि और राज्य के शुल्क अलग हो सकते हैं। प्राधिकरण के निर्देश जाँचें। पहली अपील का शुल्क, यदि लागू हो, संबंधित नियमों पर निर्भर है।</p><span class='cite'>धारा 7(5) · RTI नियम</span>"
  },
  {
    keys: ["online", "apply", "file", "submit", "portal", "offline"],
    en: "<p>For a Central public authority, apply through <strong>rtionline.gov.in</strong>: select “Submit Request”, identify the authority, describe existing records, pay the applicable fee or provide BPL proof, and save the registration number.</p><p><strong>Offline:</strong> Address a written request to the PIO, identify the records and period, include the prescribed application fee in a payment form accepted under the applicable rules (or BPL proof), and keep a copy plus delivery / receipt evidence. For Central authorities, check the RTI Rules for accepted payment methods. State authorities may use different rules. Online availability also varies by authority.</p><span class='cite'>Section 6(1) · RTI Rules</span>",
    hi: "<p>केंद्रीय लोक प्राधिकरण के लिए <strong>rtionline.gov.in</strong> पर आवेदन करें: “Submit Request” चुनें, प्राधिकरण बताएं, मौजूदा रिकॉर्ड स्पष्ट करें, लागू शुल्क दें या BPL प्रमाण दें और आवेदन संख्या सुरक्षित रखें।</p><p><strong>ऑफलाइन:</strong> PIO को संबोधित लिखित आवेदन में मांगे गए रिकॉर्ड और अवधि बताएं, लागू नियमों के अनुसार स्वीकार्य माध्यम से शुल्क दें (या BPL प्रमाण संलग्न करें) और प्रति तथा जमा/डिलीवरी का प्रमाण रखें। केंद्रीय प्राधिकरणों के लिए भुगतान विधि RTI नियमों में जाँचें; राज्य के नियम अलग हो सकते हैं। ऑनलाइन सुविधा भी प्राधिकरण के अनुसार अलग होती है।</p><span class='cite'>धारा 6(1) · RTI नियम</span>"
  },
  {
    keys: ["first appeal", "appeal", "second appeal", "complaint"],
    en: "<p><strong>First appeal:</strong> If no decision arrives within the response period, or you disagree with it, appeal to the designated First Appellate Authority (FAA), normally within <strong>30 days</strong> of the deadline or receipt of the decision. The FAA should decide within 30 days, extendable to 45 days with written reasons.</p><p><strong>Second appeal:</strong> A second appeal may be filed with the Central or State Information Commission within <strong>90 days</strong> of the FAA decision (or when it should have been made). Confirm the applicable rules and procedure.</p><span class='cite'>Sections 19(1), 19(3), 19(6)</span><br/><button class='draft-button' data-draft='appeal'>✍ Draft a first appeal</button>",
    hi: "<p><strong>पहली अपील:</strong> समय पर जवाब न मिले या जवाब से असहमति हो, तो सामान्यतः समय-सीमा समाप्त होने या निर्णय मिलने के <strong>30 दिनों</strong> के भीतर नामित प्रथम अपीलीय प्राधिकारी (FAA) को अपील करें। FAA को 30 दिनों में निर्णय देना चाहिए; लिखित कारणों के साथ अवधि 45 दिन तक हो सकती है।</p><p><strong>दूसरी अपील:</strong> FAA के निर्णय या निर्णय की नियत तारीख से <strong>90 दिनों</strong> के भीतर केंद्रीय या राज्य सूचना आयोग में दूसरी अपील की जा सकती है। लागू नियम जाँचें।</p><span class='cite'>धारा 19(1), 19(3), 19(6)</span><br/><button class='draft-button' data-draft='appeal'>✍ पहली अपील का मसौदा</button>"
  },
  {
    keys: ["exemption", "exempt", "not disclose", "section 8", "private", "confidential"],
    en: "<p>Section 8(1) covers ten categories: (a) specified harm to sovereignty, security, strategic/economic interests or foreign relations, or incitement to an offence; (b) information forbidden by a court or whose disclosure may constitute contempt; (c) breach of legislative privilege; (d) commercial confidence, trade secrets or IP where disclosure harms a third party’s competitive position, unless larger public interest warrants disclosure; (e) information available in a fiduciary relationship, unless larger public interest warrants disclosure; (f) information received in confidence from a foreign government; (g) information that may endanger a person or identify a confidential source; (h) information that would impede investigation, apprehension or prosecution; (i) Cabinet papers, subject to the statutory disclosure rule after the decision is complete; and (j) personal information meeting the statutory privacy / public-activity test.</p><p>These are qualified exemptions, not a blanket reason to refuse everything: apply the exact clause, consider severability under Section 10, and assess the public-interest override in Section 8(2). The Act also includes other provisions relevant to disclosure.</p><span class='cite'>Sections 8(1)(a)–(j), 8(2), 10</span>",
    hi: "<p>धारा 8(1) में दस श्रेणियाँ हैं: (a) संप्रभुता, सुरक्षा, रणनीतिक/आर्थिक हित या विदेशी संबंधों को निर्दिष्ट नुकसान अथवा अपराध के लिए उकसावा; (b) न्यायालय द्वारा निषिद्ध या अवमानना बनने वाली जानकारी; (c) विधायी विशेषाधिकार का उल्लंघन; (d) वाणिज्यिक गोपनीयता, व्यापार रहस्य या बौद्धिक संपदा जिससे तीसरे पक्ष की प्रतिस्पर्धी स्थिति को नुकसान हो, जब तक बड़ा लोकहित प्रकटीकरण का समर्थन न करे; (e) न्यासीय संबंध में उपलब्ध जानकारी, जब तक बड़ा लोकहित प्रकटीकरण का समर्थन न करे; (f) विदेशी सरकार से विश्वास में मिली जानकारी; (g) किसी व्यक्ति को खतरा या गोपनीय स्रोत की पहचान का जोखिम; (h) जांच, गिरफ्तारी या अभियोजन में बाधा; (i) मंत्रिमंडलीय कागजात, निर्णय पूरा होने के बाद वैधानिक प्रकटीकरण नियम के अधीन; और (j) वैधानिक निजता/सार्वजनिक गतिविधि कसौटी पूरी करने वाली निजी जानकारी।</p><p>ये सीमित छूटें हैं, हर सूचना के स्वतः इनकार का आधार नहीं। सटीक उपखंड लागू करें, धारा 10 के तहत अलग की जा सकने वाली जानकारी पर विचार करें और धारा 8(2) का लोकहित अपवाद जांचें। अन्य वैधानिक प्रावधान भी लागू हो सकते हैं।</p><span class='cite'>धारा 8(1)(a)–(j), 8(2), 10</span>"
  },
  {
    keys: ["penalty", "pio", "fine", "250", "section 20"],
    en: "<p>The Information Commission may impose a penalty of <strong>₹250 per day</strong> for specified failures, up to <strong>₹25,000</strong>, after giving the PIO a reasonable opportunity to be heard. The Commission may also recommend disciplinary action in appropriate cases. This is decided by the Commission, not automatically awarded to the applicant.</p><span class='cite'>Section 20</span>",
    hi: "<p>निर्दिष्ट चूकों के लिए सूचना आयोग PIO को सुनवाई का उचित अवसर देने के बाद <strong>₹250 प्रतिदिन</strong> का जुर्माना लगा सकता है, अधिकतम <strong>₹25,000</strong> तक। उपयुक्त मामलों में अनुशासनात्मक कार्रवाई की सिफारिश भी हो सकती है। यह आयोग का निर्णय है, आवेदक को स्वतः मिलने वाली राशि नहीं।</p><span class='cite'>धारा 20</span>"
  },
  {
    keys: ["record", "section 2", "why", "reason", "explain"],
    en: "<p>An RTI request is for <strong>information held in material form</strong>—for example, file notings, orders, reports, correspondence, certified copies, or inspection of records. A PIO generally need not create new explanations, answer hypothetical questions, or give opinions that are not already recorded.</p><p>Instead of asking “Why was this delayed?”, ask for the relevant file notings, movement register entries, recorded reasons, and action-taken documents for a defined period. This makes the request specific and record-based.</p><span class='cite'>Sections 2(f), 2(j), 6(1)</span>",
    hi: "<p>RTI के तहत <strong>भौतिक रूप में उपलब्ध जानकारी</strong> मांगी जा सकती है—जैसे फाइल नोटिंग, आदेश, रिपोर्ट, पत्राचार, प्रमाणित प्रतियां या अभिलेखों का निरीक्षण। PIO को सामान्यतः नया स्पष्टीकरण बनाने, काल्पनिक प्रश्नों का उत्तर देने या रिकॉर्ड में न मौजूद राय देने की आवश्यकता नहीं है।</p><p>“देरी क्यों हुई?” के बजाय निश्चित अवधि के लिए संबंधित फाइल नोटिंग, फाइल मूवमेंट रजिस्टर, दर्ज कारण और की गई कार्रवाई के दस्तावेज मांगें।</p><span class='cite'>धारा 2(f), 2(j), 6(1)</span>"
  },
  {
    keys: ["portal", "link", "website", "websites", "gov", "government website"],
    en: "<p><strong>Verified Government Website Portals:</strong></p><ul><li>Central RTI Portal: <a href='https://rtionline.gov.in' target='_blank'>rtionline.gov.in</a></li><li>National Portal of India: <a href='https://www.india.gov.in' target='_blank'>india.gov.in</a></li><li>State Certificates (Caste/Income): <a href='https://serviceonline.gov.in' target='_blank'>serviceonline.gov.in</a></li><li>Passport Seva: <a href='https://www.passportindia.gov.in' target='_blank'>passportindia.gov.in</a></li><li>Aadhaar (UIDAI): <a href='https://myaadhaar.uidai.gov.in' target='_blank'>myaadhaar.uidai.gov.in</a></li><li>Voter ID (ECI): <a href='https://voters.eci.gov.in' target='_blank'>voters.eci.gov.in</a></li><li>Driving Licence (Parivahan): <a href='https://parivahan.gov.in' target='_blank'>parivahan.gov.in</a></li><li>Public Grievances (CPGRAMS): <a href='https://pgportal.gov.in' target='_blank'>pgportal.gov.in</a></li></ul>",
    hi: "<p><strong>सत्यापित आधिकारिक सरकारी वेबसाइटें:</strong></p><ul><li>केंद्रीय RTI पोर्टल: <a href='https://rtionline.gov.in' target='_blank'>rtionline.gov.in</a></li><li>राष्ट्रीय पोर्टल: <a href='https://www.india.gov.in' target='_blank'>india.gov.in</a></li><li>प्रमाणपत्र (जाति/आय): <a href='https://serviceonline.gov.in' target='_blank'>serviceonline.gov.in</a></li><li>पासपोर्ट सेवा: <a href='https://www.passportindia.gov.in' target='_blank'>passportindia.gov.in</a></li><li>आधार: <a href='https://myaadhaar.uidai.gov.in' target='_blank'>myaadhaar.uidai.gov.in</a></li><li>मतदाता पहचान पत्र: <a href='https://voters.eci.gov.in' target='_blank'>voters.eci.gov.in</a></li><li>ड्राइविंग लाइसेंस: <a href='https://parivahan.gov.in' target='_blank'>parivahan.gov.in</a></li></ul>"
  },
  {
    keys: ["step by step", "procedure", "how to apply", "application process", "any application"],
    en: "<p><strong>Step-by-Step Procedure for Any Government Application:</strong></p><ol><li><strong>Visit Official Portal:</strong> Use verified .gov.in websites (<a href='https://www.india.gov.in' target='_blank'>india.gov.in</a> or <a href='https://serviceonline.gov.in' target='_blank'>serviceonline.gov.in</a>).</li><li><strong>Prepare Documents:</strong> Keep Aadhaar, address proof, and photographs ready in <a href='https://www.digilocker.gov.in' target='_blank'>DigiLocker</a>.</li><li><strong>Register & Fill Form:</strong> Register using mobile OTP and complete form fields carefully.</li><li><strong>Pay Prescribed Fee:</strong> Pay only the official statutory fee via government payment gateway.</li><li><strong>Track Status:</strong> Save Acknowledgement Number. If delayed beyond citizen charter limits, file a grievance on <a href='https://pgportal.gov.in' target='_blank'>CPGRAMS</a> or an RTI under Section 6(1) on <a href='https://rtionline.gov.in' target='_blank'>rtionline.gov.in</a>.</li></ol>",
    hi: "<p><strong>किसी भी सरकारी आवेदन की चरण-दर-चरण प्रक्रिया:</strong></p><ol><li><strong>आधिकारिक पोर्टल:</strong> केवल .gov.in पोर्टल (<a href='https://www.india.gov.in' target='_blank'>india.gov.in</a> या <a href='https://serviceonline.gov.in' target='_blank'>serviceonline.gov.in</a>) का उपयोग करें।</li><li><strong>दस्तावेज़ तैयार रखें:</strong> आधार, पता प्रमाण और फोटो तैयार रखें।</li><li><strong>पंजीकरण एवं फ़ॉर्म भरना:</strong> मोबाइल OTP से रजिस्टर करें और फ़ॉर्म भरें।</li><li><strong>सरकारी शुल्क:</strong> केवल निर्धारित शुल्क ऑनलाइन गेटवे से दें।</li><li><strong>आवेदन ट्रैक करें:</strong> रसीद संख्या सुरक्षित रखें। देरी होने पर <a href='https://pgportal.gov.in' target='_blank'>CPGRAMS</a> पर शिकायत या <a href='https://rtionline.gov.in' target='_blank'>rtionline.gov.in</a> पर RTI दाखिल करें।</li></ol>"
  },
  {
    keys: ["passport"],
    en: "<p><strong>Passport Application Step-by-Step Procedure:</strong></p><ol><li>Visit official portal: <a href='https://www.passportindia.gov.in' target='_blank'>passportindia.gov.in</a>.</li><li>Register account and fill 'Apply for Fresh / Re-issue Passport'.</li><li>Pay statutory fee online (₹1,500 normal / ₹3,500 tatkaal) and book PSK appointment.</li><li>Visit Passport Seva Kendra (PSK) with original documents for biometrics.</li><li>Complete police verification and track dispatch.</li></ol>",
    hi: "<p><strong>पासपोर्ट आवेदन प्रक्रिया:</strong></p><ol><li>आधिकारिक पोर्टल पर जाएं: <a href='https://www.passportindia.gov.in' target='_blank'>passportindia.gov.in</a>।</li><li>पंजीकरण करें और ऑनलाइन फ़ॉर्म भरें।</li><li>शुल्क भुगतान करें (₹1,500 सामान्य) और PSK अपॉइंटमेंट बुक करें।</li><li>दस्तावेज़ों और बायोमेट्रिक के लिए PSK जाएं।</li><li>पुलिस सत्यापन पूरा करें और पासपोर्ट ट्रैक करें।</li></ol>"
  },
  {
    keys: ["aadhaar", "adhar", "uidai"],
    en: "<p><strong>Aadhaar Application & Update Step-by-Step Procedure:</strong></p><ol><li><strong>New Aadhaar:</strong> Locate nearest center via <a href='https://appointments.uidai.gov.in' target='_blank'>appointments.uidai.gov.in</a>. Visit with ID & Address proof for free biometric enrollment (₹0).</li><li><strong>Update Online (Address/Docs):</strong> Log in to <a href='https://myaadhaar.uidai.gov.in' target='_blank'>myaadhaar.uidai.gov.in</a> using Aadhaar + OTP.</li><li>Upload supporting proof and pay statutory fee of ₹50. Note SRN to track status.</li><li>Toll-Free Helpline: <strong>1947</strong>.</li></ol>",
    hi: "<p><strong>आधार आवेदन एवं सुधार प्रक्रिया:</strong></p><ol><li><strong>नया आधार:</strong> <a href='https://appointments.uidai.gov.in' target='_blank'>appointments.uidai.gov.in</a> पर केंद्र खोजें। पहचान व पते के प्रमाण के साथ जाएं (निःशुल्क ₹0)।</li><li><strong>ऑनलाइन सुधार (पता/दस्तावेज़):</strong> <a href='https://myaadhaar.uidai.gov.in' target='_blank'>myaadhaar.uidai.gov.in</a> पर OTP से लॉगिन करें।</li><li>दस्तावेज़ अपलोड करें और ₹50 शुल्क दें। SRN संख्या से ट्रैक करें।</li><li>टोल-फ्री हेल्पलाइन: <strong>1947</strong>।</li></ol>"
  },
  {
    keys: ["vote", "voter", "epic", "election"],
    en: "<p><strong>Voter ID Step-by-Step Application Procedure:</strong></p><ol><li>Visit official Election Commission portal: <a href='https://voters.eci.gov.in' target='_blank'>voters.eci.gov.in</a>.</li><li>Sign up with mobile number and select <strong>Form 6</strong> (New Voter Registration) or <strong>Form 8</strong> (Correction/Shifting).</li><li>Upload photo, Age Proof (Aadhaar/10th certificate) and Address Proof.</li><li>Submit online (Fee: <strong>₹0 / Free</strong>) and note 12-digit Reference ID.</li><li>BLO conducts field verification; download digital e-EPIC and receive card via Speed Post. Helpline: <strong>1950</strong>.</li></ol>",
    hi: "<p><strong>मतदाता पहचान पत्र (Voter ID) आवेदन प्रक्रिया:</strong></p><ol><li>आधिकारिक चुनाव आयोग पोर्टल पर जाएं: <a href='https://voters.eci.gov.in' target='_blank'>voters.eci.gov.in</a>।</li><li>मोबाइल नंबर से रजिस्टर करें और <strong>Form 6</strong> (नया मतदाता) या <strong>Form 8</strong> (सुधार) चुनें।</li><li>फोटो, आयु प्रमाण और पते का प्रमाण अपलोड करें।</li><li>ऑनलाइन जमा करें (शुल्क: <strong>₹0 / निःशुल्क</strong>) और Reference ID नोट करें।</li><li>BLO सत्यापन के बाद e-EPIC डाउनलोड करें। हेल्पलाइन: <strong>1950</strong>।</li></ol>"
  },
  {
    keys: ["pension", "old age", "nsap", "senior citizen"],
    en: "<p><strong>Old Age Pension (IGNOAPS / State Pension) Step-by-Step Procedure:</strong></p><ol><li>Visit central portal: <a href='https://nsap.nic.in/applyOnline.do' target='_blank'>nsap.nic.in/applyOnline.do</a> or use <a href='https://web.umang.gov.in' target='_blank'>UMANG Portal</a>.</li><li>Eligibility: Age 60+ and BPL / low-income status.</li><li>Select Scheme: <strong>Indira Gandhi National Old Age Pension Scheme (IGNOAPS)</strong>.</li><li>Enter Aadhaar number, BPL/SECC details, and Aadhaar-seeded bank account for DBT.</li><li>Upload photo, age proof, and income certificate, then submit.</li><li>Track approval via Reference Number. Benefit: ₹1,000–₹2,000/month directly to bank.</li></ol>",
    hi: "<p><strong>वृद्धावस्था पेंशन (IGNOAPS) आवेदन प्रक्रिया:</strong></p><ol><li>आधिकारिक पोर्टल पर जाएं: <a href='https://nsap.nic.in/applyOnline.do' target='_blank'>nsap.nic.in/applyOnline.do</a> या <a href='https://web.umang.gov.in' target='_blank'>UMANG Portal</a>।</li><li>पात्रता: आयु 60 वर्ष या अधिक और BPL/निम्न आय वर्ग।</li><li>योजना चुनें: <strong>IGNOAPS (इंदिरा गांधी राष्ट्रीय वृद्धावस्था पेंशन)</strong>।</li><li>आधार, BPL विवरण और DBT के लिए बैंक खाता भरें।</li><li>प्रमाणपत्र अपलोड करें और जमा करें। राशि: ₹1,000–₹2,000 प्रति माह।</li></ol>"
  },
  {
    keys: ["health", "healthcare", "ayushman", "pmjay", "abha"],
    en: "<p><strong>Ayushman Bharat PM-JAY & ABHA Health Card Step-by-Step Procedure:</strong></p><ol><li>Visit official portal: <a href='https://beneficiary.nha.gov.in' target='_blank'>beneficiary.nha.gov.in</a> or <a href='https://abha.abdm.gov.in' target='_blank'>abha.abdm.gov.in</a>.</li><li>Benefit: <strong>₹5,00,000 free cashless hospital treatment per family/year</strong> (All citizens aged 70+ now eligible under Vay Vandana card).</li><li>Log in with mobile OTP on Beneficiary portal.</li><li>Search family by Aadhaar number or Ration Card number.</li><li>Complete Aadhaar e-KYC and live selfie photo.</li><li>Download approved Ayushman Golden Card instantly. Helpline: <strong>14555</strong>.</li></ol>",
    hi: "<p><strong>आयुष्मान भारत PM-JAY एवं आभा स्वास्थ्य कार्ड प्रक्रिया:</strong></p><ol><li>आधिकारिक पोर्टल पर जाएं: <a href='https://beneficiary.nha.gov.in' target='_blank'>beneficiary.nha.gov.in</a>।</li><li>लाभ: प्रति परिवार प्रति वर्ष <strong>₹5,00,000 का निःशुल्क कैशलेस इलाज</strong> (70+ आयु के सभी बुजुर्गों के लिए भी उपलब्ध)।</li><li>मोबाइल OTP से लॉगिन करें और आधार/राशन कार्ड नंबर से पात्रता जांचें।</li><li>आधार e-KYC पूरा करें और फोटो कैप्चर करें।</li><li>आयुष्मान कार्ड तुरंत डाउनलोड करें। टोल-फ्री हेल्पलाइन: <strong>14555</strong>।</li></ol>"
  },
  {
    keys: ["10th", "tenth", "matric", "sslc", "board result", "result checking"],
    en: "<p><strong>Step-by-Step Procedure to Check 10th Board Results & Download Marksheet:</strong></p><ol><li><strong>Official Result Portals:</strong> Visit <a href='https://cbseresults.nic.in' target='_blank'>cbseresults.nic.in</a> (CBSE) or <a href='https://results.gov.in' target='_blank'>results.gov.in</a> (State/Central boards).</li><li>Click <strong>Secondary School Examination (Class X) Results</strong>.</li><li>Enter your <strong>Roll Number</strong>, <strong>School Number</strong>, and <strong>Date of Birth / Admit Card ID</strong>.</li><li>Click <strong>Submit</strong> to view subject-wise scores and grades.</li><li><strong>Official Digital Marksheet:</strong> Download digitally signed, legally valid marksheet from <a href='https://www.digilocker.gov.in' target='_blank'>DigiLocker</a> under Education &rarr; Board.</li><li><strong>RTI Copy of Answer Sheet:</strong> Under SC judgment <em>CBSE v. Aditya Bandopadhyay</em>, you can inspect and get certified copies of your evaluated answer sheets via RTI on <a href='https://rtionline.gov.in' target='_blank'>rtionline.gov.in</a> with ₹10 fee.</li></ol>",
    hi: "<p><strong>10वीं बोर्ड परीक्षा परिणाम (10th Board Result) देखने की प्रक्रिया:</strong></p><ol><li><strong>आधिकारिक पोर्टल:</strong> <a href='https://cbseresults.nic.in' target='_blank'>cbseresults.nic.in</a> (CBSE) या <a href='https://results.gov.in' target='_blank'>results.gov.in</a> (राज्य बोर्ड) पर जाएं।</li><li><strong>Class X Results</strong> लिंक पर क्लिक करें।</li><li>अपना <strong>रोल नंबर</strong>, <strong>स्कूल नंबर</strong> और <strong>जन्म तिथि</strong> दर्ज करें।</li><li><strong>Submit</strong> पर क्लिक करें और अंकतालिका देखें।</li><li><strong>डिजिटल मार्कशीट:</strong> <a href='https://www.digilocker.gov.in' target='_blank'>DigiLocker</a> से प्रमाणित मार्कशीट डाउनलोड करें।</li><li><strong>उत्तर पुस्तिका की कॉपी:</strong> सुप्रीम कोर्ट के फैसले के अनुसार RTI एक्ट के तहत <a href='https://rtionline.gov.in' target='_blank'>rtionline.gov.in</a> पर ₹10 देकर अपनी जांची गई कॉपी मांग सकते हैं।</li></ol>"
  }
];

const templates = {
  general: {
    label: "General information request",
    subject: "Request for information under the Right to Information Act, 2005",
    body: "Please provide the following information under Section 6(1) of the RTI Act, 2005:\n\n1. [Describe each record precisely, with dates / period / location.]\n2. [Request copies, inspection, or the record format required.]\n\nIf any part of this application is held by another public authority, kindly transfer it under Section 6(3) and inform me. If additional fees are payable, please intimate me under Section 7(3)."
  },
  road: {
    label: "Public road / PWD work & quality audit",
    subject: "Records concerning public road / PWD work and quality",
    body: "For the road / work [location], kindly provide certified copies for the period stated:\n1. Administrative approval, technical sanction, estimate, work order, contract and bill of quantities.\n2. Measurement Book entries, running/final bills, payment dates and amounts, and completion certificate.\n3. Quality-control / laboratory test reports (including bitumen or material tests), inspection reports and recorded defects.\n4. Defect-liability period, complaints received, action taken, and recorded correspondence with the contractor.\nPlease provide existing records; this is not a request for a new opinion."
  },
  exam: {
    label: "Competitive exam / marks & answer key",
    subject: "Records concerning examination / marks / answer key",
    body: "For [exam name, year, roll/application number], please provide, as held on record:\n1. My evaluated answer script / OMR response sheet and question-wise marks.\n2. The final answer key and recorded criteria / instructions used for evaluation.\n3. My marks and the applicable mark sheet / result record.\nPlease redact information about other candidates where required by law. I seek records relating to my own examination, subject to applicable rules and binding orders."
  },
  pension: {
    label: "Pension / gratuity / PF delay",
    subject: "Records concerning pension / gratuity / PF settlement",
    body: "Regarding my [pension / gratuity / PF] claim, reference [number], kindly provide:\n1. Current status and certified copies of relevant file notings and correspondence.\n2. File-movement register entries showing dates, offices / desks and action recorded.\n3. List of documents recorded as received or outstanding, and copies of any deficiency memo issued.\n4. Recorded reasons for any delay and action-taken records for the period [dates].\nI seek existing records, not a fresh explanation or opinion."
  },
  ration: {
    label: "Ration card / PDS allocation",
    subject: "Records concerning ration card / PDS allocation",
    body: "For [ration shop / ward / month or period], kindly provide:\n1. Monthly allocation and lifting records for each commodity.\n2. Stock register, distribution / sale records, inspection reports and recorded discrepancies.\n3. Records of complaints received and action taken.\n4. Applicable eligibility / ration-card status records for my application [reference], with third-party personal information redacted as required."
  },
  municipal: {
    label: "Municipal sanitation / ward funds",
    subject: "Records concerning municipal sanitation / ward funds",
    body: "For [ward / location] during [period], kindly provide:\n1. Sanitation / drain-cleaning work orders, schedules and attendance or completion records.\n2. Ward-fund allocations, approved works, estimates, bills, payments and completion certificates.\n3. Inspection reports, complaints received and action-taken records.\n4. Contractor / agency details recorded in the relevant work file.\nPlease provide copies of existing records and identify any additional fee under Section 7(3)."
  },
  appeal: {
    label: "First appeal under Section 19(1)",
    subject: "First appeal under Section 19(1) of the Right to Information Act, 2005",
    body: "I filed an RTI application dated [date] with [PIO / public authority], reference number [number]. [No decision was received within the statutory period / The reply dated [date] is incomplete or wrongly denies the requested records.]\n\nGrounds of appeal:\n[Set out each ground briefly, referring to the records requested and the PIO's reply or failure to respond.]\n\nI respectfully request the First Appellate Authority to:\n1. Admit and decide this appeal under Section 19(1).\n2. Direct the PIO to provide the information / records requested, in the form allowed under the Act.\n3. Provide an opportunity of hearing, if required.\n\nEnclosures: Copy of RTI application, proof of filing, PIO reply (if any), and relevant correspondence."
  }
};

const initialForm = {
  name: "", address: "", authority: "", subject: "", details: "",
  originalDate: "", replyDate: "", grounds: ""
};

function stripHtml(html) {
  return (html || "").replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
}

async function fetchOnlineAnswer(questionText, historyPayload, lang) {
  const sysPrompt = "You are RTI Saathi, an Indian legal and citizen services assistant. Give direct, factual answers with official .gov.in links (e.g., https://rtionline.gov.in, https://passportindia.gov.in, https://myaadhaar.uidai.gov.in, https://serviceonline.gov.in, https://voters.eci.gov.in, https://parivahan.gov.in), relevant sections of the RTI Act 2005 (Sec 2(f), 3, 6(1), 7(1), 7(5), 8, 19), and clear step-by-step procedures. Never ask 'why'; always advise asking for certified copies of records.";
  const messages = [
    { role: "system", content: sysPrompt + (lang === "hi" ? " Reply in Hindi." : " Reply in English.") },
    ...historyPayload.slice(-6),
    { role: "user", content: questionText }
  ];

  try {
    const res = await fetch("https://text.pollinations.ai/", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        messages,
        model: "openai",
        seed: 42
      })
    });
    if (res.ok) {
      const text = await res.text();
      if (text && text.trim()) return text.trim();
    }
  } catch (e) {
    console.warn("Direct online AI error:", e);
  }
  return null;
}

function getAnswer(question, language) {
  const query = question.toLowerCase();
  const answer = /\bwhy\b|क्यों/.test(query)
    ? answerBank.find((item) => item.keys.includes("why"))
    : answerBank.find((item) => item.keys.some((key) => query.includes(key)));
  if (answer) return answer[language];
  return language === "hi"
    ? "<p>मैं इस प्रश्न के लिए निश्चित प्रावधान नहीं पहचान पाया। कृपया विभाग/प्राधिकरण, मांगी गई जानकारी और अवधि बताएं। RTI में मौजूदा रिकॉर्ड मांगे जाते हैं—नई राय या स्पष्टीकरण नहीं।</p><span class='cite'>RTI Act, 2005</span>"
    : "<p>I couldn’t match that to a specific provision. Please mention the department or authority, the records you need, and the relevant period. RTI requests generally seek existing records, not newly created opinions or explanations.</p><span class='cite'>RTI Act, 2005</span>";
}

function makeDraft(templateKey, form) {
  const template = templates[templateKey];
  let body = template.body;
  const subject = form.subject.trim() || template.subject;
  if (templateKey === "appeal") {
    body = body
      .replace("[date]", form.originalDate || "[date]")
      .replace("[PIO / public authority]", form.authority.trim() || "[PIO / public authority]")
      .replace("[number]", form.details.trim() || "[reference number]")
      .replace("[No decision was received within the statutory period / The reply dated [date] is incomplete or wrongly denies the requested records.]", form.replyDate ? `The reply dated ${form.replyDate} is incomplete or wrongly denies the requested records.` : "No decision was received within the statutory period.")
      .replace("[Set out each ground briefly, referring to the records requested and the PIO's reply or failure to respond.]", form.grounds.trim() || "[Set out your grounds briefly.]");
  } else {
    body = body
      .replace("For the road / work [location]", `For the road / work ${form.subject.trim() || "[location]"}`)
      .replace("[Describe each record precisely, with dates / period / location.]", form.details.trim() || "[Describe the specific records and relevant period.]")
      .replace("[exam name, year, roll/application number]", form.subject.trim() || "[exam details]")
      .replace("[pension / gratuity / PF]", form.subject.trim() || "[claim details]")
      .replace("[ration shop / ward / month or period]", form.subject.trim() || "[location and period]")
      .replace("[ward / location]", form.subject.trim() || "[ward / location]")
      .replace("[dates]", "relevant dates");
    if (form.details.trim() && !body.includes(form.details.trim())) body += `\n\nAdditional details: ${form.details.trim()}`;
  }
  return `To,\nThe Public Information Officer\n${form.authority.trim() || "[Name of Public Authority]"}\n\nSubject: ${subject}\n\n${templateKey === "appeal" ? "" : `Applicant: ${form.name.trim() || "[Your name]"}\nAddress: ${form.address.trim() || "[Your postal address]"}\n\n`}${body}\n\n${templateKey === "appeal" ? "" : "\nI am an Indian citizen. The prescribed application fee is enclosed / paid [or BPL proof is enclosed, if applicable]. Please send the information to the address above. If any requested information is denied, kindly cite the specific provision of the Act and provide appeal particulars."}\n\nDate: [Date]\nPlace: [Place]\n\n${form.name.trim() || "[Your name]"}\n`;
}

function renderInlineMarkdown(text) {
  const parts = [];
  const pattern = /(\*\*[^*]+\*\*|`[^`]+`|\[(?:Sections?|धारा)\s+[^\]]+\]|\[([^\]]+)\]\((https?:\/\/[^\s\)]+)\)|https?:\/\/[a-zA-Z0-9\.\-_~:/?#\[\]@!$&'()*+,;=%]+)/g;
  let lastIndex = 0;
  let match;
  let key = 0;
  while ((match = pattern.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(text.slice(lastIndex, match.index));
    }
    const token = match[0];
    if (token.startsWith("**") && token.endsWith("**")) {
      parts.push(<strong key={key++}>{token.slice(2, -2)}</strong>);
    } else if (token.startsWith("`") && token.endsWith("`")) {
      parts.push(<code key={key++}>{token.slice(1, -1)}</code>);
    } else if (token.startsWith("[") && token.endsWith("]") && !token.includes("](")) {
      parts.push(<span className="cite" key={key++}>{token.slice(1, -1)}</span>);
    } else if (match[2] && match[3]) {
      parts.push(<a key={key++} href={match[3]} target="_blank" rel="noopener noreferrer" style={{color:"var(--purple)",fontWeight:600,textDecoration:"underline"}}>{match[2]} ↗</a>);
    } else if (token.startsWith("http://") || token.startsWith("https://")) {
      parts.push(<a key={key++} href={token} target="_blank" rel="noopener noreferrer" style={{color:"var(--purple)",fontWeight:600,textDecoration:"underline"}}>{token}</a>);
    }
    lastIndex = pattern.lastIndex;
  }
  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex));
  }
  return parts;
}

function FormattedReply({ text }) {
  const blocks = (text || "").replace(/\r\n/g, "\n").split(/\n{2,}/);
  return <>
    {blocks.map((block, index) => {
      const lines = block.split("\n").map((line) => line.trim()).filter(Boolean);
      if (!lines.length) return null;
      const isBullet = lines.every((line) => /^[-*•]\s+/.test(line));
      const isOrdered = lines.every((line) => /^\d+\.\s+/.test(line));
      if (isBullet) {
        return <ul key={index}>{lines.map((line, itemIndex) => <li key={itemIndex}>{renderInlineMarkdown(line.replace(/^[-*•]\s+/, ""))}</li>)}</ul>;
      }
      if (isOrdered) {
        return <ol key={index}>{lines.map((line, itemIndex) => <li key={itemIndex}>{renderInlineMarkdown(line.replace(/^\d+\.\s+/, ""))}</li>)}</ol>;
      }
      return <p key={index}>{lines.map((line, lineIndex) => <React.Fragment key={lineIndex}>{lineIndex > 0 && <br/>}{renderInlineMarkdown(line)}</React.Fragment>)}</p>;
    })}
  </>;
}

function Icon({ name }) {
  const paths = {
    book: <><path d="M5 5.5A2.5 2.5 0 0 1 7.5 3H20v15H7.5A2.5 2.5 0 0 0 5 20.5v-15Z"/><path d="M5 17.5A2.5 2.5 0 0 1 7.5 15H20M9 7h7m-7 3h7"/></>,
    speak: <><path d="M11 5 6 9H3v6h3l5 4V5Z"/><path d="M15.5 8.5a5 5 0 0 1 0 7m3-10a9 9 0 0 1 0 13"/></>,
    edit: <><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L8 18l-4 1 1-4Z"/></>,
    mic: <><rect x="9" y="3" width="6" height="12" rx="3"/><path d="M5 11a7 7 0 0 0 14 0m-7 7v3m-4 0h8"/></>,
    send: <><path d="m22 2-7 20-4-9-9-4 20-7ZM22 2 11 13"/></>,
    sparkles: <><path d="M12 3l1.8 4.6L18.5 9l-4.7 1.4L12 15l-1.8-4.6L5.5 9l4.7-1.4L12 3Z"/><path d="M19 15l.9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9L19 15Z"/></>
  };
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>;
}

function App() {
  const [language, setLanguage] = useState("en");
  const [mode, setMode] = useState("full");
  const [widgetOpen, setWidgetOpen] = useState(true);
  const [messages, setMessages] = useState([]);
  const [question, setQuestion] = useState("");
  const [typing, setTyping] = useState(false);
  const [draftOpen, setDraftOpen] = useState(false);
  const [templateKey, setTemplateKey] = useState("general");
  const [form, setForm] = useState(initialForm);
  const [toast, setToast] = useState("");
  const [listening, setListening] = useState(false);

  const [serverAiReady, setServerAiReady] = useState(true);
  const [aiMode, setAiMode] = useState("chatgpt");
  const [aiModel, setAiModel] = useState("gpt-4o-mini");
  const [sessionApiKey, setSessionApiKey] = useState("");
  const [aiSettingsOpen, setAiSettingsOpen] = useState(false);

  const messagesRef = useRef(null);
  const inputRef = useRef(null);
  const toastTimer = useRef(null);
  const t = translations[language];
  const preview = useMemo(() => makeDraft(templateKey, form), [templateKey, form]);
  const chatgptAvailable = serverAiReady || Boolean(sessionApiKey.trim());

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);
  useEffect(() => {
    if (messagesRef.current) messagesRef.current.scrollTop = messagesRef.current.scrollHeight;
  }, [messages, typing]);
  useEffect(() => () => window.clearTimeout(toastTimer.current), []);

  useEffect(() => {
    let active = true;
    fetch("./api/health")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!active || !data) return;
        if (data.model) setAiModel(data.model);
        if (data.chatgptConfigured) {
          setServerAiReady(true);
          setAiMode("chatgpt");
        }
      })
      .catch(() => {});
    return () => { active = false; };
  }, []);

  function showToast(message) {
    setToast(message);
    window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(""), 3200);
  }
  function openDraft(key) {
    if (key) setTemplateKey(key);
    setDraftOpen(true);
  }
  async function ask(text) {
    const trimmed = text.trim();
    if (!trimmed || typing) return;
    const historyPayload = messages.map((item) => ({
      role: item.role === "bot" ? "assistant" : "user",
      content: item.html ? stripHtml(item.html) : (item.text || "")
    }));
    setMessages((current) => [...current, { role: "user", text: trimmed }]);
    setQuestion("");
    if (/\bdraft\b|write (?:an? )?(?:rti )?application|आवेदन लिख|मसौदा/i.test(trimmed)) setDraftOpen(true);
    setTyping(true);

    if (aiMode === "chatgpt" && chatgptAvailable) {
      try {
        const response = await fetch("./api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            message: trimmed,
            history: historyPayload,
            language,
            model: aiModel,
            ...(sessionApiKey.trim() ? { apiKey: sessionApiKey.trim() } : {})
          })
        });
        const data = await response.json();
        if (!response.ok || !data.reply) {
          throw new Error(data.error || "ChatGPT request failed.");
        }
        setMessages((current) => [
          ...current,
          { role: "bot", text: data.reply, source: `ChatGPT · ${data.model || aiModel}` }
        ]);
        setTyping(false);
        return;
      } catch (error) {
        showToast(`${error.message} (${t.aiFallbackNotice})`);
      }
    }

    // Direct network AI access for free online answers
    const onlineAiText = await fetchOnlineAnswer(trimmed, historyPayload, language);
    if (onlineAiText) {
      setMessages((current) => [...current, { role: "bot", text: onlineAiText, source: "Online AI Guide" }]);
      setTyping(false);
      return;
    }

    window.setTimeout(() => {
      const html = getAnswer(trimmed, language);
      setMessages((current) => [...current, { role: "bot", html, source: t.aiFallbackNotice }]);
      setTyping(false);
    }, 330);
  }
  function submitQuestion(event) {
    event.preventDefault();
    ask(question);
  }
  function toggleLanguage() {
    setLanguage((current) => current === "en" ? "hi" : "en");
  }
  function handleVoice() {
    const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!Recognition) {
      showToast(language === "hi" ? "वॉइस इनपुट इस ब्राउज़र में समर्थित नहीं है।" : "Voice input is not supported in this browser.");
      return;
    }
    const recognition = new Recognition();
    recognition.lang = language === "hi" ? "hi-IN" : "en-IN";
    recognition.interimResults = false;
    setListening(true);
    recognition.onresult = (event) => {
      setQuestion(event.results[0][0].transcript);
      inputRef.current?.focus();
    };
    recognition.onerror = () => showToast(language === "hi" ? "आवाज़ पहचान नहीं पाए। कृपया फिर कोशिश करें।" : "Could not recognize speech. Please try again.");
    recognition.onend = () => setListening(false);
    recognition.start();
  }
  function speakLatest() {
    const lastBotMessage = [...messages].reverse().find((item) => item.role === "bot");
    if (!lastBotMessage || !("speechSynthesis" in window)) {
      showToast(language === "hi" ? "इस ब्राउज़र में ऑडियो उपलब्ध नहीं है।" : "Audio output is not available in this browser.");
      return;
    }
    const spokenText = lastBotMessage.html ? stripHtml(lastBotMessage.html) : (lastBotMessage.text || "");
    const utterance = new SpeechSynthesisUtterance(spokenText);
    utterance.lang = language === "hi" ? "hi-IN" : "en-IN";
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utterance);
  }
  function updateField(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  }
  async function copyDraft() {
    try {
      await navigator.clipboard.writeText(preview);
      showToast(language === "hi" ? "मसौदा कॉपी हो गया।" : "Draft copied to clipboard.");
    } catch (error) {
      showToast(language === "hi" ? "कॉपी नहीं हो सका। कृपया टेक्स्ट चुनकर कॉपी करें।" : "Copy failed. Select and copy the draft manually.");
    }
  }
  function downloadDraft() {
    const url = URL.createObjectURL(new Blob([preview], { type: "text/plain;charset=utf-8" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = "rti-application-draft.txt";
    link.click();
    URL.revokeObjectURL(url);
  }
  function selectMode(nextMode) {
    setMode(nextMode);
    setWidgetOpen(true);
  }

  const appClass = `page ${mode === "mobile" ? "mobile-frame" : ""} ${mode === "floating" ? `floating-mode ${widgetOpen ? "" : "widget-closed"}` : ""}`;
  const suggestions = language === "en"
    ? ["How do I file an RTI online?", "What is the response time under Section 7?", "What are the application fees?", "How do I file a first appeal?", "Help me draft an RTI application"]
    : ["RTI ऑनलाइन कैसे दाखिल करें?", "धारा 7 के तहत जवाब की समय-सीमा क्या है?", "आवेदन शुल्क कितना है?", "पहली अपील कैसे करें?", "RTI आवेदन लिखने में मदद करें"];
  const headerStatus = aiMode === "chatgpt" && chatgptAvailable
    ? `ChatGPT (${aiModel})`
    : t.offlineReady;

  return <div className={appClass}>
    <header className="topbar">
      <div className="brand"><span className="brand-mark"><Icon name="book"/></span>RTI <span style={{color:"var(--purple)"}}>Saathi</span></div>
      <div className="top-actions">
        <div className="mode-switch" aria-label="Display mode">
          {[["full","Full app"],["mobile","Mobile frame"],["floating","Widget"]].map(([value,label]) =>
            <button type="button" className={mode === value ? "active" : ""} onClick={() => selectMode(value)} key={value}>{label}</button>
          )}
        </div>
        <button className="lang-button" type="button" onClick={toggleLanguage} aria-label="Switch language">{t.switchLanguage}</button>
      </div>
    </header>
    <main className="layout">
      <section className="intro">
        <div className="eyebrow">{t.title}</div>
        <h1>{t.hero}<br/><span style={{color:"var(--purple)"}}>{t.heroAccent}</span></h1>
        <p>{t.intro}</p>
        <div className="trust-row"><span><i className="trust-dot"/> Grounded in the RTI Act, 2005</span><span>✦ Free to use</span><span>◉ Privacy-conscious</span></div>
        <div className="feature-grid">
          {["⚖️","✍️","🎙️"].map((icon,index) => <div className="feature" key={icon}><span className="feature-icon">{icon}</span><strong>{t.features[index]}</strong><small>{t.descriptions[index]}</small></div>)}
        </div>
        <div className="legal-note">{t.legalNote}</div>
      </section>
      <section className="chat-shell" aria-label="RTI Assistant chat">
        <header className="chat-header">
          <div className="avatar">⚖</div>
          <div className="header-copy">
            <strong>RTI Assistant</strong>
            <div className="online">
              <i className={`pulse ${aiMode === "chatgpt" && chatgptAvailable ? "" : "offline"}`}/>
              <button type="button" className="engine-pill" onClick={() => setAiSettingsOpen(true)}>{headerStatus}</button>
            </div>
          </div>
          <div className="header-tools">
            <button type="button" className={aiMode === "chatgpt" && chatgptAvailable ? "active" : ""} onClick={() => setAiSettingsOpen(true)} title={t.aiTitle} aria-label={t.aiTitle}><Icon name="sparkles"/></button>
            <button type="button" onClick={speakLatest} title="Read latest answer aloud" aria-label="Read latest answer aloud"><Icon name="speak"/></button>
            <button type="button" onClick={() => openDraft()} title="Draft an RTI application" aria-label="Draft an RTI application"><Icon name="edit"/></button>
          </div>
        </header>
        <div className="messages" ref={messagesRef} aria-live="polite">
          <div className="day-label">{t.today}</div>
          <Message role="bot" html={`<p>${t.welcome}</p><span class='cite'>RTI Act, 2005</span>`}/>
          {messages.map((message,index) => <Message key={`${index}-${message.role}`} {...message} onDraft={openDraft}/>)}
        </div>
        {typing && <div className="typing" role="status">{t.typing}</div>}
        <div className="composer-area">
          <div className="suggestions">
            {suggestions.map((suggestion,index) => <button type="button" key={index} onClick={() => ask(suggestion)}>{t.suggestions[index]}</button>)}
          </div>
          <form className="composer" onSubmit={submitQuestion}>
            <textarea ref={inputRef} rows="1" value={question} onChange={(event) => setQuestion(event.target.value)} onKeyDown={(event) => { if (event.key === "Enter" && !event.shiftKey) { event.preventDefault(); ask(question); } }} aria-label="Ask your RTI question" placeholder={t.placeholder}/>
            <button className={`voice ${listening ? "listening" : ""}`} type="button" title="Speak your question" aria-label="Speak your question" onClick={handleVoice}><Icon name="mic"/></button>
            <button className="send" type="submit" disabled={typing} aria-label="Send message"><Icon name="send"/></button>
          </form>
          <div className="chat-footnote">{t.footnote}</div>
        </div>
      </section>
    </main>
    {mode === "floating" && <button className="widget-fab" type="button" aria-label={widgetOpen ? "Minimize RTI assistant" : "Open RTI assistant"} onClick={() => setWidgetOpen((open) => !open)}>{widgetOpen ? "−" : "+"}</button>}
    {draftOpen && <DraftModal
      t={t} templateKey={templateKey} setTemplateKey={setTemplateKey} form={form} updateField={updateField}
      preview={preview} onClose={() => setDraftOpen(false)} onCopy={copyDraft} onDownload={downloadDraft}
    />}
    {aiSettingsOpen && <AISettingsModal
      t={t}
      serverAiReady={serverAiReady}
      aiMode={aiMode}
      aiModel={aiModel}
      sessionApiKey={sessionApiKey}
      onClose={() => setAiSettingsOpen(false)}
      onSave={({ nextMode, nextModel, nextKey }) => {
        setAiMode(nextMode);
        setAiModel(nextModel);
        setSessionApiKey(nextKey);
        setAiSettingsOpen(false);
        showToast(nextMode === "chatgpt" ? `ChatGPT (${nextModel}) enabled.` : t.aiModeOffline);
      }}
    />}
    {toast && <div className="toast show" role="status">{toast}</div>}
  </div>;
}

function Message({ role, text, html, source, onDraft }) {
  const [stamp] = useState(() => new Intl.DateTimeFormat("en-IN", {hour:"numeric",minute:"2-digit"}).format(new Date()));
  return <div className={`message ${role}`}>
    <div className="bubble" onClick={(event) => {
      const button = event.target.closest("[data-draft]");
      if (button && onDraft) onDraft(button.dataset.draft);
    }}>
      {html ? <div dangerouslySetInnerHTML={{__html: html}}/> : (role === "bot" ? <FormattedReply text={text}/> : text)}
    </div>
    <div className="timestamp">{source ? `${stamp} · ${source}` : stamp}</div>
  </div>;
}

function AISettingsModal({ t, serverAiReady, aiMode, aiModel, sessionApiKey, onClose, onSave }) {
  const [nextMode, setNextMode] = useState(aiMode);
  const [nextModel, setNextModel] = useState(aiModel);
  const [nextKey, setNextKey] = useState(sessionApiKey);
  const modalRef = useRef(null);
  useEffect(() => { modalRef.current?.focus(); }, []);

  function handleSave(event) {
    event.preventDefault();
    const canUseChatGPT = serverAiReady || Boolean(nextKey.trim());
    onSave({
      nextMode: nextMode === "chatgpt" && canUseChatGPT ? "chatgpt" : "offline",
      nextModel,
      nextKey
    });
  }

  return <div className="modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
    <form className="modal modal-compact" role="dialog" aria-modal="true" aria-labelledby="aiModalTitle" tabIndex="-1" ref={modalRef} onSubmit={handleSave}>
      <div className="modal-head">
        <div><h2 id="aiModalTitle">{t.aiTitle}</h2><p>{t.aiSubtitle}</p></div>
        <button className="close-modal" onClick={onClose} type="button" aria-label={t.close}>×</button>
      </div>
      <div className="ai-modal-body form-col">
        <div className={`ai-status-banner ${serverAiReady ? "ready" : "missing"}`}>
          {serverAiReady ? t.aiServerConfigured : t.aiServerMissing}
        </div>
        <label>{t.aiModeLabel}
          <select value={nextMode} onChange={(event) => setNextMode(event.target.value)}>
            <option value="chatgpt" disabled={!serverAiReady && !nextKey.trim()}>{t.aiModeChatGPT}</option>
            <option value="offline">{t.aiModeOffline}</option>
          </select>
        </label>
        <label>{t.aiModelLabel}
          <select value={nextModel} onChange={(event) => setNextModel(event.target.value)}>
            {MODEL_OPTIONS.map((modelName) => <option value={modelName} key={modelName}>{modelName}</option>)}
          </select>
        </label>
        {!serverAiReady && <label>{t.aiKeyLabel}
          <input
            type="password"
            value={nextKey}
            onChange={(event) => {
              const val = event.target.value;
              setNextKey(val);
              if (val.trim()) setNextMode("chatgpt");
            }}
            placeholder={t.aiKeyPlaceholder}
            autoComplete="off"
          />
        </label>}
      </div>
      <div className="modal-actions">
        <button className="action-primary" type="submit">{t.aiSave}</button>
        <button className="action-secondary" onClick={onClose} type="button">{t.close}</button>
      </div>
    </form>
  </div>;
}

function DraftModal({ t, templateKey, setTemplateKey, form, updateField, preview, onClose, onCopy, onDownload }) {
  const modalRef = useRef(null);
  useEffect(() => { modalRef.current?.focus(); }, []);
  return <div className="modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
    <div className="modal" role="dialog" aria-modal="true" aria-labelledby="modalTitle" tabIndex="-1" ref={modalRef}>
      <div className="modal-head"><div><h2 id="modalTitle">{t.draftTitle}</h2><p>{t.draftSubtitle}</p></div><button className="close-modal" onClick={onClose} type="button" aria-label={t.close}>×</button></div>
      <div className="modal-content">
        <div className="form-col">
          <label>{t.template}<select value={templateKey} onChange={(event) => setTemplateKey(event.target.value)}>{Object.entries(templates).map(([key,item]) => <option value={key} key={key}>{item.label}</option>)}</select></label>
          <label>{t.name}<input name="name" value={form.name} onChange={updateField} placeholder="Full name"/></label>
          <label>{t.address}<textarea name="address" value={form.address} onChange={updateField} placeholder="Address for correspondence"/></label>
          <label>{t.authority}<input name="authority" value={form.authority} onChange={updateField} placeholder="Department and Public Information Officer"/></label>
          <label>{t.subject}<input name="subject" value={form.subject} onChange={updateField} placeholder="e.g. Road repair on Lakshmi Nagar Main Road"/></label>
          {templateKey !== "appeal" && <label>{t.details}<textarea name="details" value={form.details} onChange={updateField} placeholder="Describe the records, dates and location you need"/></label>}
          {templateKey === "appeal" && <>
            <label>Original application date<input name="originalDate" type="date" value={form.originalDate} onChange={updateField}/></label>
            <label>Reply / order date (if any)<input name="replyDate" type="date" value={form.replyDate} onChange={updateField}/></label>
            <label>Grounds for appeal<textarea name="grounds" value={form.grounds} onChange={updateField} placeholder="No response, incorrect denial, incomplete records…"/></label>
            <label>RTI application reference<input name="details" value={form.details} onChange={updateField} placeholder="Application reference number"/></label>
          </>}
        </div>
        <div className="preview-col"><div className="preview-title">{t.preview}<span>{t.editable}</span></div><pre className="preview">{preview}</pre></div>
      </div>
      <div className="modal-actions"><button className="action-primary" onClick={onCopy} type="button">{t.copy}</button><button className="action-secondary" onClick={onDownload} type="button">{t.download}</button><button className="action-secondary" onClick={() => window.print()} type="button">{t.print}</button></div>
    </div>
  </div>;
}

ReactDOM.createRoot(document.getElementById("root")).render(<App/>);

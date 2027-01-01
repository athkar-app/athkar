// Translitteration (uttal) för varje text, i exakt stil:
// ā ī ū = lång vokal, ʿ = ʿayn, ʾ = hamza, ḥ ṣ ḍ ṭ ẓ = "tunga" bokstäver,
// kh dh th gh sh = ett ljud var. Bindestreck visar ord som uttalas ihop.
// Ett värde är antingen en text, eller { s: morgon, m: kväll } när orden skiljer sig.
// Koranverser i scrollkort: { head: inledningen, verses: [en text per vers] }.
(function () {
  const B = "Bismi llāhi r-raḥmāni r-raḥīm.";
  const IKHLAS = "(1) Qul huwa llāhu aḥad. (2) Allāhu ṣ-ṣamad. (3) Lam yalid wa lam yūlad. (4) Wa lam yakul-lahū kufuwan aḥad.";
  const FALAQ = "(1) Qul aʿūdhu bi-rabbi l-falaq. (2) Min sharri mā khalaq. (3) Wa min sharri ghāsiqin idhā waqab. (4) Wa min sharri n-naffāthāti fī l-ʿuqad. (5) Wa min sharri ḥāsidin idhā ḥasad.";
  const NAS = "(1) Qul aʿūdhu bi-rabbi n-nās. (2) Maliki n-nās. (3) Ilāhi n-nās. (4) Min sharri l-waswāsi l-khannās. (5) Alladhī yuwaswisu fī ṣudūri n-nās. (6) Mina l-jinnati wa n-nās.";
  const ALIM = "Allāhumma ʿālima l-ghaybi wa sh-shahādah, fāṭira s-samāwāti wa l-arḍ, rabba kulli shayʾin wa malīkah, ashhadu an lā ilāha illā ant, aʿūdhu bika min sharri nafsī, wa min sharri sh-shayṭāni wa shirkih, wa an aqtarifa ʿalā nafsī sūʾan aw ajurrahū ilā muslim.";
  const KURSI = {
    head: "Aʿūdhu billāhi mina sh-shayṭāni r-rajīm.",
    verses: ["Allāhu lā ilāha illā huwa l-ḥayyu l-qayyūm, lā taʾkhudhuhū sinatun wa lā nawm, lahū mā fī s-samāwāti wa mā fī l-arḍ, man dhā lladhī yashfaʿu ʿindahū illā bi-idhnih, yaʿlamu mā bayna aydīhim wa mā khalfahum, wa lā yuḥīṭūna bi-shayʾin min ʿilmihī illā bi-mā shāʾ, wasiʿa kursiyyuhu s-samāwāti wa l-arḍ, wa lā yaʾūduhū ḥifẓuhumā, wa huwa l-ʿaliyyu l-ʿaẓīm."]
  };
  window.TRANSLIT = {
    kursi: KURSI,
    ikhlas: B + "\n" + IKHLAS,
    falaq: B + "\n" + FALAQ,
    nas: B + "\n" + NAS,
    mulk: {
      s: "Aṣbaḥnā wa aṣbaḥa l-mulku lillāh, wa l-ḥamdu lillāh, lā ilāha illā llāhu waḥdahū lā sharīka lah, lahu l-mulku wa lahu l-ḥamdu wa huwa ʿalā kulli shayʾin qadīr. Rabbi asʾaluka khayra mā fī hādhā l-yawmi wa khayra mā baʿdah, wa aʿūdhu bika min sharri mā fī hādhā l-yawmi wa sharri mā baʿdah. Rabbi aʿūdhu bika mina l-kasali wa sūʾi l-kibar. Rabbi aʿūdhu bika min ʿadhābin fī n-nāri wa ʿadhābin fī l-qabr.",
      m: "Amsaynā wa amsā l-mulku lillāh, wa l-ḥamdu lillāh, lā ilāha illā llāhu waḥdahū lā sharīka lah, lahu l-mulku wa lahu l-ḥamdu wa huwa ʿalā kulli shayʾin qadīr. Rabbi asʾaluka khayra mā fī hādhihi l-laylati wa khayra mā baʿdahā, wa aʿūdhu bika min sharri mā fī hādhihi l-laylati wa sharri mā baʿdahā. Rabbi aʿūdhu bika mina l-kasali wa sūʾi l-kibar. Rabbi aʿūdhu bika min ʿadhābin fī n-nāri wa ʿadhābin fī l-qabr."
    },
    bika: {
      s: "Allāhumma bika aṣbaḥnā, wa bika amsaynā, wa bika naḥyā, wa bika namūtu, wa ilayka n-nushūr.",
      m: "Allāhumma bika amsaynā, wa bika aṣbaḥnā, wa bika naḥyā, wa bika namūtu, wa ilayka l-maṣīr."
    },
    istighfar: "Allāhumma anta rabbī lā ilāha illā ant, khalaqtanī wa ana ʿabduk, wa ana ʿalā ʿahdika wa waʿdika mā staṭaʿt, aʿūdhu bika min sharri mā ṣanaʿt, abūʾu laka bi-niʿmatika ʿalayya, wa abūʾu bi-dhanbī fa-ghfir lī, fa-innahū lā yaghfiru dh-dhunūba illā ant.",
    ushhiduk: {
      s: "Allāhumma innī aṣbaḥtu ushhiduka, wa ushhidu ḥamalata ʿarshika, wa malāʾikataka, wa jamīʿa khalqika, annaka anta llāhu lā ilāha illā anta waḥdaka lā sharīka lak, wa anna Muḥammadan ʿabduka wa rasūluk.",
      m: "Allāhumma innī amsaytu ushhiduka, wa ushhidu ḥamalata ʿarshika, wa malāʾikataka, wa jamīʿa khalqika, annaka anta llāhu lā ilāha illā anta waḥdaka lā sharīka lak, wa anna Muḥammadan ʿabduka wa rasūluk."
    },
    nima: {
      s: "Allāhumma mā aṣbaḥa bī min niʿmatin aw bi-aḥadin min khalqika fa-minka waḥdaka lā sharīka lak, fa-laka l-ḥamdu wa laka sh-shukr.",
      m: "Allāhumma mā amsā bī min niʿmatin aw bi-aḥadin min khalqika fa-minka waḥdaka lā sharīka lak, fa-laka l-ḥamdu wa laka sh-shukr."
    },
    afini: "Allāhumma ʿāfinī fī badanī, Allāhumma ʿāfinī fī samʿī, Allāhumma ʿāfinī fī baṣarī, lā ilāha illā ant. Allāhumma innī aʿūdhu bika mina l-kufri wa l-faqr, wa aʿūdhu bika min ʿadhābi l-qabr, lā ilāha illā ant.",
    hasbi: "Ḥasbiya llāhu lā ilāha illā huwa, ʿalayhi tawakkaltu, wa huwa rabbu l-ʿarshi l-ʿaẓīm.",
    afw: "Allāhumma innī asʾaluka l-ʿafwa wa l-ʿāfiyata fī d-dunyā wa l-ākhirah. Allāhumma innī asʾaluka l-ʿafwa wa l-ʿāfiyata fī dīnī wa dunyāya wa ahlī wa mālī. Allāhumma stur ʿawrātī, wa āmin rawʿātī. Allāhumma ḥfaẓnī min bayni yadayya, wa min khalfī, wa ʿan yamīnī, wa ʿan shimālī, wa min fawqī, wa aʿūdhu bi-ʿaẓamatika an ughtāla min taḥtī.",
    alim: ALIM,
    bismillah: "Bismi llāhi lladhī lā yaḍurru maʿa smihī shayʾun fī l-arḍi wa lā fī s-samāʾ, wa huwa s-samīʿu l-ʿalīm.",
    raditu: "Raḍītu billāhi rabbā, wa bi-l-islāmi dīnā, wa bi-Muḥammadin ﷺ nabiyyā.",
    hayy: "Yā ḥayyu yā qayyūmu bi-raḥmatika astaghīth, aṣliḥ lī shaʾnī kullah, wa lā takilnī ilā nafsī ṭarfata ʿayn.",
    khayr: {
      s: "Aṣbaḥnā wa aṣbaḥa l-mulku lillāhi rabbi l-ʿālamīn. Allāhumma innī asʾaluka khayra hādhā l-yawm: fatḥahū, wa naṣrahū, wa nūrahū, wa barakatahū, wa hudāh, wa aʿūdhu bika min sharri mā fīhi wa sharri mā baʿdah.",
      m: "Amsaynā wa amsā l-mulku lillāhi rabbi l-ʿālamīn. Allāhumma innī asʾaluka khayra hādhihi l-laylah: fatḥahā, wa naṣrahā, wa nūrahā, wa barakatahā, wa hudāhā, wa aʿūdhu bika min sharri mā fīhā wa sharri mā baʿdahā."
    },
    fitra: {
      s: "Aṣbaḥnā ʿalā fiṭrati l-islām, wa ʿalā kalimati l-ikhlāṣ, wa ʿalā dīni nabiyyinā Muḥammadin ﷺ, wa ʿalā millati abīnā Ibrāhīm, ḥanīfan musliman, wa mā kāna mina l-mushrikīn.",
      m: "Amsaynā ʿalā fiṭrati l-islām, wa ʿalā kalimati l-ikhlāṣ, wa ʿalā dīni nabiyyinā Muḥammadin ﷺ, wa ʿalā millati abīnā Ibrāhīm, ḥanīfan musliman, wa mā kāna mina l-mushrikīn."
    },
    subhan100: "Subḥāna llāhi wa bi-ḥamdih.",
    tahlil: "Lā ilāha illā llāhu waḥdahū lā sharīka lah, lahu l-mulku wa lahu l-ḥamd, wa huwa ʿalā kulli shayʾin qadīr.",
    adada: "Subḥāna llāhi wa bi-ḥamdih: ʿadada khalqih, wa riḍā nafsih, wa zinata ʿarshih, wa midāda kalimātih.",
    ilm: "Allāhumma innī asʾaluka ʿilman nāfiʿā, wa rizqan ṭayyibā, wa ʿamalan mutaqabbalā.",
    kalimat: "Aʿūdhu bi-kalimāti llāhi t-tāmmāti min sharri mā khalaq.",
    tawba: "Astaghfiru llāha wa atūbu ilayh.",
    salat: "Allāhumma ṣalli wa sallim ʿalā nabiyyinā Muḥammad.",

    // Natt
    hander: {
      flat: B + "\n" + IKHLAS + "\n" + FALAQ + "\n" + NAS,
      head: B,
      verses: [].concat(
        ["Surat al-Ikhlas"], IKHLAS.split(/ ?\(\d\) /).filter(Boolean),
        ["Surat al-Falaq"], FALAQ.split(/ ?\(\d\) /).filter(Boolean),
        ["Surat an-Nas"], NAS.split(/ ?\(\d\) /).filter(Boolean)
      )
    },
    "n-kursi": KURSI,
    baqara: {
      verses: [
        "Āmana r-rasūlu bi-mā unzila ilayhi min rabbihī wa l-muʾminūn, kullun āmana billāhi wa malāʾikatihī wa kutubihī wa rusulih, lā nufarriqu bayna aḥadin min rusulih, wa qālū samiʿnā wa aṭaʿnā, ghufrānaka rabbanā wa ilayka l-maṣīr.",
        "Lā yukallifu llāhu nafsan illā wusʿahā, lahā mā kasabat wa ʿalayhā mā ktasabat, rabbanā lā tuʾākhidhnā in nasīnā aw akhṭaʾnā, rabbanā wa lā taḥmil ʿalaynā iṣran kamā ḥamaltahū ʿalā lladhīna min qablinā, rabbanā wa lā tuḥammilnā mā lā ṭāqata lanā bih, wa ʿfu ʿannā wa ghfir lanā wa rḥamnā, anta mawlānā fa-nṣurnā ʿalā l-qawmi l-kāfirīn."
      ]
    },
    "n-mulk": {
      head: B,
      verses: [
        "Tabāraka lladhī bi-yadihi l-mulku wa huwa ʿalā kulli shayʾin qadīr.",
        "Alladhī khalaqa l-mawta wa l-ḥayāta li-yabluwakum ayyukum aḥsanu ʿamalā, wa huwa l-ʿazīzu l-ghafūr.",
        "Alladhī khalaqa sabʿa samāwātin ṭibāqā, mā tarā fī khalqi r-raḥmāni min tafāwut, fa-rjiʿi l-baṣara hal tarā min fuṭūr.",
        "Thumma rjiʿi l-baṣara karratayni yanqalib ilayka l-baṣaru khāsiʾan wa huwa ḥasīr.",
        "Wa laqad zayyannā s-samāʾa d-dunyā bi-maṣābīḥa wa jaʿalnāhā rujūman li-sh-shayāṭīn, wa aʿtadnā lahum ʿadhāba s-saʿīr.",
        "Wa li-lladhīna kafarū bi-rabbihim ʿadhābu jahannam, wa biʾsa l-maṣīr.",
        "Idhā ulqū fīhā samiʿū lahā shahīqan wa hiya tafūr.",
        "Takādu tamayyazu mina l-ghayẓ, kullamā ulqiya fīhā fawjun saʾalahum khazanatuhā a-lam yaʾtikum nadhīr.",
        "Qālū balā qad jāʾanā nadhīrun fa-kadhdhabnā wa qulnā mā nazzala llāhu min shayʾ, in antum illā fī ḍalālin kabīr.",
        "Wa qālū law kunnā nasmaʿu aw naʿqilu mā kunnā fī aṣḥābi s-saʿīr.",
        "Fa-ʿtarafū bi-dhanbihim, fa-suḥqan li-aṣḥābi s-saʿīr.",
        "Inna lladhīna yakhshawna rabbahum bi-l-ghaybi lahum maghfiratun wa ajrun kabīr.",
        "Wa asirrū qawlakum awi jharū bih, innahū ʿalīmun bi-dhāti ṣ-ṣudūr.",
        "A-lā yaʿlamu man khalaq, wa huwa l-laṭīfu l-khabīr.",
        "Huwa lladhī jaʿala lakumu l-arḍa dhalūlan fa-mshū fī manākibihā wa kulū min rizqih, wa ilayhi n-nushūr.",
        "A-amintum man fī s-samāʾi an yakhsifa bikumu l-arḍa fa-idhā hiya tamūr.",
        "Am amintum man fī s-samāʾi an yursila ʿalaykum ḥāṣibā, fa-sataʿlamūna kayfa nadhīr.",
        "Wa laqad kadhdhaba lladhīna min qablihim fa-kayfa kāna nakīr.",
        "A-wa lam yaraw ilā ṭ-ṭayri fawqahum ṣāffātin wa yaqbiḍn, mā yumsikuhunna illā r-raḥmān, innahū bi-kulli shayʾin baṣīr.",
        "Am-man hādhā lladhī huwa jundun lakum yanṣurukum min dūni r-raḥmān, ini l-kāfirūna illā fī ghurūr.",
        "Am-man hādhā lladhī yarzuqukum in amsaka rizqah, bal lajjū fī ʿutuwwin wa nufūr.",
        "A-fa-man yamshī mukibban ʿalā wajhihī ahdā am-man yamshī sawiyyan ʿalā ṣirāṭin mustaqīm.",
        "Qul huwa lladhī anshaʾakum wa jaʿala lakumu s-samʿa wa l-abṣāra wa l-afʾidah, qalīlan mā tashkurūn.",
        "Qul huwa lladhī dharaʾakum fī l-arḍi wa ilayhi tuḥsharūn.",
        "Wa yaqūlūna matā hādhā l-waʿdu in kuntum ṣādiqīn.",
        "Qul innamā l-ʿilmu ʿinda llāh, wa innamā anā nadhīrun mubīn.",
        "Fa-lammā raʾawhu zulfatan sīʾat wujūhu lladhīna kafarū wa qīla hādhā lladhī kuntum bihī taddaʿūn.",
        "Qul a-raʾaytum in ahlakaniya llāhu wa man maʿiya aw raḥimanā fa-man yujīru l-kāfirīna min ʿadhābin alīm.",
        "Qul huwa r-raḥmānu āmannā bihī wa ʿalayhi tawakkalnā, fa-sataʿlamūna man huwa fī ḍalālin mubīn.",
        "Qul a-raʾaytum in aṣbaḥa māʾukum ghawran fa-man yaʾtīkum bi-māʾin maʿīn."
      ]
    },
    janbi: "Bi-smika rabbī waḍaʿtu janbī, wa bika arfaʿuh, fa-in amsakta nafsī fa-rḥamhā, wa in arsaltahā fa-ḥfaẓhā bi-mā taḥfaẓu bihī ʿibādaka ṣ-ṣāliḥīn.",
    khalaqta: "Allāhumma innaka khalaqta nafsī wa anta tawaffāhā, laka mamātuhā wa maḥyāhā, in aḥyaytahā fa-ḥfaẓhā, wa in amattahā fa-ghfir lahā. Allāhumma innī asʾaluka l-ʿāfiyah.",
    qini: "Allāhumma qinī ʿadhābaka yawma tabʿathu ʿibādak.",
    amutu: "Bi-smika llāhumma amūtu wa aḥyā.",
    tasbih: "Subḥāna llāh.",
    tahmid: "Al-ḥamdu lillāh.",
    takbir: "Allāhu akbar.",
    rabba: "Allāhumma rabba s-samāwāti s-sabʿi wa rabba l-arḍi wa rabba l-ʿarshi l-ʿaẓīm, rabbanā wa rabba kulli shayʾ, fāliqa l-ḥabbi wa n-nawā, wa munzila t-tawrāti wa l-injīli wa l-furqān, aʿūdhu bika min sharri kulli shayʾin anta ākhidhun bi-nāṣiyatih. Allāhumma anta l-awwalu fa-laysa qablaka shayʾ, wa anta l-ākhiru fa-laysa baʿdaka shayʾ, wa anta ẓ-ẓāhiru fa-laysa fawqaka shayʾ, wa anta l-bāṭinu fa-laysa dūnaka shayʾ, iqḍi ʿanna d-dayna wa aghninā mina l-faqr.",
    atamana: "Al-ḥamdu lillāhi lladhī aṭʿamanā wa saqānā, wa kafānā, wa āwānā, fa-kam mimman lā kāfiya lahū wa lā muʾwī.",
    "n-alim": ALIM,
    aslamtu: "Allāhumma aslamtu nafsī ilayk, wa fawwaḍtu amrī ilayk, wa wajjahtu wajhī ilayk, wa aljaʾtu ẓahrī ilayk, raghbatan wa rahbatan ilayk, lā maljaʾa wa lā manjā minka illā ilayk, āmantu bi-kitābika lladhī anzalt, wa bi-nabiyyika lladhī arsalt."
  };
})();

---
layout: page
hero: true
permalink: /blog/everyday-reading/
title: everyday reading
description: "A daily amal — short surahs, the 99 Names of Allah, and du'as with Arabic, transliteration, English and Bangla, plus the scanned source pages."
nav: false
---

{% capture art %}
<div class="iqra" aria-hidden="true">
  <svg viewBox="-100 -100 200 200">
    <g class="iqra-star">{% for i in (0..5) %}{% assign a = i | times: 15 %}<rect x="-66" y="-66" width="132" height="132" transform="rotate({{ a }})"/>{% endfor %}</g>
    <path class="iqra-core" d="M-41-41H41V41H-41Z M0-58L58 0L0 58L-58 0Z"/>
    <circle class="iqra-core" r="47"/>
  </svg>
  <span lang="ar" dir="rtl">اقْرَأْ</span>
</div>
{% endcapture %}
{% include page_hero.liquid title='Everyday Reading' eyebrow='Daily amal' icon='fa-solid fa-book-open' lead="Short surahs, the 99 Names of Allah and du'as that I like to keep close, in Arabic with transliteration, English and Bangla. The scanned source pages are at the end." art=art back='/blog/' back_label='All blogs' %}

<!-- The Arabic is set in Amiri (see .amal-ar in _includes/blog_styles.liquid) -->
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Amiri:wght@400;700&display=swap">

<!-- ═══════════════════════════ Everyday Reading ═══════════════════════════ -->
<section id="everyday-reading" class="blog-section">
  <div class="amal">
    <article class="amal-card">
      <h3>Al-Fatiha <span class="amal-sub">The Opening · Surah 1</span></h3>
      <p class="amal-ar" lang="ar" dir="rtl">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ ۝ الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ ۝ الرَّحْمَٰنِ الرَّحِيمِ ۝ مَالِكِ يَوْمِ الدِّينِ ۝ إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ ۝ اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ ۝ صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ</p>
      <p class="amal-tr">Bismillāhir Raḥmānir Raḥīm. Alḥamdu lillāhi Rabbil ʿālamīn. Ar-Raḥmānir Raḥīm. Māliki yawmid-dīn. Iyyāka naʿbudu wa iyyāka nastaʿīn. Ihdinaṣ-ṣirāṭal mustaqīm. Ṣirāṭal-ladhīna anʿamta ʿalayhim, ghayril maghḍūbi ʿalayhim wa laḍ-ḍāllīn.</p>
      <p class="amal-en">In the name of Allah, the Most Compassionate, the Most Merciful. All praise is for Allah, Lord of all worlds — the Most Compassionate, the Most Merciful — Master of the Day of Judgement. You alone we worship, and You alone we ask for help. Guide us along the Straight Path: the path of those You have blessed, not those who have earned Your anger, nor those who have gone astray.</p>
      <p class="amal-bn" lang="bn">পরম করুণাময় অসীম দয়ালু আল্লাহর নামে। সমস্ত প্রশংসা আল্লাহর, যিনি সকল সৃষ্টিজগতের প্রতিপালক। যিনি পরম করুণাময়, অসীম দয়ালু। বিচার দিনের মালিক। আমরা কেবল তোমারই ইবাদত করি এবং কেবল তোমারই কাছে সাহায্য চাই। আমাদেরকে সরল পথ দেখাও — তাদের পথ, যাদের তুমি অনুগ্রহ দান করেছ; তাদের পথ নয় যারা ক্রোধভাজন, আর নয় পথভ্রষ্টদের পথ।</p>
    </article>

    <article class="amal-card">
      <h3>Al-Ikhlas <span class="amal-sub">Sincerity · Surah 112</span></h3>
      <p class="amal-ar" lang="ar" dir="rtl">قُلْ هُوَ اللَّهُ أَحَدٌ ۝ اللَّهُ الصَّمَدُ ۝ لَمْ يَلِدْ وَلَمْ يُولَدْ ۝ وَلَمْ يَكُن لَّهُ كُفُوًا أَحَدٌ</p>
      <p class="amal-tr">Qul huwa Allāhu aḥad. Allāhuṣ-ṣamad. Lam yalid wa lam yūlad. Wa lam yakul lahu kufuwan aḥad.</p>
      <p class="amal-en">Say, He is Allah, the One. Allah, the Eternal Refuge. He neither begets nor is born, nor is there to Him any equivalent.</p>
      <p class="amal-bn" lang="bn">বল, তিনি আল্লাহ, এক ও অদ্বিতীয়। আল্লাহ কারও মুখাপেক্ষী নন, সবাই তাঁরই মুখাপেক্ষী। তিনি কাউকে জন্ম দেননি, আর তাঁকেও জন্ম দেওয়া হয়নি। এবং তাঁর সমকক্ষ কেউ নেই।</p>
    </article>

    <article class="amal-card">
      <h3>Al-Falaq <span class="amal-sub">The Daybreak · Surah 113</span></h3>
      <p class="amal-ar" lang="ar" dir="rtl">قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ ۝ مِن شَرِّ مَا خَلَقَ ۝ وَمِن شَرِّ غَاسِقٍ إِذَا وَقَبَ ۝ وَمِن شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ ۝ وَمِن شَرِّ حَاسِدٍ إِذَا حَسَدَ</p>
      <p class="amal-tr">Qul aʿūdhu bi-Rabbil-falaq. Min sharri mā khalaq. Wa min sharri ghāsiqin idhā waqab. Wa min sharrin-naffāthāti fil-ʿuqad. Wa min sharri ḥāsidin idhā ḥasad.</p>
      <p class="amal-en">Say, I seek refuge in the Lord of the daybreak: from the evil of what He created; from the evil of darkness when it settles; from the evil of those who blow on knots; and from the evil of an envier when he envies.</p>
      <p class="amal-bn" lang="bn">বল, আমি আশ্রয় চাচ্ছি সকাল বেলার রব-এর, তিনি যা সৃষ্টি করেছেন তার অনিষ্ট হতে; আর অন্ধকার রাতের অনিষ্ট হতে যখন তা আচ্ছন্ন হয়ে যায়; এবং গিরায় ফুৎকারকারিণীদের অনিষ্ট হতে; এবং হিংসুকের অনিষ্ট হতে, যখন সে হিংসা করে।</p>
    </article>

    <article class="amal-card">
      <h3>An-Nas <span class="amal-sub">Mankind · Surah 114</span></h3>
      <p class="amal-ar" lang="ar" dir="rtl">قُلْ أَعُوذُ بِرَبِّ النَّاسِ ۝ مَلِكِ النَّاسِ ۝ إِلَٰهِ النَّاسِ ۝ مِن شَرِّ الْوَسْوَاسِ الْخَنَّاسِ ۝ الَّذِي يُوَسْوِسُ فِي صُدُورِ النَّاسِ ۝ مِنَ الْجِنَّةِ وَالنَّاسِ</p>
      <p class="amal-tr">Qul aʿūdhu bi-Rabbin-nās. Malikin-nās. Ilāhin-nās. Min sharril-waswāsil-khannās. Alladhī yuwaswisu fī ṣudūrin-nās. Minal-jinnati wan-nās.</p>
      <p class="amal-en">Say, I seek refuge in the Lord of mankind, the Sovereign of mankind, the God of mankind — from the evil of the retreating whisperer, who whispers into the hearts of mankind, from among the jinn and mankind.</p>
      <p class="amal-bn" lang="bn">বল, আমি আশ্রয় চাচ্ছি মানুষের প্রতিপালকের, মানুষের অধিপতির, মানুষের প্রকৃত ইলাহর — সেই কুমন্ত্রণাদাতার অনিষ্ট হতে, যে নিজেকে লুকিয়ে রেখে বার বার এসে কুমন্ত্রণা দেয়; যে কুমন্ত্রণা দেয় মানুষের অন্তরে; জিনের মধ্য হতে এবং মানুষের মধ্য হতে।</p>
    </article>

    <article class="amal-card">
      <h3>Ḥasbunallāh <span class="amal-sub">Reliance on Allah · At-Tawbah 9:129</span></h3>
      <p class="amal-ar" lang="ar" dir="rtl">حَسْبِيَ اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ ۖ عَلَيْهِ تَوَكَّلْتُ ۖ وَهُوَ رَبُّ الْعَرْشِ الْعَظِيمِ</p>
      <p class="amal-tr">Ḥasbiyallāhu lā ilāha illā huwa, ʿalayhi tawakkaltu, wa huwa Rabbul-ʿArshil-ʿAẓīm.</p>
      <p class="amal-en">Allah is sufficient for me; there is no god except Him. In Him I put my trust, and He is the Lord of the Mighty Throne.</p>
      <p class="amal-bn" lang="bn">আল্লাহ-ই আমার জন্য যথেষ্ট; তিনি ছাড়া আর কোনো সত্য মা'বুদ নেই। আমি তাঁরই উপর ভরসা করি, আর তিনি মহান আরশের রব।</p>
      <p class="amal-ref">Recited seven times in the morning and seven in the evening.</p>
    </article>

    <article class="amal-card">
      <h3>Rabbi-shraḥ lī ṣadrī <span class="amal-sub">A du'a for ease · Ta-Ha 20:25–28</span></h3>
      <p class="amal-ar" lang="ar" dir="rtl">رَبِّ اشْرَحْ لِي صَدْرِي ۝ وَيَسِّرْ لِي أَمْرِي ۝ وَاحْلُلْ عُقْدَةً مِّن لِّسَانِي ۝ يَفْقَهُوا قَوْلِي</p>
      <p class="amal-tr">Rabbi-shraḥ lī ṣadrī. Wa yassir lī amrī. Waḥlul ʿuqdatan min lisānī. Yafqahū qawlī.</p>
      <p class="amal-en">My Lord, expand for me my breast, and ease for me my task, and untie the knot from my tongue, so that they may understand my speech.</p>
      <p class="amal-bn" lang="bn">হে আমার পালনকর্তা! আমার বক্ষ প্রশস্ত করে দিন, এবং আমার কাজ সহজ করে দিন, এবং আমার জিহ্বা থেকে জড়তা দূর করে দিন, যাতে তারা আমার কথা বুঝতে পারে।</p>
    </article>
  </div>

  <h3 class="amal-section-h"><i class="fa-solid fa-hands-praying"></i> Refuge &amp; relief <span>in hardship</span></h3>
  <div class="amal">
    <article class="amal-card">
      <h3>Du'ā of Yūnus <span class="amal-sub">Al-Anbiyā 21:87</span></h3>
      <p class="amal-ar" lang="ar" dir="rtl">لَا إِلَٰهَ إِلَّا أَنْتَ سُبْحَانَكَ إِنِّي كُنْتُ مِنَ الظَّالِمِينَ</p>
      <p class="amal-tr">Lā ilāha illā anta subḥānaka innī kuntu minaẓ-ẓālimīn.</p>
      <p class="amal-en">There is no god but You; glory be to You. Indeed, I have been among the wrongdoers.</p>
      <p class="amal-bn" lang="bn">আপনি ছাড়া কোনো মাবুদ নেই; আপনি পবিত্র, মহান; আমিতো সীমালঙ্ঘনকারী।</p>
      <p class="amal-ref">Whoever supplicates with the words of Yūnus — in whatever difficulty he is — Allah answers him. [Tirmidhī 3505]</p>
    </article>

    <article class="amal-card">
      <h3>Yā Ḥayyu yā Qayyūm <span class="amal-sub">for severe distress</span></h3>
      <p class="amal-ar" lang="ar" dir="rtl">يَا حَيُّ يَا قَيُّومُ بِرَحْمَتِكَ أَسْتَغِيثُ</p>
      <p class="amal-tr">Yā Ḥayyu yā Qayyūm, bi-raḥmatika astaghīth.</p>
      <p class="amal-en">O Ever-Living, O Sustainer of all — by Your mercy I seek relief.</p>
      <p class="amal-bn" lang="bn">হে চিরঞ্জীব! হে চিরস্থায়ী! আপনার রহমতের মাধ্যমে আপনার নিকটে সাহায্য চাই।</p>
      <p class="amal-ref">The du'ā the Messenger ﷺ read in the hardest difficulty. [Tirmidhī; Mustadrak al-Ḥākim; Mishkāt]</p>
    </article>

    <article class="amal-card">
      <h3>Against severe trial <span class="amal-sub">jahd al-balā</span></h3>
      <p class="amal-ar" lang="ar" dir="rtl">اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ جَهْدِ الْبَلَاءِ، وَدَرَكِ الشَّقَاءِ، وَسُوءِ الْقَضَاءِ، وَشَمَاتَةِ الْأَعْدَاءِ</p>
      <p class="amal-tr">Allāhumma innī aʿūdhu bika min jahdil-balāʾ, wa darakish-shaqāʾ, wa sūʾil-qaḍāʾ, wa shamātatil-aʿdāʾ.</p>
      <p class="amal-en">O Allah, I seek refuge in You from severe affliction, from being overtaken by wretchedness, from an evil decree, and from the gloating of enemies.</p>
      <p class="amal-bn" lang="bn">হে আল্লাহ, অবশ্যই আমি তোমার নিকট কঠিন দুরবস্থা, দুর্ভাগ্যের নাগাল, মন্দভাগ্য এবং দুশমনের হাসি থেকে রক্ষা কামনা করছি।</p>
      <p class="amal-ref">[Bukhārī 7/155; Muslim 2707]</p>
    </article>
  </div>

  <h3 class="amal-section-h"><i class="fa-solid fa-heart-crack"></i> Seeking forgiveness <span>istighfār</span></h3>
  <div class="amal">
    <article class="amal-card">
      <h3>Sayyidul Istighfār <span class="amal-sub">the master supplication for forgiveness</span></h3>
      <p class="amal-ar" lang="ar" dir="rtl">اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَٰهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَىٰ عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ بِذَنْبِي فَاغْفِرْ لِي فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ</p>
      <p class="amal-tr">Allāhumma anta Rabbī lā ilāha illā anta, khalaqtanī wa anā ʿabduka, wa anā ʿalā ʿahdika wa waʿdika mā-staṭaʿtu, aʿūdhu bika min sharri mā ṣanaʿtu, abūʾu laka bi-niʿmatika ʿalayya, wa abūʾu bi-dhanbī faghfir lī fa-innahu lā yaghfirudh-dhunūba illā anta.</p>
      <p class="amal-en">O Allah, You are my Lord; there is no god but You. You created me and I am Your servant, and I keep to Your covenant and promise as much as I can. I seek refuge in You from the evil I have done. I acknowledge Your favour upon me, and I acknowledge my sin — so forgive me, for none forgives sins but You.</p>
      <p class="amal-bn" lang="bn">হে আল্লাহ! তুমিই আমার রব, তুমি ছাড়া কোনো মাবুদ নেই। তুমি আমাকে সৃষ্টি করেছ, আর আমি তোমার বান্দা। আমি সাধ্যমতো তোমার সাথে কৃত অঙ্গীকার ও প্রতিশ্রুতির উপর আছি। আমি আমার কৃতকর্মের অনিষ্ট থেকে তোমার আশ্রয় চাই। আমার প্রতি তোমার নিয়ামত স্বীকার করছি এবং আমার গুনাহও স্বীকার করছি; সুতরাং আমাকে ক্ষমা করো, কেননা তুমি ছাড়া কেউ গুনাহ ক্ষমা করতে পারে না।</p>
      <p class="amal-ref">Read morning and evening. Whoever says it with conviction by day and dies that day, or by night and dies that night, will be of the people of Paradise. [Bukhārī 6306]</p>
    </article>

    <article class="amal-card">
      <h3>Astaghfirullāh <span class="amal-sub">a short, complete istighfār</span></h3>
      <p class="amal-ar" lang="ar" dir="rtl">أَسْتَغْفِرُ اللَّهَ الَّذِي لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ وَأَتُوبُ إِلَيْهِ</p>
      <p class="amal-tr">Astaghfirullāha alladhī lā ilāha illā huwal-Ḥayyul-Qayyūmu wa atūbu ilayh.</p>
      <p class="amal-en">I seek the forgiveness of Allah, besides whom there is no god — the Ever-Living, the Sustainer — and I turn to Him in repentance.</p>
      <p class="amal-bn" lang="bn">আমি সেই আল্লাহর কাছে ক্ষমা চাই, যিনি ছাড়া কোনো মাবুদ নেই; তিনি চিরঞ্জীব, চিরস্থায়ী — আর আমি তাঁরই দিকে তওবা করছি।</p>
      <p class="amal-ref">His sins are forgiven, even if he had fled from the battlefield. [Abū Dāwūd 1517; Tirmidhī 3577]</p>
    </article>
  </div>

  <h3 class="amal-section-h"><i class="fa-solid fa-repeat"></i> Daily remembrance <span>dhikr</span></h3>
  <div class="amal">
    <article class="amal-card">
      <h3>The four weighty phrases <span class="amal-sub">said three times</span></h3>
      <p class="amal-ar" lang="ar" dir="rtl">سُبْحَانَ اللَّهِ وَبِحَمْدِهِ، عَدَدَ خَلْقِهِ، وَرِضَا نَفْسِهِ، وَزِنَةَ عَرْشِهِ، وَمِدَادَ كَلِمَاتِهِ</p>
      <p class="amal-tr">Subḥānallāhi wa bi-ḥamdihi, ʿadada khalqihi, wa riḍā nafsihi, wa zinata ʿarshihi, wa midāda kalimātihi.</p>
      <p class="amal-en">Glory be to Allah and praise be to Him — as many as the number of His creation, as much as pleases Him, as heavy as His Throne, and as endless as the ink of His words.</p>
      <p class="amal-bn" lang="bn">আমি আল্লাহ তা'আলার প্রশংসাসমেত পবিত্রতা ঘোষণা করছি — তাঁর সৃষ্টিকুলের সংখ্যার পরিমাণ, তিনি সন্তুষ্ট হওয়া পরিমাণ, তাঁর আরশের ওজন সমপরিমাণ এবং তাঁর কথা লিপিবদ্ধ করার কালির পরিমাণ।</p>
      <p class="amal-ref">Said three times, these outweigh all the remembrance of the whole day. [Muslim 2726]</p>
    </article>

    <article class="amal-card">
      <h3>On waking in the night <span class="amal-sub">and a du'ā that is answered</span></h3>
      <p class="amal-ar" lang="ar" dir="rtl">لَا إِلَٰهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ، سُبْحَانَ اللَّهِ، وَالْحَمْدُ لِلَّهِ، وَلَا إِلَٰهَ إِلَّا اللَّهُ، وَاللَّهُ أَكْبَرُ، وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ الْعَلِيِّ الْعَظِيمِ، رَبِّ اغْفِرْ لِي</p>
      <p class="amal-tr">Lā ilāha illallāhu waḥdahu lā sharīka lah, lahul-mulku wa lahul-ḥamdu wa huwa ʿalā kulli shayʾin qadīr. Subḥānallāh, wal-ḥamdu lillāh, wa lā ilāha illallāh, wallāhu akbar, wa lā ḥawla wa lā quwwata illā billāhil-ʿAliyyil-ʿAẓīm. Rabbighfir lī.</p>
      <p class="amal-en">There is no god but Allah alone, without partner; His is the dominion and His is the praise, and He is capable of all things. Glory be to Allah; all praise is for Allah; there is no god but Allah; Allah is the Greatest; there is no might nor power except with Allah, the Most High, the Magnificent. My Lord, forgive me.</p>
      <p class="amal-bn" lang="bn">আল্লাহ ছাড়া কোনো ইলাহ নেই, তিনি একক, তাঁর কোনো শরিক নেই; রাজত্ব তাঁরই, প্রশংসাও তাঁরই, আর তিনি সব কিছুর উপর ক্ষমতাবান। আল্লাহ পবিত্র, সমস্ত প্রশংসা আল্লাহর, আল্লাহ ছাড়া কোনো ইলাহ নেই, আল্লাহ সর্বশ্রেষ্ঠ; আর আল্লাহর সাহায্য ছাড়া কোনো উপায় ও শক্তি নেই, যিনি সুমহান ও মহীয়ান। হে আমার রব, আমাকে ক্ষমা করো।</p>
      <p class="amal-ref">Whoever says this on waking at night is forgiven; if he supplicates, he is answered; if he makes wuḍū and prays, his prayer is accepted. [Bukhārī — Fatḥul Bārī 1154]</p>
    </article>
  </div>

  <h3 class="amal-section-h"><i class="fa-solid fa-hand-holding-heart"></i> Provision, love &amp; setting out</h3>
  <div class="amal">
    <article class="amal-card">
      <h3>Freedom from debt <span class="amal-sub">sufficiency by the lawful</span></h3>
      <p class="amal-ar" lang="ar" dir="rtl">اللَّهُمَّ اكْفِنِي بِحَلَالِكَ عَنْ حَرَامِكَ، وَأَغْنِنِي بِفَضْلِكَ عَمَّنْ سِوَاكَ</p>
      <p class="amal-tr">Allāhumma-kfinī bi-ḥalālika ʿan ḥarāmik, wa aghninī bi-faḍlika ʿamman siwāk.</p>
      <p class="amal-en">O Allah, suffice me with what You have made lawful against what You have forbidden, and enrich me by Your bounty so that I need none besides You.</p>
      <p class="amal-bn" lang="bn">হে আল্লাহ! তুমি তোমার হারাম বস্তু হতে বাঁচিয়ে তোমার হালাল রিযিক দ্বারা আমাকে পরিতুষ্ট দান করো, এবং তোমার অনুগ্রহ দ্বারা তুমি ব্যতীত অন্য সকলের থেকে আমাকে অমুখাপেক্ষী করে দাও।</p>
      <p class="amal-ref">[Tirmidhī 3563]</p>
    </article>

    <article class="amal-card">
      <h3>Asking for Allah's love <span class="amal-sub">ḥubbullāh</span></h3>
      <p class="amal-ar" lang="ar" dir="rtl">اللَّهُمَّ إِنِّي أَسْأَلُكَ حُبَّكَ، وَحُبَّ مَنْ يُحِبُّكَ، وَالْعَمَلَ الَّذِي يُبَلِّغُنِي حُبَّكَ. اللَّهُمَّ اجْعَلْ حُبَّكَ أَحَبَّ إِلَيَّ مِنْ نَفْسِي وَأَهْلِي وَمِنَ الْمَاءِ الْبَارِدِ</p>
      <p class="amal-tr">Allāhumma innī asʾaluka ḥubbaka, wa ḥubba man yuḥibbuka, wal-ʿamalal-ladhī yuballighunī ḥubbak. Allāhumma-jʿal ḥubbaka aḥabba ilayya min nafsī wa ahlī wa minal-māʾil-bārid.</p>
      <p class="amal-en">O Allah, I ask You for Your love, the love of those who love You, and the deeds that will bring me to Your love. O Allah, make Your love dearer to me than myself, my family, and cold water.</p>
      <p class="amal-bn" lang="bn">হে আল্লাহ! আমি তোমার নিকট তোমার ভালোবাসা এবং যে তোমাকে ভালোবাসে তার ভালোবাসা প্রার্থনা করি, এবং এমন আমল করার সামর্থ্য চাই যা তোমার ভালোবাসা লাভ পর্যন্ত পৌঁছে দেবে। হে আল্লাহ! তোমার ভালোবাসাকে আমার নিজের জান-মাল, পরিবার-পরিজন ও ঠান্ডা পানির চেয়েও বেশি প্রিয় করে দাও।</p>
      <p class="amal-ref">[Tirmidhī 3490]</p>
    </article>

    <article class="amal-card">
      <h3>On leaving the house <span class="amal-sub">tawakkul</span></h3>
      <p class="amal-ar" lang="ar" dir="rtl">بِسْمِ اللَّهِ، تَوَكَّلْتُ عَلَى اللَّهِ، وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ</p>
      <p class="amal-tr">Bismillāh, tawakkaltu ʿalallāh, wa lā ḥawla wa lā quwwata illā billāh.</p>
      <p class="amal-en">In the name of Allah; I place my trust in Allah; there is no might nor power except with Allah.</p>
      <p class="amal-bn" lang="bn">আল্লাহর নামে (বের হচ্ছি)। আল্লাহর উপর ভরসা করলাম। আর আল্লাহর সাহায্য ছাড়া (পাপ থেকে বাঁচার) কোনো উপায় এবং (সৎকাজ করার) কোনো শক্তি কারও নেই।</p>
      <p class="amal-ref">[Abū Dāwūd 5095; Tirmidhī; Nasāʾī 3426]</p>
    </article>
  </div>

  <h3 class="amal-section-h"><i class="fa-solid fa-shield-halved"></i> Āyatul Kursī <span>Al-Baqarah 2:255</span></h3>
  <div class="amal">
    <article class="amal-card">
      <h3>The Verse of the Throne <span class="amal-sub">after every obligatory prayer</span></h3>
      <p class="amal-ar" lang="ar" dir="rtl">اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ ۚ لَهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ ۗ مَنْ ذَا الَّذِي يَشْفَعُ عِنْدَهُ إِلَّا بِإِذْنِهِ ۚ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ ۖ وَلَا يُحِيطُونَ بِشَيْءٍ مِنْ عِلْمِهِ إِلَّا بِمَا شَاءَ ۚ وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ ۖ وَلَا يَئُودُهُ حِفْظُهُمَا ۚ وَهُوَ الْعَلِيُّ الْعَظِيمُ</p>
      <p class="amal-tr">Allāhu lā ilāha illā huwal-Ḥayyul-Qayyūm. Lā taʾkhudhuhu sinatun wa lā nawm. Lahu mā fis-samāwāti wa mā fil-arḍ. Man dhal-ladhī yashfaʿu ʿindahu illā bi-idhnih. Yaʿlamu mā bayna aydīhim wa mā khalfahum, wa lā yuḥīṭūna bi-shayʾin min ʿilmihi illā bimā shāʾ. Wasiʿa kursiyyuhus-samāwāti wal-arḍ, wa lā yaʾūduhu ḥifẓuhumā, wa huwal-ʿAliyyul-ʿAẓīm.</p>
      <p class="amal-en">Allah — there is no god but He, the Ever-Living, the Sustainer of all. Neither drowsiness overtakes Him nor sleep. To Him belongs whatever is in the heavens and whatever is on the earth. Who is it that can intercede with Him except by His permission? He knows what lies before them and what is behind them, and they encompass nothing of His knowledge except what He wills. His Kursī extends over the heavens and the earth, and their preservation does not tire Him. And He is the Most High, the Magnificent.</p>
      <p class="amal-bn" lang="bn">আল্লাহ — তিনি ছাড়া কোনো ইলাহ নেই; তিনি চিরঞ্জীব, সর্বসত্তার ধারক। তন্দ্রা ও নিদ্রা তাঁকে স্পর্শ করে না। আসমান ও জমিনে যা কিছু আছে সবই তাঁর। কে আছে যে তাঁর অনুমতি ছাড়া তাঁর কাছে সুপারিশ করবে? তাদের সামনে ও পেছনে যা কিছু আছে তিনি জানেন; আর তারা তাঁর জ্ঞানের কিছুই আয়ত্ত করতে পারে না, তবে তিনি যতটুকু চান। তাঁর কুরসি আসমান ও জমিন পরিব্যাপ্ত করে আছে, আর এ দুটির রক্ষণাবেক্ষণ তাঁকে ক্লান্ত করে না। তিনিই সুমহান, মহীয়ান।</p>
      <p class="amal-ref">Whoever recites it after every obligatory prayer, nothing stands between him and Paradise except death. [Nasāʾī 9848]</p>
    </article>
  </div>

  <h3 class="amal-section-h"><i class="fa-solid fa-lightbulb"></i> Worth keeping in mind <span>from the same pages</span></h3>
  <div class="amal">
    <article class="amal-card">
      <h3>Three practices <span class="amal-sub">and two weekly surahs</span></h3>
      <ul class="amal-list">
        <li><strong>Āyatul Kursī</strong> after each obligatory prayer — <span lang="bn">প্রতি ফরজ নামাজের পর (১ বার)</span>.</li>
        <li><strong>Sūrah al-Mulk</strong> (67) every night — it intercedes for its reciter until he is forgiven. <span lang="bn">সূরা মূলক প্রতি রাতে (১ বার)</span>. [Abū Dāwūd 1400; Tirmidhī 2891]</li>
        <li><strong>Sayyidul Istighfār</strong> morning and evening — <span lang="bn">সকাল-বিকাল ১ বার করে</span>.</li>
        <li><strong>Sūrah al-Kahf</strong> (18) on Friday — light shines for the reader until the next Friday; memorising its first ten verses guards against the trial of the Dajjāl. [Muslim 809; Abū Dāwūd 4323]</li>
        <li><strong>The last two verses of Sūrah al-Baqarah</strong> (2:285–286) at night — they will suffice him. [Bukhārī 5009; Muslim 807–808]</li>
      </ul>
      <p class="amal-ref">Nothing changes the decree except du'ā — so ask abundantly. [Tirmidhī 2139]</p>
    </article>
  </div>

  <h3 class="amal-section-h"><i class="fa-solid fa-star-and-crescent"></i> The 99 Names of Allah <span>Asmā-ul-Ḥusnā</span></h3>
  <div class="names-grid">
    {% for name in site.data.asma_ul_husna %}
      <div class="name-item"><span class="name-num">{{ forloop.index }}</span><span class="name-body"><span class="name-tr">{{ name.tr }}</span><span class="name-en">{{ name.en }}</span><span class="name-bn" lang="bn">{{ name.bn }}</span></span></div>
    {% endfor %}
  </div>

  {% assign amal_files = site.static_files | where_exp: "f", "f.path contains '/assets/img/daily-amal/'" | sort: "path" %}
  {% if amal_files.size > 0 %}
  <details class="exp-fold amal-fold">
    <summary class="exp-fold-summary">
      <span class="exp-fold-title"><i class="fa-solid fa-book-bookmark"></i> Source pages <span class="exp-loc-region">{{ amal_files.size }} scanned pages</span></span>
      <span class="exp-fold-meta"><span class="exp-count"><i class="fa-solid fa-file-lines"></i> {{ amal_files.size }}</span><i class="fa-solid fa-chevron-down exp-fold-chevron" aria-hidden="true"></i></span>
    </summary>
    <div class="exp-fold-body">
      <p class="blog-section-sub">The authentic pages this collection is read from — tap any to view it full-screen.</p>
      <div class="exp-grid amal-pages" data-location="daily-amal">
        {% for f in amal_files %}
          <button type="button" class="exp-thumb" data-type="image" data-src="{{ f.path | relative_url }}" onclick="openExp(this)" aria-label="Daily Amal source page {{ forloop.index }}">
            <img class="exp-media" src="{{ f.path | thumb | relative_url }}" loading="lazy" alt="Daily Amal — source page {{ forloop.index }}">
          </button>
        {% endfor %}
      </div>
    </div>
  </details>
  {% endif %}

  <p class="amal-note">Arabic, transliteration, and meanings of the surahs and du'as follow the well-known standard text; the 99 Names follow the order and Bangla meanings of the scanned source pages (which begin with Allah). For anything exact — including the Bengali renderings — please refer to the scanned source pages above.</p>
</section>

{% include blog_styles.liquid %}
{% include media_lightbox.liquid %}

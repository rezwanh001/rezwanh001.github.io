---
layout: learning
part: O
title: "Part O. Trust, safety and security"
description: "What an adversary or a fault can do to an embodied agent or a team, and how to detect, contain and oversee it."
icon: shield-halved
viz:
  title: "One liar in the team"
  control: "Compromised robots"
  caption: "Robots estimate a target’s position and share their estimates. Compromised robots (red) report a false one. Averaging lets them drag the team’s answer away; the geometric median resists until they approach half the team. Add attackers and watch both."
sections:
  O1: "Threat models, attack surfaces and what it takes to evaluate a defence honestly."
  O2: "Small changes that fool a network, patches that work in the real world, poisoned training data and the defences that hold up."
  O3: "Jailbreaks, prompt injection and poisoned memory, and how an infection can spread between agents."
  O4: "Attacks on policies that move things and on models that imagine, with sensor faults and spoofing in the same picture."
  O5: "Staying correct when some members are faulty or hostile: resilient consensus, reputation, cross-checking and containment."
  O6: "Hazard analysis, runtime assurance and control barrier functions: older engineering that learning systems still need."
  O7: "Keeping people meaningfully in charge, without drowning them in alerts, and leaving a trail that can be audited."
---

Giving a learning system a body raises the stakes. A jailbroken chatbot says something it should not; a jailbroken robot does something it should not. And in a team, a single compromised member can mislead everyone who trusts it.

This part takes a defender's view throughout: state the threat model, test against an attacker who knows your defence, and design so that failure is contained. The hardest practical question is often the plainest one: is that teammate broken, badly placed or lying?

<div class="bn-block">
  <span class="bn-label">🇧🇩 বাংলা</span>
  <p>শেখা system-কে শরীর দিলে ঝুঁকি বাড়ে: jailbreak করা chatbot ভুল কথা বলে, jailbreak করা robot ভুল কাজ করে। দলে একজন সদস্য আপস হলে সবাই বিভ্রান্ত হতে পারে। এই অংশ রক্ষাকারীর দৃষ্টিকোণ থেকে: threat model স্পষ্ট করো, এমন আক্রমণকারীর বিরুদ্ধে পরীক্ষা করো যে তোমার প্রতিরক্ষা জানে, আর ব্যর্থতা যেন সীমাবদ্ধ থাকে। কঠিনতম প্রশ্ন: সঙ্গীটি কি নষ্ট, ভুল জায়গায়, নাকি মিথ্যা বলছে?</p>
</div>

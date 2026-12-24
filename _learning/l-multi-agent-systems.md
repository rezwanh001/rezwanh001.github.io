---
layout: learning
part: L
title: "Part L. Multi-agent systems"
description: "Many agents, one task: game theory, multi-agent RL, communication, collaborative perception and robot teams."
icon: people-group
viz:
  title: "Agreement from local conversation"
  control: "Communication range"
  caption: "Each agent sees only neighbours within its communication range and nudges its heading toward theirs. No one is in charge. Increase the range and the team locks into a common direction; decrease it and separate groups form. The bar shows how aligned the team is."
sections:
  L1: "Games, equilibria, Dec-POMDPs and common knowledge: the formal language of agents that affect one another."
  L2: "Learning together when everyone else is learning too: credit assignment, centralised training and coordinating with strangers."
  L3: "What to say, when and to whom, treating messages as a scarce resource and predicting what the receiver already knows."
  L4: "Fusing several viewpoints into one, despite pose errors, delays and different sensors."
  L5: "Dividing work, sharing maps, moving in formation and agreeing without a central controller."
  L6: "Teams that plan and negotiate in language, with each other and with people."
  L7: "Policies and world models for several bodies at once, where each view must stay consistent with the others."
  L8: "Scoring a team: success, efficiency, communication cost, and how performance changes as the team grows or the network degrades."
---

One robot has one viewpoint. Two robots can see around the same corner, if they can agree on what they saw, where they were and whether to trust each other. Cooperation multiplies capability and also multiplies the ways to fail.

The thread that runs through this part is **communication under limits**. Bandwidth is finite, messages arrive late, and sending everything is never an option. The right question is not "what do I know?" but "what does my teammate need that they cannot already predict?"

<div class="bn-block">
  <span class="bn-label">🇧🇩 বাংলা</span>
  <p>একটি robot-এর একটিই দৃষ্টিকোণ; দুটি robot মিলে কোণার ওপাশও দেখতে পারে — যদি তারা একমত হতে পারে কী দেখেছে, কোথা থেকে দেখেছে, এবং একে অপরকে বিশ্বাস করা যায় কি না। এখানে মূল সূত্র <strong>সীমিত যোগাযোগ</strong>: প্রশ্নটি «আমি কী জানি?» নয়, বরং «আমার সঙ্গীর এমন কী দরকার, যা সে নিজে অনুমান করতে পারছে না?»</p>
</div>

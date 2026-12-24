---
layout: learning
part: H
title: "Part H. Agentic systems"
description: "Systems that perceive, plan, act and check their own work, including knowing when not to act."
icon: compass
viz:
  title: "Observe, plan, act, verify"
  control: "Steps between looks"
  caption: "An agent fetches an object in a room where the object sometimes moves. Each step it re-observes, re-plans with a shortest-path search and acts. The slider sets how often it looks: with rare looks it walks confidently to where the object used to be."
sections:
  H1: "What makes something an agent, from classical deliberative and reactive designs to dual-process views of fast and slow thinking."
  H2: "Language models that use tools, keep memory, search over plans and check themselves."
  H3: "Agents with bodies: long-horizon tasks, fast and slow subsystems, affordances, and recovering when a step fails."
  H4: "Monitoring, abstention and asking for help. When is the observation good enough to act on, and what is it worth to look again?"
  H5: "Measuring an agent by more than whether it succeeded: cost, process, leakage, and agents that judge other agents."
---

An agent is a loop, not a model. It observes, decides, acts and then looks again to see what actually happened. Most of the engineering in modern agent systems (memory, tools, reflection, verification) exists to make that loop survive long tasks and surprises.

The chapter that matters most for robots is **deciding when not to act**. A robot that acts on a blurred or blocked view can fail expensively. Knowing that the current observation is insufficient, and choosing to look again, ask or stop, is a capability in its own right.

<div class="bn-block">
  <span class="bn-label">🇧🇩 বাংলা</span>
  <p>Agent কোনো একক model নয়, একটি loop: দেখো, ঠিক করো, কাজ করো, আবার দেখো আসলে কী ঘটল। robot-এর জন্য সবচেয়ে গুরুত্বপূর্ণ অধ্যায় হলো <strong>কখন কাজ না করা উচিত</strong>। ঝাপসা বা ঢাকা দৃশ্যের ভিত্তিতে কাজ করলে বড় ক্ষতি হতে পারে; পর্যবেক্ষণ যথেষ্ট নয় বুঝে আবার দেখা, জিজ্ঞেস করা বা থেমে যাওয়া নিজেই একটি দক্ষতা।</p>
</div>

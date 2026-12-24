---
layout: learning
part: N
title: "Part N. Uncertainty, calibration and guarantees"
description: "Knowing what you do not know: uncertainty estimation, calibration, conformal prediction and sequential testing."
icon: chart-area
viz:
  title: "Conformal prediction with a promise"
  control: "Target coverage %"
  caption: "A deliberately imperfect model makes predictions, and a calibration set decides how wide its interval must be. New points stream in: teal ones land inside, red ones outside. Set the target coverage and the measured coverage settles near it, although the model itself is wrong."
sections:
  N1: "Separating noise in the world from ignorance in the model, with ensembles, dropout, Bayesian layers and evidential methods."
  N2: "Making stated confidence match real accuracy, and checking whether it survives a change of conditions."
  N3: "Prediction sets and risk limits with finite-sample guarantees, applied to planning, asking for help and safety gates."
  N4: "Stopping an experiment early without fooling yourself, and ranking policies with a stated error rate."
---

A model that says "90% sure" should be right about nine times in ten. Most are not, and the gap grows exactly when conditions change. For a robot this is not an academic detail: confidence is what decides whether to act, look again or ask.

Conformal prediction deserves special attention. It wraps *any* model, however flawed, and returns sets with a finite-sample coverage guarantee under one assumption, exchangeability. Understanding that assumption, and how a moving robot breaks it, is most of the work.

<div class="bn-block">
  <span class="bn-label">🇧🇩 বাংলা</span>
  <p>যে model বলে «৯০% নিশ্চিত», তার দশবারে প্রায় নয়বার ঠিক হওয়া উচিত — বেশিরভাগই তা হয় না, আর পরিবেশ বদলালে ফাঁকটা বাড়ে। <strong>Conformal prediction</strong> যেকোনো ত্রুটিপূর্ণ model-কে ঘিরেও coverage-এর নিশ্চয়তা দেয়, একটিমাত্র শর্তে: exchangeability। সেই শর্ত কখন ভাঙে, সেটা বোঝাই আসল কাজ।</p>
</div>

---
layout: learning
part: J
title: "Part J. World models"
description: "The heart of the series: models that predict what happens next, and agents that learn and plan inside them."
icon: globe
viz:
  title: "Reality versus imagination"
  control: "Model error"
  caption: "The solid pendulum follows the true physics. The dashed one is a world model whose learned gravity and friction are slightly wrong. It re-syncs with reality at the marked moments and then dreams on its own. Watch the error grow the longer it imagines: this is compounding error."
sections:
  J1: "Where the idea comes from, in cognitive science and control, and why different communities use the same words for different things."
  J2: "Compress, predict, imagine. The RSSM and the Dreamer family, plus the argument that a model should be accurate only where decisions depend on it."
  J3: "Predicting in representation space instead of pixel space. The JEPA principle, V-JEPA 2, planning with DINO features, and training end to end without collapse."
  J4: "World models you can see and steer: action-conditioned video, latent actions discovered from unlabelled footage, driving, robots and persistent 3D memory."
  J5: "Predicting the future and the action together, and how that compares with going straight from image to action."
  J6: "What a world model is for: planning, training policies in imagination, testing policies safely, generating data and predicting reward."
  J7: "A beautiful video can be a bad model. How to test controllability, physics, failure cases and, above all, whether the model ranks policies the way reality does."
  J8: "Causality, many possible futures, hidden state, adversarial planners and cost: what still does not work."
---

A world model is a learned simulator. Give it the current state and an action, and it predicts what comes next. With that, an agent can rehearse: try ten plans in imagination, keep the best and risk only that one in reality.

The field now has several distinct schools. **Latent dynamics** models such as Dreamer compress the world and roll it forward. **Joint-embedding** models such as V-JEPA refuse to predict pixels at all and predict in feature space. **Interactive video** models such as Genie generate the pixels and let you act in them. They disagree on what should be predicted, but they face the same tests: does the prediction respond correctly to the action, and does it stay reliable long enough to be useful?

If you want the long-form version, start with [Part 0]({{ '/blog/2026/world-models-introduction/' | relative_url }}) and [Part 1]({{ '/blog/2026/world-models-latent-dynamics/' | relative_url }}) of the written series and use the videos below as quick revision.

<div class="bn-block">
  <span class="bn-label">🇧🇩 বাংলা</span>
  <p>World model হলো একটি শেখা simulator: বর্তমান অবস্থা ও একটি action দিলে সে পরের অবস্থা অনুমান করে। তাই agent কল্পনায় দশটি পরিকল্পনা যাচাই করে শুধু সেরাটি বাস্তবে চেষ্টা করতে পারে। তিনটি প্রধান ধারা: <strong>latent dynamics</strong> (Dreamer), <strong>joint-embedding</strong> (V-JEPA — pixel নয়, feature space-এ অনুমান), এবং <strong>interactive video</strong> (Genie)। সবার পরীক্ষা একই: অনুমান কি action-এ ঠিকভাবে সাড়া দেয়, এবং যথেষ্ট সময় নির্ভরযোগ্য থাকে?</p>
</div>

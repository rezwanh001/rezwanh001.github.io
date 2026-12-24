---
layout: learning
part: C
title: "Part C. Computer vision"
description: "How images form, how machines recognise and reconstruct what is in them, and what breaks when conditions change."
icon: eye
viz:
  title: "A convolution, step by step"
  control: "Filter"
  caption: "A 3×3 filter slides across a small image and writes one output value at a time. The numbers are computed as you watch. Move the slider to switch filter and see the same image turned into edges, a blur or a sharper copy."
sections:
  C1: "From photons to pixels. Camera models, noise, classic features, and the degradations (blur, compression, weather) that restoration tries to undo."
  C2: "Naming, locating and outlining things, now with open vocabularies and promptable segmentation, plus the dense maps of depth and motion that action depends on."
  C3: "Recovering the world behind the image: multi-view geometry and SLAM on one side, NeRF, Gaussian splatting and feed-forward reconstruction on the other."
  C4: "Understanding what happens over time, from short clips to long egocentric streams that do not fit in memory."
  C5: "What happens when test images stop looking like training images, and how a model can adapt or at least know that it is out of its depth."
---

Vision begins before any network: light, a lens, a sensor and noise decide what information reaches the model at all. From there the field has climbed from edges and descriptors to open-vocabulary recognition, dense prediction and full 3D reconstruction.

For an embodied agent, two threads matter most. The first is **3D**, because an agent acts in space, not in an image. The second is **robustness**, because a robot's camera gets blurred, blinded and knocked out of place, and the model must notice when that has happened.

<div class="bn-block">
  <span class="bn-label">🇧🇩 বাংলা</span>
  <p>Vision শুরু হয় network-এর আগেই — আলো, lens, sensor ও noise ঠিক করে দেয় কোন তথ্য আদৌ model-এ পৌঁছাবে। Embodied agent-এর জন্য দুটি বিষয় সবচেয়ে জরুরি: <strong>3D</strong>, কারণ agent ছবিতে নয়, স্থানে কাজ করে; এবং <strong>robustness</strong>, কারণ বাস্তবে ক্যামেরা ঝাপসা হয়, আলো বদলায়, আর model-কে সেটা বুঝতে হয়।</p>
</div>

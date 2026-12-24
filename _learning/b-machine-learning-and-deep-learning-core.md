---
layout: learning
part: B
title: "Part B. Machine learning and deep learning core"
description: "From empirical risk to transformers and self-supervised learning: how networks learn, generalise and scale."
icon: brain
viz:
  title: "A neural network learning, live"
  control: "Hidden units"
  caption: "A real two-layer network is training in your browser on the two spirals. The background colour is its current prediction, and the curve is its loss. Change the number of hidden units: with very few, no amount of training can bend the boundary far enough."
sections:
  B1: "What it means to learn from finite data. Bias and variance, generalisation bounds and the classical models that are still the right first baseline."
  B2: "Backpropagation, normalisation, residual connections and the main network families. The parts list from which every later architecture is assembled."
  B3: "Attention as soft, content-based lookup. Positional encodings, vision transformers, KV caching, and light-touch ways to steer a frozen model such as LoRA and FiLM."
  B4: "Learning useful features without labels: contrastive, masked, self-distilled and joint-embedding methods, and the constant threat of collapse, where every input maps to the same point."
  B5: "What changes when the model no longer fits on one GPU, and the habits that make results reproducible."
---

Deep learning rests on a simple bargain: choose a flexible function, choose a loss, and let gradients do the rest. The interesting questions are the ones that bargain hides. Why does a network with more parameters than data points generalise at all? Why do residual connections and normalisation make depth trainable? Why did attention displace almost everything else?

This part moves from classical learning theory to the architectures in use today, and then to representation learning, which is the bridge to world models: predicting masked or future content in a *learned feature space* is exactly the JEPA idea that Part J builds on.

<div class="bn-block">
  <span class="bn-label">🇧🇩 বাংলা</span>
  <p>Deep learning-এর মূল কথা সহজ: একটি নমনীয় function নাও, একটি loss ঠিক করো, বাকিটা gradient করবে। আসল প্রশ্নগুলো এর আড়ালে — এত parameter থাকার পরও network generalise করে কেন? residual connection ও normalisation গভীর network-কে কীভাবে trainable করে? representation learning অংশটিই world model-এর সেতু: pixel নয়, <em>শেখা feature space-এ</em> অনুপস্থিত অংশ অনুমান করাই JEPA-র মূল ধারণা।</p>
</div>

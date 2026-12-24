---
layout: learning
part: M
title: "Part M. Perceptual quality, utility and compression"
description: "When is an image good enough, and for whom? Quality metrics for people, machines and agents, plus compression."
icon: sliders
viz:
  title: "Quality, one coefficient at a time"
  control: "Quantisation"
  caption: "The left half is the original; the right half is rebuilt from quantised 8×8 cosine-transform blocks, the idea at the core of JPEG. Turn up the quantisation and watch blocks appear while PSNR falls and fewer coefficients survive. All values are computed live."
sections:
  M1: "How people judge images, and the metrics built to imitate them, from PSNR and SSIM to LPIPS and no-reference models."
  M2: "Quality defined by usefulness to a machine, a task or a specific agent, including the quality of frames a model has only imagined."
  M3: "Sending less while keeping what matters: classical and learned codecs, and coding intended for machines rather than eyes."
  M4: "Repairing an image before acting on it, and the cases where the repair does harm."
---

Image quality has traditionally meant "does it look right to a person?" An embodied agent asks something else: "can I still do my job with this?" An image can look poor and be perfectly usable for grasping, or look beautiful and hide the one edge that matters.

This part covers the human side thoroughly, because its methods are mature, and then follows the shift toward quality measured by **task and agent**. My longer review of [embodied image quality and active view selection]({{ '/blog/2026/embodied-iqa-active-view-selection-review/' | relative_url }}) goes deeper.

<div class="bn-block">
  <span class="bn-label">🇧🇩 বাংলা</span>
  <p>ছবির মান বলতে এতদিন বোঝাত «মানুষের চোখে ঠিক লাগছে কি না»। Embodied agent-এর প্রশ্ন আলাদা: «এই ছবি দিয়ে কি আমি আমার কাজটা করতে পারব?» দেখতে খারাপ ছবিও ধরার কাজে যথেষ্ট হতে পারে, আবার সুন্দর ছবিও আসল প্রান্তটি আড়াল করতে পারে। তাই মান মাপা উচিত <strong>কাজ ও agent</strong> অনুযায়ী।</p>
</div>

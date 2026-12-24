---
layout: learning
part: I
title: "Part I. Vision-language-action models"
description: "Models that go from pixels and instructions straight to robot actions: lineage, design axes, adaptation and robustness."
icon: hand
viz:
  title: "Action chunking: smooth or reactive?"
  control: "Chunk length"
  caption: "A policy tracks a moving target but only re-plans once per chunk, executing the rest of its predicted actions open-loop. Long chunks are smooth and cheap; they also react late. The error readout makes the trade-off visible."
sections:
  I1: "How we got here: RT-1 and RT-2, Open X-Embodiment, Octo, OpenVLA, the pi family and humanoid generalists."
  I2: "The choices that define a VLA: backbone, action head, tokeniser, chunk length, memory, and learning actions from video that has none."
  I3: "Making a general policy good at your task through fine-tuning, reinforcement learning, test-time selection and retrieval."
  I4: "What happens under shifted cameras, new lighting, odd phrasing and failing sensors, and how to measure it."
  I5: "Running a large model fast enough to control something that moves."
---

A vision-language-action model takes what a VLM knows and gives it hands. The recipe sounds simple: keep a pre-trained backbone, add an action head and train on robot demonstrations. The details decide everything: how actions are tokenised, how many are predicted at once, what is frozen, and how camera and proprioception inputs are combined.

The most important open problem is reliability. A policy can score highly on a benchmark and still collapse when the camera shifts by a few centimetres.

<div class="bn-block">
  <span class="bn-label">🇧🇩 বাংলা</span>
  <p>VLA model একটি VLM-এর জ্ঞানকে হাত দেয়: pre-trained backbone রাখো, action head যোগ করো, robot demonstration দিয়ে train করো। কিন্তু খুঁটিনাটিই সব ঠিক করে — action কীভাবে tokenise হচ্ছে, একবারে কতগুলো অনুমান হচ্ছে, কী frozen থাকছে। সবচেয়ে বড় খোলা প্রশ্ন নির্ভরযোগ্যতা: ক্যামেরা কয়েক সেন্টিমিটার সরলেই ভালো policy ভেঙে পড়তে পারে।</p>
</div>

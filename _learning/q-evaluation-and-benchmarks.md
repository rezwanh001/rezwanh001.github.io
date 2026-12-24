---
layout: learning
part: Q
title: "Part Q. Evaluation methodology and benchmarks"
description: "Finding out what is actually true: experimental design, benchmark construction, simulators and datasets."
icon: scale-balanced
viz:
  title: "How many trials are enough?"
  control: "Trials per policy"
  caption: "Two policies with a true success rate of 70% and 60% are tested over and over. The bars are 95% Wilson intervals on what you would report. With a handful of trials the intervals overlap and the worse policy often looks better; the counter shows how often that happens."
sections:
  Q1: "Controls, power, seeds and stating your hypothesis before you see the answer."
  Q2: "Building a test that stays valid: task design, labels, shortcuts, saturation and responsible release."
  Q3: "The simulators and datasets the field relies on, and what each is and is not good for."
---

A result is only as good as the experiment behind it. In robotics, where a trial can take minutes, it is tempting to run ten, report the percentage and move on. Ten trials cannot tell 60% from 80%.

This part is about not fooling yourself: enough trials, honest intervals, ablations that isolate one cause, and benchmarks that measure the skill they claim to rather than a shortcut around it.

<div class="bn-block">
  <span class="bn-label">🇧🇩 বাংলা</span>
  <p>ফলাফল ততটাই ভালো, যতটা ভালো তার পেছনের পরীক্ষা। Robotics-এ একটি trial কয়েক মিনিট নেয়, তাই দশটি চালিয়ে শতাংশ লেখার লোভ হয় — কিন্তু দশটি trial দিয়ে ৬০% ও ৮০%-এর পার্থক্য বোঝা যায় না। এই অংশের মূল কথা নিজেকে না ঠকানো: পর্যাপ্ত trial, সৎ interval, এবং এমন benchmark যা সত্যিই দাবিকৃত দক্ষতা মাপে।</p>
</div>

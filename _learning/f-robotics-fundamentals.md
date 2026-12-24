---
layout: learning
part: F
title: "Part F. Robotics fundamentals"
description: "Bodies in the world: kinematics, control, planning, sensing, manipulation and learning from demonstrations."
icon: robot
viz:
  title: "Inverse kinematics on a two-link arm"
  control: "Second link length"
  caption: "The arm solves for its joint angles so that its tip follows the target. Move your pointer (or finger) over the canvas to lead it. Near full stretch the arm approaches a singularity, where a small move of the tip needs a large move of the joints: the readout shows it."
sections:
  F1: "Where the hand is given the joints, which joints put the hand there, and how to push on the world without breaking it."
  F2: "Finding a collision-free path, smoothing it into a trajectory, and joining motion planning to the discrete steps of a task."
  F3: "What a robot can sense and how the signals are fused, including the choice of where to look next."
  F4: "Grasping, dexterity, moving bases and legs: the main families of physical skill and what makes each one hard."
  F5: "Collecting demonstrations, choosing an action representation and policy class, and evaluating on real hardware honestly."
---

A policy that outputs a perfect plan is useless if the arm cannot reach, the controller oscillates or the camera is miscalibrated. Robotics fundamentals are the layer between a learned model and the physical world, and they are where many impressive demos quietly do their hard work.

Two ideas from here run through the rest of the series: the split between **planning** (where should I go?) and **control** (how do I get there despite disturbances?), and the choice of **action representation**, which turns out to matter as much as the network that produces it.

<div class="bn-block">
  <span class="bn-label">🇧🇩 বাংলা</span>
  <p>নিখুঁত পরিকল্পনাও অর্থহীন, যদি হাত পৌঁছাতে না পারে, controller দুলতে থাকে, বা ক্যামেরার calibration ভুল হয়। এই অংশ শেখা model ও বাস্তব জগতের মাঝের স্তর। দুটি ধারণা বারবার ফিরে আসে: <strong>planning</strong> (কোথায় যাব?) বনাম <strong>control</strong> (বাধা সত্ত্বেও কীভাবে পৌঁছাব?), এবং <strong>action representation</strong>-এর পছন্দ।</p>
</div>

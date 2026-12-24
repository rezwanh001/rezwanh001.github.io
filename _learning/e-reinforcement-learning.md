---
layout: learning
part: E
title: "Part E. Sequential decision making and reinforcement learning"
description: "Acting to maximise reward over time: MDPs, value and policy methods, model-based RL, offline RL and alignment."
icon: chess-knight
viz:
  title: "Value spreading through a grid world"
  control: "Discount γ"
  caption: "Value iteration on a small maze, one Bellman backup per frame. Brightness is the value of a cell and arrows show the greedy policy; the agent follows it. Lower the discount factor and the goal’s influence fades before it reaches the far corners."
sections:
  E1: "Markov decision processes, Bellman equations and bandits. Partial observability and belief states appear here first, and never go away."
  E2: "Learning from trial and error without a model of the world: Q-learning and its deep descendants, policy gradients, PPO and SAC."
  E3: "Learning the dynamics and planning inside them. MPC, Dreamer, MuZero and TD-MPC, and what happens when a planner finds the flaws in its own model."
  E4: "Learning from data someone else collected: behaviour cloning, why small errors snowball, and how offline RL stays close to what it has seen."
  E5: "Optimising for what people prefer. RLHF, DPO and their relatives, and the ways a learned reward can be gamed."
  E6: "Skills, goals, fast adaptation, safety constraints, and getting from simulation to a real robot."
---

Reinforcement learning is the study of decisions whose consequences arrive later. The Bellman equation turns that delay into a recursion: the value of now is the reward you get plus the discounted value of where you end up. Almost everything in this part is a way of solving that recursion when the state space is too large, the dynamics are unknown, or experience is expensive.

The model-based chapter is the direct ancestor of Part J. A world model is only as good as the decisions it supports, and the ideas of *compounding error* and *model exploitation* introduced here explain most of the ways world models fail.

<div class="bn-block">
  <span class="bn-label">🇧🇩 বাংলা</span>
  <p>Reinforcement learning এমন সিদ্ধান্তের বিজ্ঞান, যার ফল পরে আসে। Bellman equation সেই বিলম্বকে একটি recursion-এ বদলে দেয়: এখনকার মূল্য = পাওয়া reward + পরের অবস্থার discounted মূল্য। Model-based RL অংশটি world model-এর সরাসরি পূর্বসূরি; <em>compounding error</em> ও <em>model exploitation</em> বুঝলে world model কেন ব্যর্থ হয় তার বেশিরভাগ বোঝা যায়।</p>
</div>

---
layout: post
title: "Why Reinforcement Learning Breaks on Small Language Models, and How We Kept It Stable"
description: "A plain summary of our IEEE SMC 2026 paper: three ways PPO training fails on 70–500M parameter models, the three fixes, and when the training is worth doing at all."
date: 2026-12-24 12:00:00-0500
tags: [reinforcement-learning, language-models, small-models, publications]
categories: research
giscus_comments: true
related_posts: false
---

Our paper **Towards Robust Reinforcement Learning for Small-Scale Language Model Agents** is now published in the proceedings of IEEE SMC 2026 (pp. 3932–3939), with Md. Milon Islam and Fakhri Karray. This is the short version.

## The question

Reinforcement learning from a reward model is a standard way to align large language models. For small ones, between 70 and 500 million parameters, it has a reputation for being unstable. We wanted to know whether the small size is really to blame, or whether something in the training setup goes wrong.

We trained fifteen combinations of model and text collection with Proximal Policy Optimization (PPO): five models from the Pythia and SmolLM2 families, each on stories, news articles and encyclopedia text.

{% include figure.liquid loading="lazy" path="assets/img/publication_preview/towards.png" class="img-fluid rounded z-depth-1" zoomable=true alt="Training pipeline in five stages: data curation, supervised fine-tuning, reward model, PPO optimisation with three safeguards, and evaluation" caption="The full pipeline. The three safeguards sit under the PPO stage." %}

## What goes wrong, and the fix

| Failure | What happens | What we did |
| --- | --- | --- |
| **Silent freezing** | In a standard PEFT/TRL setup the LoRA weights stop updating, with no error message. | Merge the fine-tuned adapter into the model, then attach a fresh one before PPO. |
| **Numerical overflow** | Importance ratios overflow in bfloat16 precision. | Use float32 for the PPO updates. |
| **Policy collapse** | Errors in the reward model push the policy into degenerate text. | Whiten the rewards, cap the importance ratio, and roll the weights back when a step goes bad. |

With these in place, all fifteen runs converged stably.

## When is it worth doing?

Stable training is not the same as useful training. Our results suggest that the gain from PPO depends less on the number of parameters than on two other things:

1. **A fluent starting model.** The fine-tuned model should already write well (perplexity below 20).
2. **An informative reward.** The reward model must be able to tell better text from worse.

When both hold, the model is preferred more often than its fine-tuned starting point. When either is missing, PPO adds little. We call this the *capacity-headroom hypothesis*. It fits our fifteen runs, and it still needs testing on other models and tasks.

## Read it and try it

- **Paper:** [IEEE Xplore](https://ieeexplore.ieee.org/abstract/document/11788461) · [arXiv (free)](https://arxiv.org/abs/2607.25091)
- **Code:** [github.com/rezwanh001/slm-rl-agents](https://github.com/rezwanh001/slm-rl-agents)
- **Models:** [SLM-RL-Agents on Hugging Face](https://huggingface.co/mr3haque/SLM-RL-Agents)

---
layout: learning
part: D
title: "Part D. Generative models"
description: "Learning to sample from data: VAEs, GANs and flows, then diffusion, flow matching and video generation."
icon: wand-magic-sparkles
viz:
  title: "Diffusion: noise becomes data"
  control: "Denoising steps"
  caption: "Hundreds of points start as pure Gaussian noise and follow the exact score of a spiral-shaped distribution back to the data. The slider sets the number of denoising steps: with only a few, the samples land in the wrong places, which is why fast samplers are a research topic."
sections:
  D1: "The main families and their trade-offs. The VAE and its ELBO deserve the most time: they reappear, almost unchanged, inside latent world models."
  D2: "Learning to reverse noise. Score matching, guidance, latent diffusion and flow matching, up to the hybrids that make long autoregressive video possible."
  D3: "From text-to-image to controllable video, and the uncomfortable question of how to score a generated video at all."
---

A generative model answers one question: given examples, how do I produce new ones from the same distribution? Each family makes a different trade. Autoregressive models have exact likelihoods but sample slowly; GANs sample in one step but train unstably; diffusion trains stably and pays for it in sampling steps.

This matters here because a modern world model is very often a generative model with an *action* added to the conditioning. Once you understand latent diffusion and flow matching, action-conditioned video prediction is a short step away.

<div class="bn-block">
  <span class="bn-label">🇧🇩 বাংলা</span>
  <p>Generative model একটি প্রশ্নের উত্তর দেয়: উদাহরণ দেওয়া থাকলে একই distribution থেকে নতুন নমুনা কীভাবে তৈরি করব? Autoregressive-এ likelihood নির্ভুল কিন্তু sampling ধীর; GAN এক ধাপে তৈরি করে কিন্তু training অস্থির; diffusion স্থিতিশীল, তবে অনেক ধাপ লাগে। আধুনিক world model প্রায়ই একটি generative model, যার শর্তে <em>action</em> যোগ করা হয়েছে।</p>
</div>

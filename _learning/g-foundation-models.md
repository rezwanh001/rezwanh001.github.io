---
layout: learning
part: G
title: "Part G. Foundation models: language and vision-language"
description: "Large language models and vision-language models: how they are trained, how they see, and where they fail."
icon: language
viz:
  title: "Choosing the next token"
  control: "Temperature"
  caption: "A language model turns scores into probabilities with a softmax, then samples. The scores here are fixed for illustration; the softmax, its entropy and the running sample counts are computed live. Raise the temperature and unlikely words start to appear."
sections:
  G1: "Pre-training, instruction tuning, in-context learning and reasoning, plus retrieval, tool calls and the problem of confident mistakes."
  G2: "Connecting pixels to words. Dual encoders, connector designs, grounding and pointing, and the blindness tests that show when language is doing all the work."
  G3: "Turning images, sound and action into tokens so that one model can both understand and generate them."
---

Foundation models changed the starting point of robotics research. Instead of training perception, language and planning from nothing, we begin with a model that already knows what a mug is and that it usually sits on a table. The price is that we also inherit its habits: confident errors, a preference for language priors over pixels, and weak spatial sense.

This part covers how these models are built and aligned, how vision is connected to language, and how to test whether a vision-language model is really looking at the image.

<div class="bn-block">
  <span class="bn-label">🇧🇩 বাংলা</span>
  <p>Foundation model robotics গবেষণার শুরুর বিন্দু বদলে দিয়েছে — model আগে থেকেই জানে mug কী এবং সেটি সাধারণত টেবিলে থাকে। কিন্তু তার বদভ্যাসও সঙ্গে আসে: আত্মবিশ্বাসী ভুল, ছবির চেয়ে ভাষার অনুমানে বেশি ভরসা, আর দুর্বল স্থানিক বোধ। তাই পরীক্ষা করা জরুরি — model কি সত্যিই ছবিটি দেখছে?</p>
</div>

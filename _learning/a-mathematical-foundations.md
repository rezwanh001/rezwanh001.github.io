---
layout: learning
part: A
title: "Part A. Mathematical foundations"
description: "The language everything else is written in: linear algebra, probability, optimisation, information theory, estimation and geometry."
icon: square-root-variable
viz:
  title: "Descent on a loss surface"
  control: "Step size"
  caption: "Two optimisers start from the same point on the same surface, using true gradients. Plain gradient descent zig-zags across the narrow valley; momentum builds speed along it. Click anywhere to choose a new start, and move the slider to see when the step size becomes unstable."
sections:
  A1: "Vectors, decompositions and matrix calculus. The singular value decomposition is the one to know by heart: it explains PCA, least squares, low-rank adapters and why some directions in a network matter more than others."
  A2: "How to reason when you are not certain. Bayes’ rule updates a belief, maximum likelihood fits a model, and Monte Carlo methods estimate what cannot be computed exactly."
  A3: "How models actually learn. From convexity and duality to momentum, Adam and min-max problems, with attention to why non-convex training works better than theory first suggested."
  A4: "Measuring information itself. KL divergence sits inside the VAE and the RSSM; rate-distortion theory tells you the least you must transmit to stay useful."
  A5: "Extracting state from noisy measurements over time. The Kalman filter and the particle filter are both special cases of one recursion: predict, then correct. World models learn that same recursion."
  A6: "Rotations, rigid motions and projection. This is the mathematics of where the camera is, where the gripper is, and how a 3D point lands on a pixel."
---

Every model in this series is a composition of a few mathematical ideas. A layer is a linear map, a prediction is a conditional distribution, training is optimisation, a representation is a compression, and a robot's pose is an element of a group. Learn these once and most papers become much easier to read, because the notation stops being the obstacle.

This part is deliberately first and deliberately broad. You do not need all of it before moving on: linear algebra, probability and optimisation carry most of the weight early, while information theory returns in full force once agents have to decide *what is worth sending*, and geometry returns the moment a camera moves.

<div class="bn-block">
  <span class="bn-label">🇧🇩 বাংলা</span>
  <p>এই পুরো ধারার ভিত্তি হলো গণিত। একটি layer মানে linear map, একটি prediction মানে conditional distribution, training মানে optimisation, আর representation মানে compression। শুরুতে linear algebra, probability ও optimisation সবচেয়ে বেশি কাজে লাগে; information theory ফিরে আসে যখন agent-কে ঠিক করতে হয় <em>কোন তথ্যটুকু পাঠানো দরকার</em>, আর geometry ফিরে আসে যখন ক্যামেরা নড়তে শুরু করে।</p>
</div>

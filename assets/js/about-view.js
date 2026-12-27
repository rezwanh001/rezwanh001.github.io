// The homepage figure: a robot looks for the view that its task needs.
(function () {
  var root = document.getElementById("view-demo");
  if (!root) return;
  var get = function (id) { return document.getElementById(id); };
  var NS = "http://www.w3.org/2000/svg", RAD = Math.PI / 180;
  var CX = 180, CY = 58, R = 142;
  var BEST = { grab: -35, read: 45 }; // the angle where each task sees best
  var HANDLE = -120, LABEL = 45; // where the handle and the label sit on the mug
  var still = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var task = "grab", angle = 70, manual = false, visible = false, waited = 0, last = 0, arcs = [];
  var range = get("vd-range"), buttons = root.querySelectorAll(".view-demo-task");

  function quality(a) { var d = (a - BEST[task]) / 30; return Math.exp(-0.5 * d * d); }
  function colour(q) { return "hsl(" + Math.round(q * 140) + ",68%,45%)"; }
  function point(a, r) { return [CX + r * Math.sin(a * RAD), CY + r * Math.cos(a * RAD)]; }

  for (var a = -75; a < 75; a += 5) {
    var p = point(a, R), q2 = point(a + 5, R), seg = document.createElementNS(NS, "path");
    seg.setAttribute("d", "M" + p + " A" + R + " " + R + " 0 0 0 " + q2);
    seg.setAttribute("fill", "none"); seg.setAttribute("stroke-width", "5"); seg.setAttribute("opacity", "0.75");
    get("vd-arc").appendChild(seg); arcs.push([seg, a + 2.5]);
  }
  function paintArc() { arcs.forEach(function (s) { s[0].setAttribute("stroke", colour(quality(s[1]))); }); }

  function draw() {
    var q = quality(angle), c = colour(q), pos = point(angle, R), side = 34;
    get("vd-robot").setAttribute("transform", "translate(" + pos + ")");
    var dx = Math.cos(angle * RAD) * side, dy = -Math.sin(angle * RAD) * side;
    get("vd-cone").setAttribute("d", "M" + pos + " L" + (CX + dx) + " " + (CY + dy) + " L" + (CX - dx) + " " + (CY - dy) + " Z");
    get("vd-cone").style.color = c;
    get("vd-blur-value").setAttribute("stdDeviation", ((1 - q) * 5).toFixed(2));
    var s = Math.sin((HANDLE - angle) * RAD), edge = CX + 40 * s, out = CX + 82 * s;
    get("vd-handle").setAttribute("d", "M" + edge + " 88 C" + out + " 82 " + out + " 144 " + edge + " 138");
    var turn = (LABEL - angle) * RAD, front = Math.cos(turn);
    get("vd-label").setAttribute("transform", "translate(" + (CX + 43 * Math.sin(turn)) + " 116) scale(" + Math.max(front, 0.02) + " 1)");
    get("vd-label").setAttribute("opacity", front > 0 ? 1 : 0);
    get("vd-fill").setAttribute("width", Math.max(9, 280 * q)); get("vd-fill").setAttribute("fill", c);
    get("vd-status").textContent = q > 0.93 ? (task === "grab" ? "Handle in view. Safe to grab." : "Label in view. Ready to read.") : q > 0.5 ? (manual ? "Better. A little further." : "Better. Keep moving.") : manual ? "Not enough to act. Try another angle." : "Not enough to act. Moving.";
    if (!manual) range.value = Math.round(angle);
  }
  function setTask(name) {
    task = name; waited = 0;
    for (var i = 0; i < buttons.length; i++) {
      var on = buttons[i].getAttribute("data-task") === name;
      buttons[i].classList.toggle("is-on", on); buttons[i].setAttribute("aria-pressed", on);
    }
    paintArc();
    if (still) angle = BEST[name];
    draw();
  }
  function tick(now) {
    if (!visible) { last = 0; return; }
    var dt = last ? Math.min(now - last, 200) / 1000 : 0; last = now;
    if (!manual) {
      var gap = BEST[task] - angle;
      if (Math.abs(gap) > 0.4) { angle += Math.max(-34, Math.min(34, gap * 1.6)) * dt; draw(); }
      else if ((waited += dt) > 3) setTask(task === "grab" ? "read" : "grab");
    }
    requestAnimationFrame(tick);
  }
  for (var i = 0; i < buttons.length; i++) buttons[i].addEventListener("click", function () { manual = false; waited = -4; var n = this.getAttribute("data-task"); setTask(n); waited = -4; });
  range.addEventListener("input", function () { manual = true; angle = +range.value; draw(); });

  setTask("grab");
  if (still) return;
  if (!window.IntersectionObserver) { visible = true; requestAnimationFrame(tick); return; }
  new IntersectionObserver(function (e) {
    var now = e[e.length - 1].isIntersecting;
    if (now && !visible) { visible = true; requestAnimationFrame(tick); }
    visible = now;
  }).observe(root);
})();

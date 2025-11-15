document.addEventListener("DOMContentLoaded", () => {
  const scrollTriggers = document.querySelectorAll("[data-scroll]");
  scrollTriggers.forEach((trigger) => {
    trigger.addEventListener("click", (event) => {
      event.preventDefault();
      const target = document.querySelector(trigger.dataset.scroll);
      target?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });

  const heroEls = {
    homeTeam: document.getElementById("homeTeam"),
    awayTeam: document.getElementById("awayTeam"),
    homeScore: document.getElementById("homeScore"),
    awayScore: document.getElementById("awayScore"),
    minute: document.getElementById("matchMinute"),
    moment: document.getElementById("heroMoment"),
  };

  const fixtureEls = {
    name: document.getElementById("fixtureName"),
    stage: document.getElementById("fixtureStage"),
    home: document.getElementById("fixtureHome"),
    away: document.getElementById("fixtureAway"),
    homeScore: document.getElementById("fixtureHomeScore"),
    awayScore: document.getElementById("fixtureAwayScore"),
    moment: document.getElementById("fixtureMoment"),
    timeline: document.getElementById("fixtureTimeline"),
    action: document.getElementById("nextFixture"),
  };

  const colorMap = {
    goal: "linear-gradient(90deg, var(--accent), var(--accent-strong))",
    card: "linear-gradient(90deg, #ffaf45, #ff7b39)",
    chance: "linear-gradient(90deg, #59b0ff, #4b7dff)",
  };

  const fixtures = [
    {
      name: "Newtonmore vs Kingussie",
      stage: "Mowi Premiership · 2nd Half",
      home: "Newtonmore",
      away: "Kingussie",
      homeScore: 2,
      awayScore: 1,
      minute: "52’",
      moment: "“MacPherson rockets one from 30 yards!”",
      timeline: [
        { type: "goal", intensity: 1 },
        { type: "chance", intensity: 0.65 },
        { type: "card", intensity: 0.4 },
        { type: "goal", intensity: 0.9 },
        { type: "chance", intensity: 0.55 },
        { type: "chance", intensity: 0.35 },
      ],
    },
    {
      name: "Caberfeidh vs Lovat",
      stage: "Premiership · 1st Half",
      home: "Caberfeidh",
      away: "Lovat",
      homeScore: 1,
      awayScore: 0,
      minute: "32’",
      moment: "“Grant drives low past the keeper.”",
      timeline: [
        { type: "chance", intensity: 0.45 },
        { type: "goal", intensity: 1 },
        { type: "chance", intensity: 0.35 },
        { type: "card", intensity: 0.3 },
        { type: "chance", intensity: 0.6 },
        { type: "chance", intensity: 0.4 },
      ],
    },
    {
      name: "Oban Camanachd vs Kyles Athletic",
      stage: "Balliemore Cup · Extra Time",
      home: "Oban",
      away: "Kyles",
      homeScore: 3,
      awayScore: 3,
      minute: "92’",
      moment: "“Campbell equalises with a looping backhand.”",
      timeline: [
        { type: "goal", intensity: 1 },
        { type: "goal", intensity: 0.95 },
        { type: "card", intensity: 0.5 },
        { type: "chance", intensity: 0.35 },
        { type: "goal", intensity: 0.8 },
        { type: "chance", intensity: 0.4 },
      ],
    },
  ];

  let fixtureIndex = 0;

  const renderHero = (fixture) => {
    if (!heroEls.homeTeam) return;
    heroEls.homeTeam.textContent = fixture.home;
    heroEls.awayTeam.textContent = fixture.away;
    heroEls.homeScore.textContent = fixture.homeScore;
    heroEls.awayScore.textContent = fixture.awayScore;
    heroEls.minute.textContent = fixture.minute;
    heroEls.moment.textContent = fixture.moment;
  };

  const renderFixture = (fixture) => {
    fixtureEls.name.textContent = fixture.name;
    fixtureEls.stage.textContent = fixture.stage;
    fixtureEls.home.textContent = fixture.home;
    fixtureEls.away.textContent = fixture.away;
    fixtureEls.homeScore.textContent = fixture.homeScore;
    fixtureEls.awayScore.textContent = fixture.awayScore;
    fixtureEls.moment.textContent = fixture.moment;

    fixtureEls.timeline.innerHTML = "";
    fixture.timeline.forEach((stop) => {
      const tick = document.createElement("div");
      tick.className = "live__tick";
      const span = document.createElement("span");
      span.style.background = colorMap[stop.type] ?? colorMap.chance;
      span.style.width = `${Math.min(1, Math.max(0.15, stop.intensity)) * 100}%`;
      tick.appendChild(span);
      fixtureEls.timeline.appendChild(tick);
    });
  };

  const showNextFixture = () => {
    fixtureIndex = (fixtureIndex + 1) % fixtures.length;
    const fixture = fixtures[fixtureIndex];
    renderFixture(fixture);
    renderHero(fixture);
  };

  fixtureEls.action?.addEventListener("click", () => {
    showNextFixture();
    resetFixtureInterval();
  });

  let fixtureInterval = setInterval(showNextFixture, 10000);
  const resetFixtureInterval = () => {
    clearInterval(fixtureInterval);
    fixtureInterval = setInterval(showNextFixture, 10000);
  };

  renderFixture(fixtures[fixtureIndex]);
  renderHero(fixtures[fixtureIndex]);

  const stories = Array.from(document.querySelectorAll(".story"));
  const dots = Array.from(document.querySelectorAll(".dot"));
  let storyIndex = 0;

  const setStory = (index) => {
    storyIndex = index;
    stories.forEach((story, idx) => {
      story.classList.toggle("is-active", idx === index);
    });
    dots.forEach((dot, idx) => {
      dot.classList.toggle("is-active", idx === index);
    });
  };

  dots.forEach((dot, idx) => {
    dot.addEventListener("click", () => {
      setStory(idx);
      resetStoryInterval();
    });
  });

  const rotateStory = () => {
    const next = (storyIndex + 1) % stories.length;
    setStory(next);
  };

  let storyInterval = setInterval(rotateStory, 7000);
  const resetStoryInterval = () => {
    clearInterval(storyInterval);
    storyInterval = setInterval(rotateStory, 7000);
  };

  setStory(0);

  const form = document.querySelector(".cta__form");
  if (form) {
    const submitBtn = form.querySelector("button[type='submit']");
    const originalLabel = submitBtn?.textContent ?? "Request Access";

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      submitBtn.disabled = true;
      submitBtn.textContent = "Request Sent ✓";
      setTimeout(() => {
        submitBtn.disabled = false;
        submitBtn.textContent = originalLabel;
        form.reset();
      }, 2000);
    });
  }

  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
});

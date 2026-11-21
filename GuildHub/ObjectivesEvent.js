const eventData = {
  clashfronts: {
    name: "Clashfronts",
    duration: "11/1 ~ 11/4",
    mapImage: "images/clashfronts-map.png",

    game: "3/4",
    round: "3/5",

    guilds: [
      {
        name: "Your Guild",
        icon: "images/guild-placeholder.png",
        basePoints: 120
      },
      {
        name: "Enemy Guild 1",
        icon: "images/guild-placeholder.png",
        basePoints: 100
      },
      {
        name: "Enemy Guild 2",
        icon: "images/guild-placeholder.png",
        basePoints: 85
      },
      {
        name: "Enemy Guild 3",
        icon: "images/guild-placeholder.png",
        basePoints: 70
      }
    ],

    contributions: [
      {
        name: "Player 1",
        points: 950
      },
      {
        name: "Player 2",
        points: 875
      },
      {
        name: "Player 3",
        points: 820
      },
      {
        name: "Player 4",
        points: 760
      }
    ]
  },

  "battle-drills": {
    name: "Battle Drills",
    duration: "11/9 ~ 11/10",
    mapImage: "images/battle-drills-map.png",

    bosses: [
      {
        name: "BOSS1",
        currentHealth: 7500,
        maxHealth: 10000
      },
      {
        name: "BOSS2",
        currentHealth: 4200,
        maxHealth: 12000
      },
      {
        name: "BOSS3",
        currentHealth: 1500,
        maxHealth: 15000
      }
    ],

    contributions: [
      {
        name: "Player 1",
        points: 950
      },
      {
        name: "Player 2",
        points: 875
      },
      {
        name: "Player 3",
        points: 820
      },
      {
        name: "Player 4",
        points: 760
      }
    ]
  },

  "guild-duel": {
    name: "Guild Duel",
    duration: "11/5 ~ 11/8",

    missions: [
      {
        name: "Mission 1",
        description: "WIP.",
        current: 5,
        target: 10
      },
      {
        name: "Mission 2",
        description: "WIP.",
        current: 320,
        target: 1000
      },
      {
        name: "Mission 3",
        description: "WIP.",
        current: 7200,
        target: 10000
      }
    ],

    recap: {
      gainedResource: "8,200 Crests",

      contributions: [
        {
          name: "Player One",
          points: 950
        },
        {
          name: "Player Two",
          points: 875
        },
        {
          name: "Player Three",
          points: 820
        }
      ]
    }
  }
};

function displayClashfronts(event) {
  const leftTitle = document.getElementById("left-panel-title");
  const leftContent = document.getElementById("left-content");

  const middleTitle = document.getElementById("middle-panel-title");
  const middleContent = document.getElementById("middle-content");

  const rightTitle = document.getElementById("right-panel-title");

  const eventLayout = document.getElementById("event-layout");
  const middlePanel = document.getElementById("middle-panel");

  middlePanel.style.display = "block";
  eventLayout.classList.remove("guild-duel-layout");

  leftTitle.textContent = "Map Layout";
  middleTitle.textContent = "Game Information";
  rightTitle.textContent = "Contribution";

  leftContent.innerHTML = `
    <img
      class="map-image"
      src="${event.mapImage}"
      alt="${event.name} map"
    >
  `;

  middleContent.innerHTML = `
    <div class="game-selector">
      <h2>Game</h2>
      <div id="game-buttons" class="selection-buttons"></div>
    </div>

    <div class="round-selector">
      <h2>Round</h2>
      <div id="round-buttons" class="selection-buttons"></div>
    </div>

    <div class="tally-section">
      <h2>Current Tally</h2>
      <div id="tally-board" class="tally-board"></div>
    </div>
  `;

  const gameButtons = document.getElementById("game-buttons");
  const roundButtons = document.getElementById("round-buttons");

  let selectedGame = 1;
  let selectedRound = 1;

  for (let game = 1; game <= 4; game++) {
    const button = document.createElement("button");
    button.className = "selection-button";

    if (game === selectedGame) {
      button.classList.add("selected");
    }

    button.textContent = `Game ${game}`;

    button.addEventListener("click", () => {
      selectedGame = game;

      updateSelectedButton(
        gameButtons,
        selectedGame,
        "Game"
      );

      displayTallyBoard(event, selectedGame, selectedRound);
    });

    gameButtons.appendChild(button);
  }

  for (let round = 1; round <= 5; round++) {
    const button = document.createElement("button");
    button.className = "selection-button";

    if (round === selectedRound) {
      button.classList.add("selected");
    }

    button.textContent = `Round ${round}`;

    button.addEventListener("click", () => {
      selectedRound = round;

      updateSelectedButton(
        roundButtons,
        selectedRound,
        "Round"
      );

      displayTallyBoard(event, selectedGame, selectedRound);
    });

    roundButtons.appendChild(button);
  }

  displayTallyBoard(event, selectedGame, selectedRound);

  displayContributions(event.contributions);
}

function updateSelectedButton(container, selectedNumber, type) {
  const buttons = container.querySelectorAll(".selection-button");

  buttons.forEach((button) => {
    const buttonNumber = Number(
      button.textContent.replace(type, "").trim()
    );

    button.classList.toggle(
      "selected",
      buttonNumber === selectedNumber
    );
  });
}

function displayTallyBoard(event, game, round) {
  const tallyBoard = document.getElementById("tally-board");

  tallyBoard.innerHTML = "";

  event.guilds.forEach((guild, index) => {
    const points =
      guild.basePoints +
      (game * 10) +
      (round * 5) +
      (index * 3);

    const tallyBlock = document.createElement("div");
    tallyBlock.className = "tally-block";

    tallyBlock.innerHTML = `
      <img
        class="tally-guild-icon"
        src="${guild.icon}"
        alt="${guild.name}"
      >

      <div class="tally-guild-info">
        <span>${guild.name}</span>
        <strong>${points} pts</strong>
      </div>
    `;

    tallyBoard.appendChild(tallyBlock);
  });
}

function displayBattleDrills(event) {
  const leftTitle = document.getElementById("left-panel-title");
  const leftContent = document.getElementById("left-content");

  const middleTitle = document.getElementById("middle-panel-title");
  const middleContent = document.getElementById("middle-content");

  const rightTitle = document.getElementById("right-panel-title");

  leftTitle.textContent = "Map Layout";
  middleTitle.textContent = "Bosses";
  rightTitle.textContent = "Contribution";

  leftContent.innerHTML = `
    <img
      class="map-image"
      src="${event.mapImage}"
      alt="${event.name} map"
    >
  `;

  middleContent.innerHTML = `
    <div id="boss-list" class="boss-list"></div>
  `;

  const bossList = document.getElementById("boss-list");

  event.bosses.forEach((boss) => {
    const healthPercentage =
      (boss.currentHealth / boss.maxHealth) * 100;

    const bossCard = document.createElement("div");
    bossCard.className = "boss-card";

    bossCard.innerHTML = `
      <div class="boss-header">
        <strong>${boss.name}</strong>
        <span>
          ${boss.currentHealth.toLocaleString()} /
          ${boss.maxHealth.toLocaleString()} HP
        </span>
      </div>

      <div class="boss-health-bar">
        <div
          class="boss-health-fill"
          style="width: ${healthPercentage}%">
        </div>
      </div>

      <p>${Math.round(healthPercentage)}% remaining</p>
    `;

    bossList.appendChild(bossCard);
  });

  displayContributions(event.contributions);
}

function displayContributions(contributions) {
  const rightContent = document.getElementById("right-content");

  rightContent.innerHTML = "";

  contributions.forEach((player) => {
    const playerRow = document.createElement("div");
    playerRow.className = "contribution-row";

    playerRow.innerHTML = `
      <span class="contributor-name">${player.name}</span>
      <strong>${player.points} pts</strong>
    `;

    rightContent.appendChild(playerRow);
  });
}

function displayGuildDuel(event) {
  const eventLayout = document.getElementById("event-layout");
  const middlePanel = document.getElementById("middle-panel");

  middlePanel.style.display = "none";
  eventLayout.classList.add("guild-duel-layout");

  const leftTitle = document.getElementById("left-panel-title");
  const leftContent = document.getElementById("left-content");

  const rightTitle = document.getElementById("right-panel-title");
  const rightContent = document.getElementById("right-content");

  leftTitle.textContent = "Mission List";
  rightTitle.textContent = "Last Recap";

  leftContent.innerHTML = "";

  event.missions.forEach((mission) => {
    const progressPercentage =
      (mission.current / mission.target) * 100;

    const missionCard = document.createElement("div");
    missionCard.className = "mission-card";

    missionCard.innerHTML = `
      <h3>${mission.name}</h3>
      <p>${mission.description}</p>

      <div class="mission-progress-bar">
        <div
          class="mission-progress-fill"
          style="width: ${progressPercentage}%">
        </div>
      </div>

      <span class="mission-progress-text">
        ${mission.current.toLocaleString()} /
        ${mission.target.toLocaleString()}
      </span>
    `;

    leftContent.appendChild(missionCard);
  });

  rightContent.innerHTML = `
    <div class="recap-resource">
      <span>Gained Resource</span>
      <strong>${event.recap.gainedResource}</strong>
    </div>

    <h3 class="recap-heading">Contribution</h3>

    <div id="duel-contribution-list"></div>
  `;

  const contributionList =
    document.getElementById("duel-contribution-list");

  event.recap.contributions.forEach((player) => {
    const contributionRow = document.createElement("div");
    contributionRow.className = "contribution-row";

    contributionRow.innerHTML = `
      <span>${player.name}</span>
      <strong>${player.points} pts</strong>
    `;

    contributionList.appendChild(contributionRow);
  });
}

function displayEventPage() {
  const parameters = new URLSearchParams(window.location.search);
  const eventId = parameters.get("event");
  const selectedEvent = eventData[eventId];

  if (!selectedEvent) {
    document.getElementById("event-title").textContent =
      "Event Not Found";

    return;
  }

  document.getElementById("event-title").textContent =
    selectedEvent.name;

  document.getElementById("event-duration").textContent =
    selectedEvent.duration;

  if (eventId === "clashfronts") {
    displayClashfronts(selectedEvent);
  }

  if (eventId === "battle-drills") {
    displayBattleDrills(selectedEvent);
  }

  if (eventId === "guild-duel") {
    displayGuildDuel(selectedEvent);
  }
}

displayEventPage();
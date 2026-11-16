const members = Array.from({ length: 30 }, (_, index) => {
  const number = index + 1;

  return {
    name: `Player ${number}`,
    image: "images/player-placeholder.png",
    role: number === 1 ? "Officer" : "Member",
    activePoints: 1000 - index * 20,
    level: 30 - Math.floor(index / 3)
  };
});

function displayMembers() {
  const membersGrid = document.getElementById("members-grid");

  members.forEach((member) => {
    const memberCard = document.createElement("div");
    memberCard.className = "member-card";

    memberCard.innerHTML = `
      <img
        class="member-image"
        src="${member.image}"
        alt="${member.name}"
      >

      <div class="member-info">
        <div class="member-name">${member.name}</div>
        <div class="member-role">${member.role}</div>
        <div class="member-points">
          Active Points: ${member.activePoints}
        </div>
      </div>

      <span class="member-level">
        Uninon Campaign Progress ${member.level}
      </span>
    `;

    membersGrid.appendChild(memberCard);
  });
}

displayMembers();
let members = [];
let editingMemberId = null;

async function loadMembers() {
  try {
    const response = await fetch("/api/members");

    if (!response.ok) {
      throw new Error("Could not load members");
    }

    members = await response.json();

    displayMembers();
  } catch (error) {
    console.error("Error loading members:", error);
  }
}

function displayMembers() {
  const membersGrid = document.getElementById("members-grid");

  membersGrid.innerHTML = "";

  members.forEach((member) => {
    const memberCard = document.createElement("div");
    memberCard.className = "member-card";

    const formattedRole =
      member.role.charAt(0).toUpperCase() + member.role.slice(1);

    memberCard.innerHTML = `
      <img
        class="member-image"
        src="/static/images/player-placeholder.png"
        alt="${member.name}"
      >

      <div class="member-info">
        <div class="member-name">
          ${member.name}
        </div>

        <div class="member-username">
          ${member.username}
        </div>

        <div class="member-role">
          ${formattedRole}
        </div>

        <div class="member-points">
          ${member.server || "Server not set"}
        </div>
      </div>

      <div class="member-actions">

        <span class="member-level ${member.status === "inactive" ? "member-inactive" : ""}">
          ${member.status}
        </span>

        <button
          class="event-action-button edit-event-button"
          onclick="editMember(${member.id})">
          Edit
        </button>

        <button
          class="event-action-button delete-event-button"
          onclick="deleteMember(${member.id})">
          Delete
        </button>

      </div>
    `;

    membersGrid.appendChild(memberCard);
  });
}

function openMemberModal() {
  editingMemberId = null;

  document.getElementById("member-modal-title").textContent =
    "Add Member";

  document.getElementById("member-username").value = "";
  document.getElementById("member-name").value = "";
  document.getElementById("member-server").value = "";
  document.getElementById("member-role").value = "member";
  document.getElementById("member-status").value = "active";

  document
    .getElementById("member-modal")
    .classList.add("open");
}

function closeMemberModal() {
  document
    .getElementById("member-modal")
    .classList.remove("open");

  editingMemberId = null;
}

function editMember(memberId) {
  const member = members.find(
    (item) => Number(item.id) === Number(memberId)
  );

  if (!member) {
    return;
  }

  editingMemberId = memberId;

  document.getElementById("member-modal-title").textContent =
    "Edit Member";

  document.getElementById("member-username").value =
    member.username || "";

  document.getElementById("member-name").value =
    member.name || "";

  document.getElementById("member-server").value =
    member.server || "";

  document.getElementById("member-role").value =
    member.role || "member";

  document.getElementById("member-status").value =
    member.status || "active";

  document
    .getElementById("member-modal")
    .classList.add("open");
}

document
  .getElementById("member-form")
  .addEventListener("submit", async function (event) {
    event.preventDefault();

    const memberData = {
      username: document.getElementById("member-username").value,
      name: document.getElementById("member-name").value,
      server: document.getElementById("member-server").value,
      role: document.getElementById("member-role").value,
      status: document.getElementById("member-status").value
    };

    const url = editingMemberId
      ? `/api/members/${editingMemberId}`
      : "/api/members";

    const method = editingMemberId ? "PUT" : "POST";

    try {
      const response = await fetch(url, {
        method: method,
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(memberData)
      });

      const result = await response.json();

      if (!response.ok) {
        alert(result.error || "Could not save member.");
        return;
      }

      closeMemberModal();
      await loadMembers();

    } catch (error) {
      console.error("Error saving member:", error);
      alert("Could not save member.");
    }
  });

  async function deleteMember(memberId) {
  const confirmed = confirm(
    "Are you sure you want to delete this member?"
  );

  if (!confirmed) {
    return;
  }

  try {
    const response = await fetch(
      `/api/members/${memberId}`,
      {
        method: "DELETE"
      }
    );

    const result = await response.json();

    if (!response.ok) {
      alert(result.error || "Could not delete member.");
      return;
    }

    await loadMembers();

  } catch (error) {
    console.error("Error deleting member:", error);
    alert("Could not delete member.");
  }
}

loadMembers();
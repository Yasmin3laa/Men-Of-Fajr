document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("participant-form");
  const nameInput = document.getElementById("participant-name");
  const daysInput = document.getElementById("participant-days");
  const tableBody = document.getElementById("leaderboard-body");

  // Load participants
  let participants = JSON.parse(localStorage.getItem("fajrParticipants")) || [];

  // Give old participants IDs
  participants.forEach((participant) => {
    if (!participant.id) {
      participant.id = Date.now() + Math.random();
    }
  });

  // Save participants
  function saveParticipants() {
    localStorage.setItem("fajrParticipants", JSON.stringify(participants));
  }

  // Display participants
  function displayParticipants() {
    tableBody.innerHTML = "";

    participants.sort((a, b) => b.points - a.points);

    if (participants.length === 0) {
      tableBody.innerHTML = `
        <tr>
          <td colspan="6">لا يوجد مشاركون حتى الآن.</td>
        </tr>
      ;`;
      return;
    }

    participants.forEach((participant, index) => {
      const row = document.createElement("tr");

      // Ranking
      let rank = index + 1;

      if (index > 0 && participant.points === participants[index - 1].points) {
        rank = index;
      }

      // Medal
      let medal = rank;

      if (rank === 1) {
        medal = "🥇";
        row.classList.add("first-place");
      } else if (rank === 2) {
        medal = "🥈";
        row.classList.add("second-place");
      } else if (rank === 3) {
        medal = "🥉";
        row.classList.add("third-place");
      }

      // Name
      const nameCell = document.createElement("td");
      nameCell.textContent = participant.name;

      // Rank
      const rankCell = document.createElement("td");
      rankCell.textContent = medal;

      // Days
      const daysCell = document.createElement("td");
      daysCell.textContent = participant.days;

      // Points
      const pointsCell = document.createElement("td");
      pointsCell.textContent = participant.points;

      // Progress
      const progressCell = document.createElement("td");

      const progress = (participant.days / 40) * 100;

      progressCell.innerHTML = `
        <div class="progress-container">
          <div class="progress-bar" style="width: ${progress}%"></div>
        </div>
        <small>${progress}%</small>
      ;`;

      // Delete button
      const actionCell = document.createElement("td");

      const deleteButton = document.createElement("button");
      deleteButton.textContent = "حذف";
      deleteButton.classList.add("delete-btn");

      deleteButton.addEventListener("click", () => {
        deleteParticipant(participant.id);
      });

      actionCell.appendChild(deleteButton);

      // Add cells
      row.appendChild(rankCell);
      row.appendChild(nameCell);
      row.appendChild(daysCell);
      row.appendChild(pointsCell);
      row.appendChild(progressCell);
      row.appendChild(actionCell);

      tableBody.appendChild(row);

      // Congratulations
      if (participant.days === 40) {
        const messageRow = document.createElement("tr");

        messageRow.innerHTML = ` 
          <td colspan="6" class="congratulations">
            🎉 مبروك ${participant.name}! أكملت تحدي الأربعين يومًا.
          </td>
        ;`;

        tableBody.appendChild(messageRow);
      }
    });
  }

  // Add participant
  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = nameInput.value.trim();
    const days = Number(daysInput.value);

    if (name === "") {
      alert("من فضلك أدخل اسم المشارك.");
      return;
    }

    if (!Number.isInteger(days) || days < 0 || days > 40) {
      alert("عدد الأيام يجب أن يكون من 0 إلى 40.");
      return;
    }

    const newParticipant = {
      id: Date.now() + Math.random(),
      name: name,
      days: days,
      points: days,
    };

    participants.push(newParticipant);
    saveParticipants();
    displayParticipants();

    form.reset();
  });

  // Delete participant
  function deleteParticipant(id) {
    const confirmDelete = confirm("هل تريد حذف هذا المشارك؟");

    if (confirmDelete) {
      participants = participants.filter(
        (participant) => participant.id !== id,
      );

      saveParticipants();
      displayParticipants();
    }
  }

  // Display saved participants
  saveParticipants();
  displayParticipants();
});

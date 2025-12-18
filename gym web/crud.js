let workouts = JSON.parse(localStorage.getItem("workouts")) || [];
let editIndex = -1;

// LOAD DATA
function loadData() {
  const tbody = document.getElementById("tableBody");
  tbody.innerHTML = "";

  workouts.forEach((item, index) => {
    tbody.innerHTML += `
      <tr>
        <td>${item.activity}</td>
        <td>${item.duration} min</td>
        <td>
          <button onclick="editData(${index})">Edit</button>
          <button onclick="deleteData(${index})">Delete</button>
        </td>
      </tr>
    `;
  });
}

// ADD / UPDATE
function addData() {
  const activity = document.getElementById("activity").value;
  const duration = document.getElementById("duration").value;

  if (!activity || !duration) {
    alert("Data tidak boleh kosong!");
    return;
  }

  if (editIndex === -1) {
    workouts.push({ activity, duration });
  } else {
    workouts[editIndex] = { activity, duration };
    editIndex = -1;
  }

  localStorage.setItem("workouts", JSON.stringify(workouts));
  document.getElementById("activity").value = "";
  document.getElementById("duration").value = "";
  loadData();
}

// EDIT
function editData(index) {
  document.getElementById("activity").value = workouts[index].activity;
  document.getElementById("duration").value = workouts[index].duration;
  editIndex = index;
}

// DELETE
function deleteData(index) {
  if (confirm("Yakin hapus data?")) {
    workouts.splice(index, 1);
    localStorage.setItem("workouts", JSON.stringify(workouts));
    loadData();
  }
}

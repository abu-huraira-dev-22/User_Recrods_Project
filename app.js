let users = [];
let currentPage = 1;
let limit = 5;

async function fetchUsers() {
  const res = await fetch(`http://localhost:5000/api/v1/users?limit${limit}`);
  const data = await res.json();
  users = data;
renderUsers()
}

// Render users
function renderUsers() {
  const table = document.getElementById("userTable");
  table.innerHTML = "";

  let filteredUsers = applyFilters();

  const start = (currentPage - 1) * limit;
  const paginatedUsers = filteredUsers.slice(start, start + limit);

  paginatedUsers.forEach((user) => {
    const row = `
      <tr>
        <td>${user.userName}</td>
        <td>${user.email}</td>
        <td>${user.age}</td>
      </tr>
    `;
    table.innerHTML += row;
  });

  document.getElementById("pageNumber").innerText = currentPage;
}

// Search + Filter logic
function applyFilters() {
  const search = document.getElementById("searchInput").value.toLowerCase();
  const ageFilter = document.getElementById("ageFilter").value;

  let filtered = users.data.filter((user) =>
    user.userName.toLowerCase().includes(search),
  );

  if (ageFilter) {
    filtered = filtered.filter((user) => user.age >= ageFilter);
  }

  return filtered;
}

// Sorting
let ascending = true;
document.getElementById("sortAge").addEventListener("click", () => {
  users.data.sort((a, b) => (ascending ? a.age - b.age : b.age - a.age));
  ascending = !ascending;
  renderUsers();
});

// Pagination
document.getElementById("nextBtn").addEventListener("click", () => {
  currentPage++;
  renderUsers();
});

document.getElementById("prevBtn").addEventListener("click", () => {
  if (currentPage > 1) currentPage--;
  renderUsers();
});

// Search input
document.getElementById("searchInput").addEventListener("input", () => {
  currentPage = 1;
  renderUsers();
});

// Age filter
document.getElementById("ageFilter").addEventListener("change", () => {
  currentPage = 1;
  renderUsers();
});

fetchUsers();

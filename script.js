// Fetch user data from JSONPlaceholder API
document.getElementById("fetchBtn").addEventListener("click", () => {
  const userContainer = document.getElementById("userContainer");
  userContainer.innerHTML = "<p>Loading data...</p>";

  fetch("https://jsonplaceholder.typicode.com/users")
    .then(response => {
      if (!response.ok) {
        throw new Error("Network response was not ok");
      }
      return response.json();
    })
    .then(users => {
      userContainer.innerHTML = ""; // Clear loading text

      users.forEach(user => {
        const card = document.createElement("div");
        card.classList.add("user-card");

        card.innerHTML = `
          <h3>${user.name}</h3>
          <p><b>Username:</b> ${user.username}</p>
          <p><b>Email:</b> ${user.email}</p>
          <p><b>Phone:</b> ${user.phone}</p>
          <p><b>Website:</b> <a href="http://${user.website}" target="_blank">${user.website}</a></p>
          <p><b>City:</b> ${user.address.city}</p>
        `;

        userContainer.appendChild(card);
      });
    })
    .catch(error => {
      userContainer.innerHTML = `<p style="color: red;">Error fetching data: ${error.message}</p>`;
    });
});

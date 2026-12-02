// Q6. Fetch user details and display the user's name
fetch("https://jsonplaceholder.typicode.com/users/1")
  .then(response => {
    if (!response.ok) throw new Error(`HTTP error: ${response.status}`);
    return response.json();
  })
  .then(data => console.log(data.name))
  .catch(error => console.error("Error fetching user:", error.message));

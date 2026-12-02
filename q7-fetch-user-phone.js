// Q7. Fetch user details and display the user's phone number
fetch("https://jsonplaceholder.typicode.com/users/3")
  .then(response => {
    if (!response.ok) throw new Error(`HTTP error: ${response.status}`);
    return response.json();
  })
  .then(data => console.log(data.phone))
  .catch(error => console.error("Error fetching user:", error.message));

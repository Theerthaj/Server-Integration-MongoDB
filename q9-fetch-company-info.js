// Q9. Fetch user details and display company name and website
fetch("https://jsonplaceholder.typicode.com/users/4")
  .then(response => {
    if (!response.ok) throw new Error(`HTTP error: ${response.status}`);
    return response.json();
  })
  .then(data => {
    console.log(data.company.name);
    console.log(data.website);
  })
  .catch(error => console.error("Error fetching company information:", error.message));

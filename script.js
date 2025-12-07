async function loadResults() {
    const response = await fetch("results.json");
    const data = await response.json();

    document.getElementById("lunch").innerText = data.lunch;
    document.getElementById("tea").innerText = data.tea;
    document.getElementById("date").innerText = "Updated: " + data.date;
}

loadResults();

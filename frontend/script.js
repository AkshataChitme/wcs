const users = [
    { username: "admin", password: "admin123", role: "admin" },
    { username: "customer1", password: "customer123", role: "customer" },
    { username: "customer2", password: "password456", role: "customer" },
  ];
  
document.getElementById("login-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;
    const role = document.getElementById("role").value;

    const response = await fetch("/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password, role }),
    });

    if (response.ok) {
        const data = await response.json();
        window.location.href = role === "customer" ? "customer.html" : "admin.html";
    } else {
        alert("Invalid credentials!");
    }
});

document.getElementById("waste-form")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const name = document.getElementById("name").value;
    const phone = document.getElementById("phone").value;
    const wasteAmount = document.getElementById("waste-amount").value;
    const wasteType = document.getElementById("waste-type").value;
    const address = document.getElementById("address").value;

    const response = await fetch("/submit-request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, phone, wasteAmount, wasteType, address }),
    });

    if (response.ok) {
        alert("Request submitted!");
    } else {
        alert("Failed to submit request.");
    }
});

if (window.location.pathname === "/admin.html") {
    fetch("/requests")
        .then(res => res.json())
        .then(data => {
            const container = document.getElementById("requests-container");
            data.forEach(request => {
                const div = document.createElement("div");
                div.innerHTML = `<p><strong>${request.name}</strong> (${request.wasteType}, ${request.wasteAmount}kg) - ${request.address}</p>`;
                container.appendChild(div);
            });
        });
}

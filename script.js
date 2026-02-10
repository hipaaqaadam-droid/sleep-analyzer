// Array to store all sleep records entered by the user
let sleepRecords = [];

// List of valid day names (used for validation)
const validDays = [
    "monday", "tuesday", "wednesday",
    "thursday", "friday", "saturday", "sunday"
];

// Getting references to HTML elements
const sleepForm = document.getElementById("sleepForm");
const dayInput = document.getElementById("day");
const sleepTimeInput = document.getElementById("sleepTime");
const wakeTimeInput = document.getElementById("wakeTime");
const wakeCountInput = document.getElementById("wakeCount");
const sleepList = document.getElementById("sleepList");
const message = document.getElementById("message");

// Prevents form refresh and calls addSleepRecord() on submit
sleepForm.addEventListener("submit", function (e) {
    e.preventDefault();
    addSleepRecord();
});

// Calculates total sleep hours based on sleep and wake time
function calculateSleepHours(sleepTime, wakeTime) {
    // Create Date objects using a fixed date
    let sleep = new Date(`1970-01-01T${sleepTime}`);
    let wake = new Date(`1970-01-01T${wakeTime}`);

    // If wake time is earlier than sleep time, assume next day
    if (wake <= sleep) wake.setDate(wake.getDate() + 1);

    // Convert milliseconds to hours
    return (wake - sleep) / (1000 * 60 * 60);
}

// Adds a new sleep record after validation
function addSleepRecord() {
    // Clear previous message
    message.textContent = "";

    // Normalize day input
    const dayValue = dayInput.value.trim().toLowerCase();

    // Validate day length
    if (dayValue.length < 3) {
        message.textContent = "Day name must be at least 3 characters!";
        return;
    }

    // Validate correct day name
    if (!validDays.includes(dayValue)) {
        message.textContent = "Enter a valid day (Monday to Sunday only).";
        return;
    }

    // Ensure all fields are filled
    if (!sleepTimeInput.value || !wakeTimeInput.value || wakeCountInput.value === "") {
        message.textContent = "All fields are required!";
        return;
    }

    // Convert wake count to number
    const wakeCount = Number(wakeCountInput.value);

    // Validate wake count
    if (wakeCount < 0) {
        message.textContent = "Wake count cannot be negative!";
        return;
    }

    // Calculate sleep hours and round to one decimal
    const sleepHours = calculateSleepHours(
        sleepTimeInput.value,
        wakeTimeInput.value
    ).toFixed(1);

    // Store sleep record in array
    sleepRecords.push({
        day: dayValue.charAt(0).toUpperCase() + dayValue.slice(1),
        sleepHours,
        wakeCount
    });

    // Clear input fields after submission
    dayInput.value = "";
    sleepTimeInput.value = "";
    wakeTimeInput.value = "";
    wakeCountInput.value = "";

    // Update the displayed list
    displaySleepRecords();
}

// Displays all sleep records on the page
function displaySleepRecords() {
    // Clear existing list
    sleepList.innerHTML = "";

    // Loop through each sleep record
    sleepRecords.forEach((record, index) => {
        let status, advice, color;

        // Determine sleep quality based on hours and wake count
        if (record.sleepHours >= 7 && record.wakeCount <= 1) {
            status = "Good Sleep 😴";
            advice = "Your sleep is healthy. Keep it up!";
            color = "#28a745";
        } else if (record.sleepHours >= 5) {
            status = "Average Sleep ⚠️";
            advice = "Try sleeping earlier and avoid disturbances.";
            color = "#f0ad4e";
        } else {
            status = "Poor Sleep 🚨";
            advice = "Improve your sleep routine for better health.";
            color = "#d9534f";
        }

        // Create list item for each record
        const li = document.createElement("li");
        li.className = "sleep-item";

        // Insert sleep record content
        li.innerHTML = `
            <div>
                <strong>${record.day}</strong><br>
                <small>Sleep: ${record.sleepHours}h | Woke up: ${record.wakeCount}</small><br>
                <strong style="color:${color}">${status}</strong><br>
                <em>${advice}</em>
            </div>
            <button class="delete-btn" onclick="deleteRecord(${index})">Delete</button>
        `;

        // Add record to the list
        sleepList.appendChild(li);
    });
}

// Deletes a sleep record by index
function deleteRecord(index) {
    // Remove record from array
    sleepRecords.splice(index, 1);

    // Refresh the displayed list
    displaySleepRecords();
}

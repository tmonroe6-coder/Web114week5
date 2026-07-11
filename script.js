/* Tierney Monroe July 11, 2026 */
// Global variables
let entryCount = 0;
let totalGas = 0;
// Ask the user for their name
let username = prompt("Enter your name:");
// Check if the user cancelled
if (username === null) {
    alert("You cancelled the name prompt.");
}
// Check if the name is empty
else if (username.trim() === "") {
    alert("You must type a name.");
}
// Continue the program
else {
    // Calculate the average gas bill
    let average = calcGasAvg();
    // Check if the user cancelled while entering gas totals
    if (average === null) {
        alert("You cancelled entering gas totals.");
    }
    else {
        // Display the gas total or average
        if (entryCount === 0) {
            alert("No gas totals were entered.");
        }
        else if (entryCount === 1) {
            alert(`${username}'s gas total is $${totalGas.toFixed(2)}.`);
        }
        else {
            alert(`${username}'s average weekly gas bill is $${average.toFixed(2)}.`);
        }
        // Display how many entries were entered
        if (entryCount === 0) {
            alert("No gas totals were entered.");
        }
        else if (entryCount === 1) {
            alert("You entered 1 gas total.");
        }
        else {
            alert(`You entered ${entryCount} gas totals.`);
        }
    }
}
// Function to calculate the average gas bill
function calcGasAvg() {
    // Ask for the first week's gas total
    let weeklyGas = prompt("Enter your first week's gas total. Enter -1 when done.");
    // Stop if the user clicks Cancel
    if (weeklyGas === null) {
        return null;
    }
    // Convert the input to a number
    weeklyGas = Number(weeklyGas);
    // Keep asking until the user enters -1
    while (weeklyGas !== -1) {
        // Check for invalid input
        if (isNaN(weeklyGas)) {
            alert("Please enter a valid number.");
            weeklyGas = prompt("Enter your first week's gas total. Enter -1 when done.");
            if (weeklyGas === null) {
                return null;
            }
            weeklyGas = Number(weeklyGas);
            continue;
        }
        // Add the gas total and count the entry
        totalGas += weeklyGas;
        entryCount++;
        // Ask for the next week's gas total
        weeklyGas = prompt("Enter your next week's gas total. Enter -1 when done.");
        if (weeklyGas === null) {
            return null;
        }
        weeklyGas = Number(weeklyGas);
    }
    // Return the average gas bill
    if (entryCount > 0) {
        return totalGas / entryCount;
    }
    return 0;
}
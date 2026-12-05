
function showDetails(carName) {
    alert("You selected: " + carName +
          "\nWelcome to CAR MEGA ZONE!");
}

function contactUs() {
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;

    if (name === "" || email === "") {
        alert("Please fill all the fields!");
    } else {
        alert("Thank you " + name +
              "! Your details have been received.");
    }
}

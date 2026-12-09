const buttons = document.querySelectorAll(".skill-card button");

buttons.forEach(function(button) {

    button.addEventListener("click", function() {

        const skillName = this.parentElement.querySelector("h2").textContent;

        alert("You selected " + skillName + ". Happy Learning!");

    });

});
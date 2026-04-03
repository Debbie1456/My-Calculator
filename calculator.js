const screen = document.getElementById("display");
const buttons = document.querySelectorAll(".buttons button");
const container = document.getElementById("container");
let isPurple = false;

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    const value = button.dataset.value;
    const action = button.dataset.action;

    //clearing screen
    if (action === "clear") {
      screen.value = "";
    }
    //deleting
    else if (action === "delete") {
      screen.value = screen.value.slice(0, -1);
    }

    //calculating
    else if (action === "calculate") {
      try {
        screen.value = eval(screen.value) || "";
      } catch (error) {
        screen.value = "Error";
      }
    }

    if (value) {
      screen.value += value;
    }

    //changing the theme
    if (action === "change-color") {
      if (isPurple) {
        container.style.backgroundColor = "";
        isPurple = false;
      } else {
        container.style.backgroundColor = "purple";
        isPurple = true;
      }
    }
  });
});

const display = document.getElementById("display");

const buttons = document.querySelectorAll("button");

let expression = "";

for (let i = 0; i < buttons.length; i++) {

    buttons[i].addEventListener("click", function () {

        let value = this.innerText;

        if (value === "C") {

            expression = "";
            display.value = "";

        }

        else if (value === "DEL") {

            expression = expression.slice(0, -1);
            display.value = expression;

        }

        else if (value === "=") {

            if (expression === "") {

                display.value = "";

            }

            else {

                try {

                    expression = eval(expression).toString();
                    display.value = expression;

                }

                catch {

                    display.value = "Error";
                    expression = "";

                }

            }

        }

        else {

            expression += value;
            display.value = expression;

        }

    });

}
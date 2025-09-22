function reverseString() {
    const inputString = document.getElementById("inputString").value;
    const result = document.getElementById("result");

    if (inputString === "") {
        result.textContent = "Please enter a string.";
        result.style.color = "red";
    } else {
        const reversed = inputString.split("").reverse().join("");
        result.textContent = `Reversed String: ${reversed}`;
        result.style.color = "green";
    }
}

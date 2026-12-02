// BUTTON CLICK ANIMATION

const buttons = document.querySelectorAll(
    "button, .orange-btn, .white-btn"
);

buttons.forEach(function (button) {
    button.addEventListener("click", function (event) {
        const ripple = document.createElement("span");
        ripple.classList.add("ripple");

        const rect = button.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);

        ripple.style.width = size + "px";
        ripple.style.height = size + "px";

        ripple.style.left =
            event.clientX - rect.left - size / 2 + "px";

        ripple.style.top =
            event.clientY - rect.top - size / 2 + "px";

        button.appendChild(ripple);

        setTimeout(function () {
            ripple.remove();
        }, 600);
    });
});

import { mountPlanet } from "./planet.js";
import { mountRobot } from "./robot.js";

const home = document.querySelector(".drer-snap-home");
if (home) {
  mountRobot(home);
  mountPlanet(home);
}

for (const button of document.querySelectorAll(".copy-button")) {
  button.addEventListener("click", async () => {
    const code = button.closest(".code-block").querySelector("code");
    try {
      await navigator.clipboard.writeText(code.textContent);
      button.textContent = "Copied";
    } catch {
      button.textContent = "Select the command to copy";
    }
  });
}

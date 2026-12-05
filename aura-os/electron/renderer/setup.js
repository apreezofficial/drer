(() => {
  const get = (id) => document.getElementById(id);
  const dialog = get("first-run");
  const options = get("setup-options");
  const status = get("setup-status");
  const next = get("setup-next");
  const back = get("setup-back");
  let step = 0;
  let voiceOptions = {};
  let voiceStatus = "";
  let wakeName = "Buddy";

  const steps = [
    ["Meet DRER", "A little help for the things you do on your Mac every day."],
    ["Connect your tools", "Choose what DRER can help with. You can change these in Settings."],
    ["Give it a name", "Pick a wake name and listen to how your assistant sounds."],
    ["Ready to try it?", "Find your latest Desktop image and preview it here."],
  ];

  function action(label, handler) {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = label;
    button.addEventListener("click", async () => {
      button.disabled = true;
      status.textContent = "Checking…";
      try {
        status.textContent = await handler();
      } catch (error) {
        status.textContent = error.message || "That action didn’t finish. Try again.";
      } finally {
        button.disabled = false;
      }
    });
    options.append(button);
  }

  async function saveWakeName() {
    const input = get("setup-wake-name");
    if (!input) return;
    wakeName = input.value.trim() || "Buddy";
    voiceOptions = await window.drer.configureVoice({ ...voiceOptions, wakeName });
  }

  async function finish() {
    await window.drer.finishSetup();
    dialog.close();
  }

  function render() {
    const [title, description] = steps[step];
    dialog.dataset.step = String(step);
    get("setup-progress").value = step + 1;
    get("setup-title").textContent = title;
    get("setup-description").textContent = description;
    status.textContent = "";
    options.replaceChildren();
    back.hidden = step === 0;
    next.textContent = ["Set up DRER", "Continue", "Continue", "Open DRER"][step];

    if (step === 1) {
      action("Check Desktop access", async () => {
        await window.drer.checkDesktop();
        return "Desktop access is ready.";
      });
      action("Set up Screen Recording", async () => {
        const permission = await window.drer.setupScreen();
        return permission === "granted"
          ? "Screen Recording is ready."
          : "Enable DRER in System Settings. macOS may ask you to reopen the app.";
      });
    }
    if (step === 2) {
      const label = document.createElement("label");
      label.htmlFor = "setup-wake-name";
      label.textContent = "Wake name";
      const input = document.createElement("input");
      input.id = "setup-wake-name";
      input.value = wakeName;
      input.maxLength = 32;
      options.append(label, input);
      action("Enable microphone and speech", async () => {
        await saveWakeName();
        await window.drer.toggleVoice(true);
        return voiceStatus || "Allow Microphone and Speech Recognition when macOS asks.";
      });
      action("Hear a sample", async () => {
        await saveWakeName();
        await window.drer.previewVoice();
        return "Voice sample finished.";
      });
    }
    if (step === 3) {
      const example = document.createElement("p");
      example.textContent = "“List the files in my Desktop folder” → “Show me the latest image”";
      options.append(example);
      action("Preview my latest Desktop image", async () => {
        const result = await window.drer.request({
          question: "Show me the latest image on my Desktop",
          withScreen: false,
          chatId: "setup-preview",
        });
        options.querySelector("figure")?.remove();
        if (!result.imagePreview?.url) return result.imagePreview ? "macOS couldn’t preview this image." : result.text;
        const figure = document.createElement("figure");
        figure.className = "setup-image";
        const image = document.createElement("img");
        image.src = result.imagePreview.url;
        image.alt = result.imagePreview.name;
        const caption = document.createElement("figcaption");
        caption.textContent = result.imagePreview.name;
        figure.append(image, caption);
        options.append(figure);
        return "Previewed locally.";
      });
    }
  }

  next.addEventListener("click", async () => {
    next.disabled = true;
    try {
      if (step === 2) await saveWakeName();
      if (step === 3) await finish();
      else {
        step += 1;
        render();
        next.focus();
      }
    } catch (error) {
      status.textContent = error.message || "Couldn’t save setup. Try again.";
    } finally {
      next.disabled = false;
    }
  });
  back.addEventListener("click", () => {
    step -= 1;
    render();
  });
  dialog.addEventListener("cancel", (event) => event.preventDefault());
  window.drer.on("voice:state", (state) => {
    voiceStatus = state.text;
    if (dialog.open && step === 2) status.textContent = state.text;
  });
  window.drer.setupState().then((state) => {
    if (state.setupComplete || state.platform !== "darwin") return;
    voiceOptions = state.voice || {};
    wakeName = voiceOptions.wakeName || "Buddy";
    render();
    dialog.showModal();
    next.focus();
  }).catch((error) => console.error("Setup could not open:", error));
})();

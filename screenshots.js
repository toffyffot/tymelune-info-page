const deviceList = document.querySelector(".screenshot-devices");
const deviceTabs = Array.from(deviceList.querySelectorAll("a"));
const screenshotPanels = deviceTabs.map((tab) => document.getElementById(tab.hash.slice(1)));

function selectDevice(selectedIndex) {
  deviceTabs.forEach((tab, index) => {
    const selected = index === selectedIndex;
    tab.setAttribute("aria-selected", String(selected));
    tab.tabIndex = selected ? 0 : -1;
    screenshotPanels[index].hidden = !selected;
  });
}

deviceList.setAttribute("role", "tablist");
deviceTabs.forEach((tab, index) => {
  const panel = screenshotPanels[index];
  tab.setAttribute("role", "tab");
  tab.setAttribute("aria-controls", panel.id);
  panel.setAttribute("role", "tabpanel");
  panel.setAttribute("aria-labelledby", tab.id);

  tab.addEventListener("click", (event) => {
    event.preventDefault();
    selectDevice(index);
  });

  tab.addEventListener("keydown", (event) => {
    const lastIndex = deviceTabs.length - 1;
    let nextIndex;
    switch (event.key) {
      case "ArrowLeft":
        nextIndex = index === 0 ? lastIndex : index - 1;
        break;
      case "ArrowRight":
        nextIndex = index === lastIndex ? 0 : index + 1;
        break;
      case "Home":
        nextIndex = 0;
        break;
      case "End":
        nextIndex = lastIndex;
        break;
      case " ":
        nextIndex = index;
        break;
      default:
        return;
    }
    event.preventDefault();
    selectDevice(nextIndex);
    deviceTabs[nextIndex].focus();
  });
});

const linkedDevice = deviceTabs.findIndex((tab) => tab.hash === window.location.hash);
selectDevice(Math.max(0, linkedDevice));

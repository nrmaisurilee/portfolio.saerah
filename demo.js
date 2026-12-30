// demo.js
// The small NGO-IMS sample: add a family, check for duplicates, go offline.

function startDemo() {
  const get = (id) => document.getElementById(id);
  let nextNumber = 413;
  let waiting = null;    // the family that is waiting for an answer
  let offline = false;

  // "Rahman b. Ali" and "Rahman bin Ali" both become "rahman ali"
  function cleanName(name) {
    return name
      .toLowerCase()
      .replace(/\b(bin|binti|bt|b|a\/l|a\/p)\b\.?/g, " ")
      .replace(/[^a-z ]/g, "")
      .replace(/\s+/g, " ")
      .trim();
  }

  // Count how many letters are different between two words
  function countChanges(a, b) {
    let previous = [];
    for (let j = 0; j <= b.length; j++) previous[j] = j;

    for (let i = 1; i <= a.length; i++) {
      const current = [i];
      for (let j = 1; j <= b.length; j++) {
        const same = a[i - 1] === b[j - 1] ? 0 : 1;
        current[j] = Math.min(previous[j] + 1, current[j - 1] + 1, previous[j - 1] + same);
      }
      previous = current;
    }
    return previous[b.length];
  }

  function findDuplicate(name, village) {
    const newName = cleanName(name);
    const allowed = Math.min(2, Math.floor(newName.length / 4));
    return families.find((f) => f.village === village && countChanges(cleanName(f.name), newName) <= allowed);
  }

  function showFamilies(isNew) {
    const list = get("familyList");
    list.textContent = "";
    families.slice(0, 5).forEach((family, i) => {
      const row = document.createElement("li");
      if (isNew && i === 0) row.className = "new";
      [family.code, family.name, family.village].forEach((text) => {
        const cell = document.createElement("span");
        cell.textContent = text;    // textContent is safe for text typed by visitors
        row.append(cell);
      });
      list.append(row);
    });
  }

  function saveFamily(family) {
    families.unshift({ code: "H-0" + nextNumber, name: family.name, village: family.village });
    nextNumber++;
    showFamilies(true);
    get("warning").hidden = true;
    get("message").textContent = offline ? "Saved on the laptop. No internet needed." : "Saved.";
    get("familyName").value = "";
  }

  function showTab(name) {
    const households = name === "households";
    get("householdView").hidden = !households;
    get("dashboardView").hidden = households;
    get("tabHouseholds").setAttribute("aria-pressed", households);
    get("tabDashboard").setAttribute("aria-pressed", !households);
  }

  get("familyForm").addEventListener("submit", (event) => {
    event.preventDefault();
    const name = get("familyName").value.trim();
    const village = get("familyVillage").value;

    if (!cleanName(name)) {
      get("message").textContent = "Type a name first.";
      return;
    }

    const duplicate = findDuplicate(name, village);
    if (duplicate) {
      waiting = { name, village };
      get("warningText").textContent = `Hold on, this looks like ${duplicate.name} (${duplicate.code}).`;
      get("warning").hidden = false;
      get("message").textContent = "";
    } else {
      saveFamily({ name, village });
    }
  });

  get("sameButton").addEventListener("click", () => {
    get("warning").hidden = true;
    get("familyName").value = "";
    get("message").textContent = "One family, one record.";
  });

  get("addAnywayButton").addEventListener("click", () => saveFamily(waiting));

  get("netButton").addEventListener("click", () => {
    offline = !offline;
    get("netButton").classList.toggle("off", offline);
    get("netButton").textContent = offline ? "Offline" : "Online";
    get("message").textContent = offline ? "The internet is off. Add a family, it still works." : "Back online.";
    showTab("households");
  });

  get("tabHouseholds").addEventListener("click", () => showTab("households"));
  get("tabDashboard").addEventListener("click", () => showTab("dashboard"));

  showFamilies(false);
}

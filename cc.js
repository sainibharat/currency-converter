const BASE_URL = "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies";

const dropdowns = document.querySelectorAll(".dropdown select");
const btn = document.querySelector(".convert-btn");
const fromCurr = document.querySelector(".from select");
const toCurr = document.querySelector(".to select");
const msg = document.querySelector(".msg");
const lastUpdated = document.querySelector(".last-updated");
const swapBtn = document.getElementById("swap-btn");
const amountInput = document.getElementById("amount-input");
const themeToggle = document.getElementById("theme-toggle");
const themeIcon = themeToggle.querySelector("i");
const copyBtn = document.getElementById("copy-btn");
let debounceTimer;

for (let select of dropdowns) {
  for (currCode in countryList) {
    let newOption = document.createElement("option");
    newOption.innerText = currCode;
    newOption.value = currCode;
    if (select.name === "from" && currCode === "USD") {
      newOption.selected = "selected";
    } else if (select.name === "to" && currCode === "INR") {
      newOption.selected = "selected";
    }
    select.append(newOption);
  }

  select.addEventListener("change", (evt) => {
    updateFlag(evt.target);
    updateExchangeRate(); // Auto-update when currency changes
  });
}

amountInput.addEventListener("input", () => {
  clearTimeout(debounceTimer);
  debounceTimer = setTimeout(() => {
    updateExchangeRate();
  }, 500);
});

const updateExchangeRate = async () => {
  let amtVal = amountInput.value;
  if (amtVal === "" || amtVal < 0) {
    amtVal = 1;
    amountInput.value = "1";
  }
  
  msg.innerText = "Fetching rate...";
  msg.classList.add("skeleton");
  copyBtn.style.display = "none";
  
  try {
    const from = fromCurr.value.toLowerCase();
    const to = toCurr.value.toLowerCase();
    const URL = `${BASE_URL}/${from}.json`;
    
    let response = await fetch(URL);
    if (!response.ok) throw new Error("Network response was not ok");
    
    let data = await response.json();
    let rate = data[from][to];
    
    let formatterFrom = new Intl.NumberFormat(undefined, {
      style: "currency",
      currency: fromCurr.value,
      maximumFractionDigits: 2
    });
    let formatterTo = new Intl.NumberFormat(undefined, {
      style: "currency",
      currency: toCurr.value,
      maximumFractionDigits: 4
    });
    
    let finalAmount = formatterTo.format(amtVal * rate);
    let formattedFrom = formatterFrom.format(amtVal);
    
    msg.innerText = `${formattedFrom} = ${finalAmount}`;
    msg.classList.remove("skeleton");
    copyBtn.style.display = "block";
    
    // Store exact copy text
    msg.dataset.copyText = `${amtVal} ${fromCurr.value} = ${(amtVal * rate).toFixed(4)} ${toCurr.value}`;
    
    if (data.date) {
        lastUpdated.innerText = `Last updated: ${data.date}`;
    }
    
  } catch (error) {
    msg.innerText = "Error fetching rate";
    msg.classList.remove("skeleton");
    copyBtn.style.display = "none";
    console.error(error);
  }
};

const updateFlag = (element) => {
  let currCode = element.value;
  let countryCode = countryList[currCode];
  let newSrc = `https://flagsapi.com/${countryCode}/flat/64.png`;
  let img = element.parentElement.querySelector("img");
  img.src = newSrc;
  img.alt = `${currCode} flag`;
};

btn.addEventListener("click", (evt) => {
  evt.preventDefault();
  updateExchangeRate();
});

copyBtn.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(msg.dataset.copyText || msg.innerText);
    const icon = copyBtn.querySelector("i");
    icon.className = "fa-solid fa-check";
    icon.style.color = "var(--accent-color)";
    setTimeout(() => {
      icon.className = "fa-regular fa-copy";
      icon.style.color = "";
    }, 2000);
  } catch (err) {
    console.error("Failed to copy", err);
  }
});

swapBtn.addEventListener("click", () => {
  // Swap the values
  let temp = fromCurr.value;
  fromCurr.value = toCurr.value;
  toCurr.value = temp;
  
  // Update the flags UI
  updateFlag(fromCurr);
  updateFlag(toCurr);
  
  // Re-fetch exchange rate
  updateExchangeRate();
});

window.addEventListener("load", () => {
  updateExchangeRate();
  
  // Set initial theme based on OS preference (optional but good practice)
  if (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches) {
    document.body.setAttribute('data-theme', 'light');
    themeIcon.classList.remove("fa-sun");
    themeIcon.classList.add("fa-moon");
  }
});

themeToggle.addEventListener("click", () => {
  if (document.body.getAttribute("data-theme") === "light") {
    // Switch to Dark
    document.body.removeAttribute("data-theme");
    themeIcon.classList.remove("fa-moon");
    themeIcon.classList.add("fa-sun");
  } else {
    // Switch to Light
    document.body.setAttribute("data-theme", "light");
    themeIcon.classList.remove("fa-sun");
    themeIcon.classList.add("fa-moon");
  }
});
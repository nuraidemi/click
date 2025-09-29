const btn = document.getElementById("btn");
const root = document.getElementById("root");

btn.addEventListener("click", () => {
  const text = document.createElement("p");
  text.textContent = "1";
  root.appendChild(text);
});
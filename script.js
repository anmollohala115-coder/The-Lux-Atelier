const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");

menuButton.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.textContent = isOpen ? "✕" : "☰";
});

nav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.textContent = "☰";
  });
});

// WhatsApp contact number in international format: Nepal country code +977.
const WHATSAPP_NUMBER = "9779763389948";

// Product availability buttons open the booking form with the product preselected.
document.querySelectorAll(".product-enquire").forEach(button => {
  button.addEventListener("click", () => {
    document.getElementById("requestType").value = "Product order";
    document.getElementById("selection").value = button.dataset.product === "Skin Care" ? "Skin Care Products" : button.dataset.product === "Hair Care" ? "Hair Care Products" : "Makeup / Beauty Products";
    updateAppointmentFields();
    document.getElementById("booking").scrollIntoView({ behavior: "smooth" });
  });
});

// Service menu links preselect the relevant service in the form.
document.querySelectorAll(".menu-book").forEach(link => {
  link.addEventListener("click", () => {
    const choice = link.dataset.choice;
    const selection = document.getElementById("selection");
    const option = [...selection.options].find(item => item.value === choice);
    if (option) selection.value = choice;
  });
});

const requestType = document.getElementById("requestType");
const appointmentFields = document.getElementById("appointmentFields");
const preferredDate = document.getElementById("preferredDate");
const preferredTime = document.getElementById("preferredTime");

function updateAppointmentFields() {
  const isAppointment = requestType.value === "Appointment";
  appointmentFields.classList.toggle("is-hidden", !isAppointment);
  preferredDate.required = isAppointment;
  preferredTime.required = isAppointment;
}
requestType.addEventListener("change", updateAppointmentFields);
updateAppointmentFields();

// Set the earliest selectable appointment date to today.
const today = new Date();
const localToday = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
preferredDate.min = localToday;

document.getElementById("booking-form").addEventListener("submit", event => {
  event.preventDefault();
  const form = event.currentTarget;
  if (!form.reportValidity()) return;
  const data = new FormData(form);
  const type = data.get("requestType");
  const lines = [
    "Hello The Lux Atelier!",
    "I would like to make the following request:",
    "",
    `Request: ${type}`,
    `Name: ${data.get("customerName")}`,
    `Customer phone: ${data.get("customerPhone")}`,
    `Service / Product: ${data.get("selection")}`
  ];
  if (type === "Appointment") {
    lines.push(`Preferred date: ${data.get("preferredDate")}`);
    lines.push(`Preferred time: ${data.get("preferredTime")}`);
  }
  if (data.get("details")) lines.push(`Additional details: ${data.get("details")}`);
  lines.push("", "Please confirm availability and any applicable price. Thank you!");
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;
  window.location.href = whatsappUrl;
});

document.getElementById("year").textContent = new Date().getFullYear();

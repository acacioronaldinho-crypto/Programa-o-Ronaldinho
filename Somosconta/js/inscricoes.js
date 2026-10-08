
import { db } from "./firebase.js";
import {
  addDoc,
  collection,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/11.6.0/firebase-firestore.js";

const form = document.getElementById("registrationForm");

if (form) {
  const status = document.getElementById("registrationStatus");
  const submitButton = form.querySelector('button[type="submit"]');

  form.addEventListener("submit", async event => {
    event.preventDefault();

    if (!form.reportValidity()) return;

    const data = new FormData(form);

    const registration = {
      nome: String(data.get("nome") || "").trim(),
      email: String(data.get("email") || "").trim(),
      telefone: String(data.get("telefone") || "").trim(),
      provincia: String(data.get("provincia") || "").trim(),
      curso: String(data.get("curso") || "").trim(),
      modalidade: String(data.get("modalidade") || "").trim(),
      observacoes: String(data.get("observacoes") || "").trim(),
      estado: "Pendente",
      criadoEm: serverTimestamp()
    };

    if (!registration.nome || !registration.email ||
        !registration.telefone || !registration.curso) {
      status.textContent = "Preencha os campos obrigatórios.";
      return;
    }

    submitButton.disabled = true;
    status.textContent = "A enviar o pedido…";

    try {
      await addDoc(collection(db, "inscricoes"), registration);
      form.reset();

      const priceLabel = document.getElementById("coursePrice");
      if (priceLabel) priceLabel.textContent = "Seleccione um curso";

      status.textContent =
        "Pedido registado com sucesso. Aguarde o contacto da equipa.";
    } catch (error) {
      console.error("Erro ao registar inscrição:", error);
      status.textContent =
        "Não foi possível registar o pedido. Verifique a ligação e a configuração do Firebase.";
    } finally {
      submitButton.disabled = false;
    }
  });
}

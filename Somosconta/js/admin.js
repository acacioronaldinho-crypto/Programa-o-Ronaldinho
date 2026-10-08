
import { auth, db } from "./firebase.js";

import {
  signInWithEmailAndPassword,
  onAuthStateChanged,
  signOut
} from "https://www.gstatic.com/firebasejs/11.6.0/firebase-auth.js";

import {
  collection,
  getDocs,
  query,
  orderBy,
  doc,
  updateDoc
} from "https://www.gstatic.com/firebasejs/11.6.0/firebase-firestore.js";

const loginForm = document.getElementById("adminLoginForm");
const loginStatus = document.getElementById("adminLoginStatus");
const adminStatus = document.getElementById("adminStatus");
const requestsTable = document.getElementById("requestsTable");

let currentAdmin = false;

if (loginForm) {
  loginForm.addEventListener("submit", async event => {
    event.preventDefault();

    const email = document.getElementById("adminEmail").value.trim();
    const password = document.getElementById("adminPassword").value;

    loginStatus.textContent = "A validar acesso…";

    try {
      const credential = await signInWithEmailAndPassword(auth, email, password);
      const token = await credential.user.getIdTokenResult(true);

      if (token.claims.admin !== true) {
        await signOut(auth);
        throw new Error("Esta conta não tem autorização administrativa.");
      }

      location.href = "admin.html";
    } catch (error) {
      console.error(error);
      loginStatus.textContent =
        "Não foi possível entrar. Verifique as credenciais e as permissões.";
    }
  });
}

const logoutButton = document.getElementById("adminLogout");

logoutButton?.addEventListener("click", async () => {
  await signOut(auth);
  location.href = "login-admin.html";
});

onAuthStateChanged(auth, async user => {
  const isAdminPage = Boolean(requestsTable);

  if (!isAdminPage) return;

  if (!user) {
    location.href = "login-admin.html";
    return;
  }

  try {
    const token = await user.getIdTokenResult(true);
    currentAdmin = token.claims.admin === true;

    if (!currentAdmin) {
      adminStatus.textContent = "Acesso negado: conta sem permissões administrativas.";
      await signOut(auth);
      location.href = "login-admin.html";
      return;
    }

    await loadRequests();
  } catch (error) {
    console.error(error);
    adminStatus.textContent = "Não foi possível verificar o acesso administrativo.";
  }
});

async function loadRequests() {
  if (!currentAdmin || !requestsTable) return;

  adminStatus.textContent = "A carregar pedidos…";
  requestsTable.replaceChildren();

  try {
    const requestsQuery = query(
      collection(db, "inscricoes"),
      orderBy("criadoEm", "desc")
    );

    const snapshot = await getDocs(requestsQuery);
    const records = snapshot.docs.map(item => ({
      id: item.id,
      ...item.data()
    }));

    document.getElementById("totalRequests").textContent = records.length;
    document.getElementById("pendingRequests").textContent =
      records.filter(item => item.estado === "Pendente").length;
    document.getElementById("confirmedRequests").textContent =
      records.filter(item => item.estado === "Confirmado").length;

    if (!records.length) {
      const row = document.createElement("tr");
      const cell = document.createElement("td");
      cell.colSpan = 6;
      cell.textContent = "Ainda não existem pedidos de inscrição.";
      row.appendChild(cell);
      requestsTable.appendChild(row);
    }

    records.forEach(record => {
      const row = document.createElement("tr");

      const date = record.criadoEm?.toDate
        ? record.criadoEm.toDate().toLocaleDateString("pt-PT")
        : "—";

      [
        date,
        record.nome || "—",
        `${record.email || "—"}\n${record.telefone || ""}`,
        record.curso || "—",
        record.estado || "Pendente"
      ].forEach(value => {
        const cell = document.createElement("td");
        cell.textContent = value;
        row.appendChild(cell);
      });

      const actionCell = document.createElement("td");
      const select = document.createElement("select");

      ["Pendente", "Em análise", "Confirmado", "Recusado"].forEach(state => {
        const option = document.createElement("option");
        option.value = state;
        option.textContent = state;
        option.selected = (record.estado || "Pendente") === state;
        select.appendChild(option);
      });

      select.addEventListener("change", async () => {
        if (!currentAdmin) return;

        select.disabled = true;

        try {
          await updateDoc(doc(db, "inscricoes", record.id), {
            estado: select.value
          });

          adminStatus.textContent = "Estado do pedido actualizado.";
          await loadRequests();
        } catch (error) {
          console.error(error);
          adminStatus.textContent = "Não foi possível actualizar o estado.";
          select.disabled = false;
        }
      });

      actionCell.appendChild(select);
      row.appendChild(actionCell);
      requestsTable.appendChild(row);
    });

    adminStatus.textContent = "Pedidos carregados.";
  } catch (error) {
    console.error(error);
    adminStatus.textContent =
      "Erro ao carregar os pedidos. Verifique as regras e a configuração do Firestore.";
  }
}

document.getElementById("refreshRequests")?.addEventListener("click", loadRequests);

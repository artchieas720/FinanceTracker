// API Configuration
const API_BASE_URL = "http://localhost:8080/api"

// Category translations
const CATEGORY_NAMES = {
  FOOD: "Jedzenie",
  TRANSPORT: "Transport",
  ENTERTAINMENT: "Rozrywka",
  BILLS: "Rachunki",
  SHOPPING: "Zakupy",
  HEALTH: "Zdrowie",
  EDUCATION: "Edukacja",
  OTHER: "Inne",
}

const CATEGORY_COLORS = {
  FOOD: "#fb923c",
  TRANSPORT: "#3b82f6",
  ENTERTAINMENT: "#ec4899",
  BILLS: "#ef4444",
  SHOPPING: "#8b5cf6",
  HEALTH: "#22c55e",
  EDUCATION: "#06b6d4",
  OTHER: "#a1a1aa",
}

const CATEGORY_ICONS = {
  FOOD: "🍔",
  TRANSPORT: "🚗",
  ENTERTAINMENT: "🎬",
  BILLS: "📄",
  SHOPPING: "🛍️",
  HEALTH: "💊",
  EDUCATION: "📚",
  OTHER: "📌",
}

// State
let transactions = []
let goals = []

// Initialize
document.addEventListener("DOMContentLoaded", () => {
  initializeApp()
})

async function initializeApp() {
  setupNavigation()
  setupDatePickers()
  await checkApiConnection()
  await loadAllData()
}

// Navigation
function setupNavigation() {
  document.querySelectorAll(".nav-item").forEach((item) => {
    item.addEventListener("click", (e) => {
      e.preventDefault()
      const sectionId = item.dataset.section
      showSection(sectionId)
    })
  })
}

function showSection(sectionId) {
  document.querySelectorAll(".section").forEach((s) => s.classList.remove("active"))
  document.querySelectorAll(".nav-item").forEach((n) => n.classList.remove("active"))

  document.getElementById(sectionId).classList.add("active")
  document.querySelector(`[data-section="${sectionId}"]`).classList.add("active")

  if (sectionId === "dashboard") {
    loadDashboard()
  } else if (sectionId === "stats") {
    loadStats()
  }
}

// Date Pickers Setup
function setupDatePickers() {
  const currentYear = new Date().getFullYear()
  const currentMonth = new Date().getMonth() + 1
  ;["dashboardYear", "statsYear"].forEach((id) => {
    const select = document.getElementById(id)
    for (let year = currentYear; year >= currentYear - 5; year--) {
      const option = document.createElement("option")
      option.value = year
      option.textContent = year
      select.appendChild(option)
    }
  })

  document.getElementById("dashboardMonth").value = currentMonth
  document.getElementById("statsMonth").value = currentMonth

  // Add change listeners
  ;["dashboardYear", "dashboardMonth"].forEach((id) => {
    document.getElementById(id).addEventListener("change", loadDashboard)
  })
}

// API Connection Check
async function checkApiConnection() {
  const statusDot = document.querySelector(".status-dot")
  try {
    const response = await fetch(`${API_BASE_URL}/transactions`)
    if (response.ok) {
      statusDot.classList.add("connected")
    }
  } catch (error) {
    console.log("API not connected")
  }
}

// Load All Data
async function loadAllData() {
  await Promise.all([loadTransactions(), loadGoals()])
  loadDashboard()
}

// ============ TRANSACTIONS ============

async function loadTransactions() {
  try {
    const response = await fetch(`${API_BASE_URL}/transactions`)
    if (response.ok) {
      transactions = await response.json()
      renderTransactionsTable()
    }
  } catch (error) {
    console.error("Error loading transactions:", error)
    showToast("Błąd połączenia z API", "error")
  }
}

function renderTransactionsTable() {
  const tbody = document.getElementById("transactionsTable")
  const emptyState = document.getElementById("transactionsEmpty")

  if (transactions.length === 0) {
    tbody.innerHTML = ""
    emptyState.style.display = "flex"
    return
  }

  emptyState.style.display = "none"

  tbody.innerHTML = transactions
    .map(
      (t) => `
        <tr>
            <td>${formatDate(t.date)}</td>
            <td>${escapeHtml(t.name)}</td>
            <td><span class="category-badge ${t.category}">${CATEGORY_NAMES[t.category] || t.category}</span></td>
            <td style="font-weight: 600; color: var(--accent-danger)">-${formatMoney(t.amount)}</td>
            <td>
                <div class="table-actions">
                    <button class="btn btn-secondary btn-sm" onclick="editTransaction(${t.id})">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
                            <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
                        </svg>
                    </button>
                    <button class="btn btn-danger btn-sm" onclick="deleteTransaction(${t.id})">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
                        </svg>
                    </button>
                </div>
            </td>
        </tr>
    `,
    )
    .join("")
}

function openTransactionModal(transaction = null) {
  const modal = document.getElementById("transactionModal")
  const title = document.getElementById("transactionModalTitle")
  const form = document.getElementById("transactionForm")

  if (transaction) {
    title.textContent = "Edytuj transakcję"
    document.getElementById("transactionId").value = transaction.id
    document.getElementById("transactionDescription").value = transaction.description
    document.getElementById("transactionAmount").value = transaction.amount
    document.getElementById("transactionCategory").value = transaction.category
    document.getElementById("transactionDate").value = transaction.date
  } else {
    title.textContent = "Dodaj transakcję"
    form.reset()
    document.getElementById("transactionId").value = ""
    document.getElementById("transactionDate").value = new Date().toISOString().split("T")[0]
  }

  modal.classList.add("active")
}

function closeTransactionModal() {
  document.getElementById("transactionModal").classList.remove("active")
}

async function saveTransaction(e) {
  e.preventDefault()

  const id = document.getElementById("transactionId").value
 const data = {
    name: document.getElementById("transactionDescription").value,
    amount: parseFloat(document.getElementById("transactionAmount").value),
    category: document.getElementById("transactionCategory").value,
    date: document.getElementById("transactionDate").value
};

  try {
    let response
    if (id) {
      response = await fetch(`${API_BASE_URL}/transactions/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      })
    } else {
      response = await fetch(`${API_BASE_URL}/transactions`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      })
    }

    if (response.ok) {
      closeTransactionModal()
      await loadTransactions()
      loadDashboard()
      showToast(id ? "Transakcja zaktualizowana" : "Transakcja dodana", "success")
    } else {
      showToast("Błąd zapisu transakcji", "error")
    }
  } catch (error) {
    console.error("Error saving transaction:", error)
    showToast("Błąd połączenia z API", "error")
  }
}

function editTransaction(id) {
  const transaction = transactions.find((t) => t.id === id)
  if (transaction) {
    openTransactionModal(transaction)
  }
}

async function deleteTransaction(id) {
  if (!confirm("Czy na pewno chcesz usunąć tę transakcję?")) return

  try {
    const response = await fetch(`${API_BASE_URL}/transactions/${id}`, {
      method: "DELETE",
    })

    if (response.ok) {
      await loadTransactions()
      loadDashboard()
      showToast("Transakcja usunięta", "success")
    } else {
      showToast("Błąd usuwania transakcji", "error")
    }
  } catch (error) {
    console.error("Error deleting transaction:", error)
    showToast("Błąd połączenia z API", "error")
  }
}

// ============ GOALS ============

async function loadGoals() {
  try {
    const response = await fetch(`${API_BASE_URL}/goals`)
    if (response.ok) {
      goals = await response.json()
      renderGoalsGrid()
      updateDashboardGoals()
    }
  } catch (error) {
    console.error("Error loading goals:", error)
  }
}

function renderGoalsGrid() {
  const grid = document.getElementById("goalsGrid")
  const emptyState = document.getElementById("goalsEmpty")

  if (goals.length === 0) {
    grid.innerHTML = ""
    emptyState.style.display = "flex"
    return
  }

  emptyState.style.display = "none"

  grid.innerHTML = goals
    .map((g) => {
      const percentage = Math.min(100, (g.currentAmount / g.targetAmount) * 100)
      const isComplete = percentage >= 100

      return `
            <div class="goal-card">
                <div class="goal-header">
                    <span class="goal-name">${escapeHtml(g.name)}</span>
                    ${isComplete ? '<span style="color: var(--accent-success)">✓ Osiągnięty!</span>' : ""}
                </div>
                <div class="goal-percentage">${percentage.toFixed(1)}%</div>
                <div class="goal-progress">
                    <div class="goal-progress-bar">
                        <div class="goal-progress-fill" style="width: ${percentage}%"></div>
                    </div>
                    <div class="goal-amounts">
                        <span class="goal-current">${formatMoney(g.currentAmount)}</span>
                        <span class="goal-target">z ${formatMoney(g.targetAmount)}</span>
                    </div>
                </div>
                <div class="goal-actions">
                    <button class="btn btn-success btn-sm" onclick="openPaymentModal(${g.id})">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M12 5v14M5 12h14"/>
                        </svg>
                        Dodaj wpłatę
                    </button>
                </div>
            </div>
        `
    })
    .join("")
}

function openGoalModal() {
  document.getElementById("goalForm").reset()
  document.getElementById("goalModal").classList.add("active")
}

function closeGoalModal() {
  document.getElementById("goalModal").classList.remove("active")
}

async function saveGoal(e) {
  e.preventDefault()

  const data = {
      goalName: document.getElementById("goalName").value,
      targetAmount: parseFloat(document.getElementById("goalTarget").value),
      deadline: document.getElementById("goalDeadline").value
  };


  try {
    const response = await fetch(`${API_BASE_URL}/goals`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    })

    if (response.ok) {
      closeGoalModal()
      await loadGoals()
      showToast("Cel dodany", "success")
    } else {
      showToast("Błąd zapisu celu", "error")
    }
  } catch (error) {
    console.error("Error saving goal:", error)
    showToast("Błąd połączenia z API", "error")
  }
}

function openPaymentModal(goalId) {
  document.getElementById("paymentGoalId").value = goalId
  document.getElementById("paymentAmount").value = ""
  document.getElementById("paymentModal").classList.add("active")
}

function closePaymentModal() {
  document.getElementById("paymentModal").classList.remove("active")
}

async function addPayment(e) {
  e.preventDefault()

  const goalId = document.getElementById("paymentGoalId").value
  const amount = Number.parseFloat(document.getElementById("paymentAmount").value)

  try {
    const response = await fetch(`${API_BASE_URL}/goals/${goalId}/add/${amount}`, {
      method: "PATCH",
    })

    if (response.ok) {
      closePaymentModal()
      await loadGoals()
      showToast("Wpłata dodana", "success")
    } else {
      showToast("Błąd dodawania wpłaty", "error")
    }
  } catch (error) {
    console.error("Error adding payment:", error)
    showToast("Błąd połączenia z API", "error")
  }
}

// ============ STATS ============

async function loadStats() {
  const year = document.getElementById("statsYear").value
  const month = document.getElementById("statsMonth").value

  try {
    // Load monthly total
    const monthlyResponse = await fetch(`${API_BASE_URL}/stats/monthly/${year}/${month}`)
    if (monthlyResponse.ok) {
      const total = await monthlyResponse.json()
      document.getElementById("statsTotalExpenses").textContent = formatMoney(total)
    }

    // Load by category
    const categoryResponse = await fetch(`${API_BASE_URL}/stats/by-category/${year}/${month}`)
    if (categoryResponse.ok) {
      const categoryData = await categoryResponse.json()
      renderCategoryBreakdown(categoryData)
    }
  } catch (error) {
    console.error("Error loading stats:", error)
  }
}

function renderCategoryBreakdown(data) {
  const container = document.getElementById("categoryBreakdown")

  if (!data || Object.keys(data).length === 0) {
    container.innerHTML = '<div class="empty-state"><p>Brak danych dla wybranego okresu</p></div>'
    return
  }

  const total = Object.values(data).reduce((sum, val) => sum + val, 0)

  container.innerHTML = Object.entries(data)
    .sort((a, b) => b[1] - a[1])
    .map(([category, amount]) => {
      const percentage = (amount / total) * 100
      const color = CATEGORY_COLORS[category] || "#a1a1aa"

      return `
                <div class="category-row">
                    <div class="category-row-icon" style="background-color: ${color}20; color: ${color}">
                        ${CATEGORY_ICONS[category] || "📌"}
                    </div>
                    <div class="category-row-info">
                        <div class="category-row-name">${CATEGORY_NAMES[category] || category}</div>
                        <div class="category-row-bar">
                            <div class="category-row-bar-fill" style="width: ${percentage}%; background-color: ${color}"></div>
                        </div>
                    </div>
                    <div class="category-row-amount">${formatMoney(amount)}</div>
                </div>
            `
    })
    .join("")
}

// ============ DASHBOARD ============

async function loadDashboard() {
  const year = document.getElementById("dashboardYear").value
  const month = document.getElementById("dashboardMonth").value

  // Update monthly expenses
  try {
    const response = await fetch(`${API_BASE_URL}/stats/monthly/${year}/${month}`)
    if (response.ok) {
      const total = await response.json()
      document.getElementById("monthlyExpenses").textContent = formatMoney(total)
    }
  } catch (error) {
    document.getElementById("monthlyExpenses").textContent = "0.00 zł"
  }

  // Update category chart
  try {
    const response = await fetch(`${API_BASE_URL}/stats/by-category/${year}/${month}`)
    if (response.ok) {
      const data = await response.json()
      renderCategoryChart(data)
    }
  } catch (error) {
    document.getElementById("categoryChart").innerHTML = '<p class="empty-state">Brak danych</p>'
  }

  // Update totals
  document.getElementById("totalTransactions").textContent = transactions.length
  updateDashboardGoals()
  renderRecentTransactions()
}

function updateDashboardGoals() {
  const activeGoals = goals.filter((g) => g.currentAmount < g.targetAmount)
  document.getElementById("activeGoals").textContent = activeGoals.length
}

function renderCategoryChart(data) {
  const container = document.getElementById("categoryChart")

  if (!data || Object.keys(data).length === 0) {
    container.innerHTML = '<div class="empty-state"><p>Brak wydatków w tym miesiącu</p></div>'
    return
  }

  const total = Object.values(data).reduce((sum, val) => sum + val, 0)
  const maxAmount = Math.max(...Object.values(data))

  container.innerHTML = Object.entries(data)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([category, amount]) => {
      const percentage = (amount / maxAmount) * 100
      const color = CATEGORY_COLORS[category] || "#a1a1aa"

      return `
                <div class="category-bar">
                    <span class="category-bar-label">${CATEGORY_NAMES[category] || category}</span>
                    <div class="category-bar-track">
                        <div class="category-bar-fill" style="width: ${percentage}%; background-color: ${color}"></div>
                    </div>
                    <span class="category-bar-value">${formatMoney(amount)}</span>
                </div>
            `
    })
    .join("")
}

function renderRecentTransactions() {
  const container = document.getElementById("recentTransactions")
  const recent = [...transactions].sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 5)

  if (recent.length === 0) {
    container.innerHTML = '<div class="empty-state"><p>Brak transakcji</p></div>'
    return
  }

  container.innerHTML = recent
    .map(
      (t) => `
        <div class="recent-item">
            <div class="recent-item-info">
                <span class="recent-item-desc">${escapeHtml(t.name)}</span>
                <span class="recent-item-category">${CATEGORY_NAMES[t.category] || t.category}</span>
            </div>
            <span class="recent-item-amount">-${formatMoney(t.amount)}</span>
        </div>
    `,
    )
    .join("")
}

// ============ UTILITIES ============

function formatMoney(amount) {
  return new Intl.NumberFormat("pl-PL", {
    style: "currency",
    currency: "PLN",
  }).format(amount || 0)
}

function formatDate(dateString) {
  return new Date(dateString).toLocaleDateString("pl-PL", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  })
}

function escapeHtml(text) {
  const div = document.createElement("div")
  div.textContent = text
  return div.innerHTML
}

function showToast(message, type = "success") {
  const toast = document.getElementById("toast")
  const toastMessage = document.getElementById("toastMessage")

  toastMessage.textContent = message
  toast.className = `toast show ${type}`

  setTimeout(() => {
    toast.classList.remove("show")
  }, 3000)
}

// Make functions globally available
window.openTransactionModal = openTransactionModal
window.closeTransactionModal = closeTransactionModal
window.saveTransaction = saveTransaction
window.editTransaction = editTransaction
window.deleteTransaction = deleteTransaction
window.openGoalModal = openGoalModal
window.closeGoalModal = closeGoalModal
window.saveGoal = saveGoal
window.openPaymentModal = openPaymentModal
window.closePaymentModal = closePaymentModal
window.addPayment = addPayment
window.loadStats = loadStats

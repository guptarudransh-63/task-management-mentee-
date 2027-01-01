const byId = id => document.getElementById(id);
const storageKey = "task-management-projects";
let projects = [];
let selectedProjectId = null;
let nextTicketId = 1;
let currentSearch = "";
let currentFilter = "All";
let editingTicketId = null;

function selectedProject() {
    return projects.find(project => project.id === selectedProjectId);
}

function validateProjectName(name, excludeId = null) {
    const cleaned = name.trim();
    if (!cleaned) return "Enter a project name.";
    if (cleaned.length < 3 || cleaned.length > 50) return "Use 3–50 characters.";
    if (projects.some(project => project.id !== excludeId &&
        project.name.toLowerCase() === cleaned.toLowerCase())) {
        return "A project with this name already exists.";
    }
    return "";
}

function createProject() {
    const input = byId("projectName");
    const error = validateProjectName(input.value);
    byId("projectError").textContent = error;
    if (error) return;
    const id = Math.max(0, ...projects.map(project => project.id)) + 1;
    projects.push({ id, name: input.value.trim(), tickets: [] });
    input.value = "";
    selectProject(id);
    saveData();
}

function validateTicket(title, description, priority) {
    const errors = {
        title: title.trim() ? "" : "Enter a ticket title.",
        description: description.trim() ? "" : "Enter a description.",
        priority: ["High", "Medium", "Low"].includes(priority) ? "" : "Select a priority."
    };
    byId("titleError").textContent = errors.title;
    byId("descriptionError").textContent = errors.description;
    byId("priorityError").textContent = errors.priority;
    return !!selectedProject() && !Object.values(errors).some(Boolean);
}

function readTicketForm() {
    return {
        title: byId("ticketTitle").value.trim(),
        description: byId("ticketDescription").value.trim(),
        priority: byId("ticketPriority").value
    };
}

function createTicket() {
    const values = readTicketForm();
    if (!validateTicket(values.title, values.description, values.priority)) return;
    selectedProject().tickets.push({ id: nextTicketId++, ...values, status: "Pending" });
    saveData();
    closeTicketModal();
    renderTickets();
}

function editTicket(ticketId) {
    const ticket = selectedProject()?.tickets.find(item => item.id === ticketId);
    if (!ticket) return;
    resetTicketModal();
    editingTicketId = ticketId;
    byId("ticketTitle").value = ticket.title;
    byId("ticketDescription").value = ticket.description;
    byId("ticketPriority").value = ticket.priority;
    byId("modalHeading").textContent = "Edit Ticket";
    byId("submitTicketBtn").textContent = "Save Changes";
    showTicketModal();
}

function saveTicketChanges() {
    const ticket = selectedProject()?.tickets.find(item => item.id === editingTicketId);
    const values = readTicketForm();
    if (!ticket || !validateTicket(values.title, values.description, values.priority)) return;
    Object.assign(ticket, values);
    saveData();
    closeTicketModal();
    renderTickets();
}

function deleteTicket(ticketId) {
    const project = selectedProject();
    if (!project || !confirm("Delete this ticket?")) return;
    project.tickets = project.tickets.filter(ticket => ticket.id !== ticketId);
    saveData();
    renderTickets();
}

function searchTickets() {
    currentSearch = byId("searchInput").value.trim().toLowerCase();
    renderTickets();
}

function filterTickets(priority) {
    currentFilter = priority;
    renderTickets();
}

function toggleTicketStatus(ticketId) {
    const ticket = selectedProject()?.tickets.find(item => item.id === ticketId);
    if (!ticket) return;
    ticket.status = ticket.status === "Completed" ? "Pending" : "Completed";
    saveData();
    renderTickets();
}

function updateCompletionSummary() {
    const tickets = selectedProject()?.tickets ?? [];
    const completed = tickets.filter(ticket => ticket.status === "Completed").length;
    byId("completionSummary").textContent = completed + " of " + tickets.length + " tickets completed";
}

function renameProject() {
    const project = selectedProject();
    if (!project) return;
    const name = prompt("Enter a new project name", project.name);
    if (name === null) return;
    const error = validateProjectName(name, project.id);
    if (error) {
        alert(error);
        return;
    }
    project.name = name.trim();
    saveData();
    renderProjects();
}

function deleteProject() {
    const project = selectedProject();
    if (!project || !confirm("Delete this project and all its tickets?")) return;
    projects = projects.filter(item => item.id !== project.id);
    selectProject(null);
    saveData();
}

function selectProject(projectId) {
    selectedProjectId = projects.some(project => project.id === projectId) ? projectId : null;
    currentSearch = "";
    currentFilter = "All";
    byId("searchInput").value = "";
    byId("priorityFilter").value = "All";
    closeTicketModal();
    renderProjects();
    renderTickets();
}

function makeButton(label, action) {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = label;
    button.addEventListener("click", action);
    return button;
}

function renderProjects() {
    const list = byId("projectList");
    list.replaceChildren();
    projects.forEach(project => {
        const button = makeButton(project.name, () => selectProject(project.id));
        button.className = "project-item" + (project.id === selectedProjectId ? " active" : "");
        button.setAttribute("aria-pressed", String(project.id === selectedProjectId));
        list.append(button);
    });
    const project = selectedProject();
    byId("workspaceTitle").textContent = project?.name ?? "Select a Project";
    ["renameProjectBtn", "deleteProjectBtn", "openTicketModal"].forEach(id => {
        byId(id).disabled = !project;
    });
}

function renderTickets() {
    const project = selectedProject();
    const tickets = project?.tickets ?? [];
    const visible = tickets.filter(ticket => {
        const matchesText = (ticket.title + " " + ticket.description).toLowerCase().includes(currentSearch);
        return matchesText && (currentFilter === "All" || ticket.priority === currentFilter);
    });
    const container = byId("ticketContainer");
    container.replaceChildren();
    byId("ticketCount").textContent = "Showing " + visible.length + " of " + tickets.length + " tickets";
    updateCompletionSummary();
    if (!visible.length) {
        const message = document.createElement("p");
        message.className = "empty-message";
        message.textContent = !project ? "Select a project to view tickets." :
            tickets.length ? "No tickets match your search or filter." : "No tickets yet. Add your first ticket.";
        container.append(message);
    }
    visible.forEach(ticket => {
        const card = document.createElement("article");
        card.className = "ticket-card priority-" + ticket.priority.toLowerCase();
        const heading = document.createElement("h3");
        heading.textContent = ticket.title;
        if (ticket.status === "Completed") heading.className = "completed";
        const description = document.createElement("p");
        description.textContent = ticket.description;
        const details = document.createElement("p");
        details.textContent = ticket.priority + " priority · " + ticket.status;
        const actions = document.createElement("div");
        actions.className = "ticket-actions";
        actions.append(
            makeButton(ticket.status === "Completed" ? "Mark Pending" : "Mark Completed", () => toggleTicketStatus(ticket.id)),
            makeButton("Edit", () => editTicket(ticket.id)),
            makeButton("Delete", () => deleteTicket(ticket.id))
        );
        card.append(heading, description, details, actions);
        container.append(card);
    });
}

function showTicketModal() {
    byId("ticketModal").style.display = "flex";
    byId("ticketTitle").focus();
}

function openTicketModal() {
    if (!selectedProject()) return;
    resetTicketModal();
    showTicketModal();
}

function closeTicketModal() {
    byId("ticketModal").style.display = "none";
    resetTicketModal();
}

function resetTicketModal() {
    editingTicketId = null;
    byId("ticketForm").reset();
    byId("modalHeading").textContent = "Create Ticket";
    byId("submitTicketBtn").textContent = "Create Ticket";
    ["titleError", "descriptionError", "priorityError"].forEach(id => byId(id).textContent = "");
}

function saveData() {
    try {
        localStorage.setItem(storageKey, JSON.stringify({ projects, nextTicketId }));
    } catch {
        byId("storageNotice").textContent = "Changes could not be saved in this browser.";
    }
}

function loadData() {
    try {
        const saved = JSON.parse(localStorage.getItem(storageKey) || "{}");
        projects = Array.isArray(saved.projects) ? saved.projects : [];
        projects.forEach(project => {
            if (!Array.isArray(project.tickets)) project.tickets = [];
            project.tickets.forEach(ticket => { ticket.status ||= "Pending"; });
        });
        const highestId = Math.max(0, ...projects.flatMap(project => project.tickets.map(ticket => Number(ticket.id) || 0)));
        nextTicketId = Math.max(highestId + 1, Number(saved.nextTicketId) || 1);
    } catch {
        projects = [];
        nextTicketId = 1;
    }
    selectProject(null);
}

byId("addProjectBtn").addEventListener("click", createProject);
byId("projectName").addEventListener("keydown", event => {
    if (event.key === "Enter") createProject();
});
byId("openTicketModal").addEventListener("click", openTicketModal);
byId("closeModal").addEventListener("click", closeTicketModal);
byId("ticketForm").addEventListener("submit", event => {
    event.preventDefault();
    if (editingTicketId === null) createTicket();
    else saveTicketChanges();
});
byId("searchInput").addEventListener("input", searchTickets);
byId("priorityFilter").addEventListener("change", event => filterTickets(event.target.value));
byId("renameProjectBtn").addEventListener("click", renameProject);
byId("deleteProjectBtn").addEventListener("click", deleteProject);
document.addEventListener("keydown", event => {
    if (event.key === "Escape" && byId("ticketModal").style.display === "flex") closeTicketModal();
});
byId("ticketModal").addEventListener("click", event => {
    if (event.target === byId("ticketModal")) closeTicketModal();
});
loadData();

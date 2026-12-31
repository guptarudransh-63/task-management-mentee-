
// ======================================
// GLOBAL VARIABLES
// ======================================

let projects = [];

let selectedProjectId = null;

let nextTicketId = 1;

let currentSearch = "";

let currentFilter = "All";

let editingTicketId = null;


// ======================================
// TASK 1: PROJECT VALIDATION
// ======================================

function validateProjectName(name, excludeId = null) {

    // TODO: Trim spaces
    // TODO: Validate empty name
    // TODO: Validate length
    // TODO: Check duplicate project names

}


function createProject() {

    // TODO: Get input
    // TODO: Validate project name
    // TODO: Create project
    // TODO: Update project list
    // TODO: Save data

}


// ======================================
// TASK 2: TICKET VALIDATION
// ======================================

function validateTicket(title, description, priority) {

    // TODO: Validate title
    // TODO: Validate description
    // TODO: Validate priority
    // TODO: Check selected project

}


// ======================================
// TASK 3: CREATE TICKET
// ======================================

function createTicket() {

    // TODO: Get form values
    // TODO: Validate inputs
    // TODO: Create ticket object
    // TODO: Assign unique ID
    // TODO: Set status to Pending
    // TODO: Add ticket to selected project

}


// ======================================
// TASK 4: EDIT TICKET
// ======================================

function editTicket(ticketId) {

    // TODO: Find selected ticket
    // TODO: Open modal
    // TODO: Populate existing ticket details
    // TODO: Change modal heading and button

}


function saveTicketChanges() {

    // TODO: Validate updated information
    // TODO: Update existing ticket
    // TODO: Preserve ID and status
    // TODO: Save changes

}


// ======================================
// TASK 5: DELETE TICKET
// ======================================

function deleteTicket(ticketId) {

    // TODO: Ask for confirmation
    // TODO: Delete selected ticket
    // TODO: Update UI

}


// ======================================
// TASK 6: SEARCH TICKETS
// ======================================

function searchTickets() {

    // TODO: Get search query
    // TODO: Search title and description
    // TODO: Ignore case and surrounding spaces

}


// ======================================
// TASK 7: FILTER BY PRIORITY
// ======================================

function filterTickets(priority) {

    // TODO: Update current filter
    // TODO: Filter active project's tickets
    // TODO: Combine search and filtering

}


// ======================================
// TASK 8: COMPLETED / PENDING
// ======================================

function toggleTicketStatus(ticketId) {

    // TODO: Toggle ticket status
    // TODO: Save and update UI

}


function updateCompletionSummary() {

    // TODO: Count completed tickets
    // TODO: Display completion summary

}


// ======================================
// TASK 9: RENAME PROJECT
// ======================================

function renameProject() {

    // TODO: Get new name
    // TODO: Validate new name
    // TODO: Update selected project

}


// ======================================
// TASK 10: DELETE PROJECT
// ======================================

function deleteProject() {

    // TODO: Confirm deletion
    // TODO: Delete selected project
    // TODO: Reset workspace

}


// ======================================
// PROJECT SELECTION
// ======================================

function selectProject(projectId) {

    // TODO: Update selected project
    // TODO: Reset search and filter
    // TODO: Update sidebar
    // TODO: Render tickets

}


// ======================================
// RENDER FUNCTIONS
// ======================================

function renderProjects() {

    // TODO: Display projects in sidebar

}


function renderTickets() {

    // TODO: Get selected project's tickets
    // TODO: Apply search and filter
    // TODO: Create ticket cards
    // TODO: Display empty state
    // TODO: Update ticket count

}


// ======================================
// MODAL FUNCTIONS
// ======================================

function openTicketModal() {

    // TODO: Open modal

}


function closeTicketModal() {

    // TODO: Close modal
    // TODO: Discard unsaved changes
    // TODO: Reset form

}


function resetTicketModal() {

    // TODO: Clear form
    // TODO: Reset modal to create mode

}


// ======================================
// LOCAL STORAGE
// ======================================

function saveData() {

    // TODO: Save projects
    // TODO: Save nextTicketId

}


function loadData() {

    // TODO: Retrieve saved projects
    // TODO: Retrieve nextTicketId
    // TODO: Handle first visit
    // TODO: Restore missing ticket status
    // TODO: Render projects

}


// ======================================
// EVENT LISTENERS
// ======================================

// Project creation
document.getElementById("addProjectBtn")
    .addEventListener("click", createProject);


// Ticket modal
document.getElementById("openTicketModal")
    .addEventListener("click", openTicketModal);


// Close modal
document.getElementById("closeModal")
    .addEventListener("click", closeTicketModal);


// Ticket form submission
document.getElementById("ticketForm")
    .addEventListener("submit", function(event) {

        event.preventDefault();

        // TODO: Decide whether to create or edit ticket

    });


// Search
document.getElementById("searchInput")
    .addEventListener("input", searchTickets);


// Priority filter
document.getElementById("priorityFilter")
    .addEventListener("change", function() {

        filterTickets(this.value);

    });


// Rename project
document.getElementById("renameProjectBtn")
    .addEventListener("click", renameProject);


// Delete project
document.getElementById("deleteProjectBtn")
    .addEventListener("click", deleteProject);


// TODO: Add Escape key event listener


// ======================================
// APPLICATION INITIALIZATION
// ======================================

loadData();

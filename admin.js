
// GGC 2.0 - Admin Authentication

const loginSection = document.getElementById("loginSection");
const dashboardSection = document.getElementById("dashboardSection");
const googleLogin = document.getElementById("googleLogin");
const logoutButton = document.getElementById("logoutButton");
const loginStatus = document.getElementById("loginStatus");
const adminWelcome = document.getElementById("adminWelcome");
const adminRole = document.getElementById("adminRole");

const ADMIN_REDIRECT =
    "https://ggc-eta.vercel.app/admin.html";

// Display login page
function showLogin(message = "") {
    document.body.classList.remove("dashboard-active");
    dashboardSection.hidden = true;
    loginSection.hidden = false;
    loginStatus.textContent = message;
    googleLogin.disabled = false;
}

// Sign in with Google
googleLogin.addEventListener("click", async () => {
    googleLogin.disabled = true;
    loginStatus.textContent = "Connecting to Google...";

    try {
        const { error } = await ggcDB.auth.signInWithOAuth({
            provider: "google",
            options: {
                redirectTo: ADMIN_REDIRECT,
                queryParams: {
                    prompt: "select_account"
                }
            }
        });

        if (error) throw error;

    } catch (error) {
        showLogin("Unable to sign in. Please try again.");
        console.error(error.message);
    }
});

// Verify administrator permissions
async function checkAdminAccess() {
    dashboardSection.hidden = true;
    googleLogin.disabled = true;

    try {
        const { data: { user }, error: authError } =
            await ggcDB.auth.getUser();

        if (authError || !user) {
            showLogin();
            return;
        }

        loginStatus.textContent =
            "Verifying administrator access...";

        const { data: admin, error } = await ggcDB
            .from("admins")
            .select("full_name, role, is_active")
            .eq("email", user.email.toLowerCase())
            .eq("is_active", true)
            .maybeSingle();

        if (error) throw error;

        if (!admin) {
            await ggcDB.auth.signOut();

            showLogin(
                "Access denied. This account is not an authorised GGC administrator."
            );

            return;
        }

        adminWelcome.textContent =
            `Welcome, ${admin.full_name}!`;

        adminRole.textContent =
            admin.role === "super_admin"
                ? "Super Administrator"
                : "Administrator";

        loginStatus.textContent = "";
        loginSection.hidden = true;
        dashboardSection.hidden = false;
        document.body.classList.add("dashboard-active");

    } catch (error) {
        console.error(error.message);

        showLogin(
            "Unable to verify administrator access. Please try again."
        );
    }
}

// Sign out
logoutButton.addEventListener("click", async () => {
    logoutButton.disabled = true;

    try {
        const { error } = await ggcDB.auth.signOut();

        if (error) throw error;

        showLogin("You have been signed out.");

    } catch (error) {
        dashboardSection.hidden = true;
        showLogin("Sign out failed. Please try again.");
        console.error(error.message);

    } finally {
        logoutButton.disabled = false;
    }
});

// Hide dashboard if the session ends
ggcDB.auth.onAuthStateChange((event) => {
    if (event === "SIGNED_OUT") {
        showLogin();
    }
});

// Check login when the page loads
checkAdminAccess();


// =========================================
// GGC - Dashboard Navigation
// =========================================

const dashboardLinks =
    document.querySelectorAll(".dashboard-link");

const dashboardPages =
    document.querySelectorAll(".dashboard-page");

function openDashboardPage(pageName) {

    if (dashboardSection.hidden) return;

    const targetPage = Array.from(dashboardPages)
        .find(page => page.dataset.view === pageName);

    if (!targetPage) return;

    dashboardPages.forEach(page => {
        page.hidden = page.dataset.view !== pageName;
    });

    dashboardLinks.forEach(link => {

        const isActive = link.dataset.page === pageName;

        link.classList.toggle("active", isActive);

        if (isActive) {
            link.setAttribute("aria-current", "page");
        } else {
            link.removeAttribute("aria-current");
        }

    });

    window.scrollTo(0, 0);
}

dashboardLinks.forEach(link => {

    link.addEventListener("click", () => {
        openDashboardPage(link.dataset.page);
    });

});

document.querySelectorAll("[data-open-page]")
    .forEach(button => {

        button.addEventListener("click", () => {
            openDashboardPage(button.dataset.openPage);
        });

    });

// =========================================
// GGC - Event Management System
// =========================================

const eventForm = document.getElementById("eventForm");
const eventFormPanel = document.getElementById("eventFormPanel");
const eventFormStatus = document.getElementById("eventFormStatus");
const eventListStatus = document.getElementById("eventListStatus");
const adminEventList = document.getElementById("adminEventList");

const createEventButton =
    document.getElementById("createEventButton");

const cancelEventButton =
    document.getElementById("cancelEventButton");

// Open event creation form

createEventButton.addEventListener("click", () => {

    eventForm.reset();
    eventFormStatus.textContent = "";
    eventFormPanel.hidden = false;

    eventFormPanel.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

    eventForm.elements.title.focus();
});

// Close event creation form

cancelEventButton.addEventListener("click", () => {

    eventFormPanel.hidden = true;
    eventForm.reset();
    eventFormStatus.textContent = "";

});

// Save event to Supabase

eventForm.addEventListener("submit", async (e) => {

    e.preventDefault();

    if (dashboardSection.hidden) return;

    const formData = new FormData(eventForm);

    const status = e.submitter?.value === "published"
        ? "published"
        : "draft";

    const deadline = formData.get("registration_deadline");

    const eventData = {

        title: formData.get("title").trim(),

        description: formData.get("description").trim(),

        event_type: formData.get("event_type"),

        event_date: formData.get("event_date"),

        start_time: formData.get("start_time") || null,

        end_time: formData.get("end_time") || null,

        venue: formData.get("venue").trim(),

        poster_url:
            formData.get("poster_url").trim() || null,

        max_participants:
            formData.get("max_participants")
                ? Number(formData.get("max_participants"))
                : null,

        registration_deadline:
            deadline
                ? new Date(deadline + "+05:30").toISOString()
                : null,

        registration_open:
            status === "published" &&
            formData.has("registration_open"),

        od_enabled:
            formData.has("od_enabled"),

        status: status

    };

    if (!eventData.title ||
        !eventData.description ||
        !eventData.venue) {

        eventFormStatus.textContent =
            "Please complete all required fields.";

        return;
    }

    if (eventData.end_time <= eventData.start_time) {

        eventFormStatus.textContent =
            "End time must be later than start time.";

        return;
    }

    if (eventData.poster_url &&
        !eventData.poster_url.startsWith("https://")) {

        eventFormStatus.textContent =
            "Please use an HTTPS poster URL.";

        return;
    }

    const eventStart = new Date(
        eventData.event_date + "T" +
        eventData.start_time + "+05:30"
    );

    if (eventData.registration_deadline &&
        new Date(eventData.registration_deadline) > eventStart) {

        eventFormStatus.textContent =
            "Registration deadline must be before the event starts.";

        return;
    }

    if (eventData.registration_open &&
        eventData.registration_deadline &&
        new Date(eventData.registration_deadline) <= new Date()) {

        eventFormStatus.textContent =
            "The registration deadline has already passed.";

        return;
    }

    const buttons = eventForm.querySelectorAll("button");

    buttons.forEach(button => button.disabled = true);

    eventFormStatus.style.color = "#5f6368";
    eventFormStatus.textContent = "Saving event...";

    try {

        const { error } = await ggcDB
            .from("events")
            .insert([eventData]);

        if (error) throw error;

        eventForm.reset();
        eventFormPanel.hidden = true;

        await loadAdminEvents();

        eventListStatus.style.color = "#137333";

        eventListStatus.textContent =
            status === "published"
                ? "Event published successfully."
                : "Event saved as draft.";

    } catch (error) {

        console.error(error);

        eventFormStatus.style.color = "#c5221f";

        eventFormStatus.textContent =
            "Unable to save event: " + error.message;

    } finally {

        buttons.forEach(button => button.disabled = false);

    }

});

// Retrieve events from Supabase

async function loadAdminEvents() {

    if (dashboardSection.hidden) return;

    eventListStatus.style.color = "#5f6368";
    eventListStatus.textContent = "Loading events...";

    try {

        const { data: events, error } = await ggcDB
            .from("events")
            .select("*")
            .order("event_date", { ascending: false });

        if (error) throw error;

        if (dashboardSection.hidden) return;

        adminEventList.replaceChildren();

        document.getElementById("totalEvents").textContent =
            events.length;

        eventListStatus.textContent = "";

        if (!events.length) {

            const empty = document.createElement("p");

            empty.textContent =
                "No events yet. Create your first GGC event!";

            adminEventList.appendChild(empty);

            return;
        }

        events.forEach(event => {

            const card = document.createElement("article");
            card.className = "admin-event-card";

            const icon = document.createElement("div");
            icon.className = "admin-event-icon";
            icon.textContent = "📅";

            const info = document.createElement("div");
            info.className = "admin-event-info";

            const title = document.createElement("h3");
            title.textContent = event.title;

            const details = document.createElement("p");

            const formattedDate = new Date(
                event.event_date + "T00:00:00+05:30"
            ).toLocaleDateString("en-IN", {
                day: "numeric",
                month: "long",
                year: "numeric",
                timeZone: "Asia/Kolkata"
            });

            details.textContent =
                event.event_type + " • " +
                formattedDate + " • " +
                (event.venue || "Venue to be announced");

            const status = document.createElement("span");
            status.className = "event-status " + event.status;
            status.textContent = event.status;

            info.append(title, details);
            card.append(icon, info, status);

            adminEventList.appendChild(card);

        });

    } catch (error) {

        console.error(error);

        eventListStatus.style.color = "#c5221f";

        eventListStatus.textContent =
            "Unable to load events: " + error.message;

    }

}

// Load events after successful administrator login

const eventDashboardObserver = new MutationObserver(() => {

    if (!dashboardSection.hidden) {
        loadAdminEvents();
    } else {
        adminEventList.replaceChildren();
        eventForm.reset();
        eventFormPanel.hidden = true;
        eventFormStatus.textContent = "";
        eventListStatus.textContent = "";
        document.getElementById("totalEvents").textContent = "—";
    }

});

eventDashboardObserver.observe(dashboardSection, {
    attributes: true,
    attributeFilter: ["hidden"]
});

if (!dashboardSection.hidden) {
    loadAdminEvents();
}

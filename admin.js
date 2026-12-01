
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

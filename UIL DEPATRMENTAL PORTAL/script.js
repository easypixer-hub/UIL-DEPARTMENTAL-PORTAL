const appShell = document.getElementById("appShell");
const sidebar = document.getElementById("sidebar");
const sidebarOverlay = document.getElementById("sidebarOverlay");
const menuButton = document.getElementById("menuButton");
const dashboardView = document.getElementById("dashboardView");
const placeholderView = document.getElementById("placeholderView");
const coursesView = document.getElementById("coursesView");
const placeholderTitle = document.getElementById("placeholderTitle");
const placeholderText = document.getElementById("placeholderText");
const toast = document.getElementById("toast");

const courses = [
  { code: "CSC 401", title: "Database Management Systems", lecturer: "Dr. A. Bello", units: 3, progress: 72, status: "active", color: "green", semester: "Second Semester" },
  { code: "CSC 405", title: "Computer Networks", lecturer: "Prof. K. Ibrahim", units: 3, progress: 58, status: "active", color: "blue", semester: "Second Semester" },
  { code: "CSC 409", title: "Software Engineering", lecturer: "Dr. M. Adeyemi", units: 3, progress: 64, status: "active", color: "purple", semester: "Second Semester" },
  { code: "CSC 411", title: "Artificial Intelligence", lecturer: "Dr. S. Yusuf", units: 3, progress: 45, status: "active", color: "amber", semester: "Second Semester" },
  { code: "CSC 313", title: "Operating Systems", lecturer: "Prof. T. Ola", units: 3, progress: 100, status: "completed", color: "teal", semester: "Second Semester" },
  { code: "CSC 315", title: "Data Structures and Algorithms", lecturer: "Dr. R. Musa", units: 3, progress: 100, status: "completed", color: "red", semester: "Second Semester" },
  { code: "CSC 301", title: "Compiler Construction", lecturer: "Dr. F. Salihu", units: 3, progress: 100, status: "completed", color: "purple", semester: "First Semester" },
  { code: "CSC 303", title: "Digital Computer Design", lecturer: "Prof. K. Ibrahim", units: 3, progress: 100, status: "completed", color: "green", semester: "First Semester" }
];

let courseStatusFilter = "all";

function renderCourses() {
  const courseGrid = document.getElementById("courseGrid");
  const search = document.getElementById("courseSearch").value.trim().toLowerCase();
  const semester = document.getElementById("semesterFilter").value;
  const semesterCourses = courses.filter((course) => course.semester === semester);
  document.getElementById("allCount").textContent = semesterCourses.length;
  document.getElementById("activeCount").textContent = semesterCourses.filter((course) => course.status === "active").length;
  document.getElementById("completedCount").textContent = semesterCourses.filter((course) => course.status === "completed").length;
  const filtered = courses.filter((course) => {
    const matchesStatus = courseStatusFilter === "all" || course.status === courseStatusFilter;
    const matchesSemester = course.semester === semester;
    const matchesSearch = `${course.code} ${course.title} ${course.lecturer}`.toLowerCase().includes(search);
    return matchesStatus && matchesSemester && matchesSearch;
  });

  if (!filtered.length) {
    courseGrid.innerHTML = '<div class="course-empty">No courses match your search or selected filter.</div>';
    return;
  }

  courseGrid.innerHTML = filtered.map((course) => `
    <article class="course-card">
      <div class="course-banner ${course.color}">
        <span class="course-code">${course.code}</span>
        <span class="course-units">${course.units} credit units</span>
      </div>
      <div class="course-body">
        <div class="course-status-row">
          <span class="course-status ${course.status}">${course.status}</span>
          <span class="course-percent">${course.progress}%</span>
        </div>
        <h2>${course.title}</h2>
        <p class="course-lecturer">${course.lecturer}</p>
        <div class="progress-track" aria-label="${course.progress}% complete">
          <div class="progress-fill" style="width:${course.progress}%"></div>
        </div>
        <div class="course-footer">
          <button class="course-action" type="button" data-course-action="details" data-course-code="${course.code}">View details</button>
          <button class="course-action primary" type="button" data-course-action="materials" data-course-code="${course.code}">Course materials</button>
        </div>
      </div>
    </article>
  `).join("");
}

const viewCopy = {
  dashboard: ["Dashboard", "This section is ready for personalized department activity."],
  courses: ["My Courses", "Browse your registered courses, materials, and course progress."],
  assignments: ["Assignments", "Review active assignments, submissions, and upcoming deadlines."],
  announcements: ["Announcements", "Read important department notices and academic updates."],
  schedule: ["Schedule", "View lectures, practical sessions, and departmental events."],
  settings: ["Settings", "Manage your profile, password, and portal preferences."]
};

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(showToast.timeout);
  showToast.timeout = window.setTimeout(() => toast.classList.remove("show"), 2600);
}

function closeSidebar() {
  sidebar.classList.remove("open");
  sidebarOverlay.classList.remove("show");
}

function changeView(viewName) {
  if (viewName === "dashboard") {
    dashboardView.hidden = false;
    placeholderView.hidden = true;
    coursesView.hidden = true;
  } else if (viewName === "courses") {
    dashboardView.hidden = true;
    placeholderView.hidden = true;
    coursesView.hidden = false;
    renderCourses();
  } else {
    dashboardView.hidden = true;
    placeholderView.hidden = false;
    coursesView.hidden = true;
    const copy = viewCopy[viewName] || viewCopy.dashboard;
    placeholderTitle.textContent = copy[0];
    placeholderText.textContent = copy[1];
  }

  document.querySelectorAll(".nav-item[data-view]").forEach((item) => {
    item.classList.toggle("active", item.dataset.view === viewName);
  });
  closeSidebar();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

menuButton.addEventListener("click", () => {
  sidebar.classList.add("open");
  sidebarOverlay.classList.add("show");
});

sidebarOverlay.addEventListener("click", closeSidebar);

document.querySelectorAll("[data-view]").forEach((item) => {
  item.addEventListener("click", () => changeView(item.dataset.view));
});

document.querySelectorAll("[data-view-target]").forEach((item) => {
  item.addEventListener("click", () => changeView(item.dataset.viewTarget));
});

document.querySelectorAll(".course-tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    courseStatusFilter = tab.dataset.status;
    document.querySelectorAll(".course-tab").forEach((item) => item.classList.toggle("active", item === tab));
    renderCourses();
  });
});

document.getElementById("courseSearch").addEventListener("input", renderCourses);
document.getElementById("semesterFilter").addEventListener("change", renderCourses);

document.getElementById("courseGrid").addEventListener("click", (event) => {
  const button = event.target.closest("[data-course-action]");
  if (!button) return;

  const course = courses.find((item) => item.code === button.dataset.courseCode);
  if (!course) return;

  if (button.dataset.courseAction === "details") {
    showToast(`${course.code}: ${course.title} — ${course.lecturer}`);
  } else {
    showToast(`Opening ${course.code} course materials`);
  }
});

document.getElementById("viewScheduleButton").addEventListener("click", () => {
  changeView("schedule");
});

document.getElementById("notificationButton").addEventListener("click", (event) => {
  event.currentTarget.querySelector(".notification-dot")?.remove();
  showToast("You have 3 new notifications");
});

document.getElementById("profileButton").addEventListener("click", () => {
  document.getElementById("loginModal").hidden = false;
});

document.getElementById("loginForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const matriculationNumber = document.getElementById("matriculationInput").value;
  if (!matriculationNumber.includes("/") || !matriculationNumber.toUpperCase().includes("IL")) {
    showToast("Invalid credentials");
    return;
  }

  document.getElementById("loginModal").hidden = true;
  appShell.inert = false;
  const department = document.getElementById("departmentSelect").value;
  showToast(`Signed in successfully — ${department}`);
});

document.getElementById("searchInput").addEventListener("keydown", (event) => {
  if (event.key === "Enter" && event.currentTarget.value.trim()) {
    showToast(`Searching for "${event.currentTarget.value.trim()}"`);
  }
});

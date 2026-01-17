const menuBtn = document.getElementById("menuBtn");
const sidebar = document.getElementById("sidebar");
const overlay = document.getElementById("overlay");

menuBtn.onclick = () => {
  sidebar.classList.add("open");
  overlay.classList.add("show");
};

overlay.onclick = () => {
  sidebar.classList.remove("open");
  overlay.classList.remove("show");
};

function goLogin() {
  window.location.href = "login.html";
}

function goSignup() {
  window.location.href = "signup.html";
}

const searchInput = document.querySelector(".search");

searchInput.addEventListener("mouseenter", () => {
  searchInput.placeholder = "UI / UX Design";
});

searchInput.addEventListener("mouseleave", () => {
  searchInput.placeholder = "What do want to learn?";
});

searchInput.addEventListener("focus", () => {
  searchInput.placeholder = "UI / UX Design";
});

searchInput.addEventListener("blur", () => {
  searchInput.placeholder = "What do want to learn?";
});


const filterButtons = document.querySelectorAll(".filter-btn");
const courseLinks = document.querySelectorAll(".course-link");

filterButtons.forEach(btn => {
  btn.addEventListener("click", () => {

    // active button
    filterButtons.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");

    const filter = btn.dataset.filter;

    courseLinks.forEach(link => {
      const card = link.querySelector(".course-card");
      const category = card.dataset.category;

      if (filter === "all" || category === filter) {
        link.style.display = "block";   // SHOW anchor
      } else {
        link.style.display = "none";    // HIDE anchor (NO GAP)
      }
    });
  });
});


// scrollable cards section for instructer

const carousel = document.getElementById("carousel");
const nextBtn = document.getElementById("nextBtn");
const prevBtn = document.getElementById("prevBtn");

nextBtn.addEventListener("click", () => {
  carousel.scrollBy({ left: 260, behavior: "smooth" });
});

prevBtn.addEventListener("click", () => {
  carousel.scrollBy({ left: -260, behavior: "smooth" });
});

//testimonials

const carousel1 = document.getElementById("testimonialCarousel");
const next = document.getElementById("nextTestimonial");
const prev = document.getElementById("prevTestimonial");

next.addEventListener("click", () => {
  carousel1.scrollBy({ left: 330, behavior: "smooth" });
});

prev.addEventListener("click", () => {
  carousel1.scrollBy({ left: -330, behavior: "smooth" });
});

//faq section

const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach(item => {
  const question = item.querySelector(".faq-question");

  question.addEventListener("click", () => {

    // Close others
    faqItems.forEach(i => {
      if (i !== item) i.classList.remove("active");
    });

    // Toggle current
    item.classList.toggle("active");
  });
});

document.addEventListener("DOMContentLoaded", function() {
    const courseSearch = document.getElementById("courseSearch");

    // Correct course filenames
    const courses = {
        "python fullstack": "python-fullstack.html",
        "java fullstack": "java-fullstack.html",
        "mern stack": "mern-stack.html",
        "ui/ux design": "ui-ux-design.html",
        "digital marketing": "digital-marketing.html",
        "data science": "data-science.html",
        "nodejs backend": "nodejs-backend.html",
        "aws": "aws.html",
        "frontend developer": "frontend.html",
        "mobile app development": "mobileapp-development.html",
        "software testing": "software-testing.html"
    };

    courseSearch.addEventListener("keypress", function(e) {
        if (e.key === "Enter") {
            const query = courseSearch.value.trim().toLowerCase();

            // Partial match search
            const matchedCourse = Object.keys(courses).find(course =>
                course.includes(query)
            );

            if (matchedCourse) {
                window.location.href = courses[matchedCourse];
            } else {
                alert("Course not found! Please check your spelling or try another course.");
            }
        }
    });
});
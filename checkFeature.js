document.addEventListener("click", function (e) {
    if (e.target.classList.contains("uncheck")) {
        const parent = e.target.closest(".list-remain");

        e.target.style.display = "none";
        e.target.nextElementSibling.style.display = "inline-block";

        parent.classList.add("completed");

        const container = document.querySelector(".app-body");
        container.appendChild(parent);

        saveTasks();
    }


    if (e.target.classList.contains("check")) {
        const parent = e.target.closest(".list-remain");

        e.target.style.display = "none";
        e.target.previousElementSibling.style.display = "inline-block";

        parent.classList.remove("completed");

        const container = document.querySelector(".app-body");
        container.insertBefore(parent, container.querySelector(".search-field").nextSibling);

        saveTasks();
    }
});
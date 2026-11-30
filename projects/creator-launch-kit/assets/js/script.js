
 // ==========================================
 // CREATOR LAUNCH KIT
 // Main JavaScript File
 // ==========================================

document.addEventListener("DOMContentLoaded", function () {

    // ======================================
    // 1. RELEASE PREPARATION CHECKLIST
    // ======================================

    // Find all checklist tasks
    const tasks = document.querySelectorAll(".task");

    // Find the progress display
    const progressText = document.getElementById("progress");

    // Storage key
    const storageKey = "creatorLaunchKitChecklist";

    // Restore saved checklist progress
    function loadProgress() {

        try {

            const savedProgress = localStorage.getItem(storageKey);

            if (!savedProgress) {
                return;
            }

            const completedTasks = JSON.parse(savedProgress);

            // Validate saved data
            if (!Array.isArray(completedTasks)) {
                return;
            }

            // Restore checkbox states
            tasks.forEach(function (task, index) {

                if (typeof completedTasks[index] === "boolean") {
                    task.checked = completedTasks[index];
                }

            });

        } catch (error) {

            console.error("Could not load saved progress:", error);

        }

    }

    // Save checklist progress
    function saveProgress() {

        try {

            const completedTasks = Array.from(tasks).map(function (task) {
                return task.checked;
            });

            localStorage.setItem(
                storageKey,
                JSON.stringify(completedTasks)
            );

        } catch (error) {

            console.error("Could not save progress:", error);

        }

    }

    // Calculate completed tasks
    function updateProgress() {

        const totalTasks = tasks.length;

        let completedTasks = 0;

        // Count checked tasks
        tasks.forEach(function (task) {

            if (task.checked) {
                completedTasks++;
            }

        });

        // Calculate percentage
        const percentage = totalTasks === 0
            ? 0
            : Math.round((completedTasks / totalTasks) * 100);

        // Update progress display
        if (progressText) {

            progressText.textContent =
                "Progress: " + percentage + "%";

        }

    }

    // Restore saved progress before updating display
    loadProgress();

    // Listen for checkbox changes
    tasks.forEach(function (task) {

        task.addEventListener("change", function () {

            saveProgress();
            updateProgress();

        });

    });

    // Display initial progress
    updateProgress();


    // ======================================
    // 2. SOCIAL MEDIA ANNOUNCEMENT GENERATOR
    // ======================================

    // Find announcement form elements
    const creatorName = document.getElementById("creatorName");
    const projectTitle = document.getElementById("projectTitle");
    const releaseDate = document.getElementById("releaseDate");
    const projectCategory = document.getElementById("projectCategory");

    const generateButton = document.getElementById("generateAnnouncement");
    const announcementOutput = document.getElementById("announcementOutput");
    const copyButton = document.getElementById("copyAnnouncement");

    // Generate promotional announcement
    function generateAnnouncement() {

        // Check required elements
        if (
            !creatorName ||
            !projectTitle ||
            !releaseDate ||
            !projectCategory ||
            !announcementOutput
        ) {
            return;
        }

        // Get input values
        const creator = creatorName.value.trim();
        const project = projectTitle.value.trim();
        const date = releaseDate.value;
        const category = projectCategory.value.trim();

        // Validate inputs
        if (!creator || !project || !date || !category) {

            announcementOutput.textContent =
                "Please complete all fields before generating your announcement.";

            return;
        }

        // Format release date
        const formattedDate = new Date(date + "T00:00:00")
            .toLocaleDateString("en-ZA", {
                day: "numeric",
                month: "long",
                year: "numeric"
            });

        // Build announcement
        const announcement = `
🚀 NEW PROJECT ANNOUNCEMENT!

Get ready for something exciting!

Creator: ${creator}

Project: ${project}

Category: ${category}

Release Date: ${formattedDate}

Stay connected, show your support, and be part of the journey!

#CreatorLaunchKit #IndependentCreators #NewProject
        `.trim();

        // Display announcement
        announcementOutput.textContent = announcement;

    }

    // Generate button event
    if (generateButton) {

        generateButton.addEventListener("click", generateAnnouncement);

    }


    // ======================================
    // 3. COPY ANNOUNCEMENT
    // ======================================

    if (copyButton && announcementOutput) {

        copyButton.addEventListener("click", async function () {

            const announcement = announcementOutput.textContent.trim();

            if (!announcement) {

                announcementOutput.textContent =
                    "Generate an announcement before copying.";

                return;
            }

            try {

                await navigator.clipboard.writeText(announcement);

                copyButton.textContent = "Copied!";

            } catch (error) {

                announcementOutput.textContent =
                    announcement + "\n\nCopy failed. Please select and copy the text manually.";

                console.error("Copy failed:", error);

            }

        });

    }

});

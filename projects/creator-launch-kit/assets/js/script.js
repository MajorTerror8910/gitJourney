
// Creator Launch Kit
// Main JavaScript file

document.addEventListener("DOMContentLoaded", function () {

    // Find all checklist tasks
    const tasks = document.querySelectorAll(".task");

    // Find the progress display
    const progressText = document.getElementById("progress");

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

        // Display progress
        progressText.textContent = "Progress: " + percentage + "%";
    }

    // Listen for checkbox changes
    tasks.forEach(function (task) {

        task.addEventListener("change", updateProgress);

    });

    // Initial progress
    updateProgress();

});

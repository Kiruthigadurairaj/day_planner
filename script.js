    const taskInput = document.getElementById("taskInput");
    const addTaskBtn = document.getElementById("addTaskBtn");
    const taskList = document.getElementById("taskList");
    const taskCounter = document.getElementById("taskCounter");
    const futureInputs = document.getElementById("futureInputs");
    const dateInput = document.getElementById("dateInput");
    const timeInput = document.getElementById("timeInput");
    const taskTypeRadios = document.querySelectorAll("input[name='taskType']");
    const modeToggle = document.getElementById("modeToggle");

    function updateCounter() {
      const count = taskList.querySelectorAll("li").length;
      taskCounter.textContent = `You have ${count} task${count !== 1 ? "s" : ""}`;
    }

    function getCurrentDateTime() {
      const now = new Date();
      const date = now.toLocaleDateString('en-GB');
      const time = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      return `${date} ${time}`;
    }

    function createTask(text, when) {
      const li = document.createElement("li");
      li.className = "task";

      const deleteBtn = document.createElement("button");
      deleteBtn.textContent = "🗑";
      deleteBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        li.remove();
        updateCounter();
      });

      const span = document.createElement("span");
      span.textContent = text;

      const time = document.createElement("div");
      time.className = "time";
      time.textContent = `Scheduled for: ${when}`;

      li.appendChild(deleteBtn);
      li.appendChild(span);
      li.appendChild(time);

      li.addEventListener("click", () => {
        li.classList.toggle("completed");
      });

      taskList.prepend(li);
      updateCounter();
    }

    function addTask() {
      const text = taskInput.value.trim();
      if (text === "") return alert("Please enter a task!");

      const taskType = document.querySelector("input[name='taskType']:checked").value;
      let when;

      if (taskType === "today") {
        when = getCurrentDateTime();
      } else {
        const date = dateInput.value;
        const time = timeInput.value;
        if (!date || !time) return alert("Please select future date and time.");
        when = `${date.split("-").reverse().join("/")} ${time}`;
      }

      createTask(text, when);
      taskInput.value = "";
      dateInput.value = "";
      timeInput.value = "";
      taskInput.focus();
    }

    addTaskBtn.addEventListener("click", addTask);
    taskInput.addEventListener("keypress", (e) => {
      if (e.key === "Enter") addTask();
    });

    taskTypeRadios.forEach(radio => {
      radio.addEventListener("change", () => {
        futureInputs.style.display = radio.value === "future" ? "flex" : "none";
      });
    });

    // Dark/Light mode toggle
    modeToggle.addEventListener("click", () => {
      document.body.classList.toggle("dark");
    });
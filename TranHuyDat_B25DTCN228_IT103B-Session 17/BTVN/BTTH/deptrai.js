// Khởi tạo dữ liệu ban đầu cho danh sách công việc
const jobs = [
  {
    id: 1,
    name: "Thiết kế giao diện DashBoard dành cho khách hàng",
    status: true,
  },
  {
    id: 2,
    name: "Gửi báo cáo tuần cho quản lí dự án",
    status: true,
  },
  {
    id: 3,
    name: "Họp team brainstorm tính năng mới",
    status: true,
  },
];

// Lấy ra các phần tử trong html
const taskListElement = document.querySelector("#tasksList");
const footerElement = document.querySelector("#footer");
const totalTaskCompleted = document.querySelector("#completedTasks");
const successMessage = document.querySelector("#footer .text-green-600");
const addElement = document.querySelector("#btn-add");

const caculatorJobCompleted = () => {
  return jobs.filter((job) => job.status).length;
};
const renderData = (jobs) => {
  if (Array.isArray(jobs)) {
    return jobs
      .map((job) => {
        return `
                 <div
          class="task-item group flex items-center justify-between p-4 hover:bg-slate-50 dark:hover:bg-border-dark/30 rounded-lg transition-all border-b border-slate-50 dark:border-border-dark/20 last:border-0"
        >
          <div class="flex items-center gap-4 flex-1">
            <label class="relative flex items-center cursor-pointer">
              <input
              ${job.status ? "checked" : ""}
                class="peer h-6 w-6 cursor-pointer appearance-none rounded-full border border-slate-300 dark:border-slate-600 checked:bg-primary checked:border-primary transition-all"
                type="checkbox"
              />
              <span
                class="material-symbols-outlined absolute text-white opacity-0 peer-checked:opacity-100 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-sm pointer-events-none"
                >check</span
              >
            </label>
            ${
              job.status
                ? `<s class="text-slate-700 dark:text-slate-200 font-medium"
              >${job.name}</s
            >`
                : `<span class="text-slate-700 dark:text-slate-200 font-medium"
              >${job.name}</span
            >`
            }
          </div>
          <div
            class="action-buttons flex items-center gap-1 opacity-0 transition-opacity"
          >
            <button
              class="p-2 text-slate-400 hover:text-primary hover:bg-primary/10 rounded-lg transition-all"
            >
              <span class="material-symbols-outlined text-xl">edit</span>
            </button>
            <button
              class="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 rounded-lg transition-all"
            >
              <span class="material-symbols-outlined text-xl">delete</span>
            </button>
          </div>
        </div>
            `;
      })
      .join("");
  }
};

const updateUI = () => {
  taskListElement.innerHTML = renderData(jobs);
  footerRender(jobs);
};
//   Tính toán lại số lượng công việc đã hoàn thành
const footerRender = (jobs) => {
  if (Array.isArray(jobs)) {
    // Nếu mảng chưa có công việc nào
    if (jobs.length === 0) {
      footerElement.style.display = "none";
      return;
    }
    const completed = caculatorJobCompleted();

    footerElement.style.display = "flex";
    if (jobs.length === completed) {
      successMessage.classList.remove("hidden");
      totalTaskCompleted.classList.add("hidden");
    } else {
      successMessage.classList.add("hidden");
      totalTaskCompleted.classList.remove("hidden");

      totalTaskCompleted.innerHTML = ` <span class="text-sm font-bold text-primary">${completed} trên ${jobs.length} công việc</span>`;
    }
    // Nếu có hơn 1 công việc
    // Tất cả công việc đã hoàn thành
  }
};
updateUI();

// Lắng nghe sự kiện
addElement.addEventListener("click", (e) => {});

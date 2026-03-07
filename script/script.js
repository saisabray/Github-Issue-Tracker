const allCardContainer = document.getElementById("all-card-container");
const buttons = document.querySelectorAll(".button");
const allBtn = document.getElementById("allBtn");
const openBtn = document.getElementById("openBtn");
const closedBtn = document.getElementById("closedBtn");
// Load All Issue
const loadIssues = async () => {
  const url = "https://phi-lab-server.vercel.app/api/v1/lab/issues";
  const res = await fetch(url);
  const data = await res.json();
  issueData = data.data;
  displayIssues(issueData);
};
loadIssues();
const displayIssues = (id) => {
  allCardContainer.innerHTML = "";
  id.forEach((issue) => {
    const statusStyle = getStatus(issue.status);
    const card = document.createElement("div");
    card.className = `bg-white mt-4 rounded-md p-5 space-y-3 ${statusStyle.border} card`;
    card.innerHTML = `
    <div class="flex justify-between items-center ">
         <img src="${statusStyle.image}"/>   
        <p  class=" px-6 py-1 rounded-3xl ${getPriorityColor(issue.priority)}">${issue.priority}</p>
      </div>
      <div>
        <h2 class="font-semibold text-[#1F2937] text-[14px]">
         ${issue.title}
        </h2>
        <p class="text-[#64748B] text-[12px] wrap-break-word ">
         ${issue.description}
        </p>
      </div>
      <div class="flex items-center gap-3">
        ${array(issue.labels)}
      </div>
      <hr class="text-yellow-500 -mx-5 border-1" />

      <div>
        <p class="text-[12px] text-[#64748B]">${issue.author}</p>
        <p class="text-[12px] text-[#64748B]">${issue.createdAt}</p>
      </div>
    `;
    allCardContainer.appendChild(card);
  });
  updateCount();
};
const updateCount = () => {
  totalCount.innerText = allCardContainer.children.length + " Issues";
};
const showActive = (id) => {
  buttons.forEach((btn) => {
    btn.classList.remove("btn-primary");
    btn.classList.add("btn-outline");
  });

  id.classList.add("btn-primary");
  id.classList.remove("btn-outline");
};

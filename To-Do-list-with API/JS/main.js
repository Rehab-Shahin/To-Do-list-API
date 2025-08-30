document.querySelector('.selected').addEventListener('click', function() {
  document.querySelector('.dropdown-menu').classList.toggle('show');
});

document.querySelectorAll('.dropdown-item').forEach(item => {
  item.addEventListener('click', function() {
      document.querySelector('.selected').textContent = this.textContent;
      document.querySelector('.dropdown-menu').classList.remove('show');
  });
});

const taskContainer = document.getElementById("task-container");
function loadTasks() {
  const tasks = JSON.parse(localStorage.getItem("allTasks")) || [];
  taskContainer.innerHTML = ''
  displayTask(tasks);
}
loadTasks();

function showForm() {
  document.getElementById("modalOverlay").style.display = "flex";
}

function hideForm() {
  document.getElementById("modalOverlay").style.display = "none";
}

function showStatus(index) {
  document.getElementById("status").style.display = "flex";
}

function hideStatus() {
  document.getElementById("status").style.display = "none";
}


async function addTask() {
  taskContainer.innerHTML = '';
  let taskName = document.querySelector(".taskName");
  let taskDescription = document.querySelector(".taskDescription");
  let startDate = document.querySelector(".startDate");
  let endDate = document.querySelector(".endDate");

  if (!taskName.value || !taskDescription.value || !startDate.value || !endDate.value) {
    alert("يُرجى ملء جميع الحقول قبل الإضافة.");
    return;
  }
    const response = await fetch('https://api.gosorsolutions.com/api/tasks', {
      method: 'POST',
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`
      },
      body: JSON.stringify({
        title: taskName.value,
        description: taskDescription.value,
        status: "New Task",
        delivery_date: endDate.value,
        createdAt: startDate.value
      })
    });
    await getallTasks();
    loadTasks();

    taskName.value = "";
    taskDescription.value = "";
    startDate.value = "";
    endDate.value = "";
    hideForm();

  }


token = Cookies.get('token')
const getallTasks = async () => {
    const res = await fetch('https://api.gosorsolutions.com/api/tasks', {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      }
    });

    const data = await res.json();
    localStorage.setItem('allTasks', JSON.stringify(data.data));

  }

getallTasks()

function displayTask(tasks) {
  taskContainer.innerHTML = '';
  tasks.forEach((task, index) => {
    taskContainer.innerHTML += `
      <div class="col-lg-4">
        <div class="task">
          <h3>${task.title}</h3>
          <p class="text-secondary">${task.description}</p>
          <hr>
          <div class="d-flex justify-content-between">
            <p><strong>Start Date: </strong> ${task.createdAt}</p>
            <strong class="newStatus">${task.status}</strong>
          </div>
          <div class="d-flex justify-content-between">
            <p><strong>End Date: </strong> ${task.deliveryDate}</p>
            <button class="text-success bttn border-0 bg-transparent" onclick="showStatus(${index})">Change Status</button>
          </div>
        </div>
      </div>
    `;
  });
}


let currentTaskIndex = null;
function showStatus(index) {
  currentTaskIndex = index;
  document.getElementById("status").style.display = "flex";
}
document.querySelector('.cancle').addEventListener('click' , () =>{
  document.getElementById("status").style.display = "none";
})
document.querySelectorAll('.status-item').forEach((item) => {
  item.addEventListener('click', function() {
      if (currentTaskIndex === null) return;
      const statusText = this.querySelector("p").textContent;
      const tasks = JSON.parse(localStorage.getItem("allTasks")) || [];
      tasks[currentTaskIndex].status = statusText;
      localStorage.setItem("allTasks", JSON.stringify(tasks));
      document.querySelectorAll(".newStatus")[currentTaskIndex].textContent = statusText;
      document.querySelector("#status").style.display = 'none';
  });
});
function numOfnewTasks() {
   const tasks = JSON.parse(localStorage.getItem("allTasks")) || [];
   const numnumOfTasks = document.querySelector(".numOfnewTasks")
   numnumOfTasks.textContent = tasks.length
}
numOfnewTasks()

function numOfinprogressTasks() {
  const numOfTasks = document.querySelector(".numOfinprogressTasks")
  const GetprogressTasks = JSON.parse(localStorage.getItem("inprogressTasks")) || [];
  numOfTasks.textContent = GetprogressTasks.length
}
numOfinprogressTasks()

function numOfOutdatedTasks() {
  const numOfTasks = document.querySelector(".numOfOutdatedTasks")
  const GetOutdatedTasks = JSON.parse(localStorage.getItem("outdatedTasks")) || [];
  numOfTasks.textContent = GetOutdatedTasks.length
}
numOfOutdatedTasks()

function numOfCompletedTasks() {
  const numOfTasks = document.querySelector(".numOfCompletedTasks")
  const GetCompletedTasks = JSON.parse(localStorage.getItem("CompletedTasks")) || [];
  numOfTasks.textContent = GetCompletedTasks.length
}
numOfCompletedTasks()


token = Cookies.get('token')
if(token === undefined){
  window.location.href = 'account.html'
}
tokenLogin = Cookies.get('tokenLogin')
if(tokenLogin === undefined){
   window.location.href = 'login.html'
   alert('Please check your email or password' )
  }

const header = document.querySelector('.headofpage')
const userInfo =  JSON.parse(localStorage.getItem('userInfo'))
header.textContent = `Good Morning, ${userInfo.name}`

const date = document.querySelector(".datecreation")
date.textContent = `It’s ${userInfo.created_at}`
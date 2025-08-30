const tasks = JSON.parse(localStorage.getItem("allTasks")) || [];
const CompletedTasks = tasks.filter(task => task.status === 'Completed');
const CompleteTasks = localStorage.setItem("CompletedTasks" , JSON.stringify(CompletedTasks))
const tasksCompleted = JSON.parse(localStorage.getItem('CompletedTasks'))
const taskContainer = document.querySelector(".task-container-completed")
function displayCompleted() {
    tasksCompleted.forEach((task, index) => {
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
  
displayCompleted();

// let currentTaskIndex = null;
// function showStatus(index) {
//   currentTaskIndex = index;
//   document.getElementById("status").style.display = "flex";
// }
// document.querySelectorAll('.status-item').forEach((item) => {
//     item.addEventListener('click', function() {
//         if (currentTaskIndex === null) return;
//         const statusText = this.querySelector("p").textContent;
//         const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
//         tasks[currentTaskIndex].Newstatus = statusText;
//         localStorage.setItem("tasks", JSON.stringify(tasks));
//         document.querySelectorAll(".newStatus")[currentTaskIndex].textContent = statusText;
//         if(statusText !== 'Completed'){
//           console.log(CompletedTasks.splice(tasks[currentTaskIndex],1))
//         }
//         displayCompleted();
//         document.querySelector("#status").style.display = 'none';
//     });
//   });

// function numOfnewTasks() {
//     const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
//     const numnumOfTasks = document.querySelector(".numOfnewTasks")
//     numnumOfTasks.textContent = tasks.length
//  }
//  numOfnewTasks()

//  function numOfinprogressTasks() {
//     const numOfTasks = document.querySelector(".numOfinprogressTasks")
//     const GetprogressTasks = JSON.parse(localStorage.getItem("inprogressTasks")) || [];
//     numOfTasks.textContent = GetprogressTasks.length
//  }
// numOfinprogressTasks()

// function numOfOutdatedTasks() {
//     const numOfTasks = document.querySelector(".numOfOutdatedTasks")
//     const GetOutdatedTasks = JSON.parse(localStorage.getItem("outdatedTasks")) || [];
//     numOfTasks.textContent = GetOutdatedTasks.length
//   }
//   numOfOutdatedTasks()

//   function numOfCompletedTasks() {
//     const numOfTasks = document.querySelector(".numOfCompletedTasks")
//     const GetCompletedTasks = JSON.parse(localStorage.getItem("CompletedTasks")) || [];
//     numOfTasks.textContent = GetCompletedTasks.length
//   }
// numOfCompletedTasks()

// const header = document.querySelector('.headofpage')
// const userInfo =  JSON.parse(localStorage.getItem('userInfo'))
// header.textContent = `Good Morning, ${userInfo.name}`
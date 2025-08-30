const btn = document.querySelector(".btn-register");
const token = Cookies.get('token')

if(token != undefined){
    window.location.href = 'new_task.html'
}
btn.addEventListener("click", (e) => {
  e.preventDefault();

  const nameInp = document.querySelector("#name");
  const emailInp = document.querySelector("#email");
  const passwordInp = document.querySelector("#password");
  const passwordconfInp = document.querySelector("#password_confirmation");

  fetch("https://api.gosorsolutions.com/api/register", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      name: `${nameInp.value}`,
      email: `${emailInp.value}`,
      password: `${passwordInp.value}`,
      password_confirmation: `${passwordconfInp.value}`,
    }),
  }).then((res) => res.json())
    .then((data) => {
        if(data.data.token != undefined){
        Cookies.set('token', data.data.token, { expires: 7 })
        localStorage.setItem('userInfo' , JSON.stringify(data.data.user))
        window.location.href = 'new_task.html'
        }
    })
})
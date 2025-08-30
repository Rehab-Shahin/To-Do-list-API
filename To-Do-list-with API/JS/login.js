const login_btn = document.querySelector(".btn-login");
const tokenLogin = Cookies.get('tokenLogin')

login_btn.addEventListener("click", (e) => {
  e.preventDefault();
  const emailInp = document.querySelector("#email");
  const passwordInp = document.querySelector("#password");

  fetch("https://api.gosorsolutions.com/api/login", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      email: emailInp.value,
      password: passwordInp.value,
    }),
  })
    .then((res) => res.json())
    .then((data) =>{ 
         if(tokenLogin != undefined){
            Cookies.set('tokenLogin', data.data.token, { expires: 7 });
            window.location.href = 'new_task.html'
           }
    })
});

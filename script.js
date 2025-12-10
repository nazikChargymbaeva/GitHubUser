let User=document.getElementById("User")
let avatar=document.getElementById("avatar")
let login= document.getElementById("login")
let userId= document.getElementById('user_id')

const getGitHubUsers=async()=>{
    userName=User.value.trim()
let response=await fetch(`https://api.github.com/search/users?q=${userName}`)
       let data = await response.json()
    login.innerHTML = "Login:"+ data.items[0].login
    avatar.src = data.items[0].avatar_url
    userId.innerHTML="ID:"+data.items[0].id
}

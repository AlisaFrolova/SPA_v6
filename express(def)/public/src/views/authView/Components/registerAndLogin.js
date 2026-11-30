import tokenData from "../../../tokenModule.js"

export function register(userData){
    return fetch("/api/register", {   
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(userData)
        }).then(response => {
            if(response.status === 200){
                console.log(response.status)
                return response.json().then(() => {
                    if(login(userData)){
                        fetch("/write", { method: 'GET', headers: { 'Content-Type': 'application/json' }}).then(() => {})
                        return true
                    }else return false
                })
            }else{
                return false
            }
        })
}
export function login(userData){
    return fetch("/api/login", {   
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(userData)
        }).then(response => {
            if(response.status === 200){
                return response.json().then(data => tokenData.setAccessToken(data.accessToken))
                .then(() => {
                    window.location.replace("/")
                    return true
                })
            }else{
                return false
            }
        })
}
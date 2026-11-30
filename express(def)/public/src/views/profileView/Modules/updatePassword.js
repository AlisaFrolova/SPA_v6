import { createEl, createInputBlock, spawnMessage } from "../../../tools/DOM_tools.js"
import { postMethod } from "../../../tools/API_tools.js"

export default function updatePassSection(){
    const section = createEl("section", "", "updateSection")
    
    section.append(createEl("h1", "Update Password", "header"))

    const inputContainer = createEl("div", "", "inputSection")
    inputContainer.append(createInputBlock("password", "Current Password: "))
    inputContainer.append(createInputBlock("newPassword", "New Password: "))

    const submitButton = createEl("button", "Submit", "button")
    submitButton.addEventListener("click" , () => {
        const password = document.querySelector(".passwordInput").value
        const newPassword= document.querySelector(".newPasswordInput").value

        if(password !== "" && newPassword !== ""){
            const userData = {
                password: password,
                newPassword: newPassword,
                id: localStorage.getItem("userId")
            }
            
            postMethod(userData, "/api/updatePass").then(res => {
                if(res){
                    document.querySelector(".passwordInput").value = ""
                    document.querySelector(".newPasswordInput").value = ""
                    spawnMessage(section, "Password was updated!")
                }else{
                    spawnMessage(section, "Password wasn't updated!")
                }
            })
        }else{
            spawnMessage(section, "Invalid")
        }
    })
    inputContainer.append(submitButton)

    section.append(inputContainer)

    return section
}
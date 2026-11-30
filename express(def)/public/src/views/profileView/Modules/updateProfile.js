import { createEl, createInputBlock, spawnMessage } from "../../../tools/DOM_tools.js"
import { postMethod } from "../../../tools/API_tools.js"

export default function updateProfileSection(){
 const section = createEl("section", "", "updateSection")
 
 section.append(createEl("h2", "Update Profile", "header"))

 const inputContainer = createEl("div", "", "inputSection")
 inputContainer.append(createInputBlock("username", "Username: "))
 inputContainer.append(createInputBlock("bio", "Bio: "))

 const submitButton = createEl("button", "Submit", "button")
 submitButton.addEventListener("click" , () => {
    const username = document.querySelector(".usernameInput").value
    const bio = document.querySelector(".bioInput").value

        const userData = {
            newUsername: username,
            newBio: bio,
            id: localStorage.getItem("userId")
        }

        postMethod(userData, "/api/updateUser").then(res => {
            if(res){
                document.querySelector(".usernameInput").value = ""
                document.querySelector(".bioInput").value = ""
                spawnMessage(section, "User was updated!")
            }else{
                spawnMessage(section, "User wasn't updated!")
            }
        })
 })
 inputContainer.append(submitButton)

 section.append(inputContainer)

 return section
}
import { createEl, createInputBlock, spawnMessage } from "../../../tools/DOM_tools.js"
import { getMethod } from "../../../tools/API_tools.js"

export default function spawnInputBox(func){ 
    const inputSection = createEl("section", "", "inputSection")
    inputSection.append(createInputBlock("title", "Title of post"))
    inputSection.append(createInputBlock("description", "Description of post"))

    const submitButton = createEl("button", "Submit", "button")
    inputSection.append(submitButton)
    submitButton.addEventListener("click", () => {
        const title = document.querySelector(".titleInput").value
        const description = document.querySelector(".descriptionInput").value

        if(title !== "" && description !== ""){
            getMethod("/api/userId").then(data => {
                if(!data) return
                const post = {
                    authorId: data.id,
                    title: title,
                    description: description
                }

                func(post).then(res => {
                    if(!inputSection) return
                    if(res){
                        document.querySelector(".titleInput").value = ""
                        document.querySelector(".descriptionInput").value = ""
                        spawnMessage(inputSection, "Post has been created/changed!")
                    }else{
                        spawnMessage(inputSection, "Invalid enter")
                    }
                })
            })
        }
    })
    return inputSection
}
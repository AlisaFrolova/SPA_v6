import { createEl, spawnNav } from "../../tools/DOM_tools.js"
import createReturnButton from "./createReturnButton.js"
import createButtons from "./cardButtons.js"
import { spawnPosts } from "../../tools/PostTools/PostTools.js"

export default function createUserCard(userInfo){ 
    const card = createEl("div", "", "userCard")

    card.append(createEl("p", `Username: ${userInfo.username}`, "userCardText"))
    card.append(createEl("p", `ID: ${userInfo.id}`, "userCardText"))
    
    const viewButton = createEl("button", "View...", "button")
    viewButton.addEventListener("click", () => {
        card.remove()
        createFullUserCard(userInfo)
    })
    card.append(viewButton)

    return card
}

function createFullUserCard(userInfo){
    const container = document.querySelector(".userInfoContainer")
    if(!container) return
    container.innerHTML = ""
        
    container.append(createReturnButton())
    container.append(createEl("p", `Username: ${userInfo.username}`, "userCardText"))
    container.append(createEl("p", `ID: ${userInfo.id}`, "userCardText"))
    container.append(createEl("p", `Bio: ${userInfo.bio}`, "userCardText"))
        
    container.append(createButtons(container, userInfo))

    if(userInfo.posts){
        const postsContainer = createEl("div", "", "postsContainer")
        container.append(postsContainer)

        const postsJSON = JSON.stringify(userInfo.posts)
        localStorage.setItem("posts", postsJSON)

        localStorage.setItem("admin_pageNumber", 1)
        localStorage.setItem("admin_maxPageNumber", Math.ceil(userInfo.posts.length/1))
                        
        getPost(userInfo, postsContainer)

        const navigation = createEl("div", "", "admin_navContainer")
        container.append(navigation)
        spawnNav(() => {
            getPost(userInfo, postsContainer)
        }, "admin_")
    }
}
function getPost(userInfo, container){
    spawnPosts(userInfo, container, 1, "admin_")
    let post = container.firstElementChild
    console.log(post)
    if(!post) return 

    const postMark = post.querySelector(".postMark")
    if(postMark) postMark.remove()
    const updateLink = post.querySelector(".link")
    if(updateLink) updateLink.remove()

    const deleteButton = post.querySelector(".deletePostButton")
    if(!deleteButton) return
    deleteButton.addEventListener("click", () => {
        const maxPageNumber = parseInt(localStorage.getItem("admin_maxPageNumber"))
        localStorage.setItem("admin_maxPageNumber", maxPageNumber-1)
    })
}
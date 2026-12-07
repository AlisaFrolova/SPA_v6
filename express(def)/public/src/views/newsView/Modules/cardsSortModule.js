import spawnNewsCards from "../Components/spawnNewsCards.js"
import { createEl } from "../../../tools/DOM_tools.js"
import { getValueFromLocalStorage } from "../../../tools/DataTools.js"

export default function spawnSortMenu(cardsContainer){
    const sortMenu = createEl("section", "", "section")

    sortMenu.append(createEl("h2", "Sort by Date", "text"))

    const sortContainer = createEl("div", "", "newsSortContainer")

    let isSortedByNewest = true

    const sortByNewest = createInputBlock("radio", "sortByDate", "Newest")
    sortByNewest.addEventListener("click", () => {
        console.log(sortByNewest.checked)
        if(!isSortedByNewest){
            changeNewsArticles()
            isSortedByNewest = true
            cardsContainer.innerHTML = ""
            spawnNewsCards(cardsContainer)
        }
    })
    sortContainer.append(sortByNewest)

    const sortByOldest = createInputBlock("radio", "sortByDate", "Oldest")
    sortByOldest.addEventListener("click", () => {
        if(isSortedByNewest){
            changeNewsArticles()
            isSortedByNewest = false
            cardsContainer.innerHTML = ""
            spawnNewsCards(cardsContainer)
        }
    })
    sortContainer.append(sortByOldest)

    sortMenu.append(sortContainer)

    return sortMenu
}
function changeNewsArticles(){
    let arrData = getValueFromLocalStorage("newsArticles")

    arrData = arrData.reverse()

    const arrJSON = JSON.stringify(arrData)
    localStorage.setItem("newsArticles", arrJSON)
}
function createInputBlock(type, name, labelText){
    const sortBlock = createEl("div", "", "sortBlock")

    const sortLabel = createEl("label", labelText, "sortLabel")
    sortLabel.for = name
    sortBlock.append(sortLabel)

    const sortOption = createEl("input", "", "sortInput")
    sortOption.type = type
    sortOption.id = name
    sortOption.name = name
    sortBlock.append(sortOption)

    return sortBlock
}

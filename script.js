//#region declarations
const topMenu = document.querySelector("#top")
const menuOpener = document.querySelector("#menuLinesContainer")
const navBar = document.querySelector("#navBar")
const coffeeList = ["Affogato", "Americano", "Black Coffee", "Cappucino", "Cold Brew", "Cortado", "Flat White", "Frappe", "Latte", "Macchiato", "Mocha", "NitroColdBrew"]
const coffeeInfoList = ["Hot espresso poured over cold vanilla gelato or ice cream", "Rich espresso shots diluted with hot or cold water", "Pure, freshly brewed coffee served straight without milk or sugar", "Bold espresso balanced with steamed milk and thick velvety foam", "Smooth, low-acid coffee steeped slowly in cold water overnight", "Equal parts rich espresso and warm, lightly steamed milk", "velvety microfoam poured over a rich double shot of espresso", "Chilled coffee blended with ice, milk, and sweetener until frothy", "Rich espresso blended with creamy steamed milk and light foam", "Bold espresso marked with a small dollop of steamed foam", "Rich espresso blended with chocolate syrup and velvety steamed milk", "Smooth cold brew infused with nitrogen for a velvety head"]
const coffeePriceList = ["800rs", "550rs", "500rs", "690rs", "750rs", "620rs", "720rs", "1000rs", "720rs", "550rs", "850rs", "900rs"]


const hotDrinksList = ["Chamomile Tea", "Cioccolata Calda", "Golden Milk", "Herbal Tea", "Hibiscus Tea", "Hot Chocolate", "Lemon Tea", "Matcha", "Rooibos", "Spiced Hot Chocolate", "Tea", "White Hot Chocolate"]
const hotDrinksInfoList = ["Soothing floral herbal infusion brewed from dried daisy-like chamomile flowers", "Rich, thick Italian hot chocolate made with melted dark chocolate", "Warm, comforting spiced turmeric milk drink with ginger and cinnamon", "Caffeine-free aromatic infusion steeped from dried herbs, flowers, or fruits", "Tart, ruby-red floral infusion brewed from dried crimson hibiscus petals", "Classic creamy warm beverage made with melted chocolate or cocoa", "Bright, refreshing brewed tea infused with zesty fresh lemon juice", "Vibrant green Japanese tea powder whisked into smooth, frothy water", "Naturally sweet, caffeine-free South African red bush herbal tea infusion", "Rich creamy hot chocolate infused with warming cinnamon and spices", "Aromatic, comforting caffeinated beverage brewed from steeped Camellia sinensis leaves", "Sweet, velvety warm drink crafted from melted creamy white chocolate"]
const hotDrinksPriceList = ["450rs", "650rs", "400rs", "350rs", "400rs", "900rs", "450rs", "950rs", "400rs", "780rs", "300rs", "1050rs"]


const coldDrinksList = ["Almond Milk", "Chilled Chocolate", "Coconut Water", "Fresh Fruit Juice", "Icecream Shake", "Lemonade", "Milkshake", "Pulp Drink", "Slushy", "Smoothie", "Squash", "Strawberry Lemonade"]
const coldDrinksInfoList = ["Smooth, nutty dairy-free beverage crafted from blended almonds and water", "Refreshing cold chocolate milk blended with rich cocoa and sweetness", "Naturally hydrating, lightly sweet clear liquid from young green coconuts", "Vibrant, nutrient-rich liquid freshly pressed from ripe seasonal whole fruits", "Extra-thick, decadent blended shake loaded with scoops of creamy ice cream", "Crisp, tangy classic refreshment made with fresh lemon juice and sugar", "Rich, creamy cold beverage whipped from chilled milk and sweet flavorings", "Refreshing fruit beverage packed with real, juicy natural fruit bits", "Icy, colorful frozen drink blended with finely crushed ice and syrup", "Thick, velvety blended drink made from pureed fruits, yogurt, or milk", "Sweet, concentrated fruit-flavored syrup diluted with chilled water or soda", "Sweet, tangy pink lemonade infused with freshly muddled ripe strawberries"]
const coldDrinksPriceList = ["700rs", "800rs", "650rs", "620rs", "680rs", "580rs", "600rs", "150rs", "300rs", "750rs", "150rs", "750rs"]


const sweetsList = ["Brownie", "Tiramisu", "Cheesecake", "Cinnamon Roll", "Carrot Cake", "Cupcake", "Lemon Tart", "Chocolate Cake", "Icecream Sandwich", "Baklava", "Doughnuts", "Cookies"]
const sweetsInfoList = ["A dense, fudgy square of baked chocolate", " A layered Italian dessert made of espresso-soaked ladyfingers and mascarpone cream, dusted with cocoa", " A rich, creamy slice with a crisp biscuit crust", "A soft, warm yeast roll swirled with cinnamon and sugar, finished with a sweet glaze or cream cheese icing", "A moist, spiced cake packed with grated carrots and topped with tangy cream cheese frosting", "single-serving cakes baked in paper liners and topped with a tall swirl of sweet buttercream or cream cheese frosting", "A bright, tangy citrus curd baked into a buttery shortbread crust", "A classic, decadent layer cake made for rich cocoa flavor", "A generous scoop of creamy ice cream pressed between two soft, chewy cookies or wafers", " Flaky layers of crisp filo pastry filled with chopped nuts and sweetened with honey or syrup", "Soft, fried or baked rings of sweet dough finished with a shiny sugar glaze, rich chocolate icing, or colorful sprinkles", "Freshly baked chewy cookies or crunchy, twice-baked Italian almond biscotti"]
const sweetsPriceList = ["500rs", "900rs", "1100rs", "500rs", "850rs", "250rs", "250rs", "800rs", "300rs", "750rs", "400rs", "400rs"]


const savouryList = ["Croissant Sandwich", "Avocado Toast", "Quiche", "Panini", "Soup", "Fries", "Cream Cheese Bagel", "Breakfast Burrito", "Chicken Salad Sandwich", "Bruschetta", "Pizza", "Burger"]
const savouryInfoList = ["A flaky, buttery pastry sliced open and filled with savory ingredients", "Thick-cut toasted sourdough bread topped with mashed avocado, sea salt, chili flakes, and a poached egg", "A baked savory tart featuring a crisp pastry crust filled with seasoned egg custard, cheese, and vegetables or meat", " A pressed, grilled sandwich made with crusty bread, melted cheese, and fillings like roasted chicken, pesto, or sun-dried tomatoes", "A warm, comforting bowl of house-made soup", "Golden, crispy strips of fried potato seasoned with sea salt", "A chewy, toasted bagel spread generously with plain or herb-infused cream cheese", "A warm flour tortilla rolled up with scrambled eggs, seasoned potatoes, cheese, and salsa", " Tender shredded chicken mixed with creamy mayonnaise, celery, and herbs, served on soft bread or a croissant", "Grilled slices of rustic bread rubbed with garlic and topped with diced ripe tomatoes, fresh basil, and olive oil", "A baked flatbread crust topped with tangy tomato sauce, melted mozzarella cheese, and classic toppings like pepperoni, mushrooms, or fresh basil", "Sweet, tangy pink lemonade infused with freshly muddled ripe strawberries"]
const savouryPriceList = ["1000rs", "1000rs", "350rs", "300rs", "500rs", "200rs", "550rs", "800rs", "450rs", "600rs", "350rs", "800rs"]

const coffees = document.getElementById("hovercards-coffee")
const hotdrinks = document.getElementById("hovercards-hotdrinks")
const colddrinks = document.getElementById("hovercards-colddrinks")
const backButton = document.getElementById("backButton")
const sweet = document.getElementById("hovercards-sweet")
const savoury = document.getElementById("hovercards-savoury")

let openMenuTitle
let cart = localStorage.getItem("items") ? localStorage.getItem("items").split(",") : [];
let cartPrices = localStorage.getItem("itemPrices") ? localStorage.getItem("itemPrices").split(",").map(Number) : [];
let cartImagesSrc = localStorage.getItem("images") ? localStorage.getItem("images").split(",") : [];
let priceTotal = localStorage.getItem("prices") ? Number(localStorage.getItem("prices")) : 0;


const headings = document.querySelectorAll("h1")

let changed = false

const orderDiv = document.getElementById("order")
const TotalDiv = document.getElementById("Total")
//#endregion

menuOpener.addEventListener("click", () => {
    topMenu.classList.toggle("openMenu")
    navBar.classList.toggle("navBarOpen")
    setTimeout(() => {
        document.body.classList.toggle("hideScrollbar")
    }, 490)
})

function darken(button) {
    button.style.filter = "brightness(0.8)"
    setTimeout(() => {
        button.style.filter = "brightness(1)"
    }, 200);
}

function openMenu() {
    window.location.href = "menu.html"
}
function openDrinks() {
    window.location.href = "drinks.html"
}
function openOrderWebsite() {
    window.location.href = "Cart.html"
}

if (coffees) {
    createHoverEffect(coffees)
}
if (hotdrinks) {
    createHoverEffect(hotdrinks)
}
if (colddrinks) {
    createHoverEffect(colddrinks)
}
if (sweet) {
    createHoverEffect(sweet)
}
if (savoury) {
    createHoverEffect(savoury)
}

if (coffees) {
    OpenOverframe(coffees)
}
if (hotdrinks) {
    OpenOverframe(hotdrinks)
}
if (colddrinks) {
    OpenOverframe(colddrinks)
}
if (sweet) {
    OpenOverframe(sweet)
}
if (savoury) {
    OpenOverframe(savoury)
}

function createHoverEffect(parentElement) {
    const cards = parentElement.querySelectorAll(".cards")
    parentElement.addEventListener("mouseover", () => {
        cards.forEach(card => {
            card.classList.add("hoveredOver")
        })
    })
    parentElement.addEventListener("mouseout", () => {
        cards.forEach(card => {
            card.classList.remove("hoveredOver")
        })
    })
}

function goBack() {
    const overframe = document.getElementById("overframe")
    overframe.classList.remove("openOverframe")
    backButton.style.display = "none"
    document.body.style.overflowY = "scroll"
    deleteOverframe()
}

headings.forEach((heading => {
    OpenOverframe(heading)
}))

function OpenOverframe(Element) {
    const overframe = document.getElementById("overframe")
    Element.addEventListener("click", () => {
        openMenuTitle = Element.parentElement.querySelector("h1").textContent
        overframe.classList.add("openOverframe")
        backButton.style.display = "block"
        document.body.style.overflow = "clip"
        createOverframe()
    })
}

function createOverframe() {
    window.scrollTo({
        top: 0,
        left: 0
    })
    let option
    let folder
    let array
    let array2
    let array3
    if (openMenuTitle.replaceAll(' ', '').toLowerCase() === "coffees") {
        option = document.getElementById("coffeesMenu")
        folder = "coffees"
        array = coffeeList
        array2 = coffeeInfoList
        array3 = coffeePriceList
    } else if (openMenuTitle.replaceAll(' ', '').toLowerCase() === "hot  drinks") {
        option = document.getElementById("hotDrinksMenu")
        folder = "hotDrinks"
        array = hotDrinksList
        array2 = hotDrinksInfoList
        array3 = hotDrinksPriceList
    } else if (openMenuTitle.replaceAll(' ', '').toLowerCase() === "cold  drinks") {
        option = document.getElementById("coldDrinksMenu")
        folder = "coldDrinks"
        array = coldDrinksList
        array2 = coldDrinksInfoList
        array3 = coldDrinksPriceList
    }
    else if (openMenuTitle.replaceAll(' ', '').toLowerCase() === "sweet") {
        option = document.getElementById("sweetMenu")
        folder = "sweet"
        array = sweetsList
        array2 = sweetsInfoList
        array3 = sweetsPriceList
    }
    else if (openMenuTitle.replaceAll(' ', '').toLowerCase() === "savoury") {
        option = document.getElementById("savouryMenu")
        folder = "savoury"
        array = savouryList
        array2 = savouryInfoList
        array3 = savouryPriceList
    }
    option.style.display = "grid"

    let fragment = document.createDocumentFragment()
    for (let i = 0; i < 12; i++) {
        let newDiv = document.createElement("div")
        newDiv.className = "options"
        let newImg = document.createElement("img")
        newImg.className = "menuItemsImages"
        newImg.src = folder + "/" + (i + 1) + ".png"
        let newH1 = document.createElement("h1")
        newH1.className = "menuItemsHeadings"
        newH1.textContent = array[i]
        let newP = document.createElement("p")
        newP.className = "menuItemsTexts"
        newP.textContent = array2[i]
        let newPPrice = document.createElement("p")
        newPPrice.className = "menuItemsCosts"
        newPPrice.textContent = array3[i]
        let cartDiv = document.createElement("div")
        cartDiv.className = "cart-button"
        let addButton = document.createElement("button")
        addButton.id = "addButton"
        addButton.textContent = "+"
        let subtractButton = document.createElement("button")
        subtractButton.id = "addButton"
        subtractButton.textContent = "-"
        let amountInput = document.createElement("input")
        amountInput.type = "text"
        amountInput.id = "amount-input"
        amountInput.value = checkAmount(array[i])
        amountInput.readOnly = true
        addButton.addEventListener("click", (e) => {
            darken(e.target)
            addToCart(array[i], array3[i], folder + "/" + (i + 1) + ".png", amountInput)
        })
        subtractButton.addEventListener("click", (e) => {
            darken(e.target)
            subtractFromCart(array[i], array3[i], amountInput)
        })
        cartDiv.appendChild(subtractButton)
        cartDiv.appendChild(amountInput)
        cartDiv.appendChild(addButton)
        newDiv.appendChild(newImg)
        newDiv.appendChild(newH1)
        newDiv.appendChild(newP)
        newDiv.appendChild(newPPrice)
        newDiv.appendChild(cartDiv)
        fragment.appendChild(newDiv)
    }
    option.appendChild(fragment)
}

function addToCart(itemName, price, imgSrc, inputBox) {
    cart.push(itemName)
    cartImagesSrc.push(imgSrc)
    let numericPrice = Number(price.replace("rs", ""))
    cartPrices.push(numericPrice)
    priceTotal = priceTotal + numericPrice
    inputBox.value = Number(inputBox.value) + 1
    changed = true
}

function checkAmount(string) {
    let index = 0
    cart.forEach(item => {
        if (item === string) {
            index++
        }
    })
    return index
}

function subtractFromCart(itemName, price, inputBox) {
    if (Number(inputBox.value) > 0) {
        const index = cart.indexOf(itemName)
        cart.splice(index, 1)
        cartImagesSrc.splice(index, 1)
        let numericPrice = Number(price.replace("rs", ""))
        cartPrices.splice(index, 1)
        priceTotal = priceTotal - numericPrice
        inputBox.value = Number(inputBox.value) - 1
        changed = true
    }
}

function deleteOverframe() {
    let option
    if (openMenuTitle.replaceAll(' ', '').toLowerCase() === "coffees") {
        option = document.getElementById("coffeesMenu")
        option.style.display = "none"
    } else if (openMenuTitle.replaceAll(' ', '').toLowerCase() === "hot  drinks") {
        option = document.getElementById("hotDrinksMenu")
        option.style.display = "none"
    } else if (openMenuTitle.replaceAll(' ', '').toLowerCase() === "cold  drinks") {
        option = document.getElementById("coldDrinksMenu")
        option.style.display = "none"
    } else if (openMenuTitle.replaceAll(' ', '').toLowerCase() === "sweet") {
        option = document.getElementById("sweetMenu")
        option.style.display = "none"
    } else if (openMenuTitle.replaceAll(' ', '').toLowerCase() === "savoury") {
        option = document.getElementById("savouryMenu")
        option.style.display = "none"
    }

    option.innerHTML = ""
}

window.addEventListener("beforeunload", () => {
    if (changed === true) {
        if (cart.length > 0) {
            localStorage.setItem("items", cart.join(","))
            localStorage.setItem("itemPrices", cartPrices.join(","))
            localStorage.setItem("prices", priceTotal)
            localStorage.setItem("images", cartImagesSrc.join(","))
        } else {
            localStorage.removeItem("items")
            localStorage.removeItem("itemPrices")
            localStorage.removeItem("prices")
            localStorage.removeItem("images")
        }
    }
});

function CreateStoredMenu() {
    const rawItems = localStorage.getItem("items")
    const rawPrices = localStorage.getItem("itemPrices")
    const rawImages = localStorage.getItem("images")
    const Fragment2 = document.createDocumentFragment()
    if (rawItems && rawPrices && rawImages) {
        let cart = rawItems.split(",")
        let cartPrices = rawPrices.split(",")
        let cartImages = rawImages.split(",")
        let qty = []
        let newCart = []
        let newPrices = []
        let newImages = []
        for (let i = 0; i < cart.length; i++) {
            const item = cart[i]
            const index = newCart.indexOf(item)
            if (index === -1) {
                newCart.push(item)
                qty.push(1)
                newPrices.push(cartPrices[i])
                newImages.push(cartImages[i])
            } else {
                qty[index]++
            }
        }
        let newButton = document.createElement("button")
        newButton.id = "clearCart"
        newButton.addEventListener("click", () => {
            darken(newButton)
            emptyCart()
        })
        newButton.textContent = "Clear Cart"
        for (let i = 0; i < newCart.length; i++) {
            const newDiv = document.createElement("div")
            newDiv.className = "storageDiv"
            const newImg = document.createElement("img")
            newImg.src = newImages[i]
            newImg.className = "storedImages"
            const newHeading = document.createElement("a")
            newHeading.textContent = newCart[i]
            newHeading.className = "storedHeading"
            let ahref
            if (sweetsList.includes(newCart[i]) || savouryList.includes(newCart[i])) {
                ahref = "menu.html"
            } else {
                ahref = "drinks.html"
            }
            newHeading.href = ahref
            const newPriceTag = document.createElement("p")
            newPriceTag.textContent = String(newPrices[i] * qty[i]) + "rs"
            newPriceTag.className = "storedPrices"
            const newQtyTag = document.createElement("p")
            newQtyTag.textContent = "Quantity: " + qty[i]
            newQtyTag.className = "StoredQty"
            newDiv.appendChild(newImg)
            newDiv.appendChild(newHeading)
            newDiv.appendChild(newPriceTag)
            newDiv.appendChild(newQtyTag)
            Fragment2.appendChild(newDiv)
        }
        Fragment2.appendChild(newButton)
    } else {
        let newh3 = document.createElement("h3")
        newh3.innerHTML = "Nothing to Order yet!<br>Try browsing one of these:"
        let newA1 = document.createElement("a")
        let newA2 = document.createElement("a")
        newA1.textContent = "Drinks Page"
        newA2.textContent = "Food Page"
        newA1.href = "drinks.html"
        newA2.href = "menu.html"
        Fragment2.appendChild(newh3)
        Fragment2.appendChild(newA1)
        Fragment2.appendChild(newA2)
    }
    orderDiv.appendChild(Fragment2)
}

function Appear() {
    const rawItems = localStorage.getItem("items")
    const rawPrices = localStorage.getItem("itemPrices")
    const Fragment = document.createDocumentFragment()
    if (rawItems && rawPrices) {
        let cart = rawItems.split(",")
        let cartPrices = rawPrices.split(",")
        let qty = []
        let newCart = []
        let newPrices = []
        for (let i = 0; i < cart.length; i++) {
            const item = cart[i]
            const index = newCart.indexOf(item)
            if (index === -1) {
                newCart.push(item)
                qty.push(1)
                newPrices.push(cartPrices[i])
            } else {
                qty[index]++
            }
        }
        const totalHeading = document.createElement("h2")
        totalHeading.textContent = "Total Order:"
        Fragment.appendChild(totalHeading)
        for (let i = 0; i < newCart.length; i++) {
            let div = document.createElement("div")
            div.className = "TotalStorage"
            let heading = document.createElement("h3")
            heading.textContent = newCart[i] + " : " + qty[i]
            let priceTag = document.createElement("p")
            priceTag.textContent = newPrices[i] * qty[i] + "rs"
            div.appendChild(heading)
            div.appendChild(priceTag)
            Fragment.appendChild(div)
        }
        const newHeading = document.createElement("h2")
        let TotalPrice = 0
        rawPrices.split(",").forEach(price => {
            TotalPrice = TotalPrice + Number(price)
        })
        newHeading.textContent = "Total: " + TotalPrice + "rs"
        TotalDiv.appendChild(Fragment)
        TotalDiv.appendChild(newHeading)
    }

}

function emptyCart() {
    localStorage.clear()
    window.location.reload()
}
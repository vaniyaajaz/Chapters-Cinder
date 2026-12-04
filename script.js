//#region declarations
const topMenu = document.querySelector("#top")
const menuOpener = document.querySelector("#menuLinesContainer")
const navBar = document.querySelector("#navBar")

const coffeesList = ["Affogato", "Americano", "Black Coffee", "Cappucino", "Cold Brew", "Cortado", "Flat White", "Frappe", "Latte", "Macchiato", "Mocha", "Nitro Cold Brew"]
const coffeesInfoList = ["Hot espresso poured over cold vanilla gelato or ice cream", "Rich espresso shots diluted with hot or cold water", "Pure, freshly brewed coffee served straight without milk or sugar", "Bold espresso balanced with steamed milk and thick velvety foam", "Smooth, low-acid coffee steeped slowly in cold water overnight", "Equal parts rich espresso and warm, lightly steamed milk", "velvety microfoam poured over a rich double shot of espresso", "Chilled coffee blended with ice, milk, and sweetener until frothy", "Rich espresso blended with creamy steamed milk and light foam", "Bold espresso marked with a small dollop of steamed foam", "Rich espresso blended with chocolate syrup and velvety steamed milk", "Smooth cold brew infused with nitrogen for a velvety head"]
const coffeesPriceList = ["800rs", "550rs", "500rs", "690rs", "750rs", "620rs", "720rs", "1000rs", "720rs", "550rs", "850rs", "900rs"]

const hotDrinksList = ["Chamomile Tea", "Cioccolata Calda", "Golden Milk", "Herbal Tea", "Hibiscus Tea", "Hot Chocolate", "Lemon Tea", "Matcha", "Rooibos", "Spiced Hot Chocolate", "Tea", "White Hot Chocolate"]
const hotDrinksInfoList = ["Soothing floral herbal infusion brewed from dried daisy-like chamomile flowers", "Rich, thick Italian hot chocolate made with melted dark chocolate", "Warm, comforting spiced turmeric milk drink with ginger and cinnamon", "Caffeine-free aromatic infusion steeped from dried herbs, flowers, or fruits", "Tart, ruby-red floral infusion brewed from dried crimson hibiscus petals", "Classic creamy warm beverage made with melted chocolate or cocoa", "Bright, refreshing brewed tea infused with zesty fresh lemon juice", "Vibrant green Japanese tea powder whisked into smooth, frothy water", "Naturally sweet, caffeine-free South African red bush herbal tea infusion", "Rich creamy hot chocolate infused with warming cinnamon and spices", "Aromatic, comforting caffeinated beverage brewed from steeped Camellia sinensis leaves", "Sweet, velvety warm drink crafted from melted creamy white chocolate"]
const hotDrinksPriceList = ["450rs", "650rs", "400rs", "350rs", "400rs", "900rs", "450rs", "950rs", "400rs", "780rs", "300rs", "1050rs"]


const coldDrinksList = ["Almond Milk", "Chilled Chocolate", "Coconut Water", "Fresh Fruit Juice", "Icecream Shake", "Lemonade", "Milkshake", "Pulp Drink", "Slushy", "Smoothie", "Squash", "Strawberry Lemonade"]
const coldDrinksInfoList = ["Smooth, nutty dairy-free beverage crafted from blended almonds and water", "Refreshing cold chocolate milk blended with rich cocoa and sweetness", "Naturally hydrating, lightly sweet clear liquid from young green coconuts", "Vibrant, nutrient-rich liquid freshly pressed from ripe seasonal whole fruits", "Extra-thick, decadent blended shake loaded with scoops of creamy ice cream", "Crisp, tangy classic refreshment made with fresh lemon juice and sugar", "Rich, creamy cold beverage whipped from chilled milk and sweet flavorings", "Refreshing fruit beverage packed with real, juicy natural fruit bits", "Icy, colorful frozen drink blended with finely crushed ice and syrup", "Thick, velvety blended drink made from pureed fruits, yogurt, or milk", "Sweet, concentrated fruit-flavored syrup diluted with chilled water or soda", "Sweet, tangy pink lemonade infused with freshly muddled ripe strawberries"]
const coldDrinksPriceList = ["700rs", "800rs", "650rs", "620rs", "680rs", "580rs", "600rs", "150rs", "300rs", "750rs", "150rs", "750rs"]


const sweetList = ["Brownie", "Tiramisu", "Cheesecake", "Cinnamon Roll", "Carrot Cake", "Cupcake", "Lemon Tart", "Chocolate Cake", "Icecream Sandwich", "Baklava", "Doughnuts", "Cookies"]
const sweetInfoList = ["A dense, fudgy square of baked chocolate", " A layered Italian dessert made of espresso-soaked ladyfingers and mascarpone cream, dusted with cocoa", " A rich, creamy slice with a crisp biscuit crust", "A soft, warm yeast roll swirled with cinnamon and sugar, finished with a sweet glaze or cream cheese icing", "A moist, spiced cake packed with grated carrots and topped with tangy cream cheese frosting", "single-serving cakes baked in paper liners and topped with a tall swirl of sweet buttercream or cream cheese frosting", "A bright, tangy citrus curd baked into a buttery shortbread crust", "A classic, decadent layer cake made for rich cocoa flavor", "A generous scoop of creamy ice cream pressed between two soft, chewy cookies or wafers", " Flaky layers of crisp filo pastry filled with chopped nuts and sweetened with honey or syrup", "Soft, fried or baked rings of sweet dough finished with a shiny sugar glaze, rich chocolate icing, or colorful sprinkles", "Freshly baked chewy cookies or crunchy, twice-baked Italian almond biscotti"]
const sweetPriceList = ["500rs", "900rs", "1100rs", "500rs", "850rs", "250rs", "250rs", "800rs", "300rs", "750rs", "400rs", "400rs"]


const savouryList = ["Croissant Sandwich", "Avocado Toast", "Quiche", "Panini", "Soup", "Fries", "Cream Cheese Bagel", "Breakfast Burrito", "Chicken Salad Sandwich", "Bruschetta", "Pizza", "Burger"]
const savouryInfoList = ["A flaky, buttery pastry sliced open and filled with savory ingredients", "Thick-cut toasted sourdough bread topped with mashed avocado, sea salt, chili flakes, and a poached egg", "A baked savory tart featuring a crisp pastry crust filled with seasoned egg custard, cheese, and vegetables or meat", " A pressed, grilled sandwich made with crusty bread, melted cheese, and fillings like roasted chicken, pesto, or sun-dried tomatoes", "A warm, comforting bowl of house-made soup", "Golden, crispy strips of fried potato seasoned with sea salt", "A chewy, toasted bagel spread generously with plain or herb-infused cream cheese", "A warm flour tortilla rolled up with scrambled eggs, seasoned potatoes, cheese, and salsa", " Tender shredded chicken mixed with creamy mayonnaise, celery, and herbs, served on soft bread or a croissant", "Grilled slices of rustic bread rubbed with garlic and topped with diced ripe tomatoes, fresh basil, and olive oil", "A baked flatbread crust topped with tangy tomato sauce, melted mozzarella cheese, and classic toppings like pepperoni, mushrooms, or fresh basil", "Sweet, tangy pink lemonade infused with freshly muddled ripe strawberries"]
const savouryPriceList = ["1000rs", "1000rs", "350rs", "300rs", "500rs", "200rs", "550rs", "800rs", "450rs", "600rs", "350rs", "800rs"]

const allArrays = {
    coffeesList,
    coffeesInfoList,
    coffeesPriceList,
    hotDrinksList,
    hotDrinksInfoList,
    hotDrinksPriceList,
    coldDrinksList,
    coldDrinksInfoList,
    coldDrinksPriceList,
    sweetList,
    sweetInfoList,
    sweetPriceList,
    savouryList,
    savouryInfoList,
    savouryPriceList
}

const coffees = document.getElementById("hovercards-coffee")
const hotdrinks = document.getElementById("hovercards-hotdrinks")
const colddrinks = document.getElementById("hovercards-colddrinks")
const backButton = document.getElementById("backButton")
const sweet = document.getElementById("hovercards-sweet")
const savoury = document.getElementById("hovercards-savoury")

let openMenuTitle
let cart = localStorage.getItem("items") ? localStorage.getItem("items").split(",") : []
let cartPrices = localStorage.getItem("itemPrices") ? localStorage.getItem("itemPrices").split(",").map(Number) : []
let cartImagesSrc = localStorage.getItem("images") ? localStorage.getItem("images").split(",") : []
let priceTotal = localStorage.getItem("prices") ? Number(localStorage.getItem("prices")) : 0
let isPortrait = window.matchMedia("(orientation: portrait)").matches
let canHover = window.matchMedia('(hover: hover)').matches


const headings = document.querySelectorAll("h1")

let changed = false

const orderDiv = document.getElementById("order")
const TotalDiv = document.getElementById("Total")
const menuCategories = [coffees, hotdrinks, colddrinks, sweet, savoury]

const bodyID = document.body.id
//#endregion

//#region helper functions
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
    }, 200)
}

function createHoverEffect(parentElement) {
    const cards = parentElement.querySelectorAll(".cards")
    parentElement.addEventListener("mouseenter", () => {
        cards.forEach(card => {
            console.log(parentElement)
            card.classList.add("hoveredOver")
        })
    })
    parentElement.addEventListener("mouseleave", () => {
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

if (canHover) {
    menuCategories.forEach(category => {
        if (category) createHoverEffect(category)
    })
}
menuCategories.forEach(category => {
    if (category) OpenOverframe(category)
})



headings.forEach((heading => {
    OpenOverframe(heading)
}))

function openMenu() {
    window.location.href = "menu.html"
}
function openDrinks() {
    window.location.href = "drinks.html"
}
function openOrderWebsite() {
    window.location.href = "Cart.html"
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
})

function getGroupedCart() {
    const rawItems = localStorage.getItem("items")
    const rawPrices = localStorage.getItem("itemPrices")
    const rawImages = localStorage.getItem("images")

    if (!rawItems || !rawPrices) return null

    const items = rawItems.split(",")
    const prices = rawPrices.split(",")
    const images = rawImages ? rawImages.split(",") : []

    const grouped = {}
    let totalPrice = 0

    for (let i = 0; i < items.length; i++) {
        const name = items[i]
        const price = Number(prices[i])
        totalPrice += price

        if (!grouped[name]) {
            grouped[name] = {
                name,
                price,
                image: images[i] || "",
                qty: 1
            }
        } else {
            grouped[name].qty++
        }
    }

    return {
        items: Object.values(grouped),
        totalPrice
    }
}
function updateBottomLayout() {
    const bottom = document.getElementById("bottomOfMenu")
    if (!bottom) return

    const isPortraitNow = window.matchMedia("(orientation: portrait)").matches
    if (canHover || isPortraitNow) {
        bottom.style.position = "absolute"
        bottom.style.bottom = "0%"
        bottom.style.marginTop = ""
    } else {
        bottom.style.position = "relative"
        bottom.style.bottom = "auto"
        bottom.style.marginTop = "5%"
    }
}

function emptyCart() {
    localStorage.clear()
    window.location.reload()
}

if (bodyID == "dietBody" || bodyID == "orderPage") {
    screen.orientation.addEventListener("change", () => {
        window.scrollTo({
            top: 0,
            left: 0
        })
        const bottom = document.getElementById("bottomOfMenu")
        isPortrait = window.matchMedia("(orientation: portrait)").matches
        if (canHover || isPortrait) {
            bottom.style.position = "absolute"
            bottom.style.bottom = "0%"
        } else {
            bottom.style.position = "relative"
            bottom.style.bottom = "auto"
            bottom.style.marginTop = "5%"
        }
    })
}
//#endregion

//#region overframe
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
    console.log(openMenuTitle.replaceAll(' ', '').toLowerCase())
    if (openMenuTitle.replaceAll(' ', '').toLowerCase() === "coffees") {
        folder = "coffees"
    } else if (openMenuTitle.replaceAll(' ', '').toLowerCase() === "hot  drinks") {
        folder = "hotDrinks"
    } else if (openMenuTitle.replaceAll(' ', '').toLowerCase() === "cold  drinks") {
        folder = "coldDrinks"
    }
    else if (openMenuTitle.replaceAll(' ', '').toLowerCase() === "sweet") {
        folder = "sweet"
    }
    else if (openMenuTitle.replaceAll(' ', '').toLowerCase() === "savoury") {
        folder = "savoury"
    }

    option = document.getElementById(folder + "Menu")
    const array = allArrays[`${folder}List`];
    const array2 = allArrays[`${folder}InfoList`];
    const array3 = allArrays[`${folder}PriceList`];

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

function deleteOverframe() {
    let option
    const id = openMenuTitle.trim().toLowerCase().replace(/\s+(.)/g, (_, c) => c.toUpperCase()) + "Menu"
    option = document.getElementById(id)
    option.style.display = "none"
    option.innerHTML = ""
}
//#endregion

//#region cart

function CreateStoredMenu() {
    const cartData = getGroupedCart()
    const fragment = document.createDocumentFragment()

    if (cartData) {
        const clearBtn = document.createElement("button")
        clearBtn.id = "clearCart"
        clearBtn.textContent = "Clear Cart"
        clearBtn.addEventListener("click", () => {
            darken(clearBtn)
            emptyCart()
        })

        cartData.items.forEach(item => {
            const newDiv = document.createElement("div")
            newDiv.className = "storageDiv"

            const newImg = document.createElement("img")
            newImg.src = item.image
            newImg.className = "storedImages"

            const newHeading = document.createElement("a")
            newHeading.textContent = item.name
            newHeading.className = "storedHeading"
            const isFood = sweetsList.includes(item.name) || savouryList.includes(item.name)
            newHeading.href = isFood ? "menu.html" : "drinks.html"

            const newPriceTag = document.createElement("p")
            newPriceTag.textContent = `${item.price * item.qty}rs`
            newPriceTag.className = "storedPrices"

            const newQtyTag = document.createElement("p")
            newQtyTag.textContent = `Quantity: ${item.qty}`
            newQtyTag.className = "StoredQty"

            newDiv.append(newImg, newHeading, newPriceTag, newQtyTag)
            fragment.appendChild(newDiv)
        })

        TotalDiv.appendChild(clearBtn)
    } else {
        updateBottomLayout()

        const newh3 = document.createElement("h3")
        newh3.innerHTML = "Nothing to Order yet!<br>Try browsing one of these:"

        const newA1 = document.createElement("a")
        newA1.textContent = "Drinks Page"
        newA1.href = "drinks.html"

        const newA2 = document.createElement("a")
        newA2.textContent = "Food Page"
        newA2.href = "menu.html"

        fragment.append(newh3, newA1, newA2)
        screen.orientation.addEventListener("change", updateBottomLayout)
    }

    orderDiv.appendChild(fragment)
}

function Appear() {
    const cartData = getGroupedCart()
    if (!cartData) return

    const fragment = document.createDocumentFragment()

    const totalHeading = document.createElement("h2")
    totalHeading.textContent = "Total Order:"
    fragment.appendChild(totalHeading)

    cartData.items.forEach(item => {
        const div = document.createElement("div")
        div.className = "TotalStorage"

        const heading = document.createElement("h3")
        heading.textContent = `${item.name} : ${item.qty}`

        const priceTag = document.createElement("p")
        priceTag.textContent = `${item.price * item.qty}rs`

        div.append(heading, priceTag)
        fragment.appendChild(div)
    })

    const grandTotalHeading = document.createElement("h2")
    grandTotalHeading.textContent = `Total: ${cartData.totalPrice}rs`

    TotalDiv.append(fragment, grandTotalHeading)
}
//#endregion

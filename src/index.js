import "./style.css"
const home = document.querySelector(".home")
const menu = document.querySelector(".menu")
const contact = document.querySelector(".contact")
const content = document.querySelector(".content")
console.log("Working");


function main(){

const leftContent = document.createElement("div");
const rightContent = document.createElement("div");
const headerText = document.createElement("h1");
const head4text = document.createElement("h4");
const leftText = document.createElement("h6");
const rightText = document.createElement("h6");

leftContent.className="left-content"
rightContent.className="right-content"


headerText.textContent = "A genuine cheap and good food awaits you";
head4text.textContent = "Time to enjoy good and cheap foods";
leftText.textContent =
  "Nam luctus, massa in ultricies rhoncus, ipsum dui malesuada tellus, id\
          sodales ante dui quis risus. Suspendisse purus metus, lacinia at\
          efficitur ut, bibendum non erat. Etiam ac quam pharetra, facilisis\
          ligula ac, porttitor ex. Nulla convallis massa quis varius pulvinar.";
rightText.textContent =
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nam bibendum\
          vehicula risus ut sollicitudin. Aenean venenatis, libero sit amet\
          porta mollis, erat diam lacinia magna, ac mattis urna odio nec nisl.";

leftContent.appendChild(headerText);
leftContent.appendChild(head4text);
leftContent.appendChild(leftText);

rightContent.appendChild(rightText);

content.appendChild(leftContent)
content.appendChild(rightContent)
}

function menuPage(){
    const arrayofFood=["Pizza","Spaghetti","Taco","Steak"]
    const arrayofFoodDescription=["Circular Full of Chopped up foods","Noodles that is good when mixed with tomato paste and meat"
    ,"Mixed Bag of veggies and meats","Meat"
    ]
    for(let i = 0 ;i<arrayofFood.length;i++){
        let foodContainer = document.createElement("div")
        let foodName = document.createElement("h3")
        let foodDescription = document.createElement("h5")

        foodName.textContent=arrayofFood[i]
        foodDescription.textContent=arrayofFoodDescription[i]

        foodContainer.appendChild(foodName)
        foodContainer.appendChild(foodDescription)
        foodContainer.className="foodContainer"
        content.appendChild(foodContainer)
    }

}
function contactPage(){
    const arrayOfContacts=["Call Us","Facebook","Website","Location"]
    const arrayOfContactsNumber=["+63XXXXXXXXXX","@ThisBusiness","MyFacebookPage","1600 Pennsylvania Avenue NW in Washington, D.C"]
    for(let i =0 ; i <arrayOfContacts.length;i++){

    let contactContainer = document.createElement("div")
    let contactName = document.createElement("h3")
    let contactDescription = document.createElement("h5")

    contactName.textContent=arrayOfContacts[i]
    contactDescription.textContent=arrayOfContactsNumber[i]

    contactContainer.appendChild(contactName)
    contactContainer.appendChild(contactDescription)
    contactContainer.className="contactContainer"
    content.appendChild(contactContainer)
    }
}
main()

home.addEventListener("click", ()=>{
    content.textContent=""
    main()
})
menu.addEventListener("click",()=>{

    content.textContent=""
    menuPage()
})
contact.addEventListener("click",()=>{
    content.textContent=""
    contactPage()
})
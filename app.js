// start Fetching data
let extensionList = document.querySelector(".content");
function stylingData(arr){
    let identify = 0;
    extensionList.innerHTML = "";
    arr.forEach((box) => {
        extensionList.innerHTML += `
            <div class="box" id = "${identify}">
                <div class="top">
                    <img src="${box.logo}" alt="">
                    <div class="text">
                        <h3>${box.name}</h3>
                        <p>${box.description}</p>
                    </div>
                </div>
                <div class="bottom">
                    <button class="remove">remove</button>
                    <div class="switch-toggle ${box.isActive ? "active":""}">
                        <div class="circle"></div>
                    </div>
                </div>
            </div>
        `
        identify++;
    })
}

async function fetchingData() {
    let response = await fetch("data.json");
    let data = await response.json();
    return data;
}
fetchingData().then((data) => {
    stylingData(data);
    return data;
}).then((data) => {
    filtering(data);
    return data;
}).then((data) => {
    extensionList.addEventListener("click" , function(e){
        changeStatus(e , data);
    });
    return data;
}).then((data) => {
    extensionList.addEventListener("click" , function (e) {
        deleteItem(e , data);
    });
})

function changeStatus(e , arr){
    if(e.target.classList.contains("switch-toggle")){
        let itemName = e.target.parentElement.parentElement.children[0].children[1].children[0].innerHTML;
        let toggle = e.target;
        arr.forEach((box) => {
            if(box.name == itemName){
                if(box.isActive){
                    toggle.classList.remove("active")
                    box.isActive = false;
                }
                else{
                    toggle.classList.add("active")
                    box.isActive = true;
                }
            }
        })
    }
}
// end Fetching data
// start mode
let iconMode = document.querySelector("header .container .right")
let header = document.querySelector(".head-content .left h2")
let iconImg = document.querySelector("header .container .right img")
let isDark = false;
iconMode.addEventListener("click" , function(e){
    if(isDark){
        document.body.classList.remove("dark")
        header.style.color = "black"
        iconImg.setAttribute("src" , "assets/images/icon-moon.svg")
        isDark = false;
    }
    else{
        document.body.classList.add("dark")
        iconImg.setAttribute("src" , "assets/images/icon-sun.svg")
        header.style.color = "white"
        isDark = true;
    }
})
// end mode

// start filteration
function filtering(data){
    allBtn.forEach((btn) => {
            btn.addEventListener("click" , function(e){
                if(btn.classList.contains("Active")){
                    let newData = data.filter((box) => box.isActive);
                    stylingData(newData);
                }
                else if(btn.classList.contains("Inactive")){
                    let newData = data.filter((box) => !box.isActive);
                    stylingData(newData);            
                }
                else{
                    stylingData(data);
                }
            })
    })
}
let allBtn = document.querySelectorAll(".right button")
allBtn.forEach((btn) => {
    btn.addEventListener("click" , function(e){
        allBtn.forEach((b) => {
            b.classList.remove("choose");
        })
        btn.classList.add("choose");
    })
})
// end filteration

// start delete
function deleteItem(e , arr){
    if(e.target.classList.contains("remove")){
        e.target.parentElement.parentElement.remove();
        let id = e.target.parentElement.parentElement.getAttribute("id")
        arr.splice(id , 1);
        stylingData(arr);
    }
}
// end delete
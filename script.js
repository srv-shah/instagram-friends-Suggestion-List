var rishta = document.querySelector("h5")

var addFriend = document.querySelector("#add")

var removeFriend = document.querySelector("#card")

// addFriend.addEventListener('click', function(){
//     rishta.innerHTML = "Request sent"
//     rishta.style.color = "green";
// })

// remove.addEventListener('click', function(){
//     rishta.innerHTML = "Request Removed"
//     rishta.style.color = "red"
// })

var flag = 0
addFriend.addEventListener('click', function(){
    if(flag == 0){
        rishta.innerHTML = "Request sent"
        addFriend.innerHTML = "Remove Friend"
        console.log("added")
        flag = 1
    }
    else{
        rishta.innerHTML = "Stranger"
        addFriend.innerHTML = "Add Friend"
        console.log("removed")
       flag = 0
    }

})
remove.addEventListener('click', function(){
    rishta.innerHTML = "Suggestion Removed "
})
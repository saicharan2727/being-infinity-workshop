const users = [
    {
        "name": "John Doe",
        "image": "611f40b384fe12b4aa6d6b925a3bc345.jpg",
        "gender": "Male",
    },
    {
        "name": "Jane Doe",
        "image": "440991250feffd793e951b1b656ef334.jpg",
        "gender": "Female",
    }
]

var curid = 0;

function toggleUser() {
    if (curid == 0)
        curid = 1;
    else
        curid = 0;

    const userName = document.getElementById("user-name");
    userName.innerText = users[curid].name;

    const userGender = document.getElementById("user-gender");
    userGender.innerText = users[curid].gender;
    
    const userImage = document.getElementById("user-image");
    userImage.src = users[curid].image;
}

function randomUser() {

    fetch("https://randomuser.me/api/")
        .then(function(res) {
            return res.json();
        })
        .then(function(data) {

            const userGender = document.getElementById("user-gender");
            userGender.innerText = data.results[0].gender;

            const userName = document.getElementById("user-name");
            userName.innerText = data.results[0].name.first + " " + data.results[0].name.last;

            const userImage = document.getElementById("user-image");
            userImage.src = data.results[0].picture.large;

        });
}


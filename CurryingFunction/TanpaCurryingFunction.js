function getGreeting(){
    var x = 0
    for (i=0; i<1000000000; i++){
        x += i
    }
    return "Selamat pagi"
}

function say(callback, name) {
    var greeting = callback()
    console.log(greeting,name)
}

var users = ['Duniatiputipu', 'Ardi', 'Fahri', 'Roberth', 'Fariski']

users.map(function(user) {
    return say (getGreeting,user)
})
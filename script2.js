var btn = document.querySelector('button')

var main = document.querySelector('main')

var arr = ['Hey! I am Raghav','Sheryians is Best.','Anubhav is handsome','Jai mata di','JS is Love','Keep practicing guys']

btn.addEventListener('click',function(){
    var h1 = document.createElement('h1')

    var a = Math.floor(Math.random()*arr.length)

    h1.innerHTML = arr[a]

    var x = Math.random()*80
    var y = Math.random()*80
    var r = Math.random()*360
    var scl = Math.random()*3


    h1.style.position = 'absolute' // absolute se ik ke upar ik aata hai
    h1.style.left = x+'%'
    h1.style.top = y+'%'
    h1.style.rotate = r+'deg'
    h1.style.scale = scl
    // h1.style.color = `rgb(${x},${y},${scl})`


    // console.log(arr[a])
    // console.log(h1)

    main.appendChild(h1)
})
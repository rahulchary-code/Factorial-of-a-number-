function factorialNum(){   
    let number = document.getElementById('number').value
    num = parseInt(number[0])
    var result = 1
    for (let index = 1; index <= num; index++) {
        result = result * index;
    }
    document.getElementsByTagName('u')[0].innerHTML=result
}
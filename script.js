
const req = new XMLHttpRequest()
req.open("GET","https://www.apicountries.com/countries")
req.send()
req.onload=()=>{
    console.log(req.status)
}


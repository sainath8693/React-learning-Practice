fetch('https://api.github.com/users/hiteshchoudhary')
.then((response)=>{
    console.log(response);
    
    return response.url
})
.then((url)=>{
    console.log(url);
    
})
.catch((err)=>{
    console.log(err);
    
})
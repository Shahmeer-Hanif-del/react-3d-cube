// function getdata(callback){
//     setTimeout(()=>{
//         callback("data");
//     },1000)
// }

// let promise=new Promise(function(resolve,reject){
//     alert("promise is pending");
//     resolve(56);
// })


getUser()
 .then(user => getOrders(user.id))
 .then(orders => getDetails(orders[0]))
 .then(details => console.log(details))
 .catch(err => console.log(err));
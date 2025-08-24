//logout
document.getElementById('log-out').addEventListener('click',function(e){
    window.location.href='index.html';
})

//add-money
document.getElementById('add-money').addEventListener("click",function(e){
    e.preventDefault();
    const selectOption=document.getElementById('selected').value;
    if(selectOption ==="Pick a bank"){
        alert("please select bank");
        return;
    }
    console.log(selectOption);

    const accountNumber=(document.getElementById('account-number').value);
    // if( typeof accountNumber !=="number"){
    //        alert("Please Inter the Valid Acount number");
    // }
   
    if(accountNumber.length !==11 ){
       alert("Please 11 digit account number");
       return;
    }
     const amount=document.getElementById('cash-amount').value;
     if(amount===''){
        alert("please Amount Enter.")
    }
    const pinNumber=parseInt(document.getElementById('pin-number').value);
    const pin="1234";
    if(pinNumber!==parseInt(pin)){
       alert("please Enter 4 digit Valid pin");
       return
    }

     

    const realAmount=parseInt(document.getElementById('amount-show').innerText);
    
    const totalAmount=realAmount+amount;
     document.getElementById('amount-show').innerText=totalAmount;
     
})

// toggle
document.getElementById('add-money-btn').addEventListener('click',function(e){
    document.getElementById('cash-section').style.display='none';
    document.getElementById('transfer-section').style.display='none';
     document.getElementById('add-money-section').style.display='block';
      document.getElementById('bonus-section').style.display='none';

});
document.getElementById('cash-out-btn').addEventListener('click',function(e){
    document.getElementById('cash-section').style.display='block';
    document.getElementById('add-money-section').style.display='none';
     document.getElementById('transfer-section').style.display='none';
      document.getElementById('bonus-section').style.display='none';
})

document.getElementById('transfer-btn').addEventListener('click',function(e){
    e.preventDefault();
 document.getElementById('cash-section').style.display='none';
    document.getElementById('add-money-section').style.display='none';
     document.getElementById('transfer-section').style.display='block';
      document.getElementById('bonus-section').style.display='none';
})

document.getElementById('bonus-coupon-btn').addEventListener('click',function(e){
    e.preventDefault();
    document.getElementById('bonus-section').style.display='block';
     document.getElementById('cash-section').style.display='none';
    document.getElementById('add-money-section').style.display='none';
     document.getElementById('transfer-section').style.display='none';
})

document.getElementById('pay-btn').addEventListener('click',function(e){
    e.preventDefault();
     document.getElementById('pay-section').style.display='block';
    document.getElementById('bonus-section').style.display='none';
     document.getElementById('cash-section').style.display='none';
    document.getElementById('add-money-section').style.display='none';
     document.getElementById('transfer-section').style.display='none';
})



//cash-out
document.getElementById('cash-out-money').addEventListener('click',function(e){
    e.preventDefault();
    const cashOutNumber=parseInt(document.getElementById('cash-out-number').value);
    if(cashOutNumber.length !==11){
        alert('please inter 11 digit number');
        return;
    }
     const cashAmount=document.getElementById('cash-amount').value;
     if(cashAmount===''){
        alert("please Amount Enter.")
    }

     const cashOutPin=document.getElementById('cash-out-pin-number').value;
    if(cashOutPin !=parseInt('1234')){
        alert("please valid 4 digit pin");
        return;
    }
    const realAmount=parseInt(document.getElementById('amount-show').innerText);
   
    const totalAmount=realAmount-cashAmount;
    if(totalAmount>0){
        document.getElementById('amount-show').innerText=totalAmount;
    }
    else{
        alert('No more Money')
    }

   

})
//transfer
document.getElementById('transfer-money').addEventListener('click',function(e){
    e.preventDefault();
    const userNumber=parseInt(document.getElementById('user-account-number').value);
    if(userNumber.length <11){
        alert("please 11 digit user account number");
        return;
    }
     const amount=document.getElementById('transfer-amount').value;
     if(amount===''){
        alert("please Amount Enter.")
    }
    const userPin=document.getElementById('transfer-pin-number').value;
    if(userPin !=parseInt('1234')){
        alert('please enter valid pass')
        return ;
    }
    const realAmount=parseInt(document.getElementById('amount-show').innerText);
    
    const totalAmount=realAmount-amount;
    if(totalAmount>0){
        document.getElementById('amount-show').innerText=totalAmount;
    }
    else{
        alert('you have no many blance');
    }

})


//pay-bill
document.getElementById('pay-money').addEventListener('click',function(e){
    e.preventDefault();
    const selectPay=document.getElementById('pay-selected').value;
    if(selectPay ==='select bank'){
        alert("Please pay option select");
        return;
    }
    const billAcount=document.getElementById('pay-number').value;
    if(billAcount===''){
        alert("please enter bill Account number");
        return;
    }
    const payAmount=document.getElementById('pay-amount').value;
    if(payAmount===''){
        alert("please Amount Enter.")
    }
    const payPin=document.getElementById('pay-pin-number').value;
    if(payPin!=parseInt("1234")){
        alert("please Enter valid pass");
        return;
    }
     const realAmount=parseInt(document.getElementById('amount-show').innerText);
     
     const totalAmount=realAmount-payAmount;
     if(totalAmount>0){
        document.getElementById('amount-show').innerText=totalAmount;
     }
     else{
        alert("you have to no monye");
     }

})
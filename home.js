
const transactionData=[];
//logout
document.getElementById('log-out').addEventListener('click',function(e){
    window.location.href='index.html';
})


//toggle function
function handelToggle(id){
   const forms= document.getElementsByClassName("form");
   
   for(const form of forms){
    form.style.display='none';
   }
   document.getElementById(id).style.display='block';
   
   
}
//active btn function
function activeBtn(id){
    const forms=document.getElementsByClassName("formbtn");
    for(const form of forms){
       
       form.classList.remove('bg-[#0874f20d]');
       form.classList.add('border-[#0808081a]');
    }
    document.getElementById(id).classList.remove('border-[#0808081a]');
    document.getElementById(id).classList.add('bg-[#0874f20d]','border-[#0874F2]');
       
}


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
     const amount=parseInt(document.getElementById('add-amount').value);
     if(amount==''){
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



     const data={
        name:"Add money",
        date:new Date().toLocaleDateString()
     }
     transactionData.push(data);
     
})

// toggle
document.getElementById('add-money-btn').addEventListener('click',function(e){
    // document.getElementById('cash-section').style.display='none';
    // document.getElementById('transfer-section').style.display='none';
    //  document.getElementById('add-money-section').style.display='block';
    //   document.getElementById('bonus-section').style.display='none';
    //    document.getElementById('pay-section').style.display='none';
   handelToggle('add-money-section');
    
     activeBtn('add-money-btn')
}
);
document.getElementById('cash-out-btn').addEventListener('click',function(e){
    // document.getElementById('cash-section').style.display='block';
    // document.getElementById('add-money-section').style.display='none';
    //  document.getElementById('transfer-section').style.display='none';
    //   document.getElementById('bonus-section').style.display='none';
    //    document.getElementById('pay-section').style.display='none';
     handelToggle('cash-section');
     activeBtn('cash-out-btn')
})

document.getElementById('transfer-btn').addEventListener('click',function(e){
    e.preventDefault();
//  document.getElementById('cash-section').style.display='none';
//     document.getElementById('add-money-section').style.display='none';
//      document.getElementById('transfer-section').style.display='block';
//       document.getElementById('bonus-section').style.display='none';
//        document.getElementById('pay-section').style.display='none';
handelToggle('transfer-section');
activeBtn('transfer-btn')
})

document.getElementById('bonus-coupon-btn').addEventListener('click',function(e){
    e.preventDefault();
    // document.getElementById('bonus-section').style.display='block';
    //  document.getElementById('cash-section').style.display='none';
    // document.getElementById('add-money-section').style.display='none';
    //  document.getElementById('transfer-section').style.display='none';
    //  document.getElementById('pay-section').style.display='none';
    handelToggle('bonus-section');
    activeBtn('bonus-coupon-btn')
})

document.getElementById('pay-btn').addEventListener('click',function(e){
    e.preventDefault();
    //  document.getElementById('pay-section').style.display='block';
    // document.getElementById('bonus-section').style.display='none';
    //  document.getElementById('cash-section').style.display='none';
    // document.getElementById('add-money-section').style.display='none';
    //  document.getElementById('transfer-section').style.display='none';
    handelToggle('pay-section');
    activeBtn('pay-btn')
})



document.getElementById('transaction-btn').addEventListener('click',function(e){
   e.preventDefault();
   handelToggle('transitions-section');
   activeBtn('transaction-btn')
})



//cash-out
document.getElementById('cash-out-money').addEventListener('click',function(e){
    e.preventDefault();
    const cashOutNumber=document.getElementById('cash-out-number').value;
    if(cashOutNumber.length !=11){
        alert('please inter 11 digit number');
        return;
    }
     const cashAmount=parseInt(document.getElementById('cash-amount').value);
     if(cashAmount==''){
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

    const data={
        name:"Cash Out",
        date:new Date().toLocaleDateString()
     }
     transactionData.push(data);

})
//transfer
document.getElementById('transfer-money').addEventListener('click',function(e){
    e.preventDefault();
    const userNumber=parseInt(document.getElementById('user-account-number').value);
    if(userNumber.length <11){
        alert("please 11 digit user account number");
        return;
    }
     const amount=parseInt(document.getElementById('transfer-amount').value);
     if(amount==''){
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
     const data={
        name:"Tranfer Money",
        date:new Date().toLocaleDateString()
     }
     transactionData.push(data);

})


//pay-bill
document.getElementById('pay-money').addEventListener('click',function(e){
    e.preventDefault();
    const selectPay=document.getElementById('pay-selected').value;
    if(selectPay ==='select bank'){
        alert("Please pay option select");
        return;
    }
    const billAcount=parseInt(document.getElementById('pay-number').value);
    if(billAcount==''){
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
      const data={
        name:"Pay Bill",
        date:new Date().toLocaleDateString()
     }
     transactionData.push(data);

})
//transactions
document.getElementById('transaction-btn').addEventListener('click',function(e){
    e.preventDefault();
    const transactionContainer=document.getElementById("transaction-container");
    transactionContainer.innerText='';

    for(const data of transactionData){
        const div=document.createElement('div');
        div.innerHTML=`
        <div id="transaction-container">
              <div class="max-w-[400px] mx-auto my-3 flex justify-between items-center bg-white py-[13px] px-[16px] rounded-2xl">
            <div class="flex items-center gap-4 ">
                <img src="assets/wallet1.png" alt="" class="bg-[#F4F5F7] p-3 rounded-full ">
                <div>
                    <h1 class=" font-semibold text-[#080808b3] text-[16px]">${data.name}</h1>
                    <p class="text-[#080808b3] text-[12px]">${data.date}</p>
                </div>
            </div>
            <div>
                <i class="fa-solid fa-ellipsis-vertical"></i>
            </div>
          </div>
        </div>
        `
        transactionContainer.appendChild(div);
    }
})
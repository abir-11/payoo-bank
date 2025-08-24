document.getElementById('login').addEventListener('click',function(e){
   e.preventDefault();
    const mobileNumber='01306979918';
    const pinNumber='1234';
    const mobileNumberValue=document.getElementById('number').value;
    const mobileNumberValueConvart=parseInt(mobileNumberValue);
    const pinNumberValue=document.getElementById('pin-number').value;
    const pinNumberValueConvart=parseInt(pinNumberValue);

   if(mobileNumberValueConvart===parseInt(mobileNumber)&&pinNumberValueConvart===parseInt(pinNumber)){
    window.location.href='home.html';
   }
   else{
    alert("Invalid Information")
   }
})
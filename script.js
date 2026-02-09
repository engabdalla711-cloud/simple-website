
 //  input validation and Events 
  let fullname= document.getElementById("fullName")
  let erorname = document.getElementById('nameError')
  let nambererror = document.getElementById("erornumber")
  let phonenumber = document.getElementById("phoneNumber")
  const email = document.getElementById("email");
  const emailError = document.getElementById("emailerorr");
  let form = document.getElementById("contactForm")
  let submit = document.getElementById ("submit")
  
  
  // validtion of input 
  isvalidateFullname = false;
  isvalidtePhonenumber = false;
  // form valiation
   form.addEventListener("submit", (event) => {
  event.preventDefault();
});

  //  fullname validation
  fullname.addEventListener("input",(event)=>{
    fname=event.target.value;
    if (!/\d/.test(fname) &&  fname.length>=3 && fname.length<=15  ){
      fullname.style.border = "3px solid green";
      erorname.textContent = ""
      isvalidateFullname = true;
    }else{
      fullname.style.border = "3px solid red"
      erorname.textContent= "numbers are not allowd to input"
      isvalidateFullname = false
    }
    
  });
//  phoenumber validation
  phonenumber.addEventListener("input",(event)=>{
    phone = event.target.value
    if (phone.length >= 9 && phone.length <=12){
      phonenumber.style.border= "3px solid green"
      isvalidtePhonenumber = true;
    } else{
      phonenumber.style.border= "3px solid red"
      isvalidtePhonenumber = false;
    }
    if (phone >= 610000000 && phone <= 619999999){
      phonenumber.style.border = "3px solid green"
      isvalidtePhonenumber = true;
      nambererror.textContent=""
    } else {
      phonenumber.style.border = "3px solid red"
      isvalidtePhonenumber = false;
      nambererror.textContent="Phone number must be Hormuud"
    
    }
    
  })
    // EMAIL VALIDATION
email.addEventListener("input", () => {
  const emailValue = email.value;

  if (emailValue.includes("@") && emailValue.includes(".com")) {
    email.classList.remove("invalid");
    email.classList.add("valid");
    emailError.textContent = "";
  } else {
    email.classList.add("invalid");
    email.classList.remove("valid");
    emailError.textContent = "pleas add @ and .com";
  }
});
//massege
const message = document.getElementById("message");
const messageError = document.getElementById("messageError");

let isValidateMessage = false;

message.addEventListener("input", () => {
  if (message.value.trim().length >= 5) {
    message.style.border = "3px solid green";
    messageError.textContent = "";
    isValidateMessage = true;
  } else {
    message.style.border = "3px solid red";
    messageError.textContent = "yor massege must be at least 5 letter";
    isValidateMessage = false;
  }
});


  //  button validation
  submit.addEventListener("click",()=>{
    if(isvalidateFullname && isvalidtePhonenumber && isValidateMessage){
      alert ("successfully registered")
    } else {
      alert ("something wrong")
    }
  })
  
 

  
  
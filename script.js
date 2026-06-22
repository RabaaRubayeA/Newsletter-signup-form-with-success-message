const userEmail= document.getElementById('user-email');
const signUpForm= document.getElementById('sign-up-form');
const signUpPageContainer= document.getElementById('sign-up-page-container');
const thankYouPageContainer= document.getElementById('thank-you-page-container');
const thankYouMessage= document.getElementById('thank-you-message');
const dismissButton= document.getElementById('dismiss-button');
const errorMessage= document.getElementById('error-message');
let backgroundIsRed= false;

userEmail.addEventListener('click',(event)=>{
    if (backgroundIsRed){
        errorMessage.classList.add('hidden');
        userEmail.classList.remove('red-background');    
        backgroundIsRed= false;
    }

}) 

// a function to validate the user email

function validateEmail(email) {
    return String(email)
      .toLowerCase()
      .match(
        /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|.(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/
      );
};


signUpForm.addEventListener('submit', (event)=>{
    
    event.preventDefault();
    const userEmailValue= userEmail.value;

    if(validateEmail(userEmailValue)) {
        signUpPageContainer.classList.add('hidden');
        thankYouPageContainer.classList.remove('hidden');
            
        thankYouMessage.textContent= `Thank u message goes here  A confirmation email 
        has been sent to ${userEmail.value}. 
        Please open it and click the button inside to confirm your subscription.`   
    }else{
        errorMessage.classList.remove('hidden');
        userEmail.classList.add('red-background');
        backgroundIsRed= true;
    }   
    
});

dismissButton.addEventListener('click', (event) => {
    signUpPageContainer.classList.remove('hidden');
    thankYouPageContainer.classList.add('hidden');
    userEmail.value="";  
});
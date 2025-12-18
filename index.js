const { use } = require("react");
function signup(){
    popup.classList.add("show");
}
function closeSignup(){
    popup.classList.remove("show");
}
function createAccount(){
    firstName.style.border = "";
    lastName.style.border = "";
    emailid.style.border = "";
    password.style.border = "";
    retypePassword.style.border = "";
    if(firstName.value == ""){
        firstName.style.border ="1px solid red";
        firstName.focus();
        return;
    }
    if(lastName.value ==""){
        lastName.style.border = "1px solid red";
        lastName.focus();
        return;
    }
    if(emailid.value ==""){
        emailid.style.border = "1px solid red";
        emailid.focus();
        return;
    }
    if(password.value ==""){
        password.style.border = "1px solid red";
        password.focus();
        return;
    }
    if(retypePassword.value ==""){
        retypePassword.style.border = "1px solid red";
        retypePassword.focus();
        return;
    }
    if(password.value != retypePassword.value){
        retypePassword.style.border = "1px solid red";
        retypePassword.focus();
        alert("Password and Re-type Password must be same");
        retypePassword.focus();
        return;
        }
        let data = {

        fname: firstName.value,
        lname: lastName.value,
        email: emailid.value,
        pwd: password.value
        };

        //Read Operation from Cookie
        let cookiedata = getCookie("userdata"); 
        let userdata = (cookiedata == "")? [] : JSON.parse(cookiedata);     
        userdata.push(data); //Inserting new data into an array   

       //Write Operation on Cookie
        document.cookie = `userdata=${encodeURIComponent(JSON.stringify(userdata))};path=/;max-age=${7 * 86400}`;
      // document.cookie = `userdata=${encodeURIComponent(data)};path=/;max-age=${7 * 86400}`;

        alert("Account has been created successfully");
     firstName.value = "";
     lastName.value = "";
     emailid.value = "";
     password.value = "";
     retypePassword.value ="";
     closeSignup();


}
//Read data from cookie
function getCookie(cookieName){
    let decodedCookie = decodeURIComponent(document.cookie);
    let cookieData = decodedCookie.split(";");
    for(let x in cookieData){
        if(cookieData[x].includes(cookieName))
            return cookieData[x].split("=")[1];
    }
    return ""; //If cookie reached max-age (or) no data available

}
function SignIn(){
    userName.style.border = "";
    pwd.style.border = "";
    if(userName.value == ""){
        userName.style.border = "1px solid red";
        userName.focus();
        return;

    }
    if(pwd.value == ""){
        pwd.style.border = "1px solid red";
        pwd.focus();
        return;
    }
    let cookieData = getCookie("userdata"); 
        let userdata = (cookieData == "")? [] : JSON.parse(cookiedata);     
        if(userdata.length == 0){
            alert("No data found!");
            return;
        }
        for(let x in userdata){
            if(userdata[x].email == userName.value
                &&userdata[x].pwd == pwd.value){
                    alert("Validation Success!");
                    return;
                }
               
        }
         alert("Invalid Credentials!");
    }
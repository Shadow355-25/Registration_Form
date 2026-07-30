const form = document.getElementById("RegForm");

form.addEventListener("submit",function(event){
    const name=document.getElementById("username").value.trim();
    const email=document.getElementById("email").value.trim();
    const password=document.getElementById("pass").value.trim();
    const dob=document.getElementById("dob").value;
    const course=document.getElementById("course").value.trim();
    const year=document.getElementById("year").value.trim();
    const address=document.getElementById("address").value.trim();
    const phone=document.getElementById("phone").value.trim();
    const city=document.getElementById("city").value.trim();

    if(name==="" || email==="" || password==="" || dob==="" || course==="" || year==="" || address==="" || phone==="" || city===""){
        alert("Please fill all the details");
        event.preventDefault();}
        else{
            alert("Form Submitted Succesfully");
        }
});
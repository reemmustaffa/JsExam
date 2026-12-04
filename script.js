let name=document.getElementById("name");
let startExamBtn=document.getElementById("startExam");
let nameContainer=document.querySelector(".nameContainer");
let examContainer=document.querySelector(".examContainer");



startExamBtn.addEventListener("click",function(){
    if(name.value.trim()===""){
        alert("Please enter your name before starting the exam");
        return;
    } else {
        name.value=name.value.trim();
        console.log(name.value);
        nameContainer.style.display="none";
        examContainer.style.display="block";
    }
})
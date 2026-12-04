let name=document.getElementById("name");
let startExamBtn=document.getElementById("startExam");
let nameContainer=document.querySelector(".nameContainer");
let examContainer=document.querySelector(".examContainer");
let examQuestion=document.querySelector(".examQuestion");
let options=document.querySelector(".options");


let currentQuestion=0;
let data=[];



startExamBtn.addEventListener("click",function(){
    if(name.value.trim()===""){
        alert("Please enter your name before starting the exam");
        return;
    } else {
        name.value=name.value.trim();
        nameContainer.style.display="none";
        examContainer.style.display="block";
        fetchQuestions();
    }
})

async function fetchQuestions(){
    try{
        let response=await fetch("/json.json");
       data=await response.json();
        console.log(data);
        getQuestion();
    }catch(error){
        console.error("Error fetching questions:", error);
    }
}


function getQuestion(){
    let question=data[currentQuestion];
     examQuestion.innerText=question.id+". "+question.question;
        for(let i=0;i<question.options.length;i++){
            let li=document.createElement("li");
            let opt=document.createElement("input");
            opt.type="radio";
            opt.name="option";
            opt.value=question.options[i];
            let label=document.createElement("label");
            label.appendChild(opt);
            label.appendChild(document.createTextNode(question.options[i]));
            li.appendChild(label);
            options.appendChild(li);
        }
}
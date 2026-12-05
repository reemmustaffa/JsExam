let name=document.getElementById("name");
let startExamBtn=document.getElementById("startExam");
let nameContainer=document.querySelector(".nameContainer");
let examContainer=document.querySelector(".examContainer");
let examQuestion=document.querySelector(".examQuestion");
let options=document.querySelector(".options");
let resultContainer=document.querySelector(".resultContainer");
let timeLeft=document.getElementById("timeLeft");

//buttons
let previousBtn=document.getElementById("previousBtn");
let nextBtn=document.getElementById("nextBtn");
let submitBtn=document.getElementById("submitBtn");


let currentQuestion=0;
let data=[];
let score=0;
let count=120;
let timer = null;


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
        // console.log(data);
        getQuestion();
        startTimer();
    }catch(error){
        console.error("Error fetching questions:", error);
    }
}


function getQuestion(){

    let question=data[currentQuestion];
     examQuestion.innerText=question.id+". "+question.question;
     options.innerHTML="";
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
        if(currentQuestion>0){
            previousBtn.style.display="inline-block";
        }else{
            previousBtn.style.display="none";
        }
        if(currentQuestion===data.length-1){
            nextBtn.style.display="none";
            submitBtn.style.display="inline-block";
        }else{
            nextBtn.style.display="inline-block";
            submitBtn.style.display="none";
        }
}

nextBtn.addEventListener("click",function(){
    let selectedOption=document.querySelector('input[name="option"]:checked');
    if(!selectedOption){
        alert("Please select an option before proceeding to the next question.");
        return;
    }
    if(selectedOption.value===data[currentQuestion].correctAnswer){
        score++;
        console.log("score is "+score);
    }
    if(currentQuestion<data.length-1){
        currentQuestion++;

        getQuestion();
    }
});

previousBtn.addEventListener("click",function(){
    if(currentQuestion>0){
        currentQuestion--;
        getQuestion();
    }
});

submitBtn.addEventListener("click",function(){
    let selectedOption=document.querySelector('input[name="option"]:checked');
    if(!selectedOption){
        alert("Please select an option before proceeding to the next question.");
        return;
    }
    if(selectedOption.value===data[currentQuestion].correctAnswer){
        score++;
        console.log("score is "+score);
    }
    previousBtn.disabled=true;
    submitBtn.disabled=true;

    showResult();

})

function showResult(){
    clearInterval(timer);
    timer = null;
    resultContainer.style.display="block";
     previousBtn.style.display = "none";
    nextBtn.style.display = "none";
    submitBtn.style.display = "none";
    let percentage = Math.round((score / data.length) * 100);

    resultContainer.innerText="you score is "+score+" out of "+data.length+" ("+percentage+"%)";

}

function startTimer() {

    if (timer !== null) return;

    timer = setInterval(function () {

        let minutes = Math.floor(count / 60);
        let seconds = count % 60;

        timeLeft.innerText = String(minutes).padStart(2, "0") + ":" + String(seconds).padStart(2, "0");

        count--;

        if (count < 0) {
            clearInterval(timer);
            timer = null;

            count = 0;
            timeLeft.innerText = "0:00";
              previousBtn.disabled=true;
              submitBtn.disabled=true;

            alert("Time is up!");
            showResult();
        }

    }, 1000);
}
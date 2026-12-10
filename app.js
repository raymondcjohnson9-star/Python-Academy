const lessons = [
{title:"Getting started with Python",desc:"Meet Python, understand what programming is and run your first line of code.",intro:"Welcome to Python! In this lesson, you will learn what Python is, what programmers use it for and how a simple Python instruction works.",sections:[["What is Python?","Python is a programming language. You write instructions in Python, and the computer follows them. Python is used for websites, automation, data, games and many other projects."],["Your first Python instruction","The print() function displays information on the screen. It is one of the easiest ways to begin." ]],code:'print("Hello, world!")',explain:"This tells Python to display the words Hello, world! The text is inside quotation marks, and print() displays it.",question:"What does print() do?",options:["It displays information on the screen","It deletes a file","It repeats code forever"],answer:0},
{title:"Variables and values",desc:"Store information and give it a name.",intro:"Variables let your program remember information. You can store text, numbers and other values in them.",sections:[["Creating a variable","Use an equals sign (=) to give a value a name. In Python, you do not need to declare the variable type first."],["Changing a value","You can assign a new value to a variable whenever your program needs to update it."]],code:'name = "Asta"\nage = 15\nprint(name)\nprint(age)',explain:"name stores text and age stores a whole number. print() displays the values stored in them.",question:"Which line correctly stores the number 15 in age?",options:['age == 15','age = 15','15 = age'],answer:1},
{title:"Understanding strings",desc:"Work with text, quotation marks and useful string operations.",intro:"A string is text surrounded by quotation marks. Strings can contain names, sentences, spaces and symbols.",sections:[["Creating strings",'Use single or double quotation marks: message = "Hello" or message = \'Hello\'. Keep the opening and closing quotes matched.'],["Joining strings","The + operator can join strings together. This is called concatenation." ]],code:'first = "Hello"\nname = "Asta"\nmessage = first + ", " + name\nprint(message)',explain:"The + operator joins the three pieces of text into one string.",question:"Which value is a string?",options:["42",'"Python"',"True"],answer:1},
{title:"Numbers and calculations",desc:"Use integers, decimals and Python arithmetic operators.",intro:"Python can work with whole numbers and decimal numbers. You can use familiar mathematical operators in your programs.",sections:[["Number types","An integer (int) is a whole number such as 8. A float is a number with a decimal part, such as 3.5."],["Arithmetic operators","Python uses + for addition, - for subtraction, * for multiplication and / for division."]],code:'price = 120\nquantity = 3\ntotal = price * quantity\nprint(total)',explain:"Python multiplies 120 by 3 and displays 360.",question:"Which symbol means multiplication in Python?",options:["x","*","%"],answer:1},
{title:"Getting input from users",desc:"Make programs interactive with input().",intro:"The input() function pauses your program and lets someone type a response. The response is returned as a string.",sections:[["Ask a question","Put a prompt inside input() to tell the user what to enter."],["Convert input","If you need a number for calculations, convert the text using int() or float()."]],code:'name = input("What is your name? ")\nprint("Hello, " + name)',explain:"The program waits for a name, stores the typed text and then greets the user.",question:"What type of value does input() return by default?",options:["A string","An integer","A Boolean"],answer:0},
{title:"Making decisions with if",desc:"Use if, elif and else to make choices.",intro:"Conditional statements let a program choose what to do based on whether a condition is true or false.",sections:[["The if statement","Python runs the indented code under if only when its condition is True."],["More than one path","Use elif to check another condition and else for the remaining case. Indentation matters in Python."]],code:'age = 15\nif age >= 18:\n    print("Adult")\nelse:\n    print("Not an adult yet")',explain:"Python checks whether age is at least 18. If it is not, the else block runs.",question:"Which keyword handles the alternative when an if condition is false?",options:["repeat","else","then"],answer:1},
{title:"Loops: for and while",desc:"Repeat instructions without writing them again and again.",intro:"Loops repeat a block of code. A for loop is useful for going through a sequence; a while loop repeats while a condition remains true.",sections:[["The for loop","range(5) produces the numbers 0 to 4. The loop runs once for each number."],["The while loop","A while loop checks its condition before each repetition. Make sure something can change the condition so the loop can finish."]],code:'for number in range(3):\n    print(number)',explain:"This displays 0, then 1, then 2. The end value in range(3) is not included.",question:"How many times does range(4) repeat in a for loop?",options:["3 times","4 times","5 times"],answer:1},
{title:"Lists and collections",desc:"Keep multiple values together in one ordered collection.",intro:"A list stores several values in one variable. Lists keep their order and can be changed after they are created.",sections:[["Create a list","Put values inside square brackets and separate them with commas."],["Access and update items","List positions start at index 0. Use append() to add an item to the end of a list."]],code:'games = ["Minecraft", "Roblox"]\ngames.append("Python game")\nprint(games[0])',explain:"append() adds an item. games[0] accesses the first item, Minecraft.",question:"What is the index of the first list item?",options:["0","1","-1"],answer:0},
{title:"Functions",desc:"Organise reusable instructions with parameters and return values.",intro:"A function is a named block of code you can run whenever you need it. Functions help keep programs organised and reduce repeated code.",sections:[["Define a function","Use def followed by the function name and parentheses. The indented lines form the function body."],["Parameters and return","Parameters let you pass information into a function. return sends a result back to the code that called it."]],code:'def greet(name):\n    return "Hello, " + name\n\nprint(greet("Asta"))',explain:"greet() receives a name and returns a greeting. print() displays the returned text.",question:"Which keyword defines a function in Python?",options:["function","def","make"],answer:1},
{title:"Dictionaries",desc:"Store related information as key-value pairs.",intro:"A dictionary stores information using keys and values. It is useful when each piece of information has a label.",sections:[["Create a dictionary","Use curly braces with key: value pairs. Keys are used to look up their values."],["Read and update values","Access a value with its key, and assign a new value to update it."]],code:'person = {"name": "Asta", "age": 15}\nprint(person["name"])',explain:"The key name is used to retrieve the value Asta.",question:"Which brackets create a dictionary?",options:["[ ]","( )","{ }"],answer:2},
{title:"Files and error handling",desc:"Read and write files and respond to common errors.",intro:"Programs can save information in files. Error handling helps your program respond when something goes wrong.",sections:[["Working with files","The with open(...) pattern manages a file for you and closes it when the block finishes."],["Handling errors","Use try and except to handle errors that you expect might happen, such as a missing file or invalid number."]],code:'try:\n    number = int("hello")\nexcept ValueError:\n    print("Please enter a valid number")',explain:"The conversion raises a ValueError, so the except block runs instead of stopping the program unexpectedly.",question:"Which keyword starts an error-handling block?",options:["try","check","error"],answer:0},
{title:"Object-oriented Python",desc:"Learn classes, objects, attributes and methods.",intro:"Object-oriented programming groups related data and behaviour together. A class is a blueprint used to create objects.",sections:[["Classes and objects","A class defines the structure and behaviour that its objects can have."],["Attributes and methods","Attributes store information about an object. Methods are functions defined inside a class."]],code:'class Pet:\n    def __init__(self, name):\n        self.name = name\n\nmy_pet = Pet("Milo")\nprint(my_pet.name)',explain:"Pet is a class. my_pet is an object created from it, and name is an attribute.",question:"What is a class?",options:["A blueprint for creating objects","A type of loop","A file name"],answer:0}
]; 
if (window.pythonAcademyExtendedLessons) lessons.push(...window.pythonAcademyExtendedLessons);
if (window.pythonAcademyExtendedExtras) topicExtras.push(...window.pythonAcademyExtendedExtras);
const STORAGE_KEY = "pythonAcademyProgressV1";
let state = loadState();
let currentLesson = 0;
let selectedAnswer = null;
let answerCorrect = false;
let taskChecks = [];
function loadState(){try{const s=JSON.parse(localStorage.getItem(STORAGE_KEY))||{};return {completed:Array.isArray(s.completed)?s.completed:[],lastLesson:Number.isInteger(s.lastLesson)?s.lastLesson:0,practiceDone:s.practiceDone||{},practicePassed:s.practicePassed||{},practiceCode:s.practiceCode||{},workflowDone:s.workflowDone||{}}}catch{return {completed:[],lastLesson:0,practiceDone:{},practicePassed:{},practiceCode:{},workflowDone:{}}}}
function saveState(){localStorage.setItem(STORAGE_KEY,JSON.stringify(state));renderProgress()}
function isUnlocked(index){return index===0||state.completed.includes(index-1)}
function firstIncomplete(){return lessons.findIndex((_,i)=>!state.completed.includes(i))}
function resumeIndex(){const first=firstIncomplete();return first===-1?lessons.length-1:Math.min(Math.max(state.lastLesson||0,0),first)}
function renderProgress(){
 renderWorkflows();
 const done=state.completed.length,pct=Math.round(done/lessons.length*100),next=resumeIndex();
 document.getElementById("completedCount").textContent=done+" of "+lessons.length+" lessons completed";
 document.getElementById("percentLabel").textContent=pct+"%";document.getElementById("progressLabel").textContent=pct+"% complete";document.getElementById("progressBar").style.width=pct+"%";
 document.getElementById("courseProgressText").textContent=done+" of "+lessons.length+" lessons completed";document.getElementById("coursePercent").textContent=pct+"%";document.getElementById("courseProgressBar").style.width=pct+"%";
 document.getElementById("resumeTitle").textContent=state.completed.length===lessons.length?"Course completed!":lessons[next].title;
 document.getElementById("resumeDescription").textContent=state.completed.length===lessons.length?"You have completed every lesson. Revisit any lesson for revision.":"Lesson "+(next+1)+" of "+lessons.length+" · "+lessons[next].desc;
 renderLessonLists();
}
function renderLessonLists(){
 const home=document.getElementById("homeLessons"),course=document.getElementById("courseList");home.innerHTML="";course.innerHTML="";
 lessons.forEach((lesson,i)=>{
  const done=state.completed.includes(i),unlocked=isUnlocked(i);
  if(i<12){
   const card=document.createElement("button");card.className="lesson-card";card.disabled=!unlocked;
   card.innerHTML='<span class="lesson-index">'+(done?'✓ COMPLETED':'LESSON '+String(i+1).padStart(2,'0'))+'</span><b>'+lesson.title+'</b><small>'+(done?'Review lesson':unlocked?'Ready to learn':'Complete the previous lesson first')+'</small>';
   card.addEventListener("click",()=>openLesson(i));home.appendChild(card);
  }
  const row=document.createElement("div");row.className="course-row"+(!unlocked?" locked":"");
  row.innerHTML='<span class="num">'+(done?'✓':String(i+1).padStart(2,'0'))+'</span><div class="course-info"><b>'+lesson.title+'</b><p>'+lesson.desc+'</p></div><button '+(!unlocked?'disabled':'')+'>'+(done?'Review':unlocked?'Start lesson':'Locked')+'</button>';
  row.querySelector("button").addEventListener("click",()=>openLesson(i));course.appendChild(row);
 });
}

function renderWorkflows(){
 const host=document.getElementById("workflowList"),summary=document.getElementById("workflowSummary");
 if(!host||!window.pythonAcademyWorkflows)return;
 host.innerHTML="";
 let total=0,done=0;
 window.pythonAcademyWorkflows.forEach(flow=>{
  const checks=state.workflowDone[flow.id]||[];
  total+=flow.steps.length;done+=checks.filter(Boolean).length;
  const card=document.createElement("article");card.className="workflow-card";
  const head=document.createElement("div");head.className="workflow-card-head";
  const copy=document.createElement("div");const category=document.createElement("span");category.className="workflow-category";category.textContent=flow.category;
  const title=document.createElement("h2");title.textContent=flow.title;const desc=document.createElement("p");desc.textContent=flow.description;copy.append(category,title,desc);
  const progress=document.createElement("span");progress.className="workflow-count";progress.textContent=checks.filter(Boolean).length+" / "+flow.steps.length;head.append(copy,progress);card.append(head);
  const track=document.createElement("div");track.className="progress-track";const fill=document.createElement("div");fill.style.width=(checks.filter(Boolean).length/flow.steps.length*100)+"%";track.append(fill);card.append(track);
  const list=document.createElement("ol");list.className="workflow-steps";
  flow.steps.forEach((step,i)=>{
   const li=document.createElement("li");li.className="workflow-step";
   const label=document.createElement("label");const input=document.createElement("input");input.type="checkbox";input.checked=!!checks[i];
   const content=document.createElement("span");const strong=document.createElement("b");strong.textContent=(i+1)+". "+step.title;const detail=document.createElement("span");detail.className="workflow-detail";detail.textContent=step.detail;const example=document.createElement("span");example.className="workflow-example";example.textContent=step.example;content.append(strong,detail,example);label.append(input,content);li.append(label);
   input.addEventListener("change",()=>{const current=(state.workflowDone[flow.id]||[]).slice();current[i]=input.checked;state.workflowDone[flow.id]=current;saveState();renderWorkflows()});
   list.append(li);
  });
  card.append(list);
  const reset=document.createElement("button");reset.className="secondary-btn workflow-reset";reset.textContent="Reset workflow";reset.addEventListener("click",()=>{state.workflowDone[flow.id]=[];saveState();renderWorkflows()});card.append(reset);
  host.append(card);
 });
 const pct=total?Math.round(done/total*100):0;
 summary.innerHTML='<div class="workflow-summary-top"><b>'+done+' of '+total+' workflow steps completed</b><strong>'+pct+'%</strong></div><div class="progress-track"><div style="width:'+pct+'%"></div></div><p>Complete the steps at your own pace. Workflows are separate from your course lesson progress.</p>';
}

function renderCurriculum(){
 const host=document.getElementById("curriculumLevels");
 if(!host||!window.pythonCurriculum)return;
 host.innerHTML="";
 window.pythonCurriculum.forEach((level,levelIndex)=>{
  const card=document.createElement("section");card.className="curriculum-card";
  const head=document.createElement("div");head.className="curriculum-head";
  const copy=document.createElement("div");const title=document.createElement("h2");title.textContent=(levelIndex+1)+". "+level.level;const subtitle=document.createElement("p");subtitle.textContent=level.subtitle;copy.append(title,subtitle);
  const badge=document.createElement("span");badge.className="curriculum-status"+(levelIndex===0?" available":"");badge.textContent=level.status;head.append(copy,badge);card.appendChild(head);
  const list=document.createElement("ol");list.className="curriculum-topics";
  level.topics.forEach((topic,topicIndex)=>{
   const item=document.createElement("li");const name=document.createElement("span");name.textContent=topic;const state=document.createElement("small");
   const lessonIndex=window.pythonCurriculum.slice(0,levelIndex).reduce((sum,item)=>sum+item.topics.length,0)+topicIndex;
   if(lessonIndex<lessons.length){state.textContent=isUnlocked(lessonIndex)?"Interactive lesson":"Locked until previous lesson";state.className=isUnlocked(lessonIndex)?"topic-available":"topic-upcoming";}
   else{state.textContent="Not yet built";state.className="topic-upcoming";}
   item.append(name,state);list.appendChild(item);
  });
  card.appendChild(list);
  const foot=document.createElement("p");foot.className="curriculum-foot";
  foot.textContent=level.topics.length+" lessons in this level. Complete each lesson, its exercises and knowledge check to unlock the next topic.";
  card.appendChild(foot);host.appendChild(card);
 });
}
function showView(name){document.querySelectorAll(".view").forEach(v=>v.classList.add("hidden"));document.getElementById(name+"View").classList.remove("hidden");document.querySelectorAll(".nav-item").forEach(b=>b.classList.toggle("active",b.dataset.view===name));document.getElementById("sidebar").classList.remove("open");}
function openLesson(index){
 if(!isUnlocked(index))return;
 currentLesson=index;selectedAnswer=null;answerCorrect=false;taskChecks=(state.practiceDone[index]||[]).slice();state.lastLesson=index;saveState();showView("lesson");
 const l=lessons[index];document.getElementById("lessonNumber").textContent="LESSON "+String(index+1).padStart(2,"0");const levelInfo=window.pythonCurriculum.find((level,li)=>{const start=window.pythonCurriculum.slice(0,li).reduce((sum,item)=>sum+item.topics.length,0);return index>=start&&index<start+level.topics.length});document.querySelector(".lesson-meta span:nth-child(3)").textContent=levelInfo?levelInfo.level.toUpperCase():"PYTHON";document.getElementById("lessonTitle").textContent=l.title;document.getElementById("lessonIntro").textContent=l.intro;
 let body="";l.sections.forEach(s=>body+='<h2>'+s[0]+'</h2><p>'+s[1]+'</p>');body+='<pre class="code-block"><code>'+escapeHtml(l.code)+'</code></pre><p class="callout">'+l.explain+'</p><p>Take a moment to type the example yourself and change a value to see what happens.</p>';document.getElementById("lessonBody").innerHTML=body;renderTopicExercises(index);document.getElementById("lessonCode").value=l.code;document.getElementById("lessonStdin").value=/\binput\s*\(/.test(l.code)?"Learner":"";document.getElementById("lessonOutput").textContent="Your output will appear here.";document.getElementById("pythonStatus").textContent="Ready when you are. The first run needs an internet connection.";document.getElementById("runLessonCode").disabled=false;
 document.getElementById("quizQuestion").textContent=l.question;const opts=document.getElementById("quizOptions");opts.innerHTML="";
 l.options.forEach((o,i)=>{const b=document.createElement("button");b.className="quiz-option";b.textContent=o;b.addEventListener("click",()=>{selectedAnswer=i;answerCorrect=false;opts.querySelectorAll("button").forEach(x=>x.classList.remove("selected"));b.classList.add("selected");document.getElementById("quizFeedback").textContent="";updateTaskGate()});opts.appendChild(b)});
 document.getElementById("quizFeedback").textContent="";document.getElementById("checkAnswer").disabled=false;document.getElementById("completeLesson").disabled=!state.completed.includes(index)&&!canCompleteCurrentLesson();document.getElementById("completeLesson").textContent=state.completed.includes(index)?"Completed ✓":"Complete lesson ✓";
 document.getElementById("lessonProgressBar").style.width=Math.round(state.completed.length/lessons.length*100)+"%";document.getElementById("lessonProgressText").textContent=state.completed.length+" of "+lessons.length+" lessons completed";
 document.getElementById("previousLesson").disabled=index===0;
}

function getGradedChallenges(index){
 if(index>=17&&index<20)return window.pythonAcademyBeginnerChallenges&&window.pythonAcademyBeginnerChallenges[index];
 if(index>=20&&index<23)return window.pythonAcademyIntermediateChallenges&&window.pythonAcademyIntermediateChallenges[index-20];
 return null;
}
function isPracticeComplete(index){
 const challenges=getGradedChallenges(index);
 if(challenges){
  const passed=state.practicePassed[index]||[];
  return challenges.every((_,i)=>passed[i]===true);
 }
 const checks=state.practiceDone[index]||[];
 return checks.length===3&&checks.every(Boolean);
}
function canCompleteCurrentLesson(){
 return answerCorrect&&selectedAnswer===lessons[currentLesson].answer&&isPracticeComplete(currentLesson);
}
async function checkBeginnerChallenge(lessonIndex,challengeIndex,editor,feedback,button){
 const challenge=getGradedChallenges(lessonIndex)[challengeIndex];
 const code=editor.value.trim();
 if(!code){feedback.textContent="Write your Python solution before checking it.";return;}
 const originalLabel=button.textContent;
 button.disabled=true;button.textContent="Checking…";
 feedback.textContent="Loading Python if needed, then checking your output…";
 state.practiceCode[lessonIndex]=state.practiceCode[lessonIndex]||[];
 state.practiceCode[lessonIndex][challengeIndex]=editor.value;
 saveState();
 let passed=false;
 try{
  const status={textContent:""};
  const py=await getPythonRuntime(status);
  const inputLines=readProgramInput({value:challenge.stdin||""});
  let stdout="",stderr="";
  py.setStdout({batched:line=>{stdout+=line;}});
  py.setStderr({batched:line=>{stderr+=line;}});
  py.setStdin({stdin:()=>inputLines.length?inputLines.shift():undefined,isatty:false});
  await py.runPythonAsync("exec("+JSON.stringify(code)+", {})");
  const normalise=value=>value.replace(/\r\n?/g,"\n").replace(/\n+$/,"");
  const actual=normalise(stdout),expected=normalise(challenge.expected);
  if(!stderr.trim()&&actual===expected){
   const checks=(state.practicePassed[lessonIndex]||[]).slice();
   checks[challengeIndex]=true;state.practicePassed[lessonIndex]=checks;
   passed=true;
   feedback.textContent="Passed! Your program produced the expected output.";
   button.textContent="Passed ✓";
  }else{
   feedback.textContent="Not yet. Review your code and try again.\nExpected output:\n"+challenge.expected+"\nYour output:\n"+(actual||"(no output)")+(stderr.trim()?"\nStandard error:\n"+stderr.trim():"");
   button.textContent=originalLabel;
  }
 }catch(error){
  const message=error&&error.message?error.message:String(error);
  feedback.textContent="Python could not complete this check.\n"+message;
  button.textContent=originalLabel;
 }finally{
  button.disabled=false;
  saveState();
  updateTaskGate();
 }
}
function renderTopicExercises(index){
 const detail=topicExtras[index],body=document.getElementById("lessonBody");
 const heading=document.createElement("h2");heading.textContent="Go deeper";
 const paragraph=document.createElement("p");paragraph.textContent=detail.extra;body.append(heading,paragraph);
 const panel=document.createElement("section");panel.className="topic-practice";
 const challenges=getGradedChallenges(index);
 if(challenges){
  panel.innerHTML='<p class="eyebrow">GRADED PRACTICE</p><h2>Prove what you can do</h2><p class="muted">Write a solution for each task and select Check answer. Your code runs in the browser and is checked against the expected output. The first run needs internet to load Python.</p><div id="topicTasks" class="challenge-list"></div><p id="taskProgress" class="task-progress"></p>';
  body.appendChild(panel);
  const host=panel.querySelector("#topicTasks");
  challenges.forEach((challenge,i)=>{
   const card=document.createElement("article");card.className="challenge-card";
   const title=document.createElement("h3");title.textContent="Exercise "+(i+1);
   const prompt=document.createElement("p");prompt.textContent=challenge.prompt;
   const inputNote=document.createElement("p");inputNote.className="challenge-input";
   if(challenge.stdin)inputNote.textContent="Test input supplied: "+challenge.stdin.replace(/\n/g," ↵ ");
   const editor=document.createElement("textarea");editor.className="challenge-editor";editor.spellcheck=false;editor.setAttribute("aria-label","Python solution for exercise "+(i+1));editor.value=(state.practiceCode[index]||[])[i]??challenge.starter;
   const actions=document.createElement("div");actions.className="challenge-actions";
   const button=document.createElement("button");button.className="secondary-btn";button.textContent=(state.practicePassed[index]||[])[i]?"Passed ✓":"Check answer";
   const feedback=document.createElement("pre");feedback.className="challenge-feedback";feedback.setAttribute("aria-live","polite");feedback.textContent=(state.practicePassed[index]||[])[i]?"Passed! Your program produced the expected output.":"Your result will appear here.";
   button.addEventListener("click",()=>checkBeginnerChallenge(index,i,editor,feedback,button));
   editor.addEventListener("input",()=>{
    const passed=(state.practicePassed[index]||[]).slice();
    if(passed[i]){passed[i]=false;state.practicePassed[index]=passed;button.textContent="Check answer";feedback.textContent="Code changed. Run the check again to earn this pass.";saveState();updateTaskGate();}
   });
   editor.addEventListener("change",()=>{
    state.practiceCode[index]=state.practiceCode[index]||[];
    state.practiceCode[index][i]=editor.value;
    saveState();
   });
   actions.append(button);
   card.append(title,prompt);
   if(challenge.stdin)card.append(inputNote);
   card.append(editor,actions,feedback);host.append(card);
  });
  updateTaskGate();
  return;
 }
 panel.innerHTML='<p class="eyebrow">PRACTICE BEFORE MOVING ON</p><h2>Exercises for this topic</h2><p class="muted">Try each task in the Python playground above. Tick it after you have attempted it. These later-course tasks are currently self-checked, not automatically graded.</p><div id="topicTasks"></div><p id="taskProgress" class="task-progress"></p>';
 body.appendChild(panel);
 const host=panel.querySelector("#topicTasks");
 detail.tasks.forEach((task,i)=>{const label=document.createElement("label");label.className="task-item";const input=document.createElement("input");input.type="checkbox";input.checked=!!taskChecks[i];const span=document.createElement("span");span.textContent=task;input.addEventListener("change",()=>{taskChecks[i]=input.checked;state.practiceDone[index]=taskChecks.slice();saveState();updateTaskGate()});label.append(input,span);host.appendChild(label)});
 updateTaskGate();
}
function updateTaskGate(){
 const challenges=window.pythonAcademyBeginnerChallenges&&window.pythonAcademyBeginnerChallenges[currentLesson];
 const count=challenges?(state.practicePassed[currentLesson]||[]).filter(Boolean).length:taskChecks.filter(Boolean).length;
 const p=document.getElementById("taskProgress");
 if(p)p.textContent=count+" of 3 "+(challenges?"practice checks passed":"exercises attempted");
 const button=document.getElementById("completeLesson");
 if(button)button.disabled=state.completed.includes(currentLesson)?false:!canCompleteCurrentLesson();
}

function escapeHtml(s){return s.replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
document.querySelectorAll(".nav-item").forEach(b=>b.addEventListener("click",()=>showView(b.dataset.view)));
document.querySelectorAll("[data-goto]").forEach(b=>b.addEventListener("click",()=>showView(b.dataset.goto)));
document.getElementById("resumeBtn").addEventListener("click",()=>openLesson(resumeIndex()));
document.getElementById("backToCourse").addEventListener("click",()=>showView("course"));
document.getElementById("previousLesson").addEventListener("click",()=>{if(currentLesson>0)openLesson(currentLesson-1)});
document.getElementById("checkAnswer").addEventListener("click",()=>{const l=lessons[currentLesson],f=document.getElementById("quizFeedback");if(selectedAnswer===null){f.textContent="Choose an answer first.";f.style.color="#a36b25";return}if(selectedAnswer===l.answer){answerCorrect=true;f.textContent="Correct! You understand this idea.";f.style.color="#176b48";updateTaskGate()}else{f.textContent="Not quite. Review the lesson and try again.";f.style.color="#b34d42"}});
document.getElementById("completeLesson").addEventListener("click",()=>{if(!state.completed.includes(currentLesson)){if(!canCompleteCurrentLesson())return;state.completed.push(currentLesson);state.completed.sort((a,b)=>a-b)}const next=firstIncomplete();state.lastLesson=next===-1?currentLesson:next;saveState();if(next!==-1&&next!==currentLesson)openLesson(next);else{showView("course")}});
document.getElementById("showHint").addEventListener("click",()=>document.getElementById("practiceHint").classList.toggle("hidden"));
document.getElementById("showSolution").addEventListener("click",()=>document.getElementById("practiceSolution").classList.toggle("hidden"));
document.getElementById("menuBtn").addEventListener("click",()=>document.getElementById("sidebar").classList.toggle("open"));
renderCurriculum();
renderProgress();

// Browser Python runtime: Pyodide is downloaded only when the learner first runs code.
// The runtime itself is hosted on the Pyodide CDN; offline Python execution is not enabled.
const PYODIDE_CDN = "https://cdn.jsdelivr.net/pyodide/v0.27.7/full/";
let pyodidePromise = null;
async function getPythonRuntime(statusElement) {
  if (window.pyodide) {
    statusElement.textContent = "Python engine ready. Running your code…";
    return window.pyodide;
  }
  if (!pyodidePromise) {
    statusElement.textContent = "Downloading Python from the Pyodide CDN. An internet connection is required for the first run.";
    pyodidePromise = new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = PYODIDE_CDN + "pyodide.js";
      script.async = true;
      script.onload = async () => {
        statusElement.textContent = "Python files downloaded. Starting the Python engine…";
        try {
          if (typeof loadPyodide !== "function") throw new Error("The Pyodide loader was downloaded but could not be started.");
          resolve(await loadPyodide({ indexURL: PYODIDE_CDN }));
        } catch (error) {
          reject(error);
        }
      };
      script.onerror = () => reject(new Error("The Python engine could not be downloaded. Connect to the internet and try again."));
      document.head.appendChild(script);
    }).catch(error => {
      pyodidePromise = null;
      throw error;
    });
  }
  return pyodidePromise;
}
function readProgramInput(inputElement) {
  const raw = inputElement ? inputElement.value.replace(/\r\n?/g, "\n") : "";
  if (raw === "") return [];
  const lines = raw.split("\n");
  if (lines[lines.length - 1] === "") lines.pop();
  return lines;
}
async function runPython(source, inputElement, outputElement, statusElement, button) {
  const code = source.trim();
  if (!code) {
    outputElement.textContent = "Write some Python code before running it.";
    statusElement.textContent = "No code to run.";
    return;
  }
  const originalLabel = button.textContent;
  button.disabled = true;
  button.textContent = "Running…";
  outputElement.textContent = "Preparing Python…";
  let stdout = "";
  let stderr = "";
  try {
    const py = await getPythonRuntime(statusElement);
    const inputLines = readProgramInput(inputElement);
    py.setStdout({ batched: line => { stdout += line; } });
    py.setStderr({ batched: line => { stderr += line; } });
    py.setStdin({
      stdin: () => inputLines.length ? inputLines.shift() : undefined,
      isatty: false
    });
    statusElement.textContent = "Running Python code in your browser…";
    await py.runPythonAsync(code);
    const result = stdout + (stderr ? (stdout ? "\n" : "") + "Standard error:\n" + stderr : "");
    outputElement.textContent = result.trimEnd() || "(No output. Your code ran successfully.)";
    statusElement.textContent = "Finished. Python ran successfully in your browser.";
  } catch (error) {
    const message = error && error.message ? error.message : String(error);
    const hint = /EOFError|EOF when reading a line/i.test(message)
      ? "\nTip: enter one line in Program input for every input() call, then run the code again."
      : "";
    const parts = [];
    if (stdout.trim()) parts.push(stdout.trimEnd());
    if (stderr.trim()) parts.push("Standard error:\n" + stderr.trimEnd());
    parts.push("Python error:\n" + message + hint);
    outputElement.textContent = parts.join("\n\n");
    statusElement.textContent = "Execution stopped. Read the error above, correct the code or input, and try again.";
  } finally {
    button.disabled = false;
    button.textContent = originalLabel;
  }
}
document.getElementById("runLessonCode").addEventListener("click", () =>
  runPython(document.getElementById("lessonCode").value, document.getElementById("lessonStdin"), document.getElementById("lessonOutput"), document.getElementById("pythonStatus"), document.getElementById("runLessonCode")));
document.getElementById("runPracticeCode").addEventListener("click", () =>
  runPython(document.getElementById("practiceInput").value, document.getElementById("practiceStdin"), document.getElementById("practiceOutput"), document.getElementById("practiceStatus"), document.getElementById("runPracticeCode")));
document.getElementById("clearLessonOutput").addEventListener("click", () => {
  document.getElementById("lessonOutput").textContent = "Output cleared.";
});
document.getElementById("clearPracticeOutput").addEventListener("click", () => {
  document.getElementById("practiceOutput").textContent = "Output cleared.";
});
if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
  window.addEventListener("load", () => navigator.serviceWorker.register("./service-worker.js").catch(() => {}));
}

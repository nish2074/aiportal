import React, { useState } from "react";
import html2pdf from "html2pdf.js";
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaCertificate } from "react-icons/fa";

function ResumeBuilder(){

const [step,setStep] = useState(1)
const [skillInput,setSkillInput] = useState("")
const [atsScore,setAtsScore] = useState("")

const [resumeData,setResumeData] = useState({
name:"",
email:"",
phone:"",
location:"",
photo:"",
role:"",
summary:"",
skills:[],
jobTitle:"",
company:"",
description:"",
projects:[{title:"",description:""}],
education:[{degree:"",year:"",score:""}],
certifications:[""]
})

const steps=[
"Contact",
"Skills",
"Experience",
"Projects",
"Education",
"Certifications",
"Summary",
"Finalize"
]

/* ---------------- INPUT ---------------- */

const handleChange=(e)=>{
const {name,value}=e.target
setResumeData(prev=>({...prev,[name]:value}))
}

/* ---------------- PHOTO ---------------- */

const handlePhoto=(e)=>{

const file=e.target.files[0]
const reader=new FileReader()

reader.onload=()=>{
setResumeData(prev=>({...prev,photo:reader.result}))
}

if(file) reader.readAsDataURL(file)

}

/* ---------------- SKILLS ---------------- */

const addSkill=()=>{
const skill=skillInput.trim()
if(!skill) return

setResumeData(prev=>({
...prev,
skills:[...prev.skills,skill]
}))

setSkillInput("")
}

const removeSkill=(index)=>{
setResumeData(prev=>{
const skills=[...prev.skills]
skills.splice(index,1)
return {...prev,skills}
})
}

/* ---------------- PROJECT ---------------- */

const addProject=()=>{
setResumeData(prev=>({
...prev,
projects:[...prev.projects,{title:"",description:""}]
}))
}

/* ---------------- EDUCATION ---------------- */

const addEducation=()=>{
setResumeData(prev=>({
...prev,
education:[...prev.education,{degree:"",year:"",score:""}]
}))
}

/* ---------------- CERTIFICATIONS ---------------- */

const addCertification=()=>{
setResumeData(prev=>({
...prev,
certifications:[...prev.certifications,""]
}))
}

/* ---------------- AI SUMMARY ---------------- */

const generateSummary=async()=>{

const res=await fetch("http://localhost:5000/generate-summary",{
method:"POST",
headers:{ "Content-Type":"application/json"},
body:JSON.stringify({
role:resumeData.role,
skills:resumeData.skills.join(", ")
})
})

const data=await res.json()

setResumeData(prev=>({...prev,summary:data.summary}))

}

/* ---------------- AI EXPERIENCE ---------------- */

const generateExperience=async()=>{

const res=await fetch("http://localhost:5000/generate-experience",{
method:"POST",
headers:{ "Content-Type":"application/json"},
body:JSON.stringify({
role:resumeData.jobTitle || resumeData.role,
company:resumeData.company
})
})

const data=await res.json()

setResumeData(prev=>({...prev,description:data.experience}))

}

/* ---------------- ATS SCORE ---------------- */

const checkATS=async()=>{

const res=await fetch("http://localhost:5000/ats-score",{
method:"POST",
headers:{ "Content-Type":"application/json"},
body:JSON.stringify({
summary:resumeData.summary,
skills:resumeData.skills.join(", "),
experience:resumeData.description,
projects:resumeData.projects.map(p=>p.description).join(", ")
})
})

const data=await res.json()
setAtsScore(data.result)

}

/* ---------------- PDF ---------------- */

const downloadResume=()=>{
const element=document.getElementById("resume-preview")
html2pdf().from(element).save("resume.pdf")
}

/* ---------------- NAVIGATION ---------------- */

const nextStep=()=>{ if(step<8) setStep(step+1) }
const prevStep=()=>{ if(step>1) setStep(step-1) }

return(

<div style={{display:"flex",height:"100vh",fontFamily:"Arial"}}>

{/* SIDEBAR */}

<div style={{
width:"20%",
background:"#0f2a44",
color:"white",
padding:"30px"
}}>

<h2 style={{marginBottom:"40px"}}>AI Resume</h2>

{steps.map((s,i)=>(
<p
key={i}
style={{
padding:"8px",
borderRadius:"6px",
background:step===i+1 ? "#4CAF50" : "transparent"
}}
>
{i+1} {s}
</p>
))}

</div>


{/* FORM */}

<div style={{width:"40%",padding:"40px",overflowY:"scroll"}}>

{/* CONTACT */}

{step===1 &&(
<>
<h2>Contact Information</h2>

<input name="name" placeholder="Name"
value={resumeData.name}
onChange={handleChange}
style={inputStyle}
/>

<input name="role" placeholder="Profession"
value={resumeData.role}
onChange={handleChange}
style={inputStyle}
/>

<input name="email" placeholder="Email"
value={resumeData.email}
onChange={handleChange}
style={inputStyle}
/>

<input name="phone" placeholder="Phone"
value={resumeData.phone}
onChange={handleChange}
style={inputStyle}
/>

<input name="location" placeholder="Location"
value={resumeData.location}
onChange={handleChange}
style={inputStyle}
/>

<label>Upload Photo</label>
<input type="file" onChange={handlePhoto}/>
</>
)}

{/* SKILLS */}

{step===2 &&(
<>
<h2>Skills</h2>

<input
value={skillInput}
placeholder="Enter skill"
onChange={(e)=>setSkillInput(e.target.value)}
style={inputStyle}
/>

<button style={buttonStyle} onClick={addSkill}>Add Skill</button>

<div>
{resumeData.skills.map((skill,i)=>(
<span key={i} style={tagStyle} onClick={()=>removeSkill(i)}>
{skill}
</span>
))}
</div>
</>
)}

{/* EXPERIENCE */}

{step===3 &&(
<>
<h2>Experience</h2>

<input name="jobTitle"
placeholder="Job Title"
value={resumeData.jobTitle}
onChange={handleChange}
style={inputStyle}
/>

<input name="company"
placeholder="Company"
value={resumeData.company}
onChange={handleChange}
style={inputStyle}
/>

<textarea
name="description"
placeholder="Experience"
value={resumeData.description}
onChange={handleChange}
style={textareaStyle}
/>

<button style={buttonStyle} onClick={generateExperience}>
Generate Experience with AI
</button>
</>
)}

{/* PROJECTS */}

{step===4 &&(
<>
<h2>Projects</h2>

{resumeData.projects.map((proj,i)=>(
<div key={i}>

<input
placeholder="Project Title"
value={proj.title}
style={inputStyle}
onChange={(e)=>{
const projects=[...resumeData.projects]
projects[i].title=e.target.value
setResumeData({...resumeData,projects})
}}
/>

<textarea
placeholder="Project Description"
value={proj.description}
style={textareaStyle}
onChange={(e)=>{
const projects=[...resumeData.projects]
projects[i].description=e.target.value
setResumeData({...resumeData,projects})
}}
/>

</div>
))}

<button style={buttonStyle} onClick={addProject}>
Add Project
</button>

</>
)}

{/* EDUCATION */}

{step===5 &&(
<>
<h2>Education</h2>

{resumeData.education.map((edu,i)=>(
<div key={i}>

<input
placeholder="Degree"
value={edu.degree}
style={inputStyle}
onChange={(e)=>{
const education=[...resumeData.education]
education[i].degree=e.target.value
setResumeData({...resumeData,education})
}}
/>

<input
placeholder="Year"
value={edu.year}
style={inputStyle}
onChange={(e)=>{
const education=[...resumeData.education]
education[i].year=e.target.value
setResumeData({...resumeData,education})
}}
/>

<input
placeholder="Score"
value={edu.score}
style={inputStyle}
onChange={(e)=>{
const education=[...resumeData.education]
education[i].score=e.target.value
setResumeData({...resumeData,education})
}}
/>

</div>
))}

<button style={buttonStyle} onClick={addEducation}>
Add Education
</button>
</>
)}

{/* CERTIFICATIONS */}

{step===6 &&(
<>
<h2>Certifications</h2>

{resumeData.certifications.map((cert,i)=>(
<input
key={i}
value={cert}
placeholder="Certification"
style={inputStyle}
onChange={(e)=>{
const certs=[...resumeData.certifications]
certs[i]=e.target.value
setResumeData({...resumeData,certifications:certs})
}}
/>
))}

<button style={buttonStyle} onClick={addCertification}>
Add Certification
</button>
</>
)}

{/* SUMMARY */}

{step===7 &&(
<>
<h2>Summary</h2>

<textarea
name="summary"
value={resumeData.summary}
onChange={handleChange}
style={textareaStyle}
/>

<button style={buttonStyle} onClick={generateSummary}>
Generate Summary with AI
</button>
</>
)}

{/* FINAL */}

{step===8 &&(
<>
<h2>Finalize Resume</h2>

<button style={buttonStyle} onClick={checkATS}>
Check ATS Score
</button>

<button style={buttonStyle} onClick={downloadResume}>
Download Resume PDF
</button>

{atsScore && (
<div style={{background:"#fff3cd",padding:"10px",marginTop:"10px"}}>
<pre>{atsScore}</pre>
</div>
)}

</>
)}

<div style={{marginTop:"30px"}}>
{step>1 && <button style={buttonStyle} onClick={prevStep}>Back</button>}
{step<8 && <button style={buttonStyle} onClick={nextStep}>Next</button>}
</div>

</div>


{/* PREVIEW */}

<div style={{width:"40%",padding:"40px",background:"#f5f5f5"}}>

<div id="resume-preview"
style={{background:"white",padding:"30px",borderRadius:"10px"}}>

<div style={{display:"flex",justifyContent:"space-between"}}>

<div>

<h2>{resumeData.name}</h2>

<div style={{display:"flex",gap:"20px"}}>
<span><FaEnvelope/> {resumeData.email}</span>
<span><FaPhone/> {resumeData.phone}</span>
<span><FaMapMarkerAlt/> {resumeData.location}</span>
</div>

</div>

{resumeData.photo && (
<img
src={resumeData.photo}
style={{width:"90px",height:"90px",borderRadius:"50%"}}
/>
)}

</div>

<hr/>

<h3>Summary</h3>
<p>{resumeData.summary}</p>

<h3>Experience</h3>
<strong>{resumeData.jobTitle} | {resumeData.company}</strong>
<p>{resumeData.description}</p>

<h3>Projects</h3>
{resumeData.projects.map((proj,i)=>(
<div key={i}>
<strong>{proj.title}</strong>
<ul><li>{proj.description}</li></ul>
</div>
))}

<h3>Education</h3>
{resumeData.education.map((edu,i)=>(
<div key={i}>
<strong>{edu.degree}</strong>
<p>{edu.year}</p>
<p>{edu.score}</p>
</div>
))}

<h3>Skills</h3>
{resumeData.skills.map((skill,i)=>(
<span key={i} style={tagStyle}>{skill}</span>
))}

<h3><FaCertificate/> Certifications</h3>
<ul>
{resumeData.certifications.map((c,i)=>(
<li key={i}>{c}</li>
))}
</ul>

</div>

</div>

</div>
)

}

const inputStyle={
width:"100%",
padding:"10px",
marginBottom:"10px",
borderRadius:"6px",
border:"1px solid #ccc"
}

const textareaStyle={
...inputStyle,
minHeight:"80px"
}

const buttonStyle={
padding:"10px 18px",
marginRight:"10px",
borderRadius:"6px",
border:"none",
background:"#1976d2",
color:"white",
cursor:"pointer"
}

const tagStyle={
background:"#e0e0e0",
padding:"6px 10px",
margin:"5px",
borderRadius:"5px",
display:"inline-block"
}

export default ResumeBuilder;


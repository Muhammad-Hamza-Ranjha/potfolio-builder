import React, { useState } from 'react';
import '../App.css';

const ResumeForm = () => {
    const [personalInfo, setPersonalInfo] = useState({
        fullName: '',
        email: '',
        phone: '',
        linkedin: '',
        website: '',
        summary: ''
    });

    const [education, setEducation] = useState([
        { school: '', degree: '', year: '' }
    ]);

    const [experience, setExperience] = useState([
        { company: '', role: '', startDate: '', endDate: '', description: '' }
    ]);

    const [skills, setSkills] = useState([
        { name: '' }
    ]);

    const handleInfoChange = (e) => {
        setPersonalInfo({ ...personalInfo, [e.target.name]: e.target.value });
    };

    // Helper for dynamic lists
    const handleDynamicChange = (index, e, list, setList) => {
        const newArr = [...list];
        newArr[index][e.target.name] = e.target.value;
        setList(newArr);
    };

    const addItem = (item, setList, list) => {
        setList([...list, item]);
    };

    const removeItem = (index, list, setList) => {
        const newArr = list.filter((_, i) => i !== index);
        setList(newArr);
    };

    const downloadResume = async () => {
        try {
            const response = await fetch('http://localhost:8080/api/resume/create', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    personalInfo,
                    education,
                    experience,
                    skills
                }),
            });

            if (response.ok) {
                const blob = await response.blob();
                const url = window.URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = `${personalInfo.fullName || 'resume'}.pdf`;
                document.body.appendChild(a);
                a.click();
                a.remove();
            } else {
                alert('Failed to generate resume');
            }
        } catch (error) {
            console.error('Error downloading resume:', error);
            alert('Error connecting to server');
        }
    };

    return (
        <div className="container">
            <h1>Professional Resume Builder</h1>

            {/* Personal Info */}
            <section className="form-section">
                <h2>Personal Information</h2>
                <div className="form-group">
                    <label>Full Name</label>
                    <input type="text" name="fullName" value={personalInfo.fullName} onChange={handleInfoChange} placeholder="John Doe" />
                </div>
                <div className="form-group">
                    <label>Email</label>
                    <input type="email" name="email" value={personalInfo.email} onChange={handleInfoChange} placeholder="john@example.com" />
                </div>
                <div className="form-group">
                    <label>Phone</label>
                    <input type="text" name="phone" value={personalInfo.phone} onChange={handleInfoChange} placeholder="(555) 123-4567" />
                </div>
                <div className="form-group">
                    <label>LinkedIn URL</label>
                    <input type="text" name="linkedin" value={personalInfo.linkedin} onChange={handleInfoChange} placeholder="linkedin.com/in/johndoe" />
                </div>
                <div className="form-group">
                    <label>Website / Portfolio</label>
                    <input type="text" name="website" value={personalInfo.website} onChange={handleInfoChange} placeholder="johndoe.com" />
                </div>
                <div className="form-group">
                    <label>Professional Summary</label>
                    <textarea name="summary" value={personalInfo.summary} onChange={handleInfoChange} placeholder="Brief summary of your professional background..."></textarea>
                </div>
            </section>

            {/* Experience */}
            <section className="form-section">
                <h2>Experience</h2>
                {experience.map((exp, index) => (
                    <div key={index} className="dynamic-list-item">
                        <div className="form-group">
                            <label>Company</label>
                            <input type="text" name="company" value={exp.company} onChange={(e) => handleDynamicChange(index, e, experience, setExperience)} placeholder="Company Name" />
                        </div>
                        <div className="form-group">
                            <label>Role</label>
                            <input type="text" name="role" value={exp.role} onChange={(e) => handleDynamicChange(index, e, experience, setExperience)} placeholder="Software Engineer" />
                        </div>
                        <div className="form-group">
                            <label>Start Date</label>
                            <input type="text" name="startDate" value={exp.startDate} onChange={(e) => handleDynamicChange(index, e, experience, setExperience)} placeholder="Jan 2020" />
                        </div>
                        <div className="form-group">
                            <label>End Date</label>
                            <input type="text" name="endDate" value={exp.endDate} onChange={(e) => handleDynamicChange(index, e, experience, setExperience)} placeholder="Present" />
                        </div>
                        <div className="form-group">
                            <label>Description</label>
                            <textarea name="description" value={exp.description} onChange={(e) => handleDynamicChange(index, e, experience, setExperience)} placeholder="Describe your responsibilities..."></textarea>
                        </div>
                        <div className="action-buttons">
                            <button className="btn-danger" onClick={() => removeItem(index, experience, setExperience)}>Remove</button>
                        </div>
                    </div>
                ))}
                <button className="btn-secondary" onClick={() => addItem({ company: '', role: '', startDate: '', endDate: '', description: '' }, setExperience, experience)}>+ Add Experience</button>
            </section>

            {/* Education */}
            <section className="form-section">
                <h2>Education</h2>
                {education.map((edu, index) => (
                    <div key={index} className="dynamic-list-item">
                        <div className="form-group">
                            <label>School</label>
                            <input type="text" name="school" value={edu.school} onChange={(e) => handleDynamicChange(index, e, education, setEducation)} placeholder="University Name" />
                        </div>
                        <div className="form-group">
                            <label>Degree</label>
                            <input type="text" name="degree" value={edu.degree} onChange={(e) => handleDynamicChange(index, e, education, setEducation)} placeholder="Bachelor of Science" />
                        </div>
                        <div className="form-group">
                            <label>Year</label>
                            <input type="text" name="year" value={edu.year} onChange={(e) => handleDynamicChange(index, e, education, setEducation)} placeholder="2024" />
                        </div>
                        <div className="action-buttons">
                            <button className="btn-danger" onClick={() => removeItem(index, education, setEducation)}>Remove</button>
                        </div>
                    </div>
                ))}
                <button className="btn-secondary" onClick={() => addItem({ school: '', degree: '', year: '' }, setEducation, education)}>+ Add Education</button>
            </section>

            {/* Skills */}
            <section className="form-section">
                <h2>Skills</h2>
                {skills.map((skill, index) => (
                    <div key={index} className="dynamic-list-item">
                        <div className="form-group">
                            <label>Skill</label>
                            <input type="text" name="name" value={skill.name} onChange={(e) => handleDynamicChange(index, e, skills, setSkills)} placeholder="JavaScript" />
                        </div>
                        <div className="action-buttons">
                            <button className="btn-danger" onClick={() => removeItem(index, skills, setSkills)}>Remove</button>
                        </div>
                    </div>
                ))}
                <button className="btn-secondary" onClick={() => addItem({ name: '' }, setSkills, skills)}>+ Add Skill</button>
            </section>

            <button className="btn-primary" onClick={downloadResume}>Download PDF Resume</button>
        </div>
    );
};

export default ResumeForm;

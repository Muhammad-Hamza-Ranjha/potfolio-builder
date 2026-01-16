const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const PDFDocument = require('pdfkit');

const app = express();
const port = 8080;

app.use(cors());
app.use(bodyParser.json());

app.post('/api/resume/create', (req, res) => {
    const { personalInfo, education, experience, skills } = req.body;

    const doc = new PDFDocument({ margin: 50 });

    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename=${personalInfo.fullName || 'resume'}.pdf`);

    doc.pipe(res);

    // Helper function for section headers
    const generateSectionHeader = (doc, title) => {
        doc.moveDown();
        doc.font('Helvetica-Bold').fontSize(16).text(title);
        doc.moveTo(50, doc.y).lineTo(550, doc.y).stroke();
        doc.moveDown(0.5);
    };

    // Personal Info
    doc.font('Helvetica-Bold').fontSize(24).text(personalInfo.fullName, { align: 'center' });
    doc.moveDown(0.5);

    doc.font('Helvetica').fontSize(10);
    const contactParts = [];
    if (personalInfo.email) contactParts.push(personalInfo.email);
    if (personalInfo.phone) contactParts.push(personalInfo.phone);
    if (personalInfo.linkedin) contactParts.push(personalInfo.linkedin);
    if (personalInfo.website) contactParts.push(personalInfo.website);

    doc.text(contactParts.join(' | '), { align: 'center' });
    doc.moveDown();

    // Summary (if available - not in initial requirements but good to have)
    if (personalInfo.summary) {
        doc.moveDown();
        doc.font('Helvetica').fontSize(11).text(personalInfo.summary, { align: 'justify' });
    }


    // Experience
    if (experience && experience.length > 0) {
        generateSectionHeader(doc, 'Experience');
        experience.forEach(exp => {
            doc.font('Helvetica-Bold').fontSize(12).text(exp.role, { continued: true });
            doc.font('Helvetica').fontSize(12).text(` at ${exp.company}`, { align: 'left' });

            const dateText = `${exp.startDate || ''} - ${exp.endDate || 'Present'}`;
            doc.font('Helvetica-Oblique').fontSize(10).text(dateText, { align: 'left' });

            if (exp.description) {
                doc.moveDown(0.2);
                doc.font('Helvetica').fontSize(11).text(exp.description, { align: 'justify' });
            }
            doc.moveDown(0.8);
        });
    }

    // Education
    if (education && education.length > 0) {
        generateSectionHeader(doc, 'Education');
        education.forEach(edu => {
            doc.font('Helvetica-Bold').fontSize(12).text(edu.school);
            doc.font('Helvetica').fontSize(11).text(`${edu.degree} | ${edu.year}`);
            doc.moveDown(0.5);
        });
    }

    // Skills
    if (skills && skills.length > 0) {
        generateSectionHeader(doc, 'Skills');
        const skillsList = skills.map(skill => skill.name).join(', ');
        doc.font('Helvetica').fontSize(11).text(skillsList);
    }

    doc.end();
});

app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});

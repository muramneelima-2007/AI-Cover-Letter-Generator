const form = document.getElementById("coverLetterForm");
const output = document.getElementById("output");
const generateBtn = document.getElementById("generateBtn");

const nameInput = document.getElementById("name");
const roleInput = document.getElementById("role");
const companyInput = document.getElementById("company");
const skillsInput = document.getElementById("skills");
const jobDescriptionInput = document.getElementById("jobDescription");
const toneInput = document.getElementById("tone");

const skillsCount = document.getElementById("skillsCount");
const descriptionCount = document.getElementById("descriptionCount");

function updateCharacterCount() {
    skillsCount.textContent = skillsInput.value.length + " characters";
    descriptionCount.textContent = jobDescriptionInput.value.length + " characters";
}

function showText(message, className) {
    output.innerHTML = "";

    const paragraph = document.createElement("p");
    paragraph.className = className;
    paragraph.textContent = message;

    output.appendChild(paragraph);
}

function showLetter(letter) {
    output.innerHTML = `
        <div class="letter-actions">
            <button type="button" id="copyBtn">Copy Letter</button>
        </div>
        <pre id="letterText"></pre>
    `;

    const letterText = document.getElementById("letterText");
    const copyBtn = document.getElementById("copyBtn");

    letterText.textContent = letter;

    copyBtn.addEventListener("click", function() {
        navigator.clipboard.writeText(letter);
        copyBtn.textContent = "Copied";
    });
}

skillsInput.addEventListener("input", updateCharacterCount);
jobDescriptionInput.addEventListener("input", updateCharacterCount);

document.querySelectorAll("[data-skill]").forEach(function(button) {
    button.addEventListener("click", function() {
        const skill = button.dataset.skill;
        const currentSkills = skillsInput.value.trim();

        if (currentSkills === "") {
            skillsInput.value = skill;
        } else if (!currentSkills.includes(skill)) {
            skillsInput.value = currentSkills + ", " + skill;
        }

        updateCharacterCount();
    });
});

form.addEventListener("submit", async function(event) {
    event.preventDefault();

    const name = nameInput.value.trim();
    const role = roleInput.value.trim();
    const company = companyInput.value.trim();
    const skills = skillsInput.value.trim();
    const jobDescription = jobDescriptionInput.value.trim();
    const tone = toneInput.value;

    if (name === "" || role === "" || company === "" || skills === "" || jobDescription === "") {
        showText("Please fill all fields before generating the cover letter.", "error-message");
        return;
    }

    const formData = {
        name: name,
        role: role,
        company: company,
        skills: skills,
        jobDescription: jobDescription,
        tone: tone
    };

    generateBtn.disabled = true;
    generateBtn.textContent = "Generating...";
    showText("Please wait. Your cover letter is being generated...", "message");

    try {
        const response = await fetch("http://127.0.0.1:5000/generate", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(formData)
        });

        const data = await response.json();

        if (response.ok) {
            showLetter(data.message);
        } else {
            showText(data.error || "Something went wrong.", "error-message");
        }
    } catch (error) {
        showText("Could not connect to the backend server.", "error-message");
    }

    generateBtn.disabled = false;
    generateBtn.textContent = "Generate Cover Letter";
});

updateCharacterCount();

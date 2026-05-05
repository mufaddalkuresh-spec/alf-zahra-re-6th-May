const categoryData = {
  realEstate: {
    label: "Real estate investor",
    duration: "5 years",
    intro: "Best for applicants who own one or more UAE properties worth at least AED 2 million.",
    documents: [
      "Passport copy and current UAE visa or entry status",
      "Letter from the land department in the relevant emirate confirming property value of at least AED 2 million",
      "Title deed or approved bank mortgage documentation where applicable",
      "Health insurance evidence for the applicant and sponsored family members"
    ],
    fields: [
      { id: "propertyValue", label: "Total UAE property value (AED)", type: "number", min: 0, threshold: 2000000, unit: "AED" },
      { id: "landLetter", label: "Land department confirmation available", type: "checkbox" },
      { id: "insurance", label: "Medical insurance arranged", type: "checkbox" }
    ]
  },
  publicInvestment: {
    label: "Public investor",
    duration: "10 years",
    intro: "Best for applicants with AED 2 million in qualifying capital, fund deposits, company capital, or significant annual tax contribution.",
    documents: [
      "Passport copy and current UAE visa or entry status",
      "Accredited investment fund letter, commercial licence, industrial licence, or memorandum of association",
      "Federal Tax Authority letter if relying on annual tax payment of at least AED 250,000",
      "Evidence the invested capital is owned by the applicant and is not a loan",
      "Health insurance evidence"
    ],
    fields: [
      { id: "capital", label: "Owned investment capital (AED)", type: "number", min: 0, threshold: 2000000, unit: "AED" },
      { id: "annualTax", label: "Annual UAE tax paid (AED)", type: "number", min: 0, threshold: 250000, unit: "AED", alternative: true },
      { id: "notLoan", label: "Capital is fully owned, not a loan", type: "checkbox" },
      { id: "insurance", label: "Medical insurance arranged", type: "checkbox" }
    ]
  },
  entrepreneur: {
    label: "Entrepreneur",
    duration: "5 years",
    intro: "Best for founders with an innovative, technical, or future-focused project recognized by UAE authorities.",
    documents: [
      "Passport copy and current UAE visa or entry status",
      "UAE auditor letter stating project value is at least AED 500,000",
      "Letter from emirate authority confirming technical or future nature of the project",
      "Accredited UAE business incubator approval"
    ],
    fields: [
      { id: "projectValue", label: "Project value confirmed by auditor (AED)", type: "number", min: 0, threshold: 500000, unit: "AED" },
      { id: "authorityLetter", label: "Emirate authority approval letter", type: "checkbox" },
      { id: "incubator", label: "Accredited incubator approval", type: "checkbox" }
    ]
  },
  executive: {
    label: "Executive",
    duration: "10 years",
    intro: "Best for senior executives with accredited education, stable senior role history, and salary evidence.",
    documents: [
      "Passport copy and current UAE visa or entry status",
      "Accredited bachelor's degree or higher",
      "Experience letter showing at least 5 years in the same position",
      "Salary certificate showing salary of at least AED 50,000",
      "Valid work contract"
    ],
    fields: [
      { id: "degree", label: "Bachelor's degree or higher accredited", type: "checkbox" },
      { id: "experience", label: "Years in same executive position", type: "number", min: 0, threshold: 5, unit: "years" },
      { id: "salary", label: "Monthly salary (AED)", type: "number", min: 0, threshold: 50000, unit: "AED" },
      { id: "contract", label: "Valid work contract available", type: "checkbox" }
    ]
  },
  specialist: {
    label: "Specialist talent",
    duration: "10 years",
    intro: "Best for doctors, scientists, inventors, creatives, athletes, PhD holders, and priority engineering or science specialists.",
    documents: [
      "Passport copy and current UAE visa or entry status",
      "Relevant degree, licence, patent, award, work contract, or professional proof",
      "Recommendation or approval from the competent UAE authority for the talent category",
      "Portfolio or evidence of specialized achievement where relevant"
    ],
    fields: [
      { id: "specialty", label: "Specialty", type: "select", options: ["Doctor", "Scientist", "Inventor", "Creative", "Athlete", "PhD holder", "Engineer or science specialist"] },
      { id: "credential", label: "Credential or professional proof available", type: "checkbox" },
      { id: "recommendation", label: "Competent authority recommendation available", type: "checkbox" },
      { id: "contract", label: "Work contract available, if required", type: "checkbox" }
    ]
  },
  student: {
    label: "Outstanding student",
    duration: "5 or 10 years",
    intro: "Best for national-level high school toppers or top university students and recent graduates.",
    documents: [
      "Passport copy and current UAE visa or entry status",
      "High school certificate showing at least 95%, or university transcript meeting GPA threshold",
      "Recommendation letter from the Ministry of Education, university, or accredited institution",
      "Graduation certificate accreditation where required"
    ],
    fields: [
      { id: "studentType", label: "Student route", type: "select", options: ["UAE high school", "UAE university", "Foreign university"] },
      { id: "grade", label: "High school percentage or university GPA", type: "number", min: 0, threshold: 3.5, unit: "score" },
      { id: "universityClass", label: "University classification, if UAE university", type: "select", options: ["Not applicable", "A class", "B class"] },
      { id: "recentGrad", label: "Graduated within the last 2 years, if university route", type: "checkbox" },
      { id: "recommendation", label: "Recommendation or accredited record available", type: "checkbox" }
    ]
  },
  humanitarian: {
    label: "Humanitarian / frontline",
    duration: "10 years",
    intro: "Best for recognized humanitarian pioneers, major contributors, and frontline heroes with competent authority support.",
    documents: [
      "Passport copy and current UAE visa or entry status",
      "Certificates of appreciation or proof of humanitarian contribution",
      "Evidence of at least 5 years with relevant organizations, qualifying award, or AED 2 million support",
      "Recommendation from competent authority for frontline heroes"
    ],
    fields: [
      { id: "serviceYears", label: "Years of qualifying service", type: "number", min: 0, threshold: 5, unit: "years" },
      { id: "supportValue", label: "Humanitarian financial support (AED)", type: "number", min: 0, threshold: 2000000, unit: "AED", alternative: true },
      { id: "award", label: "Relevant award or appreciation certificate", type: "checkbox", alternative: true },
      { id: "recommendation", label: "Competent authority recommendation available", type: "checkbox" }
    ]
  }
};

const form = document.querySelector("#visaForm");
const criteriaFields = document.querySelector("#criteriaFields");
const documentList = document.querySelector("#documentList");
const scoreValue = document.querySelector("#scoreValue");
const scoreRing = document.querySelector(".score-ring");
const resultTitle = document.querySelector("#resultTitle");
const resultText = document.querySelector("#resultText");
const summaryText = document.querySelector("#summaryText");
const copyBtn = document.querySelector("#copyBtn");
const resetBtn = document.querySelector("#resetBtn");
const printBtn = document.querySelector("#printBtn");

function getSelectedCategory() {
  return form.elements.category.value;
}

function getCategory() {
  return categoryData[getSelectedCategory()];
}

function formatMoney(value) {
  return new Intl.NumberFormat("en-AE", {
    maximumFractionDigits: 0
  }).format(Number(value || 0));
}

function createField(field) {
  const label = document.createElement("label");
  label.setAttribute("for", field.id);
  label.textContent = field.label;

  let input;
  if (field.type === "select") {
    input = document.createElement("select");
    field.options.forEach((option) => {
      const optionElement = document.createElement("option");
      optionElement.textContent = option;
      input.append(optionElement);
    });
  } else {
    input = document.createElement("input");
    input.type = field.type;
    if (field.min !== undefined) input.min = field.min;
  }

  input.id = field.id;
  input.name = field.id;
  input.dataset.threshold = field.threshold || "";
  input.dataset.alternative = field.alternative ? "true" : "false";
  input.dataset.unit = field.unit || "";
  label.append(input);
  return label;
}

function renderCategory() {
  const category = getCategory();
  criteriaFields.replaceChildren(...category.fields.map(createField));
  documentList.replaceChildren(
    ...category.documents.map((documentName) => {
      const item = document.createElement("li");
      item.textContent = documentName;
      return item;
    })
  );
  updateAssessment();
}

function getInputLabel(input) {
  return input.closest("label").firstChild.textContent.trim();
}

function fieldPasses(input) {
  if (input.id === "grade" && getSelectedCategory() === "student") {
    const route = document.querySelector("#studentType")?.value;
    const universityClass = document.querySelector("#universityClass")?.value;
    const value = Number(input.value || 0);
    if (route === "UAE high school") return value >= 95;
    if (universityClass === "B class") return value >= 3.8;
    return value >= 3.5;
  }

  if (input.id === "recentGrad" && getSelectedCategory() === "student") {
    const route = document.querySelector("#studentType")?.value;
    if (route === "UAE high school") return true;
  }

  if (input.id === "universityClass" && getSelectedCategory() === "student") {
    const route = document.querySelector("#studentType")?.value;
    if (route !== "UAE university") return true;
  }

  const threshold = Number(input.dataset.threshold);
  if (input.type === "checkbox") return input.checked;
  if (!threshold) return Boolean(input.value);
  return Number(input.value || 0) >= threshold;
}

function assessFields() {
  const inputs = [...criteriaFields.querySelectorAll("input, select")];
  const primary = inputs.filter((input) => input.dataset.alternative !== "true");
  const alternative = inputs.filter((input) => input.dataset.alternative === "true");
  const primaryPassed = primary.filter(fieldPasses).length;
  const alternativeGroupPassed = alternative.some(fieldPasses);
  const alternativePassed = alternativeGroupPassed ? 1 : 0;
  const requiredCount = primary.length + (alternative.length ? 1 : 0);
  const passedCount = primaryPassed + alternativePassed;
  const missing = primary.filter((input) => !fieldPasses(input)).map(getInputLabel);
  if (alternative.length && !alternativeGroupPassed) {
    missing.push(`One of: ${alternative.map(getInputLabel).join(" / ")}`);
  }
  return {
    inputs,
    score: requiredCount ? Math.round((passedCount / requiredCount) * 100) : 0,
    missing
  };
}

function getApplicantName() {
  return form.elements.fullName.value.trim() || "Applicant";
}

function getFieldSummary(inputs) {
  return inputs.map((input) => {
    const label = getInputLabel(input);
    if (input.type === "checkbox") {
      return `${label}: ${input.checked ? "Yes" : "No"}`;
    }
    if (input.dataset.unit === "AED") {
      return `${label}: AED ${formatMoney(input.value)}`;
    }
    return `${label}: ${input.value || "Not provided"}`;
  });
}

function updateAssessment() {
  const category = getCategory();
  const assessment = assessFields();
  const score = assessment.score;
  scoreValue.textContent = `${score}%`;
  scoreRing.style.background = `conic-gradient(var(--accent) ${score * 3.6}deg, #e7eeeb 0deg)`;

  if (score >= 90) {
    resultTitle.textContent = "Strong application route";
    resultText.innerHTML = `${category.label} appears ready for document review. Confirm emirate-specific details before submitting.`;
  } else if (score >= 60) {
    resultTitle.textContent = "Promising, with gaps";
    resultText.textContent = "The route may work, but missing evidence should be resolved before paying fees or submitting.";
  } else {
    resultTitle.textContent = "More evidence needed";
    resultText.textContent = "This route is not yet ready. Consider another category or collect the missing approvals and proof.";
  }

  const fieldLines = getFieldSummary(assessment.inputs).join("\n");
  const missing = assessment.missing.length ? assessment.missing.join(", ") : "None identified in this planner";
  summaryText.value = [
    `UAE Golden Visa Application Brief`,
    `Applicant: ${getApplicantName()}`,
    `Nationality: ${form.elements.nationality.value || "Not provided"}`,
    `Application emirate: ${form.elements.emirate.value}`,
    `Current UAE status: ${form.elements.status.value}`,
    `Recommended route: ${category.label}`,
    `Expected visa duration: ${category.duration}`,
    `Readiness score: ${score}%`,
    ``,
    `Route note: ${category.intro}`,
    ``,
    `Evidence entered:`,
    fieldLines || "No evidence entered",
    ``,
    `Potential gaps: ${missing}`,
    ``,
    `Official reference: UAE Government Golden Visa guidance, updated 26 Feb 2026.`
  ].join("\n");
}

form.addEventListener("input", (event) => {
  if (event.target.name === "category") {
    renderCategory();
    return;
  }
  updateAssessment();
});

copyBtn.addEventListener("click", async () => {
  if (navigator.clipboard) {
    await navigator.clipboard.writeText(summaryText.value);
  } else {
    summaryText.select();
    document.execCommand("copy");
  }
  copyBtn.textContent = "Copied";
  setTimeout(() => {
    copyBtn.textContent = "Copy summary";
  }, 1400);
});

resetBtn.addEventListener("click", () => {
  form.reset();
  renderCategory();
});

printBtn.addEventListener("click", () => {
  window.print();
});

renderCategory();

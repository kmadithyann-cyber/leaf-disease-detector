const imageUpload = document.getElementById('imageUpload');
const preview = document.getElementById('preview');
const analyzeBtn = document.getElementById('analyzeBtn');
const diseaseName = document.getElementById('diseaseName');
const solution = document.getElementById('solution');

// Show preview when image selected
imageUpload.addEventListener('change', () => {
  const file = imageUpload.files[0];
  if (file) {
    const reader = new FileReader();
    reader.onload = () => {
      preview.src = reader.result;
      preview.style.display = "block";
    };
    reader.readAsDataURL(file);
  }
});

// Mock prediction function (replace with your ML model or API call)
function mockPredict() {
  const diseases = [
    { name: "Powdery Mildew", solution: "Use sulfur-based fungicide and remove infected leaves." },
    { name: "Leaf Spot", solution: "Avoid overhead watering and apply copper fungicide." },
    { name: "Blight", solution: "Use neem oil spray and ensure proper air circulation." },
    { name: "Healthy Leaf", solution: "No disease detected. Keep watering regularly!" }
  ];

  // Randomly pick one (for demo)
  return diseases[Math.floor(Math.random() * diseases.length)];
}

// Analyze button click
analyzeBtn.addEventListener('click', async () => {
  if (!imageUpload.files.length) {
    alert("Please upload a leaf image first!");
    return;
  }

  diseaseName.textContent = "Analyzing...";
  solution.textContent = "";

  // Simulate processing delay
  setTimeout(() => {
    const result = mockPredict();
    diseaseName.textContent = "Predicted Disease: " + result.name;
    solution.textContent = "Solution: " + result.solution;
  }, 1500);
});
const formData = new FormData();
formData.append("image", imageUpload.files[0]);

const response = await fetch("https://your-api-endpoint/predict",{method: "POST", body: formData});const data = await response.json();diseaseName.textContent = "Predicted Disease: " + data.disease;solution.textContent = "Solution: " + data.solution;
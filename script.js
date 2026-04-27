function loginStudent() {
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();
  const message = document.getElementById("loginMessage");

  if (!email || !password) {
    message.style.color = "#dc2626";
    message.innerText = "Please enter your email and password.";
    return;
  }

  message.style.color = "#16a34a";
  message.innerText = "Login successful. Opening the Study Page...";

  setTimeout(() => {
    window.location.href = "study.html";
  }, 900);
}

function useSample(question) {
  document.getElementById("questionInput").value = question;
  answerQuestion();
}

function answerQuestion() {
  const input = document.getElementById("questionInput");
  const answer = document.getElementById("answerText");
  const question = input.value.trim().toLowerCase();

  if (!question) {
    answer.innerText = "Please type a question first.";
    return;
  }

  if (question.includes("artificial intelligence") || question.includes("ai")) {
    answer.innerText =
      "Artificial Intelligence is a technology that allows computers and machines to learn, analyze information, and help people solve problems. In education, AI can support students by explaining topics and answering questions.";
  } else if (question.includes("photosynthesis")) {
    answer.innerText =
      "Photosynthesis is the process plants use to make their own food. Plants use sunlight, water, and carbon dioxide to produce glucose and oxygen.";
  } else if (question.includes("internet")) {
    answer.innerText =
      "The internet is a global network that connects computers and devices around the world. It helps people communicate, search for information, and share data.";
  } else if (question.includes("computer")) {
    answer.innerText =
      "A computer is an electronic device that receives data, processes it, stores information, and gives useful output to the user.";
  } else {
    answer.innerText =
      "This is a demo version of the Smart Study Assistant. In the full system, the website will connect to an AI API to answer different study questions in detail.";
  }
}

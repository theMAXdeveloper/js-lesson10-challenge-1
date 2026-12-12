const topicElement = document.querySelector(".topic");
const countElement = document.querySelector(".count");

const learning = {};

learning.topic = "js";
learning.learningGoals = ["advanced css", "wordpress", "JS REACT", "portfolio building projects"];
learning.category = "Front end development";
learning.topicImportance = "High";

// console.log(learning);

learning.topic = "JavaScript";
learning.learningGoals.splice(1, 1);

topicElement.innerText = `✅ I'm learning ${learning.topic}.`;
topicElement.classList.remove("hide");

countElement.innerText = `✅ I have ${learning.learningGoals.length} learning goals.`
countElement.classList.remove("hide");

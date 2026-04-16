let data = [
  {
    id: 1,
    paragraph: "Java is a powerful, object-oriented programming language widely used for building enterprise-level applications, Android apps, and large systems. It follows the principle of 'write once, run anywhere' using the Java Virtual Machine (JVM)."
  },
  {
    id: 2,
    paragraph: "Python is a high-level, easy-to-learn programming language known for its simple syntax and readability. It is widely used in web development, data science, artificial intelligence, automation, and scripting."
  },
  {
    id: 3,
    paragraph: "JavaScript is a versatile programming language mainly used for web development. It allows developers to create interactive and dynamic web pages, and it runs directly in the browser as well as on servers using Node.js."
  }
];
// let display=null;
let refElem = document.getElementById("dat");
let cirElem=document.getElementById("data");
function fun() {
    let index = 0;

    setInterval(() => {
        let value = data[index];
        let display = `<h1>${value.id}</h1>`;
        let circl=`<p>${value.paragraph}</p>`;
        cirElem.innerHTML=display;
        // refElem.innerHTML = circl;  
        index++;
        if(index==data.length){
            return;
        }
    }, 200);
}

fun();

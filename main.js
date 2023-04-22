import Prism from 'prismjs';

document.getElementById('html-editor').addEventListener('input', run, false)
document.getElementById('css-editor').addEventListener('input', run, false)
document.getElementById('js-editor').addEventListener('input', run, false)

document.getElementById('html-editor')
.addEventListener('input',update.bind(this), false)

function run() {
  let htmlCode = document.getElementById("html-editor").value;
  let cssCode = document.getElementById("css-editor").value;
  let jsCode = document.getElementById("js-editor").value;

  let output = document.getElementById("code-output");

  console.log(htmlCode, cssCode, jsCode);
  output.contentDocument.body.innerHTML = htmlCode +
    "<style>" + cssCode + "</style>"
  ;
  output.contentWindow.eval(jsCode);

}

function update(params) {
  let result_element = document.querySelector("#highlighting-content");
  let input = params.target.value;
  if(input[input.length-1] == "\n") {
    input += " "; 
  }
  result_element.innerHTML = input.replace(new RegExp("&", "g"), "&").replace(new RegExp("<", "g"), "<");
  Prism.highlightElement(result_element);
}
import DOMPurify from 'dompurify';

let htmlCode = "";
let cssCode = "";
let jsCode ;

document.querySelector('#html-input textarea').addEventListener('input', (event) => {
  htmlCode = event.target.value;
  run();
});
document.querySelector('#css-input textarea').addEventListener('input', (event) => {
  cssCode = event.target.value;
  run();
});
document.querySelector('#js-input   textarea').addEventListener('input', (event) => {
  jsCode = event.target.value;
  run();
});

const output = document.getElementById('output-code');

function run (){
  const sanitizedHtml = DOMPurify.sanitize(htmlCode);
  const sanitizedCss = DOMPurify.sanitize(cssCode);
  const sanitizedJs = DOMPurify.sanitize(jsCode);

  output.contentDocument.body.innerHTML = `<style>${sanitizedCss}}</style>` + sanitizedHtml;

  try {
    if (sanitizedJs){
      output.contentWindow.eval(sanitizedJs);
    }
  } catch (error) {
    // do nothing
  }
}


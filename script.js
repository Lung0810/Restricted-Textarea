const textArea = document.getElementById('textArea');
const charCount = document.getElementById('charCount');
const maxNumber = 2;

textArea.addEventListener('input', ()=>{
    const currentLength = textArea.value.length;

    charCount.textContent = `${currentLength}/${maxNumber}`

    if(currentLength>=maxNumber){
        textArea.classList.add('limit-reached')
        charCount.classList.add('limit-reached')
    } else {
        textArea.classList.remove('limit-reached')
        charCount.classList.remove('limit-reached')
    }
})
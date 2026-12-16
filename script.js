const resultEl = document.getElementById('result-el')
const buttonEl = document.querySelectorAll('.button-el')

function calculate(expression){
    const cleanedExpression = expression.replaceAll(" ", "")
    const tokens = cleanedExpression.match(/(?<![0-9.])-?[0-9]+(\.[0-9]+)?|[+\-*/]/g)
        // ?<! means "The character immediately before this position must NOT match what's inside the parentheses"
    if(tokens === null){
        return 0;
    }

    const convertedTokens = tokens.map(value => {
        if(isNaN(value)){
            return value
        }else{
            return Number(value)
        }
    })

    while(convertedTokens.includes("*") || convertedTokens.includes("/")){
        const multiplyIndex = convertedTokens.indexOf("*")
        const divideIndex = convertedTokens.indexOf("/")

        let index

        if(multiplyIndex === -1){
            index = divideIndex
        }else if(divideIndex === -1){
            index = multiplyIndex
        }else{
            index = Math.min(multiplyIndex, divideIndex)
        }

        const leftNumber = convertedTokens[index - 1]
        const rightNumber = convertedTokens[index + 1]

        let result
        
        if(convertedTokens[index] === "*"){
            result = leftNumber * rightNumber
        }else if(convertedTokens[index] === "/"){
            result = leftNumber / rightNumber
        }
        convertedTokens.splice(index - 1, 3, result) 
    }
    while(convertedTokens.includes("+") || convertedTokens.includes("-")){
        const additionIndex = convertedTokens.indexOf("+")
        const subtractionIndex = convertedTokens.indexOf("-")

        let index

        if(additionIndex === -1){
            index = subtractionIndex
        }else if(subtractionIndex === -1){
            index = additionIndex
        }else{
            index = Math.min(additionIndex, subtractionIndex)
        }

        const leftNumber = convertedTokens[index - 1]
        const rightNumber = convertedTokens[index + 1]

        let result
        
        if(convertedTokens[index] === "+"){
            result = leftNumber + rightNumber
        }else if(convertedTokens[index] === "-"){
            result = leftNumber - rightNumber
        }
        convertedTokens.splice(index - 1, 3, result) 
    }
    return convertedTokens[0]
}

buttonEl.forEach(button => {
    button.addEventListener("click", function(){
        let value = this.textContent

        if(value === "C"){
            resultEl.textContent = ""
        }else if(value !== "=" && value !== "Del" && value !== "+/-"){
            resultEl.textContent += value
        }else if(value === "Del"){
            resultEl.textContent = resultEl.textContent.slice(0, -1)
        }else if(value === "+/-" && resultEl.textContent !== ""){
            if(resultEl.textContent.startsWith("-")){
                resultEl.textContent = resultEl.textContent.slice(1)
            }else{
                resultEl.textContent = "-" + resultEl.textContent
            }
        }else if(value === "="){
            const expression = resultEl.textContent
            const result = calculate(expression)
            resultEl.textContent = result
        }
    })
})
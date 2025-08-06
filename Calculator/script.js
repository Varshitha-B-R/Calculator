

function calculatepercent() {
    let resultField = document.getElementById("result");
    resultField.value = parseFloat(resultField.value) / 100;
}

function clearlastint() {
    document.getElementById("result").value = document.getElementById("result").value.slice(0, -1);
}

function clearresult() {
   document.getElementById("result").value = "";
}

function clearlastvalue() {
    
    const resultField = document.getElementById("result");
    let value = resultField.value.trim();
    const parts = value.split(/([+\-*/])/); 
    parts.pop();
    resultField.value = parts.join('');
}

function converttofraction() {
    let resultField = document.getElementById("result");
    if (resultField.value !== '') {
        resultField.value = 1 / parseFloat(resultField.value);
    }
}

function converttosquare() {
   let resultField = document.getElementById("result");
    if (resultField.value !== '') {
        resultField.value = Math.pow(parseFloat(resultField.value), 2);
    }
}

function converttosquareroot() {
    let resultField = document.getElementById("result");
    if (resultField.value !== '') {
        resultField.value = Math.sqrt(parseFloat(resultField.value));
    }
}

function appendvalue(val) {
    document.getElementById("result").value += val;
}

function togglesign() {
    const resultField = document.getElementById("result");
    let expr = resultField.value;
    const match = expr.match(/(.*?)(-?\d+\.?\d*)$/);
    if (match) {
        let before = match[1]; 
        let number = match[2]; 
        number = parseFloat(number) * -1;
        resultField.value = before + number;
    }
}


function calculateresult() {
    try {
        document.getElementById("result").value = eval(document.getElementById("result").value);
    } catch {
        alert("Invalid expression");
    }
}


function caesarCipher(text, shift) {
    let result = "";

    for (let i = 0; i < text.length; i++) {
        let code = text.charCodeAt(i);

        if ((code >= 65 && code <= 90) || (code >= 97 && code <= 122)) {
            let base = (code >= 65 && code <= 90) ? 65 : 97;
            result += String.fromCharCode((code - base + shift + 26) % 26 + base);
        } else {
            result += text[i];
        }
    }

    return result;
}

function encrypt() {
    let text = document.getElementById("plaintext").value;
    let shift = parseInt(document.getElementById("shift").value);

    document.getElementById("plainDisplay").innerText = text;
    document.getElementById("result").innerText = caesarCipher(text, shift);
}

function decrypt() {
    let text = document.getElementById("plaintext").value;
    let shift = parseInt(document.getElementById("shift").value);

    document.getElementById("plainDisplay").innerText = text;
    document.getElementById("result").innerText = caesarCipher(text, -shift);
}

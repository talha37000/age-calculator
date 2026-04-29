const btnEl = document.getElementById("calculate");
const inpEl = document.getElementById("birthday");
const resultEl = document.getElementById("result");


function updateAge() {
    const birthValue = inpEl.value;

    if (birthValue === "") {
        alert("please enter your birthday")
    } else {
        const age = calculateAge(birthValue);
        resultEl.innerText = `Your Age is ${age} ${age > 1 ? "years" : "year"} old`
    }
}


function calculateAge(birthValue) {
    const currentdate = new Date();
    const birthdaydate = new Date(birthValue);

    let age = currentdate.getFullYear() - birthdaydate.getFullYear();
    const month = currentdate.getMonth() - birthdaydate.getMonth();

    if (month < 0 || (month === 0 && currentdate.getDate() < birthdaydate.getDate())) {
        age--
    }
    return age;

}
btnEl.addEventListener("click", updateAge);

const calculateAgeFull = (day, month, year) => {
    const today = new Date();
    let years = today.getFullYear() - year;
    let months = today.getMonth() + 1 - month;  
    let days = today.getDate() - day;
    if (days < 0) {
    months--;
    const prevMonth = new Date(today.getFullYear(), today.getMonth(), 0);
    days += prevMonth.getDate();
    }
    if (months < 0) {
    years--;
    months += 12;
    }
    return { years, months, days };
};

const showAge=()=>{
    const day = parseInt(date[0].num.value);
    const month = parseInt(date[1].num.value);
    const year = parseInt(date[2].num.value);

    const age = calculateAgeFull(day, month, year);
    document.querySelector(".day").textContent = age.days;
    document.querySelector(".month").textContent = age.months;
    document.querySelector(".year").textContent = age.years;

    document.getElementById("day").value="";
    document.getElementById("month").value="";
    document.getElementById("year").value="";

}

const checkDate=()=>{
    const birthDate = new Date(date[2].num.value, date[1].num.value - 1, date[0].num.value);
    return (
        birthDate.getFullYear() === parseInt(date[2].num.value) &&
        birthDate.getMonth() === date[1].num.value - 1 &&
        birthDate.getDate() === parseInt(date[0].num.value)
    );
}

const checkError=()=>{
    let acum=0;
    date.forEach(d=>{
        let cont=0;
        d.num.classList.add("red");
        d.label.classList.add("labelRed");
        if(d.num.value=="") {
            d.warning.textContent="This field is required";
        }else {
            switch(date.indexOf(d)){
                case 0 : if(d.num.value>31){
                        d.warning.textContent="Must be a valid day";
                } else {
                    if(d.num.classList.contains("red"))d.num.classList.remove("red");
                    d.warning.textContent="";
                    d.label.classList.remove("labelRed");
                    cont++;
                }
                break;
                case 1: if(d.num.value>12){
                        d.warning.textContent="Must be a valid month";
                } else {
                    if(d.num.classList.contains("red"))d.num.classList.remove("red");
                    d.warning.textContent="";
                    d.label.classList.remove("labelRed");
                    cont++
                }
                break;
                case 2: if(d.num.value>2025){
                    d.warning.textContent="Must be a valid year"
                } else {
                    if(d.num.classList.contains("red"))d.num.classList.remove("red");
                    d.warning.textContent="";
                    d.label.classList.remove("labelRed");
                    cont++;
                } 
                break;
            }
        }
        acum+=cont;
    })
    console.log(acum)
if (acum==3) {
    if(checkDate()) showAge();
    else {
        date.forEach(d=>{
        d.num.classList.add("red");
        d.label.classList.add("labelRed");
    })
    date[0].warning.textContent="Must be a valid date"
    }
}
}

const btn=document.querySelector(".btn")
const date=[{
    num:document.getElementById("day"),
    label:document.querySelector(".labelDay"),
    warning:document.querySelector(".warningDay")
    },
    {
    num:document.getElementById("month"),
    label:document.querySelector(".labelMonth"),
    warning:document.querySelector(".warningMonth")
    },
    {
    num:document.getElementById("year"),
    label:document.querySelector(".labelYear"),
    warning:document.querySelector(".warningYear")
    }
]
btn.addEventListener("click",()=>{
    checkError()
})
// ! Date : It is used to work with date and time
// ! It has more non static

let date= new Date()

console.log(date);//2026-08-25T02:20:01.198Z
console.log(date.getDate());//25
console.log(date.getDay());//2 (Gets the day of the week)
console.log(date.getFullYear()); //2026
console.log(date.getMonth());//7
console.log(date.toLocaleDateString());//25/8/2026


console.log(date.getHours());//7
console.log(date.getMinutes());//57
console.log(date.getSeconds());//51
console.log(date.getMilliseconds());//467
console.log(date.toLocaleTimeString());// 7:58:30 am

console.log(date.toLocaleString());//25/8/2026, 7:59:08 am


// ?now()   ->  It return the milliseconds which were started running on Jan 1st 1970
console.log(Date.now());//1787625200976
console.log(Date.now());














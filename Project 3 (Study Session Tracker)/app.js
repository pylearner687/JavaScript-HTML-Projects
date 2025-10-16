let subArray = [];
let datArray = [];
let timArray = [];
let durArray = [];

// 1. SUBMITTED FORM WITH SUB HAN FUNCTION
let form = document
  .getElementById("data-form")
  .setAttribute("onsubmit", "subHan();event.preventDefault();");
function subHan() {
  let subject = document.getElementById("subject");
  let date = document.getElementById("date");
  let time = document.getElementById("time");
  let duration = document.getElementById("duration");
  console.log(subject.value, time.value, date.value, duration.value);
  console.log(subArray, timArray, datArray, durArray);
  if (duration.value <= 0) {
    alert("enter right value in duration...");
    return;
  } else {
    durArray.push(duration.value);
    subArray.push(subject.value);
    datArray.push(date.value);
    timArray.push(time.value);

    totSum(durArray.length);
    // 4. CALCULATED ALL OVER EACH AND EVERY SUBJECT ALL SIX BY TRAV FUNCTION
    trav(subArray.length - 1);
    // 5. DISPLAYED ALL CALCULATED ALL SIX SUBJECTES BY DISPLIS FUNCTION
    dispLis();

    subject.value = "";
    date.value = "";
    time.value = "";
    duration.value = "";
  }
  console.log(subArray, timArray, datArray, durArray);
}

// 2. TOTAL STUDY DURATION CALCULATED FOR SESSION SUMMARY BY TOT SUM FUNCTION
function totSum(rep) {
  //logic to calaculate total sum of mins
  let total = 0;
  function totTime(len) {
    // console.log(len);
    let index = len - 1;
    if (index >= 0) {
      total += Number(durArray[index]);
      //function to adding table row
      tabAdd(index);
      totTime(index);
    }
    return;
  }
  totTime(rep);
  //logic to add total mins in session summary
  let totalSessionsTime = document.getElementById("tot-tim");
  totalSessionsTime.innerText = total;
  // console.log(totalSessionsTime.innerText);
}

// 3. ADDED DATA IN STUDY SESSION DETAILS IN TABLE BY TAB ADD FUNCTION
function tabAdd(indice) {
  let sesLog = document.getElementById("ses-log");
  let newElement = document.createElement("tr");
  newElement.setAttribute("id", `row${indice}`);
  sesLog.appendChild(newElement);
  document.getElementById(
    `row${indice}`
  ).innerHTML = `<td>${subArray[indice]}</td>
  <td>${datArray[indice]}</td>
  <td>${timArray[indice]}</td>
  <td>${durArray[indice]}</td>
  <td><input type="button" id="rem" name="rem" value="remove" onclick="rem(${indice})"/></td>`;
  // console.log(sesLog);
}

//doing divide and conquer to show each subject toatal study summary.
// let durationArr = [1, 2, 3, 5, 4, 6];
// let subjectArr = ["math", "english", "hindi", "physics", "math", "hindi"];
// let repi = durationArr.length;
let totMat = 0;
let totPhy = 0;
let totChem = 0;
let totBio = 0;
let totHin = 0;
let totEng = 0;

// 4. CALCULATED ALL OVER EACH AND EVERY SUBJECT ALL SIX BY TRAV FUNCTION
function trav(times) {
  // console.log(times);
  if (times >= 0) {
    console.log(subArray[times]);
    switch (subArray[times]) {
      case "hindi": {
        totHin += Number(durArray[times]);
        console.log(totHin);
        break;
      }
      case "english": {
        totEng += Number(durArray[times]);
        console.log(totEng);
        break;
      }
      case "math": {
        totMat += Number(durArray[times]);
        console.log(totMat);
        break;
      }
      case "physics": {
        totPhy += Number(durArray[times]);
        console.log(totPhy);
        break;
      }
      case "biology": {
        totBio += Number(durArray[times]);
        console.log(totBio);
        break;
      }
      case "chemistry": {
        totChem += Number(durArray[times]);
        console.log(totChem);
        break;
      }
    }
    // function rec(ind) {

    //     rec(ind - 1);
    //   }
  }
  // rec(times);
}

//divide & conquer to show total one subject duration in sessions summary
// 5. DISPLAYED ALL CALCULATED ALL SIX SUBJECTES BY DISP LIS
function dispLis() {
  let list = document.getElementById("sub-sum");
  list.innerHTML = `<li>Math: ${totMat} Mins</li>
    <li>English: ${totEng} Mins</li>
    <li>Physics: ${totPhy} Mins</li>
    <li>Biology: ${totBio} Mins</li>
    <li>Chemistry: ${totChem} Mins</li>
    <li>Hindi: ${totHin} Mins</li>`;
}

//function to remove table row and array data
// 6. PROCESS TO REMOVE DATA LOG BY REM FUNCTION
function rem(indi) {
  // console.log(indi);
  console.log(totBio, totChem, totEng, totHin, totMat, totPhy);
  // 7. USING THIS TO MINUS/UPDATE DATA SESSION SUMMARY ALL SUBJECT SUMMARY LIST BY TRAV REM FUNCTION
  travRem(indi);

  subArray.splice(indi, 1);
  datArray.splice(indi, 1);
  timArray.splice(indi, 1);
  durArray.splice(indi, 1);
  let element = document.getElementById(`row${indi}`);
  element.remove();
  // 8. NOW AGAIN FOLLOWING FROM 1 TO LAST FOR AFTER DELTION UPDATES
  totSum(indi);
  // trav(subArray.length - 1);
  // 9. SHOWING UPDATED SIX SUBJECT SUMMARY DATA AFTER DELETION
  dispLis();

  console.log(totBio, totChem, totEng, totHin, totMat, totPhy);
  console.log(subArray, datArray, timArray, durArray);
}

// 7. USING TRAV REM TO MINUS AFTER DELETING
// logic at removal of table element effect of that in session summary list of toatal summary
function travRem(indRem) {
  if (indRem >= 0) {
    console.log(subArray[indRem]);
    switch (subArray[indRem]) {
      case "hindi": {
        totHin -= Number(durArray[indRem]);
        console.log(totHin);
        break;
      }
      case "english": {
        totEng -= Number(durArray[indRem]);
        console.log(totEng);
        break;
      }
      case "math": {
        totMat -= Number(durArray[indRem]);
        console.log(totMat);
        break;
      }
      case "physics": {
        totPhy -= Number(durArray[indRem]);
        console.log(totPhy);
        break;
      }
      case "biology": {
        totBio -= Number(durArray[indRem]);
        console.log(totBio);
        break;
      }
      case "chemistry": {
        totChem -= Number(durArray[indRem]);
        console.log(totChem);
        break;
      }
    }
  }
}

// trav(subArray.length - 1);

// tabAdd();

// doing divide and conquer to show list data in sessions summary
// let sub = ["physics", "math", "english", "hindi", "biology", "chemistry"];
// function listAdd() {
//   //logic to display sub
//   function display(len) {
//     let index = len - 1;
//     if (index >= 0) {
//       let newElement = document.createElement("li");
//       document.getElementById("sub-sum").appendChild(newElement);
//       newElement.setAttribute("id", `li${index}`);
//       let sumList = document.getElementById(`li${index}`);
//       sumList.innerHTML = `<li>${sub[index]}: ${totTimeArr[index]} Mins</li>`;
//       display(index);
//     }
//     return;
//   }
//   display(sub.length);
//   //logic to add list item in sessions sumamry
// }
// listAdd();

// trying to do divide and conquer on summing addition of array
// let arr = [2, 3, 4, 5, 6];
// let len = arr.length-1;
// // console.log(len);
// let total = 0;
// function sum(ary) {
//   let index = ary;
//   // console.log(ary);
//   if (ary >= 0) {
//     total += arr[index];
//     index--;
//     sum(index);
//   }
//   return;
// }
// sum(len);
// console.log(total);

let v2 = document.getElementById("tab-func").setAttribute("hidden", "true");
// IT WILL BE ADDED IN V2.................

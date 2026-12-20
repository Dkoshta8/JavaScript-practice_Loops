//JavaScript Break
//The Break Statement
//The break statement "jumps out" of loops and switches.

//The break statement terminates the execution of a loop or a switch statement.
//Break in Loops
//When break is encountered in a loop, the loop terminates immediately.

//The program control is transferred to the statements following the loop.

//No more loop iterations are executed.
//Example
//Terminate the loop (break the loop) when the loop counter (i) is 3:

for (let i = 0; i < 10; i++) {
  if (i === 3) { 
    break; 
}
  text += "The number is " + i + "<br>";
}
//Break in a Switch
//In a switch statement, a break statement will exit the switch block after a matching case is executed. Without break, execution would "fall through" to subsequent case blocks.
//Use the weekday number to calculate the weekday name:

switch (new Date().getDay()) {
  case 0:
    day = "Sunday";
    break;
  case 1:
    day = "Monday";
    break;
  case 2:
     day = "Tuesday";
    break;
  case 3:
    day = "Wednesday";
    break;
  case 4:
    day = "Thursday";
    break;
  case 5:
    day = "Friday";
    break;
  case 6:
    day = "Saturday";
}
//The break keyword is crucial for preventing a switch "fall-through."

//Without break, the code will continue to execute the next case blocks (and the default block if present) even if their values do not match the expression.
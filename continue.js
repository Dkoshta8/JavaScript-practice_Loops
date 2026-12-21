//The Continue Statement
//The continue statement skips the current iteration in a loop.

//The remaining code in the iteration is skipped and processing moves to the next iteration.
//Example
//Skip the value of 3:
let text="";
for (let i = 1; i < 10; i++) {

  if (i === 3) { continue; }
  console.log("the num is :"+i );
  
}
//break and continue are the only JavaScript statements that can "jump out of" a code block.


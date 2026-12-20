//JavaScript Loops
//Loops are handy, if you want to run the same code over and over again, each time with a different value.
for (let i = 0; i < cars.length; i++) {
  text += cars[i] + "<br>";
}
for(let i=0;i<=5;i++){
   console.log(i);
}
//----------------------------------------------------------------------------------------------------------
let j=0;
while(j<=5){
    console.log(j);
    j++;
}
//---------------------------------------------------------------------------------------------------------
let k=0;
do{
    console.log(k)
    k++;
}while(k<=5);
//----------------------------------------------------------------------------------------------------------
let n=3;
for(let i=1;i<=10;i++){
    console.log(n+"*"+i+"="+n*i);
}
//---------------------------------------------------------------------------------------------------------
// while(true){
 
 //      console.log("hello");
//}
    // while lopp jab use krte ha jab h
//ame pata na ho ki user kab start karega aur kb tk exact end karega tab ham while loop use karege
//prompt()=ye user se value input leta ha
    // let userResult =Number(prompt("enter the number a:"));
    // let i=userResult;
    // while(i<=10){
    //     //
    //     console.log(i);
    //     i++;
    // } 
    // //iteration =kitne time loop chala usko iteration kahta ha 
    // let a=prompt("enter the value of a : ")  ;
    // let b=prompt("enter th evalue of b :");
    //  console.log(a+b);
     //-------------------------------------------------------------------------------------------------
    // do while pahle bina conditon check kiye print krta ha at least one time;
    
     let j1=1;
     do{
        console.log("ham gareb ha gaddar nahi");
        j1++;
     }while(j1<=10);

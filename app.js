let todo=[];

let request=prompt("enter your request");
console.log(request);

while(true) {
    if(request=="exit") {
        break;
    } if (request=="list")
         {
            for(let i=0;i<todo.length;i++) {

                  console.log(i,todo[i]);
            }
        
        
    } else if (request=="add") {
        let add = prompt("enter the task to be added");
        todo.push(add);
        console.log("task is added");
        }
        
        else if(request=="delete"){
                let idx=prompt("enter the task index to be deleted");
                todo.splice(idx,1);
                console.log("task is deleted");
            }
            request=prompt("enter your request");
        }
       

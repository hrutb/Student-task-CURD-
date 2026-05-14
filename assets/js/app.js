// let stdArr =  [ 
//         { 
//             fname:'rahul',
//             lname:'raj',
//             email:'r@gmail.com',
//             contact:12323,
//             stdId:'asd1-123-csad'
//         },

//         { 
//             fname:'rahul',
//             lname:'raj',
//             email:'r@gmail.com',
//             contact:12323,
//             stdId:'asd1-123-bvccc'
//         }, 
//         { 
//             fname:'rahul',
//             lname:'raj',
//             email:'r@gmail.com',
//             contact:12323,
//             stdId:'asd1-123-rrrr'
//         }
// ]; 
  


let localArr= [] ;

 localArr=JSON.parse(localStorage.getItem('stdArr')); 
 
const stdContainer = document.getElementById('stdContainer')
const stdForm = document.getElementById('stdForm')
const fnameControl = document.getElementById('fname')
const lnameControl = document.getElementById('lname')
const emailControl = document.getElementById('email')
const contactControl = document.getElementById('contact')
const addStd=document.getElementById('addStd');
const updateStd=document.getElementById('updateStd');


 function  template(arr){ 
  let res  = ' '; 

   arr.forEach((ele,i)=>{ 
      res +=`<tr  id="${ele.stdId}">
                            <td>${i+1}</td>
                            <td>${ele.fname} ${ele.lname}</td>
                            <td>${ele.email}</td>
                            <td>${ele.contact}</td>
                            <td><i onclick="onEdit(this)" class="fa-solid fa-pen-to-square text-primary"></i></td>
                            <td><i onclick="onRemove(this)" class="fa-solid fa-trash text-danger"></i></td>
                        </tr>`
   }) ;
   stdContainer.innerHTML= res;
   

 } 


 template(localArr);



 function onSubmit(eve){
       eve.preventDefault(); 

     let newObj={ 
         fname:fnameControl.value ,
         lname:lnameControl.value , 
         email:emailControl.value ,
         contact:contactControl.value ,
         stdId:Date.now().toString()

     }   
 
 
    localArr.push(newObj);

    localStorage.setItem('stdArr', JSON.stringify(localArr)); 


    let tr=  document.createElement('tr'); 
         tr.id =newObj.stdId; 
         tr.innerHTML= ` <td>${localArr.length}</td>
                            <td>${newObj.fname} ${newObj.lname}</td>
                            <td>${newObj.email}</td>
                            <td>${newObj.contact}</td>
                            <td><i onclick="onEdit(this)" class="fa-solid fa-pen-to-square text-primary"></i></td>
                            <td><i onclick="onRemove(this)" class="fa-solid fa-trash text-danger"></i></td>
                        `

     stdContainer.append(tr); 
  
  
    }



    function onRemove(ele){ 
       let remove = ele.closest('tr').id;

       let getindex= localArr.findIndex(ele=>ele.stdId===remove);

       let getcon= confirm('Are you want to delete  data');
       
       if(getcon){
       localArr.splice(getindex,1);

       localStorage.setItem('stdArr', JSON.stringify(localArr)); 

       ele.closest('tr').remove();
       }



    }


    function onEdit(ele){
       let editId= ele.closest('tr').id ;
       localStorage.setItem('EditId', JSON.stringify(editId));

      let editObj =localArr.find(ele=>ele.stdId===editId)
         
        fnameControl.value= editObj.fname; 
        lnameControl.value= editObj.lname; 
        emailControl.value= editObj.email; 
        contactControl.value= editObj.contact; 
      
        addStd.classList.add('d-none')
        updateStd.classList.remove('d-none')
        
 
    }

function onUpdate(){ 
    let update = JSON.parse(localStorage.getItem('EditId'));

    let updateObj ={ 
         fname:fnameControl.value ,
         lname:lnameControl.value , 
         email:emailControl.value ,
         contact:contactControl.value ,
         stdId:update

    }


  let getindex= localArr.findIndex(ele=>ele.stdId===update); 

  localArr[getindex]= updateObj; 

  localStorage.setItem('stdArr', JSON.stringify(localArr));



   let tr =document.getElementById(update).children; 
     tr[1].innerText= `${updateObj.fname} ${updateObj.lname}`
    tr[2].innerText=updateObj.email; 
    tr[3].innerText=updateObj.contact;

  addStd.classList.remove('d-none')
        updateStd.classList.add('d-none')

 stdForm.reset();

}


 stdForm.addEventListener('submit', onSubmit); 
 updateStd.addEventListener('click', onUpdate);
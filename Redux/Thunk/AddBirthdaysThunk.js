import axios from 'axios';
import clearAllLists from './ClearAllListThunk';

const addBirthdays=(date)=>{
    return(dispatch)=>{

      dispatch(clearAllLists());

        function getUniqueElements(arr1, arr2) {
  

  const result = [];

  // Loop through arr1
  for (let i = 0; i < arr1.length; i++) {
    let found = false;

    // Check if arr1[i] exists in arr2
    for (let j = 0; j < arr2.length; j++) {
      if (arr1[i].name == arr2[j].name) {
        found = true;
        break; // No need to check further
      }
    }

    // If not found in arr2, add to result
    if (!found) {
      result.push(arr1[i]);
    }
  }

  return result;
}

       

          var loadedData=[]
         axios.get(`http://localhost:3001/Birthdays`)
         .then((res)=>{
            return res.data
         }).then((data)=>{
            for(let i in data){
                loadedData.push(data[i]);
            }
         })

         axios.get(`http://localhost:3001/Users`)
        .then((res)=>{
            return res.data
        })
        .then((data)=>{
             var loadedBirthdays=[];
             for(let i in data){
                var birthdate=data[i].birthdate;
                var [bday,bmonth]=String(birthdate).split('-');
                var [tday,tmonth]=date.split('-');
                if(bday==tday && bmonth==tmonth){
                    const buser={
                        ...data[i],
                        wished:false
                    };
                  loadedBirthdays.push(buser);
                }
             }  
             if(loadedData.length==0){
                for(let i in loadedBirthdays){
                    axios.post(`http://localhost:3001/Birthdays`,loadedBirthdays[i])
                    .then((res)=>{

                    })
                }
             }
             else if(loadedData.length!=0){

                var uniqueElements=getUniqueElements(loadedBirthdays,loadedData);
                for(let i in uniqueElements)
                {
                    axios.post(`http://localhost:3001/Birthdays`,uniqueElements[i])
                    .then((res)=>{

                    })
                }

             }

             
             
            
        })
        
    }
}

export default addBirthdays;
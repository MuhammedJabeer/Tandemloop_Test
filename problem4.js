function problem4(a){
       
        for(let i=1;i<=9;i++){
          let count=0
          for(let j=0;j<a.length;j++){
            if(a[j]%i===0){
                count+=1
            }
          }
          console.log(i,":",count);
          
        }
       
       
}



problem4([1,2,3,4,5,6,7])
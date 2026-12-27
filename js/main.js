
// document.addEventListener("DOMContentLoaded", function () {
//     const arabicNumbers = "٠١٢٣٤٥٦٧٨٩";

//     function convertNumbers(element) {
//         if (element.nodeType === 3) {
//             element.nodeValue = element.nodeValue.replace(
//                 /[0-9]/g,
//                 digit => arabicNumbers[Number(digit)]
//             );
//         } else if (
//             element.nodeType === 1 &&
//             !["SCRIPT", "STYLE", "INPUT", "TEXTAREA"].includes(element.tagName)
//         ) {
//             element.childNodes.forEach(convertNumbers);
//         }
//     }

//     convertNumbers(document.body);
// });


let title=document.getElementById('title');
let price=document.getElementById('price');
let discound=document.getElementById('discound');
let total=document.getElementById('total');
let count=document.getElementById('count');
let category=document.getElementById('category');
let submit=document.getElementById('submit');
let mood='create';
let tmp;
// داله حساب المنتاجات
function gettotal(){
    if(price.value !=""){
        let  result= (+price.value * +count.value) -discound.value  ;
        total.innerHTML= result;
        total.style.background='#040'
    }else {
        total.innerHTML="";
        total.style.background='#a00d02'
    }
}
// عمليه انشاء العناصر وتخزينها ف localstroage
 let datapro;
if (localStorage.product !=null) {
    datapro =JSON.parse(localStorage.product)
} else {
    datapro =[];
}
submit.onclick =function(){
    let newpro={
        title : title.value,
        price : price.value,
        count : count.value,
        discound : discound.value,
        total : total.innerHTML,
        category : category.value
    } 
    if(title.value != "" 
        && price.value !="" 
        && category.value !=""){
    if(mood ==='create'){
    datapro.push(newpro);}
    else{
        datapro[tmp]=newpro;
        mood='create';
        submit.innerHTML='  انشاء الصنف '
    }
    cleardata()
    }
    localStorage.product=JSON.stringify(datapro);
   
    show()
}
function cleardata(){
    title.value='';
    price.value='';
    count.value='';
    discound.value='';
    total.innerHTML='';
    category.value='';
}
function show(){
    gettotal()
    let tabel='';
    for( let i=0;i<datapro.length;i++) {
        tabel+=`
        <tr>
            <td>${i+1}</td>
            <td> ${datapro[i].title} </td>
            <td>${datapro[i].count}</td>
            <td>${datapro[i].price}</td>
            <td>${datapro[i].discound}</td>
            <td>${datapro[i].total}</td>
            <td>${datapro[i].category}</td>
            <td><button onclick="updetdata(${i})" id="updet">التعديل  </button></td>
            <td><button onclick="deletedata(${i})" id="delete"> الحذف </button></td>
        </tr>
        `
    }
    document.getElementById('tbody').innerHTML=tabel;
    let deleteall=document.getElementById('deleteall')
    if(datapro.length>0){
        deleteall.innerHTML=`
        <button onclick="deletall()"> حذف الكل  (${datapro.length}) </button>   `
    }else{
         deleteall.innerHTML='';
    }
}
show()
function deletedata(i){
    datapro.splice(i,1);
    localStorage.product=JSON.stringify(datapro);
    show();
}
function deletall(){
    localStorage.clear();
    datapro.splice(0);
    show();
}
function updetdata(i){
    title.value=datapro[i].title;
    price.value=datapro[i].price;
    discound.value=datapro[i].discound;
    total.innerHTML=datapro[i].total;
    gettotal()
    count.value=datapro[i].count;
    category.value=datapro[i].category;
    submit.innerHTML=' التعديل ';
    mood='update';
    tmp=i;
    scroll({
        top:0,
        behavior:"smooth"
    })
}
let searchmood='title';
function searchdata(id){
    let search= document.getElementById("search")
    

    if(id == 'searchtitle'){
        searchmood='title';
        search.placeholder=" البحث عن طريق الاسم ";
    }else{
        searchmood='categor';
         search.placeholder=" البحث عن طريق الفئه ";
    }
  search.focus()  
  search.value=''  
}
function searchDte(value){
     let tabel='';
    if( searchmood == 'title'){
       
        for(let i=0; i<datapro.length;i++){
             if(datapro[i].title.includes(value)){
                 tabel+=`
        <tr>
            <td>${i+1}</td>
            <td> ${datapro[i].title} </td>
            <td>${datapro[i].count}</td>
            <td>${datapro[i].price}</td>
            <td>${datapro[i].discound}</td>
            <td>${datapro[i].total}</td>
            <td>${datapro[i].category}</td>
            <td><button onclick="updetdata(${i})" id="updet">التعديل  </button></td>
            <td><button onclick="deletedata(${i})" id="delete"> الحذف </button></td>
        </tr>
        `
             }
        }
    }else{
         for(let i=0; i<datapro.length;i++){
             if(datapro[i].category.includes(value)){
                 tabel+=`
        <tr>
            <td>${i+1}</td>
            <td> ${datapro[i].title} </td>
            <td>${datapro[i].count}</td>
            <td>${datapro[i].price}</td>
            <td>${datapro[i].discound}</td>
            <td>${datapro[i].total}</td>
            <td>${datapro[i].category}</td>
            <td><button onclick="updetdata(${i})" id="updet">التعديل  </button></td>
            <td><button onclick="deletedata(${i})" id="delete"> الحذف </button></td>
        </tr>
        `
             }
        }

    }
    document.getElementById('tbody').innerHTML=tabel;
}

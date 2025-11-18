//prb 1
function formatValue<T>(value: T): T | undefined {
  if (typeof value == 'string') {
    return value.toLocaleUpperCase() as T
  }
  if (typeof value == 'number') {
    return value * 10 as T
  }
  else if (typeof value == 'boolean') {
    return !value as T
  }
}
//prb2
function getLength<T>(value: string | T[]): number | undefined {
  if (typeof value == 'string') {
    return value.length
  }
  if (Array.isArray(value)) {
    return value.length
  }
}
//prb3
class Person {
  name: string
  age: number
  constructor(name: string, age: number) {
    this.name = name,
      this.age = age
  }
  getDetails() {
    return `Name: ${this.name}, Age: ${this.age}`
  }

}


//prb4
function filterByRating(value: { rating: number }[]) {
  return value.filter(v => v.rating > 4 && v.rating <= 5);
}
//prb5
function filterActiveUsers(value :{isActive:boolean}[]){
  return value.filter(v=>v.isActive===true)
}

//prb 6
interface Book{
  title:string,
  author:string,
  publishedYear:number,
  isAvailable:true
}
function printBookDetails(myBook:Book){
  const {title,author, publishedYear,isAvailable}=myBook
   console.log(`Title: ${title}, Author: ${author}, Published: ${publishedYear}, Available: ${isAvailable?'yes':'no'}`)
}
//prb7

function getUniqueValues<T,Q>(value:(T|Q)[],value2:(T|Q)[]):(T|Q)[]|undefined{
   const uniqValue:(T|Q)[]=[]
   for(let i=0;i<value.length;i++){
    if(!uniqValue.includes(value[i])){
          uniqValue.push(value[i])
    }
   }
   for(let j=0;j<value2.length;j++){
    if(!uniqValue.includes(value2[j])){
          uniqValue.push(value2[j])
    }
   }
   return uniqValue
}

//prb8
function calculateTotalPrice(products: {name: string; price: number; quantity: number }[]): number {  
  const totalPrice = products.reduce((total, product) => {
    return total + product.price * product.quantity;
  }, 0);

  return totalPrice;
}





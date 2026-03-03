
function formatValue(value: string | number | boolean): string | number | boolean {
  
  if (typeof value === "string") {
    return value.toUpperCase();
  }
  
  else if (typeof value === "number") {
    return value * 10;
  }
  
  else if (typeof value === "boolean") {
    return !value;
  }
  return value;
}






function getLength(value: string | any[]): number {

  if (typeof value === "string") {
    return value.length;
  }

  else if (Array.isArray(value)) {
    return value.length;
  }

  return 0;
}





class Person {
  name: string;
  age: number;

  constructor(name: string, age: number) {
    this.name = name;
    this.age = age;
  }

  getDetails(): string {
    return `Name: ${this.name}, Age: ${this.age}`;
  }
}





type Item = {
  title: string;
  rating: number;
}

function filterByRating(items: Item[]): Item[] {
  return items.filter(item => item.rating >= 4);
}



const books: Item[] = [
  { title: 'Book A', rating: 4.5 },
  { title: 'Book B', rating: 3.2 },
  { title: 'Book C', rating: 5.0 },
];



type User={
  id: number;
  name: string;
  email: string;
  isActive: boolean;
}

function filterActiveUsers(users: User[]): User[] {
  return users.filter(user => user.isActive === true);
}


const users: User[] = [
  { id: 1, name: 'Rakib', email: 'rakib@example.com', isActive: true },
  { id: 2, name: 'Asha', email: 'asha@example.com', isActive: false },
  { id: 3, name: 'Rumi', email: 'rumi@example.com', isActive: true },
];



type Book={
  title: string;
  author: string;
  publishedYear: number;
  isAvailable: boolean;
}

function printBookDetails(book: Book): void {
  const availability = book.isAvailable ? "Yes" : "No";

  console.log(
    `Title: ${book.title}, Author: ${book.author}, Published: ${book.publishedYear}, Available: ${availability}`
  );
}





function getUniqueValues<T extends string | number>(
  arr1: T[],
  arr2: T[]
): T[] {

  const result: T[] = [];

  for (let i = 0; i < arr1.length; i++) {
    let exists = false;

    for (let j = 0; j < result.length; j++) {
      if (result[j] === arr1[i]) {
        exists = true;
        break;
      }
    }

    if (!exists) {
      result[result.length] = arr1[i]; 
    }
  }

  for (let i = 0; i < arr2.length; i++) {
    let exists = false;

    for (let j = 0; j < result.length; j++) {
      if (result[j] === arr2[i]) {
        exists = true;
        break;
      }
    }

    if (!exists) {
      result[result.length] = arr2[i];
    }
  }

  return result;
}





interface Product {
  name: string;
  price: number;
  quantity: number;
  discount?: number; 
}

function calculateTotalPrice(products: Product[]): number {
  if (products.length === 0) return 0;

  return products.reduce((total, product) => {
    const basePrice = product.price * product.quantity;

    const discountAmount = product.discount
      ? (basePrice * product.discount) / 100
      : 0;

    return total + (basePrice - discountAmount);
  }, 0);
}



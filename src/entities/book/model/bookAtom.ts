import { atom } from "jotai";

export type Genre = 'Fiction' | 'Non-Fiction' | 'Science Fiction' | 'Fantasy' | 'Biography' | 'History' | 'Children'

export interface Book{
    id:number;
    title:string;
    author:string ;
    genre:Genre;
    read:boolean;
}

export  const booksAtom=atom<Book[]>([
    {id:1, title:'1984', author:'George Orwell', genre:'Science Fiction', read:true},
    {id:2, title:'To Kill a Mockingbird', author:'Harper Lee', genre:'Fiction', read:false},
    {id:3, title:'A Brief History of Time', author:'Stephen Hawking', genre:'Non-Fiction', read:true},
])

export const nexBookIdAtom=atom((get)=>{
 const list=get(booksAtom)
 return list.length? Math.max(...list.map(b=>b.id))+1:1
})

export const removeBookAtom=atom(
    null,
    (get, set, id:number)=>{
        const updated=get(booksAtom).filter(book=>book.id!==id)
        set(booksAtom,updated)
    }
)

export const editBookAtom=atom(
    null,
    (get,set,updatedBook:Book)=>{
        const books=get(booksAtom).map(b=>b.id===updatedBook.id?updatedBook:b);
        set(booksAtom,books)
    }
)
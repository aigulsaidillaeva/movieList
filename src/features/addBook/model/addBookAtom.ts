import { atom } from "jotai";
import { booksAtom, nexBookIdAtom, type Book } from "../../../entities/book/model/bookAtom";

export const  addBookAtom=atom(
    null,
    (get,set,newBook: Omit<Book,'id'>)=>{
    const id =get(nexBookIdAtom)
    const updated:Book={id,...newBook}
    set(booksAtom, [...get(booksAtom),updated])
    }
)
import {useEffect, useState} from 'react'
import './App.css'
import {type Book, LibraryClient} from "./generated-client.ts";
import {useNavigate, useSearchParams} from "react-router";
import {resolveRefs} from "dotnet-json-refs";

const apiClient = new LibraryClient("http://localhost:5284")

function App() {
    const [books, setBooks] = useState<Book[]>([])
    const [searchParams] = useSearchParams();
    const pageNumber = parseInt(searchParams.get('pageNumber') || '1');
    const itemsPerPage = parseInt(searchParams.get('itemsPerPage') || '10');
    const navigate = useNavigate();

    useEffect(() => {
        apiClient.getBooksEntity(
            //skip
            (pageNumber-1)*itemsPerPage
            , itemsPerPage).then(result => {
            setBooks(resolveRefs(result));
        })
    }, [searchParams])
  return (
    <>
        {
            books.map(b => {
                return <div key={b.id}>{b.title}
                    {
                        b.authors.map(a => {
                            return <span key={a.id}>{a.name}</span>
                        })
                    }
                </div>
            })
        }
        <button onClick={() => {
            const newPageNumber = pageNumber-1;
            navigate('./?itemsPerPage='+itemsPerPage+'&pageNumber='+newPageNumber)
        }}>Prev page</button>
        Page: {
        pageNumber
    }
        <button onClick={() => {
            const newPageNumber = pageNumber+1;
            navigate('./?itemsPerPage='+itemsPerPage+'&pageNumber='+newPageNumber)
        }}>Next page</button>
        <input onChange={e => {
            const newItemsPerPage = Number.parseInt(e.target.value)
            navigate('./?itemsPerPage='+newItemsPerPage+'&pageNumber='+pageNumber)
        }} defaultValue={itemsPerPage} />
    </>
  )
}

export default App

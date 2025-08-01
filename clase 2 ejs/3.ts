interface Book {
    title: string,
    author: string,
    pages: number,
    ISBN: string
}

const getNumberOfPages = (books : Book[]) : number => {
    let totalPages = 0
    books.forEach(book => {
        totalPages += book.pages
    })
    return totalPages
}


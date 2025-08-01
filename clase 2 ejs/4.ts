interface Article {
    name: string
    price: number
    description: string

    getArticleData : () => string
}

const myArticle : Article = {
    name: 'papu',
    price: 17,
    description: 'el libro del papu',
    getArticleData: () => {
        return `${myArticle.name} ${myArticle.price}`
    }
}

console.log(myArticle.getArticleData())